// מקליטים הרבה מילים בקליפ אחד ("word. ... word. ...") ומפרקים לפי ההפסקות. זה חוסך המון קריאות.
// הרצה: node tools/split.mjs tools/batches.json list.txt
// כל שורה ב־list.txt: <מספר קבוצה> <מזהה של Magnific> <hmac>. EXP בסביבה אם השתנה.
// אם מספר הקטעים לא שווה למספר המילים, הקבוצה לא נשמרת ומודפסת, כדי להקליט אותה שוב.
import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {execFileSync,spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1')),'..');
const batches=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const list=fs.readFileSync(process.argv[3],'utf8').split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ea-'));
const AF='silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,adelay=60,apad=pad_dur=0.12';
let ok=0;const bad=[];
for(const line of list){const [bi,id,h]=line.split(/\s+/);const words=batches[+bi];
 const url=`https://pikaso.cdnpk.net/private/production/${id}/audio.mp3?token=exp=${process.env.EXP||1798848000}~hmac=${h}`;
 try{const r=await fetch(url);if(!r.ok)throw new Error('HTTP '+r.status);const raw=path.join(tmp,'b.mp3');fs.writeFileSync(raw,Buffer.from(await r.arrayBuffer()));
  const out=spawnSync('ffmpeg',['-hide_banner','-i',raw,'-af','silencedetect=noise=-40dB:d=0.1','-f','null','-'],{encoding:'utf8'}).stderr;
  const dur=+out.match(/Duration: (\d+):(\d+):([\d.]+)/).slice(1).reduce((a,x,i)=>a+ +x*[3600,60,1][i],0);
  const st=[...out.matchAll(/silence_start: ([\d.]+)/g)].map(m=>+m[1]),en=[...out.matchAll(/silence_end: ([\d.]+)/g)].map(m=>+m[1]);
  // קטעי דיבור: בין סוף שקט אחד לתחילת השקט הבא
  // שקטים בתוך הקליפ (לא בהתחלה ובסוף). בוחרים את הארוכים ביותר, אחד פחות ממספר המילים
  const gaps=st.map((a,i)=>[a,en[i]??dur]).filter(([a,b])=>a>0.05&&b<dur-0.05);
  const lead=st[0]!==undefined&&st[0]<=0.05?en[0]:0,tail=st.length&&(en[st.length-1]??dur)>=dur-0.05?st[st.length-1]:dur;
  const cut=gaps.sort((x,y)=>(y[1]-y[0])-(x[1]-x[0])).slice(0,words.length-1).sort((x,y)=>x[0]-y[0]);
  const segs=[];let s0=lead;for(const [a,b] of cut){segs.push([s0,a]);s0=b}segs.push([s0,tail]);
  if(segs.some(([a,b])=>b-a<0.12||b-a>2.6))throw new Error('קטע באורך חשוד: '+segs.map(([a,b])=>(b-a).toFixed(2)).join(' '));
  const minCut=cut.length?Math.min(...cut.map(([a,b])=>b-a)):1;if(minCut<0.18)throw new Error('הפסקה קצרה מדי '+minCut.toFixed(2));
  if(segs.length!==words.length)throw new Error(`${segs.length} קטעים ל־${words.length} מילים`);
  segs.forEach(([a,b],i)=>{execFileSync('ffmpeg',['-y','-loglevel','error','-ss',Math.max(0,a-0.06).toFixed(3),'-to',(b+0.08).toFixed(3),'-i',raw,'-af',AF,'-ac','1','-ar','44100','-b:a','64k',path.join(root,'audio',words[i].file)]);ok++})}
 catch(e){bad.push(bi);console.error('קבוצה',bi,'נכשלה:',e.message)}}
fs.rmSync(tmp,{recursive:true,force:true});
console.log(`נשמרו ${ok} מילים. קבוצות שנכשלו: ${bad.join(',')||'אין'}. עכשיו: node tools/manifest.mjs`);
