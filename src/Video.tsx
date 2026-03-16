import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { NeglectedLawn } from "./scenes/01-NeglectedLawn";
import { Overwhelm } from "./scenes/02-Overwhelm";
import { Discovery } from "./scenes/03-Discovery";
import { GuidedCare } from "./scenes/04-GuidedCare";
import { Transformation } from "./scenes/05-Transformation";
import { CTA } from "./scenes/06-CTA";
import { TransitionWipe } from "./components/TransitionWipe";
import { colors } from "./styles/colors";

// Crossfade wrapper — fades children out over durationInFrames
const FadeOut: React.FC<{ children: React.ReactNode; durationInFrames: number }> = ({
  children,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

export const Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream[50] }}>
      {/* === SCENES === */}

      {/* Scene 1: Neglected Lawn — 0:00-0:08 (frames 0-240) */}
      <Sequence from={0} durationInFrames={255} name="01-NeglectedLawn">
        <NeglectedLawn />
      </Sequence>
      {/* Crossfade: Scene 1 fades out over 15 frames overlapping Scene 2 */}
      <Sequence from={225} durationInFrames={15} name="01-to-02-crossfade">
        <FadeOut durationInFrames={15}>
          <NeglectedLawn />
        </FadeOut>
      </Sequence>

      {/* Scene 2: Overwhelm — 0:08-0:16 (frames 240-480) */}
      <Sequence from={240} durationInFrames={240} name="02-Overwhelm">
        <Overwhelm />
      </Sequence>
      {/* Scene 2→3 transition: handled by Discovery's white flash */}

      {/* Scene 3: Discovery — 0:16-0:24 (frames 480-720) */}
      <Sequence from={480} durationInFrames={240} name="03-Discovery">
        <Discovery />
      </Sequence>
      {/* Scene 3→4 transition: phone slides in from right (built into GuidedCare) */}

      {/* Scene 4: Guided Care — 0:24-0:44 (frames 720-1320) */}
      <Sequence from={720} durationInFrames={600} name="04-GuidedCare">
        <GuidedCare />
      </Sequence>

      {/* TransitionWipe: Scene 4→5 (plays at frame 1305 for 15 frames) */}
      <Sequence from={1305} durationInFrames={15} name="04-to-05-wipe">
        <TransitionWipe direction="left-to-right" durationInFrames={15} />
      </Sequence>

      {/* Scene 5: Transformation — 0:44-0:52 (frames 1320-1560) */}
      <Sequence from={1320} durationInFrames={255} name="05-Transformation">
        <Transformation />
      </Sequence>
      {/* Crossfade: Scene 5 fades out over 15 frames overlapping Scene 6 */}
      <Sequence from={1545} durationInFrames={15} name="05-to-06-crossfade">
        <FadeOut durationInFrames={15}>
          <Transformation />
        </FadeOut>
      </Sequence>

      {/* Scene 6: CTA — 0:52-1:00 (frames 1560-1800) */}
      <Sequence from={1560} durationInFrames={240} name="06-CTA">
        <CTA />
      </Sequence>

      {/* === AUDIO === */}

      {/* Background music — plays full duration, ducked when VO is active */}
      <Audio
        src={staticFile("assets/music/background.mp3")}
        volume={(f) => {
          // Duck to 25% when voiceover is playing, 60% in gaps
          const isVoiceoverActive = f < 1650;
          const baseVolume = isVoiceoverActive ? 0.25 : 0.6;
          // Fade in over first 30 frames
          const fadeIn = interpolate(f, [0, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          // Fade out over last 45 frames
          const fadeOut = interpolate(f, [1755, 1800], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return baseVolume * Math.min(fadeIn, fadeOut);
        }}
      />

      {/* Voiceover — per-scene segments synced to scene timing */}
      {/* Scene 1 VO: "You look at your lawn..." starts 1s in */}
      <Sequence from={30} durationInFrames={180} name="vo-scene-1">
        <Audio src={staticFile("assets/voiceover/scene-1.mp3")} volume={1} />
      </Sequence>

      {/* Scene 2 VO: "But where do you even start..." */}
      <Sequence from={255} durationInFrames={240} name="vo-scene-2">
        <Audio src={staticFile("assets/voiceover/scene-2.mp3")} volume={1} />
      </Sequence>

      {/* Scene 3 VO: "That's why we built LawnMate..." */}
      <Sequence from={510} durationInFrames={180} name="vo-scene-3">
        <Audio src={staticFile("assets/voiceover/scene-3.mp3")} volume={1} />
      </Sequence>

      {/* Scene 4 VO: "It tells you exactly what to do today..." */}
      <Sequence from={750} durationInFrames={540} name="vo-scene-4">
        <Audio src={staticFile("assets/voiceover/scene-4.mp3")} volume={1} />
      </Sequence>

      {/* Scene 5 VO: "No more guessing..." */}
      <Sequence from={1350} durationInFrames={180} name="vo-scene-5">
        <Audio src={staticFile("assets/voiceover/scene-5.mp3")} volume={1} />
      </Sequence>

      {/* Scene 6 VO: "Start your free lawn plan today." */}
      <Sequence from={1590} durationInFrames={120} name="vo-scene-6">
        <Audio src={staticFile("assets/voiceover/scene-6.mp3")} volume={1} />
      </Sequence>
    </AbsoluteFill>
  );
};
