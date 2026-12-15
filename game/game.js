"use strict";
/* Double Take — game logic: levels, scoring, timer, hints, sound, confetti. */
const $=id=>document.getElementById(id);
const state={
  level:0, found:new Set(), score:0, levelScore:0, mistakes:0, streak:0,
  hints:3, seconds:0, running:false, paused:false, sound:true,
  unlocked:1, completed:new Set(), best:Number(localStorage.getItem("double-take-best")||0),
};
const PRAISE=["Sharp eyes!","Got it!","Exactly right!","Well spotted!","There it is!","Keen eye!"];
let timerId=null, audioCtx=null;

function fmt(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");}
function level(){return LEVELS[state.level];}

function beep(freq,dur,type,vol,when){
  if(!state.sound)return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    const t=audioCtx.currentTime+(when||0),o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.type=type||"sine";o.frequency.value=freq;
    g.gain.setValueAtTime(vol||.14,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
    o.connect(g).connect(audioCtx.destination);o.start(t);o.stop(t+dur+.02);
  }catch(e){/* sound is a garnish, never a blocker */}
}
const sfx={
  found(){beep(660,.14,"sine",.16);beep(880,.2,"sine",.16,.09);beep(1320,.26,"triangle",.12,.18);},
  wrong(){beep(196,.22,"sawtooth",.07);beep(147,.3,"sawtooth",.06,.08);},
  hint(){beep(1046,.16,"triangle",.12);beep(1568,.22,"triangle",.1,.1);},
  win(){[523,659,784,1046,1318].forEach((f,i)=>beep(f,.34,"triangle",.15,i*.13));},
  click(){beep(520,.07,"triangle",.08);}
};

function toast(msg,ms){
  const t=$("toast");t.textContent=msg;t.classList.add("show");
  clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),ms||1700);
}

function buildLevelNav(){
  const nav=$("levels");nav.innerHTML="";
  LEVELS.forEach((lv,i)=>{
    const b=document.createElement("button");
    b.className="level-btn"+(i===state.level?" active":"")+(state.completed.has(i)?" done":"")+(i>=state.unlocked?" locked":"");
    b.textContent=(i+1)+". "+lv.name+(i>=state.unlocked?" 🔒":"");
    b.disabled=i>=state.unlocked;
    b.onclick=()=>{sfx.click();startLevel(i);};
    nav.appendChild(b);
  });
}

function drawScenes(){
  for(const [id,v] of [["canvasA",0],["canvasB",1]]){
    const cv=$(id),c=cv.getContext("2d");
    c.clearRect(0,0,W,H);level().draw(c,v);
    if(state.paused){c.fillStyle="rgba(32,36,58,.72)";c.fillRect(0,0,W,H);
      txt(c,"Paused",W/2,H/2-8,42,"#ffffff");txt(c,"Press P or the Pause button to keep looking",W/2,H/2+30,16,"#ffd98e","center",650);}
  }
}

function renderMarkers(){
  for(const side of["A","B"]){
    const box=$("markers"+side);box.innerHTML="";
    level().diffs.forEach((d,i)=>{
      if(!state.found.has(i))return;
      const m=document.createElement("div");m.className="marker";
      m.style.left=(d.x/W*100)+"%";m.style.top=(d.y/H*100)+"%";
      const size=d.r*2/W*100;m.style.width=size+"%";m.style.aspectRatio="1";
      box.appendChild(m);
    });
  }
  const dots=$("dots");dots.innerHTML="";
  level().diffs.forEach((d,i)=>{
    const dot=document.createElement("span");
    dot.className="dot"+(state.found.has(i)?" found":"");dots.appendChild(dot);
  });
  drawCursor();
}

function renderParBar(){
  const par=level().time,pct=Math.min(100,state.seconds/par*100);
  const fill=$("parFill");fill.style.width=pct+"%";
  fill.classList.toggle("over",state.seconds>par);
  $("parNote").textContent=state.seconds<=par
    ?fmt(par-state.seconds)+" of par left — finish early for a bonus"
    :fmt(state.seconds-par)+" over par — the hunt goes on";
}
function renderFoundChips(){
  const box=$("foundChips");box.innerHTML="";
  level().diffs.forEach((d,i)=>{
    if(!state.found.has(i))return;
    const chip=document.createElement("span");chip.className="chip";chip.textContent=d.label;
    box.appendChild(chip);
  });
}
function renderHud(){
  const total=level().diffs.length,found=state.found.size;
  renderParBar();renderFoundChips();
  $("score").textContent=state.score;
  $("timer").textContent=fmt(state.seconds);
  $("remaining").textContent=total-found;
  $("mistakes").textContent=state.mistakes;
  $("foundText").textContent=found+" of "+total+" found";
  $("hintsLeft").textContent=state.hints;
  $("hintBtn").disabled=state.hints<=0||found>=total;
  $("best").textContent=Math.max(state.best,state.score);
  $("streak").textContent="×"+state.streak;
  $("levelMeta").textContent="Level "+(state.level+1)+" · "+level().diff+" · "+total+" differences · par "+fmt(level().time);
  $("pauseBtn").textContent=state.paused?"Resume":"Pause";
}

