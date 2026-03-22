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

// Paw-print emoji badge that bounces in
const PawBadge: React.FC<{ delay: number }> = ({ delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 8 }, // bouncy entrance
  });
  return (
    <span
      style={{
        display: "inline-block",
        transform: `scale(${scale})`,
        fontSize: 56,
        lineHeight: 1,
      }}
    >
      🐾
    </span>
  );
};

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background gradient animates in
  const bgOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  // "Stop scrolling!" line slams down from top
  const hookY = interpolate(
    spring({ frame, fps, config: { damping: 200 } }),
    [0, 1],
    [-120, 0]
  );
  const hookOpacity = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Sub-headline slides up with delay
  const subSpring = spring({
    frame: frame - 0.6 * fps,
    fps,
    config: { damping: 200 },
  });
  const subY = interpolate(subSpring, [0, 1], [60, 0]);
  const subOpacity = interpolate(frame, [0.6 * fps, 1 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Question line fades in late
  const questionOpacity = interpolate(
    frame,
    [1.5 * fps, 2.2 * fps],
    [0, 1],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
  );
  const questionScale = interpolate(
    spring({ frame: frame - 1.5 * fps, fps, config: { damping: 200 } }),
    [0, 1],
    [0.85, 1]
  );

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${COLORS.darkTeal} 0%, ${COLORS.teal} 55%, ${COLORS.peach} 100%)`,
        opacity: bgOpacity,
        fontFamily,
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          top: -100,
          right: -120,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
          bottom: 200,
          left: -80,
        }}
      />

      {/* Safe-zone content area */}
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
          alignItems: "flex-start",
          gap: 28,
        }}
      >
        {/* Brand tag */}
        <div
          style={{
            background: "rgba(255,255,255,0.15)",
            borderRadius: 40,
            padding: "10px 28px",
            color: COLORS.white,
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: 1,
            opacity: hookOpacity,
          }}
        >
          Purrfect Wellness 🐱
        </div>

        {/* Hook headline */}
        <div
          style={{
            transform: `translateY(${hookY}px)`,
            opacity: hookOpacity,
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 900,
              color: COLORS.white,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            Wait —
          </div>
          <div
            style={{
              fontSize: 80,
              fontWeight: 900,
              color: COLORS.peach,
              lineHeight: 1.05,
              letterSpacing: -1,
            }}
          >
            are you doing
            <br />
            this too?
          </div>
        </div>

        {/* Paw badges */}
        <div style={{ display: "flex", gap: 16, opacity: subOpacity }}>
          <PawBadge delay={0.6 * fps} />
          <PawBadge delay={0.75 * fps} />
          <PawBadge delay={0.9 * fps} />
        </div>

        {/* Sub-headline */}
        <div
          style={{
            transform: `translateY(${subY}px)`,
            opacity: subOpacity,
          }}
        >
          <div
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: COLORS.white,
              lineHeight: 1.3,
            }}
          >
            3 things most pet
            <br />
            parents overthink
            <br />
            <span style={{ color: COLORS.peach }}>every. single. day.</span>
          </div>
        </div>

        {/* Relatable question */}
        <div
          style={{
            background: "rgba(255,255,255,0.12)",
            borderRadius: 20,
            padding: "20px 28px",
            opacity: questionOpacity,
            transform: `scale(${questionScale})`,
          }}
        >
          <div
            style={{
              fontSize: 38,
              fontWeight: 700,
              color: COLORS.white,
              lineHeight: 1.4,
            }}
          >
            If you've googled "is my pet
            <br />
            okay" at 2am — this is for you 💙
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
