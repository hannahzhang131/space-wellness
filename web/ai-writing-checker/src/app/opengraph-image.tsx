import { ImageResponse } from "next/og";

export const alt = "AI Writing Checker: find phrases that sound like AI";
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
          background: "#faf8f4",
          color: "#1f2433",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 700, color: "#3346a8" }}>AI Writing Checker</div>
        <div style={{ marginTop: 40, fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
          Does your writing sound like AI?
        </div>
        <div style={{ marginTop: 36, display: "flex", fontSize: 36, color: "#646a7a" }}>
          <span>Let&apos;s&nbsp;</span>
          <span style={{ background: "#fde68a", color: "#1f2433", padding: "0 8px" }}>delve</span>
          <span>&nbsp;into&nbsp;</span>
          <span style={{ background: "#fde68a", color: "#1f2433", padding: "0 8px" }}>
            the rich tapestry
          </span>
          <span>&nbsp;of…</span>
        </div>
        <div style={{ marginTop: 36, fontSize: 30, color: "#646a7a" }}>
          Find the phrases that give it away. Free, runs in your browser.
        </div>
      </div>
    ),
    { ...size },
  );
}
