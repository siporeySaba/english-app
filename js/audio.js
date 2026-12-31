/* הקלטות: כל מחרוזת באנגלית מושמעת מקובץ MP3 מוקלט מראש (בלי הקול המובנה של הטלפון).
   audio/index.json ממפה מפתח (המחרוזת עצמה, או letter:A לשם של אות) לשם קובץ. */
(function(){
/* שם קובץ קבוע לכל מפתח: חלק קריא ועוד גיבוב קצר, כדי ששני מפתחות לא יקבלו אותו שם */
function fileFor(key){let h=0x811c9dc5;for(const c of key){h^=c.codePointAt(0);h=Math.imul(h,0x01000193)>>>0}
 const slug=key.toLowerCase().replace(/^letter:/,'letter-').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'x';
 return `${slug}-${h.toString(36).slice(0,5)}.mp3`}
const AU={map:{},el:null,muted:false,gen:0,fileFor,
 async load(){try{const r=await fetch('audio/index.json',{cache:'no-cache'});this.map=await r.json()}catch(e){this.map={}}},
 has(k){return !!this.map[k]},
 url(k){return this.map[k]?'audio/'+this.map[k]:''},
 /* משמיע מפתח אחד. מחזיר הבטחה שמסתיימת כשההקלטה נגמרת (או מיד, אם אין הקלטה) */
 play(k){this.el=this.el||new Audio();const el=this.el,u=this.url(k),g=++this.gen;
  if(!u){if(k)console.warn('אין הקלטה ל:',k);return Promise.resolve(false)}
  if(this.muted)return Promise.resolve(false);
  const ev=on=>{try{document.dispatchEvent(new CustomEvent('au',{detail:{k,on}}))}catch(e){}};
  return new Promise(res=>{let t;const fin=ok=>{clearTimeout(t);el.onended=el.onerror=null;ev(false);res(ok&&g===this.gen)};
   el.onended=()=>fin(true);el.onerror=()=>fin(false);el.src=u;el.currentTime=0;ev(true);
   const p=el.play();if(p&&p.catch)p.catch(()=>fin(false));t=setTimeout(()=>fin(true),8000)})},
 /* משמיע כמה מפתחות ברצף, עם הפסקה קטנה ביניהם. קריאה חדשה עוצרת את הקודמת */
 sg:0,
 say(k){this.sg++;return this.play(k)},
 async seq(keys,gap=350){const my=++this.sg;for(let i=0;i<keys.length;i++){if(my!==this.sg)return;if(i)await new Promise(r=>setTimeout(r,gap));if(my!==this.sg)return;await this.play(keys[i])}},
 stop(){this.gen++;this.sg++;if(this.el){try{this.el.pause()}catch(e){}}}
};
if(typeof window!=="undefined")window.AU=AU;
if(typeof module!=='undefined')module.exports={fileFor};
})();
