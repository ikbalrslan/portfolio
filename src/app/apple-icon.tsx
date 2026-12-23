import { monogramIcon } from "./monogram-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS applies its own rounded mask, so no corner radius here.
export default function AppleIcon() {
  return monogramIcon(size.width, 0);
}
