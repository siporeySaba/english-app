/* שושו הארנבת, צלילים וחגיגות */
(function(){
const pick=a=>a[Math.floor(Math.random()*a.length)];
const INK='#4a4036';
const FUR={white:['#fffaf3','#f2b3a0','#f7eddd'],sand:['#ecd3b0','#e9a48f','#faf1e2'],gray:['#d6d8de','#f0ad9f','#f1f2f5'],sun:['#f2d8a2','#eba98f','#fbf2df'],sky:['#c4dbe6','#f0ad9f','#eef5f8'],leaf:['#cfe0c4','#f0ad9f','#f2f7ee']};
const BUN=(cls='',col='white',flower=true)=>{const [F,P,B]=FUR[col]||FUR.white;const s=`stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;return `<svg class="bun ${cls}" viewBox="0 0 200 240" aria-hidden="true">
<ellipse cx="100" cy="233" rx="62" ry="6" fill="#4a40361f"/>
<g class="ear ear-l"><path d="M80 90C62 68 56 30 66 12c14-6 28 32 28 74z" fill="${F}" ${s}/><path d="M81 80C72 64 68 40 72 27c6 3 12 28 14 50z" fill="${P}"/></g>
<g class="ear ear-r"><path d="M120 90C138 68 144 30 134 12c-14-6-28 32-28 74z" fill="${F}" ${s}/><path d="M119 80C128 64 132 40 128 27c-6 3-12 28-14 50z" fill="${P}"/></g>
<ellipse cx="76" cy="226" rx="19" ry="9" fill="${F}" ${s}/><ellipse cx="124" cy="226" rx="19" ry="9" fill="${F}" ${s}/>
<path d="M100 140c34 0 54 28 54 58 0 22-20 30-54 30s-54-8-54-30c0-30 20-58 54-58z" fill="${F}" ${s}/>
<ellipse cx="100" cy="196" rx="27" ry="24" fill="${B}"/>
<path class="arm arm-l" d="M64 168c-12 6-16 20-9 26 7 4 15-5 17-15" fill="${F}" ${s}/>
<path class="arm arm-r" d="M136 168c12 6 16 20 9 26-7 4-15-5-17-15" fill="${F}" ${s}/>
<ellipse cx="100" cy="118" rx="54" ry="45" fill="${F}" ${s}/>
<g class="m-norm"><ellipse cx="81" cy="114" rx="6.5" ry="8.5" fill="${INK}"/><ellipse cx="119" cy="114" rx="6.5" ry="8.5" fill="${INK}"/><circle cx="83.5" cy="110.5" r="2.4" fill="#fff"/><circle cx="121.5" cy="110.5" r="2.4" fill="#fff"/></g>
<g class="m-happy" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M72 117q9-11 18 0M110 117q9-11 18 0"/></g>
<g class="m-sad"><ellipse cx="81" cy="118" rx="5.5" ry="6.5" fill="${INK}"/><ellipse cx="119" cy="118" rx="5.5" ry="6.5" fill="${INK}"/><path d="M71 104l14 5M129 104l-14 5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>
<ellipse class="lid" cx="81" cy="114" rx="9" ry="11" fill="${F}"/><ellipse class="lid" cx="119" cy="114" rx="9" ry="11" fill="${F}"/>
<circle cx="64" cy="133" r="8" fill="#f4887a" opacity=".55"/><circle cx="136" cy="133" r="8" fill="#f4887a" opacity=".55"/>
<path d="M93 127h14l-7 8z" fill="#d9795f" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M100 135v5M100 140q-6 6-11 1M100 140q6 6 11 1" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
${flower?`<g class="flw" transform="translate(146 30)">${[0,72,144,216,288].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*9).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*9).toFixed(1)}" r="7.5" fill="#f0c98a" stroke="${INK}" stroke-width="2.5"/>`).join('')}<circle r="6" fill="#d9795f" stroke="${INK}" stroke-width="2.5"/></g>`:''}
</svg>`};
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="#f0c98a" stroke="#4a4036" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const STAR0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="#fff" stroke="#4a403655" stroke-width="1.6" stroke-linejoin="round"/></svg>';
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
const COLS=['#f0c98a','#d9795f','#eea883','#a3bf9f','#7f9e7e','#9cc3d5','#4a4036'];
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
function mood(o,m){if(!o)return;o.classList.remove('happy','sad','dance');void o.getBoundingClientRect();if(m)o.classList.add(m)}
function flyStar(from,to){if(RM()||!from||!to)return;const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();
 const s=document.createElement('span');s.className='fly';s.innerHTML=STAR;document.body.appendChild(s);
 const x0=a.left+a.width/2,y0=a.top+a.height/2,x1=b.left+b.width/2,y1=b.top+b.height/2;
 const an=s.animate([{transform:`translate(${x0}px,${y0}px) scale(.5)`},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-70}px) scale(1.6) rotate(180deg)`,offset:.45},{transform:`translate(${x1}px,${y1}px) scale(.6) rotate(360deg)`}],{duration:800,easing:'cubic-bezier(.5,0,.5,1)'});
 an.onfinish=()=>{s.remove();SFX.ding();to.classList.remove('bump');void to.offsetWidth;to.classList.add('bump')}}
const MEDAL=st=>{const c=[null,"#e79b6a","#d9dde6","#f0c98a"][st];if(!c)return"";return `<svg class="medal" viewBox="0 0 120 150" aria-hidden="true"><path d="M32 2h22l12 48H46zM88 2H66L54 50h22z" fill="${st===3?"#d9795f":st===2?"#9cc3d5":"#a3bf9f"}" stroke="#4a4036" stroke-width="4" stroke-linejoin="round"/><circle cx="64" cy="96" r="44" fill="#4a4036"/><circle cx="60" cy="92" r="44" fill="${c}" stroke="#4a4036" stroke-width="4"/><path d="M60 66l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z" fill="#fff" stroke="#4a4036" stroke-width="3" stroke-linejoin="round"/></svg>`};
window.FX=Object.assign(FX,{BUN,FUR,STAR,STAR0,FLAME,SPK,SFX,confetti,cannons,fireworks,praise,toast,mood,flyStar,MEDAL,CHEERS,pick,RM});
})();
