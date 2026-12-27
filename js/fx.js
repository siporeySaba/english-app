/* הינשופה, צלילים וחגיגות (מבוסס על האתר "שלומית לומדת") */
(function(){
const pick=a=>a[Math.floor(Math.random()*a.length)];
const OWLC={purple:['#7b5cff','#5a3fd6','#6a4cf0'],blue:['#3b8bff','#1f62d6','#2f76f0'],pink:['#ff6fb5','#d94a92','#f05ea6'],green:['#2fc27a','#1d9259','#27ad6b'],orange:['#ff9a2e','#d9761a','#f08a22'],teal:['#18b8c9','#0e8d9b','#14a3b3']};
const OWL=(cls='',col='purple',cap=true)=>{const [C0,C1,C2]=OWLC[col]||OWLC.purple;return `<svg class="owl ${cls}" viewBox="0 0 200 232" aria-hidden="true">
<ellipse cx="100" cy="224" rx="58" ry="7" fill="#0002"/>
<path class="wing wing-l" d="M40 112c-22 22-24 62-4 84 12-8 18-42 16-80z" fill="${C1}"/>
<path class="wing wing-r" d="M160 112c22 22 24 62 4 84-12-8-18-42-16-80z" fill="${C1}"/>
<path d="M44 74 30 30l40 24zM156 74l14-44-40 24z" fill="${C2}"/>
<path d="M100 42c46 0 70 36 70 88 0 52-30 88-70 88s-70-36-70-88c0-52 24-88 70-88z" fill="${C0}"/>
<path d="M100 106c30 0 46 24 46 58 0 34-20 52-46 52s-46-18-46-52c0-34 16-58 46-58z" fill="#e2d8ff"/>
<path d="M80 152q6 6 12 0M100 152q6 6 12 0M88 172q6 6 12 0M108 172q6 6 12 0M96 192q6 6 12 0" fill="none" stroke="#bcaaff" stroke-width="4" stroke-linecap="round"/>
<circle cx="72" cy="98" r="28" fill="#fff" stroke="#ffc93c" stroke-width="6"/><circle cx="128" cy="98" r="28" fill="#fff" stroke="#ffc93c" stroke-width="6"/>
<g class="m-norm"><circle cx="76" cy="100" r="13" fill="#22204a"/><circle cx="124" cy="100" r="13" fill="#22204a"/><circle cx="80" cy="95" r="4.5" fill="#fff"/><circle cx="128" cy="95" r="4.5" fill="#fff"/></g>
<g class="m-happy" fill="none" stroke="#22204a" stroke-width="6" stroke-linecap="round"><path d="M60 104q12-16 24 0M116 104q12-16 24 0"/></g>
<g class="m-sad"><circle cx="72" cy="106" r="12" fill="#22204a"/><circle cx="128" cy="106" r="12" fill="#22204a"/></g>
<ellipse class="lid" cx="72" cy="98" rx="30" ry="30" fill="${C0}"/><ellipse class="lid" cx="128" cy="98" rx="30" ry="30" fill="${C0}"/>
<path d="M91 118h18l-9 17z" fill="#ff9a2e"/>
<circle cx="50" cy="128" r="8" fill="#ff8fb5" opacity=".7"/><circle cx="150" cy="128" r="8" fill="#ff8fb5" opacity=".7"/>
<path d="M80 214l-8 9M86 215v11M92 214l8 9M108 214l-8 9M114 215v11M120 214l8 9" stroke="#ff9a2e" stroke-width="5" stroke-linecap="round"/>
${cap?'<path d="M100 10l60 22-60 22-60-22z" fill="#22204a"/><path d="M70 42v14c18 10 42 10 60 0V42" fill="#2e2b60"/><path d="M160 32v26" stroke="#ffc93c" stroke-width="4"/><circle cx="160" cy="62" r="6" fill="#ffc93c"/>':''}
</svg>`};
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="#ffc93c" stroke="#e09a00" stroke-width="1.3" stroke-linejoin="round"/></svg>';
const STAR0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="#e6e0f5" stroke="#c9c0e6" stroke-width="1.3" stroke-linejoin="round"/></svg>';
const FLAME='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z" fill="#ff7a1a"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1.5 1-2.5 3-5z" fill="#ffd45c"/></svg>';
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

let AC;const FX={muted:false};
function tone(seq){if(FX.muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t0=AC.currentTime+.01;
 for(const [f,d,st=0,type='sine',v=.12] of seq){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t0+st);g.gain.setValueAtTime(0,t0+st);g.gain.linearRampToValueAtTime(v,t0+st+.015);g.gain.exponentialRampToValueAtTime(.001,t0+st+d);o.connect(g);g.connect(AC.destination);o.start(t0+st);o.stop(t0+st+d+.03)}}catch(e){}}
const SFX={ok:()=>tone([[660,.14],[880,.14,.08],[1320,.32,.16]]),bad:()=>tone([[240,.22,0,'triangle',.14],[180,.3,.12,'triangle',.12]]),pop:()=>tone([[880,.09,0,'sine',.09]]),
 ding:()=>tone([[1568,.12,0,'sine',.07],[2093,.2,.06,'sine',.05]]),
 win:()=>tone([[523,.14],[659,.14,.11],[784,.14,.22],[1047,.2,.33],[784,.1,.5],[1047,.6,.6]]),
 streak:()=>tone([[784,.1],[988,.1,.08],[1175,.1,.16],[1568,.35,.24]])};
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

/* קונפטי: הרבה פולטים על לולאה אחת */
const P={ps:[],run:false};
const COLS=['#ffc93c','#ff5f6d','#7b5cff','#22c7a0','#2f7bff','#ff9a2e','#ff6fb5'];
function starPath(x,r){x.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath()}
function emit(n,x0,y0,o={}){if(RM())return;n=Math.min(n,Math.max(0,450-P.ps.length));for(let k=0;k<n;k++){const ang=(o.ang??-Math.PI/2)+(Math.random()-.5)*(o.spread??Math.PI*1.2),sp=(o.sp??10)*(.45+Math.random()*.75);
 P.ps.push({x:x0,y:y0,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,s:6+Math.random()*8,c:pick(COLS),r:Math.random()*6,vr:(Math.random()-.5)*.4,k:Math.random()<.25?2:Math.random()<.6?0:1,t:0})}
 if(!P.run)loop()}
function loop(){const c=document.getElementById('fx'),x=c.getContext('2d');P.run=true;
 (function f(){const dpr=devicePixelRatio||1,W=innerWidth,H=innerHeight;if(c.width!==Math.round(W*dpr)||c.height!==Math.round(H*dpr)){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr)}x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
  P.ps=P.ps.filter(p=>p.y<H+40&&p.t<420);
  for(const p of P.ps){p.t++;p.vy+=.28;p.vx*=.986;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;
   if(p.k===0)x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);else if(p.k===1){x.beginPath();x.arc(0,0,p.s/2.4,0,7);x.fill()}else{starPath(x,p.s*.75);x.fill()}x.restore()}
  if(P.ps.length)requestAnimationFrame(f);else{x.clearRect(0,0,W,H);P.run=false}})()}
