/* המנוע: פרופילים, מפת השיעורים, פתיחה יומית, והרצת שיעור צעד אחרי צעד */
(function(){
const C=window.CONTENT,{W,LETTER_SAY,LETTER_WORD,UNITS,STAGES,L,SENT_HE}=C;
const {BUN,STAR,STAR0,FLAME,SPK,SFX,confetti,cannons,fireworks,praise,toast,mood,flyStar,MEDAL,CHEERS,pick}=FX;
const $=s=>document.querySelector(s);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const E=x=>`<span dir="ltr" class="en">${esc(x)}</span>`;
/* מטרה יומית בדקות: ההורה בוחר (ברירת המחדל 15) */
const goal=p=>(p&&p.goal)||15;
const app=$('#app');

/* ---------- שמירה על המכשיר ---------- */
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let profiles=store.get('ea-profiles',[]),curId=store.get('ea-cur',null);
const PR=()=>{const p=profiles.find(p=>p.id===curId);if(p){migrate(p);applyWords(p)}return p};
/* כמה מילים חדשות בכל שיעור: ההורה בוחר 3, 5 או 7 (ברירת המחדל 5).
   לכל שיעור יש מילים קבועות (3, ובשיעור הראשון 5). מה שחסר נלקח לפי הסדר מ־EXTRA.
   המילים הנוספות של שיעור נשמרות בפרופיל (p.wx) כשמתחילים אותו, כך ששינוי ההגדרה משנה רק שיעורים שעוד לא התחילו */
const PER_DAY=[3,5,7],perDay=p=>p.perDay||5;
let BASE=null;
function applyWords(p){const L=window.CONTENT.LESSONS;if(!BASE)BASE=new Map(L.map(l=>[l.id,[...l.words.new]]));
 const wx=p.wx||{},taken=new Set([...BASE.values(),...Object.values(wx)].flat());
 const kn=new Set(p.known||[]),q=window.CONTENT.EXTRA.filter(w=>!taken.has(w)&&AU.has(w)&&!kn.has(w));
 for(const l of L){const base=BASE.get(l.id),ex=wx[l.id]||(p.done['L'+l.id]||UNITS.findIndex(u=>u.id==='L'+l.id)<(p.start||0)?[]:q.splice(0,Math.max(0,perDay(p)-base.length)));l.words.new=[...base,...ex]}}
const save=()=>{const p=profiles.find(p=>p.id===curId);if(p)p.ts=Date.now();store.set('ea-profiles',profiles);queuePush()};
/* הגדרות משותפות לכל הילדים: קוד ההורים ושאלת השחזור. נשמרות כגיבוב (לא כטקסט), במכשיר ובענן,
   כך שהקוד זהה בכל הטלפונים של אותו חשבון */
let shared=store.get('ea-shared',{});
const saveShared=()=>{shared.ts=Date.now();store.set('ea-shared',shared);queuePush()};
async function hashOf(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('ea-app|'+s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const norm=s=>String(s).trim().replace(/[\s]+/g,' ').replace(/["'״׳.,!?]/g,'');
/* מעבר מהקוד הישן, שנשמר רק במכשיר ובלי גיבוב */
(async()=>{const old=localStorage.getItem('ea-pin');if(!old)return;if(!shared.pin){shared.pin=await hashOf(old);saveShared()}localStorage.removeItem('ea-pin')})();

/* ---------- חשבון הורה: סנכרון עם הענן (js/cloud.js) ----------
   כל מכשיר שומר אצלו, ואחרי כל שינוי שולח לענן (עד פעם ב־10 שניות).
   כשמתחברים או חוזרים לאפליקציה, מושכים מהענן וממזגים: לכל ילד הגרסה החדשה יותר,
   ועוד כל השיעורים שהושלמו בשני המכשירים, כדי שלא תאבד התקדמות */
let deleted=store.get('ea-deleted',[]),pushT=null,syncing=false;
const CL=()=>window.cloud&&window.cloud.user?window.cloud:null;
function queuePush(){if(!CL())return;clearTimeout(pushT);pushT=setTimeout(pushNow,4000)}
/* שולחים תמיד אחרי משיכה ומיזוג, כדי שטלפון אחד לא ימחק בענן שינוי שנעשה בטלפון אחר */
function pushNow(){clearTimeout(pushT);pushT=null;syncNow()}
/* הגדרות ההורים: לכל הגדרה זמן שינוי משלה (p.sts), כדי ששינוי בטלפון אחד לא יידרס כשהילד משחק בטלפון אחר */
const SETK=['name','color','ldOff','preSkip','penalty','quick','start','early','perDay','daily','goal','mvMin','note','prize','unlockAll'];
const setSnap=p=>p?Object.fromEntries(SETK.map(k=>[k,JSON.stringify(p[k])])):null;
function stampSet(p,snap){if(!p||!snap)return;const t=Date.now();SETK.forEach(k=>{if(JSON.stringify(p[k])!==snap[k]){p.sts=p.sts||{};p.sts[k]=t;snap[k]=JSON.stringify(p[k])}})}
function mergeP(a,b){const [n,o]=(a.ts||0)>=(b.ts||0)?[a,b]:[b,a],r=JSON.parse(JSON.stringify(n));
 if((n.resetAt||0)>(o.ts||0))return r;
 r.done={...(o.done||{}),...(n.done||{})};r.wx={...(o.wx||{}),...(n.wx||{})};r.stars=Math.max(n.stars||0,o.stars||0);
 r.time={...(o.time||{})};for(const k in n.time||{})r.time[k]=Math.max(n.time[k],r.time[k]||0);
 r.miss={...(o.miss||{})};for(const k in n.miss||{})r.miss[k]=Math.max(n.miss[k],r.miss[k]||0);
 r.pre={...(o.pre||{}),...(n.pre||{})};r.ld={...(o.ld||{}),...(n.ld||{})};r.stk={...(o.stk||{}),...(n.stk||{})};r.story={...(o.story||{}),...(n.story||{})};r.seen={...(o.seen||{}),...(n.seen||{})};r.known=n.known||o.known||[];r.room=[...new Set([...(o.room||[]),...(n.room||[])])];
 if(n.sts||o.sts){const ns=n.sts||{},os=o.sts||{};r.sts={...os,...ns};SETK.forEach(k=>{if((os[k]||0)>(ns[k]||0)){r.sts[k]=os[k];if(o[k]===undefined)delete r[k];else r[k]=JSON.parse(JSON.stringify(o[k]))}})}
 return r}
async function syncNow(){const c=CL();if(!c||syncing)return;syncing=true;
 try{const r=await c.pull()||{profiles:[],deleted:[]};const before=JSON.stringify(profiles);
  deleted=[...new Set([...deleted,...(r.deleted||[])])];
  if(r.shared&&(r.shared.ts||0)>(shared.ts||0)){shared=r.shared;store.set('ea-shared',shared)}
  const m=new Map();[...(r.profiles||[]),...profiles].forEach(p=>{if(deleted.includes(p.id))return;m.set(p.id,m.has(p.id)?mergeP(m.get(p.id),p):p)});
  profiles=[...m.values()];store.set('ea-profiles',profiles);store.set('ea-deleted',deleted);
  if(curId&&!profiles.some(p=>p.id===curId)){curId=null;store.set('ea-cur',null)}
  await c.push({profiles,deleted,shared});
  if(JSON.stringify(profiles)!==before&&!document.body.classList.contains('inlesson')){if(document.querySelector('.mbox.ppan'))parentPanel(pTab);else if(!document.querySelector('.modal')){if($('.hm2'))screenHome();else if($('.profs'))screenProfiles()}}}
 catch(e){console.warn('sync',e);if(/permission/i.test(e.message||''))toast('השמירה בענן עוד לא מוכנה (חסרים כללי הרשאה)')}
 finally{syncing=false}}
window.addEventListener('cloud',()=>{if(CL())syncNow();if($('.profs')&&!document.querySelector('.modal'))screenProfiles();if($('#acct'))parentPanel('shared')});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(pushT)pushNow()}else syncNow()});
/* כשהאפליקציה פתוחה, בודקים שינויים מטלפון אחר פעם בדקה */
setInterval(()=>{if(!document.hidden&&!document.body.classList.contains('inlesson'))syncNow()},60000);
async function signIn(){const c=window.cloud;if(!c||!c.signIn)return toast('ההתחברות עוד נטענת. נסו שוב בעוד רגע.');
 try{await c.signIn()}catch(e){toast('ההתחברות לא הצליחה. נסו שוב.')}}
const acctLine=()=>{const c=window.cloud;if(!c||!c.ready||c.error||!c.signIn)return '';
 return c.user?`<p class="acct">☁️ מחוברים כ־${esc(c.user.name||c.user.email)}. ההתקדמות נשמרת גם בענן.</p>`:`<button class="acct btnl" id="signin">📲 יש לכם כבר חשבון? התחברות של הורה</button>`};
const today=(d=new Date())=>{const z=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`};
const DEV=/[?&]dev=1/.test(location.search);

/* ---------- מה פתוח היום ---------- */
/* כלל: יחידה חדשה (שיעור או סיכום) נפתחת כל יום, רק אם הקודמת הושלמה ביום קודם. בשבת לא נפתחת יחידה חדשה. */
function status(p,i){const u=UNITS[i],d=p.done[u.id];if(d)return{s:'done',stars:d.stars};
 if(p.unlockAll||DEV)return{s:'open'};
 /* ההורה יכול לקבוע שהילד מתחיל מיחידה מאוחרת יותר. היחידות שלפניה פתוחות לחזרה */
 const st0=p.start||0;if(i<=st0)return{s:'open'};
 /* סדר קבוע: יחידה נפתחת רק אחרי שכל היחידות שלפניה הסתיימו */
 for(let j=st0;j<i;j++){const v=UNITS[j];if(!p.done[v.id]&&!skipU(p,v))return{s:'locked',why:'קודם מסיימים את '+uName(v)+'.'}}
 if(p.early===u.id)return{s:'open'};
 let k=i-1;while(k>st0&&skipU(p,UNITS[k]))k--;const prev=p.done[UNITS[k].id];
 /* כמה יחידות ביום: ההורה בוחר 1, 2 או 3 */
 const nToday=doneToday(p),daily=p.daily||1;
 if(prev&&prev.date>=today()&&nToday>=daily)return{s:'wait',why:daily>1?`סיימתם ${daily} שיעורים היום! השיעור הבא ייפתח מחר. 🌙`:'השיעור הבא ייפתח מחר. מחר מחכה לכם שיעור חדש! 🌙'};
 if(new Date().getDay()===6)return{s:'wait',why:'בשבת נחים. השיעור הבא ייפתח ביום ראשון. 🕯️'};
 return{s:'open'}}

/* כמה שיעורים וימי אותיות הסתיימו היום, והאם המכסה היומית מלאה */
const ldToday=p=>Object.values(p.ld||{}).filter(d=>d.date===today()).length;
const doneToday=p=>Object.values(p.done).filter(d=>d.date===today()).length;
function dayFull(p){const any=Object.keys(p.done).length||Object.keys(p.ld||{}).length,daily=p.daily||1;if(!any)return '';
 if(new Date().getDay()===6)return 'בשבת נחים. ממשיכים ביום ראשון. 🕯️';
 return doneToday(p)>=daily?(daily>1?`סיימתם ${daily} שיעורים היום! ממשיכים מחר. 🌙`:'להיום סיימתם! מחר ממשיכים. 🌙'):''}
const nextIdx=p=>UNITS.findIndex((u,i)=>i>=(p.start||0)&&!skipU(p,u)&&status(p,i).s!=='done');
const minutesToday=p=>Math.floor((p.time[today()]||0)/60);
function streak(p){const days=new Set(Object.values(p.done).map(d=>d.date));Object.entries(p.time).forEach(([d,s])=>{if(s>=300)days.add(d)});let n=0;const d=new Date();if(!days.has(today(d)))d.setDate(d.getDate()-1);
 for(;;){if(days.has(today(d))){n++;d.setDate(d.getDate()-1)}else if(d.getDay()===6&&n){d.setDate(d.getDate()-1)}else break}return n}
const learnedWords=p=>{const s=new Set();UNITS.forEach(u=>{if(u.kind==='lesson'&&p.done[u.id])[...u.lesson.words.new,...u.lesson.words.rev].forEach(w=>s.add(w))});return[...s]};
/* מילים קשות: כל טעות במילה מוסיפה 1, תשובה נכונה (לא בחזרה מיד אחרי טעות) מורידה שליש. ההורה רואה אותן, והתרגול מתחיל בהן */
function markWord(p,w,ok,again){if(!W[w])return;p.miss=p.miss||{};if(ok){if(again)return;if(p.miss[w]){p.miss[w]=Math.max(0,+(p.miss[w]-.34).toFixed(2));if(!p.miss[w])delete p.miss[w]}}else p.miss[w]=(p.miss[w]||0)+1}
const hardWords=p=>Object.entries(p.miss||{}).filter(([w,n])=>n>=.5&&W[w]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
const learnedLetters=p=>[...new Set(UNITS.filter(u=>p.done[u.id]&&(u.kind==='ld'||(u.kind==='lesson'&&u.lesson.letters))).map(u=>u.kind==='ld'?u.D.letters:u.lesson.letters).join(''))].join('');

/* ---------- זמן תרגול (נספר רק בזמן שיעור או תרגול, כשהמסך גלוי) ---------- */
let ticking=false,pracOn=false;
setInterval(()=>{if(!ticking||document.hidden)return;const p=PR();if(!p)return;const k=today();p.time[k]=(p.time[k]||0)+5;if(pracOn)p.pracT=(p.pracT||0)+5;save();const r=$('#ring');if(r)drawRing(r,p)},5000);
function timeInfo(){const p=PR();if(!p)return;const g=goal(p),m=minutesToday(p),left=Math.max(0,g-m),f=Math.min(1,m/g);SFX.pop();
 modal(`<div class="tinfo"><div class="ring big" id="ringBig"></div><h3>${left?'הזמן של היום':'הגעתם למטרה! 🎉'}</h3>
 <p>היום למדתם <b>${m}</b> ${m===1?'דקה':'דקות'}.</p><p>המטרה היומית: <b>${g}</b> דקות.</p>
 <p class="left">${left?`נשארו עוד <b>${left}</b> ${left===1?'דקה':'דקות'} כדי להגיע למטרה.`:'סיימתם את המטרה של היום. כל דקה נוספת היא בונוס!'}</p>
 <div class="pbar"><i style="width:${Math.round(f*100)}%"></i></div><small>הזמן נספר כשלומדים, מתרגלים ומשחקים.</small>
 <div class="row"><button class="btn sm" id="tok">הבנתי</button></div></div>`,e=>{if(e.target.closest('#tok'))closeModal()});drawRing($('#ringBig'),p)}
document.addEventListener('click',e=>{if(e.target.closest('#ring'))timeInfo()});
function drawRing(el,p){const m=Math.min(goal(p),minutesToday(p)),f=m/goal(p);el.innerHTML=`<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="#fffdf8" stroke="#e3d9c7" stroke-width="2"/><circle cx="22" cy="22" r="14.5" fill="none" stroke="#f1eadc" stroke-width="6"/><circle cx="22" cy="22" r="14.5" fill="none" stroke="${f>=1?'var(--leaf)':'var(--orange)'}" stroke-width="6" stroke-dasharray="${(91*f).toFixed(1)} 91" transform="rotate(-90 22 22)"/></svg><b>${m}</b>`;el.setAttribute('aria-label',`${m} מתוך ${goal(p)} דקות היום`)}

/* ---------- פרופילים ---------- */
const HILLS='<svg class="hills" viewBox="0 0 400 110" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52C90 18 190 20 280 40s90 18 120 8V110H0z" fill="#c9dac0"/><path d="M0 76C110 44 220 52 300 68s70 8 100 2V110H0z" fill="#a3bf9f"/><path d="M0 96C120 78 260 84 400 92V110H0z" fill="#e8dcc2"/></svg>';
const GEAR='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#4a4036" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>';
const COLORS=Object.keys(FX.FUR);
function screenProfiles(){ticking=false;AU.stop();onBack=PR()?screenHome:null;
 app.innerHTML=`<div class="screen home"><div class="hero">${BUN('dance','white')}<h1>אנגלית <span>עם שושו</span></h1><span class="pill">שיעור אחד בכל יום · 10 דקות</span><p>מתחילים מאפס: אותיות, צלילים, מילים, ואז קוראים ומדברים.</p></div>
 <h2 class="h2">מי לומד עכשיו?</h2><div class="profs">${profiles.map(p=>`<button class="prof${p.parent?' ptest':''}" data-p="${p.id}"><span class="po">${BUN('',p.color,false)}</span><b>${p.parent?'🔒 ':''}${esc(p.name)}</b></button>`).join('')}
 <button class="prof add" id="addP"><span class="po plus">+</span><b>ילד או ילדה חדשים</b></button></div>${acctLine()}${HILLS}</div>`;
 app.onclick=e=>{if(e.target.closest('#signin'))return signIn();const b=e.target.closest('[data-p]');if(b){const go=()=>{curId=b.dataset.p;store.set('ea-cur',curId);SFX.pop();closeModal();screenHome()};if(profiles.find(x=>x.id===b.dataset.p)?.parent)return pinCheck('פרופיל הבדיקה',go);go()}else if(e.target.closest('#addP'))newProfile()}}
function newProfile(){onBack=screenProfiles;let col=COLORS[profiles.length%COLORS.length];
 app.innerHTML=`<div class="screen home newp"><button class="back" id="bk" aria-label="חזרה">→</button><h2 class="h2">פרופיל חדש</h2>
 <label class="fld">איך קוראים לך? (בעברית)<input id="nm" maxlength="14" autocomplete="off"></label>
 <div class="h3">בחרו ארנבת</div><div class="cols">${COLORS.map(c=>`<button class="col ${c===col?'on':''}" data-c="${c}" aria-label="${c}">${BUN('',c,false)}</button>`).join('')}</div>
 <button class="btn big" id="ok">יוצאים לדרך!</button>${HILLS}</div>`;
 app.onclick=e=>{const c=e.target.closest('[data-c]');if(c){col=c.dataset.c;app.querySelectorAll('.col').forEach(x=>x.classList.toggle('on',x===c));SFX.pop()}
  if(e.target.closest('#bk'))screenProfiles();
  if(e.target.closest('#ok')){const n=$('#nm').value.trim();if(!n){$('#nm').focus();return}const p={id:'p'+Date.now().toString(36),name:n,color:col,done:{},time:{},stars:0,early:null,unlockAll:false};profiles.push(p);save();curId=p.id;store.set('ea-cur',curId);screenHome()}}}

/* ---------- מסך הבית: השביל ביער. כל שיעור הוא אבן על השביל, כל שלב מתחיל בשלט עץ, ושושו עומדת ליד השיעור של היום ---------- */
let backTo=()=>screenHome(),gBack=()=>screenHome(),onBack=null;
const topBar=p=>`<header class="mtop"><button class="who" id="who">${BUN('',p.color,false)}<b>${esc(p.name)}</b></button>
  <span class="chip" title="ימים ברצף">${FLAME}${streak(p)}</span><span class="chip" id="starChip">${STAR}<b id="starN">${bal(p)}</b></span><button class="ring" id="ring"></button><button class="gear" id="parent" aria-label="אזור ההורים">${GEAR}</button></header>`;
const stageOf=u=>u.stage;
/* ההורה כיבה את שלב האותיות: האותיות נלמדות בתוך השיעורים, והיחידות של השלב לא מופיעות */
const skipU=(p,u)=>!!p.ldOff&&u.stage===0;
const uName=u=>u.kind==='ld'?'יום אותיות '+u.n:u.kind==='review'?(u.stage?'חזרה '+u.n+' של שלב '+u.stage:'חזרה '+u.n+' על האותיות'):u.kind==='summary'?(u.stage?'סיכום שבוע '+u.n:'סיכום האותיות'):'שיעור '+u.n;
const NST=STAGES.filter(s=>s.id>0).length;
/* מעבר למבנה עם שלב האותיות והחזרות (גרסה 2). מה שכבר נלמד נשמר */
function migrate(p){if((p.v||0)>=2)return;p.done=p.done||{};
 const OLD=[];C.LESSONS.forEach((l,i)=>{OLD.push('L'+l.id);if((i+1)%5===0)OLD.push('S'+(i+1)/5)});
 if(p.start){const k=UNITS.findIndex(u=>u.id===OLD[p.start]);p.start=k>0?k:0}
 Object.entries(p.ld||{}).forEach(([k,d])=>{if(!p.done[k])p.done[k]={...d}});
 C.LDAYS.forEach(D=>{const L=p.done['L'+D.before];if(L&&!p.done[D.id])p.done[D.id]={date:L.date,stars:3}});
 /* חזרה שנמצאת לפני יחידה שכבר הסתיימה נחשבת כגמורה, כדי שלא יצטרכו לחזור אחורה */
 UNITS.forEach((u,i)=>{if(u.kind!=='review'||p.done[u.id])return;const nx=UNITS.slice(i+1).find(v=>p.done[v.id]&&v.kind!=='review'&&(u.stage?v.stage>0:v.kind==='ld'));if(nx)p.done[u.id]={date:p.done[nx.id].date,stars:3}});
 if(!p.done.S0&&p.done.L1&&C.LDAYS.every(D=>p.done[D.id]))p.done.S0={date:p.done.L1.date,stars:3};
 p.v=2;p.ts=Date.now();save()}

const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.6" fill="currentColor"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';
const IC={home:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 11l8-7 8 7v9h-5.5v-6h-5v6H4z"/></svg>',map:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
 rep:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4v4.5H15"/></svg>',
 dice:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="15" r="1.3" fill="currentColor"/><circle cx="15" cy="9" r="1.3" fill="currentColor"/><circle cx="9" cy="15" r="1.3" fill="currentColor"/></svg>'};
const TREE=(a,b)=>`<svg viewBox="0 0 40 48" aria-hidden="true"><rect x="17" y="30" width="6" height="16" rx="2" fill="#b39373"/><circle cx="20" cy="22" r="17" fill="${a}"/><circle cx="28" cy="14" r="9" fill="${b}" opacity=".85"/></svg>`;
const TREES=[['#b4ccae','#9fbd99'],['#9fbd99','#c9dac0'],['#c9dac0','#b4ccae']];
const XS=[50,74,50,26];
const SAME=[['a_e','ai','ay'],['ou','ow'],['er','ir','ur']];
const hlw=(l,w,c='hl')=>l.pat?w.replace(new RegExp(l.hl,'g'),m=>`<b class="${c}">${m}</b>`):w.replace(l.vowel,`<b class="${c}">${l.vowel}</b>`);
const nodeLab=u=>u.kind!=='lesson'?'':u.lesson.letters?`${u.lesson.letters[0]}–${u.lesson.letters.slice(-1)}`:(u.lesson.vwords||[])[0]||'';
const pathCurve=ps=>ps.map((q,i)=>{const x=q.x??50;if(!i)return`M${x} ${q.y}`;const a=ps[i-1],ax=a.x??50,m=(q.y-a.y)/2;return`C${ax} ${a.y+m} ${x} ${q.y-m} ${x} ${q.y}`}).join('');
const gameStages=p=>STAGES.filter(s=>stageData(p,s.id));

/* הסרגל התחתון: מסלול, תרגול, משחקים */
function navBar(on){const p=PR(),lw=learnedWords(p).length+learnedLetters(p).length,gs=gameStages(p);
 return `<nav class="nav"><button class="${on==='home'?'on':''}" id="nvh">${IC.home}<span>בית</span></button><button class="${on==='path'?'on':''}" id="nvp">${IC.map}<span>מסלול</span></button><button class="${lw?'':'off'}" id="nvr">${IC.rep}<span>תרגול</span></button><button class="${gs.length?'':'off'} ${on==='games'?'on':''}" id="nvg">${IC.dice}<span>משחקים</span></button></nav>`}
function navClick(e){const p=PR();
 if(e.target.closest('#nvh')){SFX.pop();screenHome();return true}
 if(e.target.closest('#nvp')){SFX.pop();screenPath();return true}
 if(e.target.closest('#nvr')){if(!learnedWords(p).length&&!learnedLetters(p).length){SFX.bad();toast('התרגול נפתח אחרי השיעור הראשון.')}else{SFX.pop();runPractice()}return true}
 if(e.target.closest('#nvg')){const gs=gameStages(p);if(!gs.length){SFX.bad();toast('המשחקים נפתחים אחרי השיעור הראשון.')}else{SFX.pop();gBack=screenHome;gs.length===1?screenGames(gs[0].id):screenGamesHub(gs)}return true}
 return false}

/* ---------- הודעה ומדבקה מההורה, ופרס שההורה הבטיח ---------- */
function noteCard(p){const n=p.note;if(!n||n.seen)return '';
 return `<section class="note"><span class="nemo emo">${n.e}</span><div><small>הפתעה מההורים!</small><b>${esc(n.t||'אנחנו גאים בך!')}</b></div><button class="btn sm" id="noteok">תודה! 💛</button></section>`}
function prizeCard(p){const z=p.prize;if(!z)return '';const got=Math.max(0,p.stars-z.from),f=Math.min(1,got/z.n),left=z.n-got;
 return `<section class="prize${f>=1?' won':''}"><span class="emo">🎁</span><div><small>${f>=1?'הגעתם! ספרו להורים 🎉':`עוד ${left} כוכבים`}</small><b>${esc(z.t)}</b><span class="pbar"><i style="width:${Math.round(f*100)}%"></i></span></div></section>`}

/* ---------- מסך הבית: מה לומדים היום, כמה כבר למדנו, ומה למדנו ---------- */
function screenHome(){const p=PR();if(!p)return screenProfiles();ticking=false;AU.stop();closeModal();document.body.classList.remove('inlesson');backTo=screenHome;onBack=null;
 const ni=nextIdx(p),u=UNITS[ni],st=u?status(p,ni):null,lw=learnedWords(p),nl=new Set(learnedLetters(p)).size,S=u?STAGES.find(s=>s.id===stageOf(u)):STAGES.filter(s=>UNITS.some(x=>stageOf(x)===s.id)).pop();
 const doneL=C.LESSONS.filter(l=>p.done['L'+l.id]&&l.gram);
 const chip=w=>`<button class="tw" data-say="${esc(w)}"><span class="emo">${W[w].e}</span>${E(w)}</button>`;
 /* השיעור של היום (או הבא) ומה לומדים בו */
 let today;
 const pj=preNext(p);
 if(pj<0&&u&&u.kind==='ld'){const D=u.D,s2=st,open=s2.s==='open',dj=ni;
  today=`<section class="tcard ld${open?'':' wait'}"><small class="tk">${open?'היום':'הבא בתור'} · יום אותיות ${D.n} מתוך ${LDAYS.length} · שלב האותיות</small><h3>האותיות ${E(D.letters[0])} ו־${E(D.letters[1])}</h3>
   <div class="trow"><span class="tl">אותיות</span><span class="tv lets" dir="ltr">${[...D.letters].map(c=>`<i>${c}${c.toLowerCase()}</i>`).join('')}</span></div>
   <div class="trow"><span class="tl">כתיבה</span><span class="tv">כל אות, גדולה וקטנה: עוברים על נקודות, כותבים לבד, וכותבים אות ששומעים.</span></div>
   <div class="trow"><span class="tl">כמה זמן</span><span class="tv">בערך 8 דקות</span></div>
   ${open?`<button class="btn big tgo" data-u="${dj}">מתחילים ▶</button>`:`<p class="twait">${s2.why} בינתיים אפשר לתרגל ולשחק.</p>`}</section>`}
 else if(pj>=0){const P=PRE[pj];today=`<section class="tcard pre"><small class="tk">השלב המקדים · ${pj+1} מתוך ${PRE.length} · לפני שיעור 1</small><h3>${P.ic} ${P.title}</h3><div class="trow"><span class="tl">מה עושים</span><span class="tv">${P.about}</span></div><div class="trow"><span class="tl">כמה זמן</span><span class="tv">בערך 5 דקות</span></div><button class="btn big tgo" data-pre="${pj}">מתחילים ▶</button>${pj===0?'<button class="tskip" id="preskip">כבר מכירים קצת אנגלית? מדלגים ישר לשיעור 1</button>':''}</section>`}
 else if(!u)today=`<section class="tcard"><small class="tk">כל הכבוד!</small><h3>סיימתם את כל השיעורים שיש כרגע 🎉</h3><p class="tp">שלבים חדשים בדרך. בינתיים אפשר לתרגל ולשחק.</p></section>`;
 else{const L=u.kind==='lesson'?u.lesson:null,open=st.s==='open';
  let rows='';
  if(L){if(L.letters)rows+=`<div class="trow"><span class="tl">אותיות</span><span class="tv lets" dir="ltr">${[...L.letters].map(c=>`<i>${c}${c.toLowerCase()}</i>`).join('')}</span></div>`;
   if(L.pat)rows+=`<div class="trow"><span class="tl">צליל</span><span class="tv">${E(L.pat)} כמו ב־${E(L.vwords[0])}</span></div>`;
   if(L.vowel)rows+=`<div class="trow"><span class="tl">צליל</span><span class="tv">התנועה ${E(L.vowel)} כמו ב־${E(L.vwords[0])}</span></div>`;
   rows+=`<div class="trow"><span class="tl">מילים</span><span class="tv tws">${L.words.new.map(chip).join('')}</span></div>`;
   if(L.letters)rows+=`<div class="trow"><span class="tl">כתיבה</span><span class="tv">${ldAll(p,L)?'חוזרים על האותיות מימי האותיות, וכותבים שלוש אותיות לבד.':'כותבים כל אות, גדולה וקטנה: קודם רואים איך, אחר כך מחברים נקודות, ובסוף כותבים לבד.'}</span></div>`;
   if(L.gram)rows+=`<div class="trow"><span class="tl">דקדוק</span><span class="tv"><span class="gt">${L.gram.title}</span>${L.gram.short?`<small>${L.gram.short}</small>`:''}</span></div>`}
  else if(u.kind==='review')rows=`<div class="trow"><span class="tl">חוזרים</span><span class="tv">${u.stage?'על כל המילים והכללים שלמדנו עד עכשיו, ומתחילים במה שהיה קשה.':'על כל האותיות שלמדנו עד עכשיו: מקשיבים, מחברים גדולה לקטנה, וכותבים.'}</span></div><div class="trow"><span class="tl">כמה זמן</span><span class="tv">בערך 8 דקות</span></div>`;
  else if(!u.stage)rows=`<div class="trow"><span class="tl">חוזרים</span><span class="tv">על כל 26 האותיות. בסוף מקבלים את המדבקה של שלב האותיות.</span></div>`;
  else{const ls=u.lessons.filter(l=>l.gram);rows=ls.length?`<div class="trow"><span class="tl">חוזרים</span><span class="tv">על כל השבוע: ${[...new Set(ls.flatMap(l=>l.words.new))].length} מילים, ו־${ls.length} כללים</span></div><div class="trow"><span class="tl">כללים</span><span class="tv">${ls.map(l=>l.gram.title).join(' · ')}</span></div>`:`<div class="trow"><span class="tl">חוזרים</span><span class="tv">על כל האותיות והמילים של השבוע, וכותבים אותיות לבד.</span></div>`}
  today=`<section class="tcard ${open?'':'wait'}"><small class="tk">${open?(u.kind==='summary'?'הסיכום של היום':'השיעור של היום'):(u.kind==='summary'?'הסיכום הבא':'השיעור הבא')} · ${S.id?'שלב '+S.id+': '+S.name:'שלב האותיות'}</small>
   <h3>${uName(u)+(u.lesson?': '+u.lesson.title:'')}</h3>${rows}
   ${open?`<button class="btn big tgo" data-u="${ni}">מתחילים ▶</button>`:`<p class="twait">${st.why} בינתיים אפשר לתרגל ולשחק.</p>`}</section>`}
 /* מספרים */
 const stat=(n,t)=>`<div class="stt"><b>${n}</b><small>${t}</small></div>`;
 const stats=`<div class="stats">${stat(lw.length,'מילים')}${stat(nl+'/26','אותיות')}${stat(doneL.length,'כללים')}${stat(streak(p),'ימים ברצף')}</div>`;
 /* ההתקדמות בשלב */
 const us=UNITS.filter(x=>stageOf(x)===S.id),dn=us.filter(x=>p.done[x.id]).length;
 const prog=`<button class="pcard" id="tpath"><span class="pt"><small>השלב שלך</small><b>${S.id?'שלב '+S.id+': '+S.name:'שלב האותיות'}</b><span class="pbar"><i style="width:${Math.round(dn/us.length*100)}%"></i></span><small>${dn} מתוך ${us.length} יחידות הושלמו</small></span><span class="pgo">לשביל ←</span></button>`;
 /* מה כבר למדנו */
 const words=lw.slice(-14);
 const learned=lw.length?`<section class="lcard"><h3>מה כבר למדנו</h3><div class="tws">${words.map(chip).join('')}${lw.length>words.length?`<span class="more">ועוד ${lw.length-words.length}</span>`:''}</div>
  ${doneL.length?`<div class="rls"><small class="rlh">נוגעים בכלל כדי לתרגל אותו שוב</small>${doneL.map(l=>`<button class="rl" data-rule="${l.gram.id}"><span class="gt">${l.gram.title}</span>${l.gram.short?`<small>${l.gram.short}</small>`:''}<i>↺</i></button>`).join('')}</div>`:''}</section>`
  :`<section class="lcard"><h3>מה כבר למדנו</h3><p class="tp">עוד כלום, וזה בסדר! אחרי השיעור הראשון יופיעו כאן המילים והכללים שלמדתם.</p></section>`;
 app.innerHTML=`<div class="screen hm2">${topBar(p)}
  <div class="hhead">${BUN('happy',p.color)}<div><b>שלום ${esc(p.name)}!</b><p>${lw.length?'הנה מה שמחכה היום, ומה כבר למדנו.':'כל יום שיעור קצר של 10 דקות. רק נוגעים ומקשיבים.'}</p></div>${helpBtn('home')}</div>
  ${noteCard(p)}${prizeCard(p)}${today}${!p.parent&&!p.placed&&!Object.keys(p.done).length&&!Object.keys(p.ld||{}).length?'<button class="tskip tplace" id="place">🧭 כבר יודעים קצת אנגלית? מבחן קצר שמוצא מאיפה להתחיל</button>':''}${stats}${prog}<button class="lcard wcard" id="mywords"><span class="emo">📚</span><span><b>1000 המילים</b><small>${(p.known||[]).length?`סימנתם ${(p.known||[]).length} מילים שאתם כבר יודעים`:'מסמנים מילים שכבר יודעים, ומתרגלים אותן פחות'}</small></span><span class="pgo">←</span></button><button class="lcard wcard" id="myroom"><span class="emo">🏠</span><span><b>החדר של שושו</b><small>${roomLine(p)}</small></span><span class="pgo">←</span></button><button class="lcard wcard" id="myboard"><span class="emo">🧩</span><span><b>הפאזל והמדבקות</b><small>הפאזל של ${pzCur(p)?'שלב '+pzCur(p):'שלב האותיות'}: ${pzGot(p,pzCur(p))} מתוך ${pzUnits(pzCur(p)).length} חלקים. כל שיעור וכל חזרה חושפים עוד חלק</small></span><span class="pgo">←</span></button>${learned}${navBar('home')}</div>`;
 drawRing($('#ring'),p);sayBtns(app);autoHelp('home');
 app.onclick=e=>{if(navClick(e))return;const rb=e.target.closest('[data-rule]');if(rb){SFX.pop();return runRule(rb.dataset.rule)}
  const ldb=e.target.closest('[data-ld]');if(ldb){SFX.pop();return runLd(+ldb.dataset.ld)}
  const pr=e.target.closest('[data-pre]');if(pr){SFX.pop();return runPre(+pr.dataset.pre)}
  if(e.target.closest('#preskip'))return ask({q:'לדלג על השלב המקדים?',sub:'אפשר לחזור אליו מתי שרוצים, מהשביל.',stay:'נשארים בשלב המקדים',go:'מדלגים לשיעור 1',onGo:()=>{p.preSkip=true;save();screenHome()}});
  const n=e.target.closest('[data-u]');if(n){SFX.pop();return runUnit(+n.dataset.u)}
  if(e.target.closest('#tpath')){SFX.pop();return screenPath()}
  if(e.target.closest('#mywords')){SFX.pop();return screenWords()}
  if(e.target.closest('#myboard')){SFX.pop();return screenBoard()}
  if(e.target.closest('#myroom')){SFX.pop();return screenRoom()}
  if(e.target.closest('#place'))return ask({q:'להתחיל מבחן מיקום?',sub:'כמה שאלות קצרות בכל שלב. בסוף נדע מאיזה שלב להתחיל.',stay:'לא עכשיו',go:'מתחילים',onGo:()=>runPlace()});
  if(e.target.closest('#noteok')){p.note.seen=Date.now();save();SFX.win();cannons(2,50);return setTimeout(screenHome,700)}
  if(e.target.closest('#who'))return screenProfiles();
  if(e.target.closest('#parent'))return parentGate()}}
/* כפתורי השמעה במסכים שמחוץ לשיעור */
function sayBtns(root){root.querySelectorAll('[data-say]').forEach(b=>b.onclick=e=>{e.stopPropagation();b.classList.add('pulse');setTimeout(()=>b.classList.remove('pulse'),600);AU.say(b.dataset.say)})}

/* ---------- השביל: כל שלב מתחיל בשלט, וכל שיעור הוא אבן ---------- */
function screenPath(){const p=PR();if(!p)return screenProfiles();ticking=false;AU.stop();closeModal();document.body.classList.remove('inlesson');backTo=screenPath;onBack=screenHome;
 const ni=nextIdx(p);
 /* hs: הגובה האמיתי של כל שלט, כדי שלא יעלו זה על זה */
 const build=hs=>{const pts=[];let y=20,k=0,bi=0;
 const pj=preNext(p);
 {const e=Math.max(0,(((hs&&hs[bi++])||100)-100)/2);y+=34+e;pts.push({t:'b',s:{pre:true,name:'שלב מקדים',learn:'מילים שכבר מכירים, הקשבה, לאיזה כיוון קוראים, ואיך לומדים כאן.'},y,us:[]});y+=100+e;
  PRE.forEach((P,j)=>{const d=p.pre&&p.pre[P.id],cur=j===pj;if(cur)y+=72;pts.push({t:'n',pre:j,u:{kind:'pre',P},st:d?{s:'done',stars:d.stars}:{s:'open'},cur,x:XS[k++%4],y});y+=cur?140:124})}
 STAGES.forEach(s=>{const us=UNITS.map((u,i)=>[u,i]).filter(([u])=>stageOf(u)===s.id&&!skipU(p,u));if(!us.length&&s.id===0)return;
  const soon=!us.length,off=soon||status(p,us[0][1]).s==='locked';
  const e=Math.max(0,(((hs&&hs[bi++])||100)-100)/2);y+=34+e;pts.push({t:'b',s,y,off,soon,us});y+=100+e;
  us.forEach(([u,i])=>{
   const st=status(p,i),cur=i===ni&&pj<0;if(cur)y+=72;pts.push({t:'n',u,i,st,cur,x:XS[k++%4],y});y+=cur?140:124})});
 const H=y+10,ci0=pts.findIndex(q=>q.cur),ci=ci0>=0?ci0:ni>=0?pts.findIndex(q=>q.i===ni):pts.length-1,walk=pathCurve(pts.slice(0,ci+1));
 const svg=`<svg class="trail" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="tr0" d="${pathCurve(pts)}"/><path class="tr1" d="${walk}"/><path class="tr2" d="${walk}"/></svg>`;
 let trees='';for(let ty=150,j=0;ty<H-60;ty+=150,j++){const L=j%2===0;trees+=`<span class="tree" style="left:${L?7:93}%;top:${ty}px">${TREE(...TREES[j%3])}</span><span class="tree sm" style="left:${L?93:7}%;top:${ty+72}px">${TREE(...TREES[(j+1)%3])}</span>`}
 const items=pts.map(q=>{if(q.t==='b'){const s=q.s,rules=q.us.filter(([u])=>u.kind==='lesson'&&u.lesson.gram).map(([u])=>u.lesson.gram.title);
   return `<div class="sign ${q.off?'off':''}${q.soon?' ss':''}${s.pre?' pre':''}" style="top:${q.y}px"><small>${s.pre?'לפני שמתחילים':s.id?'שלב '+s.id:'קודם כול'}</small><h3>${s.name}</h3>${s.learn?`<span class="what">${s.learn}</span>`:''}${rules.length?`<div class="rules"><small>דקדוק</small><div class="tops">${rules.map(t=>`<span>${t}</span>`).join('')}</div></div>`:''}${q.soon?`<span class="why">בקרוב! נפתח אחרי ${s.id===1?'שלב האותיות':'שלב '+(s.id-1)}</span>${s.topics?`<div class="tops">${s.topics.map(t=>`<span>${t}</span>`).join('')}</div>`:''}`:q.off?`<span class="why">נפתח אחרי ${s.id===1?'שלב האותיות':'שלב '+(s.id-1)}</span>`:''}</div>`}
  if(q.pre!=null){const {u:{P},st,cur}=q,cls=st.s==='done'?'done':cur?'cur':'open';
   return `<button class="stone ${cls} prest" data-pre="${q.pre}" style="left:${q.x}%;top:${q.y}px" aria-label="שלב מקדים ${P.n}">${cur?'<i class="halo"></i>':''}<b>${cls==='done'?'✓':'<span class="emo">'+P.ic+'</span>'}</b>${cur?'<span class="nbel"><span class="ngo">מתחילים ▶</span></span>':`<span class="nbel">${cls==='done'?`<span class="nst">${'★'.repeat(st.stars)}${'☆'.repeat(3-st.stars)}</span>`:''}<span class="nl1">${P.title}</span></span>`}</button>`}
  if(q.u&&q.u.kind==='ld'){const D=q.u.D,st=q.st,cls=st.s==='done'?'done':q.cur&&st.s==='open'?'cur':q.cur?'next':st.s==='open'?'open':'lock';
   return `<button class="stone ${cls} ldst" data-u="${q.i}" style="left:${q.x}%;top:${q.y}px" aria-label="יום אותיות ${D.n}">${cls==='cur'?'<i class="halo"></i>':''}<b>${cls==='done'?'✓':cls==='lock'?LOCK:`<span class="ldf" dir="ltr">${D.letters[0]}${D.letters[1]}</span>`}</b>${cls==='cur'?'<span class="nbel"><span class="ngo">מתחילים ▶</span></span>':`<span class="nbel">${cls==='done'?`<span class="nst">${'★'.repeat(st.stars)}${'☆'.repeat(3-st.stars)}</span>`:''}<span class="nl1">יום אותיות</span><span class="nl2" dir="ltr">${D.letters[0]} ${D.letters[1]}</span></span>`}</button>`}
  const {u,i,st,cur}=q,S=u.kind==='summary',R=u.kind==='review',lab=nodeLab(u);
  const cls=st.s==='done'?'done':cur&&st.s==='open'?'cur':cur?'next':st.s==='open'?'open':'lock';
  const face=cls==='done'?'✓':S?'<span class="emo">🏆</span>':R?'<span class="emo">🔁</span>':cls==='lock'?LOCK:u.n;
  const lab2=S?`<span class="nl1">${u.stage?'סיכום השבוע':'סיכום האותיות'}</span>`:R?'<span class="nl1">חזרה</span>':`<span class="nl1" ${/[A-Za-z]/.test(lab)?'dir="ltr"':''}>${lab}</span>${u.lesson.gram?`<span class="nl2">${u.lesson.gram.title}</span>`:''}`;
  const below=cls==='cur'?`<span class="nbel"><span class="ngo">מתחילים ▶</span></span>`:`<span class="nbel">${cls==='done'?`<span class="nst">${'★'.repeat(st.stars)}${'☆'.repeat(3-st.stars)}</span>`:''}${lab2}</span>`;
  return `<button class="stone ${cls}${S?' sum':''}" data-u="${i}" style="left:${q.x}%;top:${q.y}px" aria-label="${uName(u)}">${cls==='cur'?'<i class="halo"></i>':''}<b>${face}</b>${below}</button>`}).join('');
 /* שושו עומדת על האבן של היום, והבועה לידה */
 const cq=ni>=0?pts[ci]:null;let bunny='';
 if(cq){const isCur=cq.st.s==='open',r=isCur?40:36;
  bunny=`<div class="pbun2 ${cq.x>50?'l':'r'}" style="left:${cq.x}%;top:${cq.y-r}px">${BUN(isCur?'happy':'',p.color)}<span class="pbub">${isCur?(cq.u.kind==='summary'?'סיכום היום!':cq.u.kind==='ld'?'שתי אותיות!':cq.u.kind==='review'?'חזרה!':'היום!'):(new Date().getDay()===6?'בשבת נחים 🕯️':'נפתח מחר 🌙')}</span></div>`}
 return `<div class="screen hm"><header class="gtop ptop"><button class="back" id="bk" aria-label="חזרה למסך הבית">→</button><div><span class="snum">${esc(p.name)}</span><h2>השביל שלי</h2></div>${helpBtn('path')}</header>
  <div class="path2" style="height:${H}px">${svg}${trees}${items}${bunny}</div>${navBar('path')}</div>`};
 app.innerHTML=build(null);app.innerHTML=build([...app.querySelectorAll('.sign')].map(x=>x.offsetHeight));
 setTimeout(()=>{const c=app.querySelector('.stone.cur,.stone.next');if(c)c.scrollIntoView({block:'center'})},60);autoHelp('path');
 app.onclick=e=>{if(navClick(e))return;if(e.target.closest('#bk'))return screenHome();
  const lb=e.target.closest('[data-ld]');if(lb){const j=+lb.dataset.ld,st=ldStat(p,j);if(st.s==='open'||st.s==='done'){SFX.pop();runLd(j)}else{SFX.bad();toast(st.why)}return}const pr=e.target.closest('[data-pre]');if(pr){SFX.pop();return runPre(+pr.dataset.pre)}
  const n=e.target.closest('[data-u]');
  if(n){const i=+n.dataset.u,st=status(p,i);if(st.s==='open'||st.s==='done'){SFX.pop();runUnit(i)}else{SFX.bad();toast(st.why)}return}}}
const screenMap=screenPath;

/* כשיש משחקים ביותר משלב אחד: בוחרים שלב */
/* ---------- 1000 המילים: הילד מסמן מה הוא יודע בוודאות ---------- */
let wordsCat=null;
/* 1000 המילים: התרגום מוסתר. נוגעים במילה, שומעים אותה ורואים את התרגום, ורק אז אפשר לסמן "יודע" */
const wRev=new Set();
function screenWords(cat){const p=PR();if(!p)return screenProfiles();ticking=false;AU.stop();onBack=screenHome;const WL=window.WORDS1000;
 cat=cat||wordsCat||WL.CATS[0].id;wordsCat=cat;const kn=new Set(p.known||[]),c=WL.CATS.find(x=>x.id===cat);
 const n=WL.LIST.filter(w=>kn.has(w.en.toLowerCase())).length;
 const tile=w=>{const k=w.en.toLowerCase(),on=kn.has(k),snd=AU.has(w.en)||AU.has(k),rev=on||wRev.has(k);
  return `<div class="wt${on?' on':''}${rev?' rev':''}"><button class="wsay" data-w="${esc(k)}" ${snd?`data-say="${esc(AU.has(w.en)?w.en:k)}"`:''}>${w.e?`<span class="emo">${w.e}</span>`:''}<b dir="ltr"${w.en.length>9?" class=\"lg\"":""}>${esc(w.en)}</b><small class="whe">${esc(w.he)}</small><small class="wq">מה זה? נוגעים 👆</small>${snd?`<i>${SPK}</i>`:''}</button><button class="wk" data-k="${esc(k)}" aria-label="אני יודע">${on?'✓ יודע':rev?'יודע?':'קודם בודקים'}</button></div>`};
 app.innerHTML=`<div class="screen words"><header class="gtop"><button class="back" id="bk" aria-label="חזרה">→</button><div><span class="snum">סימנתם ${n} מתוך ${WL.LIST.length}</span><h2>1000 המילים</h2></div>${helpBtn('words')}</header>
 <p class="gsub">נוגעים במילה ושומעים אותה. חושבים מה הפירוש, נוגעים שוב ורואים תמונה ותרגום. מסמנים "יודע" <b>רק</b> אם צדקתם. את המילים האלה נתרגל פחות.</p>
 <div class="wcats">${WL.CATS.map(x=>{const m=x.words.filter(w=>kn.has(w.en.toLowerCase())).length;return `<button class="${x.id===cat?'on':''}" data-cat="${esc(x.id)}"><span class="emo">${x.ic}</span>${esc(x.title)} <small>${m}/${x.words.length}</small></button>`}).join('')}</div>
 <div class="wrow"><b>${esc(c.title)}</b><button class="btn sm alt" id="wall">${c.words.every(w=>kn.has(w.en.toLowerCase()))?'לבטל את כולן':'יודע את כולן'}</button></div>
 <div class="wgrid">${c.words.map(tile).join('')}</div>${navBar('home')}</div>`;
 sayBtns(app);autoHelp('words');app.querySelectorAll('.wsay').forEach(b=>{const say=b.onclick;b.onclick=e=>{e.stopPropagation();const k=b.dataset.w,t=b.closest('.wt');
  if(!t.classList.contains('rev')&&b.dataset.say&&!t.classList.contains('hd')){t.classList.add('hd');const q=t.querySelector('.wq');if(q)q.textContent='מה הפירוש? נוגעים שוב 👆';if(say)say(e);return}
  if(!t.classList.contains('rev')){wRev.add(k);t.classList.add('rev');const wk=t.querySelector('.wk');if(wk&&!t.classList.contains('on'))wk.textContent='יודע?'}
  if(say)say(e)}});const sc=app.querySelector('.wcats .on');if(sc)sc.scrollIntoView({inline:'center',block:'nearest'});
 app.onclick=e=>{if(navClick(e))return;if(e.target.closest('#bk'))return screenHome();
  const cb=e.target.closest('[data-cat]');if(cb){SFX.pop();window.scrollTo(0,0);return screenWords(cb.dataset.cat)}
  const kb=e.target.closest('[data-k]');if(kb&&!kb.closest('.wt').classList.contains('rev')){SFX.bad();return toast('קודם נוגעים במילה ובודקים את התרגום 👆')}
  if(kb){const k=kb.dataset.k;p.known=p.known||[];const i=p.known.indexOf(k);if(i>=0)p.known.splice(i,1);else{p.known.push(k);SFX.ok();confetti(18,kb)}save();
   const t=kb.closest('.wt');t.classList.toggle('on',i<0);kb.textContent=i<0?'✓ יודע':'יודע?';const y=window.scrollY;screenWords(cat);window.scrollTo(0,y);return}
  if(e.target.closest('#wall')){p.known=p.known||[];const all=c.words.every(w=>kn.has(w.en.toLowerCase())),ks=c.words.map(w=>w.en.toLowerCase());
   p.known=all?p.known.filter(k=>!ks.includes(k)):[...new Set([...p.known,...ks])];save();SFX.pop();const y=window.scrollY;screenWords(cat);window.scrollTo(0,y)}}}

function screenGamesHub(gs){const p=PR();ticking=false;AU.stop();onBack=screenHome;
 app.innerHTML=`<div class="screen games"><header class="gtop"><button class="back" id="bk" aria-label="חזרה">→</button><div><span class="snum">משחקי חזרה</span><h2>באיזה שלב?</h2></div>${helpBtn('hub')}</header>
 <p class="gsub">בוחרים שלב, ומשחקים עם המילים והכללים שלמדנו בו.</p>
 <div class="glist">${gs.map(s=>{const d=stageData(p,s.id);return `<button class="gcard" data-st="${s.id}"><span class="gic num">${s.id||'<span dir=ltr>ABC</span>'}</span><span class="gtx"><b>${s.id?'שלב '+s.id+': '+s.name:'שלב האותיות'}</b><small>${d.letters?d.lets.length+' אותיות':d.words.length+' מילים '+(d.ls.length===1?'וכלל אחד':'ו־'+d.ls.length+' כללים')}</small></span></button>`}).join('')}</div>${navBar('games')}</div>`;
 app.onclick=e=>{if(navClick(e))return;if(e.target.closest('#bk'))return screenHome();const b=e.target.closest('[data-st]');if(b){SFX.pop();gBack=()=>screenGamesHub(gs);screenGames(+b.dataset.st)}}}

/* כפתור "אחורה" של הטלפון: חוזר צעד אחד בתוך האפליקציה. רק במסך הבית הוא יוצא ממנה */
history.replaceState({ea:0},'');history.pushState({ea:1},'');
addEventListener('popstate',()=>{
 if(document.querySelector('.modal')){closeModal();history.pushState({ea:1},'');return}
 if(onBack){const f=onBack;history.pushState({ea:1},'');f()}else history.back()});

/* ---------- אזור ההורים ---------- */
function acctBox(){const c=window.cloud;
 if(!c||!c.ready)return '<div class="pd" id="acct"><b>חשבון הורה</b><small>נטען...</small></div>';
 if(c.error||!c.signIn)return '<div class="pd" id="acct"><b>חשבון הורה</b><small>אין חיבור לאינטרנט כרגע. ההתקדמות נשמרת במכשיר.</small></div>';
 return c.user?`<div class="pd" id="acct"><b>חשבון הורה</b><small>☁️ מחוברים כ־${esc(c.user.name)} (${esc(c.user.email)}). כל הילדים וההתקדמות נשמרים בענן. בטלפון אחר מתחברים עם אותו חשבון והכול מופיע.</small><button class="btn sm alt" id="signout">התנתקות</button></div>`
 :`<div class="pd" id="acct"><b>חשבון הורה</b><small>מתחברים עם Google כדי לשמור את ההתקדמות בענן ולהמשיך מכל טלפון.</small><button class="btn sm" id="signin">התחברות עם Google</button></div>`}
/* לוח ספרות: אוסף 4 ספרות (או answer עד 3 ספרות לשאלת החשבון) ומחזיר אותן */
function keypad(title,sub,len,done,extra='',onForgot){let v='';
 const draw=()=>{$('#kpv').innerHTML=len===4?[0,1,2,3].map(i=>`<i class="${i<v.length?'on':''}"></i>`).join(''):`<span>${v||'&nbsp;'}</span>`};
 modal(`<h3>${title}</h3><p class="kps">${sub}</p><div class="kpv" id="kpv"></div><div class="kp">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button data-k="${k}" class="${k==='✓'?'ok':''}">${k}</button>`).join('')}</div>${extra}`,e=>{
  const b=e.target.closest('[data-k]');if(b){const k=b.dataset.k;SFX.pop();
   if(k==='⌫')v=v.slice(0,-1);else if(k==='✓'){if(v.length)return done(v)}else if(v.length<len){v+=k;if(len===4&&v.length===4){draw();return setTimeout(()=>done(v),150)}}
   draw();return}
  if(e.target.closest('#forgot'))return (onForgot||forgotPin)();if(e.target.closest('#gx'))closeModal()});draw()}
/* בודק את קוד ההורים, ואם הוא נכון ממשיך ל־onOK. בפעם הראשונה בוחרים קוד */
function pinCheck(title,onOK){
 if(!shared.pin)return setPin('בוחרים קוד הורים','4 ספרות שרק ההורים יודעים. מבקשים אותו בכניסה לאזור ההורים ולפרופיל הבדיקה.',onOK);
 const ask=sub=>keypad(title,sub,4,async v=>{if(await hashOf(v)===shared.pin)return onOK();SFX.bad();ask('הקוד לא נכון. נסו שוב.')},'<div class="row"><button class="btn sm alt" id="forgot">שכחתי את הקוד</button><button class="btn sm alt" id="gx">ביטול</button></div>',()=>forgotPin(onOK));
 ask('מקישים את קוד ההורים')}
function parentGate(){pinCheck('אזור ההורים',()=>parentPanel())}
function setPin(title,sub,then=()=>parentPanel()){keypad(title,sub,4,a=>keypad('עוד פעם, לאישור','מקישים שוב את אותו קוד',4,async b=>{if(a!==b){toast('הקודים לא זהים. מתחילים מחדש');return setPin(title,sub,then)}
  const first=!shared.pin;shared.pin=await hashOf(a);saveShared();toast('הקוד נשמר 🔒');if(first&&!shared.rq)return setRecovery(then,true);then()}))}
/* שחזור הקוד בלי תרגיל חשבון: אימות מחדש עם חשבון Google של ההורים, או שאלה אישית שההורים בחרו.
   התשובה נשמרת כגיבוב. אם אין אף אחד מהם, מקלידים משפט ארוך בעברית */
const RQ=['באיזו עיר נולדתי?','איך קראו לבית הספר היסודי שלי?','איך קראו לחבר או לחברה הכי טובים שלי בילדות?','איך קראו לחיית המחמד הראשונה שלי?','באיזה רחוב גרתי כשהייתי ילד או ילדה?'];
const RESET_LINE='אני ההורה ואני רוצה לבחור קוד חדש לאזור ההורים';
function setRecovery(then=()=>parentPanel('shared'),first=false){
 modal(`<h3>שאלה לשחזור הקוד</h3><p class="kps">אם תשכחו את הקוד, עונים על השאלה ובוחרים קוד חדש. כדאי לבחור שאלה שהילדים לא יודעים לענות עליה.</p>
 <div class="rqf"><select id="rqs">${RQ.map(q=>`<option>${q}</option>`).join('')}<option value="">שאלה משלי...</option></select><input id="rqo" maxlength="60" placeholder="כותבים כאן את השאלה" hidden><input id="rqa" maxlength="40" placeholder="התשובה" autocomplete="off"></div>
 <div class="row"><button class="btn sm" id="rqok">שמירה</button><button class="btn sm alt" id="rqx">${first?'אחר כך':'ביטול'}</button></div>`,async e=>{
  if(e.target.closest('#rqx'))return then();
  if(e.target.closest('#rqok')){const s=$('#rqs').value,q=s||$('#rqo').value.trim(),a=norm($('#rqa').value);if(!q)return $('#rqo').focus();if(!a)return $('#rqa').focus();
   shared.rq={q,a:await hashOf(a)};saveShared();toast('שאלת השחזור נשמרה');then()}});
 const s=$('#rqs');s.onchange=()=>{$('#rqo').hidden=!!s.value}}
function forgotPin(then=()=>parentPanel()){const c=CL(),o=[];
 if(c&&c.verify)o.push(`<b>אימות עם חשבון Google</b><small>מתחברים שוב עם החשבון של ההורים (${esc(c.user.email)}), ובוחרים קוד חדש.</small><button class="btn sm" id="fgg">אימות עם Google</button>`);
 if(shared.rq)o.push(`<b>${esc(shared.rq.q)}</b><input id="fga" maxlength="40" placeholder="התשובה" autocomplete="off"><button class="btn sm" id="fgq">בדיקה</button>`);
 if(!o.length)o.push(`<small>עוד לא נקבעה שאלת שחזור, ואין חיבור לחשבון. כדי לבחור קוד חדש, מקלידים בדיוק את המשפט:</small><b>${RESET_LINE}</b><input id="fgl" maxlength="80" autocomplete="off"><button class="btn sm" id="fgt">בדיקה</button>`);
 modal(`<h3>שכחתם את הקוד?</h3>${o.map(x=>`<div class="pd fg">${x}</div>`).join('')}<div class="row"><button class="btn sm alt" id="gx">ביטול</button></div>`,async e=>{
  const fresh=()=>setPin('בוחרים קוד חדש','4 ספרות שרק ההורים יודעים.',then);
  if(e.target.closest('#gx'))return closeModal();
  if(e.target.closest('#fgg')){try{if(await c.verify())return fresh()}catch(err){console.warn(err)}return toast('האימות לא הצליח. צריך להתחבר עם אותו חשבון.')}
  if(e.target.closest('#fgq')){if(await hashOf(norm($('#fga').value))===shared.rq.a)return fresh();SFX.bad();toast('התשובה לא נכונה')}
  if(e.target.closest('#fgt')){if(norm($('#fgl').value)===norm(RESET_LINE))return fresh();SFX.bad();toast('המשפט לא זהה')}})}
const STICK=['🦄','🦁','🚀','🏆','🌈','🐶','⭐','🍦','🎈','🦋'],NOTES=['כל הכבוד! אנחנו גאים בך','איזה יופי של התמדה!','אתה אלוף!','את אלופה!','עוד קצת ומגיעים לפרס!','אוהבים אותך!'];
/* אזור ההורים: למעלה בוחרים ילד (בלי לצאת מהמסך), או "משותף לכולם" להגדרות של כל המשפחה.
   pPid: הילד שמוצג כרגע באזור ההורים. הוא לא משנה מי לומד עכשיו */
let pPid=null;
let pTab=null;
function parentPanel(tab,pid){const om=document.querySelector('.mbox.ppan'),oy=om?om.scrollTop:0;pid=pid||pPid||curId;if(!profiles.some(x=>x.id===pid))pid=(profiles.find(x=>!x.parent)||profiles[0]||{}).id;pPid=pid;
 const p=profiles.find(x=>x.id===pid);if(!p)tab='shared';tab=tab||(p.parent?'kid':'report');if(p&&p.parent&&tab!=='shared')tab='kid';
 pTab=tab;const snap=setSnap(p),sv=()=>{if(p){stampSet(p,snap);p.ts=Date.now()}save()};if(p)applyWords(p);const ni=p?nextIdx(p):0,nu=UNITS[ni],tp=profiles.find(x=>x.parent);
 const T=p&&p.parent?[['kid','🧪 בדיקה']]:[['report','📊 דוח'],['level','🎚️ רמה וקצב'],['cheer','💌 עידוד ופרס'],['kid','👤 הפרופיל']];/* בטלפון הלשוניות בשתי שורות */
 const kids=`<div class="pkids">${profiles.map(k=>`<button class="pk ${tab!=='shared'&&k.id===pid?'on':''}" data-pk="${k.id}"><span class="po">${BUN('',k.color,false)}</span><b>${k.parent?'🔒 ':''}${esc(k.name)}</b></button>`).join('')}<button class="pk all ${tab==='shared'?'on':''}" data-tab="shared"><span class="po">👨‍👩‍👧</span><b>משותף לכולם</b></button></div>`;
 const seg=(id,vals,cur,fmt=x=>x)=>`<div class="seg">${vals.map(n=>`<button class="${cur===n?'on':''}" data-${id}="${n}">${fmt(n)}</button>`).join('')}</div>`;
 let body='';
 if(tab==='report'){const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return d}),g=goal(p);
  const DN=['א','ב','ג','ד','ה','ו','ש'],wk=days.map(today),week=Object.values(p.done).filter(d=>wk.includes(d.date)).length;
  const mins=days.map(d=>Math.floor((p.time[today(d)]||0)/60)),mx=Math.max(g,...mins);
  const hw=hardWords(p).slice(0,12),wi=weekInfo(p);
  body=`<div class="pd"><button class="btn sm" id="repdl">⬇️ להוריד את הדוח השבועי</button><small>קובץ שנפתח בכל דפדפן. אפשר לשמור, להדפיס או לשלוח למורה.</small></div><div class="kpis"><span><b>${minutesToday(p)}</b><small>דקות היום</small></span><span><b>${week+wi.lds.length}</b><small>שיעורים השבוע</small></span><span><b>${learnedWords(p).length}</b><small>מילים נלמדו</small></span><span><b>${streak(p)}</b><small>ימים ברצף</small></span></div>
  <div class="pd"><b>דקות תרגול בשבוע האחרון</b><div class="bars">${mins.map((m,i)=>`<span class="${m>=g?'ok':''}"><i style="height:${Math.round(m/mx*100)}%"></i><small>${m}</small><em>${DN[days[i].getDay()]}</em></span>`).join('')}<hr style="bottom:${Math.round(g/mx*100)}%"></div><small>הקו: המטרה היומית, ${g} דקות.</small></div>
  <div class="pd"><b>מה נלמד השבוע</b>${wi.units.length||wi.lds.length?`<ul class="wl">${wi.lds.map(D=>`<li>יום אותיות ${D.n}: ${E(D.letters[0]+' '+D.letters[1])}</li>`).join('')}${wi.units.map(u=>`<li>${uName(u)+(u.lesson?': '+u.lesson.title:'')}</li>`).join('')}</ul>${wi.words.length?`<small>מילים חדשות: ${E(wi.words.join(' · '))}</small>`:''}${wi.rules.length?`<small>כללים: ${wi.rules.join(' · ')}</small>`:''}`:'<small>השבוע עוד לא הסתיימו שיעורים.</small>'}</div>
  <div class="pd"><b>מילים שקשה לו או לה</b>${hw.length?`<div class="tws">${hw.map(w=>`<button class="tw" data-say="${esc(w)}"><span class="emo">${W[w].e}</span>${E(w)}<small>${W[w].he}</small></button>`).join('')}</div><small>התרגול מתחיל במילים האלה. אפשר גם ללחוץ ולהקשיב יחד.</small>`:'<small>אין כרגע מילים קשות. יופי!</small>'}</div>`}
 if(tab==='level'){const rows=UNITS.map((u,i)=>{const d=p.done[u.id];return `<tr><td>${uName(u)}</td><td>${d?`${d.date} ${'★'.repeat(d.stars)}`:status(p,i).s==='open'?'פתוח':'—'}</td></tr>`}).join('');
  body=`<div class="pd"><b>השלב המקדים</b>${seg('pre',['show','skip'],p.preSkip?'skip':'show',x=>x==='show'?'מתחילים בו':'מדלגים')}<small>ארבע יחידות קצרות לפני שיעור 1, לילדים שמתחילים מאפס. ${PRE.filter(P=>preDone(p,P)).length} מתוך ${PRE.length} הושלמו.</small></div><div class="pd"><b>שלב האותיות</b>${seg('ldm',['on','off'],p.ldOff?'off':'on',x=>x==='on'?'שתי אותיות ביום':'הכול בתוך השיעור')}<small>שתי אותיות ביום: 13 ימים קצרים לפני שלב 1, עם הרבה כתיבה של האות הגדולה והקטנה, ושתי חזרות. ${LDAYS.filter(D=>p.ld&&p.ld[D.id]).length} מתוך ${LDAYS.length} הושלמו. הכול בתוך השיעור: חמש אותיות בכל שיעור, כמו קודם.</small></div><div class="pd"><b>מאיפה מתחילים</b><select id="start">${UNITS.map((u,i)=>`<option value="${i}" ${(p.start||0)===i?'selected':''}>${uName(u)} · ${stageOf(u)?'שלב '+stageOf(u):'אותיות'}</option>`).join('')}</select><small>לילדים שכבר יודעים: אפשר לדלג קדימה. השיעורים שלפני נשארים פתוחים לחזרה.</small></div>
  <div class="pd"><b>כמה שיעורים ביום</b>${seg('dl',[1,2,3],p.daily||1)}<small>שיעור חדש נפתח רק אחרי שמסיימים את הקודם.</small></div>
  ${nu?`<button class="btn sm" id="early">לפתוח עכשיו את ${uName(nu)}</button>`:''}
  <div class="pd"><b>מילים חדשות בכל שיעור</b>${seg('pd',PER_DAY,perDay(p))}<small>השינוי חל על שיעורים שעוד לא התחילו. מילים שכבר נלמדו נשארות.</small></div>
  <div class="pd"><b>מטרה יומית (דקות)</b>${seg('gl',[10,15,20,30],goal(p))}</div>
  <div class="pd"><b>הסרט של סוף השלב (דקות תרגול)</b>${seg('mvm',[10,20,30,60],mvNeed(p))}<small>אחרי שמסיימים שלב וקוראים את הסיפור, הסרט נפתח במסך משחקי החזרה כשמתרגלים מספיק דקות. נספרים רק משחקים ותרגולים, לא שיעורים חדשים.</small></div>
  <div class="pd"><b>טעות מורידה כוכב?</b>${seg('pen',[0,1],p.penalty?1:0,x=>x?'כן':'לא')}<small>לילדים קטנים שעוד לומדים: "לא". לילדים גדולים שממהרים ולא קוראים: "כן", כדי שישימו לב. נחשבת רק התשובה הראשונה בכל שאלה.</small></div>
  <label class="sw"><input type="checkbox" id="all" ${p.unlockAll?'checked':''}> לפתוח את כל השיעורים (מצב בדיקה)</label>
  <table class="prog">${rows}</table>`}
 if(tab==='cheer'){const n=p.note,z=p.prize;
  body=`<div class="pd"><b>לשלוח מדבקה והודעה</b><small>ההפתעה תופיע בפעם הבאה שייכנסו.</small><div class="stk">${STICK.map((e,i)=>`<button class="${i?'':'on'}" data-st="${e}"><span class="emo">${e}</span></button>`).join('')}</div>
   <div class="chs">${NOTES.map(t=>`<button data-nt="${esc(t)}">${esc(t)}</button>`).join('')}</div>
   <input id="ntx" maxlength="60" placeholder="או לכתוב הודעה משלכם"><button class="btn sm" id="send">שליחה 💌</button>
   ${n?`<small>ההודעה האחרונה: <span class="emo">${n.e}</span> ${esc(n.t)} · ${n.seen?'נקראה ✓':'עוד לא נקראה'}</small>`:''}</div>
  <div class="pd"><b>פרס אמיתי</b>${z?`<small>${esc(z.t)} · ${Math.min(z.n,Math.max(0,p.stars-z.from))} מתוך ${z.n} כוכבים</small><button class="btn sm alt" id="przoff">${p.stars-z.from>=z.n?'הפרס ניתן ✓ (לסיים)':'לבטל את הפרס'}</button>`
   :`<small>למשל: "גלידה", "יציאה לפארק". הילד רואה במסך הבית כמה כוכבים נשארו.</small><input id="prz" maxlength="40" placeholder="מה הפרס?">${seg('pn',[50,100,200,300],100,x=>x+' ⭐')}<button class="btn sm" id="przset">לקבוע פרס 🎁</button>`}</div>`}
 if(tab==='kid')body=`${p.parent?`<div class="pd"><b>איך עוברים על שיעור</b>${seg('qk',[1,0],p.quick===false?0:1,x=>x?'מעבר מהיר':'שיעור מלא')}<small>מעבר מהיר: בכל שיעור רואים רק את ההסברים, הכללים והמילים, בלי תרגילים וחזרות, ועוברים על פרק שלם בכמה דקות. שיעור מלא: כמו שהילדים רואים. כל השיעורים פתוחים בפרופיל הזה.</small></div>`:''}
  <div class="pd"><b>הפרופיל של ${esc(p.name)}</b><div class="row"><button class="btn sm alt" id="reset">איפוס ההתקדמות</button><button class="btn sm alt" id="del">מחיקת הפרופיל</button></div></div>`;
 if(tab==='shared')body=`<small class="psub">ההגדרות כאן חלות על כל הילדים ועל כל הטלפונים שמחוברים לחשבון.</small>${acctBox()}
  <div class="pd"><b>קוד ההורים</b><small>קוד אחד לכל הילדים${CL()?', שמור גם בחשבון ועובד בכל טלפון':''}. מבקשים אותו בכניסה לאזור ההורים ולפרופיל הבדיקה.</small><div class="row"><button class="btn sm alt" id="newpin">החלפת הקוד</button><button class="btn sm alt" id="rq">${shared.rq?'החלפת שאלת השחזור':'קביעת שאלת שחזור'}</button></div>${shared.rq?`<small>שאלת השחזור: ${esc(shared.rq.q)}</small>`:''}${CL()?'<small>אם שוכחים את הקוד, אפשר גם לאמת עם חשבון Google ולבחור קוד חדש.</small>':''}</div>
  <div class="pd"><b>אותיות שלא התקבלו בכתיבה</b><small>הטלפון שומר את 20 האותיות האחרונות שנכתבו באצבע ולא התקבלו. אפשר להעתיק אותן ולשלוח, כדי לשפר את הבדיקה.</small><div class="row"><button class="btn sm" id="wrcp">העתקה (${wrLogN()})</button><button class="btn sm alt" id="wrclr">מחיקה</button></div></div>
  <div class="pd"><b>פרופיל בדיקה להורים</b><small>פרופיל שנכנסים אליו רק עם קוד ההורים. כל השיעורים פתוחים בו, ואפשר לעבור במהירות על כל פרק: רק ההסברים, הכללים והמילים.</small>${tp?`<div class="row"><button class="btn sm" id="tpgo">כניסה לפרופיל הבדיקה</button><button class="btn sm alt" id="tpset">הגדרות הפרופיל</button></div>`:'<button class="btn sm" id="tpnew">יצירת פרופיל בדיקה</button>'}</div>`;
 modal(`<h3>אזור ההורים${tab==='shared'?'':': '+esc(p.name)}</h3>${kids}${tab==='shared'?'':`<div class="ptabs">${T.map(([k,t])=>`<button class="${k===tab?'on':''}" data-tab="${k}">${t}</button>`).join('')}</div>`}${body}
 <div class="row"><button class="btn sm" id="cls">סגירה</button></div>`,e=>{
  const tb=e.target.closest('[data-tab]');if(tb)return parentPanel(tb.dataset.tab,pid);
  if(e.target.closest('#repdl'))return reportFile(p);
  if(e.target.closest('#wrcp')){const t=localStorage.getItem('ea-wrlog')||'[]';(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('הועתק. אפשר להדביק בהודעה 📋'),()=>toast('לא הצלחנו להעתיק'));return}
  if(e.target.closest('#wrclr')){localStorage.removeItem('ea-wrlog');toast('נמחק');return parentPanel('shared')}
  const pk=e.target.closest('[data-pk]');if(pk){SFX.pop();return parentPanel(tab==='shared'?null:tab,pk.dataset.pk)}
  const ldm=e.target.closest('[data-ldm]');if(ldm){p.ldOff=ldm.dataset.ldm==='off';sv();parentPanel(tab,pid);return toast(p.ldOff?'האותיות נלמדות בתוך השיעורים':'שתי אותיות ביום, לפני כל שיעור')}
  const pre=e.target.closest('[data-pre]');if(pre){p.preSkip=pre.dataset.pre==='skip';sv();parentPanel(tab,pid);return toast(p.preSkip?'מדלגים על השלב המקדים':'השלב המקדים יוצג לפני שיעור 1')}
  const pen=e.target.closest('[data-pen]');if(pen){p.penalty=pen.dataset.pen==='1';sv();parentPanel(tab,pid);return toast(p.penalty?'טעות תוריד כוכב':'טעות לא מורידה כוכב')}
  const qk=e.target.closest('[data-qk]');if(qk){p.quick=qk.dataset.qk==='1';sv();return parentPanel(tab,pid)}
  if(e.target.closest('#rq'))return setRecovery();
  if(e.target.closest('#tpnew')){const t={id:'pt'+Date.now().toString(36),name:'הורה',color:COLORS[2]||COLORS[0],done:{},time:{},stars:0,early:null,unlockAll:true,parent:true,quick:true,ts:Date.now()};profiles.push(t);sv();toast('נוצר פרופיל בדיקה 🧪');return parentPanel('kid',t.id)}
  if(e.target.closest('#tpset'))return parentPanel('kid',tp.id);
  if(e.target.closest('#tpgo')){curId=tp.id;store.set('ea-cur',curId);closeModal();return screenHome()}
  if(e.target.closest('#early')){p.early=nu.id;sv();closeModal();backTo();toast('נפתח!')}
  const pd=e.target.closest('[data-pd]');if(pd){p.perDay=+pd.dataset.pd;sv();applyWords(p);backTo();parentPanel(tab);toast(`${p.perDay} מילים חדשות בכל שיעור`)}
  const dl=e.target.closest('[data-dl]');if(dl){p.daily=+dl.dataset.dl;sv();backTo();parentPanel(tab);toast(p.daily===1?'שיעור אחד ביום':`${p.daily} שיעורים ביום`)}
  const gl=e.target.closest('[data-gl]');if(gl){p.goal=+gl.dataset.gl;sv();backTo();parentPanel(tab)}
  const mvm=e.target.closest('[data-mvm]');if(mvm){p.mvMin=+mvm.dataset.mvm;sv();backTo();parentPanel(tab);toast(`הסרט נפתח אחרי ${p.mvMin} דקות תרגול`)}
  const sk=e.target.closest('[data-st]');if(sk){$('.mbox').querySelectorAll('[data-st]').forEach(x=>x.classList.toggle('on',x===sk));SFX.pop()}
  const nt=e.target.closest('[data-nt]');if(nt){$('#ntx').value=nt.dataset.nt;SFX.pop()}
  const pn=e.target.closest('[data-pn]');if(pn)$('.mbox').querySelectorAll('[data-pn]').forEach(x=>x.classList.toggle('on',x===pn));
  if(e.target.closest('#send')){const t=$('#ntx').value.trim()||'אנחנו גאים בך!',st=$('.mbox [data-st].on');p.note={e:st?st.dataset.st:'⭐',t:t.slice(0,60),at:Date.now(),seen:0};sv();SFX.win();toast('ההודעה נשלחה 💌');parentPanel(tab)}
  if(e.target.closest('#przset')){const t=$('#prz').value.trim();if(!t){$('#prz').focus();return}const on=$('.mbox [data-pn].on');p.prize={t:t.slice(0,40),n:on?+on.dataset.pn:100,from:p.stars};sv();backTo();parentPanel(tab);toast('הפרס נקבע 🎁')}
  if(e.target.closest('#przoff')){delete p.prize;sv();backTo();parentPanel(tab)}
  if(e.target.closest('#newpin'))return setPin('קוד הורים חדש','4 ספרות שרק ההורים יודעים.',()=>parentPanel('shared'));
  if(e.target.closest('#signin'))return signIn();
  if(e.target.closest('#signout')){window.cloud.signOut();return}
  if(e.target.id==='all'){p.unlockAll=e.target.checked;sv();backTo();parentPanel(tab,pid)}
  if(e.target.closest('#reset'))ask({q:'לאפס את ההתקדמות?',sub:`כל השיעורים, הכוכבים והזמן של ${esc(p.name)} יימחקו. אי אפשר לבטל את זה.`,stay:'לא, חזרה',go:'כן, לאפס',onGo:()=>{Object.assign(p,{done:{},time:{},stars:0,room:[],early:null,wx:{},miss:{},start:0,resetAt:Date.now(),ts:Date.now()});delete p.prize;sv();backTo()},onStay:()=>parentPanel('kid',pid)});
  if(e.target.closest('#del'))ask({q:'למחוק את הפרופיל?',sub:`הפרופיל של ${esc(p.name)} וכל ההתקדמות יימחקו. אי אפשר לבטל את זה.`,stay:'לא, חזרה',go:'כן, למחוק',onGo:()=>{profiles=profiles.filter(x=>x!==p);deleted.push(p.id);store.set('ea-deleted',deleted);sv();if(p.id===curId){curId=null;store.set('ea-cur',null);return screenProfiles()}pPid=null;parentPanel()},onStay:()=>parentPanel('kid',pid)});
  if(e.target.closest('#cls'))closeModal()});
 {const mb=document.querySelector('.modal .mbox'),k=tab+'|'+pid;mb.classList.add('ppan');mb.dataset.k=k;if(om&&om.dataset.k===k)mb.scrollTop=oy}
 const se=$('#start');if(se)se.onchange=()=>{p.start=+se.value;p.early=null;sv();backTo();parentPanel('level',pid);toast('נקודת ההתחלה עודכנה')}}
