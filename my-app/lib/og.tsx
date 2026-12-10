import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared 1200 x 630 link-preview image: the clinic's own photo under Tagged sage, the
// wordmark, a blush kicker, the page title and the address. Rendered at build time.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";


export async function ogImage({
  kicker,
  title,
  subtitle,
  path,
  photo = "karla-treating.jpg",
}: {
  kicker: string;
  title: string;
  subtitle: string;
  path: string;
  photo?: string;
}) {
  // Paths stay scoped to their folders so only these files are bundled with the image route.
  const [regular, semibold, photoBuf] = await Promise.all([
    readFile(join(process.cwd(), "public", "hizmedia-assets", "fonts", "ClashDisplay-Regular.woff")),
    readFile(join(process.cwd(), "public", "hizmedia-assets", "fonts", "ClashDisplay-Semibold.woff")),
    readFile(join(process.cwd(), "public", "clinic-images", photo)),
  ]);
  const bg = `data:image/jpeg;base64,${photoBuf.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", backgroundColor: "#2C4A40", fontFamily: "Clash" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, rgba(44,74,64,0.97) 0%, rgba(44,74,64,0.9) 58%, rgba(44,74,64,0.5) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ fontSize: 26, letterSpacing: 9, color: "#FDF9F8", fontWeight: 400 }}>TAGGED SKIN CLINIC</div>
            <div style={{ width: 1, height: 26, backgroundColor: "rgba(253,249,248,0.35)" }} />
            <div style={{ fontSize: 18, letterSpacing: 4, color: "#F6E8EA", fontWeight: 400 }}>BY HIZMEDIA</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>
            <div style={{ fontSize: 22, letterSpacing: 5, color: "#F6E8EA", textTransform: "uppercase", fontWeight: 600 }}>{kicker}</div>
            <div style={{ marginTop: 18, fontSize: title.length > 34 ? 60 : 72, lineHeight: 1.04, color: "#FDF9F8", fontWeight: 600 }}>{title}</div>
            <div style={{ marginTop: 22, fontSize: 27, lineHeight: 1.4, color: "rgba(253,249,248,0.82)", fontWeight: 400 }}>{subtitle}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 56, height: 4, backgroundColor: "#F6E8EA" }} />
            <div style={{ fontSize: 22, color: "rgba(253,249,248,0.75)", fontWeight: 400 }}>{`taggedskinclinic.hizmedia.com${path === "/" ? "" : path}`}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Clash", data: regular, style: "normal", weight: 400 },
        { name: "Clash", data: semibold, style: "normal", weight: 600 },
      ],
    }
  );
}
