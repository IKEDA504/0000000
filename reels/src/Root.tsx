import { Composition } from "remotion";
import { AskReel } from "./AskReel";
import { ExcelReel } from "./ExcelReel";
import { PdfReel } from "./PdfReel";
import { PosterReel } from "./PosterReel";
import { TidyReel } from "./TidyReel";

const format = { fps: 30, width: 1080, height: 1920 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="ExcelReel"
      component={ExcelReel}
      durationInFrames={754}
      {...format}
    />
    <Composition
      id="PosterReel"
      component={PosterReel}
      durationInFrames={642}
      {...format}
    />
    <Composition
      id="AskReel"
      component={AskReel}
      durationInFrames={766}
      {...format}
    />
    <Composition
      id="PdfReel"
      component={PdfReel}
      durationInFrames={671}
      {...format}
    />
    <Composition
      id="TidyReel"
      component={TidyReel}
      durationInFrames={710}
      {...format}
    />
  </>
);
