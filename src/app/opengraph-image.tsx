import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview image shown when the site link is shared (LinkedIn, X, WhatsApp).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#f6f4ee",
          color: "#1a1c19",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 700, display: "flex" }}>
          {site.initials}
          <span style={{ color: "#2c6a4c" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 40, color: "#5c6059", marginTop: 16 }}>
            {`${site.role} · ${site.location}`}
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#2c6a4c" }}>Next.js · TypeScript · Node.js · MongoDB</div>
      </div>
    ),
    size,
  );
}
