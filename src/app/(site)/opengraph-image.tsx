import { ImageResponse } from "next/og";

export const alt = "Coach Blanca Mejía, entrenadora personal en Escobedo, N.L.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: 72,
        background: "#111111",
        color: "white",
        position: "relative",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -120,
          top: 260,
          width: 900,
          height: 70,
          background: "#FFC800",
          transform: "rotate(-24deg)",
        }}
      />
      <div
        style={{
          fontSize: 34,
          color: "#FFC800",
          fontWeight: 700,
          letterSpacing: 2,
        }}
      >
        COACH BLANCA MEJÍA
      </div>
      <div
        style={{
          fontSize: 76,
          fontWeight: 800,
          lineHeight: 1.05,
          marginTop: 16,
          maxWidth: 900,
        }}
      >
        Empieza en el gym sin miedo, con un plan hecho para ti
      </div>
      <div style={{ fontSize: 30, color: "#c9c9c9", marginTop: 24 }}>
        Entrenadora personal · Escobedo, N.L. · Presencial y en línea
      </div>
    </div>,
    size,
  );
}
