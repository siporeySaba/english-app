// Builds video/stage1.mp4 from design/movie1/clips/p1..p8.mp4 + the book narration (Ava + Piko).
import fs from 'node:fs';import {execFileSync as X} from 'node:child_process';import {createRequire} from 'node:module';
const req=createRequire(import.meta.url);global.window={};req('../js/content.js');const C=window.CONTENT;
const idx=JSON.parse(fs.readFileSync('audio/index.json','utf8'));
const isE=t=>/^[a-z]/.test(t),wd=t=>t.replace(/[.!?,]+$/,'');
const st=C.STORIES[1],T='design/movie1/build';fs.mkdirSync(T,{recursive:true});fs.mkdirSync('video',{recursive:true});
const dur=f=>parseFloat(X('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f]).toString());
const parts=[];
st.pages.forEach((q,i)=>{
 const keys=q.p.map(t=>isE(t)?'piko:'+wd(t):'he:'+t);if(i===0)keys.unshift('he:'+C.PLACE.book[1]);
 const files=keys.map(k=>{const f=idx[k];if(!f)throw Error('no audio '+k);return 'audio/'+f});
 // narration: 0.6s lead, 0.35s gaps
 const inp=[],fl=[];let n=0;
 files.forEach(f=>{inp.push('-i',f);fl.push(`[${n}:a]aresample=44100,aformat=channel_layouts=mono,apad=pad_dur=0.35[a${n}]`);n++});
 const cat=files.map((_,j)=>`[a${j}]`).join('')+`concat=n=${n}:v=0:a=1,adelay=600,apad=pad_dur=1.0[out]`;
 const nar=`${T}/n${i+1}.wav`;
 X('ffmpeg',['-y','-v','error',...inp,'-filter_complex',fl.join(';')+';'+cat,'-map','[out]',nar]);
 const nd=dur(nar),len=Math.max(8,nd);
 const out=`${T}/s${i+1}.mp4`;
 X('ffmpeg',['-y','-v','error','-i',`design/movie1/clips/p${i+1}.mp4`,'-i',nar,'-filter_complex',
  `[0:v]setpts=${(len/8).toFixed(4)}*PTS,tpad=stop_mode=clone:stop_duration=0.2,trim=duration=${len.toFixed(2)},crop=1076:716:102:2,scale=810:540,fps=24,fade=t=in:d=0.4,fade=t=out:st=${(len-0.4).toFixed(2)}:d=0.4,format=yuv420p[v];[1:a]atrim=duration=${len.toFixed(2)},apad,atrim=duration=${len.toFixed(2)}[a]`,
  '-map','[v]','-map','[a]','-c:v','libx264','-preset','slow','-crf','26','-c:a','aac','-b:a','96k','-ar','44100','-ac','1',out]);
 parts.push(out);console.log('page',i+1,'narration',nd.toFixed(1),'s -> clip',len.toFixed(1),'s');
});
fs.writeFileSync(`${T}/list.txt`,parts.map(p=>`file '${p.split('/').pop()}'`).join('\n'));
X('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',`${T}/list.txt`,'-c','copy','-movflags','+faststart','video/stage1.mp4']);
console.log('video/stage1.mp4',(fs.statSync('video/stage1.mp4').size/1e6).toFixed(2),'MB',dur('video/stage1.mp4').toFixed(1),'s');
