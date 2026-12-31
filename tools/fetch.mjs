// מוריד הקלטות שנוצרו ומכין אותן לאפליקציה: חותך שקט בהתחלה ובסוף, מונו, 64kbps.
// צריך ffmpeg. הרצה: node tools/fetch.mjs list.txt
// כל שורה ב־list.txt: <שם קובץ> <כתובת MP3>
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import os from 'node:os';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1')),'..');
const list=fs.readFileSync(process.argv[2],'utf8').split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ea-'));
// TEMPO=0.8 מאט את ההקלטה בלי לשנות את גובה הקול (הקול של פיקו)
const AF=(process.env.TEMPO?`atempo=${process.env.TEMPO},`:'')+'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,adelay=60,apad=pad_dur=0.12';
let ok=0,bad=0;
// קיצור: <מספר שורה ב־needed.json> <מזהה> <hmac> (הכתובות של Magnific בנויות כך)
const needed=fs.existsSync(path.join(root,'tools/needed.json'))?JSON.parse(fs.readFileSync(path.join(root,'tools/needed.json'),'utf8')):[];
for(const line of list){let [file,url,h]=line.split(/\s+/);
 if(h){if(/^\d+$/.test(file))file=needed[+file].file;url=`https://pikaso.cdnpk.net/private/production/${url}/audio.mp3?token=exp=${process.env.EXP||1798588800}~hmac=${h}`}
 try{const r=await fetch(url);if(!r.ok)throw new Error('HTTP '+r.status);
  const raw=path.join(tmp,'raw.mp3');fs.writeFileSync(raw,Buffer.from(await r.arrayBuffer()));
  execFileSync('ffmpeg',['-y','-loglevel','error','-i',raw,'-af',AF,'-ac','1','-ar','44100','-b:a','64k',path.join(root,'audio',file)]);ok++}
 catch(e){bad++;console.error('נכשל:',file,e.message)}}
fs.rmSync(tmp,{recursive:true,force:true});
console.log(`הורדו ${ok}, נכשלו ${bad}. עכשיו מריצים: node tools/manifest.mjs`);
