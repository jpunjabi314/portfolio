import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "96px", background: "#1f45d6", color: "#ffffff" }}>
        <div style={{ display: "flex", fontSize: 88 }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 40, color: "#ffffff", marginTop: 16 }}>Computer engineer</div>
        <div style={{ display: "flex", fontSize: 32, color: "#ffffff", marginTop: 64 }}>jatinpunjabi.com</div>
      </div>
    ),
    size
  );
}
