/* כתיבת אותיות: הדגמה צעד אחרי צעד, מילוי נקודות, וכתיבה חופשית.
   כל אות היא רשימת קווים לפי הסדר שבו כותבים אותם. כל קו הוא מסלול SVG בתיבה של 100 על 130:
   קו עליון 10, קו אמצעי 50, קו בסיס 90, קו תחתון 122 (לזנבות של g, j, p, q, y). */
(function(){
const ST={
 A:['M50 10 L18 90','M50 10 L82 90','M31 62 L69 62'],
 B:['M26 10 L26 90','M26 10 L54 10 C78 10 78 50 54 50 L26 50','M26 50 L57 50 C84 50 84 90 57 90 L26 90'],
 C:['M77 25 A33 40 0 1 0 77 75'],
 D:['M25 10 L25 90','M25 10 L42 10 C88 10 88 90 42 90 L25 90'],
 E:['M28 10 L28 90','M28 10 L74 10','M28 50 L66 50','M28 90 L74 90'],
 F:['M28 10 L28 90','M28 10 L74 10','M28 50 L66 50'],
 G:['M77 25 A33 40 0 1 0 82 60','M58 58 L82 58 L82 88'],
 H:['M25 10 L25 90','M75 10 L75 90','M25 50 L75 50'],
 I:['M50 10 L50 90','M32 10 L68 10','M32 90 L68 90'],
 J:['M66 10 L66 68 C66 96 30 96 28 72'],
 K:['M28 10 L28 90','M74 10 L28 58','M44 42 L76 90'],
 L:['M30 10 L30 90 L74 90'],
 M:['M20 10 L20 90','M20 10 L50 62 L80 10 L80 90'],
 N:['M25 10 L25 90','M25 10 L75 90 L75 10'],
 O:['M50 10 A32 40 0 1 0 50 90 A32 40 0 1 0 50 10'],
 P:['M27 10 L27 90','M27 10 L54 10 C80 10 80 52 54 52 L27 52'],
 Q:['M50 10 A32 40 0 1 0 50 90 A32 40 0 1 0 50 10','M58 68 L82 94'],
 R:['M27 10 L27 90','M27 10 L54 10 C80 10 80 52 54 52 L27 52','M50 52 L77 90'],
 S:['M75 24 C70 8 30 6 28 28 C26 50 74 44 74 68 C74 94 30 94 24 76'],
 T:['M50 10 L50 90','M20 10 L80 10'],
 U:['M24 10 L24 60 C24 98 76 98 76 60 L76 10'],
 V:['M20 10 L50 90 L80 10'],
 W:['M12 10 L30 90 L50 30 L70 90 L88 10'],
 X:['M24 10 L76 90','M76 10 L24 90'],
 Y:['M22 10 L50 50','M78 10 L50 50 L50 90'],
 Z:['M24 10 L76 10 L24 90 L76 90'],
 a:['M67 60 A21 20 0 1 0 67 80','M70 50 L70 90'],
 b:['M28 10 L28 90','M28 70 A21 20 0 0 1 70 70 A21 20 0 0 1 28 70'],
 c:['M67 57 A22 20 0 1 0 67 83'],
 d:['M67 60 A21 20 0 1 0 67 80','M70 10 L70 90'],
 e:['M29 70 L71 70 A21 20 0 1 0 66 84'],
 f:['M70 18 C64 6 42 6 42 26 L42 90','M26 50 L62 50'],
 g:['M67 60 A21 20 0 1 0 67 80','M70 50 L70 108 C70 126 38 126 30 112'],
 h:['M28 10 L28 90','M28 66 C30 46 72 46 72 66 L72 90'],
 i:['M50 50 L50 90','M50 31 L50 32'],
 j:['M56 50 L56 108 C56 126 30 126 24 112','M56 31 L56 32'],
 k:['M30 10 L30 90','M70 50 L30 74','M44 66 L72 90'],
 l:['M50 10 L50 90'],
 m:['M18 50 L18 90','M18 64 C20 46 48 46 49 64 L49 90','M49 64 C51 46 81 46 81 64 L81 90'],
 n:['M28 50 L28 90','M28 66 C30 46 72 46 72 66 L72 90'],
 o:['M50 50 A22 20 0 1 0 50 90 A22 20 0 1 0 50 50'],
 p:['M28 50 L28 122','M28 70 A21 20 0 0 1 70 70 A21 20 0 0 1 28 70'],
 q:['M67 60 A21 20 0 1 0 67 80','M70 50 L70 122'],
 r:['M32 50 L32 90','M32 68 C36 50 56 46 70 54'],
 s:['M67 56 C62 46 32 46 32 60 C32 72 68 68 68 80 C68 94 34 94 30 84'],
 t:['M46 18 L46 80 C46 92 62 92 68 86','M30 50 L64 50'],
 u:['M28 50 L28 72 C28 94 72 94 72 72','M72 50 L72 90'],
 v:['M26 50 L50 90 L74 50'],
 w:['M14 50 L31 90 L50 58 L69 90 L86 50'],
 x:['M28 50 L72 90','M72 50 L28 90'],
 y:['M26 50 L50 90','M74 50 L38 122'],
 z:['M28 50 L72 50 L28 90 L72 90']};
/* צורות נוספות שילדים כותבים, שנחשבות נכונות בתוך מילה: t בלי הקרס למטה, y עם זנב מעוגל, k עם לולאה, ו־e בכתב מחובר */
const VAR={t2:['M46 18 L46 90','M30 50 L64 50'],y2:['M28 50 L28 72 C28 94 72 94 72 72','M72 50 L72 108 C72 126 40 126 32 112'],
 k2:['M30 10 L30 90','M30 74 C44 50 70 48 64 62 C58 72 42 72 36 70 L72 90'],e2:['M30 72 C50 72 70 64 66 52 C60 40 34 46 34 70 C34 88 56 92 70 84']},VARS={t:['t2'],y:['y2'],k:['k2'],e:['e2']};
/* אותיות שדומות בצורה אבל רחוקות בצליל: אי אפשר להתבלבל ביניהן בשמיעה, ולכן בתוך מילה כל אחת מהן מתקבלת במקום השנייה */
const TWIN={n:['h'],h:['n']};
const NS='http://www.w3.org/2000/svg',VH=130;
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const d2=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const LINES=`<line class="wl top" x1="2" y1="10" x2="98" y2="10"/><line class="wl mid" x1="2" y1="50" x2="98" y2="50"/><line class="wl base" x1="2" y1="90" x2="98" y2="90"/><line class="wl desc" x1="2" y1="122" x2="98" y2="122"/>`;
/* כמה נקודות לאורך כל קו, לפי המסלול האמיתי */
function geom(svg,c){return (ST[c]||VAR[c]).map(d=>{const p=el('path',{d},svg),L=p.getTotalLength(),pt=t=>{const q=p.getPointAtLength(t);return[q.x,q.y]};
 const dense=[];for(let t=0;t<=L;t+=1.5)dense.push(pt(t));dense.push(pt(L));
 const dot=L<4,n=dot?1:Math.max(3,Math.round(L/11)+1),dots=dot?[pt(0)]:Array.from({length:n},(_,i)=>pt(L*i/(n-1)));
 const a=pt(Math.min(L,L*.42)),b=pt(Math.min(L,L*.42+3));p.remove();return{d,L,dense,dots,dot,arrow:[a,b]}})}
/* דוגמה קטנה של האות עם מספר לכל קו וחץ לכיוון */
function guideSVG(c,cls=''){return `<svg class="wmodel ${cls}" viewBox="0 0 100 ${VH}" aria-hidden="true">${LINES}${ST[c].map(d=>`<path class="wm" d="${d}"/>`).join('')}</svg>`}
function addMarks(svg,G){const g=el('g',{class:'wmarks'},svg),used=[];
 G.forEach((s,i)=>{if(!s.dot){const [a,b]=s.arrow,ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;el('path',{class:'warr',d:'M-4 -4 L3 0 L-4 4',transform:`translate(${a[0]} ${a[1]}) rotate(${ang})`},g)}
  let [x,y]=s.dots[0];if(used.some(u=>d2(u,[x,y])<9)){x+=9;y+=6}used.push([x,y]);
  const b=el('g',{class:'wnum',transform:`translate(${x} ${y})`},g);el('circle',{r:5.2},b);const t=el('text',{y:2.1},b);t.textContent=i+1});return g}
const toPt=(svg,e)=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*VH]};

