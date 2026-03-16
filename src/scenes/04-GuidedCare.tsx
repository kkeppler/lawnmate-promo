import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/DMSans";
import { PhoneMockup } from "../components/PhoneMockup";
import { TextReveal } from "../components/TextReveal";
import { colors } from "../styles/colors";

const { fontFamily } = loadFont();

const screenshots = [
  { file: "assets/screenshots/action-feed.png", caption: "See exactly what to do today" },
  { file: "assets/screenshots/schedule.png", caption: "Month-by-month game plan" },
  { file: "assets/screenshots/pest-center.png", caption: "Identify and treat problems fast" },
  { file: "assets/screenshots/journal.png", caption: "Track your lawn's transformation" },
];

const FRAMES_PER_SCREENSHOT = 150; // 5 seconds each

export const GuidedCare: React.FC = () => {
  const frame = useCurrentFrame();

  // Phone slides in from right over first 30 frames
  const phoneEnterX = interpolate(frame, [0, 30], [800, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  // Phone slides out to left over last 20 frames
  const phoneExitX = interpolate(frame, [580, 600], [0, -800], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.ease),
  });

  const phoneSlideX = frame < 580 ? phoneEnterX : phoneExitX;

  // Determine which screenshot is active + crossfade progress
  const screenshotIndex = Math.min(
    Math.floor(frame / FRAMES_PER_SCREENSHOT),
    screenshots.length - 1
  );
  const nextIndex = Math.min(screenshotIndex + 1, screenshots.length - 1);
  const localScreenshotFrame = frame - screenshotIndex * FRAMES_PER_SCREENSHOT;

  // Crossfade: outgoing fades out, incoming fades in over 20 frames at end of each slot
  const crossfadeStart = FRAMES_PER_SCREENSHOT - 20;
  const outgoingOpacity = localScreenshotFrame >= crossfadeStart
    ? interpolate(localScreenshotFrame, [crossfadeStart, FRAMES_PER_SCREENSHOT], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const incomingOpacity = 1 - outgoingOpacity;

  // Caption text fade — resets for each screenshot
  const captionOpacity = interpolate(localScreenshotFrame, [10, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const currentScreenshot = screenshots[screenshotIndex];
  const nextScreenshot = screenshots[nextIndex];

  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream[50] }}>
      {/* Phone mockup — left side */}
      <div
        style={{
          position: "absolute",
          left: "15%",
          top: "50%",
          transform: `translateY(-50%) translateX(${phoneSlideX}px)`,
        }}
      >
        {/* Outgoing screenshot */}
        <div style={{ position: "absolute", opacity: outgoingOpacity }}>
          <PhoneMockup
            screenshot={currentScreenshot.file}
            rotation={2}
            scale={1.1}
          />
        </div>
        {/* Incoming screenshot (crossfade) */}
        {screenshotIndex !== nextIndex && (
          <div style={{ position: "absolute", opacity: incomingOpacity }}>
            <PhoneMockup
              screenshot={nextScreenshot.file}
              rotation={2}
              scale={1.1}
            />
          </div>
        )}
      </div>

      {/* Caption — right side */}
      <div
        style={{
          position: "absolute",
          right: "5%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "40%",
          opacity: captionOpacity,
        }}
      >
        <TextReveal
          text={currentScreenshot.caption}
          fontSize={48}
          fontWeight={700}
          color={colors.grass[700]}
          fontFamily={fontFamily}
          textAlign="left"
        />
      </div>

      {/* Progress dots */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 12,
        }}
      >
        {screenshots.map((_, i) => {
          const dotOpacity = i === screenshotIndex ? 1 : 0.4;
          return (
            <div
              key={i}
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: colors.grass[600],
                opacity: dotOpacity,
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