function startLevel(i){
  state.level=i;state.found=new Set();state.mistakes=0;state.streak=0;
  state.hints=3;state.seconds=0;state.levelScore=0;state.paused=false;state.running=true;
  $("overlay").hidden=true;
  $("sceneTitle").textContent=level().name;
  $("sceneSub").textContent=level().sub;
  buildLevelNav();drawScenes();renderMarkers();renderHud();
  clearInterval(timerId);
  timerId=setInterval(()=>{if(state.running&&!state.paused){state.seconds++;$("timer").textContent=fmt(state.seconds);renderParBar();}},1000);
}

function addScore(n){state.score=Math.max(0,state.score+n);state.levelScore+=n;}

const cursor={x:W/2,y:H/2,side:"B",visible:false};
function drawCursor(){
  document.querySelectorAll(".crosshair").forEach(el=>el.remove());
  if(!cursor.visible)return;
  const el=document.createElement("div");el.className="crosshair";
  el.style.left=(cursor.x/W*100)+"%";el.style.top=(cursor.y/H*100)+"%";
  $("markers"+cursor.side).appendChild(el);
}
function moveCursor(dx,dy){
  cursor.visible=true;
  cursor.x=Math.max(8,Math.min(W-8,cursor.x+dx));
  cursor.y=Math.max(8,Math.min(H-8,cursor.y+dy));
  drawCursor();
}
function onPick(evt,side){
  const box=$("box"+side),rect=box.getBoundingClientRect();
  const x=(evt.clientX-rect.left)/rect.width*W, y=(evt.clientY-rect.top)/rect.height*H;
  pickAt(x,y,side);
}
function pickAt(x,y,side){
  if(!state.running||state.paused)return;
  const box=$("box"+side);
  const idx=level().diffs.findIndex((d,i)=>!state.found.has(i)&&Math.hypot(x-d.x,y-d.y)<=Math.max(d.r,30));
  if(idx>=0){
    state.found.add(idx);state.streak++;
    const gained=100+Math.min(50,(state.streak-1)*10);
    addScore(gained);sfx.found();
    renderMarkers();renderHud();
    const left=level().diffs.length-state.found.size;
    toast(PRAISE[Math.floor(Math.random()*PRAISE.length)]+" +"+gained+" · "+level().diffs[idx].label+(left?" · "+left+" to go":""));
    if(left===0)completeLevel();
  }else{
    state.mistakes++;state.streak=0;addScore(-25);sfx.wrong();
    box.classList.remove("shake");void box.offsetWidth;box.classList.add("shake");
    const xEl=document.createElement("div");xEl.className="wrong-x";xEl.textContent="✕";
    xEl.style.left=(x/W*100)+"%";xEl.style.top=(y/H*100)+"%";
    $("markers"+side).appendChild(xEl);setTimeout(()=>xEl.remove(),850);
    toast("Not there — −25. Keep looking…",1200);
    renderHud();
  }
}

function useHint(){
  if(state.hints<=0||state.paused||!state.running)return;
  const left=level().diffs.map((d,i)=>i).filter(i=>!state.found.has(i));
  if(!left.length)return;
  state.hints--;addScore(-40);sfx.hint();
  const d=level().diffs[left[Math.floor(Math.random()*left.length)]];
  for(const side of["A","B"]){
    const m=document.createElement("div");m.className="marker hinting";
    m.style.left=(d.x/W*100)+"%";m.style.top=(d.y/H*100)+"%";
    m.style.width=(d.r*2.2/W*100)+"%";m.style.aspectRatio="1";
    $("markers"+side).appendChild(m);setTimeout(()=>m.remove(),2300);
  }
  toast("Hint: look for "+d.label+" (−40)",2200);
  renderHud();
}

function completeLevel(){
  state.running=false;state.completed.add(state.level);
  state.unlocked=Math.max(state.unlocked,Math.min(LEVELS.length,state.level+2));
  const par=level().time;
  const timeBonus=Math.max(0,Math.round((par-state.seconds)*2));
  const cleanBonus=state.mistakes===0?250:state.mistakes<=2?100:0;
  addScore(timeBonus+cleanBonus);
  if(state.score>state.best){state.best=state.score;localStorage.setItem("double-take-best",String(state.best));}
  sfx.win();confetti();buildLevelNav();renderHud();
  const stars=state.mistakes===0&&state.seconds<=par?"★★★":state.mistakes<=3?"★★☆":"★☆☆";
  const last=state.level===LEVELS.length-1;
  $("cardBadge").textContent=last?"🏆":"★";
  $("cardTitle").textContent=last?"Every scene solved!":"Scene complete! "+stars;
  $("cardText").textContent=last
    ?"You found every difference in all six scenes. The café cat is impressed."
    :"You found all "+level().diffs.length+" differences in "+level().name+".";
  $("cardStats").innerHTML=
    "<div><label>Time</label><strong>"+fmt(state.seconds)+"</strong></div>"+
    "<div><label>Time bonus</label><strong>+"+timeBonus+"</strong></div>"+
    "<div><label>Mistakes</label><strong>"+state.mistakes+"</strong></div>"+
    "<div><label>Score</label><strong>"+state.score+"</strong></div>";
  $("nextBtn").textContent=last?"Play from the start ↺":"Next scene →";
  setTimeout(()=>{$("overlay").hidden=false;},650);
}

