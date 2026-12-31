---
name: minecraft-style-text
description: マイクラ風(Minecraft風、ドット絵、ピクセル、レトロゲーム風)の文字を、登録済みフォント「マルモニカ」で作る。動画のテロップ、サムネイル、画像、Webで「マイクラ風の文字」「ドット文字」「ゲームっぽい字」を頼まれたら使う。
---

# マイクラ風の文字

フォント: `assets/x12y16pxMaruMonica.ttf`(ファミリー名 `x12y16pxMaruMonica`、Version 2025-09-03)
漢字、かな、英数字、記号に対応。横書き用。

## 見た目の決まり

- サイズは必ず16の倍数(64、96、128、160)。それ以外はドットが崩れる。1ドット = サイズ ÷ 16。
- 影は右下に1ドット、ぼかしなし。色は文字色の1/4の明るさ(白 `#FFFFFF` なら `#3F3F3F`)。
- 太字、斜体、ぼかし、グラデーションは使わない。位置は整数ピクセルに置く。
- 実写の上では1ドットの黒フチか、半透明の黒帯(50%)を足す。
- 色: 白 `#FFFFFF`、黄 `#FFFF55`、金 `#FFAA00`、赤 `#FF5555`、緑 `#55FF55`、水色 `#55FFFF`。
- 全角1文字の幅はサイズの3/4。横1080pxの縦動画では、128pxで1行9文字くらいまで。

## 作り方

**透過PNG**(ffmpegやCapCutなどに重ねる。要 Pillow)

    python3 scripts/render_text.py "ダイヤを\n発見!" out.png --size 128 --color yellow --outline

**Remotion / Web**: フォントを `public/` にコピーし、`@font-face` で読み込む。

    font-family: 'x12y16pxMaruMonica'; font-size: 128px;
    text-shadow: 8px 8px 0 #3F3F3F;   /* サイズ ÷ 16 */

**AIでの動画・画像生成**: 生成AIに文字を描かせず、生成後にこのフォントで重ねる。

テロップの動きは `short-video-playbook` の型と組み合わせる。拡大縮小の動きは、止まった時に等倍へ戻す。

## 利用条件

© 2021 患者長ひっく(hicc)。商用利用、加工、再配布は可、クレジット表記は任意。
フォント自体の販売と、自分が作者だと名乗ることは禁止。全文は `assets/x12y16pxMaruMonica_Readme.txt`。
Minecraft公式のフォントではない。公式ロゴの複製や、公式と誤解される見せ方には使わない。