/* מילוי נקודות: קודם הדגמה, ואז הילד עובר עם האצבע מנקודה לנקודה לפי הסדר */
function trace(box,c,o){box.innerHTML=`<svg class="wbox" viewBox="0 0 100 ${VH}">${LINES}</svg>`;const svg=box.firstChild,G=geom(svg,c);
 const base=el('g',{class:'wbase'},svg);G.forEach(s=>el('path',{d:s.d},base));
 const doneG=el('g',{class:'wdone'},svg),ink=el('g',{class:'wink'},svg),dotsG=el('g',{class:'wdots'},svg),anim=el('g',{class:'wanim'},svg);
 let k=0,j=0,busy=true,finished=false,timer=null,line=null,moved=false,last=null;
 const drawDots=()=>{dotsG.innerHTML='';if(k>=G.length)return;const s=G[k];
  s.dots.forEach((p,i)=>{if(i<j)return;el('circle',{class:i===j?'nx':'dt',cx:p[0],cy:p[1],r:i===j?(s.dot?5.5:4.6):2.4},dotsG)});
  if(j===0){const b=el('g',{class:'wnum on',transform:`translate(${s.dots[0][0]+(s.dots[0][0]>80?-9:9)} ${s.dots[0][1]-7})`},dotsG);el('circle',{r:5},b);const t=el('text',{y:2},b);t.textContent=k+1}
  o.step&&o.step(k,G.length)};
 /* הדגמה: קו אחרי קו, עם מספר וחץ */
 function demo(){busy=true;clearTimeout(timer);anim.innerHTML='';dotsG.innerHTML='';const marks=addMarks(anim,G);let i=0;
  const one=()=>{if(i>=G.length){timer=setTimeout(()=>{anim.innerHTML='';busy=false;drawDots();o.ready&&o.ready()},500);return}
   const s=G[i],p=el('path',{class:'wdemo',d:s.d});anim.insertBefore(p,marks);
   if(s.dot){p.style.strokeDasharray='none';i++;timer=setTimeout(one,450);return}
   p.style.strokeDasharray=s.L;p.style.strokeDashoffset=s.L;const ms=Math.max(500,s.L*13);p.style.transition=`stroke-dashoffset ${ms}ms linear`;
   requestAnimationFrame(()=>requestAnimationFrame(()=>{p.style.strokeDashoffset=0}));i++;timer=setTimeout(one,ms+250)};
  marks.style.opacity=1;timer=setTimeout(one,350)}
 function strokeDone(){const s=G[k];ink.innerHTML='';el('path',{d:s.d,class:'wgood'},doneG);k++;j=0;
  if(k>=G.length){finished=true;dotsG.innerHTML='';o.done&&o.done();return}
  o.stroke&&o.stroke();drawDots()}
 function hit(p){if(k>=G.length)return;const s=G[k];let m=-1;/* את הנקודה הראשונה חייבים לפגוש, ואחר כך מותר לדלג רק על נקודה אחת */
  for(let i=j;i<Math.min(s.dots.length,j?j+2:1);i++)if(d2(p,s.dots[i])<(i===j?11:8)){m=i;break}
  if(m>=0){j=m+1;if(j>=s.dots.length)return strokeDone();drawDots()}}
 svg.addEventListener('pointerdown',e=>{if(busy||finished)return;e.preventDefault();svg.setPointerCapture(e.pointerId);moved=false;const p=toPt(svg,e);
  line=el('polyline',{points:p.join(',')},ink);line.dataset.j0=j;line.dataset.k0=k;last=p;hit(p)});
 svg.addEventListener('pointermove',e=>{if(!line||busy||finished)return;const p=toPt(svg,e);moved=true;line.setAttribute('points',line.getAttribute('points')+' '+p.join(','));
  /* האצבע יכולה לקפוץ בין שתי נקודות מדידה: בודקים גם את הדרך שביניהן */
  const D=d2(last,p);for(let t=3;t<D;t+=3)hit([last[0]+(p[0]-last[0])*t/D,last[1]+(p[1]-last[1])*t/D]);last=p;hit(p)});
 const up=()=>{if(!line)return;const l=line;line=null;
  if(!finished&&+l.dataset.k0===k&&+l.dataset.j0===j){l.classList.add('fade');setTimeout(()=>l.remove(),500);o.miss&&o.miss()}};
 svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 demo();
 return{replay:()=>{if(finished)return;ink.innerHTML='';demo()},
  auto(){clearTimeout(timer);anim.innerHTML='';busy=false;while(!finished){j=G[k].dots.length-1;hit(G[k].dots[j])}}}}

