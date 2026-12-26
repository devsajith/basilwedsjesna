import { ImageResponse } from "next/og";
import { invitationConfig } from "@/config/invitation";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "999px",
          background:
            "radial-gradient(circle at 32% 28%, #DCAAB3 0%, #C28D98 62%, #9C6572 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FFFAF5",
          fontFamily: "Georgia, serif",
          fontSize: "24px",
          fontWeight: 500,
          letterSpacing: "1px",
          border: "2px solid #F5DDE0",
        }}
      >
        {invitationConfig.initials.first}
        {invitationConfig.initials.second}
      </div>
    ),
    { ...size }
  );
}
