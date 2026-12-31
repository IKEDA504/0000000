import { Composition, Still } from "remotion";
import { AskReel } from "./AskReel";
import { Carousel } from "./Carousel";
import {
  AskCover,
  ExcelCover,
  KimonoCover,
  PdfCover,
  PosterCover,
  TidyCover,
} from "./Covers";
import { ExcelReel } from "./ExcelReel";
import { KIMONO_FRAMES, KimonoReel } from "./KimonoReel";
import { PdfReel } from "./PdfReel";
import { PosterReel } from "./PosterReel";
import { POLLS, StoryPoll } from "./StoryPolls";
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
      durationInFrames={778}
      {...format}
    />
    <Composition
      id="PdfReel"
      component={PdfReel}
      durationInFrames={695}
      {...format}
    />
    <Composition
      id="TidyReel"
      component={TidyReel}
      durationInFrames={710}
      {...format}
    />
    <Composition
      id="KimonoReel"
      component={KimonoReel}
      durationInFrames={KIMONO_FRAMES}
      defaultProps={{
        shrine: "kimono/shrine.jpg",
        plum: "kimono/plum.jpg",
        voice: true,
      }}
      {...format}
    />
    <Still
      id="KimonoCover"
      component={KimonoCover}
      width={1080}
      height={1920}
    />
    <Still id="ExcelCover" component={ExcelCover} width={1080} height={1920} />
    <Still
      id="PosterCover"
      component={PosterCover}
      width={1080}
      height={1920}
    />
    <Still id="AskCover" component={AskCover} width={1080} height={1920} />
    <Still id="PdfCover" component={PdfCover} width={1080} height={1920} />
    <Still id="TidyCover" component={TidyCover} width={1080} height={1920} />
    {[1, 2, 3, 4, 5, 6, 7, 8].map((page) => (
      <Still
        key={page}
        id={`Carousel${page}`}
        component={Carousel}
        width={1080}
        height={1350}
        defaultProps={{ page }}
      />
    ))}
    {POLLS.map((_, index) => (
      <Still
        key={index}
        id={`StoryPoll${index + 1}`}
        component={StoryPoll}
        width={1080}
        height={1920}
        defaultProps={{ index }}
      />
    ))}
  </>
);
