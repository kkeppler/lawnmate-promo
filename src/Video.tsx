import { AbsoluteFill } from "remotion";
import { colors } from "./styles/colors";

export const Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream[50] }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          fontSize: 60,
          fontFamily: "sans-serif",
          color: colors.grass[600],
        }}
      >
        LawnMate Promo — Placeholder
      </div>
    </AbsoluteFill>
  );
};
