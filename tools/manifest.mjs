// רשימת ההקלטות: אוסף מתוכן השיעורים כל מחרוזת באנגלית שהאפליקציה משמיעה.
// הרצה: node tools/manifest.mjs
//   כותב את audio/index.json (מפתח → קובץ, רק לקבצים שקיימים)
//   וכותב את tools/needed.json: מה עוד חסר להקליט ({key, text, file}).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1')),'..');
const ctx={window:{}};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root,'js/content.js'),'utf8'),ctx);
const C=ctx.window.CONTENT;
const {fileFor}=createRequire(import.meta.url)(path.join(root,'js/audio.js'));

const items=new Map();
const add=(key,text=key)=>{if(key&&!items.has(key))items.set(key,{key,text,file:fileFor(key)})};
for(const c of Object.keys(C.LETTER_SAY)){add('letter:'+c,`The letter ${c}.`);add(c==='X'?'X is in box.':`${c} is for ${C.LETTER_WORD[c]}.`)}
for(const w of Object.keys(C.W))add(w);
/* גם הכללים שמחכים לשלב 3 (LATER), כדי שההקלטות שלהם יישמרו */
for(const l of [...C.LESSONS,...(C.LATER||[])]){const g=l.gram;if(!g)continue;
 g.ex.forEach(([en])=>add(en));
 [...g.p,...g.c].forEach(it=>add(it.s?(it.s.includes('___')?it.s.replace('___',it.o[0]):it.s+' '+it.o[0]):it.o[0]));
 (l.read||[]).forEach(r=>add(r.s))}
/* הסיפורים של סוף השלב: המשפט באנגלית בכל עמוד */
Object.values(C.STORIES||{}).forEach(s=>s.pages.forEach(q=>q.p?q.p.filter(t=>/^[a-z]/.test(t)).forEach(t=>{const w=t.replace(/[.!?,]+$/,'');add('piko:'+w,w[0].toUpperCase()+w.slice(1)+'!')}):add(q.en)));
C.PRAISE.forEach(t=>add(t));add(C.LESSON_END);
/* עידוד באנגלית ובעברית, משפטי רצף, וההוראות של שושו בעברית (מפתח he:טקסט) */
const pairs=[...C.CHEER,...Object.values(C.STREAK)];
pairs.forEach(([en])=>add(en));
[...pairs.map(x=>x[1]),C.LESSON_END_HE,...C.HE_SAY,...C.LETTER_INTRO,...Object.keys(C.LETTER_SAY).map(C.LETTER_HE)].forEach(t=>add('he:'+t,t));

/* השלב המקדים: ההסברים בעברית והמילים באנגלית */
C.PRE.forEach(P=>P.steps.forEach(x=>{(x.say||[]).forEach(t=>add("he:"+t,t));(x.words||[]).forEach(w=>add(w));(x.hear||[]).forEach(w=>add(w))}));Object.keys(C.PW).forEach(w=>add(w));
/* 1000 המילים (js/words1000.js): המפתח הוא המילה כפי שהיא כתובה ברשימה */
vm.runInContext(fs.readFileSync(path.join(root,'js/words1000.js'),'utf8'),ctx);
ctx.window.WORDS1000.LIST.forEach(w=>{if(!items.has(w.en.toLowerCase()))add(w.en)});

const dir=path.join(root,'audio'),index={},needed=[];
for(const it of items.values()){if(fs.existsSync(path.join(dir,it.file)))index[it.key]=it.file;else needed.push(it)}
fs.writeFileSync(path.join(dir,'index.json'),JSON.stringify(index,null,0));
fs.writeFileSync(path.join(root,'tools/needed.json'),JSON.stringify(needed,null,1));
console.log(`סה"כ ${items.size} הקלטות. קיימות: ${Object.keys(index).length}. חסרות: ${needed.length}.`);
