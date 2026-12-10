import { ogContentType, ogImage, ogSize } from "@/lib/og";
export const alt = "Tagged Skin Clinic new homepage mock, by Hizmedia";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    kicker: "New homepage",
    title: "DPN and skin tag removal, Marylebone.",
    subtitle: "A mock of Tagged Skin Clinic's new website, with booking on Fresha.",
    path: "/",
  });
}
