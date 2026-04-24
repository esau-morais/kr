import { ImageResponse } from "next/og";
import { HAN_SUBPATHS, HAN_VIEWBOX } from "@/lib/han-logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f5efe4",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="140" height="140" viewBox={HAN_VIEWBOX}>
          <path
            d={HAN_SUBPATHS.join(" ")}
            fill="#b84a39"
            fillRule="evenodd"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
