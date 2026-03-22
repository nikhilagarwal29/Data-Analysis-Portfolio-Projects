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

type TipSceneProps = {
  number: number;      // 1 | 2 | 3
  emoji: string;
  myth: string;        // the "overthinking" belief
  truth: string;       // the reassuring reality
  accentColor: string;
  bgFrom: string;
  bgTo: string;
};

// Animated checkmark pill
const TruthPill: React.FC<{ text: string; delay: number; accentColor: string }> = ({
  text,
  delay,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const x = interpolate(s, [0, 1], [-80, 0]);
  const opacity = interpolate(frame, [delay, delay + 0.4 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        transform: `translateX(${x}px)`,
        opacity,
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: "50%",
          background: accentColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          fontSize: 28,
          fontWeight: 900,
          color: COLORS.white,
        }}
      >
        ✓
      </div>
      <div
        style={{
          fontSize: 42,
          fontWeight: 800,
          color: COLORS.charcoal,
          lineHeight: 1.3,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const TipScene: React.FC<TipSceneProps> = ({
  number,
  emoji,
  myth,
  truth,
  accentColor,
  bgFrom,
  bgTo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene fade-in
  const sceneOpacity = interpolate(frame, [0, 0.4 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Number badge springs in
  const badgeScale = spring({ frame, fps, config: { damping: 8 } });

  // Myth card slides in from right
  const mythSpring = spring({ frame: frame - 0.4 * fps, fps, config: { damping: 200 } });
  const mythX = interpolate(mythSpring, [0, 1], [120, 0]);
  const mythOpacity = interpolate(frame, [0.4 * fps, 0.8 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Truth section fades up
  const truthDelay = 1.2 * fps;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${bgFrom} 0%, ${bgTo} 100%)`,
        opacity: sceneOpacity,
        fontFamily,
      }}
    >
      {/* Decorative blob */}
      <div
        style={{
          position: "absolute",
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.08)",
          bottom: -80,
          right: -140,
        }}
      />

      {/* Safe-zone content */}
      <div
        style={{
          position: "absolute",
          top: SAFE_ZONE,
          left: SAFE_ZONE,
          right: SAFE_ZONE,
          bottom: SAFE_ZONE,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          gap: 40,
          paddingTop: 40,
        }}
      >
        {/* Number + emoji header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            transform: `scale(${badgeScale})`,
            transformOrigin: "left center",
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              background: accentColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 52,
              fontWeight: 900,
              color: COLORS.white,
              boxShadow: `0 8px 32px rgba(0,0,0,0.2)`,
            }}
          >
            {number}
          </div>
          <div style={{ fontSize: 72 }}>{emoji}</div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: COLORS.white,
              opacity: 0.85,
            }}
          >
            Overthink #{number}
          </div>
        </div>

        {/* Myth card — the "I know this feeling" moment */}
        <div
          style={{
            background: "rgba(255,255,255,0.18)",
            borderRadius: 28,
            padding: "36px 40px",
            transform: `translateX(${mythX}px)`,
            opacity: mythOpacity,
            borderLeft: `8px solid ${accentColor}`,
          }}
        >
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              color: COLORS.white,
              opacity: 0.7,
              marginBottom: 12,
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            Sound familiar?
          </div>
          <div
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: COLORS.white,
              lineHeight: 1.25,
            }}
          >
            "{myth}"
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 3,
            background: "rgba(255,255,255,0.2)",
            borderRadius: 2,
            opacity: interpolate(frame, [truthDelay - 0.2 * fps, truthDelay], [0, 1], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }),
          }}
        />

        {/* Truth — reassuring answer */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: COLORS.white,
              opacity: interpolate(frame, [truthDelay, truthDelay + 0.5 * fps], [0, 0.75], {
                extrapolateRight: "clamp",
                extrapolateLeft: "clamp",
              }),
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            The truth 👇
          </div>
          <TruthPill
            text={truth}
            delay={truthDelay + 0.2 * fps}
            accentColor={accentColor}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
