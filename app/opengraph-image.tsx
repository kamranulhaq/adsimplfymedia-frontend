import { ogImage, ogSize } from "@/lib/og";

export const alt = "AdSimplify Media: Your Digital Growth, Simplified.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Digital marketing agency", "Your Digital Growth, Simplified.");
}
