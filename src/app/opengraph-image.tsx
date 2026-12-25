import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-static";
export const alt = "MGG Web Studio — Where Ideas Become Digital Experiences";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const SERVICE_PILLS = [
  "Websites",
  "3D Web",
  "Apps",
  "SEO & GEO",
  "Brand Design",
];

export default async function OpenGraphImage() {
  const logoBuffer = fs.readFileSync(
    path.join(process.cwd(), "public", "images", "mgg-logo.png")
  );
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080808",
          backgroundImage:
            "radial-gradient(circle at 85% 18%, rgba(212, 175, 106, 0.22), transparent 45%), radial-gradient(circle at 12% 85%, rgba(214, 216, 220, 0.08), transparent 45%)",
          padding: "56px 64px",
          color: "#F7F7F8",
          fontFamily: "sans-serif",
          border: "1px solid rgba(212, 175, 106, 0.28)",
        }}
      >
        {/* Top Row: Logo + Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          <div
            style={{
              width: "116px",
              height: "116px",
              borderRadius: "24px",
              backgroundColor: "#080808",
              border: "1px solid rgba(212, 175, 106, 0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "10px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoDataUri}
              alt="MGG Web Studio Logo"
              width={96}
              height={96}
              style={{ objectFit: "contain" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: "15px",
                letterSpacing: "0.24em",
                color: "#D4AF6A",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              Creative Digital Agency
            </div>
            <div
              style={{
                fontSize: "52px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
                lineHeight: 1.05,
              }}
            >
              MGG Web Studio
            </div>
          </div>
        </div>

        {/* Center Tagline & Service Pills */}
        <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
          <div
            style={{
              fontSize: "38px",
              fontWeight: 600,
              color: "#E5C582",
              lineHeight: 1.2,
            }}
          >
            Where Ideas Become Digital Experiences.
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            {SERVICE_PILLS.map((pill) => (
              <div
                key={pill}
                style={{
                  fontSize: "18px",
                  fontWeight: 500,
                  color: "#D6D8DC",
                  backgroundColor: "#141419",
                  border: "1px solid rgba(212, 175, 106, 0.35)",
                  borderRadius: "9999px",
                  padding: "10px 22px",
                }}
              >
                {pill}
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#D6D8DC",
          }}
        >
          <span style={{ color: "#FFFFFF", fontWeight: 600 }}>
            mggwebstudio.pages.dev
          </span>
          <span style={{ color: "#E5C582", fontWeight: 600 }}>
            +91 7981614690 • mggwebstudio@gmail.com
          </span>
        </div>
      </div>
    ),
    size
  );
}
