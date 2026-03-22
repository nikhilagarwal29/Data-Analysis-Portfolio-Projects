import React from "react";
import { Composition, Folder } from "remotion";
import { PurrfectReel } from "./PurrfectReel";
import { FPS, WIDTH, HEIGHT, HOOK_DURATION_S, TIP_DURATION_S, CTA_DURATION_S, TRANSITION_FRAMES } from "./constants";

// Total frames: sum of all scenes minus overlapping transition frames
const SCENE_COUNT = 5; // hook + 3 tips + cta
const TRANSITION_COUNT = 4; // between each scene
const totalFrames =
  Math.round(HOOK_DURATION_S * FPS) +
  Math.round(TIP_DURATION_S * FPS) * 3 +
  Math.round(CTA_DURATION_S * FPS) -
  TRANSITION_FRAMES * TRANSITION_COUNT;

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Purrfect-Wellness">
      <Composition
        id="PurrfectWellnessReel"
        component={PurrfectReel}
        durationInFrames={totalFrames}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </Folder>
  );
};
