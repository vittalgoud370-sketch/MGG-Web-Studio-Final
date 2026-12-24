import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { BRAND_INFO, SERVICES } from "@/data/studio";

export const dynamic = "force-dynamic";

interface ContactPayload {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  projectDetails: string;
}

interface StoredEnquiry extends ContactPayload {
  referenceId: string;
  submittedAt: string;
  emailDelivered: boolean;
  webhookDelivered: boolean;
}

const VALID_SERVICES = new Set<string>([
  ...SERVICES.map((s) => s.title),
  "General / Multiple Services",
]);

function validatePayload(body: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  data?: ContactPayload;
} {
  if (!body || typeof body !== "object") {
    return {
      valid: false,
      errors: { form: "Invalid request payload." },
    };
  }

  const raw = body as Record<string, unknown>;
  const fullName = typeof raw.fullName === "string" ? raw.fullName.trim() : "";
  const businessName =
    typeof raw.businessName === "string" ? raw.businessName.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const phone = typeof raw.phone === "string" ? raw.phone.trim() : "";
  const serviceRequired =
    typeof raw.serviceRequired === "string" ? raw.serviceRequired.trim() : "";
  const projectDetails =
    typeof raw.projectDetails === "string" ? raw.projectDetails.trim() : "";

  const errors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = "Please enter your full name (2–100 characters).";
  }
  if (businessName.length < 2 || businessName.length > 120) {
    errors.businessName =
      "Please enter your business or brand name (2–120 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 160) {
    errors.email = "Please enter a valid email address.";
  }
  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }
  if (!VALID_SERVICES.has(serviceRequired)) {
    errors.serviceRequired = "Please select a valid service option.";
  }
  if (projectDetails.length < 10 || projectDetails.length > 3000) {
    errors.projectDetails =
      "Please share a brief overview of your project (at least 10 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      fullName,
      businessName,
      email,
      phone,
      serviceRequired,
      projectDetails,
    },
  };
}

async function persistEnquiry(entry: StoredEnquiry): Promise<boolean> {
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "enquiries.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: StoredEnquiry[] = [];
    try {
      const content = await fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        existing = parsed as StoredEnquiry[];
      }
    } catch {
      existing = [];
    }

    existing.unshift(entry);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
    return true;
  } catch {
    // Edge / Workers environments do not provide a writable local filesystem
    return false;
  }
}

async function tryDeliverEmail(entry: StoredEnquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL || BRAND_INFO.email;

  if (!apiKey || !fromEmail) {
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: entry.email,
        subject: `New MGG Web Studio Enquiry: ${entry.serviceRequired} — ${entry.businessName}`,
        text: [
          `Reference: ${entry.referenceId}`,
          `Submitted: ${entry.submittedAt}`,
          `Full Name: ${entry.fullName}`,
          `Business Name: ${entry.businessName}`,
          `Email: ${entry.email}`,
          `Phone: ${entry.phone}`,
          `Service Required: ${entry.serviceRequired}`,
          "",
          "Project Details:",
          entry.projectDetails,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function tryDeliverWebhook(entry: StoredEnquiry): Promise<boolean> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhookUrl) {
    return false;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, errors: { form: "Malformed JSON request." } },
      { status: 400 }
    );
  }

  const validation = validatePayload(body);
  if (!validation.valid || !validation.data) {
    return NextResponse.json(
      { ok: false, errors: validation.errors },
      { status: 400 }
    );
  }

  const entry: StoredEnquiry = {
    ...validation.data,
    referenceId: `MGG-${randomUUID().slice(0, 8).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
    emailDelivered: false,
    webhookDelivered: false,
  };

  try {
    const [emailDelivered, webhookDelivered] = await Promise.all([
      tryDeliverEmail(entry),
      tryDeliverWebhook(entry),
    ]);
    entry.emailDelivered = emailDelivered;
    entry.webhookDelivered = webhookDelivered;

    const stored = await persistEnquiry(entry);

    return NextResponse.json(
      {
        ok: true,
        referenceId: entry.referenceId,
        submittedAt: entry.submittedAt,
        emailDelivered: entry.emailDelivered,
        stored,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        errors: {
          form: "Unable to record your enquiry right now. Please reach us directly via WhatsApp or email.",
        },
      },
      { status: 500 }
    );
  }
}
