import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "TerraSystem — software built for the terrain";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Software built for the terrain.", "Software engineering, artificial intelligence and cloud in Cabo Verde.");
}
