import { ImageResponse } from "next/og";
import { HAN_SUBPATHS, HAN_VIEWBOX } from "@/lib/han-logo";

export const alt = "Korean, a visual guide. Hangul, syllable blocks, and k-drama phrases.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadGoogleFont(family: string, weight: number) {
  const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}`;
  const css = await fetch(url, {
    headers: { "user-agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!match) throw new Error(`font url not found for ${family} ${weight}`);
  const data = await fetch(match[1]).then((r) => r.arrayBuffer());
  return data;
}

export default async function Image() {
  const [newsreader500, inter400] = await Promise.all([
    loadGoogleFont("Newsreader", 500),
    loadGoogleFont("Inter", 400),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f5efe4",
          display: "flex",
          alignItems: "center",
          padding: "72px 96px",
          color: "#1a1916",
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 360,
            height: "100%",
          }}
        >
          <svg viewBox={HAN_VIEWBOX} width="340" height="340">
            <path
              d={HAN_SUBPATHS.join(" ")}
              fill="#b84a39"
              fillRule="evenodd"
            />
          </svg>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            marginLeft: 56,
          }}
        >
          <div
            style={{
              fontSize: 22,
              color: "#6b655a",
              textTransform: "uppercase",
              letterSpacing: 5,
              fontFamily: "Inter",
            }}
          >
            Korean, a visual guide
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontFamily: "Newsreader",
              lineHeight: 1.05,
              marginTop: 28,
            }}
          >
            Learn to read Korean,
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontFamily: "Newsreader",
              lineHeight: 1.05,
              color: "#b84a39",
            }}
          >
            out loud.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#6b655a",
              marginTop: 40,
              lineHeight: 1.4,
              maxWidth: 640,
            }}
          >
            Hangul, syllable blocks, batchim, and the phrases you hear in every k-drama.
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 48,
            right: 96,
            fontSize: 18,
            color: "#6b655a",
            letterSpacing: 2,
            fontFamily: "Inter",
            textTransform: "uppercase",
          }}
        >
          한국어
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: newsreader500, style: "normal", weight: 500 },
        { name: "Inter", data: inter400, style: "normal", weight: 400 },
      ],
    },
  );
}