/* הצורות של האותיות לבדיקה: מחשבים פעם אחת לכל אות, ושומרים */
const GC={},gget=(svg,c)=>GC[c]||(GC[c]=geom(svg,c));
/* בתוך מילה: הצורה של הכתב בלי גודל ובלי מקום. נקודות לאורך כל קו (גם לקו קצר ולנקודה יש משקל), סביב המרכז */
/* הערכים נבדקו על אלפי אותיות מדומות: גבוהות, צרות, עקומות, עם קווים זזים וקצוות חסרים */
const NC=48,WM={abs:.7,margin:.1,w:.8,an:true,k:.45};
function cloud(S){S=S.filter(a=>a.length);const tot=S.reduce((s,a)=>s+a.length,0)||1,F=S.flat(),m=F.length||1;
 const mx=F.reduce((s,p)=>s+p[0],0)/m,my=F.reduce((s,p)=>s+p[1],0)/m,vx=F.reduce((s,p)=>s+(p[0]-mx)**2,0)/m,vy=F.reduce((s,p)=>s+(p[1]-my)**2,0)/m,w=WM.w;
 /* גובה ורוחב נמדדים כל אחד לחוד, כך שאות שנכתבה גבוהה או צרה נשארת אותה צורה (קו ישר לא נמתח יותר מדי) */
 let ry=Math.sqrt(vy)||1,rx=Math.sqrt(vx)||1;if(WM.an){rx=Math.max(rx,WM.k*ry);ry=Math.max(ry,WM.k*rx)}else rx=ry=Math.sqrt(vx+vy)||1;
 const N=p=>[(p[0]-mx)/rx,(p[1]-my)/ry],P=[];
 /* לכל נקודה גם הכיוון של הקו בה (בלי חשיבות לאיזה צד כותבים) */
 for(const a of S){const n=a.length,k=Math.max(4,Math.round(NC*n/tot));for(let i=0;i<k;i++){const j=Math.min(n-1,Math.round(i*(n-1)/Math.max(1,k-1))),c=N(a[j]),p=N(a[Math.max(0,j-3)]),q=N(a[Math.min(n-1,j+3)]),dx=q[0]-p[0],dy=q[1]-p[1],L=dx*dx+dy*dy;
  P.push([c[0],c[1],L?w*(dx*dx-dy*dy)/L:0,L?w*2*dx*dy/L:0])}}
 return P}
