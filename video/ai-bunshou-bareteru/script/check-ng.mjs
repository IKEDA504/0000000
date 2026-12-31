// 画面に出る文字とナレーションに、指示書v1.1のNGワードがないか調べる
import fs from 'node:fs';
const NG='円,万,稼ぐ,紹介,無料,得,収,益,利益,料金,〇〇料,儲け,金,報酬,投資,株,値上げ,安値,高値,ギャンブル,価値,副業,売上,死,給料,給与,賃金,割引,ドル,$,＄,時,生活,無償,論,月給,日給,ギャラ,小遣い,おこづかい,プロフ,リンク,LINE,ライン,貰える,消された,URL,簡単に'.split(',');
const cues=JSON.parse(fs.readFileSync(new URL('../src/cues.json',import.meta.url)));
const jsx=fs.readFileSync(new URL('../src/Main.jsx',import.meta.url),'utf8').split('\n').filter(l=>!l.trim().startsWith('//')).join('\n');
const shown=(jsx.match(/[^\x00-\x7f]+/g)||[]).join('\n');
let bad=0;for(const w of NG){for(const c of cues)if((c.say+c.lines.join('')).includes(w)){console.log('NG',w,c.say);bad++} if(/[^\x00-\x7f]/.test(w)&&shown.includes(w)){console.log('NG画面',w);bad++}}
console.log(bad?`${bad}件`:'NGワードなし');process.exit(bad?1:0);
