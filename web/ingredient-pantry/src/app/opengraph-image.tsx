import { ImageResponse } from "next/og";

export const alt = "Ingredient Pantry: recipes from ingredients you have";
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
          justifyContent: "center",
          padding: "80px",
          background: "#f4f9f6",
          color: "#1b3d31",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 20,
              background: "#2f7d5a",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 700,
            }}
          >
            IP
          </div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>Ingredient Pantry</div>
        </div>
        <div style={{ marginTop: 48, fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
          Cook from what you have
        </div>
        <div style={{ marginTop: 24, fontSize: 34, color: "#5a7d6e" }}>
          Ingredients in, recipes out. Or pick a dish and get the shopping list.
        </div>
      </div>
    ),
    { ...size },
  );
}
