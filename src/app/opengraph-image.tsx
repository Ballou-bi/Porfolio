import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} - Portfolio - ${site.heroRole}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c0c0b",
          color: "#efece4",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#8f8c84",
          }}
        >
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 120,
              lineHeight: 1,
              fontFamily: "Georgia, serif",
              textTransform: "uppercase",
            }}
          >
            Ange Désiré
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 120,
              lineHeight: 1,
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              textTransform: "uppercase",
              color: "#ff6a2b",
            }}
          >
            Ballou Bi
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 30,
            color: "#efece4",
          }}
        >
          <span>{site.heroRole}</span>
          <span style={{ color: "#8f8c84" }}>{site.monogram}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