function confetti(n=120,el){const r=el?.getBoundingClientRect?.();if(r)emit(n,r.left+r.width/2,r.top+r.height/2,{sp:10,spread:Math.PI*1.7});else emit(n,innerWidth/2,innerHeight/3,{sp:15,spread:Math.PI*2})}
function cannons(rounds=3,n=60){for(let k=0;k<rounds;k++)setTimeout(()=>{const H=innerHeight;emit(n,0,H,{ang:-Math.PI/3,spread:.6,sp:24});emit(n,innerWidth,H,{ang:-Math.PI*2/3,spread:.6,sp:24})},k*420)}
function fireworks(n=6){for(let k=0;k<n;k++)setTimeout(()=>{emit(50,innerWidth*(.15+Math.random()*.7),innerHeight*(.12+Math.random()*.35),{spread:Math.PI*2,sp:9});SFX.ding()},k*320)}
const CHEERS=['מדהים!','גאוני!','וואו!','אלופים!','כל הכבוד!','מושלם!','יש!','בול!','סחתיין!','מעולה!','אש!','חזק!'];
function praise(t,big){document.querySelectorAll('.praise').forEach(e=>e.remove());const d=document.createElement('div');d.className='praise'+(big?' big':'');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),1300)}
function toast(t){document.querySelectorAll('.toast').forEach(e=>e.remove());const d=document.createElement('div');d.className='toast';d.innerHTML=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3000)}
function owlMood(o,m){if(!o)return;o.classList.remove('happy','sad','dance');void o.getBoundingClientRect();if(m)o.classList.add(m)}
function flyStar(from,to){if(RM()||!from||!to)return;const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();
 const s=document.createElement('span');s.className='fly';s.innerHTML=STAR;document.body.appendChild(s);
 const x0=a.left+a.width/2,y0=a.top+a.height/2,x1=b.left+b.width/2,y1=b.top+b.height/2;
 const an=s.animate([{transform:`translate(${x0}px,${y0}px) scale(.5)`},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-70}px) scale(1.6) rotate(180deg)`,offset:.45},{transform:`translate(${x1}px,${y1}px) scale(.6) rotate(360deg)`}],{duration:800,easing:'cubic-bezier(.5,0,.5,1)'});
 an.onfinish=()=>{s.remove();SFX.ding();to.classList.remove('bump');void to.offsetWidth;to.classList.add('bump')}}
const MEDAL=st=>{const c=[null,['#e0915a','#b86a35'],['#d9dde6','#a3aab8'],['#ffd45c','#e0a000']][st];if(!c)return'';return `<svg class="medal" viewBox="0 0 120 150" aria-hidden="true"><path d="M30 0h22l14 50H44zM90 0H68L54 50h22z" fill="${st===3?'#ff5f6d':st===2?'#2f7bff':'#22c7a0'}"/><circle cx="60" cy="92" r="46" fill="${c[1]}"/><circle cx="60" cy="92" r="38" fill="${c[0]}"/><path d="M60 64l8 17 18 2-13 12 4 18-17-9-17 9 4-18-13-12 18-2z" fill="#fff" opacity=".9"/></svg>`};
window.FX=Object.assign(FX,{OWL,OWLC,STAR,STAR0,FLAME,SPK,SFX,confetti,cannons,fireworks,praise,toast,owlMood,flyStar,MEDAL,CHEERS,pick,RM});
})();
