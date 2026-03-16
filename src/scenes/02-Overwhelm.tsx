import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/DMSans";
import { colors } from "../styles/colors";

const { fontFamily } = loadFont();

const fragments = [
  { text: "Fertilize? When?", size: 48, weight: 700 },
  { text: "Pre-emergent?", size: 36, weight: 500 },
  { text: "What's this brown patch?", size: 42, weight: 700 },
  { text: "Grubs??", size: 56, weight: 800 },
  { text: "Dethatch?", size: 32, weight: 500 },
  { text: "Overseed?", size: 38, weight: 600 },
  { text: "Soil pH?", size: 44, weight: 700 },
  { text: "Crabgrass!", size: 52, weight: 800 },
  { text: "Aerate?", size: 34, weight: 500 },
  { text: "When to mow?", size: 40, weight: 600 },
];

// Deterministic pseudo-random based on index
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

interface FragmentPosition {
  endX: number;
  endY: number;
  startX: number;
  startY: number;
  rotation: number;
  delay: number;
}

export const Overwhelm: React.FC = () => {
  const frame = useCurrentFrame();
  const totalFrames = 240;
  const animateFrames = 180; // 6 seconds of entry
  const freezeStart = 180; // last 2 seconds freeze + blur

  const positions = useMemo<FragmentPosition[]>(() => {
    return fragments.map((_, i) => {
      const r = seededRandom;
      const endX = r(i * 10 + 1) * 60 + 20; // 20-80% from left
      const endY = r(i * 10 + 2) * 60 + 20; // 20-80% from top
      const rotation = (r(i * 10 + 3) - 0.5) * 30; // -15 to +15 degrees

      // Start from random edge
      const edge = Math.floor(r(i * 10 + 4) * 4);
      let startX = endX;
      let startY = endY;
      if (edge === 0) startY = -15; // top
      if (edge === 1) startY = 115; // bottom
      if (edge === 2) startX = -20; // left
      if (edge === 3) startX = 120; // right

      const delay = (i / fragments.length) * animateFrames * 0.8;

      return { endX, endY, startX, startY, rotation, delay };
    });
  }, []);

  // Global blur for freeze effect
  const blur = interpolate(frame, [freezeStart, totalFrames], [0, 8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.cream[100],
        filter: `blur(${blur}px)`,
      }}
    >
      {fragments.map((frag, i) => {
        const pos = positions[i];
        const localFrame = frame - pos.delay;

        const progress = interpolate(localFrame, [0, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.5)),
        });

        const x = interpolate(progress, [0, 1], [pos.startX, pos.endX]);
        const y = interpolate(progress, [0, 1], [pos.startY, pos.endY]);
        const opacity = interpolate(localFrame, [0, 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              transform: `translate(-50%, -50%) rotate(${pos.rotation}deg)`,
              fontSize: frag.size,
              fontWeight: frag.weight,
              fontFamily,
              color: colors.soil[700],
              opacity,
              whiteSpace: "nowrap",
            }}
          >
            {frag.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
