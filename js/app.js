/* המנוע: פרופילים, מפת השיעורים, פתיחה יומית, והרצת שיעור צעד אחרי צעד */
(function(){
const C=window.CONTENT,{W,LETTER_SAY,LETTER_WORD,UNITS,STAGES,L}=C;
const {BUN,STAR,STAR0,FLAME,SPK,SFX,confetti,cannons,fireworks,praise,toast,mood,flyStar,MEDAL,CHEERS,pick}=FX;
const $=s=>document.querySelector(s);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const E=x=>`<span dir="ltr" class="en">${esc(x)}</span>`;
const GOAL_MIN=15;
const app=$('#app');

/* ---------- שמירה על המכשיר ---------- */
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let profiles=store.get('ea-profiles',[]),curId=store.get('ea-cur',null);
const PR=()=>profiles.find(p=>p.id===curId);
const save=()=>store.set('ea-profiles',profiles);
const today=(d=new Date())=>{const z=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`};
const DEV=/[?&]dev=1/.test(location.search);

/* ---------- מה פתוח היום ---------- */
/* כלל: יחידה חדשה (שיעור או סיכום) נפתחת כל יום, רק אם הקודמת הושלמה ביום קודם. בשבת לא נפתחת יחידה חדשה. */
function status(p,i){const u=UNITS[i],d=p.done[u.id];if(d)return{s:'done',stars:d.stars};
 if(p.unlockAll||DEV)return{s:'open'};
 if(i===0)return{s:'open'};
 const prev=p.done[UNITS[i-1].id];if(!prev)return{s:'locked',why:'קודם מסיימים את '+(UNITS[i-1].kind==='summary'?'הסיכום':'השיעור')+' הקודם.'};
 if(p.early===u.id)return{s:'open'};
 if(prev.date>=today())return{s:'wait',why:'השיעור הבא ייפתח מחר. מחר מחכה לכם שיעור חדש! 🌙'};
 if(new Date().getDay()===6)return{s:'wait',why:'בשבת נחים. השיעור הבא ייפתח ביום ראשון. 🕯️'};
 return{s:'open'}}
const nextIdx=p=>UNITS.findIndex((u,i)=>status(p,i).s!=='done');
const minutesToday=p=>Math.floor((p.time[today()]||0)/60);
function streak(p){const days=new Set(Object.values(p.done).map(d=>d.date));Object.entries(p.time).forEach(([d,s])=>{if(s>=300)days.add(d)});let n=0;const d=new Date();if(!days.has(today(d)))d.setDate(d.getDate()-1);
 for(;;){if(days.has(today(d))){n++;d.setDate(d.getDate()-1)}else if(d.getDay()===6&&n){d.setDate(d.getDate()-1)}else break}return n}
const learnedWords=p=>{const s=new Set();UNITS.forEach(u=>{if(u.kind==='lesson'&&p.done[u.id])[...u.lesson.words.new,...u.lesson.words.rev].forEach(w=>s.add(w))});return[...s]};
const learnedLetters=p=>UNITS.filter(u=>u.kind==='lesson'&&p.done[u.id]&&u.lesson.letters).map(u=>u.lesson.letters).join('');

/* ---------- זמן תרגול (נספר רק בזמן שיעור או תרגול, כשהמסך גלוי) ---------- */
let ticking=false;
setInterval(()=>{if(!ticking||document.hidden)return;const p=PR();if(!p)return;const k=today();p.time[k]=(p.time[k]||0)+5;save();const r=$('#ring');if(r)drawRing(r,p)},5000);
function drawRing(el,p){const m=Math.min(GOAL_MIN,minutesToday(p)),f=m/GOAL_MIN;el.innerHTML=`<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="#fff" stroke="#23201c" stroke-width="2.5"/><circle cx="22" cy="22" r="14.5" fill="none" stroke="#f1eadc" stroke-width="6"/><circle cx="22" cy="22" r="14.5" fill="none" stroke="${f>=1?'var(--leaf)':'var(--orange)'}" stroke-width="6" stroke-dasharray="${(91*f).toFixed(1)} 91" transform="rotate(-90 22 22)"/></svg><b>${m}</b>`;el.setAttribute('aria-label',`${m} מתוך ${GOAL_MIN} דקות היום`)}

/* ---------- פרופילים ---------- */
const HILLS='<svg class="hills" viewBox="0 0 400 110" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52C90 18 190 20 280 40s90 18 120 8V110H0z" fill="#8cc63f" stroke="#23201c" stroke-width="2.5"/><path d="M0 76C110 44 220 52 300 68s70 8 100 2V110H0z" fill="#3e8e3a" stroke="#23201c" stroke-width="2.5"/><path d="M0 96C120 78 260 84 400 92V110H0z" fill="#23201c"/></svg>';
const GEAR='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#23201c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>';
const COLORS=Object.keys(FX.FUR);
function screenProfiles(){ticking=false;AU.stop();
 app.innerHTML=`<div class="screen home"><div class="hero">${BUN('dance','white')}<h1>אנגלית <span>עם שושו</span></h1><span class="pill">שיעור אחד בכל יום · 10 דקות</span><p>מתחילים מאפס: אותיות, צלילים, מילים, ואז קוראים ומדברים.</p></div>
 <h2 class="h2">מי לומד עכשיו?</h2><div class="profs">${profiles.map(p=>`<button class="prof" data-p="${p.id}"><span class="po">${BUN('',p.color,false)}</span><b>${esc(p.name)}</b></button>`).join('')}
 <button class="prof add" id="addP"><span class="po plus">+</span><b>ילד או ילדה חדשים</b></button></div>${HILLS}</div>`;
 app.onclick=e=>{const b=e.target.closest('[data-p]');if(b){curId=b.dataset.p;store.set('ea-cur',curId);SFX.pop();screenMap()}else if(e.target.closest('#addP'))newProfile()}}
function newProfile(){let col=COLORS[profiles.length%COLORS.length];
 app.innerHTML=`<div class="screen home newp"><button class="back" id="bk" aria-label="חזרה">→</button><h2 class="h2">פרופיל חדש</h2>
 <label class="fld">איך קוראים לך? (בעברית)<input id="nm" maxlength="14" autocomplete="off"></label>
 <div class="h3">בחרו ארנבת</div><div class="cols">${COLORS.map(c=>`<button class="col ${c===col?'on':''}" data-c="${c}" aria-label="${c}">${BUN('',c,false)}</button>`).join('')}</div>
 <button class="btn big" id="ok">יוצאים לדרך!</button>${HILLS}</div>`;
 app.onclick=e=>{const c=e.target.closest('[data-c]');if(c){col=c.dataset.c;app.querySelectorAll('.col').forEach(x=>x.classList.toggle('on',x===c));SFX.pop()}
  if(e.target.closest('#bk'))screenProfiles();
  if(e.target.closest('#ok')){const n=$('#nm').value.trim();if(!n){$('#nm').focus();return}const p={id:'p'+Date.now().toString(36),name:n,color:col,done:{},time:{},stars:0,early:null,unlockAll:false};profiles.push(p);save();curId=p.id;store.set('ea-cur',curId);screenMap()}}}

/* ---------- המפה ---------- */
function screenMap(){const p=PR();if(!p)return screenProfiles();ticking=false;AU.stop();document.body.classList.remove('inlesson');
 const ni=nextIdx(p);
 const node=(u,i)=>{const st=status(p,i),cur=i===ni&&st.s==='open',S=u.kind==='summary';
  const tag=st.s==='done'?`<span class="tag ok">${STAR.repeat(st.stars)}${STAR0.repeat(3-st.stars)}</span>`:cur?'<span class="tag go">היום</span>':st.s==='open'?'<span class="tag">פתוח</span>':st.s==='wait'?'<span class="tag miss">מחר</span>':'<span class="tag miss">נעול</span>';
  return `<button class="tix ${st.s} k-${u.kind} ${cur?'cur':''}" data-u="${i}"><span class="stub"><small>${S?'סיכום':'שיעור'}</small><b>${S?'★':u.n}</b></span><span class="tb"><b class="tt">${S?'סיכום שבוע '+u.n:u.lesson.title}</b><small>${S?'יום שישי · חוזרים על כל השבוע':'דקדוק: '+u.lesson.gram.title}</small></span><span class="ta">${tag}</span></button>`};
 const stageHTML=STAGES.map(s=>{const us=UNITS.map((u,i)=>[u,i]).filter(([u])=>(u.kind==='lesson'?u.lesson.stage:u.lessons[0].stage)===s.id);
  return `<section class="stage" style="--sc:${s.col}"><div class="shead"><span class="snum">שלב ${s.id}</span><h2>${s.name}</h2><p>${s.about}</p></div>
  ${us.length?`<div class="path">${us.map(([u,i])=>node(u,i)).join('')}</div>`:`<div class="soon">בקרוב! השלב ייפתח אחרי שלב ${s.id-1}.</div>`}</section>`}).join('');
 const lw=learnedWords(p).length,sk=streak(p);
 app.innerHTML=`<div class="screen map"><header class="mtop"><button class="who" id="who">${BUN('',p.color,false)}<b>${esc(p.name)}</b></button>
  <span class="chip" title="ימים ברצף">${FLAME}${sk}</span><span class="chip" id="starChip">${STAR}<b id="starN">${p.stars}</b></span><span class="ring" id="ring"></span><button class="gear" id="parent" aria-label="אזור ההורים">${GEAR}</button></header>
  <div class="goal">המטרה היומית: <b>${GOAL_MIN} דקות</b> · ${lw?`למדתם <b>${lw}</b> מילים`:'השיעור הראשון מחכה!'}</div>
  ${stageHTML}
  ${lw?`<button class="btn practice" id="prac">תרגול נוסף, להשלמת ${GOAL_MIN} הדקות</button>`:''}</div>`;
 drawRing($('#ring'),p);
 setTimeout(()=>app.querySelector('.tix.cur')?.scrollIntoView({block:'center',behavior:'smooth'}),80);
 app.onclick=e=>{const n=e.target.closest('[data-u]');
  if(n){const i=+n.dataset.u,st=status(p,i);if(st.s==='open'||st.s==='done'){SFX.pop();runUnit(i)}else{SFX.bad();toast(st.why)}return}
  if(e.target.closest('#who'))screenProfiles();
  if(e.target.closest('#parent'))parentGate();
  if(e.target.closest('#prac'))runPractice()}}

/* ---------- אזור ההורים ---------- */
function parentGate(){const a=6+Math.floor(Math.random()*4),b=6+Math.floor(Math.random()*4),r=a*b;const opts=shuf([r,r+a,r-b,r+1]);
 modal(`<h3>אזור ההורים</h3><p>כמה זה ${a} × ${b}?</p><div class="gate">${opts.map(o=>`<button class="btn sm" data-g="${o}">${o}</button>`).join('')}</div>`,e=>{const g=e.target.closest('[data-g]');if(!g)return;if(+g.dataset.g===r)parentPanel();else closeModal()})}
function parentPanel(){const p=PR(),ni=nextIdx(p),nu=UNITS[ni];
 const rows=UNITS.map((u,i)=>{const d=p.done[u.id];return `<tr><td>${u.kind==='summary'?'סיכום '+u.n:'שיעור '+u.n}</td><td>${d?`${d.date} ${'★'.repeat(d.stars)}`:status(p,i).s==='open'?'פתוח':'—'}</td></tr>`}).join('');
 modal(`<h3>אזור ההורים: ${esc(p.name)}</h3>
 <p class="small">היום: ${minutesToday(p)} דקות תרגול. ${learnedWords(p).length} מילים נלמדו.</p>
 ${nu?`<button class="btn sm" id="early">לפתוח עכשיו את ${nu.kind==='summary'?'סיכום שבוע '+nu.n:'שיעור '+nu.n}</button>`:''}
 <label class="sw"><input type="checkbox" id="all" ${p.unlockAll?'checked':''}> לפתוח את כל השיעורים (מצב בדיקה)</label>
 <table class="prog">${rows}</table>
 <div class="row"><button class="btn sm alt" id="reset">איפוס ההתקדמות</button><button class="btn sm alt" id="del">מחיקת הפרופיל</button><button class="btn sm" id="cls">סגירה</button></div>`,e=>{
  if(e.target.closest('#early')){p.early=nu.id;save();closeModal();screenMap();toast('נפתח!')}
  if(e.target.id==='all'){p.unlockAll=e.target.checked;save();screenMap();parentPanel()}
  if(e.target.closest('#reset')&&confirm(`לאפס את כל ההתקדמות של ${p.name}?`)){Object.assign(p,{done:{},time:{},stars:0,early:null});save();closeModal();screenMap()}
  if(e.target.closest('#del')&&confirm(`למחוק את הפרופיל של ${p.name}?`)){profiles=profiles.filter(x=>x!==p);save();closeModal();screenProfiles()}
  if(e.target.closest('#cls'))closeModal()})}
function modal(html,on){closeModal();const d=document.createElement('div');d.className='modal';d.innerHTML=`<div class="mbox">${html}</div>`;d.onclick=e=>{if(e.target===d)closeModal();else on(e)};document.body.appendChild(d)}
function closeModal(){document.querySelector('.modal')?.remove()}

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
 return{kind:'q',check,prompt:it.t||(it.s.includes('___')?'בוחרים את המילה החסרה':'בוחרים את התשובה'),big:`<span class="emo lg">${it.e}</span>${it.s?`<div class="sent">${E(it.s).replace('___','<u>___</u>')}</div>`:''}`,cls:it.o.some(x=>x.length>8)?'lines':'words',opts:shuf(it.o).map(x=>({h:E(x),v:x})),a:it.o[0],after:[full],ex:it.x,re:!check}};
const readQ=it=>({kind:'q',prompt:'קוראים ובוחרים את התמונה',big:`<div class="sent rd">${E(it.s)}</div>`,cls:'pics',opts:shuf([it.e,...it.o]).map(x=>({h:`<span class="emo">${x}</span>`,v:x})),a:it.e,after:[it.s],ex:`קראתם: ${E(it.s)}<br>${readHe(it.s)}`});
/* רואים אות ובוחרים תמונה שמתחילה בה */
const startQ=(c,lets)=>{const w=LETTER_WORD[c],kw=c==='X'?'X is in box.':`${c} is for ${w}.`,o=shuf([c,...shuf(lets.filter(x=>x!==c&&c!=='X'&&x!=='X')).slice(0,2)]);
 return{kind:'q',prompt:c==='X'?'באיזו מילה יש את האות הזאת?':'איזו תמונה מתחילה באות הזאת?',big:`<span class="lt1" dir="ltr">${c}${c.toLowerCase()}</span>`,cls:'pics',opts:o.map(x=>({h:`<span class="emo">${W[LETTER_WORD[x]].e}</span>`,v:x})),a:c,after:[kw],ex:`${E(kw)}<br>${E(w)} = ${W[w].he} ${W[w].e}.${c==='X'?' ה־'+E('x')+' נמצאת בסוף המילה.':' היא מתחילה בצליל של '+E(c)+'.'}`,re:true}};
/* שומעים משפט ובוחרים תמונה */
const hearSentQ=(en,e,he,others)=>({kind:'q',prompt:'מקשיבים למשפט ובוחרים תמונה',hear:en,big:`<button class="hearbig" data-say="${esc(en)}">${SPK}</button>`,cls:'pics',opts:shuf([e,...shuf(others.filter(x=>x!==e)).slice(0,2)]).map(x=>({h:`<span class="emo">${x}</span>`,v:x})),a:e,after:[en],ex:`שמעתם: ${E(en)}${he?'<br>פירוש: <b>'+he+'</b>':''}`,re:true});
const READ_HE={'This is a dog.':'זה כלב.','This is a cat.':'זה חתול.','This is a ball.':'זה כדור.','This is a fish.':'זה דג.','This is an apple.':'זה תפוח.','This is a hat.':'זה כובע.','I am a lion!':'אני אריה!','This is the moon.':'זה הירח.','This is a kite.':'זה עפיפון.','This is a pig.':'זה חזיר.','This is a tree.':'זה עץ.','She is a queen.':'היא מלכה.','It is a zebra.':'זו זברה.','It is a box.':'זו קופסה.','It is an umbrella.':'זו מטרייה.','two cats':'שני חתולים','a map':'מפה אחת','This is a bag.':'זה תיק.','It is a red hen.':'זו תרנגולת אדומה.','They are beds.':'אלה מיטות.','ten eggs':'עשר ביצים','I am six.':'אני בן / בת שש.','It is milk.':'זה חלב.','A pig is pink.':'חזיר הוא ורוד.','It is a fox.':'זה שועל.','It is a red sock.':'זה גרב אדום.','The frog is not hot.':'לצפרדע לא חם.','It is a bus.':'זה אוטובוס.','Is it a duck? Yes, it is.':'זה ברווז? כן.','The sun is hot.':'השמש חמה.'};
const readHe=s=>READ_HE[s]?'פירוש: <b>'+READ_HE[s]+'</b>':'';

function lessonSteps(l,p){const S=[],sec=n=>S.push({kind:'sec',n});
 const nw=l.words.new,rv=l.words.rev,all=[...nw,...rv];
 const pool=[...new Set([...all,...learnedWords(p),...Object.keys(W).slice(0,10)])];
 if(l.letters){sec('אותיות');
  for(const c of l.letters){const w=LETTER_WORD[c],kw=c==='X'?'X is in box.':`${c} is for ${w}.`;
   S.push({kind:'card',cls:'letter',html:`<div class="lt"><span dir="ltr">${c}</span><span dir="ltr" class="lc">${c.toLowerCase()}</span></div><div class="kw"><span class="emo lg">${W[w].e}</span>${E(kw)}</div><p class="note">אות גדולה ${E(c)} ואות קטנה ${E(c.toLowerCase())}. ${C.VOWELS.includes(c)?'זו <b>תנועה</b> ('+E('vowel')+').':''}</p>`,play:['letter:'+c,kw],btns:[['letter:'+c,'שם האות'],[kw,W[w].e+' '+w]]})}
  S.push({kind:'match',prompt:'מחברים כל אות גדולה לאות הקטנה שלה',pairs:shuf([...l.letters]).slice(0,5).map(c=>[c,c.toLowerCase()])});
  const lets=[...l.letters];
  shuf(lets).slice(0,5).forEach(c=>{const o=shuf([c,...shuf(lets.filter(x=>x!==c)).slice(0,2)]);S.push({kind:'q',prompt:'מקשיבים: איזו אות שמעתם?',hear:'letter:'+c,big:`<button class="hearbig" data-say="letter:${c}">${SPK}</button>`,cls:'letters',opts:o.map(x=>({h:`<span dir="ltr">${Math.random()<.5?x:x.toLowerCase()}</span>`,v:x})),a:c,after:['letter:'+c],ex:`שמעתם את האות ${E(c)} (${E(c.toLowerCase())}). ${E(LETTER_WORD[c])} מתחילה בה.`,re:true})});
  const conf={B:'D',D:'B',P:'Q',Q:'P',M:'W',W:'M',N:'U',U:'N',I:'L',L:'I'};
  shuf(lets).slice(0,3).forEach(c=>{const near=conf[c]&&!lets.includes(conf[c])?conf[c]:null,o=shuf([c,...(near?[near]:[]),...shuf(lets.filter(x=>x!==c)).slice(0,near?1:2)]);
   S.push({kind:'q',prompt:'מה האות הקטנה של האות הגדולה?',big:`<span class="lt1" dir="ltr">${c}</span>`,cls:'letters',opts:o.map(x=>({h:`<span dir="ltr">${x.toLowerCase()}</span>`,v:x})),a:c,after:['letter:'+c],ex:`${E(c)} גדולה = ${E(c.toLowerCase())} קטנה.${near?` שימו לב: ${E(near.toLowerCase())} דומה, אבל היא האות ${E(near)}.`:''}`,re:true})})}
 if(l.letters)shuf([...l.letters]).slice(0,3).forEach(c=>S.push(startQ(c,[...l.letters])));
 if(l.vowel){const v=l.vowel;sec('התנועה '+E(v));
  S.push({kind:'card',html:`<div class="vbig" dir="ltr">${v}</div>${l.vintro.map(x=>`<p>${x}</p>`).join('')}<div class="chips">${l.vwords.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span><span dir="ltr" class="en">${w.replace(v,'<b class="hl">'+v+'</b>')}</span></button>`).join('')}</div>`,play:l.vwords});
  l.vpairs.forEach(([w,...d])=>{S.push({kind:'q',prompt:'מקשיבים: איזו מילה שמעתם?',hear:w,big:`<button class="hearbig" data-say="${w}">${SPK}</button>`,cls:'words',opts:shuf([w,...d]).map(x=>({h:E(x),v:x})),a:w,after:[w],ex:`שמעתם ${E(w)} ${W[w].e}: באמצע יש את הצליל של ${E(v)}. ${E(d[0])} ו־${E(d[1])} נשמעות אחרת, עם ${E(d[0].replace(/[^aeiou]/g,''))} ו־${E(d[1].replace(/[^aeiou]/g,''))}.`,re:true})});
  shuf(l.vwords).slice(0,3).forEach(w=>S.push({...wordQ.hear(w,[...new Set([...l.vwords,...pool])]),prompt:'מקשיבים: איזו מילה עם '+E(v)+' שמעתם?',ex:E(w)+' = '+W[w].he+' '+W[w].e+'. באמצע יש '+E(v)+': <span dir="ltr" class="en">'+w.replace(v,'<b>'+v+'</b>')+'</span>'}));
  const prevV=C.LESSONS.filter(x=>x.vowel&&x.id<l.id);
  if(prevV.length){const items=shuf([...l.vwords.slice(0,4).map(w=>[w,v]),...prevV.flatMap(x=>x.vwords.slice(0,3).map(w=>[w,x.vowel]))]);
   const pick2=[items.find(x=>x[1]===v),items.find(x=>x[1]!==v)];
   pick2.forEach(([w,vv])=>{const opts=shuf([...new Set([vv,v,...prevV.map(x=>x.vowel)])]).slice(0,3);if(!opts.includes(vv))opts[0]=vv;
    S.push({kind:'q',prompt:'מקשיבים: איזו תנועה יש במילה?',hear:w,big:`<button class="hearbig" data-say="${w}">${SPK}</button>`,cls:'letters',opts:shuf(opts).map(x=>({h:`<span dir="ltr">${x}</span>`,v:x})),a:vv,after:[w],ex:`${E(w)} ${W[w].e}: התנועה היא ${E(vv)}: <span dir="ltr" class="en">${w.replace(vv,'<b>'+vv+'</b>')}</span>`,re:true})})}}
 sec('מילים');
 nw.forEach(w=>S.push({kind:'card',cls:'wordcard',html:`<div class="new">מילה חדשה</div><span class="emo xxl">${W[w].e}</span><div class="word">${E(w)}</div><div class="he">${W[w].he}</div>`,play:[w,w],btns:[[w,'עוד פעם']]}));
 if(rv.length)S.push({kind:'card',html:`<h3>חוזרים על מילים שלמדנו</h3><div class="chips">${rv.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span>${E(w)}</button>`).join('')}</div>`,play:rv});
 const wq=[...nw.map(w=>wordQ.hear(w,pool)),...nw.map(w=>wordQ.pic(w,pool)),...nw.map(w=>wordQ.read(w,pool)),...rv.map(w=>wordQ.read(w,pool)),...rv.map(w=>wordQ.hear(w,pool))];
 S.push(...spread(wq));
 const g=l.gram;sec('דקדוק');
 S.push({kind:'card',cls:'rule',html:`<h3>${g.title} <small>${g.he}</small></h3>${g.explain.map(x=>`<p>${x}</p>`).join('')}<div class="exs">${g.ex.map(([en,he,e])=>`<button class="exl" data-say="${esc(en)}"><span class="emo">${e}</span><span>${E(en)}<small>${he}</small></span><i>${SPK}</i></button>`).join('')}</div>`,play:g.ex.map(x=>x[0])});
 const exE=[...new Set([...g.ex.map(x=>x[2]),...l.read.map(r=>r.e),...all.map(w=>W[w].e)])];
 S.push(...g.ex.map(([en,he,e])=>hearSentQ(en,e,he,exE)));
 S.push(...g.p.map(it=>gramQ(it,false)));
 S.push({kind:'card',cls:'checkcard',html:`<span class="emo xl">📝</span><h3>בדיקה קטנה</h3><p>שלוש שאלות על הכלל ${g.title}. בהצלחה!</p>`,play:[]});
 S.push(...g.c.map(it=>gramQ(it,true)));
 sec('קוראים');
 S.push(...l.read.map(readQ));
 const rdE=[...new Set([...l.read.flatMap(r=>[r.e,...r.o]),...exE])];
 S.push(...shuf(l.read).map(r=>hearSentQ(r.s,r.e,READ_HE[r.s],rdE)));
 const prev=C.LESSONS.filter(x=>x.id<l.id);
 if(prev.length){sec('חוזרים על מה שלמדנו');const pw=shuf([...new Set(prev.flatMap(x=>x.words.new))].filter(w=>!all.includes(w))).slice(0,4),pp=[...new Set([...pw,...pool])];
  S.push(...pw.map((w,i)=>[wordQ.hear,wordQ.read,wordQ.pic,wordQ.hear][i](w,pp)));
  shuf(prev).slice(0,2).forEach(x=>S.push({...gramQ(shuf([...x.gram.p,...x.gram.c])[0],false),tag:x.gram.title}))}
 return S}
/* לא שתי שאלות על אותה מילה ברצף */
function spread(qs){const o=[],rest=shuf(qs);while(rest.length){const i=rest.findIndex(q=>!o.length||q.a!==o[o.length-1].a);o.push(...rest.splice(i<0?0:i,1))}return o}

function summarySteps(u,p){const S=[],ls=u.lessons;const words=[...new Set(ls.flatMap(l=>l.words.new))];const pool=[...new Set([...words,...learnedWords(p)])];
 S.push({kind:'card',html:`<span class="emo lg">🏆</span><h3>סיכום שבוע ${u.n}</h3><p>חוזרים על כל המילים של השבוע ובודקים את הכללים. ${words.length} מילים ו־${ls.length} כללים!</p><div class="chips sm">${words.map(w=>`<button class="chipw" data-say="${w}"><span class="emo">${W[w].e}</span>${E(w)}</button>`).join('')}</div>`,play:[]});
 S.push({kind:'sec',n:'מילות השבוע'});
 S.push(...spread([...shuf(words),...shuf(words)].slice(0,22).map((w,i)=>i%3===0?wordQ.hear(w,pool):i%3===1?wordQ.read(w,pool):wordQ.pic(w,pool)).map(q=>({...q,re:false}))));
 if(ls[0].letters){const lets=ls.map(l=>l.letters).join('');S.push({kind:'match',prompt:'מחברים אות גדולה לאות קטנה',pairs:shuf([...lets]).slice(0,5).map(c=>[c,c.toLowerCase()])})}
 S.push({kind:'sec',n:'כללי השבוע'});
 ls.forEach(l=>{const it=shuf([...l.gram.p,...l.gram.c]).slice(0,3);S.push(...it.map(x=>({...gramQ(x,true),tag:l.gram.title})))});
 return S}

function practiceSteps(p){const ws=learnedWords(p),lets=learnedLetters(p),S=[];
 S.push(...spread(shuf(ws).slice(0,10).map((w,i)=>[wordQ.hear,wordQ.pic,wordQ.read][i%3](w,ws.length>3?ws:Object.keys(W)))));
 if(lets.length>=4)S.push({kind:'match',prompt:'מחברים אות גדולה לאות קטנה',pairs:shuf([...lets]).slice(0,5).map(c=>[c,c.toLowerCase()])});
 return S}

/* ---------- הנגן: מציג צעד אחרי צעד ---------- */
function runUnit(i){const p=PR(),u=UNITS[i];const steps=u.kind==='lesson'?lessonSteps(u.lesson,p):summarySteps(u,p);
 play(steps,{title:u.kind==='lesson'?`שיעור ${u.n}: ${u.lesson.title}`:`סיכום שבוע ${u.n}`,onEnd:r=>finishUnit(i,r)})}
function runPractice(){const p=PR();play(practiceSteps(p),{title:'תרגול נוסף',practice:true,onEnd:r=>finishPractice(r)})}

function play(steps,o){const p=PR();ticking=true;document.body.classList.add('inlesson');
 let k=0,right=0,total=0,chkR=0,chkN=0,streakN=0,earned=0;const requeued=new Set();
 const qCount=()=>steps.filter(s=>s.kind!=='sec').length;
 app.innerHTML=`<div class="screen lesson"><header class="ltop"><button class="x" id="quit" aria-label="יציאה">✕</button><div class="bar"><i id="barI"></i></div><span class="chip" id="starChip">${STAR}<b id="starN">${p.stars}</b></span></header>
 <div class="ltitle" id="ltitle">${o.title}</div><main class="stage1" id="st"></main><footer class="lfoot" id="ft"></footer></div>`;
 const st=$('#st'),ft=$('#ft');
 $('#quit').onclick=()=>{if(confirm('לצאת מהשיעור? ההתקדמות בשיעור הזה לא תישמר.'))screenMap()};
 const bar=()=>{const done=steps.slice(0,k).filter(s=>s.kind!=='sec').length;$('#barI').style.width=(100*done/Math.max(1,qCount()))+'%'};
 const star=(el,n=1)=>{p.stars+=n;earned+=n;save();flyStar(el,$('#starChip'));setTimeout(()=>{const s=$('#starN');if(s)s.textContent=p.stars},800)};
 function next(){AU.stop();k++;show()}
 function show(){bar();st.onclick=null;ft.innerHTML='';
  if(k>=steps.length){ticking=false;return o.onEnd({right,total,chkR,chkN,earned})}
  const s=steps[k];if(DEV)window.__cur={s,k,n:steps.length};
  if(s.kind==='sec'){$('#ltitle').innerHTML=s.n;k++;return show()}
  st.className='stage1 in';void st.offsetWidth;
  if(s.kind==='card')return card(s);
  if(s.kind==='match')return match(s);
  return question(s)}
 function sayBtns(root){root.querySelectorAll('[data-say]').forEach(b=>b.onclick=e=>{e.stopPropagation();b.classList.add('pulse');setTimeout(()=>b.classList.remove('pulse'),600);AU.say(b.dataset.say)})}
 function card(s){st.innerHTML=`<div class="card ${s.cls||''}">${s.html}${s.btns?`<div class="row">${s.btns.map(([k,t])=>`<button class="btn sm alt" data-say="${esc(k)}">${SPK} ${esc(t)}</button>`).join('')}</div>`:''}</div>`;
  sayBtns(st);ft.innerHTML=`<button class="btn big go" id="nx">הבא ←</button>`;$('#nx').onclick=next;if(s.play?.length)AU.seq(s.play,500)}
 function question(s){
  st.innerHTML=`<div class="qhead"><span class="qch">${BUN('',p.color)}</span><div class="prompt">${s.tag?`<small class="tag">${s.tag}</small>`:''}${s.prompt}</div></div><div class="qbig">${s.big}</div><div class="opts ${s.cls}" id="op">${s.opts.map((x,i)=>`<button class="opt" data-i="${i}">${x.h}</button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"></div>`;
  sayBtns(st);if(s.hear)setTimeout(()=>AU.say(s.hear),250);
  const bn=st.querySelector('.qch .bun');
  $('#op').onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const ch=s.opts[+b.dataset.i].v,ok=ch===s.a;
   st.querySelectorAll('.opt').forEach(x=>{x.disabled=true;const v=s.opts[+x.dataset.i].v;if(v===s.a)x.classList.add('ok');else if(x===b)x.classList.add('no')});
   const first=!s.retry;if(first){total++;if(s.check)chkN++}
   if(ok){if(first){right++;if(s.check)chkR++}streakN++;SFX.ok();confetti(Math.min(50+streakN*10,120),b);b.classList.add('boom');mood(bn,streakN>=3?'dance':'happy');star(b);
    const msg=pick(CHEERS);praise(msg);
    if(streakN===3||streakN%5===0)setTimeout(()=>{praise(`${streakN} ברצף! 🔥`,true);SFX.streak();cannons(2,40)},500);
    const after=[...s.after];if(Math.random()<.35)after.push(pick(C.PRAISE));
    setTimeout(()=>AU.seq(after,400),350);
    $('#fb').innerHTML=`<div class="good">${msg}</div><div class="ex">${s.ex}</div>`}
   else{streakN=0;SFX.bad();mood(bn,'sad');
    setTimeout(()=>AU.seq(s.after,400),500);
    $('#fb').innerHTML=`<div class="bad">כמעט! התשובה הנכונה בירוק.</div><div class="ex">${s.ex}</div>${s.re?'<div class="again">נתרגל את זה שוב עוד מעט 💪</div>':''}`;
    if(s.re&&!requeued.has(s)){requeued.add(s);const copy={...s,retry:true,opts:shuf(s.opts)};steps.splice(Math.min(steps.length,k+3),0,copy)}}
   ft.innerHTML=`<button class="btn big go" id="nx">הבא ←</button>`;$('#nx').onclick=next;$('#nx').focus({preventScroll:true});
   $('#fb').scrollIntoView({block:'nearest',behavior:'smooth'})}}
 function match(s){const big=shuf(s.pairs.map(x=>x[0])),small=shuf(s.pairs.map(x=>x[1]));let sel=null,left=s.pairs.length,miss=0;
  st.innerHTML=`<div class="qhead"><span class="qch">${BUN('',p.color)}</span><div class="prompt">${s.prompt}</div></div><div class="match"><div class="mcol">${big.map(c=>`<button class="mt" data-b="${c}" dir="ltr">${c}</button>`).join('')}</div><div class="mcol">${small.map(c=>`<button class="mt" data-s="${c}" dir="ltr">${c}</button>`).join('')}</div></div><div class="fb" id="fb"></div>`;
  const bn=st.querySelector('.qch .bun');
  st.onclick=e=>{const b=e.target.closest('.mt');if(!b||b.classList.contains('done'))return;
   if(b.dataset.b){st.querySelectorAll('[data-b]').forEach(x=>x.classList.toggle('sel',x===b));sel=b.dataset.b;AU.say('letter:'+sel);return}
   if(!sel){b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);$('#fb').innerHTML='<div class="ex">קודם בוחרים אות גדולה, ואז את האות הקטנה שלה.</div>';return}
   const B=st.querySelector(`[data-b="${sel}"]`);
   if(b.dataset.s===sel.toLowerCase()){B.classList.remove('sel');B.classList.add('done');b.classList.add('done');SFX.ok();confetti(30,b);sel=null;left--;
    if(left===0){total++;if(!miss)right++;mood(bn,'dance');star(b,1);praise(pick(CHEERS));$('#fb').innerHTML=`<div class="good">כל האותיות מחוברות!</div>`;ft.innerHTML=`<button class="btn big go" id="nx">הבא ←</button>`;$('#nx').onclick=next}}
   else{miss++;SFX.bad();b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);$('#fb').innerHTML=`<div class="ex">${E(b.dataset.s)} היא הקטנה של ${E(b.dataset.s.toUpperCase())}, לא של ${E(sel)}. נסו שוב!</div>`}}}
 show()}