function modal(html,on){closeModal();const d=document.createElement('div');d.className='modal';d.innerHTML=`<div class="mbox">${html}</div>`;d.onclick=e=>{if(e.target===d)closeModal();else on(e)};document.body.appendChild(d)}
function closeModal(){document.querySelector('.modal')?.remove()}
/* חלון אישור בעיצוב של האפליקציה (במקום החלון של הדפדפן) */
function ask({q,sub,stay,go,onGo,onStay}){const p=PR();
 modal(`<div class="ask">${BUN('',p?p.color:'white',false)}<h3>${q}</h3>${sub?`<p>${sub}</p>`:''}<div class="askb"><button class="btn big" data-a="stay">${stay}</button><button class="btn sm alt" data-a="go">${go}</button></div></div>`,e=>{const b=e.target.closest('[data-a]');if(!b)return;closeModal();if(b.dataset.a==='go')onGo();else onStay&&onStay()});
 const m=document.querySelector('.modal');m.classList.add('askm');m.querySelector('[data-a=stay]').focus({preventScroll:true})}

/* =====================================================================
   הרצת שיעור: רשימת צעדים. כל צעד הוא כרטיס לימוד או שאלה.
   ===================================================================== */
const wordQ={
 /* שומעים מילה ובוחרים תמונה */
 hear(w,pool){const o=shuf([w,...shuf(pool.filter(x=>x!==w&&W[x].e!==W[w].e)).slice(0,3)]);return{kind:'q',prompt:'מקשיבים ובוחרים את התמונה',hear:w,big:`<button class="hearbig" data-say="${esc(w)}">${SPK}</button>`,cls:'pics',opts:o.map(x=>({h:`<span class="emo">${W[x].e}</span>`,v:x})),a:w,after:[w],ex:`${E(w)} = ${W[w].he} ${W[w].e}`,re:true}},
 /* רואים תמונה ובוחרים את המילה (קריאה) */
 pic(w,pool){const o=shuf([w,...shuf(pool.filter(x=>x!==w)).slice(0,2)]);return{kind:'q',prompt:'איזו מילה מתאימה לתמונה?',big:`<span class="emo xl">${W[w].e}</span>`,cls:'words',opts:o.map(x=>({h:E(x),v:x})),a:w,after:[w],ex:`${W[w].e} = ${E(w)} (${W[w].he}). ${hint(w,o)}`,re:true}},
 /* קוראים מילה ובוחרים תמונה */
 read(w,pool){const o=shuf([w,...shuf(pool.filter(x=>x!==w&&W[x].e!==W[w].e)).slice(0,2)]);return{kind:'q',prompt:'קוראים את המילה ובוחרים תמונה',big:`<span class="word">${E(w)}</span>`,cls:'pics',opts:o.map(x=>({h:`<span class="emo">${W[x].e}</span>`,v:x})),a:w,after:[w],ex:`${E(w)} = ${W[w].he} ${W[w].e}. ${firstLetter(w)}`,re:true}}
};
const firstLetter=w=>`המילה מתחילה באות ${E(w[0])}, כמו שהיא נשמעת בהתחלה.`;
function hint(w,o){const d=o.find(x=>x!==w&&x[0]===w[0]);return d?`שימו לב: גם ${E(d)} מתחילה ב־${E(w[0])}, אבל היא ${W[d].he}.`:firstLetter(w)}
const gramQ=(it,check)=>{const full=it.s?(it.s.includes('___')?it.s.replace('___',it.o[0]):it.s+' '+it.o[0]):it.o[0];
 return{kind:'q',check,prompt:it.t||(it.s.includes('___')?'בוחרים את המילה החסרה':'בוחרים את התשובה'),big:`<span class="emo lg">${it.e}</span>${it.s?`<div class="sent">${E(it.s).replace('___','<u>___</u>')}</div>`:''}`,cls:it.o.some(x=>x.length>8)?'lines':'words',opts:shuf(it.o).map(x=>({h:E(x),v:x})),a:it.o[0],after:[full],ex:it.x,re:!check,gram:true,pre:it.s||''}};
