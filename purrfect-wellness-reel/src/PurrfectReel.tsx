import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { COLORS, FPS, HOOK_DURATION_S, TIP_DURATION_S, CTA_DURATION_S, TRANSITION_FRAMES } from "./constants";
import { HookScene } from "./scenes/HookScene";
import { TipScene } from "./scenes/TipScene";
import { CTAScene } from "./scenes/CTAScene";

export const PurrfectReel: React.FC = () => {
  const hookFrames = Math.round(HOOK_DURATION_S * FPS);
  const tipFrames = Math.round(TIP_DURATION_S * FPS);
  const ctaFrames = Math.round(CTA_DURATION_S * FPS);

  const fadeTiming = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <TransitionSeries>
      {/* Scene 1 — Scroll-stopping hook */}
      <TransitionSeries.Sequence durationInFrames={hookFrames}>
        <HookScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={fadeTiming} />

      {/* Scene 2 — Tip 1: Food anxiety */}
      <TransitionSeries.Sequence durationInFrames={tipFrames}>
        <TipScene
          number={1}
          emoji="🍽️"
          myth="Am I feeding them the right amount?"
          truth="A healthy weight & energy level matters more than exact portion math."
          accentColor={COLORS.coral}
          bgFrom="#2C5364"
          bgTo="#4A9D7C"
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={fadeTiming} />

      {/* Scene 3 — Tip 2: Vet visit frequency */}
      <TransitionSeries.Sequence durationInFrames={tipFrames}>
        <TipScene
          number={2}
          emoji="🩺"
          myth="Should I go to the vet every time something seems off?"
          truth="Most minor behaviour changes are normal. Annual check-ups catch real issues early."
          accentColor={COLORS.accent}
          bgFrom="#3A1C71"
          bgTo="#D76D77"
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={fadeTiming} />

      {/* Scene 4 — Tip 3: Playtime guilt */}
      <TransitionSeries.Sequence durationInFrames={tipFrames}>
        <TipScene
          number={3}
          emoji="🎾"
          myth="Am I giving them enough attention and playtime?"
          truth="Quality beats quantity — 15 focused minutes of play means the world to them."
          accentColor="#7B61FF"
          bgFrom="#1A1A2E"
          bgTo="#16213E"
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={fadeTiming} />

      {/* Scene 5 — Emotional CTA */}
      <TransitionSeries.Sequence durationInFrames={ctaFrames}>
        <CTAScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
