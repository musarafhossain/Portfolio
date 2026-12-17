import { ImageResponse } from "next/og";
import { getBuildContent } from "@/lib/server-content";

// Default share card (out/og-image.png, 1200×630). Used when no share image is
// set in /admin → Settings → SEO. Built from the name, role and theme colours.
export const dynamic = "force-static";

export async function GET() {
  const { profile, seo, theme } = await getBuildContent();
  const [c1 = "#5227FF", c2 = "#7cff67"] = theme.auroraColors;
  const accent = theme.accent || "#8b5cf6";
  const host = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/^https?:\/\//, "").replace(/\/+$/, "");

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
          background: `radial-gradient(circle at 15% 0%, ${c1}66, transparent 55%), radial-gradient(circle at 90% 100%, ${c2}40, transparent 55%), #07060b`,
          color: "#f5f3ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#c4b5fd" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: accent }} />
          {profile.available ? profile.availableText || "Available for work" : "Portfolio"}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ fontSize: 44, marginTop: 18, color: accent }}>{profile.role}</div>
          <div style={{ fontSize: 28, marginTop: 28, color: "#a1a1aa", maxWidth: 980, lineHeight: 1.4 }}>
            {profile.tagline || seo.description}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a1a1aa" }}>{host || "portfolio"}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