/* ---------- חזרה על כללים ישנים, כדי שלא יישכחו ----------
   p.gr[id] = {n: כמה פעמים חזרנו, m: טעויות, d: מתי חזרנו לאחרונה}.
   קודם כללים שטעו בהם, ואחר כך כללים שלא חזרנו עליהם הכי הרבה זמן */
const dayN=s=>Math.floor(new Date(s).getTime()/864e5);
function pickRules(p,ls,n){const g=p.gr||{},t=dayN(today());
 return shuf(ls.filter(l=>l.gram)).map(l=>{const r=g[l.gram.id]||{};return{l,sc:(r.m||0)*4+(r.d?Math.min(30,t-dayN(r.d)):40)-(r.n||0)*.5}}).sort((a,b)=>b.sc-a.sc).slice(0,n).map(x=>x.l)}
function noteRule(p,id,ok,first){if(!id||!first)return;p.gr=p.gr||{};const r=p.gr[id]=p.gr[id]||{n:0,m:0};r.n++;r.d=today();if(ok)r.m=Math.max(0,(r.m||0)-.5);else r.m=(r.m||0)+1}
/* כרטיס תזכורת: הכלל, השורה הראשונה של ההסבר, ודוגמה אחת עם הקלטה */
const remindCard=l=>{const g=l.gram,[en,he,e]=g.ex[0];
 return{kind:'card',cls:'rule remind',html:`<span class="rtag">🔁 תזכורת: כלל משיעור ${l.id}</span><h3>${g.title} <small>${g.he}</small></h3>${g.explain.slice(0,2).map(x=>`<p>${x}</p>`).join('')}<div class="exs"><button class="exl" data-say="${esc(en)}"><span class="emo">${e}</span><span>${E(en)}<small>${he}</small></span><i>${SPK}</i></button></div>`,play:[en]}};
/* תזכורת ושתיים או שלוש שאלות על הכלל, מאותן מילים ומאותן הקלטות */
const ruleBlock=(l,n=2)=>[remindCard(l),...shuf([...l.gram.p,...l.gram.c]).slice(0,n).map(it=>({...gramQ(it,false),tag:l.gram.title,rid:l.gram.id}))];
const readQ=it=>({kind:'q',prompt:'קוראים ובוחרים את התמונה',big:`<div class="sent rd">${E(it.s)}</div>`,cls:'pics',opts:shuf([it.e,...it.o]).map(x=>({h:`<span class="emo">${x}</span>`,v:x})),a:it.e,after:[it.s],ex:`קראתם: ${E(it.s)}<br>${readHe(it.s)}`});
/* רואים אות ובוחרים תמונה שמתחילה בה */
const startQ=(c,lets)=>{const w=LETTER_WORD[c],kw=c==='X'?'X is in box.':`${c} is for ${w}.`,o=shuf([c,...shuf(lets.filter(x=>x!==c&&c!=='X'&&x!=='X')).slice(0,2)]);
 return{kind:'q',prompt:c==='X'?'באיזו מילה יש את האות הזאת?':'איזו תמונה מתחילה באות הזאת?',big:`<span class="lt1" dir="ltr">${c}${c.toLowerCase()}</span>`,cls:'pics',opts:o.map(x=>({h:`<span class="emo">${W[LETTER_WORD[x]].e}</span>`,v:x})),pw:o.map(x=>LETTER_WORD[x]),a:c,after:[kw],ex:`${E(kw)}<br>${E(w)} = ${W[w].he} ${W[w].e}.${c==='X'?' ה־'+E('x')+' נמצאת בסוף המילה.':' היא מתחילה בצליל של '+E(c)+'.'}`,re:true}};
