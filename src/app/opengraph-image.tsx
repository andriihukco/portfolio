import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Andrii Huk — Product Designer & UI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0a0a0c 0%, #111827 100%)",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top row */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: "#f5f5f7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              fontWeight: "700",
              color: "#0a0a0c",
            }}
          >
            AH
          </div>
          <span
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "rgba(255,255,255,0.4)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            andriihuk.design
          </span>
        </div>

        {/* Main content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "13px",
              fontWeight: "600",
              color: "#30d158",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#30d158",
              }}
            />
            Available for contract roles
          </div>

          <div
            style={{
              fontSize: "58px",
              fontWeight: "800",
              color: "#f5f5f7",
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              maxWidth: "900px",
            }}
          >
            Product Designer &amp;{" "}
            <span style={{ color: "#2997ff" }}>UI Engineer</span>
          </div>

          <div
            style={{
              fontSize: "22px",
              color: "rgba(255,255,255,0.55)",
              fontWeight: "400",
              maxWidth: "700px",
              lineHeight: 1.4,
            }}
          >
            Crafting hyper-performant, accessible interfaces with calm structure and sharp edges.
          </div>
        </div>

        {/* Bottom metrics */}
        <div style={{ display: "flex", gap: "32px" }}>
          {[
            { value: "99%", label: "Lighthouse Score" },
            { value: "44px", label: "Min Touch Target" },
            { value: "+12%", label: "Checkout conversion" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                padding: "16px 24px",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  color: "#f5f5f7",
                  letterSpacing: "-0.03em",
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.4)",
                  fontWeight: "500",
                  letterSpacing: "0.04em",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
