import "@fontsource/noto-sans-jp/500.css";
import "@fontsource/noto-sans-jp/700.css";
import "@fontsource/noto-sans-jp/900.css";
import { cancelRender, continueRender, delayRender } from "remotion";

export const FONT = '"Noto Sans JP", sans-serif';

// The font is split into many files by character; load them all before rendering.
const handle = delayRender("Loading Noto Sans JP");
Promise.all([...document.fonts].map((face) => face.load()))
  .then(() => continueRender(handle))
  .catch((err) => cancelRender(err));
