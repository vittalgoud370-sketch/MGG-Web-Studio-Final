import { NextRequest, NextResponse } from "next/server";
import { PORTFOLIO_PROJECTS } from "@/data/studio";

export const dynamic = "force-dynamic";

interface PreviewCheckResult {
  projectId: string;
  embeddable: boolean;
  reason: "ok" | "frame-blocked" | "unreachable" | "http-error";
  statusCode: number | null;
  detail: string;
}

function isFrameBlockedByHeaders(
  xfo: string | null,
  csp: string | null,
  htmlSnippet: string
): { blocked: boolean; detail: string } {
  if (xfo) {
    const normalized = xfo.trim().toLowerCase();
    if (
      normalized.includes("deny") ||
      normalized.includes("sameorigin") ||
      normalized.includes("allow-from")
    ) {
      return {
        blocked: true,
        detail:
          "This external website enforces X-Frame-Options security headers that prevent embedded preview.",
      };
    }
  }

  const cspSources = [csp ?? ""];
  const metaMatch = htmlSnippet.match(
    /<meta[^>]+http-equiv=["']Content-Security-Policy["'][^>]*content=["']([^"']+)["']/i
  );
  if (metaMatch?.[1]) {
    cspSources.push(metaMatch[1]);
  }

  for (const policy of cspSources) {
    if (!policy) continue;
    const directiveMatch = policy.match(/frame-ancestors\s+([^;]+)/i);
    if (directiveMatch?.[1]) {
      const value = directiveMatch[1].trim().toLowerCase();
      if (value !== "*" && !value.includes("https:")) {
        return {
          blocked: true,
          detail:
            "This external website restricts iframe embedding via Content-Security-Policy frame-ancestors.",
        };
      }
    }
  }

  return { blocked: false, detail: "" };
}

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  const project = PORTFOLIO_PROJECTS.find((item) => item.id === id);

  if (!project) {
    return NextResponse.json(
      { error: "Unknown portfolio project." },
      { status: 404 }
    );
  }

  try {
    const response = await fetch(project.url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(9000),
      headers: {
        Accept: "text/html,application/xhtml+xml",
        "User-Agent": "MGGWebStudio-PreviewVerifier/1.0",
      },
    });

    const xfo = response.headers.get("x-frame-options");
    const csp = response.headers.get("content-security-policy");

    if (!response.ok) {
      const payload: PreviewCheckResult = {
        projectId: project.id,
        embeddable: false,
        reason: "http-error",
        statusCode: response.status,
        detail: `The destination website returned HTTP ${response.status} and cannot be embedded right now.`,
      };
      return NextResponse.json(payload);
    }

    const htmlText = await response.text();
    const headChunk = htmlText.slice(0, 8192);
    const frameCheck = isFrameBlockedByHeaders(xfo, csp, headChunk);

    if (frameCheck.blocked) {
      const payload: PreviewCheckResult = {
        projectId: project.id,
        embeddable: false,
        reason: "frame-blocked",
        statusCode: response.status,
        detail: frameCheck.detail,
      };
      return NextResponse.json(payload);
    }

    const payload: PreviewCheckResult = {
      projectId: project.id,
      embeddable: true,
      reason: "ok",
      statusCode: response.status,
      detail: "Live embedded preview verified.",
    };
    return NextResponse.json(payload);
  } catch {
    const payload: PreviewCheckResult = {
      projectId: project.id,
      embeddable: false,
      reason: "unreachable",
      statusCode: null,
      detail:
        "The destination website is currently unreachable or blocked by network/DNS resolution.",
    };
    return NextResponse.json(payload);
  }
}
