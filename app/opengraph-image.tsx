import { ImageResponse } from "next/og";
import { invitationConfig } from "@/config/invitation";

export const alt = `${invitationConfig.groom.firstName} & ${invitationConfig.bride.firstName} — ${invitationConfig.event.ceremonyTitle}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #FFFAF5 0%, #F5DDE0 48%, #E9E2F0 78%, #DCE5D8 100%)",
          padding: "56px",
          fontFamily: "Georgia, serif",
          color: "#5A3C45",
          position: "relative",
        }}
      >
        {/* Outer fine editorial frame */}
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "2px solid rgba(194, 141, 152, 0.55)",
            borderRadius: "24px",
            display: "flex",
          }}
        />
        {/* Inner delicate frame */}
        <div
          style={{
            position: "absolute",
            inset: "42px",
            border: "1px solid rgba(194, 141, 152, 0.35)",
            borderRadius: "16px",
            display: "flex",
          }}
        />

        {/* Monogram Wax Seal Accent */}
        <div
          style={{
            width: "84px",
            height: "84px",
            borderRadius: "999px",
            background: "radial-gradient(circle at 35% 30%, #DCAAB3, #C28D98 60%, #9C6572)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFAF5",
            fontSize: "26px",
            letterSpacing: "3px",
            marginBottom: "28px",
            boxShadow: "0 14px 30px rgba(90, 60, 69, 0.2)",
          }}
        >
          {invitationConfig.initials.first}&amp;{invitationConfig.initials.second}
        </div>

        {/* Eyebrow */}
        <div
          style={{
            fontSize: "20px",
            letterSpacing: "8px",
            textTransform: "uppercase",
            color: "#79545E",
            marginBottom: "18px",
            fontFamily: "sans-serif",
          }}
        >
          {invitationConfig.event.ceremonyTitle}
        </div>

        {/* Couple Names */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "24px",
            fontSize: "92px",
            fontWeight: 400,
            color: "#5A3C45",
            lineHeight: 1.05,
          }}
        >
          <span>{invitationConfig.groom.firstName}</span>
          <span style={{ fontStyle: "italic", color: "#C28D98", fontSize: "78px" }}>
            &amp;
          </span>
          <span>{invitationConfig.bride.firstName}</span>
        </div>

        {/* Decorative divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginTop: "28px",
            marginBottom: "22px",
          }}
        >
          <div style={{ width: "90px", height: "1px", background: "#C28D98" }} />
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "999px",
              background: "#C28D98",
            }}
          />
          <div style={{ width: "90px", height: "1px", background: "#C28D98" }} />
        </div>

        {/* Event Date & Invite Line */}
        <div
          style={{
            fontSize: "28px",
            color: "#79545E",
            fontStyle: "italic",
          }}
        >
          {invitationConfig.event.displayDate}
        </div>
        <div
          style={{
            fontSize: "18px",
            color: "#8F7279",
            marginTop: "14px",
            fontFamily: "sans-serif",
            letterSpacing: "2px",
          }}
        >
          Tap to open your digital invitation
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
