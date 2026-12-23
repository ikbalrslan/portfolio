import { ImageResponse } from "next/og";

// "IA" monogram drawn as shapes so it stays bold and crisp at 16px
// without bundling a font file.
export function monogramIcon(px: number, radius: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0b0a09",
          borderRadius: radius,
        }}
      >
        <svg width={px} height={px} viewBox="0 0 64 64">
          <g fill="#e9875a" fillRule="evenodd">
            <path d="M10 14H18V50H10Z" />
            <path d="M22 50L34 14H42L54 50H47L44 41H32L29 50ZM34 35H42L38 23Z" />
          </g>
        </svg>
      </div>
    ),
    { width: px, height: px },
  );
}