/* ---------- סוף יחידה: חגיגה ---------- */
function stars3(r){const f=r.total?r.right/r.total:1;return f>=.9?3:f>=.7?2:1}
function finishUnit(i,r){const p=PR(),u=UNITS[i],st=stars3(r),was=p.done[u.id];
 if(!was||was.stars<st)p.done[u.id]={date:was?was.date:today(),stars:Math.max(st,was?.stars||0)};if(p.early===u.id)p.early=null;save();
 const nu=UNITS[i+1];
 celebrate(`${u.kind==='summary'?'סיימתם את סיכום השבוע!':'סיימתם את השיעור!'}`,st,r,`${r.chkN?`בבדיקה: ${r.chkR} מתוך ${r.chkN} נכונות.<br>`:''}${nu&&!was?`${nu.kind==='summary'?'סיכום השבוע':'השיעור הבא'} ייפתח מחר. בינתיים אפשר לתרגל עוד!`:''}`)}
function finishPractice(r){celebrate('כל הכבוד על התרגול!',stars3(r),r,'')}
function celebrate(t,st,r,more){const p=PR();ticking=false;document.body.classList.remove('inlesson');
 app.innerHTML=`<div class="screen win st${st}"><div class="rays"></div><div class="wtop">${BUN('dance',p.color)}${MEDAL(st)}</div><h2>${t}</h2><div class="stars3">${STAR.repeat(st)}${STAR0.repeat(3-st)}</div>
 <p class="big">${r.right} / ${r.total} נכונות · <span class="plus">${STAR}+${r.earned}</span></p><p>${more}</p><p>היום תרגלתם <b>${minutesToday(p)}</b> מתוך ${GOAL_MIN} דקות.</p>
 <div class="row"><button class="btn big" id="home">למפה</button>${learnedWords(p).length?'<button class="btn big alt" id="prac">תרגול נוסף</button>':''}</div></div>`;
 SFX.win();cannons(st+1,70);if(st>=2)setTimeout(()=>fireworks(st*2),800);setTimeout(()=>AU.seq([C.LESSON_END,pick(C.PRAISE)],400),600);
 $('#home').onclick=screenMap;const pr=$('#prac');if(pr)pr.onclick=runPractice}

/* ---------- התחלה ---------- */
AU.load().then(()=>{if(PR())screenMap();else screenProfiles()});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
