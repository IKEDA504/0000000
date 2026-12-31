# そのAI文章、バレてます（縦9:16・1080×1920・30fps）

- `src/cues.json` … テロップ、ナレーション文、表示フレーム数。`f` を変えると映像全体が追従する
- `src/Main.jsx` … 図解とスタイル
- `script/narration.md` … 音声用の原稿
- 準備 `npm i` / 書き出し `npm run render` / NGワード確認 `npm run check`
- v1 は音声なしの仮タイミング。音声が届いたら `f` を合わせ直す
