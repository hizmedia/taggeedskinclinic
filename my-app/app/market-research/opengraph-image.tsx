import { ogContentType, ogImage, ogSize } from "@/lib/og";
export const alt = "Market research, SEO audit and proposal for Tagged Skin Clinic";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    kicker: "Market research & proposal",
    title: "Your market, mapped.",
    subtitle: "Website audit, Fresha rankings and a two-level rebuild for Karla.",
    path: "/market-research",
    photo: "karla-clinic.jpg",
  });
}
