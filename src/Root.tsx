import { Composition, registerRoot } from "remotion";
import { Video } from "./Video";

const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LawnMatePromo"
      component={Video}
      durationInFrames={1800}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

registerRoot(RemotionRoot);
