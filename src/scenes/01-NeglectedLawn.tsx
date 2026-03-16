import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/DMSans";
import { TextReveal } from "../components/TextReveal";
import { colors } from "../styles/colors";

const { fontFamily } = loadFont();

export const NeglectedLawn: React.FC = () => {
  const frame = useCurrentFrame();

  // Slow zoom: scale from 1.0 to 1.15 over 240 frames
  const scale = interpolate(frame, [0, 240], [1.0, 1.15], {
    extrapolateRight: "clamp",
  });

  // Parallax: background drifts up slowly, text stays centered
  const bgTranslateY = interpolate(frame, [0, 240], [0, -15], {
    extrapolateRight: "clamp",
  });

  // Darken overlay fades in slightly for text readability
  const overlayOpacity = interpolate(frame, [0, 60], [0.2, 0.45], {
    extrapolateRight: "clamp",
  });

  // Text appears after 60 frames (2 seconds)
  const textOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Background lawn image with zoom */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/backgrounds/neglected-lawn.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale}) translateY(${bgTranslateY}px)`,
          }}
        />
      </div>

      {/* Dark overlay for text readability */}
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})`,
        }}
      />

      {/* Text */}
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
          text="Your lawn deserves better."
          fontSize={72}
          fontWeight={700}
          color={colors.white}
          fontFamily={fontFamily}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
