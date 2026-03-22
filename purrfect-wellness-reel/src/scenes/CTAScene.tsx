import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { COLORS, SAFE_ZONE } from "../constants";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "800", "900"],
  subsets: ["latin"],
});

// Animated action chip
const ActionChip: React.FC<{ text: string; delay: number; bg: string }> = ({
  text,
  delay,
  bg,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 8 } });
  const scale = interpolate(s, [0, 1], [0.6, 1]);
  const opacity = interpolate(frame, [delay, delay + 0.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  return (
    <div
      style={{
        background: bg,
        borderRadius: 60,
        padding: "22px 44px",
        fontSize: 44,
        fontWeight: 800,
        color: COLORS.white,
        transform: `scale(${scale})`,
        opacity,
        textAlign: "center",
        boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
      }}
    >
      {text}
    </div>
  );
};

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  const headlineSpring = spring({ frame, fps, config: { damping: 200 } });
  const headlineY = interpolate(headlineSpring, [0, 1], [80, 0]);
  const headlineOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Pulsing heart animation
  const heartPulse = spring({
    frame: frame % (1.2 * fps),
    fps,
    config: { stiffness: 300, damping: 12 },
  });
  const heartScale = interpolate(heartPulse, [0, 1], [1, 1.18]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${COLORS.darkTeal} 0%, ${COLORS.teal} 60%, ${COLORS.coral} 100%)`,
        opacity: bgOpacity,
        fontFamily,
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
          top: -180,
          left: -160,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.07)",
          bottom: 60,
          right: -100,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: SAFE_ZONE,
          left: SAFE_ZONE,
          right: SAFE_ZONE,
          bottom: SAFE_ZONE,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 40,
          textAlign: "center",
        }}
      >
        {/* Pulsing heart */}
        <div
          style={{
            fontSize: 100,
            transform: `scale(${heartScale})`,
            display: "inline-block",
          }}
        >
          🐾
        </div>

        {/* Main message */}
        <div
          style={{
            transform: `translateY(${headlineY}px)`,
            opacity: headlineOpacity,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: COLORS.white,
              lineHeight: 1.15,
              letterSpacing: -1,
            }}
          >
            You're not a bad
            <br />
            pet parent.
          </div>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              color: COLORS.peach,
              lineHeight: 1.2,
              marginTop: 16,
            }}
          >
            You're just a really
            <br />
            loving one. 💙
          </div>
        </div>

        {/* Brand line */}
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: "rgba(255,255,255,0.8)",
            opacity: interpolate(frame, [1.5 * fps, 2 * fps], [0, 1], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }),
          }}
        >
          Purrfect Wellness — stress-free pet care
        </div>

        {/* Action chips */}
        <div
          style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}
        >
          <ActionChip
            text="💾 Save this for your next 2am panic"
            delay={2 * fps}
            bg={COLORS.coral}
          />
          <ActionChip
            text="👇 Follow for more calm pet tips"
            delay={2.4 * fps}
            bg={COLORS.accent}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