function confetti(){
  const cv=$("confetti"),c=cv.getContext("2d");
  const cols=["#ff6b5e","#ffb627","#0e9594","#6c5ce7","#ff8fab"];
  const parts=Array.from({length:150},()=>({
    x:Math.random()*cv.width,y:-20-Math.random()*180,
    vx:(Math.random()-.5)*2.4,vy:2.4+Math.random()*3.2,
    s:5+Math.random()*7,r:Math.random()*6.28,vr:(Math.random()-.5)*.3,
    col:cols[Math.floor(Math.random()*cols.length)]
  }));
  let frames=0;
  (function step(){
    c.clearRect(0,0,cv.width,cv.height);
    for(const p of parts){
      p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
      c.save();c.translate(p.x,p.y);c.rotate(p.r);
      c.fillStyle=p.col;c.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);c.restore();
    }
    if(++frames<150)requestAnimationFrame(step);
    else c.clearRect(0,0,cv.width,cv.height);
  })();
}

function togglePause(){
  if(!state.running)return;
  state.paused=!state.paused;drawScenes();renderHud();
  if(state.paused)toast("Paused — no peeking while the clock rests",1400);
}

/* Screenshot staging: ?shot=play&level=3&found=3 freezes a lively board. */
function stageFromQuery(){
  const q=new URLSearchParams(location.search);
  if(!q.has("shot"))return false;
  const lv=Math.min(LEVELS.length-1,Math.max(0,Number(q.get("level")||0)));
  state.unlocked=LEVELS.length;
  for(let i=0;i<lv;i++)state.completed.add(i);
  startLevel(lv);
  const shot=q.get("shot");
  if(shot==="play"||shot==="end"){
    const n=shot==="end"?level().diffs.length:Number(q.get("found")||3);
    for(let i=0;i<Math.min(n,level().diffs.length);i++)state.found.add(i);
    state.score=Number(q.get("score")||(n*120+240));
    state.seconds=Number(q.get("time")||74);
    state.streak=Math.min(n,4);state.mistakes=1;state.hints=2;
    renderMarkers();renderHud();
    if(shot==="end"){state.completed.add(lv);buildLevelNav();confetti();
      setTimeout(()=>{completeLevel();state.seconds=Number(q.get("time")||74);},350);}
    else toast("Sharp eyes! +120 · "+(level().diffs.length-n)+" to go",60000);
  }
  return true;
}

$("boxA").addEventListener("click",e=>onPick(e,"A"));
$("boxB").addEventListener("click",e=>onPick(e,"B"));
$("hintBtn").onclick=useHint;
$("pauseBtn").onclick=togglePause;
$("restartBtn").onclick=()=>{sfx.click();startLevel(state.level);};
$("soundBtn").onclick=e=>{
  state.sound=!state.sound;
  e.currentTarget.textContent=state.sound?"Sound on":"Sound off";
  e.currentTarget.setAttribute("aria-pressed",String(state.sound));
  if(state.sound)sfx.click();
};
$("nextBtn").onclick=()=>startLevel(state.level===LEVELS.length-1?0:state.level+1);
$("replayBtn").onclick=()=>startLevel(state.level);
document.addEventListener("keydown",e=>{
  const k=e.key.toLowerCase(),step=e.shiftKey?42:14;
  if(k==="arrowleft"){e.preventDefault();moveCursor(-step,0);}
  else if(k==="arrowright"){e.preventDefault();moveCursor(step,0);}
  else if(k==="arrowup"){e.preventDefault();moveCursor(0,-step);}
  else if(k==="arrowdown"){e.preventDefault();moveCursor(0,step);}
  else if(k==="tab"){e.preventDefault();cursor.side=cursor.side==="A"?"B":"A";cursor.visible=true;drawCursor();toast("Crosshair on picture "+cursor.side+" — Enter to pick",900);}
  else if(k==="enter"&&cursor.visible)pickAt(cursor.x,cursor.y,cursor.side);
  else if(k==="h")useHint();
  else if(k==="p")togglePause();
  else if(k==="r")startLevel(state.level);
  else if(k>="1"&&k<="6"&&Number(k)<=state.unlocked)startLevel(Number(k)-1);
});

if(!stageFromQuery())startLevel(0);
