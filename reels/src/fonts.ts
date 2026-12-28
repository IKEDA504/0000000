import "@fontsource/noto-sans-jp/500.css";
import "@fontsource/noto-sans-jp/700.css";
import "@fontsource/noto-sans-jp/900.css";
import { continueRender, delayRender } from "remotion";

export const FONT = '"Noto Sans JP", sans-serif';

// The font is split into many files by character, so request every glyph up front.
const GLYPHS =
  'Excelの関数もう覚えなくていいですこの売上表から月合計を一発で出します日付ChatGPTに形と出したい答えるだけ列がD2初日例入れたらそ式作って返きた貼ば完成変自動わり次使うときめ保存しねコピペこう送円年、。「」（）：＋→？!=SUMIFS(B:B,A:A,">="&D2,"<"EDATE1)0123456789/ABCDE';

const handle = delayRender("Loading Noto Sans JP");
Promise.all(
  [500, 700, 900].map((w) =>
    document.fonts.load(`${w} 40px "Noto Sans JP"`, GLYPHS),
  ),
)
  .then(() => continueRender(handle))
  .catch((err) => {
    throw err;
  });
