import { ImageResponse } from "next/og";
import { getBuildContent } from "@/lib/server-content";
import { initials } from "@/lib/utils";

// Site icon (out/apple-icon.png (iOS home screen)), from the name's initials and the accent colour.
export const dynamic = "force-static";
const size = { width: 180, height: 180 };

export async function GET() {
  const { profile, theme } = await getBuildContent();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 0,
          background: `linear-gradient(135deg, ${theme.accent || "#8b5cf6"}, #07060b)`,
          color: "#fff",
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: -3,
        }}
      >
        {initials(profile.name) || "P"}
      </div>
    ),
    size,
  );
}
