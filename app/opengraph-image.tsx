import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "TerraSystem — software que aguenta o terreno";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Software que aguenta o terreno.", "Engenharia de software, inteligência artificial e cloud em Cabo Verde.");
}