/* לפני השאלה הראשונה "איזו תמונה מתחילה באות": כרטיס עם כל התמונות שיופיעו בשאלות, כדי שהילד יכיר את המילים לפני שנשאל עליהן */
function picIntro(S){const i=S.findIndex(s=>s.pw);if(i<0)return S;const ws=[...new Set(S.filter(s=>s.pw).flatMap(s=>s.pw))];
 S.splice(i,0,{kind:'card',keep:true,cls:'picw',html:`<h3>מכירים את התמונות</h3><p>עוד מעט נשאל איזו תמונה מתחילה באות. לוחצים על כל תמונה ושומעים את המילה.</p><div class="chips">${ws.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span><span dir="ltr" class="en">${w}</span><small>${W[w].he}</small></button>`).join('')}</div>`,play:ws});return S}
/* שומעים משפט ובוחרים תמונה */
const hearSentQ=(en,e,he,others)=>({kind:'q',prompt:'מקשיבים למשפט ובוחרים תמונה',hear:en,big:`<button class="hearbig" data-say="${esc(en)}">${SPK}</button>`,cls:'pics',opts:shuf([e,...shuf(others.filter(x=>x!==e)).slice(0,2)]).map(x=>({h:`<span class="emo">${x}</span>`,v:x})),a:e,after:[en],ex:`שמעתם: ${E(en)}${he?'<br>פירוש: <b>'+he+'</b>':''}`,re:true});
const READ_HE=SENT_HE;
const readHe=s=>READ_HE[s]?'פירוש: <b>'+READ_HE[s]+'</b>':'';

/* ---------- מה הילד כבר מכיר ---------- */
/* כל המילים שנלמדו עד שיעור id (כולל): מילים חדשות, חזרה, מילות התנועה ומילות האותיות */
function taughtUpTo(id){const s=new Set();C.LESSONS.filter(l=>l.id<=id).forEach(l=>{[...l.words.new,...l.words.rev,...(l.vwords||[])].forEach(w=>s.add(w));if(l.letters)[...l.letters].forEach(c=>s.add(LETTER_WORD[c]))});return s}
const FUNC=new Set("this is a an i am you are he she it we they not isn't yes no the one two three ten six dana tom".split(' '));
const baseW=t=>{t=t.toLowerCase();return W[t]?t:(t.endsWith('s')&&W[t.slice(0,-1)])?t.slice(0,-1):null};
/* משפט שכל המילים בו מוכרות, יש לו הקלטה ויש לו פירוש */
const sentOK=(en,known)=>AU.has(en)&&SENT_HE[en]&&(en.match(/[A-Za-z][A-Za-z'-]*/g)||[]).every(t=>FUNC.has(t.toLowerCase())||known.has(baseW(t)));
/* כל המשפטים המוקלטים של שיעור, עם תמונה */
function lessonSents(l){const o=[],seen=new Set(),add=(en,e)=>{if(!seen.has(en)){seen.add(en);o.push({en,he:SENT_HE[en],e})}};
 if(l.gram){l.gram.ex.forEach(([en,,e])=>add(en,e));
 [...l.gram.p,...l.gram.c].forEach(it=>add(it.s?(it.s.includes('___')?it.s.replace('___',it.o[0]):it.s+' '+it.o[0]):it.o[0],it.e))}
 (l.read||[]).forEach(r=>add(r.s,r.e));return o}

/* ---------- התרמילון: המילים והמשפטים שעל המסך, עם פירוש וכפתור השמעה ----------
   בדקדוק מציגים כל מילה שיש לה פירוש, גם אם עוד לא נלמדה, כדי שלא תעצור את הילד */
const ALLW=new Set(Object.keys(W));
function bagItems(s,known,withEx){
 const keys=[...(s.after||[]),...(s.play||[]),...(s.btns||[]).map(b=>b[0]),...(s.bag||[])].filter(k=>k&&!k.startsWith('letter:'));
 const txt=[s.html||'',s.big||'',...(s.opts||[]).map(o=>o.h),withEx?s.ex||'':'',keys.join(' ')].join(' ').replace(/<[^>]+>/g,' ').replace(/&#39;|&apos;/g,"'");
 const sents=[],words=[],seen=new Set();
 /* בכרטיס לימוד המשפטים כבר מופיעים עם פירוש וכפתור, אז בתרמילון רק המילים */
 if(s.kind!=='card')keys.forEach(k=>{if(/\s/.test(k)&&SENT_HE[k]&&!seen.has(k)){seen.add(k);sents.push({k,en:k,he:SENT_HE[k]})}});
 /* קודם המילה של התשובה, אחר כך שאר המילים שעל המסך */
 ((keys.filter(k=>!/\s/.test(k)).join(' ')+' '+txt).match(/[A-Za-z][A-Za-z'-]*/g)||[]).forEach(t=>{const w=baseW(t);if(w&&known.has(w)&&!seen.has(w)){seen.add(w);words.push({k:w,en:w,he:W[w].he,e:W[w].e})}});
 return[...sents.slice(0,2),...words.slice(0,sents.length?3:4)]}
function bagHTML(items){if(!items.length)return'';
 return `<div class="bag" aria-label="התרמילון"><span class="bagt">🎒<small>תרמילון</small></span><div class="bagi">${items.map(x=>{const a=AU.has(x.k);return `<button class="bw${x.e?'':' s'}" ${a?`data-say="${esc(x.k)}"`:''}>${a?`<i>${SPK}</i>`:''}${x.e?`<span class="emo">${x.e}</span>`:''}<b dir="ltr">${esc(x.en)}</b><small>${x.he}</small></button>`}).join('')}</div></div>`}

/* ---------- דף סיכום קצר: מה למדנו, הכלל ודוגמאות רק ממילים שנלמדו ---------- */
const exRow=x=>`<button class="exl" data-say="${esc(x.en)}"><span class="emo">${x.e}</span><span>${E(x.en)}<small>${x.he}</small></span><i>${SPK}</i></button>`;
function sumExamples(l,known,n){return lessonSents(l).filter(x=>sentOK(x.en,known)).slice(0,n)}
function lessonSumCard(l){const known=taughtUpTo(l.id),g=l.gram;
 const lets=l.letters?`<div class="srow"><b class="sh">אותיות</b><div class="chips sm">${[...l.letters].map(c=>`<button class="chipw" data-say="letter:${c}"><span dir="ltr">${c}${c.toLowerCase()}</span></button>`).join('')}</div></div>`:'';
 const vow=l.pat?`<div class="srow"><b class="sh">הצליל ${E(l.pat)}</b><div class="chips sm">${l.vwords.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span><span dir="ltr" class="en">${hlw(l,w)}</span><small>${W[w].he}</small></button>`).join('')}</div></div>`:l.vowel?`<div class="srow"><b class="sh">התנועה ${E(l.vowel)}</b><div class="chips sm">${l.vwords.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span><span dir="ltr" class="en">${w.replace(l.vowel,'<b class="hl">'+l.vowel+'</b>')}</span><small>${W[w].he}</small></button>`).join('')}</div></div>`:'';
 const words=`<div class="srow"><b class="sh">מילים חדשות</b><div class="chips sm">${l.words.new.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span>${E(w)}<small>${W[w].he}</small></button>`).join('')}</div></div>`;
 const rule=!g?`<div class="srow"><b class="sh">כתבנו</b><div class="wsum">${[...l.letters].flatMap(c=>[c,c.toLowerCase()]).map(c=>WR.guideSVG(c)).join('')}</div></div>`:`<div class="srow"><b class="sh">הכלל: ${g.title}</b><p class="short">${g.short}</p><div class="exs">${sumExamples(l,known,3).map(exRow).join('')}</div></div>`;
 return{kind:'card',cls:'sum',html:`<div class="sumt"><h3><span class="emo">📒</span> דף סיכום</h3><small>מה למדנו היום. נוגעים בכל מילה כדי לשמוע אותה.</small></div>${lets}${vow}${words}${rule}`,play:[],nobag:true}}
function weekSumCard(u){const ls=u.lessons,known=taughtUpTo(ls[ls.length-1].id),words=[...new Set(ls.flatMap(l=>l.words.new))];
 return{kind:'card',cls:'sum',html:`<div class="sumt"><h3><span class="emo">📒</span> סיכום שבוע ${u.n}</h3><small>כל מה שלמדנו השבוע. נוגעים בכל מילה כדי לשמוע אותה.</small></div>
 <div class="srow"><b class="sh">${words.length} המילים של השבוע</b><div class="chips sm">${words.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span>${E(w)}<small>${W[w].he}</small></button>`).join('')}</div></div>
 ${!ls.some(l=>l.gram)?`<div class="srow"><b class="sh">${ls.map(l=>l.letters).join('').length} האותיות של השבוע</b><div class="chips sm">${[...ls.map(l=>l.letters).join('')].map(c=>`<button class="chipw" data-say="letter:${c}"><span dir="ltr">${c}${c.toLowerCase()}</span></button>`).join('')}</div></div>`:''}<div class="srow" ${ls.some(l=>l.gram)?'':'hidden'}><b class="sh">${ls.filter(l=>l.gram).length} הכללים של השבוע</b>${ls.filter(l=>l.gram).map(l=>{const x=sumExamples(l,known,1)[0];return `<div class="wrule"><b>${l.gram.title}</b> <small>${l.gram.he}</small><p class="short">${l.gram.short}</p>${x?exRow(x):''}</div>`}).join('')}</div>`,play:[],last:true}}

function lessonSteps(l,p){const S=[],sec=n=>{S.push({kind:'sec',n});const t=GUIDE.sec[n];if(t)S.push(gCard(n,t))};
 const nw=l.words.new,rv=l.words.rev,all=[...nw,...rv];
 const pool=[...new Set([...all,...learnedWords(p),...Object.keys(W).slice(0,10)])];
 const rv0=l.letters&&ldAll(p,l);
 if(l.letters){sec(rv0?'חוזרים על האותיות':'אותיות');
  /* בשיעור הראשון: קודם מסבירים בעברית מה הולך לקרות. אחרי ימי האותיות אין צורך */
  if(l.id===1&&!rv0)S.push({kind:'card',g:1,cls:'intro',html:`<h3>מה עושים היום?</h3>${C.LETTER_INTRO.slice(0,3).map(t=>`<p>${t}</p>`).join('')}<div class="iex"><span class="emo lg">${W.apple.e}</span><div><b dir="ltr">A is for apple.</b><small>האות ${E('A')} פותחת את המילה ${E('apple')}, תפוח.</small></div></div><p>${C.LETTER_INTRO[3]}</p>`,play:C.LETTER_INTRO.map(t=>'he:'+t)});
  if(!rv0)for(const c of l.letters)S.push(letterCard(c));
  S.push({kind:'match',prompt:'מחברים כל אות גדולה לאות הקטנה שלה',pairs:shuf([...l.letters]).slice(0,5).map(c=>[c,c.toLowerCase()])});
  const lets=[...l.letters];
  shuf(lets).slice(0,5).forEach(c=>S.push(hearLetterQ(c,lets)));
  shuf(lets).slice(0,3).forEach(c=>S.push(smallQ(c,lets)))}
 if(l.letters){const q=[];shuf([...l.letters]).slice(0,3).forEach(c=>q.push(startQ(c,[...l.letters])));S.push(...picIntro(q))}
 /* כתיבה: לכל אות, גדולה וקטנה, הדגמה ומילוי נקודות. בסוף שלוש אותיות לבד */
 if(l.letters&&!rv0){sec('כותבים');for(const c of l.letters){S.push({kind:'write',mode:'trace',c});S.push({kind:'write',mode:'trace',c:c.toLowerCase()})}
  }if(l.letters){sec('כותבים לבד');shuf([...l.letters]).slice(0,3).forEach((c,i)=>S.push({kind:'write',mode:'free',c:i%2?c.toLowerCase():c}))}
 if(l.vowel){const v=l.vowel;sec('התנועה '+E(v));
  S.push({kind:'card',g:1,html:`<div class="vbig" dir="ltr">${v}</div>${l.vintro.map(x=>`<p>${x}</p>`).join('')}<div class="chips">${l.vwords.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span><span dir="ltr" class="en">${w.replace(v,'<b class="hl">'+v+'</b>')}</span></button>`).join('')}</div>`,play:l.vwords});
  l.vpairs.forEach(([w,...d])=>{S.push({kind:'q',prompt:'מקשיבים: איזו מילה שמעתם?',hear:w,big:`<button class="hearbig" data-say="${w}">${SPK}</button>`,cls:'words',opts:shuf([w,...d]).map(x=>({h:E(x),v:x})),a:w,after:[w],ex:`שמעתם ${E(w)} ${W[w].e}: באמצע יש את הצליל של ${E(v)}. ${E(d[0])} ו־${E(d[1])} נשמעות אחרת, עם ${E(d[0].replace(/[^aeiou]/g,''))} ו־${E(d[1].replace(/[^aeiou]/g,''))}.`,re:true})});
  shuf(l.vwords).slice(0,3).forEach(w=>S.push({...wordQ.hear(w,[...new Set([...l.vwords,...pool])]),prompt:'מקשיבים: איזו מילה עם '+E(v)+' שמעתם?',ex:E(w)+' = '+W[w].he+' '+W[w].e+'. באמצע יש '+E(v)+': <span dir="ltr" class="en">'+w.replace(v,'<b>'+v+'</b>')+'</span>'}));
  const prevV=C.LESSONS.filter(x=>x.vowel&&x.id<l.id);
  if(prevV.length){const items=shuf([...l.vwords.slice(0,4).map(w=>[w,v]),...prevV.flatMap(x=>x.vwords.slice(0,3).map(w=>[w,x.vowel]))]);
   const pick2=[items.find(x=>x[1]===v),items.find(x=>x[1]!==v)];
   pick2.forEach(([w,vv])=>{const opts=shuf([...new Set([vv,v,...prevV.map(x=>x.vowel)])]).slice(0,3);if(!opts.includes(vv))opts[0]=vv;
    S.push({kind:'q',prompt:'מקשיבים: איזו תנועה יש במילה?',hear:w,big:`<button class="hearbig" data-say="${w}">${SPK}</button>`,cls:'letters',opts:shuf(opts).map(x=>({h:`<span dir="ltr">${x}</span>`,v:x})),a:vv,after:[w],ex:`${E(w)} ${W[w].e}: התנועה היא ${E(vv)}: <span dir="ltr" class="en">${w.replace(vv,'<b>'+vv+'</b>')}</span>`,re:true})})}}
 /* שלב 3: כלל קריאה. כרטיס הסבר, מילים שנראות דומות ונשמעות אחרת, ואיך כותבים את הצליל ששמעתם */
 if(l.pat){const v=l.pat;sec('הצליל '+E(v));
  S.push({kind:'card',g:1,html:`<div class="vbig" dir="ltr">${v}</div>${l.vintro.map(x=>`<p>${x}</p>`).join('')}<div class="chips">${l.vwords.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span><span dir="ltr" class="en">${hlw(l,w)}</span></button>`).join('')}</div>`,play:l.vwords});
  l.vpairs.forEach(([w,...d])=>S.push({kind:'q',prompt:'מקשיבים: איזו מילה שמעתם?',hear:w,big:`<button class="hearbig" data-say="${w}">${SPK}</button>`,cls:'words',opts:shuf([w,...d]).map(x=>({h:E(x),v:x})),a:w,after:[w],ex:`שמעתם ${E(w)} ${W[w].e}: <span dir="ltr" class="en">${hlw(l,w,'')}</span>. ${l.pex}`,re:true}));
  shuf(l.vwords).slice(0,3).forEach(w=>S.push({...wordQ.hear(w,[...new Set([...l.vwords,...pool])]),prompt:'מקשיבים: איזו מילה עם '+E(v)+' שמעתם?',ex:E(w)+' = '+W[w].he+' '+W[w].e+': <span dir="ltr" class="en">'+hlw(l,w,'')+'</span>'}));
  /* איזה צליל יש במילה: מול שיעורי שלב 3 הקודמים. בשיעור הראשון מול a קצרה */
  const prevP=C.LESSONS.filter(x=>x.pat&&x.id<l.id),short=[['cat','a'],['map','a'],['hat','a']];
  const others=prevP.length?prevP.flatMap(x=>x.vwords.slice(0,3).map(w=>[w,x.pat])):short,labs=prevP.length?prevP.map(x=>x.pat):['a'];
  const pick2=[shuf(l.vwords.slice(0,4))[0],shuf(others)[0]].map(x=>Array.isArray(x)?x:[x,v]);
  /* צירופים שנשמעים אותו דבר לא מופיעים יחד באותה שאלה, כי אי אפשר להבדיל ביניהם בשמיעה */
  const grp=x=>SAME.find(g=>g.includes(x))||[x],ok=vv=>x=>x===vv||!grp(vv).includes(x);
  pick2.forEach(([w,vv])=>{const opts=[...new Set([vv,...[v,...shuf(labs)].filter(ok(vv))])].slice(0,3);
   const lx=C.LESSONS.find(x=>x.pat===vv);
   S.push({kind:'q',prompt:'מקשיבים: איזו תנועה יש במילה?',hear:w,big:`<button class="hearbig" data-say="${w}">${SPK}</button>`,cls:'letters',opts:shuf(opts).map(x=>({h:`<span dir="ltr">${x}</span>`,v:x})),a:vv,after:[w],ex:`${E(w)} ${W[w].e}: <span dir="ltr" class="en">${lx?hlw(lx,w,''):w.replace('a','<b>a</b>')}</span>. ${lx?lx.pex:'זו '+E('a')+' קצרה, בלי '+E('e')+' בסוף.'}`,re:true})})}
 sec('מילים');
 nw.forEach(w=>S.push({kind:'card',cls:'wordcard',html:`<div class="new">מילה חדשה</div><span class="emo xxl">${W[w].e}</span><div class="word">${E(w)}</div><div class="he">${W[w].he}</div>`,play:[w,w],btns:[[w,'עוד פעם']]}));
 if(rv.length)S.push({kind:'card',html:`<h3>חוזרים על מילים שלמדנו</h3><div class="chips">${rv.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span>${E(w)}</button>`).join('')}</div>`,play:rv});
 /* עד 5 מילים: שלוש שאלות לכל מילה. מעל 5: שתיים, ושאלת קריאה רק לחצי מהן, כדי שהשיעור לא יתארך מדי */
 const rd=nw.length>5?shuf(nw).slice(0,Math.ceil(nw.length/2)):nw;
 const wq=[...nw.map(w=>wordQ.hear(w,pool)),...nw.map(w=>wordQ.pic(w,pool)),...rd.map(w=>wordQ.read(w,pool)),...rv.map(w=>wordQ.read(w,pool)),...rv.map(w=>wordQ.hear(w,pool))];
 S.push(...spread(wq));
 S.push(...spellSteps(l,sec));
 const prevR=C.LESSONS.filter(x=>x.id<l.id&&x.gram),rem=l.stage>=2?pickRules(p,prevR,2):[];
 if(rem[0]){sec('תזכורת: כלל שכבר למדנו');S.push(...ruleBlock(rem[0]))}
 const g=l.gram;if(g){sec('דקדוק');
 S.push({kind:'card',cls:'rule',html:`<h3>${g.title} <small>${g.he}</small></h3>${g.explain.map(x=>`<p>${x}</p>`).join('')}<div class="exs">${g.ex.map(([en,he,e])=>`<button class="exl" data-say="${esc(en)}"><span class="emo">${e}</span><span>${E(en)}<small>${he}</small></span><i>${SPK}</i></button>`).join('')}</div>`,play:g.ex.map(x=>x[0])});
 const exE=[...new Set([...g.ex.map(x=>x[2]),...(l.read||[]).map(r=>r.e),...all.map(w=>W[w].e)])];
 S.push(...g.ex.map(([en,he,e])=>hearSentQ(en,e,he,exE)));
 S.push(...g.p.map(it=>gramQ(it,false)));
 S.push({kind:'card',cls:'checkcard',html:`<span class="emo xl">📝</span><h3>בדיקה קטנה</h3><p>שלוש שאלות על הכלל ${g.title}. בהצלחה!</p>`,play:[]});
 S.push(...g.c.map(it=>gramQ(it,true)))}
 if(l.read){sec('קוראים');
 S.push(...l.read.map(readQ));
 const rdE=[...new Set([...l.read.flatMap(r=>[r.e,...r.o]),...(g?g.ex.map(x=>x[2]):[]),...all.map(w=>W[w].e)])];
 S.push(...shuf(l.read).map(r=>hearSentQ(r.s,r.e,READ_HE[r.s],rdE)))}
 const prev=C.LESSONS.filter(x=>x.id<l.id);
 if(prev.length){sec('חוזרים על מה שלמדנו');const kn=new Set(p.known||[]),pw=shuf([...new Set(prev.flatMap(x=>x.words.new))].filter(w=>!all.includes(w))).sort((a,b)=>kn.has(a)-kn.has(b)).slice(0,4),pp=[...new Set([...pw,...pool])];
  S.push(...pw.map((w,i)=>[wordQ.hear,wordQ.read,wordQ.pic,wordQ.hear][i](w,pp)));
  const endR=rem.length?[...rem.slice(1),...pickRules(p,prevR.filter(x=>!rem.includes(x)),1)].slice(0,2):pickRules(p,prevR,2);
  endR.forEach(x=>S.push({...gramQ(shuf([...x.gram.p,...x.gram.c])[0],false),tag:x.gram.title,rid:x.gram.id}))}
 sec('דף סיכום');S.push({...lessonSumCard(l),keep:1});
 return S}
/* כותבים מילים: בשלב 1 מעתיקים (רק מילים שכל האותיות שלהן כבר נלמדו), בשלבים 2–3 שומעים וכותבים ביד,
   ומשלב 4 מקלידים מילים ומשפט קצר במקלדת של האפליקציה. בשלב 4 המקלדת קטנה, ומשלב 5 יש בה את כל האותיות */
