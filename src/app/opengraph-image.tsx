import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { clinic } from "@/config/clinic";

export const alt = `${clinic.name} – Physiotherapy & rehabilitation in Sitamarhi, Bihar`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/images/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: "56px",
          padding: "70px",
          background: "linear-gradient(135deg, #2a6352 0%, #1f4439 55%, #0f231e 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={423} height={206} alt="" style={{ flexShrink: 0 }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1, marginBottom: "24px" }}>Move better. Live pain-free.</div>
          <div style={{ fontSize: 28, color: "#d5e9e2", lineHeight: 1.4 }}>
            Ortho, neuro & sports physiotherapy · Post-surgery rehab · Home visits
          </div>
          <div style={{ fontSize: 28, marginTop: "36px", color: "#ddbb86" }}>
            {`Open every day · Sitamarhi · ${clinic.phone} / ${clinic.phone2}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
