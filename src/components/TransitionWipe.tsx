import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { colors } from "../styles/colors";

interface TransitionWipeProps {
  direction?: "left-to-right" | "right-to-left";
  durationInFrames?: number;
  color?: string;
}

export const TransitionWipe: React.FC<TransitionWipeProps> = ({
  direction = "left-to-right",
  durationInFrames = 15,
  color = colors.grass[600],
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });

  const translateX =
    direction === "left-to-right"
      ? interpolate(progress, [0, 0.5, 1], [-100, 0, 100])
      : interpolate(progress, [0, 0.5, 1], [100, 0, -100]);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: color,
        transform: `translateX(${translateX}%)`,
        zIndex: 100,
      }}
    />
  );
};
