import { ImageResponse } from "next/og";

export const alt = "Lavish x Beauty Co products — studio pickup in Fresno";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ProductsOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#FAF7F2",
          color: "#1A1A1A",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
        }}
      >
        <div
          style={{
            fontSize: 80,
            letterSpacing: "0.12em",
            fontFamily: "Times New Roman, serif",
          }}
        >
          LAVISH
        </div>
        <div style={{ marginTop: 20, fontSize: 36 }}>Products</div>
        <div style={{ marginTop: 12, fontSize: 28, color: "#4A4A4A" }}>
          Studio pickup · Fresno, California
        </div>
      </div>
    ),
    { ...size },
  );
}
