import { Composition } from "remotion";
import { ExcelReel } from "./ExcelReel";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ExcelReel"
    component={ExcelReel}
    durationInFrames={754}
    fps={30}
    width={1080}
    height={1920}
  />
);
