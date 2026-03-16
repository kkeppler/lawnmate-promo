import React from "react";
import { Img, staticFile } from "remotion";

interface PhoneMockupProps {
  screenshot: string;
  rotation?: number;
  scale?: number;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  screenshot,
  rotation = 2,
  scale = 1,
}) => {
  const phoneWidth = 300;
  const phoneHeight = 650;
  const bezelWidth = 12;
  const borderRadius = 40;
  const screenRadius = 30;

  return (
    <div
      style={{
        transform: `rotate(${rotation}deg) scale(${scale})`,
        filter: "drop-shadow(0 20px 60px rgba(0, 0, 0, 0.3))",
      }}
    >
      {/* Phone body */}
      <div
        style={{
          width: phoneWidth,
          height: phoneHeight,
          backgroundColor: "#ffffff",
          borderRadius,
          padding: bezelWidth,
          position: "relative",
        }}
      >
        {/* Notch */}
        <div
          style={{
            position: "absolute",
            top: bezelWidth,
            left: "50%",
            transform: "translateX(-50%)",
            width: 120,
            height: 28,
            backgroundColor: "#ffffff",
            borderBottomLeftRadius: 16,
            borderBottomRightRadius: 16,
            zIndex: 10,
          }}
        />
        {/* Screen */}
        <div
          style={{
            width: phoneWidth - bezelWidth * 2,
            height: phoneHeight - bezelWidth * 2,
            borderRadius: screenRadius,
            overflow: "hidden",
            backgroundColor: "#000000",
          }}
        >
          <Img
            src={staticFile(screenshot)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    </div>
  );
};
