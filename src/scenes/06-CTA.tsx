import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/DMSans";
import { colors } from "../styles/colors";

const { fontFamily } = loadFont();

export const CTA: React.FC = () => {
  const frame = useCurrentFrame();

  // Logo fades and scales in
  const logoProgress = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const logoScale = interpolate(logoProgress, [0, 1], [0.8, 1]);
  const logoOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // CTA text fades in after logo
  const ctaOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle pulse on CTA text
  const ctaScale = interpolate(
    frame % 60,
    [0, 30, 60],
    [1, 1.03, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.grass[600],
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
      }}
    >
      {/* Logo */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
        }}
      >
        <Img
          src={staticFile("assets/logo/lawnmate-logo.png")}
          style={{
            width: 160,
            height: 160,
            borderRadius: 32,
          }}
        />
      </div>

      {/* App name */}
      <div
        style={{
          opacity: logoOpacity,
          fontSize: 64,
          fontWeight: 700,
          color: colors.white,
          fontFamily,
          letterSpacing: -1,
        }}
      >
        LawnMate
      </div>

      {/* CTA text */}
      <div
        style={{
          opacity: ctaOpacity,
          transform: `scale(${ctaScale})`,
          fontSize: 36,
          fontWeight: 500,
          color: colors.cream[100],
          fontFamily,
        }}
      >
        Start your free lawn plan today.
      </div>
    </AbsoluteFill>
  );
};
