import { ImageResponse } from "next/og";

export const alt = "Acme Pro";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background:
          "radial-gradient(circle at top left, rgba(33,81,209,0.18), transparent 32%), radial-gradient(circle at bottom right, rgba(183,100,36,0.24), transparent 28%), linear-gradient(180deg, #f7f1e6 0%, #f1e7d8 100%)",
        color: "#1f2430",
        fontFamily: '"Georgia", serif',
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 28,
          border: "1px solid rgba(31, 36, 48, 0.12)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "rgba(255,255,255,0.56)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#5b6575",
          }}
        >
          <span>Next.js Template</span>
          <span style={{ color: "#2151d1" }}>ACME</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 130,
              fontWeight: 400,
              letterSpacing: "-0.05em",
              lineHeight: 0.92,
              color: "#1f2430",
            }}
          >
            Acme Pro
          </div>
          <div
            style={{
              maxWidth: 780,
              fontSize: 34,
              lineHeight: 1.3,
              color: "#5b6575",
            }}
          >
            Locale-aware routing, structured content, metadata, tests, and CI in a reusable
            production-ready scaffold.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#5b6575",
          }}
        >
          <span style={{ letterSpacing: "0.22em", textTransform: "uppercase" }}>
            About • Features • i18n
          </span>
          <span style={{ color: "#b76424" }}>acme.example</span>
        </div>
      </div>
    </div>,
    size,
  );
}