/* המרחק בין שתי צורות: כמה רחוקה בממוצע כל נקודה מהצורה השנייה, לשני הכיוונים */
function cham(A,B){const f=(X,Y)=>{let s=0;for(const p of X){let m=1e9;for(const q of Y){const d=(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2+(p[3]-q[3])**2;if(d<m)m=d}s+=Math.sqrt(m)}return s/X.length};return(f(A,B)+f(B,A))/2}
const CC={},tcl=(svg,c)=>CC[c]||(CC[c]=cloud(gget(svg,c).map(s=>s.dot?[s.dots[0]]:s.dense)));
const rot=(S,a)=>{if(!a)return S;const F=S.flat(),xs=F.map(p=>p[0]),ys=F.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,k=a*Math.PI/180,co=Math.cos(k),si=Math.sin(k);return S.map(s=>s.map(([x,y])=>[cx+(x-cx)*co-(y-cy)*si,cy+(x-cx)*si+(y-cy)*co]))};
/* מקבלים אם האות הנכונה היא מהקרובות ביותר לכתב, מכל האותיות. פוסלים רק כשאות אחרת קרובה בבירור יותר, או כשהכתב לא דומה לאף אות */

function wordCheck(svg,S,c,alts,rivals){const R=[0,-8,8,-16,16].map(a=>cloud(rot(S,a))),d=x=>Math.min(...R.map(P=>cham(P,tcl(svg,x))));
 const mine=[c,...alts,...(TWIN[c]||[])].flatMap(x=>[x,...(VARS[x]||[])]),dT=Math.min(...mine.map(d));let bx=null,bd=1e9;
 for(const x of rivals){if(mine.includes(x))continue;for(const k of [x,...(VARS[x]||[])]){const v=d(k);if(v<bd){bd=v;bx=x}}}
 const ok=dT<=WM.abs&&dT<=bd*(1+WM.margin);
 return{ok,dT,bd,like:ok?null:bx,why:ok?'':(bd<dT&&bd<=WM.abs?'זה נראה כמו האות '+bx+'. כאן צריך '+c+'.':'האות לא יצאה ברורה. הסתכלו על הדוגמה בירוק.')}}
/* כתיבה חופשית: הילד כותב לבד בין הקווים, ואז בודקים כמה הצורה קרובה לאות */
function free(box,c,alts=[],rivals=null){box.innerHTML=`<svg class="wbox" viewBox="0 0 100 ${VH}">${LINES}</svg>`;const svg=box.firstChild,G=gget(svg,c),GA=alts.map(a=>[a,gget(svg,a)]);
 const ghost=el('g',{class:'wghost'},svg),ink=el('g',{class:'wink free'},svg),over=el('g',{class:'wover'},svg);let line=null,pts=[],sts=[],strokes=0,o_=null;const RG={};
 svg.addEventListener('pointerdown',e=>{e.preventDefault();svg.setPointerCapture(e.pointerId);over.innerHTML='';box.classList.remove('bad','good');const p=toPt(svg,e);line=el('polyline',{points:p.join(',')},ink);pts.push(p);sts.push([p]);strokes++;if(o_&&o_.ink)o_.ink()});
 svg.addEventListener('pointermove',e=>{if(!line)return;const p=toPt(svg,e),l=pts[pts.length-1];if(d2(p,l)<1.2)return;line.setAttribute('points',line.getAttribute('points')+' '+p.join(','));
  const n0=pts.length;for(let t=1.5;t<d2(p,l);t+=1.5)pts.push([l[0]+(p[0]-l[0])*t/d2(p,l),l[1]+(p[1]-l[1])*t/d2(p,l)]);pts.push(p);sts[sts.length-1].push(...pts.slice(n0))});
 const up=()=>{line=null};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 const bb=a=>{const xs=a.map(p=>p[0]),ys=a.map(p=>p[1]);return{x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)}};
 /* מיישרים את מה שנכתב לגודל ולמקום של האות, ואז בודקים שני דברים:
    כמה מהאות מכוסה בכתב, וכמה מהכתב נמצא על האות */
 function one(c,G){const T=G.flatMap(s=>s.dot?[s.dots[0],s.dots[0],s.dots[0]]:s.dense),t=bb(T),u=bb(pts),tw=t.x1-t.x0,th=t.y1-t.y0,uw=Math.max(1,u.x1-u.x0),uh=Math.max(1,u.y1-u.y0);
   let sy=th/uh,sx=(tw<14||uw<14)?sy:tw/uw;sx=Math.min(sy*1.7,Math.max(sy/1.7,sx));
   const cx=(t.x0+t.x1)/2,cy=(t.y0+t.y1)/2,ux=(u.x0+u.x1)/2,uy=(u.y0+u.y1)/2,P=pts.map(p=>[cx+(p[0]-ux)*sx,cy+(p[1]-uy)*sy]);
   const near=(a,B,r)=>a.filter(p=>B.some(q=>Math.abs(p[0]-q[0])<r&&Math.abs(p[1]-q[1])<r&&d2(p,q)<r)).length/a.length;
   const cov=near(T,P,12),prec=near(P,T,12),small=c===c.toLowerCase()&&t.y0>=45,big=c===c.toUpperCase();
   let why='';
   const C1=.88,C2=.78;
   if(big&&uh<34)why='האות הגדולה ארוכה: מהקו העליון ועד הקו של הבסיס.';
   else if(small&&uh>th+26)why='האות הקטנה '+c+' נמוכה: מהקו האמצעי ועד הקו של הבסיס.';
   const ok=!why&&cov>=C1&&prec>=C2;
   if(!ok&&!why)why=cov<C1?'חסר עוד חלק מהאות. הסתכלו על הדוגמה בירוק.':'יש קווים שלא שייכים לאות. הסתכלו על הדוגמה בירוק.';
   return{ok,cov,prec,why}}
 const api={
  on(o){o_=o},
  empty:()=>pts.length<6,
  clear(){ink.innerHTML='';over.innerHTML='';pts=[];sts=[];strokes=0;box.classList.remove('bad','good')},
  show(){over.innerHTML='';G.forEach(s=>el('path',{d:s.d},over))},
  /* רמז: האות בקווים חלשים מתחת לכתב */
  hint(){ghost.innerHTML='';G.forEach(s=>el('path',{d:s.d},ghost))},
  /* אותיות שנראות כמעט אותו דבר בגדולה ובקטנה (כמו c ו־C): גם הצורה השנייה נחשבת נכונה */
  check(){return rivals?wordCheck(svg,sts,c,alts,rivals):oldCheck()},
  /* הקווים שנכתבו, לשמירה של אותיות שלא התקבלו */
  strokes:()=>sts.map(s=>s.filter((p,i)=>i%2===0||i===s.length-1).map(p=>[Math.round(p[0]),Math.round(p[1])])),
  /* לבדיקות בלבד */
  _set(S){sts=S;pts=S.flat()}};
 /* אות בודדת: האות הנכונה, ואם לא — הצורה השנייה (גדולה או קטנה) */
 function oldCheck(){let r=one(c,G);if(!r.ok)for(const [a,g] of GA){const x=one(a,g);if(x.ok){r=x;break}}return r}
 Object.assign(api,{auto(){G.forEach(s=>{const l=el('polyline',{points:s.dense.map(p=>p.join(',')).join(' ')},ink);pts.push(...s.dense);sts.push([...s.dense])})}});return api}

window.WR={ST,trace,free,guideSVG,WM,_t:{wordCheck,cloud,cham,tcl,gget,CC}}})();
