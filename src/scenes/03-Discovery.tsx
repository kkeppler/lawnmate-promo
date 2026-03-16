import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/DMSans";
import { TextReveal } from "../components/TextReveal";
import { colors } from "../styles/colors";

const { fontFamily } = loadFont();

export const Discovery: React.FC = () => {
  const frame = useCurrentFrame();

  // White flash fades out over first 20 frames
  const whiteFlash = interpolate(frame, [0, 20], [1, 0], {
    extrapolateRight: "clamp",
  });

  // Logo drops in with spring bounce from frame 15
  const logoProgress = interpolate(frame, [15, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2.5)),
  });

  const logoScale = interpolate(logoProgress, [0, 1], [0.3, 1]);
  const logoTranslateY = interpolate(logoProgress, [0, 1], [-200, 0]);
  const logoOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tagline appears after logo lands
  const taglineOpacity = interpolate(frame, [70, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream[50] }}>
      {/* Logo */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${logoScale}) translateY(${logoTranslateY}px)`,
          opacity: logoOpacity,
        }}
      >
        <Img
          src={staticFile("assets/logo/lawnmate-logo.png")}
          style={{ width: 180, height: 180 }}
        />
      </div>

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          top: "58%",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          opacity: taglineOpacity,
          padding: "0 200px",
        }}
      >
        <TextReveal
          text="Your lawn care plan, simplified."
          fontSize={52}
          fontWeight={500}
          color={colors.grass[700]}
          fontFamily={fontFamily}
        />
      </div>

      {/* White flash overlay */}
      <AbsoluteFill
        style={{
          backgroundColor: colors.white,
          opacity: whiteFlash,
        }}
      />
    </AbsoluteFill>
  );
};