const spW=w=>({kind:'spell',w,e:W[w]?W[w].e:'',he:W[w]?W[w].he:''});
function spellSteps(l,sec){const S=[],st=l.stage||1,has=w=>spellOK(w)&&W[w]&&AU.has(w);
 if(st===1){const lets=C.LESSONS.filter(x=>x.letters&&x.id<=l.id).map(x=>x.letters).join('').toLowerCase(),ok=w=>has(w)&&[...w].every(c=>lets.includes(c));
  const prev=C.LESSONS.filter(x=>x.id<l.id).flatMap(x=>x.words.new),pick=[...shuf(l.words.new.filter(ok)),...shuf(prev.filter(ok))].slice(0,2);
  if(pick.length){sec('מעתיקים מילים');pick.forEach(w=>S.push({...spW(w),mode:'copy'}))}return S}
 /* בשלבים 2–3 רק מילים של הצליל של השיעור, כי אותן אפשר לכתוב לפי מה ששומעים */
 const cand=[...new Set([...shuf(l.vwords||[]),...(st>=4?shuf(l.words.new):[])])].filter(has);if(!cand.length)return S;
 if(st<=3){sec('כותבים מילים');cand.slice(0,3).forEach((w,i)=>S.push({...spW(w),mode:'hear',given:st===2&&i===0,tip:l.pat?`במילה יש את הצליל של השיעור. הוא נכתב ${E(l.pat.replace('_','…'))}.`:''}));return S}
 const kb=st===4?'abc':'all';sec('מקלידים');cand.slice(0,2).forEach(w=>S.push({...spW(w),mode:'keys',kb}));
 const rs=(l.read||[]).filter(r=>/^[A-Za-z ,.?!']+$/.test(r.s)&&r.s.split(' ').length<=5&&AU.has(r.s));
 if(rs.length){const r=shuf(rs)[0];S.push({kind:'spell',w:r.s,e:r.e,he:READ_HE[r.s]||'',mode:'keys',kb})}
 return S}
/* לא שתי שאלות על אותה מילה ברצף */
function spread(qs){const o=[],rest=shuf(qs);while(rest.length){const i=rest.findIndex(q=>!o.length||q.a!==o[o.length-1].a);o.push(...rest.splice(i<0?0:i,1))}return o}

function summarySteps(u,p){const S=[],ls=u.lessons;const words=[...new Set(ls.flatMap(l=>l.words.new))];const pool=[...new Set([...words,...learnedWords(p)])];
 S.push({kind:'card',html:`<span class="emo lg">🏆</span><h3>סיכום שבוע ${u.n}</h3><p>חוזרים על כל המילים של השבוע ובודקים את הכללים. ${words.length} מילים ו־${ls.length} כללים!</p><div class="chips sm">${words.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span>${E(w)}</button>`).join('')}</div>`,play:[]});
 S.push({kind:'sec',n:'מילות השבוע'});
 S.push(...spread([...shuf(words),...shuf(words)].slice(0,22).map((w,i)=>i%3===0?wordQ.hear(w,pool):i%3===1?wordQ.read(w,pool):wordQ.pic(w,pool)).map(q=>({...q,re:false}))));
 if(ls[0].letters){const lets=ls.map(l=>l.letters).join('');S.push({kind:'match',prompt:'מחברים אות גדולה לאות קטנה',pairs:shuf([...lets]).slice(0,5).map(c=>[c,c.toLowerCase()])})}
 if(ls[0].letters){S.push({kind:'sec',n:'כותבים לבד'});shuf([...ls.map(l=>l.letters).join('')]).slice(0,4).forEach((c,i)=>S.push({kind:'write',mode:'free',c:i%2?c.toLowerCase():c}))}
 if(ls.some(l=>l.gram))S.push({kind:'sec',n:'כללי השבוע'});
 ls.filter(l=>l.gram).forEach(l=>{const it=shuf([...l.gram.p,...l.gram.c]).slice(0,3);S.push(...it.map(x=>({...gramQ(x,true),tag:l.gram.title})))});
 const older=C.LESSONS.filter(x=>x.gram&&x.id<ls[0].id);
 if(older.length){S.push({kind:'sec',n:'כללים מהשבועות הקודמים'});pickRules(p,older,2).forEach(l=>S.push(...ruleBlock(l,2)))}
 S.push({kind:'sec',n:'דף סיכום'});S.push(weekSumCard(u));
 return S}

function practiceSteps(p){const ws=learnedWords(p),lets=learnedLetters(p),S=[];if(!ws.length)return letterRevSteps([...lets],'practice');
 /* קודם המילים הקשות (עד 4), ואחר כך מילים אחרות שלמדנו */
 /* מילים שסימנו "אני יודע": לכל היותר 2 מתוך 10, אלא אם אין מספיק אחרות */
 const kn=new Set(p.known||[]),hw=hardWords(p).slice(0,4),rest=ws.filter(w=>!hw.includes(w)),fresh=shuf(rest.filter(w=>!kn.has(w))),old=shuf(rest.filter(w=>kn.has(w)));
 const pick=[...hw,...fresh.slice(0,8-hw.length),...old.slice(0,2),...fresh.slice(8-hw.length),...old.slice(2)].slice(0,10);
 S.push(...spread(pick.map((w,i)=>[wordQ.hear,wordQ.pic,wordQ.read][i%3](w,ws.length>3?[...new Set([...ws,...hw])]:Object.keys(W)))));
 /* מילה אחת לכתוב: ביד עד שלב 3, ובמקלדת משלב 4 */
 const ml=C.LESSONS.filter(l=>p.done['L'+l.id]).pop();if(ml&&ml.stage>=2){const sw=shuf(ws.filter(w=>spellOK(w)&&AU.has(w)));if(sw[0])S.push({...spW(sw[0]),mode:ml.stage>=4?'keys':'hear',kb:ml.stage>=5?'all':'abc'})}
 if(lets.length){const ls=shuf([...lets]);S.push({kind:'write',mode:'trace',c:ls[0].toLowerCase()},{kind:'write',mode:'free',c:ls[1%ls.length]},{kind:'write',mode:'free',c:ls[2%ls.length].toLowerCase()})}
 if(lets.length>=4)S.push({kind:'match',prompt:'מחברים אות גדולה לאות קטנה',pairs:shuf([...lets]).slice(0,5).map(c=>[c,c.toLowerCase()])});
 const dr=C.LESSONS.filter(l=>l.gram&&p.done['L'+l.id]);
 if(dr.length){S.push({kind:'sec',n:'חוזרים על הכללים'});pickRules(p,dr,2).forEach(l=>S.push(...ruleBlock(l,3)))}
 return S}
/* תרגול של כלל אחד: נוגעים בכלל ברשימה "מה כבר למדנו" */
function runRule(id){const l=C.LESSONS.find(x=>x.gram&&x.gram.id===id);if(!l)return;const g=l.gram,p=PR();
 const S=[{...remindCard(l),html:remindCard(l).html.replace(/<span class="rtag">[^<]*<\/span>/,'<span class="rtag">🔁 מתרגלים כלל</span>').replace(/<p>.*?<\/p><p>.*?<\/p>/,g.explain.map(x=>`<p>${x}</p>`).join(''))},...shuf([...g.p,...g.c]).map(it=>({...gramQ(it,false),tag:g.title,rid:g.id}))];
 play(S,{known:taughtUpTo(Math.max(l.id,maxDone(p))),title:'מתרגלים: '+g.title,practice:true,prac:true,onEnd:r=>finishPractice(r)})}

/* ---------- השלב המקדים (C.PRE): לפני שיעור 1. נשמר ב־p.pre, לא ב־p.done, כדי לא להשפיע על פתיחת השיעורים ---------- */
const PRE=C.PRE,PW=C.PW;
/* ---------- ימי אותיות: שתי אותיות ביום, לפני השיעורים של שלב 1 ---------- */
const LDAYS=C.LDAYS,GUIDE=C.GUIDE;
const ldOn=p=>!p.ldOff;
const ldDone=(p,D)=>!!(p.ld&&p.ld[D.id])||!!p.done['L'+D.before];
const ldNext=p=>{if(!ldOn(p))return -1;const u=UNITS[nextIdx(p)];if(!u||u.kind!=='lesson'||!u.lesson.letters)return -1;return LDAYS.findIndex(D=>D.before===u.lesson.id&&!ldDone(p,D))};
/* כל ימי האותיות של השיעור הושלמו באמת: אז בשיעור עצמו רק חוזרים על האותיות */
const ldAll=(p,l)=>ldOn(p)&&LDAYS.some(D=>D.before===l.id)&&LDAYS.filter(D=>D.before===l.id).every(D=>p.done[D.id]);
function ldStat(p,j){const D=LDAYS[j];if(ldDone(p,D))return{s:'done',stars:p.ld&&p.ld[D.id]?p.ld[D.id].stars:3};if(p.unlockAll||DEV)return{s:'open'};
 const li=UNITS.findIndex(u=>u.id==='L'+D.before),ni=nextIdx(p);if(ni>=0&&li>ni)return{s:'locked',why:'קודם מסיימים את השיעורים שלפני.'};
 const k=LDAYS.findIndex(x=>x.before===D.before&&!ldDone(p,x));if(k>=0&&k<j)return{s:'locked',why:'קודם לומדים את האותיות של היום הקודם.'};
 const w=dayFull(p);return w?{s:'wait',why:w}:{s:'open'}}
const letterCard=c=>{const w=LETTER_WORD[c],kw=c==='X'?'X is in box.':`${c} is for ${w}.`,mh=c==='X'?`האות ${E(c)} נמצאת בסוף המילה ${E(w)}, ${W[w].he}.`:`האות ${E(c)} פותחת את המילה ${E(w)}, ${W[w].he}.`;
 return{kind:'card',cls:'letter',html:`<div class="lt"><span dir="ltr">${c}</span><span dir="ltr" class="lc">${c.toLowerCase()}</span></div><div class="kw"><span class="emo lg">${W[w].e}</span>${E(kw)}</div><p class="mean">${mh}</p><p class="note">אות גדולה ${E(c)} ואות קטנה ${E(c.toLowerCase())}. ${C.VOWELS.includes(c)?'זו <b>תנועה</b> ('+E('vowel')+').':''}</p>`,play:['letter:'+c,kw,'he:'+C.LETTER_HE(c)],btns:[['letter:'+c,'שם האות'],[kw,W[w].e+' '+w]]}};
const hearLetterQ=(c,lets)=>{const o=shuf([c,...shuf(lets.filter(x=>x!==c)).slice(0,2)]);return{kind:'q',prompt:'מקשיבים: איזו אות שמעתם?',hear:'letter:'+c,big:`<button class="hearbig" data-say="letter:${c}">${SPK}</button>`,cls:'letters',opts:o.map(x=>({h:`<span dir="ltr">${Math.random()<.5?x:x.toLowerCase()}</span>`,v:x})),a:c,after:['letter:'+c],ex:`שמעתם את האות ${E(c)} (${E(c.toLowerCase())}). ${E(LETTER_WORD[c])} מתחילה בה.`,re:true}};
const CONF={B:'D',D:'B',P:'Q',Q:'P',M:'W',W:'M',N:'U',U:'N',I:'L',L:'I'};
const smallQ=(c,lets)=>{const near=CONF[c]&&!lets.includes(CONF[c])?CONF[c]:null,o=shuf([c,...(near?[near]:[]),...shuf(lets.filter(x=>x!==c)).slice(0,near?1:2)]);
 return{kind:'q',prompt:'מה האות הקטנה של האות הגדולה?',big:`<span class="lt1" dir="ltr">${c}</span>`,cls:'letters',opts:o.map(x=>({h:`<span dir="ltr">${x.toLowerCase()}</span>`,v:x})),a:c,after:['letter:'+c],ex:`${E(c)} גדולה = ${E(c.toLowerCase())} קטנה.${near?` שימו לב: ${E(near.toLowerCase())} דומה, אבל היא האות ${E(near)}.`:''}`,re:true}};
const gCard=(h,t,ic='')=>({kind:'card',g:1,cls:'intro sech',html:`${ic?`<div class="emo xl pic">${ic}</div>`:''}<h3>${h}</h3>${[].concat(t).map(x=>`<p>${x}</p>`).join('')}`,play:[].concat(t).map(x=>'he:'+x)});
/* יום אותיות: לכל אות כרטיס והרבה כתיבה (נקודות, לבד, ומה ששומעים), תרגול, וחזרה על אותיות קודמות */
function ldSteps(D){const S=[],sec=n=>S.push({kind:'sec',n}),lets=[...D.letters],prev=LDAYS.filter(x=>x.n<D.n).flatMap(x=>[...x.letters]);
 const near=shuf(prev).slice(0,3),pool=[...lets,...near],dp=pool.length>=3?pool:[...pool,'M','O','S'],cs=x=>Math.random()<.5?x:x.toLowerCase();
 sec('אותיות חדשות');S.push(gCard(`יום אותיות ${D.n}: ${E(lets[0])} ו־${E(lets[1])}`,GUIDE.ldIntro,'✍️'));
 for(const c of lets){sec('האות '+E(c));S.push(letterCard(c),{kind:'write',mode:'trace',c},{kind:'write',mode:'trace',c:c.toLowerCase()})}
 sec('מתרגלים');S.push({kind:'match',prompt:'מחברים כל אות גדולה לאות הקטנה שלה',pairs:shuf(pool).slice(0,5).map(c=>[c,c.toLowerCase()])});
 S.push(...picIntro(spread([...lets.map(c=>hearLetterQ(c,dp)),...lets.map(c=>smallQ(c,dp)),...lets.map(c=>startQ(c,dp))])));
 sec('כותבים לבד');S.push(gCard('כותבים לבד',GUIDE.ldFree));
 shuf(lets.flatMap(c=>[c,c.toLowerCase()])).forEach(c=>S.push({kind:'write',mode:'free',c}));
 shuf(lets).forEach(c=>S.push({kind:'write',mode:'hear',c:cs(c)}));
 if(prev.length){sec('חוזרים על אותיות קודמות');S.push(gCard('חוזרים על אותיות קודמות',GUIDE.ldRev));
  const r=shuf(prev).slice(0,2),rp=[...new Set([...r,...shuf(prev),...lets])].slice(0,6);r.forEach(c=>S.push(hearLetterQ(c,rp)));
  S.push({kind:'write',mode:'free',c:cs(r[0])},{kind:'write',mode:'hear',c:cs(r[1]||r[0])})}
 return S}
/* ---------- חזרה: כל מה שנלמד עד עכשיו. לאותיות ולמילים ---------- */
function letterRevSteps(lets,kind){const S=[],L=lets.length<4?[...shuf(lets),...shuf(lets)]:shuf(lets),dp=lets.length>=3?[...lets]:[...new Set([...lets,'M','O','S'])],big=kind==='sum';
 if(kind!=='practice')S.push(gCard(big?'סיכום האותיות':'חזרה על האותיות',big?GUIDE.lsum:GUIDE.lrev,big?'🏆':'🔁'));
 S.push({kind:'sec',n:'מקשיבים'},...L.slice(0,big?8:6).map(c=>hearLetterQ(c,dp)));
 S.push({kind:'sec',n:'גדולה וקטנה'});if(lets.length>=3)S.push({kind:'match',prompt:'מחברים כל אות גדולה לאות הקטנה שלה',pairs:shuf(lets).slice(0,5).map(c=>[c,c.toLowerCase()])});
 S.push(...picIntro(spread([...shuf(L).slice(0,4).map(c=>smallQ(c,dp)),...shuf(L).slice(0,big?5:3).map(c=>startQ(c,dp))])));
 S.push({kind:'sec',n:'כותבים לבד'});shuf(L).slice(0,kind==='practice'?3:4).forEach((c,i)=>S.push({kind:'write',mode:i%2?'hear':'free',c:i%2?c.toLowerCase():c}));
 return S}
function reviewSteps(u,p){if(!u.stage)return letterRevSteps([...LDAYS.slice(0,u.upto).map(D=>D.letters).join('')],'rev');
 const ls=C.LESSONS.filter(l=>l.id<=u.upto),words=[...new Set(ls.flatMap(l=>l.words.new))].filter(w=>W[w]);
 const hw=hardWords(p).filter(w=>words.includes(w)).slice(0,5),recent=ls.filter(l=>l.stage===u.stage).flatMap(l=>l.words.new).filter(w=>W[w]);
 const pick=[...new Set([...hw,...shuf(recent),...shuf(words)])].slice(0,16),S=[gCard(uName(u),GUIDE.rev,'🔁')];
 S.push({kind:'sec',n:'המילים'},...spread(pick.map((w,i)=>[wordQ.hear,wordQ.pic,wordQ.read][i%3](w,words.length>3?words:Object.keys(W)))));
 const lets=ls.filter(l=>l.letters).map(l=>l.letters).join('');
 if(u.stage===1&&lets.length>=3)S.push({kind:'match',prompt:'מחברים אות גדולה לאות קטנה',pairs:shuf([...lets]).slice(0,5).map(c=>[c,c.toLowerCase()])});
 const dr=ls.filter(l=>l.gram);if(dr.length){S.push({kind:'sec',n:'חוזרים על הכללים'});pickRules(p,dr,Math.min(3,dr.length)).forEach(l=>S.push(...ruleBlock(l,2)))}
 return S}
function runLd(j){const p=PR(),D=LDAYS[j];chooseMode(g=>{let all=ldSteps(D);
 if(p.parent&&p.quick!==false)all=all.filter(s=>s.kind==='card'||s.kind==='sec');else if(!g)all=all.filter(keepUG);
 play(all,{title:`יום אותיות ${D.n}: ${E(D.letters[0])} ו־${E(D.letters[1])}`,guided:g,onEnd:r=>finishLd(j,r)})})}
function finishLd(j,r){const p=PR(),D=LDAYS[j],st=stars3(r),was=p.ld&&p.ld[D.id];p.ld=p.ld||{};
 if(!was||was.stars<st)p.ld[D.id]={date:was?was.date:today(),stars:Math.max(st,was?.stars||0)};
 return finishUnit(UNITS.findIndex(u=>u.id===D.id),r,`למדתם את ${E(D.letters[0])} ואת ${E(D.letters[1])}, וכתבתם אותן הרבה פעמים.`)}


/* ---------- לוח המדבקות ---------- */
const STK=C.STICKERS;
const stageDone=(p,sid)=>{const us=UNITS.filter(u=>stageOf(u)===sid);return us.length>0&&us.every(u=>p.done[u.id])};
const stkHave=(p,x)=>x.id==='pre'?PRE.every(P=>preDone(p,P)):stageDone(p,x.id);
const stkCol=x=>x.id==='pre'?'#a3bf9f':(STAGES.find(s=>s.id===x.id)||{}).col||'#eea883';
/* מדבקות שהילד הרוויח ועוד לא קיבל: נרשמות עכשיו (עם התאריך של היום) */
function newStickers(p){p.stk=p.stk||{};const n=STK.filter(x=>stkHave(p,x)&&!p.stk[x.id]);n.forEach(x=>p.stk[x.id]=today());if(n.length)save();return n}
const stkHTML=(x,on,cls='')=>`<span class="stc ${on?'on':'off'} ${cls}" style="--c:${stkCol(x)}"><span class="se emo">${on?x.e:'?'}</span></span>`;
const dmy=d=>d?d.split('-').reverse().join('.'):'';
/* ---------- לוח החודש: מדבקה קטנה על כל שיעור שמסיימים ---------- */
/* ---------- פאזל לכל שלב: כל שיעור שמסיימים חושף עוד חלק מהתמונה של הסיפור ---------- */
let lastPiece=null,pzView=null;
const pzUnits=sid=>UNITS.filter(u=>stageOf(u)===sid);
const pzGot=(p,sid)=>pzUnits(sid).filter(u=>p.done[u.id]).length;
const pzCur=p=>{const s=STAGES.find(S=>!(S.id===0&&p.ldOff)&&pzGot(p,S.id)<pzUnits(S.id).length);return s?s.id:STAGES[STAGES.length-1].id};
const unitName=u=>u.kind==='ld'?u.D.letters:u.kind==='review'?'חזרה':u.kind==='summary'?'סיכום':'שיעור '+u.n;
function puzHTML(p,sid,hi=-1,cls=''){const st=C.STORIES[sid],S=STAGES.find(x=>x.id===sid),us=pzUnits(sid),got=us.filter(u=>p.done[u.id]).length,full=got===us.length;
 return `<div class="puz img ${full?'full':''} ${cls}" style="--c:${S.col}"><div class="pzg" style="background-image:url(pics/puz/${sid}.webp);grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(${Math.ceil(us.length/4)},1fr)">${us.map((u,i)=>{const on=!!p.done[u.id];
    return `<div class="pp${on?' on':''}${i===hi?' hi':''}">${on?'':`<span class="pc"><b>?</b><small>${unitName(u)}</small></span>`}</div>`}).join('')}</div>
  ${full?`<div class="pzt"><span class="emo">${st?st.e:'🔤'}</span> ${st?st.t:'כל האותיות'}</div>`:''}</div>`}
function stickerPop(x){const p=PR(),k=x.id;
 modal(`<div class="spop"><h3>מדבקה חדשה!</h3>${stkHTML(x,true,'big')}<b>${x.t}</b><p>${C.PLACE.sticker}</p><div class="row">${C.STORIES[k]?`<button class="btn big" id="sstory">📖 לסיפור של שושו</button>`:''}<button class="btn big ${C.STORIES[k]?'alt':''}" id="sboard">ללוח המדבקות</button></div></div>`,
  e=>{if(e.target.closest('#sstory')){closeModal();return runStory(k)}if(e.target.closest('#sboard')){closeModal();return screenBoard()}});
 SFX.win();cannons(2,50);AU.say('he:'+C.PLACE.sticker)}
/* ---------- החדר של שושו: קונים בכוכבים חפצים שהם מילים שכבר למדנו ---------- */
/* [מילה, x%, y%, רוחב%, יחס רוחב לגובה]. המיקום קבוע לכל חפץ, כך ששני חפצים לא נופלים זה על זה */
const ROOM=[['plane',58,3,22,1.734],['kite',12,23,14,.75],['map',74,19,15,.791],['hat',75,42,13,1.888],['umbrella',25,51,4.5,.352],['doll',31,46.6,8,.762],['cup',41,51.2,6,1.269],['fish',48,48.3,9,1.079],['robot',59,47.2,6,.615],['box',33,57.9,7,1.167],['notebook',44,58.2,7,1.15],['bag',60,57.4,6,.905],['sofa',0,63,26,1.582],['chair',78,64,13,.804],['cat',53,70,17,1.253],['ball',28,74,13,.966],['duck',42,79,8,1.127],['dog',70,82,15,.997],['boot',8,85,11,1.142],['gift',22,86,9,1.024]];
const RIT=Object.fromEntries(ROOM.map(r=>[r[0],r]));
const roomCost=n=>10*n+n*(n-1);                 /* כמה עלו n החפצים הראשונים: 10, 12, 14... */
const roomPrice=p=>10+2*(p.room||[]).length;
const bal=p=>Math.max(0,(p.stars||0)-roomCost((p.room||[]).length));
const roomOpen=p=>{const lw=new Set(learnedWords(p)),own=new Set(p.room||[]);return ROOM.map(r=>r[0]).filter(w=>lw.has(w)&&!own.has(w))};
function roomLine(p){const n=(p.room||[]).length,o=roomOpen(p),pr=roomPrice(p),b=bal(p);
 if(n>=ROOM.length)return 'החדר מלא! כל החפצים כבר בחדר';
 if(!o.length)return n?`יש בחדר ${n} חפצים. עוד שיעורים, ועוד חפצים נפתחים`:'אחרי השיעור הראשון אפשר לקנות את החפץ הראשון';
 return b>=pr?`יש לכם ${b} כוכבים. אפשר לקנות חפץ חדש!`:`יש לכם ${b} כוכבים. חפץ חדש עולה ${pr}`}
function roomHTML(p,fresh){const own=new Set(p.room||[]),A=900/1125;
 const sh=['shushu',37,58,20,200/240],its=[...ROOM.filter(r=>own.has(r[0])),sh].sort((x,y)=>(x[2]+x[3]*A/x[4])-(y[2]+y[3]*A/y[4]));
 return `<div class="room" style="background-image:url(pics/room/room.webp)">${its.map(r=>r[0]==='shushu'?`<div class="rshu" style="left:${r[1]}%;top:${r[2]}%;width:${r[3]}%">${BUN('happy',p.color)}</div>`
  :`<button class="rit${r[0]===fresh?' fresh':''}" data-rw="${r[0]}" style="left:${r[1]}%;top:${r[2]}%;width:${r[3]}%" aria-label="${r[0]}"><img src="pics/room/${r[0]}.webp" alt=""></button>`).join('')}</div>`}
function screenRoom(fresh){const p=PR();if(!p)return screenProfiles();ticking=false;AU.stop();closeModal();document.body.classList.remove('inlesson');onBack=screenHome;backTo=screenRoom;
 p.room=p.room||[];const n=p.room.length,o=roomOpen(p),pr=roomPrice(p),b=bal(p),wait=ROOM.length-n-o.length;
 const btn=n>=ROOM.length?`<p class="rnote">החדר מלא! כל ${ROOM.length} החפצים בחדר. כל הכבוד 🎉</p>`
  :!o.length?`<p class="rnote">כל החפצים של המילים שלמדנו כבר בחדר. עוד שיעורים, ועוד חפצים נפתחים 🔓</p>`
  :`<button class="btn big rbuy${b>=pr?'':' off'}" id="rbuy">🛍️ קונים חפץ חדש <span class="chip">${STAR}<b dir="ltr">${pr}</b></span></button>${b>=pr?'':`<p class="rnote">צריך עוד ${pr-b} כוכבים. כוכבים מקבלים על תשובות נכונות בשיעורים, בתרגול ובמשחקים.</p>`}`;
 app.innerHTML=`<div class="screen roomsc"><header class="gtop"><button class="back" id="bk" aria-label="חזרה">→</button><div><span class="snum">${n} מתוך ${ROOM.length} חפצים</span><h2>החדר של שושו</h2></div>${helpBtn('room')}</header>
  <div class="rbal"><span class="chip">${STAR}<b id="starN">${b}</b></span><span>כוכבים לקנייה</span></div>
  ${roomHTML(p,fresh)}${btn}${wait>0&&o.length+n<ROOM.length?`<p class="rnote sm">עוד ${wait} חפצים מחכים למילים של השיעורים הבאים.</p>`:''}${navBar('home')}</div>`;
 autoHelp('room');
 if(fresh){const el=app.querySelector('.rit.fresh');if(el){confetti(60,el);setTimeout(()=>AU.say(fresh),500)}}
 app.onclick=e=>{if(navClick(e))return;if(e.target.closest('#bk'))return screenHome();
  const it=e.target.closest('[data-rw]');if(it){it.classList.remove('hop');void it.offsetWidth;it.classList.add('hop');return AU.say(it.dataset.rw)}
  if(e.target.closest('.rshu')){SFX.pop();return}
  if(e.target.closest('#rbuy')){if(bal(p)<roomPrice(p)){SFX.bad();return toast(`צריך עוד ${roomPrice(p)-bal(p)} כוכבים. אוספים אותם בשיעורים, בתרגול ובמשחקים ⭐`)}SFX.pop();roomBuy(p)}}}
/* קנייה: שושו אומרת מילה באנגלית, ובוחרים את החפץ מתוך שלוש תמונות. רק תשובה נכונה קונה */
const RB_Q='מה שושו רוצה? מקשיבים למילה באנגלית ובוחרים את החפץ.',RB_NO='לא זה. מקשיבים שוב ומנסים עוד פעם.';
function roomBuy(p){const o=roomOpen(p);if(!o.length)return;const w=o[Math.floor(Math.random()*o.length)];
 const lw=new Set(learnedWords(p)),oth=ROOM.map(r=>r[0]).filter(x=>x!==w),opts=shuf([w,...[...shuf(oth.filter(x=>lw.has(x))),...shuf(oth.filter(x=>!lw.has(x)))].slice(0,2)]);
 modal(`<div class="rbuym"><div class="mhd">${BUN('happy',p.color)}<h3>מה שושו רוצה?</h3></div><p>מקשיבים למילה באנגלית ובוחרים את החפץ.</p>
  <button class="hearbig" id="rhear" aria-label="להקשיב שוב">${SPK}</button>
  <div class="ropts">${opts.map(x=>`<button class="ropt" data-ro="${x}"><img src="pics/room/${x}.webp" alt=""></button>`).join('')}</div><p class="rtry" id="rtry"></p></div>`,
  e=>{if(e.target.closest('#rhear'))return AU.say(w);const b=e.target.closest('[data-ro]');if(!b||b.disabled)return;
   if(b.dataset.ro===w){SFX.ok();b.classList.add('ok');p.room=p.room||[];if(!p.room.includes(w))p.room.push(w);save();AU.say(w);setTimeout(()=>{closeModal();SFX.win();screenRoom(w)},900)}
   else{SFX.bad();b.disabled=true;b.classList.add('no');const t=$('#rtry');if(t)t.textContent='לא זה. מקשיבים שוב ומנסים עוד פעם 👂';AU.seq(['he:'+RB_NO,w].filter(k=>AU.has(k)||k===w),300)}});
 setTimeout(()=>AU.seq(['he:'+RB_Q,w].filter(k=>AU.has(k)||k===w),300),350)}
function screenBoard(keep){const p=PR();if(!p)return screenProfiles();ticking=false;AU.stop();closeModal();document.body.classList.remove('inlesson');onBack=screenHome;backTo=screenBoard;newStickers(p);if(keep!==true){pzView=pzCur(p);setTimeout(()=>window.scrollTo(0,0))}
 const n=STK.filter(x=>p.stk[x.id]).length,R=[-6,4,-3,5,-5,3,-4];
 app.innerHTML=`<div class="screen board"><header class="gtop"><button class="back" id="bk" aria-label="חזרה">→</button><div><span class="snum">${n} מתוך ${STK.length} מדבקות</span><h2>לוח המדבקות</h2></div>${helpBtn('board')}</header>
  ${(()=>{const sid=pzView,got=pzGot(p,sid),all=pzUnits(sid).length,S=STAGES.find(x=>x.id===sid);return `<h3 class="bsec">🧩 הפאזל של ${sid?'שלב '+sid:'שלב האותיות'}</h3><p class="gsub">${got===all?'הפאזל מלא! זו התמונה מהסיפור של השלב.':got?`על כל שיעור שמסיימים מתגלה עוד חלק. עוד ${all-got===1?'שיעור אחד':all-got+' שיעורים'} והתמונה מלאה.`:'על כל שיעור שמסיימים מתגלה חלק מהתמונה של הסיפור.'}</p>${puzHTML(p,sid)}
  <div class="pzs">${STAGES.map(x=>`<button class="${x.id===sid?'on':''}" data-pz="${x.id}" style="--c:${x.col}">${x.id||'<span dir="ltr">ABC</span>'}<small>${pzGot(p,x.id)}/${pzUnits(x.id).length}</small></button>`).join('')}</div>`})()}
  <h3 class="bsec">מדבקות השלבים</h3><p class="gsub">על כל שלב שמסיימים מקבלים מדבקה גדולה. נוגעים בה כדי לקרוא את הסיפור של השלב ולראות את התעודה.</p>
  <div class="sboard">${STK.map((x,i)=>{const on=!!p.stk[x.id];return `<button class="sslot${on?' on':''}" data-stk="${i}" style="--r:${R[i]}deg">${stkHTML(x,on)}<b>${on?x.t:x.id==='pre'?'השלב המקדים':x.id===0?'שלב האותיות':'שלב '+x.id}</b><small>${on?dmy(p.stk[x.id]):x.how}</small></button>`}).join('')}</div>${navBar('home')}</div>`;
 autoHelp('board');
 app.onclick=e=>{if(navClick(e))return;if(e.target.closest('#bk'))return screenHome();
  const pz=e.target.closest('[data-pz]');if(pz){SFX.pop();pzView=+pz.dataset.pz;const y=window.scrollY;screenBoard(true);window.scrollTo(0,y);return}
  const b=e.target.closest('[data-stk]');if(!b)return;const x=STK[+b.dataset.stk];
  if(!p.stk[x.id]&&!(p.unlockAll||DEV)){SFX.bad();return toast(x.how+', ומקבלים את המדבקה הזאת 🌟')}SFX.pop();
  if(x.id==='pre')return toast('המדבקה של הצעד הראשון! כל הכבוד 🌱');
  const S=STAGES.find(s=>s.id===x.id),st=C.STORIES[x.id];
  modal(`<div class="sact">${stkHTML(x,true,'big')}<h3>${x.t}</h3><p>${x.id?'שלב '+x.id+': '+S.name:'שלב האותיות'}</p>${st?`<button class="btn big" id="sstory">📖 הסיפור: ${st.t}</button>`:''}<button class="btn big alt" id="scert">🏅 התעודה</button></div>`,
   e=>{if(e.target.closest('#sstory')){closeModal();return runStory(x.id)}if(e.target.closest('#scert'))return showCert(x.id)})}}

/* ---------- תעודה על סיום שלב: רואים אותה, ואפשר לשמור כתמונה ---------- */
function certSVG(p,sid){const S=STAGES.find(s=>s.id===sid),x=STK.find(k=>k.id===sid),X=t=>esc(String(t).replace(/<[^>]+>/g,''));
 const words=String(S.learn||'').replace(/<[^>]+>/g,'').split(' '),lines=[];let cur='';words.forEach(w=>{if((cur+' '+w).length>52){lines.push(cur);cur=w}else cur=cur?cur+' '+w:w});if(cur)lines.push(cur);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560" direction="rtl" font-family="Arial, Helvetica, sans-serif"><rect width="800" height="560" fill="#fffdf8"/><rect x="18" y="18" width="764" height="524" rx="26" fill="none" stroke="${S.col}" stroke-width="10"/><rect x="38" y="38" width="724" height="484" rx="18" fill="none" stroke="#e3d9c7" stroke-width="3" stroke-dasharray="10 8"/>
 <text x="400" y="108" text-anchor="middle" font-size="52" font-weight="700" fill="#4a4036">תעודה</text><text x="400" y="148" text-anchor="middle" font-size="22" fill="#8b7f70">אנגלית עם שושו</text>
 <text x="400" y="222" text-anchor="middle" font-size="56" font-weight="700" fill="${S.col}">${X(p.name)}</text><text x="400" y="276" text-anchor="middle" font-size="28" fill="#4a4036">על סיום ${sid?'שלב '+sid+': '+X(S.name):'שלב האותיות'}</text>
 ${lines.slice(0,3).map((l,i)=>`<text x="400" y="${322+i*30}" text-anchor="middle" font-size="20" fill="#8b7f70">${X(l)}</text>`).join('')}
 <text x="400" y="460" text-anchor="middle" font-size="60">${x.e}</text><text x="400" y="506" text-anchor="middle" font-size="19" fill="#8b7f70">${dmy((p.stk&&p.stk[sid])||today())} · ${learnedWords(p).length} מילים · ${p.stars} כוכבים</text></svg>`}
function showCert(sid){const p=PR();
 modal(`<div class="cert">${certSVG(p,sid)}</div><div class="row"><button class="btn sm alt" id="cdl">⬇️ שמירה כתמונה</button><button class="btn big" id="cok">סגירה</button></div>`,
  e=>{if(e.target.closest('#cok'))return closeModal();if(e.target.closest('#cdl'))certPNG(p,sid)})}
async function certPNG(p,sid){try{const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(certSVG(p,sid));await img.decode();
 const c=document.createElement('canvas');c.width=1600;c.height=1120;c.getContext('2d').drawImage(img,0,0,1600,1120);
 c.toBlob(b=>{if(!b)return toast('לא הצלחנו לשמור. נסו שוב');saveFile(b,`תעודה-${p.name}-שלב-${sid}.png`)},'image/png')}catch(e){console.warn(e);toast('לא הצלחנו לשמור. נסו שוב')}}
function saveFile(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('הקובץ נשמר בהורדות ⬇️')}

/* ---------- הסיפורים של שושו: פרק בסוף כל שלב ---------- */
const SENT_E={};C.LESSONS.forEach(l=>{(l.gram?l.gram.ex:[]).forEach(([en,,e])=>{if(!SENT_E[en])SENT_E[en]=e});(l.read||[]).forEach(r=>{if(!SENT_E[r.s])SENT_E[r.s]=r.e})});
const storyOpen=(p,sid)=>DEV||p.unlockAll||stageDone(p,sid);
/* פיקו התוכי: כשהקלטה שלו מתנגנת הוא קופץ, ובבועה מופיעה המילה */
let pikoT;document.addEventListener('au',e=>{const k=e.detail.k||'';if(!k.startsWith('piko:'))return;const b=[...document.querySelectorAll('.bkpg,.bkcov')].pop();if(!b)return;clearTimeout(pikoT);
 if(e.detail.on){b.querySelector('.pikob').textContent=k.slice(5);b.classList.remove('talk');void b.offsetWidth;b.classList.add('talk')}else pikoT=setTimeout(()=>b.classList.remove('talk'),900)});
function bookSteps(st){const S=[],P=C.PLACE,isE=t=>/^[a-z]/.test(t),wd=t=>t.replace(/[.!?,]+$/,''),ws=[...new Set(st.pages.flatMap(q=>q.p.filter(isE).map(wd)))].filter(w=>W[w]);
 S.push({kind:'card',g:1,cls:'intro sech',html:`<div class="bkcov"><img src="${st.book}1.webp" alt=""><img class="piko" src="pics/piko.webp" alt="פיקו"><span class="pikob" dir="ltr"></span></div><h3>${st.t}</h3>${P.book.map(t=>`<p>${t}</p>`).join('')}`,play:P.book.map(t=>'he:'+t)});
 st.pages.forEach((q,i)=>S.push({kind:'card',cls:'story bk',keep:1,gap:180,html:`<div class="spg"><div class="bkpg"><img src="${st.book}${i+1}.webp" alt=""><img class="piko" src="pics/piko.webp" alt="פיקו"><span class="pikob" dir="ltr"></span></div><small class="spn">${i+1} / ${st.pages.length}</small><p class="snar">${q.p.map(t=>isE(t)?`<b class="bkw" dir="ltr" data-say="piko:${esc(wd(t))}">${esc(wd(t))}</b>${t.slice(wd(t).length)}`:esc(t)).join(' ')}</p><button class="btn sm alt" data-replay>${SPK} שומעים שוב</button></div>`,play:q.p.map(t=>isE(t)?'piko:'+wd(t):'he:'+t)}));
 S.push({kind:'card',cls:'story',html:`<h3>המילים מהסיפור</h3><p>${P.bookWords}</p><div class="bkws">${ws.map(w=>`<button class="bkwc" data-say="piko:${esc(w)}"><span class="e">${W[w].e}</span><b dir="ltr">${esc(w)}</b><small>${W[w].he}</small></button>`).join('')}</div>`,play:['he:'+P.bookWords]});
 const qs=shuf(ws).slice(0,3).map(w=>wordQ.hear(w,ws));
 S.push({kind:'sec',n:'מה היה בסיפור?'},...qs);return S}
function storySteps(sid){if(C.STORIES[sid].book)return bookSteps(C.STORIES[sid]);const st=C.STORIES[sid],S=[],he=en=>SENT_HE[en]||(W[en]&&W[en].he)||'',pe=q=>SENT_E[q.en]||(W[q.en]&&W[q.en].e);
 S.push({kind:'card',g:1,cls:'intro sech',html:`<div class="emo xl pic">${st.e}</div><h3>${st.t}</h3>${C.PLACE.story.map(t=>`<p>${t}</p>`).join('')}`,play:C.PLACE.story.map(t=>'he:'+t)});
 st.pages.forEach((q,i)=>S.push({kind:'card',cls:'story',keep:1,html:`<div class="spg"><small class="spn">${i+1} / ${st.pages.length}</small><div class="sscene">${q.e}</div><p class="snar">${q.n}</p><button class="sen" data-say="${esc(q.en)}"><span dir="ltr">${esc(q.en)}</span><i>${SPK}</i></button><button class="shew" data-show>מה זה אומר? נוגעים 👆</button><span class="she" hidden>${he(q.en)}</span></div>`,play:['he:'+q.n,q.en]}));
 const pg=shuf(st.pages.filter(q=>pe(q))),es=[...new Set(st.pages.map(pe).filter(Boolean))],used=new Set(),qs=[];
 for(const q of pg){const e=pe(q);if(used.has(e))continue;used.add(e);qs.push(hearSentQ(q.en,e,he(q.en),es));if(qs.length===3)break}
 S.push({kind:'sec',n:'מה היה בסיפור?'},...qs);return S}
function runStory(sid){const p=PR();if(!storyOpen(p,sid))return toast('הסיפור נפתח בסוף שלב '+sid);const st=C.STORIES[sid];
 play(storySteps(sid),{title:'הסיפור של שושו: '+st.t,practice:true,onEnd:r=>{p.story=p.story||{};p.story[sid]=today();mvBase(p,sid);save();celebrate('סיימתם לקרוא את הסיפור!',stars3(r),r,`"${st.t}", הפרק של שלב ${sid}. אפשר לקרוא אותו שוב מלוח המדבקות.`)}})}

/* ---------- מבחן מיקום: ארבע שאלות לכל שלב. מי שעונה נכון על שלוש עובר לשלב הבא ---------- */
function placeSteps(sid){const ls=C.LESSONS.filter(l=>l.stage===sid),ws=shuf([...new Set(ls.flatMap(l=>l.words.new))].filter(w=>W[w])),pool=[...new Set([...ws,...Object.keys(W).slice(0,12)])];let Q;
 if(sid===1){const lt=shuf([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']);Q=[hearLetterQ(lt[0],lt.slice(0,6)),smallQ(lt[1],lt.slice(0,6)),wordQ.pic(ws[0],pool),wordQ.hear(ws[1],pool)]}
 else{const gs=shuf(ls.filter(l=>l.gram).flatMap(l=>[...l.gram.p,...l.gram.c]));Q=[wordQ.read(ws[0],pool),wordQ.hear(ws[1]||ws[0],pool),...gs.slice(0,2).map(it=>gramQ(it,false))]}
 return Q.map(q=>({...q,re:false,tag:'חלק '+sid+' מתוך '+NST}))}
function runPlace(){const intro={kind:'card',cls:'intro sech',html:`<div class="emo xl pic">🧭</div><h3>מבחן מיקום</h3>${C.PLACE.intro.map(t=>`<p>${t}</p>`).join('')}`,play:C.PLACE.intro.map(t=>'he:'+t)};
 const part=sid=>play([...(sid===1?[intro]:[]),{kind:'sec',n:'מבחן מיקום · חלק '+sid},...placeSteps(sid)],{title:'מבחן מיקום',practice:true,onEnd:r=>r.right>=3&&sid<NST?part(sid+1):finishPlace(r.right>=3?sid:sid-1)});
 part(1)}
function finishPlace(k){const p=PR(),st=Math.min(k+1,NST),S=STAGES.find(s=>s.id===st);
 p.placed={date:today(),stage:k?st:1};if(k>=1){p.start=Math.max(0,UNITS.findIndex(u=>stageOf(u)===st));p.preSkip=true;p.early=null}save();
 onBack=screenHome;ticking=false;document.body.classList.remove('inlesson');
 app.innerHTML=`<div class="screen win st3"><div class="rays"></div><div class="wtop">${BUN('dance',p.color)}</div><h2>${k?'מצאנו מאיפה להתחיל!':'מתחילים מההתחלה'}</h2><p class="big">${k?`עברתם ${k===1?'חלק אחד':k+' חלקים'} מתוך ${STAGES.length}. ממשיכים ב<b>שלב ${st}: ${S.name}</b>.`:'זה בסדר גמור! נתחיל יחד מהצעדים הראשונים.'}</p>${k?'<p>השיעורים של השלבים הקודמים פתוחים לחזרה. ההורים יכולים לשנות את נקודת ההתחלה באזור ההורים.</p>':''}<div class="row"><button class="btn big" id="home">הביתה</button></div></div>`;
 SFX.win();cannons(3,60);$('#home').onclick=screenHome}

/* ---------- הדוח השבועי להורים: רואים אותו באזור ההורים, ואפשר להוריד ---------- */
function weekInfo(p){const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return d}),wk=days.map(today);
 const units=Object.entries(p.done).filter(([,d])=>wk.includes(d.date)).map(([id])=>UNITS.find(u=>u.id===id)).filter(u=>u&&u.kind!=='ld');
 const lds=LDAYS.filter(D=>p.ld&&p.ld[D.id]&&wk.includes(p.ld[D.id].date)),ls=units.filter(u=>u.kind==='lesson').map(u=>u.lesson);
 const words=[...new Set(ls.flatMap(l=>l.words.new))].filter(w=>W[w]),rules=ls.filter(l=>l.gram).map(l=>l.gram.title);
 const letters=[...new Set([...lds.flatMap(D=>[...D.letters]),...ls.flatMap(l=>[...(l.letters||'')])])];
 const mins=days.map(d=>Math.floor((p.time[today(d)]||0)/60));
 return{days,mins,units,lds,words,rules,letters,total:mins.reduce((a,b)=>a+b,0),active:mins.filter(m=>m>0).length}}
function reportFile(p){const w=weekInfo(p),DN=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'],g=goal(p),hw=hardWords(p).slice(0,12),X=t=>esc(String(t).replace(/<[^>]+>/g,''));
 const nu=u=>uName(u)+(u.lesson?': '+X(u.lesson.title):'');
 const html=`<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>דוח שבועי: ${X(p.name)}</title><style>body{font-family:Arial,sans-serif;background:#f5efe3;color:#4a4036;margin:0;padding:16px}main{max-width:640px;margin:auto;background:#fffdf8;border:2px solid #e3d9c7;border-radius:18px;padding:20px}h1{margin:0 0 4px;font-size:28px}h2{font-size:19px;margin:22px 0 8px;border-bottom:2px dashed #e3d9c7;padding-bottom:4px}.k{display:flex;gap:8px;flex-wrap:wrap}.k span{flex:1 1 120px;background:#f1eadc;border-radius:12px;padding:10px;text-align:center}.k b{display:block;font-size:26px}table{width:100%;border-collapse:collapse}td{padding:6px;border-bottom:1px solid #efe7d8;white-space:nowrap}td:last-child{width:55%}.bar{display:inline-block;height:12px;background:#eea883;border-radius:6px;vertical-align:middle}.ok{background:#a3bf9f}.en{direction:ltr;unicode-bidi:isolate;font-weight:700}small{color:#8b7f70}ul{margin:0;padding-inline-start:20px}</style></head><body><main>
 <h1>דוח שבועי: ${X(p.name)}</h1><small>אנגלית עם שושו · ${dmy(today(w.days[0]))} עד ${dmy(today(w.days[6]))}</small>
 <h2>במספרים</h2><div class="k"><span><b>${w.total}</b>דקות השבוע</span><span><b>${w.active}</b>ימים עם תרגול</span><span><b>${w.units.length+w.lds.length}</b>שיעורים השבוע</span><span><b>${learnedWords(p).length}</b>מילים בסך הכול</span><span><b>${streak(p)}</b>ימים ברצף</span><span><b>${p.stars}</b>כוכבים</span></div>
 <h2>דקות בכל יום (המטרה: ${g})</h2><table>${w.days.map((d,i)=>`<tr><td>${DN[d.getDay()]} ${dmy(today(d))}</td><td><span class="bar ${w.mins[i]>=g?'ok':''}" style="width:${Math.min(80,Math.round(w.mins[i]/Math.max(g,1)*60))}%"></span> ${w.mins[i]}</td></tr>`).join('')}</table>
 <h2>מה למדו השבוע</h2>${w.units.length||w.lds.length?`<ul>${w.lds.map(D=>`<li>יום אותיות ${D.n}: <span class="en">${D.letters[0]} ${D.letters[1]}</span></li>`).join('')}${w.units.map(u=>`<li>${nu(u)}</li>`).join('')}</ul>`:'<p>השבוע עוד לא הסתיימו שיעורים.</p>'}
 ${w.letters.length?`<p>אותיות: <span class="en">${w.letters.join(' ')}</span></p>`:''}${w.words.length?`<p>מילים חדשות: ${w.words.map(x=>`<span class="en">${esc(x)}</span> (${W[x].he})`).join(' · ')}</p>`:''}${w.rules.length?`<p>כללים: ${w.rules.map(r=>`<span class="en">${X(r)}</span>`).join(' · ')}</p>`:''}
 <h2>מילים שכדאי לחזק</h2>${hw.length?`<p>${hw.map(x=>`<span class="en">${esc(x)}</span> (${W[x].he})`).join(' · ')}</p><small>התרגול באפליקציה מתחיל במילים האלה. אפשר גם לשאול עליהן בבית.</small>`:'<p>אין כרגע מילים קשות.</p>'}
 <h2>מדבקות</h2><p>${STK.filter(x=>p.stk&&p.stk[x.id]).map(x=>x.e+' '+x.t).join(' · ')||'עוד אין מדבקות. הראשונה מגיעה בסוף השלב המקדים או בסוף שלב 1.'}</p>
 </main></body></html>`;
 saveFile(new Blob([html],{type:'text/html'}),`דוח-שבועי-${p.name}-${today()}.html`)}

/* ---------- עם הסברים או בלי: בוחרים בתחילת כל שיעור ----------
   בלי הסברים: בלי כרטיסי הסבר (נשארים כרטיסי המילים החדשות ודף הסיכום), וההוראות בעברית לא מושמעות מעצמן */
const keepUG=s=>s.kind!=='card'||s.keep||/wordcard/.test(s.cls||'');
function chooseMode(go){const p=PR();if(p.parent&&p.quick!==false)return go(true);
 const hk='he:'+GUIDE.mode,g=p.guide!==false,has=AU.has(hk);
 modal(`<div class="mode"><div class="mhd">${BUN('happy',p.color)}<h3>איך רוצים ללמוד היום?${has?sayHe(hk):''}</h3></div>
  <button class="mcard${g?' on':''}" data-m="1"><span class="emo xl">🧑‍🏫</span><span><b>עם הסברים</b><small>שושו מסבירה כל דבר חדש, צעד אחרי צעד</small></span></button>
  <button class="mcard${g?'':' on'}" data-m="0"><span class="emo xl">🏃</span><span><b>בלי הסברים</b><small>ישר לתרגול, למי שכבר מכיר את החומר</small></span></button></div>`,
  e=>{if(e.target.closest('.psay')){e.stopPropagation();return AU.say(hk)}const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m==='1';p.guide=m;save();AU.stop();closeModal();SFX.pop();go(m)});
 if(has)setTimeout(()=>AU.say(hk),250)}

/* ---------- "מה עושים כאן?": הסבר קצר בעברית לכל מסך. בפעם הראשונה הוא נפתח מעצמו ---------- */
const helpBtn=id=>`<button class="hbtn" data-help="${id}" aria-label="מה עושים כאן?"><b>?</b><span>מה עושים כאן?</span></button>`;
function showHelp(id){const t=GUIDE.help[id],p=PR();if(!t)return;
 modal(`<div class="help"><div class="mhd">${BUN('happy',p?p.color:undefined)}<h3>מה עושים כאן?</h3></div>${t.map(x=>`<p>${x}</p>`).join('')}<div class="row"><button class="btn sm alt" id="hsay">${SPK} להקשיב שוב</button><button class="btn big" id="hok">הבנתי 👍</button></div></div>`,
  e=>{if(e.target.closest('#hok')){AU.stop();closeModal()}else if(e.target.closest('#hsay'))AU.seq(keys,400)});
 const keys=t.map(x=>'he:'+x).filter(k=>AU.has(k));AU.seq(keys,400)}
function autoHelp(id){const p=PR();if(!p||p.parent)return;p.seen=p.seen||{};if(p.seen[id])return;p.seen[id]=1;save();setTimeout(()=>{if(!document.querySelector('.modal'))showHelp(id)},500)}
document.addEventListener('click',e=>{const h=e.target.closest('[data-help]');if(h){e.stopPropagation();e.preventDefault();SFX.pop();showHelp(h.dataset.help)}},true);
const preDone=(p,P)=>!!(p.pre&&p.pre[P.id]);
/* מציגים את השלב המקדים כ"שיעור של היום" רק לילד שעוד לא התחיל את השיעורים ולא דילג */
const preNext=p=>{if(p.preSkip||(p.start||0)>0||Object.keys(p.done).length)return -1;return PRE.findIndex(P=>!preDone(p,P))};
const preX=(x,P)=>({
 ltr:`<div class="ltrdemo" dir="ltr">${[...'banana'].map((c,i)=>`<i style="animation-delay:${(i*.4).toFixed(1)}s">${c}</i>`).join('')}<span class="arr">➡️</span></div>`,
 pairs:`<div class="lpairs"><div><small>דומות</small><b dir="ltr"><i>Cc</i><i>Oo</i><i>Ss</i></b></div><div><small>שונות מאוד</small><b dir="ltr"><i>Aa</i><i>Gg</i><i>Rr</i></b></div></div>`,
 ring:`<div class="pmock"><span class="emo xl">⏱️</span></div>`,
 spk:`<div class="pmock"><button class="hearbig" data-say="hello" aria-label="להקשיב">${SPK}</button></div>`,
 stars:`<div class="pmock"><span class="opt ok"><span class="emo">🍕</span></span><span class="opt no"><span class="emo">🍌</span></span><span class="chip">${STAR}<b dir="ltr">+1</b></span></div>`,
 more:`<div class="pmock tags"><span>🗺️ השביל</span><span>🎲 משחקים</span><span>📚 <bdi>1000</bdi> המילים</span></div>`})[x]||'';
function preSteps(P){const S=[],seen=[];
 const hearbig=w=>`<button class="hearbig" data-say="${esc(w)}">${SPK}</button>`;
 const pool=w=>shuf((P.pool||seen).filter(x=>x!==w&&PW[x][1]!==PW[w][1])).slice(0,2);
 for(const x of P.steps){
  if(x.c==='card'){(x.words||[]).forEach(w=>seen.push(w));
   const chips=x.words?`<div class="chips">${x.words.map(w=>`<button class="chipw pw${x.hideEn?" he":""}" data-say="${esc(w)}"><span class="emo">${PW[w][1]}</span>${x.hideEn?'':`<span dir="ltr" class="en">${esc(w)}</span>`}<small>${PW[w][0]}</small>${x.hideEn?`<i class="pspk">${SPK}</i>`:''}</button>`).join('')}</div>`:'';
   S.push({kind:'card',cls:'intro pre',html:`${x.ic?`<div class="emo xl pic">${x.ic}</div>`:''}<h3>${x.h}</h3>${x.say.map(t=>`<p>${t}</p>`).join('')}${preX(x.x,P)}${chips}`,play:[...x.say.map(t=>'he:'+t),...(x.hear||[]),...(x.words||[])]});continue}
  const w=x.w;
  if(x.c==='hear')S.push({kind:'q',prompt:'מקשיבים ובוחרים את התמונה',hear:w,big:hearbig(w),cls:'pics',opts:shuf([w,...pool(w)]).map(v=>({h:`<span class="emo">${PW[v][1]}</span>`,v})),a:w,after:[w],ex:`${E(w)} = ${PW[w][0]} ${PW[w][1]}`,re:true});
  if(x.c==='mean')S.push({kind:'q',prompt:'מקשיבים: מה פירוש המילה?',hear:w,big:hearbig(w),cls:'words hew',opts:shuf([w,...pool(w)]).map(v=>({h:`<span class="hew">${PW[v][0]}</span>`,v})),a:w,after:[w],ex:`שמעתם: ${E(w)} = ${PW[w][0]} ${PW[w][1]}`,re:true});
  if(x.c==='lang'){const en=x.a==='en';S.push({kind:'q',prompt:'אנגלית או עברית?',big:`<span class="word" ${en?'dir="ltr"':''}>${esc(x.s)}</span>`,cls:'words hew',opts:[{h:'<span class="hew">אנגלית</span>',v:'en'},{h:'<span class="hew">עברית</span>',v:'he'}],a:x.a,after:en?[x.s]:[],ex:en?`${E(x.s)} כתובה באותיות של אנגלית. אלה אותיות שעוד נלמד.`:`<b>${esc(x.s)}</b> כתובה בעברית, באותיות שאתם כבר מכירים.`})}
  if(x.c==='dir')S.push({kind:'q',prompt:'לאיזה כיוון קוראים באנגלית?',big:`<span class="word">${E('banana')}</span>`,cls:'words hew',opts:shuf([{h:'<span class="hew">משמאל לימין<br>➡️</span>',v:'lr'},{h:'<span class="hew">מימין לשמאל<br>⬅️</span>',v:'rl'}]),a:'lr',after:['banana'],ex:'באנגלית מתחילים משמאל וממשיכים ימינה. בעברית זה הפוך.'});
  if(x.c==='first')S.push({kind:'q',prompt:'באיזו אות מתחילה המילה?',big:`<span class="word">${E(w)}</span>`,cls:'words lett',opts:shuf([w[0],w.slice(-1)]).map(v=>({h:E(v),v})),a:w[0],after:[w],ex:`קוראים משמאל לימין, ולכן ${E(w)} מתחילה באות השמאלית, ${E(w[0])}.`,re:true})}
 return S}
function runPre(j){const p=PR(),P=PRE[j],all=preSteps(P);
 const steps=p.parent&&p.quick!==false?all.filter(s=>s.kind==='card'):all;
 play(steps,{title:`שלב מקדים ${P.n}: ${P.title}`,onEnd:r=>finishPre(j,r)})}
function finishPre(j,r){const p=PR(),P=PRE[j],st=stars3(r),was=p.pre&&p.pre[P.id];p.pre=p.pre||{};
 if(!was||was.stars<st)p.pre[P.id]={date:was?was.date:today(),stars:Math.max(st,was?.stars||0)};save();
 const nx=PRE[j+1];
 if(p.parent&&p.quick!==false){onBack=screenHome;ticking=false;document.body.classList.remove('inlesson');
  app.innerHTML=`<div class="screen win st3"><div class="wtop">${BUN('happy',p.color)}</div><h2>עברתם על שלב מקדים ${P.n}</h2><p>הבא בתור: ${nx?'שלב מקדים '+nx.n:'שיעור 1'}</p><div class="row"><button class="btn big" id="qnext">${nx?'לשלב מקדים '+nx.n:'לשיעור 1'} ←</button><button class="btn big alt" id="home">הביתה</button></div></div>`;
  $('#home').onclick=screenHome;$('#qnext').onclick=()=>nx?runPre(j+1):runUnit(0);return}
 celebrate(`סיימתם את שלב מקדים ${P.n}!`,st,r,nx?`הבא בשלב המקדים: <b>${nx.title}</b>. אפשר להמשיך כבר עכשיו!`:'סיימתם את השלב המקדים! עכשיו מחכה לכם שיעור 1.')}

/* ---------- הנגן: מציג צעד אחרי צעד ---------- */
function runUnit(i){const u=UNITS[i];if(u.kind==='ld')return runLd(LDAYS.indexOf(u.D));if(u.kind==='lesson')return chooseMode(g=>startUnit(i,g));startUnit(i,true)}
function startUnit(i,g){const p=PR(),u=UNITS[i];
 if(u.kind==='lesson'){const l=u.lesson,b=BASE.get(l.id);p.wx=p.wx||{};if(!p.wx[l.id]){p.wx[l.id]=l.words.new.slice(b.length);save()}}const all=u.kind==='lesson'?lessonSteps(u.lesson,p):u.kind==='review'?reviewSteps(u,p):u.stage?summarySteps(u,p):letterRevSteps([...LDAYS.map(D=>D.letters).join('')],'sum');
 /* פרופיל הבדיקה של ההורים, במעבר מהיר: רק כרטיסי ההסבר, הכללים והמילים, בלי תרגילים */
 const steps=p.parent&&p.quick!==false?all.filter(s=>s.kind==='card'||s.kind==='sec'):g?all:all.filter(keepUG);
 play(steps,{guided:g,known:taughtUpTo(u.kind==='lesson'?u.lesson.id:u.kind==='review'?(u.stage?u.upto:0):u.lessons.length?u.lessons[u.lessons.length-1].id:0),title:u.kind==='lesson'?`שיעור ${u.n}: ${u.lesson.title}`:uName(u),onEnd:r=>finishUnit(i,r)})}
const maxDone=p=>Math.max(0,...C.LESSONS.filter(l=>p.done['L'+l.id]).map(l=>l.id));
function runPractice(){const p=PR();play(practiceSteps(p),{known:taughtUpTo(maxDone(p)),title:'תרגול נוסף',practice:true,prac:true,onEnd:r=>finishPractice(r)})}

function play(steps,o){const p=PR();onBack=()=>{const q=document.getElementById('quit');if(q)q.click()};ticking=true;pracOn=!!o.prac;document.body.classList.add('inlesson');
 let k=0,right=0,total=0,chkR=0,chkN=0,streakN=0,earned=0;const requeued=new Set();heard.clear();
 const qCount=()=>steps.filter(s=>s.kind!=='sec').length;
 app.innerHTML=`<div class="screen lesson"><header class="ltop"><button class="x" id="quit" aria-label="יציאה">✕</button><div class="bar"><i id="barI"></i></div><span class="chip" id="starChip">${STAR}<b id="starN">${bal(p)}</b></span></header>
 <div class="ltitle" id="ltitle">${o.title}</div><main class="stage1" id="st"></main><footer class="lfoot" id="ft"></footer></div>`;
 const st=$('#st'),ft=$('#ft');
 $('#quit').onclick=()=>ask({q:o.practice?'לצאת מהתרגול?':'לצאת מהשיעור?',sub:o.practice?'אפשר לחזור לתרגל מתי שרוצים.':'מה שעשיתם בשיעור הזה לא יישמר, ובפעם הבאה מתחילים אותו מההתחלה.',stay:'ממשיכים ללמוד',go:'יוצאים',onGo:()=>backTo()});
 const known=o.known||new Set();
 /* תרמילון רק בתרגול דקדוק: שם יש משפט שלם, ושאר המילים לא צריכות לעצור את הילד */
 const foot=(s,withEx)=>{ft.innerHTML=`${s.gram?bagHTML(bagItems(s,ALLW,withEx)):''}<button class="btn big go" id="nx">${k>=steps.length-1?'סיימתי!':'הבא ←'}</button>`;sayBtns(ft);$('#nx').onclick=next};
 const bar=()=>{const done=steps.slice(0,k).filter(s=>s.kind!=='sec').length;$('#barI').style.width=(100*done/Math.max(1,qCount()))+'%'};
 const star=(el,n=1)=>{p.stars+=n;earned+=n;save();flyStar(el,$('#starChip'));setTimeout(()=>{const s=$('#starN');if(s)s.textContent=bal(p)},800)};
 function next(){AU.stop();k++;show()}
 function show(){bar();st.onclick=null;ft.innerHTML='';
  if(k>=steps.length){ticking=false;return o.onEnd({right,total,chkR,chkN,earned})}
  const s=steps[k];if(DEV)window.__cur={s,k,n:steps.length};
  if(s.kind==='sec'){$('#ltitle').innerHTML=s.n;k++;return show()}
  st.className='stage1 in';void st.offsetWidth;
  if(s.kind==='card')return card(s);
  if(s.kind==='match')return match(s);
  if(s.kind==='spell')return spellStep({...s,st,ft,p,star,label:k>=steps.length-1?'סיימתי!':'הבא ←',next,score:(ok,first)=>{if(first){total++;if(ok)right++}}});
  if(s.kind==='write')return writeStep({st,ft,p,c:s.c,mode:s.mode,quiet:o.guided===false,star,label:k>=steps.length-1?'סיימתי!':'הבא ←',next,score:(ok,first)=>{if(first){total++;if(ok)right++}}});
  return question(s)}
 function sayBtns(root){root.querySelectorAll('[data-say]').forEach(b=>b.onclick=e=>{e.stopPropagation();b.classList.add('pulse');setTimeout(()=>b.classList.remove('pulse'),600);AU.say(b.dataset.say)})}
 function card(s){st.innerHTML=`<div class="card ${s.cls||''}">${s.html}${s.btns?`<div class="row">${s.btns.map(([k,t])=>`<button class="btn sm alt" data-say="${esc(k)}">${SPK} ${/[A-Za-z]/.test(t)?E(t):esc(t)}</button>`).join('')}</div>`:''}</div>`;
  sayBtns(st);st.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>{b.hidden=true;const h=b.nextElementSibling;if(h)h.hidden=false;SFX.pop()});st.querySelectorAll('[data-replay]').forEach(b=>b.onclick=()=>AU.seq(s.play,s.gap||500));foot(s,true);if(s.play?.length)AU.seq(s.play,s.gap||500)}
 function question(s){
  const hk=heKey(s.prompt),auto=hk&&!heard.has(hk)&&o.guided!==false;if(hk)heard.add(hk);
  st.innerHTML=`<div class="qhead"><span class="qch">${BUN('',p.color)}</span><div class="prompt">${s.tag?`<small class="tag">${s.tag}</small>`:''}${s.prompt}${hk?sayHe(hk):''}</div></div><div class="qbig">${s.big}</div><div class="opts ${s.cls}" id="op">${s.opts.map((x,i)=>`<button class="opt" data-i="${i}">${x.h}</button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"></div>`;
  sayBtns(st);if(auto)setTimeout(()=>AU.seq(s.hear?[hk,s.hear]:[hk],500),250);else if(s.hear)setTimeout(()=>AU.say(s.hear),250);
  /* בדקדוק התרמילון גלוי כבר לפני התשובה: מילות המשפט, ומילים שמופיעות בכל האפשרויות.
     מילה שמופיעה רק בחלק מהאפשרויות לא נכנסת, כדי לא לגלות את התשובה */
  if(s.gram){const ws=t=>new Set((t.match(/[A-Za-z][A-Za-z'-]*/g)||[]).map(baseW).filter(Boolean)),os=s.opts.map(x=>ws(x.v)),inAll=w=>os.every(o=>o.has(w));
   const ban=new Set(os.flatMap(o=>[...o]).filter(w=>!inAll(w)));
   ft.innerHTML=bagHTML(bagItems({kind:'q',html:[s.pre,...s.opts.map(x=>x.v)].join(' ')},ALLW,false).filter(x=>!ban.has(x.k)));sayBtns(ft)}
  const bn=st.querySelector('.qch .bun');
  $('#op').onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const ch=s.opts[+b.dataset.i].v,ok=ch===s.a;
   st.querySelectorAll('.opt').forEach(x=>{x.disabled=true;const v=s.opts[+x.dataset.i].v;if(v===s.a)x.classList.add('ok');else if(x===b)x.classList.add('no')});
   const first=!s.retry;if(first){total++;if(s.check)chkN++}
   markWord(p,s.a,ok,s.retry);noteRule(p,s.rid,ok,first);if(!ok||s.rid)save();
   if(ok){if(first){right++;if(s.check)chkR++}streakN++;SFX.ok();confetti(Math.min(50+streakN*10,120),b);b.classList.add('boom');mood(bn,streakN>=3?'dance':'happy');star(b);
    /* בתשובה נכונה לא חוזרים על המילה: רק עידוד, באנגלית ואז בעברית */
    const pr=cheer(streakN);
    $('#fb').innerHTML=`${cheerHTML(pr)}<div class="ex">${s.ex}</div>`}
   else{streakN=0;SFX.bad();mood(bn,'sad');const lost=first&&loseStar(p,b);if(lost)earned--;
    setTimeout(()=>AU.seq(s.after,400),500);
    $('#fb').innerHTML=`<div class="bad">כמעט! התשובה הנכונה בירוק.</div>${lost?LOST:''}<div class="ex">${s.ex}</div>${s.re?'<div class="again">נתרגל את זה שוב עוד מעט 💪</div>':''}`;
    if(s.re&&!requeued.has(s)){requeued.add(s);const copy={...s,retry:true,opts:shuf(s.opts)};steps.splice(Math.min(steps.length,k+3),0,copy)}}
   foot(s,true);$('#nx').focus({preventScroll:true});
   $('#fb').scrollIntoView({block:'nearest',behavior:'smooth'})}}
 function match(s){const big=shuf(s.pairs.map(x=>x[0])),small=shuf(s.pairs.map(x=>x[1]));let sel=null,left=s.pairs.length,miss=0;
  const hk=heKey(s.prompt),auto=hk&&!heard.has(hk)&&o.guided!==false;if(hk)heard.add(hk);
  st.innerHTML=`<div class="qhead"><span class="qch">${BUN('',p.color)}</span><div class="prompt">${s.prompt}${hk?sayHe(hk):''}</div></div><div class="match"><div class="mcol">${big.map(c=>`<button class="mt" data-b="${c}" dir="ltr">${c}</button>`).join('')}</div><div class="mcol">${small.map(c=>`<button class="mt" data-s="${c}" dir="ltr">${c}</button>`).join('')}</div></div><div class="fb" id="fb"></div>`;
  const bn=st.querySelector('.qch .bun');sayBtns(st);if(auto)setTimeout(()=>AU.say(hk),250);
  st.onclick=e=>{const b=e.target.closest('.mt');if(!b||b.classList.contains('done'))return;
   if(b.dataset.b){st.querySelectorAll('[data-b]').forEach(x=>x.classList.toggle('sel',x===b));sel=b.dataset.b;AU.say('letter:'+sel);return}
   if(!sel){b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);$('#fb').innerHTML='<div class="ex">קודם בוחרים אות גדולה, ואז את האות הקטנה שלה.</div>';return}
   const B=st.querySelector(`[data-b="${sel}"]`);
   if(b.dataset.s===sel.toLowerCase()){B.classList.remove('sel');B.classList.add('done');b.classList.add('done');SFX.ok();confetti(30,b);sel=null;left--;
    if(left===0){total++;if(!miss)right++;mood(bn,'dance');star(b,1);const pr=cheer();$('#fb').innerHTML=`${cheerHTML(pr)}<div class="ex">כל האותיות מחוברות!</div>`;ft.innerHTML=`<button class="btn big go" id="nx">הבא ←</button>`;$('#nx').onclick=next}}
   else{miss++;SFX.bad();b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);$('#fb').innerHTML=`<div class="ex">${E(b.dataset.s)} היא הקטנה של ${E(b.dataset.s.toUpperCase())}, לא של ${E(sel)}. נסו שוב!</div>`}}}
 show()}

/* ---------- עידוד: באנגלית ואז בעברית, על המסך ובקול ----------
   אחרי כל תשובה נכונה. ברצף של 3, 5, 10, 15, 20 (ואחר כך כל 5) יש משפט רצף מיוחד.
   lead: מה להשמיע קודם (למשל שם האות או המשפט שנבנה) */
let cheerBag=[];
/* הורדת כוכב על טעות: רק אם ההורה בחר בזה לילד הזה, ורק כשיש כוכבים */
const LOST='<div class="lost">⭐ ירד כוכב אחד. קוראים לאט ובעיון 🙂</div>';
function loseStar(p,el){if(!p||!p.penalty||p.parent||bal(p)<=0)return false;p.stars--;save();const s=$('#starN');if(s)s.textContent=bal(p);
 const c=$('#starChip');if(c){c.classList.remove('drop');void c.offsetWidth;c.classList.add('drop')}return true}
function nextCheer(){if(!cheerBag.length)cheerBag=shuf(C.CHEER);return cheerBag.pop()}
function streakPair(n){return C.STREAK[n]||(n>20&&n%5===0?C.STREAK.more:null)}
function cheer(n=0,lead=[]){const sp=streakPair(n),pair=sp||nextCheer();
 pop(pair,!!sp);if(sp){SFX.streak();cannons(2,40)}
 AU.seq([...lead,pair[0],'he:'+pair[1]],250);return pair}
function pop([en,he],big){document.querySelectorAll('.praise').forEach(e=>e.remove());const d=document.createElement('div');d.className='praise bi'+(big?' big':'');
 d.innerHTML=`<b dir="ltr">${esc(en)}</b><small>${esc(he)}</small>`;document.body.appendChild(d);setTimeout(()=>d.remove(),1700)}
const cheerHTML=([en,he])=>`<div class="good"><span dir="ltr" class="gen">${esc(en)}</span> <span class="ghe">${he}</span></div>`;

/* ---------- סוף יחידה: חגיגה ---------- */
function stars3(r){const f=r.total?r.right/r.total:1;return f>=.9?3:f>=.7?2:1}
function finishUnit(i,r,more0){const p=PR(),u=UNITS[i],st=stars3(r),was=p.done[u.id];
 /* פרופיל הבדיקה במעבר מהיר: בלי ציון ובלי חגיגה. ממשיכים מיד לשיעור הבא */
 if(p.parent&&p.quick!==false){if(!was)p.done[u.id]={date:today(),stars:3};save();const nu=UNITS.slice(i+1).find(x=>!skipU(p,x)),nm=uName;onBack=screenHome;ticking=false;document.body.classList.remove('inlesson');
  app.innerHTML=`<div class="screen win st3"><div class="wtop">${BUN('happy',p.color)}</div><h2>עברתם על ${nm(u)}</h2><p>${nu?'הבא בתור: '+nm(nu)+(stageOf(nu)!==stageOf(u)?', שלב '+stageOf(nu):''):'זה היה השיעור האחרון.'}</p><div class="row">${nu?`<button class="btn big" id="qnext">ל${nm(nu)} ←</button>`:''}<button class="btn big alt" id="home">הביתה</button></div></div>`;
  $('#home').onclick=screenHome;const qn=$('#qnext');if(qn)qn.onclick=()=>runUnit(UNITS.indexOf(nu));return}
 if(!was||was.stars<st)p.done[u.id]={date:was?was.date:today(),stars:Math.max(st,was?.stars||0)};if(p.early===u.id)p.early=null;if(!was&&!p.parent)lastPiece={sid:stageOf(u),i:UNITS.filter(x=>stageOf(x)===stageOf(u)).indexOf(u)};save();
 const nu=UNITS.slice(i+1).find(x=>!skipU(p,x)),T={ld:`סיימתם את יום אותיות ${u.n}!`,review:'סיימתם את החזרה!',summary:u.stage?'סיימתם את סיכום השבוע!':'סיימתם את סיכום האותיות!',lesson:'סיימתם את השיעור!'};
 celebrate(T[u.kind],st,r,`${more0?more0+'<br>':''}${r.chkN?`בבדיקה: ${r.chkR} מתוך ${r.chkN} נכונות.<br>`:''}${nu&&!was?`הבא בתור: <b>${uName(nu)}</b>. בינתיים אפשר לתרגל ולשחק!`:''}`)}
function finishPractice(r){celebrate('כל הכבוד על התרגול!',stars3(r),r,'')}
function celebrate(t,st,r,more){const p=PR();onBack=screenHome;ticking=false;document.body.classList.remove('inlesson');
 app.innerHTML=`<div class="screen win st${st}"><div class="rays"></div><div class="wtop">${BUN('dance',p.color)}${MEDAL(st)}</div><h2>${t}</h2><div class="stars3">${STAR.repeat(st)}${STAR0.repeat(3-st)}</div>
 <p class="big">${r.right} / ${r.total} נכונות · <span class="plus">${STAR}${r.earned<0?'−'+(-r.earned):'+'+r.earned}</span></p><p>${more}</p><p>היום תרגלתם <b>${minutesToday(p)}</b> מתוך ${goal(p)} דקות.</p>${lastPiece?`<button class="msnew" id="gomb">${puzHTML(p,lastPiece.sid,lastPiece.i,'mini')}<span>חלק חדש בפאזל של ${lastPiece.sid?'שלב '+lastPiece.sid:'שלב האותיות'}!</span></button>`:''}
 <div class="row"><button class="btn big" id="home">הביתה</button>${learnedWords(p).length?'<button class="btn big alt" id="prac">תרגול נוסף</button>':''}</div></div>`;
 SFX.win();cannons(st+1,70);if(st>=2)setTimeout(()=>fireworks(st*2),800);setTimeout(()=>{const pr=nextCheer();AU.seq([C.LESSON_END,'he:'+C.LESSON_END_HE,pr[0],'he:'+pr[1]],400)},600);
 const lp=lastPiece;lastPiece=null;$('#home').onclick=screenHome;const gm=$('#gomb');if(gm)gm.onclick=()=>{SFX.pop();screenBoard();pzView=lp.sid;screenBoard(true)};const pr=$('#prac');if(pr)pr.onclick=runPractice;
 const ns=p.parent?[]:newStickers(p);if(ns.length)setTimeout(()=>{if(document.querySelector('.screen.win'))stickerPop(ns[ns.length-1])},2200)}

/* =====================================================================
   משחקי חזרה לכל שלב: זוגות, בונים משפט, נכון או לא.
   רק מילים וכללים מהשיעורים שהילד כבר סיים בשלב.
   ===================================================================== */
function stageData(p,sid){if(sid===0){const lets=[...new Set(UNITS.filter(u=>u.kind==='ld'&&(DEV||p.unlockAll||p.done[u.id])).map(u=>u.D.letters).join(''))].join('');return lets.length?{ls:[],known:new Set(),words:[],sents:[],gram:[],lets,letters:true}:null}
 const ls=C.LESSONS.filter(l=>l.stage===sid&&(DEV||p.unlockAll||p.done['L'+l.id]));if(!ls.length)return null;
 const known=taughtUpTo(Math.max(...ls.map(l=>l.id)));
 const words=[...new Set(ls.flatMap(l=>[...l.words.new,...l.words.rev]))];
 const sents=ls.flatMap(l=>lessonSents(l).filter(x=>sentOK(x.en,known)));
 const gram=ls.filter(l=>l.gram).flatMap(l=>[...l.gram.p,...l.gram.c].map(it=>({...it,tag:l.gram.title})));
 const lets=ls.map(l=>l.letters||'').join('');
 return{ls,known,words,sents,gram,lets}}
/* ---------- הסרט של סוף השלב: פרס על תרגול ---------- */
const mvNeed=p=>p.mvMin||20;
function mvBase(p,sid){p.mvBase=p.mvBase||{};if(p.mvBase[sid]==null)p.mvBase[sid]=p.pracT||0}
/* מצב הסרט: none (אין סרט לשלב), wait (עוד לא סיימו את השלב או את הסיפור), prog (מתרגלים), open */
function mvState(p,sid){const M=(C.MOVIES||{})[sid];if(!M)return {s:'none'};if((p.mv||{})[sid]||p.unlockAll||DEV)return {s:'open',M};
 if(!stageDone(p,sid)||!(p.story||{})[sid])return {s:'wait',M};mvBase(p,sid);const got=Math.floor(((p.pracT||0)-p.mvBase[sid])/60),need=mvNeed(p);
 if(got>=need){p.mv=p.mv||{};p.mv[sid]=today();save();return {s:'open',M,fresh:1}}return {s:'prog',M,got,need}}
function mvCard(p,sid){const m=mvState(p,sid);if(m.s==='none')return '';
 if(m.s==='open')return `<button class="mvc open" id="mvgo"><img src="${m.M.poster}" alt=""><span class="mvt"><b>🎬 ${m.M.t}</b><small>${m.fresh?'הסרט נפתח! עבדתם קשה, מגיע לכם.':'נוגעים כדי לצפות'}</small></span><span class="mvplay">▶</span></button>`;
 if(m.s==='wait')return `<div class="mvc lock"><span class="mvl">🔒</span><span class="mvt"><b>🎬 ${m.M.t}</b><small>הסרט נפתח אחרי שמסיימים את שלב ${sid}, קוראים את הסיפור של שושו, ומתרגלים ${mvNeed(p)} דקות.</small></span></div>`;
 const f=Math.min(1,m.got/m.need);return `<div class="mvc prog"><span class="mvl">🎬</span><span class="mvt"><b>${m.M.t}</b><small>עוד <b>${m.need-m.got}</b> דקות של משחקים ותרגול, והסרט נפתח!</small><span class="mvbar"><i style="width:${Math.round(f*100)}%"></i></span></span></div>`}
function screenMovie(sid){const M=C.MOVIES[sid];ticking=false;pracOn=false;AU.stop();onBack=()=>screenGames(sid);
 app.innerHTML=`<div class="screen movie"><header class="gtop"><button class="back" id="bk" aria-label="חזרה">→</button><div><span class="snum">שלב ${sid}</span><h2>${M.t}</h2></div></header><video id="mv" src="${M.src}" poster="${M.poster}" controls playsinline preload="metadata"></video><p class="gsub">אין אינטרנט? הסרט צריך חיבור כדי להתנגן.</p></div>`;
 const v=$('#mv');v.play().catch(()=>{});app.onclick=e=>{if(e.target.closest('#bk')){v.pause();screenGames(sid)}}}
function screenGames(sid){const p=PR(),d=stageData(p,sid),S=STAGES.find(x=>x.id===sid);onBack=()=>gBack();ticking=false;pracOn=false;AU.stop();document.body.classList.remove('inlesson');
 if(!d)return screenHome();
 const GI={mem:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="5" y="7" width="14" height="19" rx="3" transform="rotate(-8 12 16)"/><rect x="13" y="6" width="14" height="19" rx="3" transform="rotate(8 20 15)" fill="#fffdf8"/><path d="M20 12.5l1.3 2.6 2.7.4-2 1.9.5 2.7-2.5-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z" fill="currentColor" stroke="none"/></svg>',build:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="4" y="9" width="9" height="9" rx="2"/><rect x="16" y="9" width="12" height="9" rx="2"/><path d="M6 23h20" stroke-linecap="round" stroke-dasharray="3 3"/></svg>',write:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 25l2-6L21 7l4 4-12 12z"/><path d="M18 10l4 4"/><path d="M5 28h22" stroke-dasharray="2 3"/></svg>',tf:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="11"/><path d="M11 16.5l3.5 3.5 6.5-7"/></svg>'};
 const G=[['write',GI.write,'כותבים אותיות','בוחרים אות, רואים איך כותבים אותה, ומנסים לבד',d.lets.length>0],['spell',GI.write,'כותבים מילים','שומעים מילה וכותבים אותה באצבע, אות בכל תיבה',!d.letters&&spellWords(d).length>=3],['lmem',GI.mem,'אות גדולה ואות קטנה','הופכים קלפים ומוצאים כל אות גדולה ואת האות הקטנה שלה',!!d.letters&&d.lets.length>=3],['mem',GI.mem,'זוגות','הופכים קלפים ומוצאים תמונה והמילה שלה',d.words.length>=3],['build',GI.build,'בונים משפט','מסדרים את המילים למשפט נכון',d.sents.length>=2],['tf',GI.tf,'נכון או לא?','האם המילה או המשפט מתאימים לתמונה?',d.words.length>=3]];
 app.innerHTML=`<div class="screen games"><header class="gtop"><button class="back" id="bk" aria-label="חזרה">→</button><div><span class="snum">${sid?'שלב '+sid+' · '+S.name:'שלב האותיות'}</span><h2>משחקי חזרה</h2></div>${helpBtn('games')}</header>
 <p class="gsub">${d.letters?`משחקים עם האותיות שכבר למדתם: <b>${d.lets.length}</b> אותיות.`:`משחקים רק עם מה שכבר למדתם: <b>${d.words.length}</b> מילים ${d.ls.length===1?'וכלל אחד':'ו־<b>'+d.ls.length+'</b> כללים'}.`}</p>
 ${mvCard(p,sid)}<div class="glist">${G.filter(g=>g[4]).map(([id,ic,t,ab])=>`<button class="gcard" data-game="${id}"><span class="gic">${ic}</span><span class="gtx"><b>${t}</b><small>${ab}</small></span></button>`).join('')}</div>${navBar("games")}</div>`;
 autoHelp('games');if($('.mvc.open')&&(p.mv||{})[sid]===today()&&!(p.mvSeen||{})[sid]){p.mvSeen=p.mvSeen||{};p.mvSeen[sid]=1;save();SFX.win();cannons(2,40)}
 app.onclick=e=>{if(navClick(e))return;if(e.target.closest('#bk'))return gBack();if(e.target.closest('#mvgo')){SFX.pop();return screenMovie(sid)}const g=e.target.closest('[data-game]');if(g){SFX.pop();({write:gameWrite,spell:gameSpell,lmem:gameLMem,mem:gameMem,build:gameBuild,tf:gameTF})[g.dataset.game](sid)}}}
function gameShell(title,sid){const p=PR();onBack=()=>{const q=document.getElementById('quit');if(q)q.click()};ticking=true;pracOn=true;document.body.classList.add('inlesson');app.onclick=null;
 app.innerHTML=`<div class="screen lesson game"><header class="ltop"><button class="x" id="quit" aria-label="יציאה">✕</button><div class="bar"><i id="barI"></i></div><span class="chip" id="starChip">${STAR}<b id="starN">${bal(p)}</b></span></header><div class="ltitle">${title}</div><main class="stage1 in" id="st"></main><footer class="lfoot" id="ft"></footer></div>`;
 $('#quit').onclick=()=>ask({q:'לצאת מהמשחק?',sub:'אפשר לחזור לשחק מתי שרוצים.',stay:'ממשיכים לשחק',go:'יוצאים',onGo:()=>screenGames(sid)});
 const G={st:$('#st'),ft:$('#ft'),p,earned:0,
  bar(f){$('#barI').style.width=(100*f)+'%'},
  lose(el){if(!loseStar(p,el))return '';G.earned--;return LOST},
  star(el){p.stars++;G.earned++;save();flyStar(el,$('#starChip'));setTimeout(()=>{const s=$('#starN');if(s)s.textContent=bal(p)},800)},
  says(root){root.querySelectorAll('[data-say]').forEach(b=>b.onclick=e=>{e.stopPropagation();b.classList.add('pulse');setTimeout(()=>b.classList.remove('pulse'),600);AU.say(b.dataset.say)})},
  foot(items,label,fn){G.ft.innerHTML=`${bagHTML(items)}${label?`<button class="btn big go" id="nx">${label}</button>`:''}`;G.says(G.ft);if(label){$('#nx').onclick=()=>{AU.stop();fn()}}},
  head(prompt){const hk=heKey(prompt);if(hk)setTimeout(()=>{const b=G.st.querySelector('.psay');if(b)b.onclick=e=>{e.stopPropagation();AU.say(hk)};heOnce(hk)},0);
   return `<div class="qhead"><span class="qch">${BUN('',p.color)}</span><div class="prompt">${prompt}${hk?sayHe(hk):''}</div></div>`},
  bn(){return G.st.querySelector('.qch .bun')}};
 return G}
const wItem=w=>({k:w,en:w,he:W[w].he,e:W[w].e});
function gameWin(t,st,line,earned,sid,again){const p=PR();onBack=()=>screenGames(sid);ticking=false;document.body.classList.remove('inlesson');
 app.innerHTML=`<div class="screen win st${st}"><div class="rays"></div><div class="wtop">${BUN('dance',p.color)}${MEDAL(st)}</div><h2>${t}</h2><div class="stars3">${STAR.repeat(st)}${STAR0.repeat(3-st)}</div>
 <p class="big">${line} · <span class="plus">${STAR}+${earned}</span></p><p>היום תרגלתם <b>${minutesToday(p)}</b> מתוך ${goal(p)} דקות.</p>
 <div class="row"><button class="btn big" id="again">עוד סיבוב</button><button class="btn big alt" id="gback">למשחקים</button></div></div>`;
 SFX.win();cannons(st+1,60);setTimeout(()=>{const pr=nextCheer();AU.seq([pr[0],'he:'+pr[1]],400)},600);
 $('#again').onclick=again;$('#gback').onclick=()=>screenGames(sid)}

/* ---------- ההוראות בעברית ----------
   heard: אילו הוראות כבר הוקראו בשיעור הזה, כדי לא לחזור עליהן כל שאלה */
const heard=new Set(),HE=new Set(C.HE_SAY);
const heKey=t=>{const x=String(t).replace(/<small[^>]*>.*?<\/small>/g,'').replace(/<[^>]+>/g,'').trim(),y=x.split(':')[0].trim();
 for(const z of [x,y])if(HE.has(z)&&AU.has('he:'+z))return 'he:'+z;return null};
const sayHe=k=>`<button class="psay" data-say="${esc(k)}" aria-label="להקשיב להוראה">${SPK}</button>`;
const TR1='he:מתחילים בנקודה הירוקה, ועוברים עם האצבע על הנקודות.',TR2='he:מתחילים שוב בנקודה הירוקה',FR1='he:כותבים לבד עם האצבע, בין הקווים, כמו בדוגמה.';
function heOnce(k,q){if(!q&&AU.has(k)&&!heard.has(k)){heard.add(k);AU.say(k)}}

/* ---------- כתיבת אות: מילוי נקודות (עם הדגמה) או כתיבה חופשית ----------
   o: st, ft, p, c (האות), mode, star(el), label (הכפתור בסוף), next(), score(ok,first) */
function writeStep(o){const {st,ft,p,c}=o,up=c===c.toUpperCase(),nm=`${E(c)} ${up?'גדולה':'קטנה'}`,n=WR.ST[c].length;
 const go=()=>{ft.innerHTML=`<button class="btn big go" id="nx">${o.label}</button>`;$('#nx').onclick=()=>{AU.stop();o.next()};$('#nx').focus({preventScroll:true})};
 const head=t=>`<div class="qhead"><span class="qch">${BUN('',p.color)}</span><div class="prompt">${o.mode==='trace'?'כותבים':'כותבים לבד'} את האות ${nm}<small class="wsub" id="wsub">${t}</small></div></div>`;
 const sub=t=>{const x=$('#wsub');if(x)x.textContent=t};ft.innerHTML='';
 if(o.mode==='trace'){st.innerHTML=`${head('קודם מסתכלים איך כותבים אותה')}<div class="wwrap"><div class="wpad" id="wpad"></div><button class="btn sm alt wre" id="wre">▶ להראות שוב</button></div><div class="fb" id="fb"></div>`;
  const bn=st.querySelector('.qch .bun');let miss=0;
  const ctl=WR.trace($('#wpad'),c,{
   ready(){sub(n>1?`קו 1 מתוך ${n}: מתחילים בנקודה הירוקה ועוברים על הנקודות`:'מתחילים בנקודה הירוקה ועוברים עם האצבע על הנקודות');heOnce(TR1,o.quiet)},
   step(k){if(k>0){sub(`קו ${k+1} מתוך ${n}: מתחילים שוב בנקודה הירוקה`);heOnce(TR2,o.quiet)}},
   stroke(){SFX.pop()},
   miss(){if(++miss%2)$('#fb').innerHTML='<div class="ex">מתחילים בנקודה הירוקה, וממשיכים מנקודה לנקודה לפי הסדר.</div>'},
   done(){SFX.ok();confetti(50,$('#wpad'));mood(bn,'happy');o.star($('#wpad'));o.score(true,true);const pr=cheer(0,['letter:'+c.toUpperCase()]);sub('');
    $('#fb').innerHTML=`${cheerHTML(pr)}<div class="ex">כתבתם את האות ${nm}${n>1?` ב־${n} קווים, לפי הסדר`:' בקו אחד'}.</div>`;$('#wre').remove();go()}});
  $('#wre').onclick=()=>{$('#fb').innerHTML='';ctl.replay()};if(DEV)window.__wr=ctl;return}
 const U=c.toUpperCase(),hw=o.mode==='hear',hk='he:'+GUIDE.hearWrite;
 if(hw){st.innerHTML=`<div class="qhead"><span class="qch">${BUN('',p.color)}</span><div class="prompt">${GUIDE.hearWrite}${AU.has(hk)?sayHe(hk):''}<small class="wsub">כותבים אות <b>${up?'גדולה':'קטנה'}</b>. לא זוכרים? נוגעים ברמז</small></div></div><div class="wfree"><div class="wex wexh" id="wex"><button class="hearbig" data-say="letter:${U}" aria-label="להקשיב שוב">${SPK}</button><button class="btn sm alt" id="whint">רמז 💡</button></div><div class="wpad" id="wpad"></div></div><div class="fb" id="fb"></div>`;
  sayBtns(st);const ps=st.querySelector('.psay');if(ps)ps.onclick=e=>{e.stopPropagation();AU.seq([hk,'letter:'+U],400)};
  $('#whint').onclick=()=>{$('#wex').classList.remove('wexh');$('#wex').innerHTML=`${WR.guideSVG(c)}<small>רמז</small><button class="hearbig hs" data-say="letter:${U}" aria-label="להקשיב שוב">${SPK}</button>`;sayBtns($('#wex'));SFX.pop()};
  setTimeout(()=>{if(!o.quiet&&AU.has(hk)&&!heard.has(hk)){heard.add(hk);AU.seq([hk,'letter:'+U],400)}else AU.say('letter:'+U)},250)}
 else st.innerHTML=`${head('כותבים עם האצבע בין הקווים, כמו בדוגמה')}<div class="wfree"><div class="wex">${WR.guideSVG(c)}<small>דוגמה</small></div><div class="wpad" id="wpad"></div></div><div class="fb" id="fb"></div>`;
 const bn=st.querySelector('.qch .bun'),ctl=WR.free($('#wpad'),c);let tries=0;if(DEV)window.__wr=ctl;if(!hw)heOnce(FR1,o.quiet);
 const tools=()=>{ft.innerHTML=`<div class="wtools"><button class="btn big alt" id="wclr">מוחקים</button><button class="btn big go" id="wchk">בודקים ✓</button></div>`;$('#wclr').onclick=()=>{ctl.clear();$('#fb').innerHTML=''};$('#wchk').onclick=chk};
 function chk(){if(ctl.empty()){$('#fb').innerHTML='<div class="ex">קודם כותבים את האות עם האצבע בתוך המסגרת.</div>';return}
  const r=ctl.check();tries++;ctl.show();
  if(r.ok){SFX.ok();confetti(60,$('#wpad'));mood(bn,'dance');o.star($('#wpad'));o.score(true,tries===1);const pr=cheer(0,['letter:'+c.toUpperCase()]);
   $('#fb').innerHTML=`${cheerHTML(pr)}<div class="ex">${hw?'שמעתם וכתבתם':'כתבתם לבד'} את האות ${nm}! בירוק רואים את האות מעל מה שכתבתם.</div>`;go()}
  else{SFX.bad();mood(bn,'sad');if(tries===1)o.score(false,true);
   $('#fb').innerHTML=`<div class="bad">כמעט!</div><div class="ex">${r.why}</div>`;
   ft.innerHTML=`<div class="wtools"><button class="btn big alt" id="wag">עוד ניסיון</button><button class="btn big go" id="nx">${o.label}</button></div>`;
   $('#wag').onclick=()=>{ctl.clear();$('#fb').innerHTML='';tools()};$('#nx').onclick=()=>{AU.stop();o.next()}}
  $('#fb').scrollIntoView({block:'nearest',behavior:'smooth'})}
 tools()}

/* ---------- כותבים מילה ומשפט ----------
   mode: copy (מעתיקים מילה שרואים), hear (שומעים וכותבים לבד), keys (מקלידים במקלדת של האפליקציה).
   בכתיבה ביד יש תיבה לכל אות, כדי שהבדיקה של כל אות תהיה מדויקת ומספר התיבות יהיה רמז.
   o: st, ft, p, w, mode, e (אימוג'י), he (פירוש), tip, given (האות הראשונה כבר כתובה), kb ('abc' מקלדת קטנה, 'all' כל האותיות), star, label, next, score */
const SAMEC='cosvwxz',RIV=[...'abcdefghijklmnopqrstuvwxyz'];
const spellOK=w=>/^[a-z]{2,6}$/.test(w);
/* אותיות שהבדיקה לא קיבלה: נשמרות בטלפון (20 האחרונות), כדי שההורים יוכלו להעתיק ולשלוח אותן לשיפור הבדיקה */
const wrLog=(w,c,r,st)=>{try{const L=JSON.parse(localStorage.getItem('ea-wrlog')||'[]');L.push({w,c,like:r.like||'',d:+(r.dT||0).toFixed(3),b:+(r.bd||0).toFixed(3),st});localStorage.setItem('ea-wrlog',JSON.stringify(L.slice(-20)))}catch(e){}};
const wrLogN=()=>{try{return JSON.parse(localStorage.getItem('ea-wrlog')||'[]').length}catch(e){return 0}};
function spellStep(o){const {st,ft,p,w}=o,M=o.mode,sent=/\s/.test(w),hw=M!=='keys';
 const go=()=>{ft.innerHTML=`<button class="btn big go" id="nx">${o.label}</button>`;$('#nx').onclick=()=>{AU.stop();o.next()};$('#nx').focus({preventScroll:true})};
 const title=M==='copy'?'מעתיקים את המילה':M==='hear'?'שומעים וכותבים את המילה':sent?'שומעים ומקלידים את המשפט':'שומעים ומקלידים את המילה';
 const sub=M==='copy'?'כותבים כל אות בתיבה שלה, כמו במילה למעלה':M==='hear'?'כותבים אות אחת בכל תיבה. מספר התיבות הוא מספר האותיות':'נוגעים באותיות שבמקלדת, לפי הסדר';
 const top=M==='copy'?`<div class="spw"><span class="emo lg">${o.e||''}</span><span class="spword" dir="ltr">${esc(w)}</span><button class="hearbig hs" data-say="${esc(w)}" aria-label="להקשיב">${SPK}</button></div>`
  :`<div class="spw"><button class="hearbig" data-say="${esc(w)}" aria-label="להקשיב שוב">${SPK}</button><span class="emo lg">${o.e||''}</span>${o.he?`<span class="sphe">${o.he}</span>`:''}${M==='hear'?'<button class="btn sm alt" id="sph">רמז 💡</button>':''}</div>`;
 st.innerHTML=`<div class="qhead"><span class="qch">${BUN('',p.color)}</span><div class="prompt">${title}<small class="wsub">${sub}</small></div></div>${top}${o.tip?`<div class="sptip">💡 ${o.tip}</div>`:''}<div class="sprow" id="sprow" dir="ltr"></div>${hw?'':'<div class="kb" id="kb" dir="ltr"></div>'}<div class="fb" id="fb"></div>`;
 sayBtns(st);const bn=st.querySelector('.qch .bun'),row=$('#sprow');let tries=0,first=true;
 /* ההוראה בעברית בפעם הראשונה (ועוד האות הראשונה והרמז, אם יש), ואחר כך המילה */
 const SP=GUIDE.spell,hk='he:'+SP[M==='keys'?(sent?'keysSent':'keys'):M],lead=[hk,...(o.given?['he:'+SP.given]:[]),...(o.tip?['he:'+SP.tip]:[])].filter(k=>AU.has(k)),hs=k=>{if(AU.has('he:'+k))AU.say('he:'+k)};
 if(o.given)st.querySelector('.wsub').textContent+='. '+SP.given;
 setTimeout(()=>{if(!o.quiet&&lead.length&&!heard.has(hk)){heard.add(hk);AU.seq([...lead,w],400)}else AU.say(w)},300);
 const win=()=>{SFX.ok();confetti(60,row);mood(bn,'dance');o.star(row);if(first)o.score(true,true);first=false;const pr=cheer(0,[w]);
  $('#fb').innerHTML=`${cheerHTML(pr)}<div class="ex">${M==='copy'?'העתקתם':M==='hear'?'כתבתם לבד':'הקלדתם'} ${sent?'את המשפט':'את המילה'} ${E(w)}${o.he?' = '+o.he.replace(/[.!?]$/,''):''}.</div>`;go();$('#fb').scrollIntoView({block:'nearest',behavior:'smooth'})};
 const fail=t=>{SFX.bad();mood(bn,'sad');if(first)o.score(false,true);first=false;tries++;$('#fb').innerHTML=`<div class="bad">כמעט!</div><div class="ex">${t}</div>`;$('#fb').scrollIntoView({block:'nearest',behavior:'smooth'})};
 if(hw){/* ---- כתיבה ביד: תיבה לכל אות ---- */
  const L=[...w],pads=L.map((c,i)=>{const b=document.createElement('div');b.className='spad';row.appendChild(b);const ctl=WR.free(b,c,SAMEC.includes(c)?[c.toUpperCase()]:[],RIV);ctl.on({ink(){last=i;$('#fb').innerHTML=''}});return{b,c,ctl,ok:false}});
  let last=-1;row.style.setProperty('--n',L.length);
  if(o.given){pads[0].ctl.auto();pads[0].ok=true;pads[0].b.classList.add('given','good')}
  if(DEV)window.__sp=pads;
  const tools=()=>{ft.innerHTML=`<div class="wtools"><button class="btn big alt" id="spc">מוחקים</button><button class="btn big go" id="spk">בודקים ✓</button></div>`;
   $('#spc').onclick=()=>{const x=pads[last]&&!pads[last].ok?pads[last]:[...pads].reverse().find(x=>!x.ok&&!x.ctl.empty());if(x)x.ctl.clear();$('#fb').innerHTML=''};
   if($('#sph'))$('#sph').onclick=()=>{const x=pads.find(x=>!x.ok);if(x){x.ctl.hint();SFX.pop();$('#fb').innerHTML=`<div class="ex">${SP.hint}</div>`;hs('hint')}};
   $('#spk').onclick=chk};
  function chk(){const todo=pads.filter(x=>!x.ok);if(todo.some(x=>x.ctl.empty())){$('#fb').innerHTML=`<div class="ex">${SP.empty}</div>`;hs('empty');return}
   const bad=[];todo.forEach(x=>{const r=x.ctl.check();x.ok=r.ok;x.b.classList.toggle('good',r.ok);x.b.classList.toggle('bad',!r.ok);if(!r.ok){wrLog(w,x.c,r,x.ctl.strokes());x.ctl.show();bad.push(x)}});
   if(!bad.length)return win();
   const bk=bad.length===1?'bad1':'badN';fail(`${SP[bk].replace(/\.$/,'')}: ${bad.map(x=>E(x.c)).join(', ')}.`);hs(bk);
   /* ממשיכים רק אחרי שמתקנים. אחרי שלוש פעמים אפשר גם לדלג, כדי שאות שהבדיקה לא מזהה לא תתקע את הילד */
   ft.innerHTML=`<div class="wtools"><button class="btn big go" id="spa">מתקנים</button>${tries>=3?`<button class="btn big alt" id="nx">${o.label}</button>`:''}</div>`;
   $('#spa').onclick=()=>{bad.forEach(x=>x.ctl.clear());$('#fb').innerHTML='';tools()};if($('#nx'))$('#nx').onclick=()=>{AU.stop();o.next()}}
  tools();return}
 /* ---- מקלדת: תיבה לכל אות, מילים מופרדות ברווח, וסימנים כבר כתובים ---- */
 const slots=[];if(sent)row.classList.add('sent');w.split(' ').forEach(tok=>{const g=document.createElement('span');g.className='sword';row.appendChild(g);
  [...tok].forEach(ch=>{const s=document.createElement('span');if(/[A-Za-z]/.test(ch)){s.className='kslot';slots.push({s,ch,v:''})}else{s.className='sfix';s.textContent=ch}g.appendChild(s)})});
 const lw=[...new Set(w.toLowerCase().replace(/[^a-z]/g,''))];
 const rows=o.kb==='all'?['qwertyuiop','asdfghjkl','zxcvbnm']:(()=>{const ex=shuf([...'abcdefghijklmnopqrstuvwxyz'].filter(c=>!lw.includes(c))).slice(0,Math.max(3,Math.min(6,12-lw.length))),all=[...lw,...ex].sort(),h=Math.ceil(all.length/2);return all.length>7?[all.slice(0,h).join(''),all.slice(h).join('')]:[all.join('')]})();
 const kb=$('#kb');/* כפתור המחיקה בסוף השורה האחרונה, כדי שהמקלדת לא תהיה גבוהה מדי */
 kb.innerHTML=rows.map((r,i)=>`<div class="kr">${[...r].map(c=>`<button class="key" data-k="${c}">${c}</button>`).join('')}${i===rows.length-1?'<button class="key del" data-k="del" aria-label="מוחקים אות">⌫</button>':''}</div>`).join('');
 const cur=()=>slots.findIndex(x=>!x.v),paint=()=>{const k=cur();slots.forEach((x,i)=>{x.s.textContent=x.v?(x.ch===x.ch.toUpperCase()?x.v.toUpperCase():x.v):'';x.s.classList.toggle('cur',i===k)})};
 let locked=false;
 kb.onclick=e=>{const b=e.target.closest('[data-k]');if(!b||locked)return;const k=b.dataset.k;$('#fb').innerHTML='';
  if(k==='del'){const i=[...slots].reverse().findIndex(x=>x.v&&!x.ok);if(i>=0){const x=slots[slots.length-1-i];x.v='';x.s.classList.remove('bad')}SFX.pop();return paint()}
  const i=cur();if(i<0)return;slots[i].v=k;slots[i].s.classList.remove('bad');AU.say('letter:'+k.toUpperCase());paint();if(cur()<0)setTimeout(chk,350)};
 function chk(){const bad=slots.filter(x=>x.v!==x.ch.toLowerCase());slots.forEach(x=>{x.ok=!bad.includes(x);x.s.classList.toggle('good',x.ok);x.s.classList.toggle('bad',!x.ok)});
  if(!bad.length){locked=true;kb.remove();return win()}
  fail(SP[bad.length===1?'kbad1':'kbadN']);hs(bad.length===1?'kbad1':'kbadN');
  ft.innerHTML=`<div class="wtools"><button class="btn big go" id="spa">מתקנים</button></div>`;locked=true;
  $('#spa').onclick=()=>{locked=false;bad.forEach(x=>{x.v='';x.s.classList.remove('bad')});$('#fb').innerHTML='';paint();ft.innerHTML='';AU.say(w)};
  if(tries>=2){bad.forEach(x=>{x.v=x.ch.toLowerCase()});paint();$('#fb').innerHTML+=`<div class="ex">כך כותבים: ${E(w)}</div>`;ft.innerHTML=`<button class="btn big go" id="nx">${o.label}</button>`;$('#nx').onclick=()=>{AU.stop();o.next()}}}
 paint()}

/* כותבים אותיות: בוחרים אות, ואז הדגמה, נקודות וכתיבה לבד, בגדולה ובקטנה */
function gameWrite(sid){const d=stageData(PR(),sid),G=gameShell('כותבים אותיות',sid),lets=[...d.lets],did=new Set();
 function grid(){G.bar(did.size/lets.length);G.st.className='stage1 in';
  G.st.innerHTML=`${G.head('בוחרים אות ומתרגלים לכתוב אותה')}<div class="wgrid" dir="ltr">${lets.map(c=>`<button class="wg${did.has(c)?' ok':''}" data-c="${c}" dir="ltr">${c}${c.toLowerCase()}</button>`).join('')}</div>`;
  G.foot([],did.size?'סיימתי!':'',()=>{const n=did.size;gameWin('כל הכבוד על הכתיבה!',n>=4?3:n>=2?2:1,`תרגלתם ${n} ${n===1?'אות':'אותיות'}`,G.earned,sid,()=>gameWrite(sid))});
  G.st.onclick=e=>{const b=e.target.closest('[data-c]');if(b){G.st.onclick=null;SFX.pop();one(b.dataset.c)}}}
 function one(c){const list=[['trace',c],['trace',c.toLowerCase()],['free',c],['free',c.toLowerCase()]];let i=0;
  const nx=()=>{if(i>=list.length){did.add(c);return grid()}const [m,x]=list[i++];G.st.className='stage1';void G.st.offsetWidth;G.st.className='stage1 in';
   writeStep({st:G.st,ft:G.ft,p:G.p,c:x,mode:m,star:G.star,label:i>=list.length?'לאותיות':'הבא ←',next:nx,score(){}})};nx()}
 grid()}

/* כותבים מילים: שש מילים מהשלב, כותבים כל אות בתיבה שלה. בשלב הראשון מעתיקים, ואחר כך שתי מילים מעתיקים וארבע שומעים וכותבים */
const spellWords=d=>shuf([...new Set([...d.ls.flatMap(l=>l.vwords||[]),...d.words])].filter(w=>spellOK(w)&&W[w]&&AU.has(w)));
function gameSpell(sid){const d=stageData(PR(),sid),G=gameShell('כותבים מילים',sid),ws=spellWords(d).slice(0,6);let i=0,right=0;
 const nx=()=>{if(i>=ws.length){const n=ws.length;return gameWin('כל הכבוד על הכתיבה!',right>=n-1?3:right>=n/2?2:1,`כתבתם נכון בפעם הראשונה ${right} מתוך ${n} מילים`,G.earned,sid,()=>gameSpell(sid))}
  const w=ws[i++],M=sid===1||i<=2?'copy':'hear';G.bar((i-1)/ws.length);G.st.className='stage1';void G.st.offsetWidth;G.st.className='stage1 in';
  spellStep({st:G.st,ft:G.ft,p:G.p,w,mode:M,e:W[w].e,he:W[w].he,star:G.star,label:i>=ws.length?'סיימתי!':'הבא ←',next:nx,score(ok,first){if(first&&ok)right++}})};
 nx()}

/* זוגות של אותיות: קלף אות גדולה וקלף האות הקטנה שלה */
function gameLMem(sid){const d=stageData(PR(),sid),G=gameShell('אות גדולה ואות קטנה',sid);
 const ls=shuf([...d.lets]).slice(0,6),cards=shuf([...ls.map(c=>({c,t:'u'})),...ls.map(c=>({c,t:'l'}))]);
 let open=[],found=0,moves=0,lock=false;
 G.st.innerHTML=`${G.head('הופכים שני קלפים: אות גדולה והאות הקטנה שלה')}<div class="mem">${cards.map((c,i)=>`<button class="mc" data-i="${i}" aria-label="קלף"><span class="cb">?</span><span class="cf"><b dir="ltr" class="lmc">${c.t==='u'?c.c:c.c.toLowerCase()}</b></span></button>`).join('')}</div><div class="fb" id="fb"></div>`;
 G.bar(0);
 G.st.onclick=e=>{const b=e.target.closest('.mc');if(!b||lock||b.classList.contains('up'))return;const c=cards[+b.dataset.i];b.classList.add('up');AU.say('letter:'+c.c);open.push([b,c]);
  if(open.length<2)return;moves++;const [[b1,c1],[b2,c2]]=open;open=[];const bn=G.bn();
  if(c1.c===c2.c&&c1.t!==c2.t){b1.classList.add('ok');b2.classList.add('ok');found++;SFX.ok();confetti(40,b2);mood(bn,'happy');G.star(b2);
   $('#fb').innerHTML=`<div class="ex">זוג! ${E(c1.c)} גדולה ו־${E(c1.c.toLowerCase())} קטנה.</div>`;G.bar(found/ls.length);
   const done=found===ls.length,st=moves<=ls.length*1.5?3:moves<=ls.length*2.2?2:1;
   G.foot([],done?'סיימתי!':'',()=>gameWin('מצאתם את כל הזוגות!',st,`${ls.length} זוגות ב־${moves} ניסיונות`,G.earned,sid,()=>gameLMem(sid)));
   if(done)mood(bn,'dance')}
  else{lock=true;SFX.bad();mood(bn,'sad');
   $('#fb').innerHTML=`<div class="ex">${c1.c===c2.c?'צריך אות גדולה אחת ואות קטנה אחת.':`${E(c1.t==='u'?c1.c:c1.c.toLowerCase())} ו־${E(c2.t==='u'?c2.c:c2.c.toLowerCase())} הן אותיות שונות. זה לא זוג.`}</div>`;
   setTimeout(()=>{b1.classList.remove('up');b2.classList.remove('up');lock=false},1100)}}}
/* זוגות: קלף תמונה וקלף מילה */
function gameMem(sid){const d=stageData(PR(),sid),G=gameShell('זוגות',sid);
 const ws=shuf(d.words).slice(0,6),cards=shuf([...ws.map(w=>({w,t:'p'})),...ws.map(w=>({w,t:'w'}))]);
 let open=[],found=0,moves=0,lock=false;const got=[];
 G.st.innerHTML=`${G.head('הופכים שני קלפים: תמונה והמילה שלה')}<div class="mem">${cards.map((c,i)=>`<button class="mc" data-i="${i}" aria-label="קלף"><span class="cb">?</span><span class="cf">${c.t==='p'?`<span class="emo">${W[c.w].e}</span>`:`<b dir="ltr">${c.w}</b>`}</span></button>`).join('')}</div><div class="fb" id="fb"></div>`;
 G.bar(0);
 G.st.onclick=e=>{const b=e.target.closest('.mc');if(!b||lock||b.classList.contains('up'))return;const c=cards[+b.dataset.i];b.classList.add('up');if(c.t==='w')AU.say(c.w);else SFX.pop();open.push([b,c]);
  if(open.length<2)return;moves++;const [[b1,c1],[b2,c2]]=open;open=[];const bn=G.bn();
  if(c1.w===c2.w){b1.classList.add('ok');b2.classList.add('ok');found++;got.unshift(c1.w);SFX.ok();confetti(40,b2);mood(bn,'happy');G.star(b2);
   $('#fb').innerHTML=`<div class="ex">זוג! ${W[c1.w].e} = ${E(c1.w)} (${W[c1.w].he})</div>`;G.bar(found/ws.length);
   const done=found===ws.length,st=moves<=ws.length*1.5?3:moves<=ws.length*2.2?2:1;
   G.foot([],done?'סיימתי!':'',()=>gameWin('מצאתם את כל הזוגות!',st,`${ws.length} זוגות ב־${moves} ניסיונות`,G.earned,sid,()=>gameMem(sid)));
   if(done)mood(bn,'dance')}
  else{lock=true;SFX.bad();mood(bn,'sad');
   const pw=c1.t==='w'?c1:c2.t==='w'?c2:null,pp=c1.t==='p'?c1:c2.t==='p'?c2:null;
   $('#fb').innerHTML=`<div class="ex">${pw&&pp?`${E(pw.w)} זה ${W[pw.w].he}, ובתמונה ${W[pp.w].e} יש ${W[pp.w].he}. זה לא זוג.`:'זוג הוא תמונה אחת ומילה אחת שמתאימות.'}</div>`;
   setTimeout(()=>{b1.classList.remove('up');b2.classList.remove('up');lock=false},1100)}}}

/* בונים משפט: מקישים על המילים לפי הסדר */
function buildHint(toks,pos){const x=toks[pos],prev=toks[pos-1],c=x.replace(/[.!?,]/g,'');
 if(pos===0)return /^[A-Z]/.test(x)?'משפט באנגלית מתחיל באות גדולה. חפשו את המילה שמתחילה באות גדולה.':'קודם בא המספר או '+E('a')+', ואחר כך המילה.';
 const pv=prev.replace(/[.!?,]/g,'');
 if(c==='am')return 'אחרי '+E('I')+' תמיד בא '+E('am')+'.';
 if(c==='is'&&/^(He|She|It|This|it)$/.test(pv))return 'אחרי '+E(pv)+' בא '+E('is')+'.';
 if(c==='are')return 'אחרי '+E(pv)+' בא '+E('are')+'.';
 if(c==='a'||c==='an')return 'לפני מילה אחת בא '+E(c)+'.';
 if(c==='not')return E('not')+' בא אחרי '+E('is')+'.';
 if(pos===toks.length-1&&/[.!?]$/.test(x))return 'זו המילה האחרונה: יש אחריה סימן סוף.';
 return 'אחרי '+E(prev)+' באה מילה אחרת. תסתכלו על הפירוש בעברית.'}
function gameBuild(sid){const d=stageData(PR(),sid),G=gameShell('בונים משפט',sid);
 const rounds=shuf(d.sents.filter(x=>{const n=x.en.split(' ').length;return n>=2&&n<=6})).slice(0,5);let r=0,right=0;
 function round(){if(r>=rounds.length){const st=right>=rounds.length?3:right>=rounds.length-1?2:1;return gameWin('בניתם את כל המשפטים!',st,`${right} / ${rounds.length} בלי טעות`,G.earned,sid,()=>gameBuild(sid))}
  const x=rounds[r],toks=x.en.split(' ');let tiles=shuf(toks.map((t,i)=>({t,i})));if(tiles.every((t,i)=>t.t===toks[i]))tiles.reverse();
  let pos=0,miss=0;G.bar(r/rounds.length);G.ft.innerHTML='';G.st.className='stage1';void G.st.offsetWidth;G.st.className='stage1 in';
  G.st.innerHTML=`${G.head('מסדרים את המילים למשפט: <b>'+x.he+'</b>')}<div class="qbig"><span class="emo lg">${x.e}</span></div><div class="line" dir="ltr">${toks.map(()=>'<span class="slot"></span>').join('')}</div><div class="tiles" dir="ltr">${tiles.map((t,j)=>`<button class="tile" data-j="${j}">${esc(t.t)}</button>`).join('')}</div><div class="fb" id="fb"></div>`;
  G.st.onclick=e=>{const b=e.target.closest('.tile');if(!b||b.disabled)return;const t=tiles[+b.dataset.j],bn=G.bn();
   if(t.t===toks[pos]){b.disabled=true;b.classList.add('used');b.classList.remove('hint');const sl=G.st.querySelectorAll('.slot')[pos];sl.textContent=t.t;sl.classList.add('in');pos++;SFX.pop();
    if(pos===toks.length){if(!miss)right++;r++;SFX.ok();confetti(60,sl);mood(bn,'happy');G.star(sl);const pr=cheer(0,[x.en]);
     $('#fb').innerHTML=`${cheerHTML(pr)}<div class="ex">${E(x.en)}<br>פירוש: <b>${x.he}</b></div>`;
     G.foot(bagItems({after:[x.en],html:x.en},d.known,false),r>=rounds.length?'סיימתי!':'הבא ←',round)}}
   else{miss++;SFX.bad();mood(bn,'sad');b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);const lt=miss===1?G.lose(b):'';
    $('#fb').innerHTML=`${lt}<div class="ex">${buildHint(toks,pos)}${miss>=2?' המילה הנכונה מסומנת.':''}</div>`;
    if(miss>=2){const h=[...G.st.querySelectorAll('.tile')].find(z=>!z.disabled&&tiles[+z.dataset.j].t===toks[pos]);if(h)h.classList.add('hint')}}}}
 round()}

/* נכון או לא: מילה או משפט מול תמונה */
function gameTF(sid){const d=stageData(PR(),sid),G=gameShell('נכון או לא?',sid);
 const items=[],ws=d.words;
 shuf(ws).slice(0,5).forEach(w=>{const others=ws.filter(x=>x!==w&&W[x].e!==W[w].e),yes=Math.random()<.5||!others.length,o=yes?w:pick(others);
  items.push({e:W[w].e,en:o,yes,ex:yes?`נכון: ${W[w].e} = ${E(w)} (${W[w].he}).`:`${E(o)} זה ${W[o].he}. בתמונה ${W[w].e} יש ${W[w].he}, ובאנגלית ${E(w)}.`,bag:[w,o],fix:w})});
 shuf(d.gram).slice(0,5).forEach(it=>{const fill=o=>it.s?(it.s.includes('___')?it.s.replace('___',o):it.s+' '+o):o,good=fill(it.o[0]),yes=Math.random()<.5,en=yes?good:fill(pick(it.o.slice(1)));
  items.push({e:it.e,en,yes,gram:true,tag:it.tag,ex:(yes?'':'המשפט הנכון: '+E(good)+'<br>')+it.x,bag:[good],fix:good})});
 const list=shuf(items);let r=0,right=0,streakN=0;
 function round(){if(r>=list.length){const st=stars3({right,total:list.length});return gameWin('סיימתם את המשחק!',st,`${right} / ${list.length} נכונות`,G.earned,sid,()=>gameTF(sid))}
  const x=list[r];G.bar(r/list.length);G.ft.innerHTML='';G.st.className='stage1';void G.st.offsetWidth;G.st.className='stage1 in';
  G.st.innerHTML=`${G.head(`${x.tag?`<small class="tag">${x.tag}</small>`:''}מתאים לתמונה?`)}<div class="qbig"><span class="emo xl">${x.e}</span><div class="sent">${E(x.en)}</div></div><div class="tfb"><button class="opt tf" data-v="1">✓ נכון</button><button class="opt tf" data-v="0">✗ לא נכון</button></div><div class="fb" id="fb"></div>`;
  G.st.onclick=e=>{const b=e.target.closest('.tf');if(!b||b.disabled)return;const ok=(b.dataset.v==='1')===x.yes,bn=G.bn();
   G.st.querySelectorAll('.tf').forEach(z=>{z.disabled=true;if((z.dataset.v==='1')===x.yes)z.classList.add('ok');else if(z===b)z.classList.add('no')});r++;
   if(ok){right++;streakN++;SFX.ok();confetti(Math.min(40+streakN*10,100),b);mood(bn,streakN>=3?'dance':'happy');G.star(b);const pr=cheer(streakN);
    $('#fb').innerHTML=`${cheerHTML(pr)}<div class="ex">${x.ex}</div>`}
   else{streakN=0;SFX.bad();mood(bn,'sad');if(AU.has(x.fix))setTimeout(()=>AU.say(x.fix),500);const lt=G.lose(b);
    $('#fb').innerHTML=`<div class="bad">כמעט! התשובה הנכונה בירוק.</div>${lt}<div class="ex">${x.ex}</div>`}
   G.foot(x.gram?bagItems({after:x.bag,html:x.en},ALLW,false):[],r>=list.length?'סיימתי!':'הבא ←',round);$('#fb').scrollIntoView({block:'nearest',behavior:'smooth'})}}
 round()}

/* ---------- התחלה ---------- */
AU.load().then(()=>{if(PR())screenHome();else screenProfiles()});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
