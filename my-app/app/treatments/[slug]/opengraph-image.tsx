import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { TREATMENTS, getTreatment } from "@/lib/tagged";

export const alt = "Treatment at Tagged Skin Clinic";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTreatment(slug) ?? TREATMENTS[0];
  return ogImage({
    kicker: `${t.name} · From ${t.from}`,
    title: t.title,
    subtitle: "Advanced electrolysis at 98 Crawford Street, booked on Fresha.",
    path: `/treatments/${t.slug}`,
    photo: t.image.split("/").pop(),
  });
}
