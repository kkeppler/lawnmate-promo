import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

interface TextRevealProps {
  text: string;
  staggerFrames?: number;
  direction?: "up" | "down";
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  fontFamily?: string;
  textAlign?: React.CSSProperties["textAlign"];
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  staggerFrames = 3,
  direction = "up",
  fontSize = 60,
  fontWeight = 700,
  color = "#ffffff",
  fontFamily = "DM Sans, sans-serif",
  textAlign = "center",
}) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  const translateDirection = direction === "up" ? 1 : -1;

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent:
          textAlign === "center"
            ? "center"
            : textAlign === "right"
              ? "flex-end"
              : "flex-start",
        gap: fontSize * 0.3,
      }}
    >
      {words.map((word, i) => {
        const delay = i * staggerFrames;
        const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const translateY = interpolate(frame - delay, [0, 10], [20 * translateDirection, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.ease),
        });

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity,
              transform: `translateY(${translateY}px)`,
              fontSize,
              fontWeight,
              color,
              fontFamily,
              lineHeight: 1.2,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
