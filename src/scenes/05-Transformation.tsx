import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/DMSans";
import { TextReveal } from "../components/TextReveal";
import { colors } from "../styles/colors";

const { fontFamily } = loadFont();

export const Transformation: React.FC = () => {
  const frame = useCurrentFrame();

  // Wipe progress: reveals lush lawn from left to right
  const wipeProgress = interpolate(frame, [30, 120], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });

  // Text appears after wipe completes
  const textOpacity = interpolate(frame, [130, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Neglected lawn (background — full frame) */}
      <Img
        src={staticFile("assets/backgrounds/neglected-lawn.jpg")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Lush lawn (foreground — clipped by wipe) */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          clipPath: `inset(0 ${100 - wipeProgress}% 0 0)`,
        }}
      >
        <Img
          src={staticFile("assets/backgrounds/lush-lawn.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Wipe edge line */}
      <div
        style={{
          position: "absolute",
          left: `${wipeProgress}%`,
          top: 0,
          width: 4,
          height: "100%",
          backgroundColor: colors.white,
          boxShadow: "0 0 20px rgba(255,255,255,0.8)",
          opacity: wipeProgress > 0 && wipeProgress < 100 ? 1 : 0,
        }}
      />

      {/* Dark overlay for text */}
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(0, 0, 0, ${interpolate(frame, [120, 140], [0, 0.35], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })})`,
        }}
      />

      {/* Text overlay */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: textOpacity,
          padding: "0 200px",
        }}
      >
        <TextReveal
          text="From guessing to growing."
          fontSize={68}
          fontWeight={700}
          color={colors.white}
          fontFamily={fontFamily}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
