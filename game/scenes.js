"use strict";
/* Double Take — six original hand-drawn canvas scenes.
   Every scene is drawn twice from the same code; variant 1 flips exactly
   the listed differences, so the two pictures can never drift apart. */
const W = 560, H = 420;
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function circ(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=fill;c.fill();}
function ell(c,x,y,rx,ry,fill,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,7);c.fillStyle=fill;c.fill();}
function rect(c,x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h);}
function tri(c,x1,y1,x2,y2,x3,y3,fill){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineTo(x3,y3);c.closePath();c.fillStyle=fill;c.fill();}
function line(c,x1,y1,x2,y2,stroke,w){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=stroke;c.lineWidth=w||3;c.lineCap="round";c.stroke();}
function txt(c,s,x,y,size,fill,align,weight){c.fillStyle=fill;c.font=(weight||800)+" "+size+"px 'Avenir Next','Segoe UI',sans-serif";c.textAlign=align||"center";c.textBaseline="middle";c.fillText(s,x,y);}
function cloud(c,x,y,s,fill){ell(c,x,y,34*s,17*s,fill);ell(c,x-26*s,y+5*s,24*s,13*s,fill);ell(c,x+28*s,y+5*s,26*s,14*s,fill);ell(c,x+2*s,y-11*s,24*s,15*s,fill);}
function tree(c,x,y,s,leaf,trunk){rect(c,x-6*s,y,12*s,58*s,trunk||"#7a4a2b");circ(c,x,y-28*s,40*s,leaf);circ(c,x-32*s,y-6*s,28*s,leaf);circ(c,x+32*s,y-6*s,28*s,leaf);circ(c,x,y-58*s,30*s,leaf);}
function flower(c,x,y,petal,center,s){s=s||1;for(let i=0;i<5;i++){const a=i/5*Math.PI*2-Math.PI/2;ell(c,x+Math.cos(a)*7*s,y+Math.sin(a)*7*s,6*s,6*s,petal);}circ(c,x,y,4.5*s,center||"#ffb627");}
function bird(c,x,y,s,fill){ell(c,x,y,13*s,9*s,fill);circ(c,x+11*s,y-6*s,7*s,fill);tri(c,x+17*s,y-6*s,x+26*s,y-3*s,x+17*s,y-1*s,"#ffb627");circ(c,x+13*s,y-8*s,1.8*s,"#20243a");ell(c,x-3*s,y-2*s,8*s,5*s,"rgba(0,0,0,.18)",-.5);tri(c,x-12*s,y,x-24*s,y-7*s,x-22*s,y+4*s,fill);}
function cat(c,x,y,s,fur){ell(c,x,y,20*s,13*s,fur);circ(c,x+17*s,y-11*s,11*s,fur);tri(c,x+9*s,y-19*s,x+11*s,y-29*s,x+17*s,y-20*s,fur);tri(c,x+19*s,y-20*s,x+25*s,y-29*s,x+27*s,y-18*s,fur);circ(c,x+20*s,y-12*s,1.8*s,"#20243a");c.beginPath();c.arc(x-20*s,y-4*s,13*s,Math.PI*.7,Math.PI*1.75);c.strokeStyle=fur;c.lineWidth=6*s;c.lineCap="round";c.stroke();line(c,x-8*s,y+11*s,x-8*s,y+17*s,fur,5*s);line(c,x+10*s,y+11*s,x+10*s,y+17*s,fur,5*s);}
function stars(c,list,fill){c.fillStyle=fill||"#ffe9a8";for(const [x,y,r] of list){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*.45:r;const px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();c.fill();}}

/* ---------------- 1 · The Corner Café (7) ---------------- */
function drawCafe(c,v){
  const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#bfe7f2");sky.addColorStop(.7,"#fdf0d0");sky.addColorStop(1,"#f7dfae");
  rect(c,0,0,W,H,sky);circ(c,498,52,26,"#ffd166");cloud(c,92,46,.85,"rgba(255,255,255,.92)");cloud(c,330,34,.6,"rgba(255,255,255,.8)");
  rect(c,0,150,74,220,"#e8b4a0");rect(c,486,138,74,232,"#a8c3b8");
  for(let i=0;i<3;i++){rect(c,14,176+i*56,20,30,"#fff3d6");rect(c,42,176+i*56,20,30,"#ffe3ae");rect(c,500,166+i*56,20,30,"#fff3d6");rect(c,528,166+i*56,20,30,"#ffe3ae");}
  rect(c,74,108,412,262,"#fff6e3");rect(c,74,108,412,16,"#d96f4e");
  txt(c,"CAFÉ  LUMIÈRE",280,146,27,"#7a3b26");
  if(!v){circ(c,112,146,15,"#0e9594");txt(c,"☕",112,147,16,"#fff");}
  else{circ(c,112,146,15,"#0e9594");txt(c,"✿",112,147,16,"#fff");}
  // awning — difference: stripe colour
  const awn=v?"#ff6b5e":"#0e9594";
  for(let i=0;i<9;i++){c.beginPath();c.moveTo(96+i*41,176);c.lineTo(137+i*41,176);c.lineTo(146+i*41,208);c.lineTo(88+i*41,208);c.closePath();c.fillStyle=i%2?"#fffaf0":awn;c.fill();}
  for(let i=0;i<9;i++)circ(c,108+i*41,208,20,i%2?"#fffaf0":awn);
  rect(c,96,208,368,8,"rgba(0,0,0,.08)");
  // windows + door
  rr(c,104,232,118,104,10);c.fillStyle="#bfe3ea";c.fill();c.strokeStyle="#8a5a3b";c.lineWidth=5;c.stroke();
  line(c,163,232,163,336,"#8a5a3b",4);ell(c,134,262,20,10,"rgba(255,255,255,.55)",-.6);
  rr(c,338,232,118,104,10);c.fillStyle="#bfe3ea";c.fill();c.strokeStyle="#8a5a3b";c.lineWidth=5;c.stroke();
  line(c,397,232,397,336,"#8a5a3b",4);ell(c,368,262,20,10,"rgba(255,255,255,.55)",-.6);
  rr(c,244,228,72,142,8);c.fillStyle="#7a4a2b";c.fill();rr(c,256,242,48,62,6);c.fillStyle="#ffe9b8";c.fill();circ(c,306,316,5,"#ffb627");
  // clock — difference: time
  circ(c,455,86,27,"#fffaf0");c.beginPath();c.arc(455,86,27,0,7);c.strokeStyle="#7a3b26";c.lineWidth=5;c.stroke();
  const ha=v?4.6:10.17, ma=v?35:10;
  line(c,455,86,455+Math.sin(ha/12*6.283)*14,86-Math.cos(ha/12*6.283)*14,"#20243a",4);
  line(c,455,86,455+Math.sin(ma/60*6.283)*20,86-Math.cos(ma/60*6.283)*20,"#20243a",3);circ(c,455,86,3.5,"#ff6b5e");
  // cat on sill — difference: present / gone
  if(!v)cat(c,392,322,.95,"#f29b4a");else{ell(c,392,330,26,7,"#e8d9bd");}
  // pavement + tables
  rect(c,0,370,W,50,"#d9c6a5");for(let i=0;i<8;i++)line(c,i*76,370,i*76-18,420,"rgba(122,74,43,.25)",3);
  ell(c,168,392,62,13,"rgba(0,0,0,.12)");ell(c,168,362,54,13,"#fff");rect(c,164,362,8,28,"#8a5a3b");
  // cup + steam — difference: steam
  rr(c,150,342,26,18,4);c.fillStyle="#ff6b5e";c.fill();c.beginPath();c.arc(180,351,7,-1.2,1.2);c.strokeStyle="#ff6b5e";c.lineWidth=4;c.stroke();
  if(!v){c.strokeStyle="rgba(107,113,148,.75)";c.lineWidth=3;c.lineCap="round";for(const dx of[-6,4]){c.beginPath();c.moveTo(163+dx,336);c.bezierCurveTo(157+dx,326,170+dx,320,163+dx,310);c.stroke();}}
  // cake stand — difference: cherry
  ell(c,212,356,24,6,"#dceef5");tri(c,196,354,228,354,212,332,"#fff1f2");rect(c,196,348,32,6,"#ffb3c1");
  if(!v)circ(c,212,330,6,"#e23b5e");
  // planter — difference: flower colour
  rr(c,28,378,80,30,6);c.fillStyle="#b56545";c.fill();
  for(let i=0;i<5;i++){const x=42+i*16;line(c,x,380,x,362,"#3e9b4f",3);flower(c,x,356,"#ff8fab","#fff3d6",.95);}
  ell(c,430,392,58,12,"rgba(0,0,0,.12)");ell(c,430,364,50,12,"#fff");rect(c,426,364,8,26,"#8a5a3b");
  rr(c,414,344,24,17,4);c.fillStyle="#0e9594";c.fill();
  // hanging sign — difference: open / closed
  line(c,486,196,516,196,"#20243a",4);rr(c,492,196,58,34,7);c.fillStyle=v?"#8a8fa8":"#ffb627";c.fill();
  txt(c,v?"CLOSED":"OPEN",521,214,v?11:14,"#20243a");
  bird(c,250,64,.8,"#6c5ce7");bird(c,292,84,.6,"#ff8fab");
}

/* ---------------- 2 · The Garden Gate (8) ---------------- */
function drawGarden(c,v){
  const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#aee3f5");sky.addColorStop(1,"#eafbe7");
  rect(c,0,0,W,H,sky);
  if(!v){circ(c,74,64,30,"#ffd166");for(let i=0;i<8;i++){const a=i/8*6.283;line(c,74+Math.cos(a)*38,64+Math.sin(a)*38,74+Math.cos(a)*48,64+Math.sin(a)*48,"#ffb627",4);}}
  else cloud(c,74,64,1.15,"#ffffff");
  cloud(c,300,48,.8,"rgba(255,255,255,.9)");cloud(c,470,78,.65,"rgba(255,255,255,.85)");
  ell(c,90,330,230,110,"#9ad67e");ell(c,480,340,240,115,"#7fc96a");rect(c,0,348,W,72,"#6fbf5a");
  // cottage
  rect(c,356,168,150,118,"#fff3d6");tri(c,344,172,431,104,518,172,"#d96f4e");rect(c,414,226,38,60,"#7a4a2b");circ(c,444,258,4,"#ffb627");
  rr(c,372,192,34,34,5);c.fillStyle=v?"#6c5ce7":"#bfe3ea";c.fill();c.strokeStyle="#8a5a3b";c.lineWidth=4;c.stroke();line(c,389,192,389,226,"#8a5a3b",3);
  rr(c,462,192,34,34,5);c.fillStyle="#bfe3ea";c.fill();c.strokeStyle="#8a5a3b";c.lineWidth=4;c.stroke();line(c,479,192,479,226,"#8a5a3b",3);
  rect(c,470,116,20,42,"#b56545");
  if(!v){ell(c,482,100,10,8,"rgba(255,255,255,.9)");ell(c,492,82,13,10,"rgba(255,255,255,.75)");ell(c,506,62,16,12,"rgba(255,255,255,.55)");}
  // apple tree — difference: apple colour
  tree(c,128,238,1.25,"#3e9b4f");
  const apples=[[92,196],[128,168],[164,196],[108,228],[150,230],[128,206]];
  for(const [x,y] of apples)circ(c,x,y,8,v?"#ffd166":"#e23b2e");
  // fence + gate
  for(let x=8;x<W;x+=34){if(x>238&&x<330)continue;rect(c,x,300,16,58,"#fffaf0");tri(c,x,300,x+8,288,x+16,300,"#fffaf0");}
  rect(c,0,316,W,7,"rgba(255,250,240,.85)");rect(c,0,340,W,7,"rgba(255,250,240,.85)");
  rr(c,244,296,82,66,6);c.strokeStyle="#8a5a3b";c.lineWidth=6;c.stroke();line(c,244,296,326,362,"#8a5a3b",5);
  // path
  tri(c,262,420,312,420,296,362,278,362,"#e8d9bd");
  // watering can — difference: present / bucket
  if(!v){rr(c,196,368,40,30,7);c.fillStyle="#0e9594";c.fill();tri(c,196,376,172,360,196,392,"#0b7c7b");c.beginPath();c.arc(216,368,14,Math.PI,0);c.strokeStyle="#0b7c7b";c.lineWidth=5;c.stroke();}
  else{tri(c,196,398,236,398,230,366,202,366,"#ff6b5e");rect(c,198,362,36,7,"#d6453a");}
  // bird on fence — difference: colour
  bird(c,66,282,1,v?"#ff8fab":"#4a90d9");
  // butterfly — difference: present / gone
  if(!v){ell(c,318,150,15,10,"#b388ff",-.6);ell(c,348,150,15,10,"#b388ff",.6);ell(c,320,168,12,8,"#ff8fab",.5);ell(c,346,168,12,8,"#ff8fab",-.5);ell(c,333,160,4,14,"#20243a");line(c,333,148,324,134,"#20243a",2);line(c,333,148,342,134,"#20243a",2);}
  // flowers row — difference: one tall sunflower
  const cols=["#ff8fab","#ffd166","#b388ff","#ff6b5e","#ffffff"];
  for(let i=0;i<11;i++){const x=30+i*50,y=398-(i%3)*8;line(c,x,420,x,y+8,"#2f7d3c",3);flower(c,x,y,cols[i%5],"#ffb627",1.05);}
  if(v){line(c,480,420,480,338,"#2f7d3c",5);for(let i=0;i<10;i++){const a=i/10*6.283;ell(c,480+Math.cos(a)*17,322+Math.sin(a)*17,11,6,"#ffd166",a);}circ(c,480,322,14,"#7a4a2b");}
  // mushrooms — difference: count
  for(const [x,s] of [[392,1],[428,.75]]){rect(c,x-5*s,392,10*s,18*s,"#fff3d6");c.beginPath();c.arc(x,392,17*s,Math.PI,0);c.fillStyle="#e23b2e";c.fill();circ(c,x-6*s,384*s?384:384,3.5,"#fff");circ(c,x+7*s,380,3,"#fff");}
}

/* ---------------- 3 · Harbor Morning (8) ---------------- */
function drawHarbor(c,v){
  const sky=c.createLinearGradient(0,0,0,260);sky.addColorStop(0,"#8fd3f4");sky.addColorStop(1,"#ffe8c2");
  rect(c,0,0,W,262,sky);circ(c,84,62,28,"#ffd166");cloud(c,250,54,.8,"rgba(255,255,255,.92)");cloud(c,440,40,.6,"rgba(255,255,255,.85)");
  const sea=c.createLinearGradient(0,262,0,H);sea.addColorStop(0,"#2aa7b8");sea.addColorStop(1,"#14707f");
  rect(c,0,262,W,158,sea);
  c.strokeStyle="rgba(255,255,255,.5)";c.lineWidth=3;c.lineCap="round";
  for(let i=0;i<14;i++){const x=(i*83)%540+10,y=286+(i*37)%112;c.beginPath();c.arc(x,y,16,Math.PI*1.15,Math.PI*1.7);c.stroke();}
  // lighthouse — difference: stripe colour
  tri(c,452,262,492,262,484,120,460,120,"#fffaf0");
  const stripe=v?"#0e9594":"#e23b2e";
  c.save();c.beginPath();c.moveTo(452,262);c.lineTo(492,262);c.lineTo(484,120);c.lineTo(460,120);c.closePath();c.clip();
  rect(c,448,196,50,30,stripe);rect(c,448,140,50,26,stripe);c.restore();
  rect(c,458,96,28,26,"#20243a");circ(c,472,109,8,"#ffe9a8");tri(c,452,98,472,76,492,98,"#20243a");
  ell(c,472,268,52,14,"#8a8fa8");ell(c,438,274,34,11,"#a8adc0");
  // big boat — difference: sail colour
  line(c,190,150,190,286,"#7a4a2b",6);
  tri(c,198,158,198,272,282,272,v?"#ffd166":"#fffaf0");
  tri(c,182,168,182,272,116,272,"#ffe3ae");
  tri(c,190,150,190,128,v?"#0e9594":"#e23b2e", );tri(c,190,128,224,139,190,150,v?"#0e9594":"#e23b2e");
  c.beginPath();c.moveTo(96,286);c.lineTo(300,286);c.lineTo(272,326);c.lineTo(124,326);c.closePath();c.fillStyle="#b56545";c.fill();
  rect(c,96,286,204,10,"#8a4a2b");circ(c,160,308,9,"#fff3d6");circ(c,198,308,9,"#fff3d6");circ(c,236,308,9,"#fff3d6");
  ell(c,198,334,112,10,"rgba(255,255,255,.35)");
  // small boat — difference: present / gone
  if(!v){tri(c,336,318,398,318,382,340,350,340,"#0e9594");line(c,367,318,367,272,"#7a4a2b",4);tri(c,371,278,371,314,396,314,"#fffaf0");}
  // buoy — difference: colour
  ell(c,86,352,20,9,"rgba(255,255,255,.4)");tri(c,72,352,100,352,92,318,80,318,v?"#ffd166":"#e23b2e");rect(c,78,332,16,7,"#fff");circ(c,86,314,6,"#20243a");
  // gulls — difference: count
  const gulls=v?[[150,86],[206,64]]:[[150,86],[206,64],[330,96]];
  for(const [x,y] of gulls){c.beginPath();c.arc(x-11,y,11,Math.PI*1.15,Math.PI*1.85);c.strokeStyle="#20243a";c.lineWidth=3;c.stroke();c.beginPath();c.arc(x+11,y,11,Math.PI*1.15,Math.PI*1.85);c.stroke();}
  // fish jumping — difference: present
  if(v){ell(c,300,368,24,10,"#ff9f45",-.5);tri(c,282,378,266,364,268,388,"#ff7b2e");circ(c,314,362,3,"#20243a");ell(c,300,388,30,7,"rgba(255,255,255,.45)");}
  // dock + crates — difference: crate count
  rect(c,0,382,150,14,"#8a5a3b");for(let i=0;i<4;i++)rect(c,14+i*38,396,10,24,"#6e4527");
  rr(c,18,348,36,36,4);c.fillStyle="#c98d54";c.fill();line(c,18,348,54,384,"#8a5a3b",3);line(c,54,348,18,384,"#8a5a3b",3);
  if(!v){rr(c,58,356,32,28,4);c.fillStyle="#e0aa6e";c.fill();line(c,58,356,90,384,"#8a5a3b",3);}
  // distant island palm — difference: coconuts
  ell(c,392,262,58,13,"#7fc96a");c.beginPath();c.moveTo(392,262);c.quadraticCurveTo(386,226,402,204);c.strokeStyle="#7a4a2b";c.lineWidth=7;c.stroke();
  for(const a of[-2.6,-1.9,-1.2,-.5]){c.beginPath();c.moveTo(402,204);c.quadraticCurveTo(402+Math.cos(a)*34,204+Math.sin(a)*26-8,402+Math.cos(a)*52,204+Math.sin(a)*26+16);c.strokeStyle="#3e9b4f";c.lineWidth=6;c.stroke();}
  circ(c,396,212,6,"#7a4a2b");circ(c,410,212,6,"#7a4a2b");
}

/* ---------------- 4 · The Reading Room (9) ---------------- */
function drawLibrary(c,v){
  rect(c,0,0,W,H,"#f3e2c7");rect(c,0,336,W,84,"#b07a4a");
  for(let i=0;i<7;i++)line(c,i*88,336,i*88-30,420,"rgba(90,55,25,.35)",3);
  ell(c,280,392,190,24,"#8e3b46");ell(c,280,392,150,17,"#a84a56");
  // bookshelf
  rect(c,28,42,238,300,"#7a4a2b");
  const palette=["#c94f4f","#0e9594","#ffb627","#6c5ce7","#3e9b4f","#ff8fab","#4a90d9","#e07b39"];
  for(let shelf=0;shelf<4;shelf++){
    const y=58+shelf*72;rect(c,38,y+52,218,9,"#5d3820");
    let x=44;
    for(let i=0;i<9;i++){const bw=17+((i*7+shelf*3)%9),bh=40+((i*5+shelf)%12);
      let col=palette[(i+shelf*3)%8];
      if(shelf===1&&i===4)col=v?"#20243a":"#ffb627";           // difference: gold book
      if(shelf===3&&i===7&&v)col="#f3e2c7";                    // difference: missing book
      rect(c,x,y+52-bh,bw,bh,col);rect(c,x+3,y+58-bh,bw-6,4,"rgba(255,255,255,.55)");x+=bw+4;}
  }
  // window with moon — difference: moon / sun
  rr(c,404,42,122,158,60);c.fillStyle=v?"#aee3f5":"#23264d";c.fill();c.strokeStyle="#7a4a2b";c.lineWidth=7;c.stroke();
  line(c,465,42,465,200,"#7a4a2b",5);line(c,404,122,526,122,"#7a4a2b",5);
  if(v){circ(c,442,86,19,"#ffd166");}
  else{circ(c,442,86,19,"#ffe9a8");circ(c,452,80,16,"#23264d");stars(c,[[498,70,7],[486,150,6],[430,160,5]]);}
  // clock — difference: pendulum side / time
  circ(c,332,84,34,"#fffaf0");c.beginPath();c.arc(332,84,34,0,7);c.strokeStyle="#7a4a2b";c.lineWidth=6;c.stroke();
  const ha=v?7.5:3.0;line(c,332,84,332+Math.sin(ha/12*6.283)*18,84-Math.cos(ha/12*6.283)*18,"#20243a",5);
  line(c,332,84,332,58,"#20243a",4);circ(c,332,84,4,"#c94f4f");
  // armchair + reader cat — difference: cat colour
  rr(c,330,238,128,104,26);c.fillStyle="#8e3b46";c.fill();
  rr(c,316,262,34,80,16);c.fillStyle="#a84a56";c.fill();rr(c,438,262,34,80,16);c.fillStyle="#a84a56";c.fill();
  rr(c,348,286,92,42,14);c.fillStyle="#c05a68";c.fill();
  cat(c,392,282,1.15,v?"#5b5f7a":"#f29b4a");
  // open book on chair — difference: present
  if(!v){tri(c,352,322,394,312,394,338,352,346,"#fffaf0");tri(c,436,322,394,312,394,338,436,346,"#fff3d6");line(c,362,326,386,320,"#c9b896",2);line(c,404,320,426,326,"#c9b896",2);}
  // floor lamp — difference: shade colour / on-off
  line(c,300,342,300,214,"#20243a",6);ell(c,300,346,26,7,"#20243a");
  tri(c,272,214,328,214,314,168,286,168,v?"#8a8fa8":"#ffb627");
  if(!v)circ(c,300,222,17,"rgba(255,214,120,.55)");
  // globe — difference: continent colour
  circ(c,120,368,34,"#4a90d9");ell(c,106,356,17,11,v?"#ffb627":"#3e9b4f",-.4);ell(c,136,380,14,9,v?"#ffb627":"#3e9b4f",.4);ell(c,128,350,9,6,"#3e9b4f");
  c.beginPath();c.arc(120,368,40,Math.PI*.25,Math.PI*1.15);c.strokeStyle="#b07a4a";c.lineWidth=5;c.stroke();rect(c,104,406,32,7,"#7a4a2b");
  // plant — difference: flower
  tri(c,492,342,532,342,524,300,500,300,"#c96f4a");rect(c,490,292,44,12,"#b56545");
  for(const a of[-2.4,-1.9,-1.57,-1.2,-.7]){c.beginPath();c.moveTo(512,294);c.quadraticCurveTo(512+Math.cos(a)*30,294+Math.sin(a)*34,512+Math.cos(a)*44,294+Math.sin(a)*52);c.strokeStyle="#3e9b4f";c.lineWidth=6;c.stroke();}
  if(v)flower(c,512,238,"#ff8fab","#ffd166",1.5);
  // teapot table — difference: steam / cups
  ell(c,222,352,52,11,"#7a4a2b");rect(c,218,352,8,42,"#5d3820");
  ell(c,214,336,22,16,"#0e9594");tri(c,194,332,178,322,196,342,"#0b7c7b");circ(c,214,318,6,"#0b7c7b");
  rr(c,244,338,18,13,3);c.fillStyle="#ff6b5e";c.fill();
  // picture frame — difference: ship / mountain
  rr(c,292,140,76,58,5);c.fillStyle="#dceef5";c.fill();c.strokeStyle="#b07a4a";c.lineWidth=6;c.stroke();
  {tri(c,330,150,330,182,352,182,"#fff");c.beginPath();c.moveTo(312,184);c.lineTo(354,184);c.lineTo(346,194);c.lineTo(318,194);c.closePath();c.fillStyle="#b56545";c.fill();}
}

/* ---------------- 5 · Market Day (9) ---------------- */
function drawMarket(c,v){
  const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#bfe7f2");sky.addColorStop(1,"#fdf0d0");
  rect(c,0,0,W,H,sky);circ(c,516,46,24,"#ffd166");cloud(c,120,42,.7,"rgba(255,255,255,.9)");
  rect(c,0,120,120,230,"#f2c9a4");rect(c,440,104,120,246,"#c9d8b8");rect(c,120,140,90,210,"#e8b4a0");rect(c,350,132,90,218,"#f7dfae");
  for(let i=0;i<8;i++){rect(c,18+(i%2)*52,146+Math.floor(i/2)*52,28,34,"#fff3d6");rect(c,462+(i%2)*52,132+Math.floor(i/2)*52,28,34,"#fff3d6");}
  rect(c,0,350,W,70,"#d9c6a5");for(let i=0;i<9;i++)line(c,i*70,350,i*70-16,420,"rgba(122,74,43,.22)",3);
  // bunting — difference: middle flag colour
  c.beginPath();c.moveTo(10,86);c.quadraticCurveTo(280,140,550,80);c.strokeStyle="#7a4a2b";c.lineWidth=3;c.stroke();
  const flagCols=["#ff6b5e","#ffb627","#0e9594","#6c5ce7","#ff8fab"];
  for(let i=0;i<11;i++){const t=i/10,x=18+t*524,y=88+Math.sin(t*Math.PI)*34-t*6;
    let col=flagCols[i%5];if(i===5)col=v?"#20243a":"#ffb627";
    tri(c,x-13,y,x+13,y,x,y+26,col);}
  // left stall — difference: umbrella colour
  rect(c,52,286,150,64,"#b56545");rect(c,44,276,166,14,"#8a4a2b");
  const umb=v?"#6c5ce7":"#ff6b5e";
  for(let i=0;i<6;i++){c.beginPath();c.moveTo(127,196);c.arc(127,252,96,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6);c.closePath();c.fillStyle=i%2?"#fffaf0":umb;c.fill();}
  line(c,127,196,127,286,"#7a4a2b",5);circ(c,127,192,6,"#ffb627");
  // fruit crates — difference: oranges / apples
  for(const cx of[64,122]){rr(c,cx,246,52,32,4);c.fillStyle="#c98d54";c.fill();
    for(let i=0;i<6;i++)circ(c,cx+11+(i%3)*16,244-Math.floor(i/3)*13,8.5,v?"#e23b2e":"#ff9f45");}
  txt(c,"FRUIT",127,318,17,"#fff3d6");
  // right stall — difference: sign word
  rect(c,358,286,150,64,"#0e9594");rect(c,350,276,166,14,"#0b7c7b");
  for(let i=0;i<6;i++){c.beginPath();c.moveTo(433,196);c.arc(433,252,96,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6);c.closePath();c.fillStyle=i%2?"#fffaf0":"#ffb627";c.fill();}
  line(c,433,196,433,286,"#7a4a2b",5);circ(c,433,192,6,"#ff6b5e");
  for(let i=0;i<5;i++){const x=382+i*26;ell(c,x,258,11,15,["#ff8fab","#ffd166","#b388ff","#ff6b5e","#ffffff"][i]);line(c,x,272,x,282,"#3e9b4f",3);}
  txt(c,v?"BREAD":"FLOWERS",433,318,v?19:16,"#ffffff");
  // centre fountain — difference: water on/off
  ell(c,280,366,66,17,"#a8c3d8");ell(c,280,360,58,14,"#7fc4e8");rect(c,272,316,16,44,"#a8c3d8");ell(c,280,316,30,9,"#a8c3d8");circ(c,280,300,9,"#a8c3d8");
  if(!v){c.strokeStyle="rgba(90,170,230,.85)";c.lineWidth=4;c.lineCap="round";
    for(const dx of[-34,-17,0,17,34]){c.beginPath();c.moveTo(280,302);c.quadraticCurveTo(280+dx,272,280+dx*1.5,352);c.stroke();}}
  // balloons — difference: count
  const balloons=v?[[238,150,"#ff6b5e"],[268,132,"#ffb627"]]:[[238,150,"#ff6b5e"],[268,132,"#ffb627"],[298,152,"#0e9594"]];
  for(const [x,y,col] of balloons){ell(c,x,y,17,21,col);ell(c,x-6,y-8,5,8,"rgba(255,255,255,.55)",-.4);c.beginPath();c.moveTo(x,y+21);c.quadraticCurveTo(x+8,y+44,x-2,y+66);c.strokeStyle="#7a4a2b";c.lineWidth=2;c.stroke();}
  // bicycle — difference: basket flowers
  c.beginPath();c.arc(96,388,24,0,7);c.strokeStyle="#20243a";c.lineWidth=5;c.stroke();
  c.beginPath();c.arc(168,388,24,0,7);c.stroke();
  line(c,96,388,128,356,"#c94f4f",5);line(c,128,356,168,388,"#c94f4f",5);line(c,128,356,124,388,"#c94f4f",5);line(c,96,388,124,388,"#c94f4f",5);
  line(c,160,352,168,388,"#20243a",4);line(c,148,350,172,350,"#20243a",4);line(c,118,352,138,352,"#20243a",5);
  if(!v){rr(c,172,356,30,22,4);c.fillStyle="#c98d54";c.fill();flower(c,182,352,"#ff8fab","#ffd166",.9);flower(c,196,350,"#ffd166","#ff6b5e",.9);}
  // dog — difference: present / gone
  if(!v){ell(c,452,390,26,15,"#e8c39a");circ(c,476,378,13,"#e8c39a");ell(c,470,368,6,11,"#b07a4a",.4);circ(c,480,376,2.4,"#20243a");circ(c,488,382,3.4,"#20243a");
    line(c,428,382,414,368,"#e8c39a",6);line(c,438,402,438,414,"#e8c39a",6);line(c,466,402,466,414,"#e8c39a",6);rect(c,462,384,18,7,"#e23b2e");}
  // lanterns — difference: lit count
  for(let i=0;i<3;i++){const x=238+i*42;line(c,x,196,x,214,"#7a4a2b",2);ell(c,x,228,12,15,(v&&i===1)?"#c9cdd8":"#ffb627");line(c,x-12,228,x+12,228,"rgba(122,74,43,.5)",2);}
}

/* ---------------- 6 · Winter Cabin (10) ---------------- */
function drawWinter(c,v){
  const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#1d2046");sky.addColorStop(.65,"#3a4470");sky.addColorStop(1,"#6a7aa8");
  rect(c,0,0,W,H,sky);
  stars(c,[[40,40,6],[120,70,5],[210,34,7],[320,56,5],[420,30,6],[520,84,5],[70,130,4],[500,150,4],[260,96,4]]);
  // moon — difference: full / crescent
  circ(c,486,58,27,"#ffe9a8");if(v)circ(c,500,50,23,"#262a52");
  ell(c,80,360,260,105,"#eef4fb");ell(c,500,372,260,110,"#e2ecf7");rect(c,0,372,W,48,"#f4f8fc");
  // cabin
  rect(c,176,206,208,138,"#8a5a3b");
  for(let i=0;i<5;i++)line(c,176,232+i*26,384,232+i*26,"rgba(70,42,20,.45)",4);
  tri(c,156,212,280,128,404,212,"#6e4527");tri(c,156,212,280,128,404,212,"rgba(255,255,255,.0)");
  c.beginPath();c.moveTo(156,212);c.lineTo(280,128);c.lineTo(404,212);c.lineTo(384,212);c.lineTo(280,142);c.lineTo(176,212);c.closePath();c.fillStyle="#ffffff";c.fill();
  rect(c,332,132,26,52,"#9a6a4a");
  if(!v){ell(c,346,112,11,9,"rgba(255,255,255,.85)");ell(c,358,92,14,11,"rgba(255,255,255,.65)");ell(c,374,70,17,13,"rgba(255,255,255,.45)");}
  // door + wreath — difference: wreath bow
  rr(c,258,262,46,82,7);c.fillStyle="#5d3820";c.fill();circ(c,296,306,4.5,"#ffb627");
  c.beginPath();c.arc(281,288,15,0,7);c.strokeStyle="#2f7d3c";c.lineWidth=8;c.stroke();
  if(!v){tri(c,281,304,266,294,268,312,"#e23b2e");tri(c,281,304,296,294,294,312,"#e23b2e");circ(c,281,304,5,"#c22a3a");}
  // windows — difference: one dark
  rr(c,196,240,42,42,6);c.fillStyle="#ffd98e";c.fill();c.strokeStyle="#5d3820";c.lineWidth=5;c.stroke();line(c,217,240,217,282,"#5d3820",4);line(c,196,261,238,261,"#5d3820",4);
  rr(c,322,240,42,42,6);c.fillStyle=v?"#3a4470":"#ffd98e";c.fill();c.strokeStyle="#5d3820";c.lineWidth=5;c.stroke();line(c,343,240,343,282,"#5d3820",4);line(c,322,261,364,261,"#5d3820",4);
  // pine trees + ornaments — difference: star topper
  function pine(x,y,s,orn){rect(c,x-6*s,y,12*s,26*s,"#6e4527");
    tri(c,x-44*s,y+6*s,x,y-58*s,x+44*s,y+6*s,"#2f6d4f");tri(c,x-36*s,y-34*s,x,y-92*s,x+36*s,y-34*s,"#35805c");tri(c,x-27*s,y-68*s,x,y-120*s,x+27*s,y-68*s,"#3e9b6a");
    if(orn){const cols=["#ff6b5e","#ffd166","#4ac8e8","#ff8fab"];const pts=[[-20,-24],[16,-40],[-8,-62],[12,-84],[0,-104]];
      pts.forEach(([dx,dy],i)=>circ(c,x+dx*s,y+dy*s,5.5*s,cols[i%4]));}}
  pine(96,330,1.15,true);pine(472,338,1.0,false);pine(36,352,.8,false);
  if(!v)stars(c,[[96,196,13]],"#ffd166");
  // snowman — differences: scarf colour, buttons
  ell(c,438,392,40,13,"rgba(140,170,210,.35)");
  circ(c,438,366,30,"#ffffff");circ(c,438,322,21,"#ffffff");
  circ(c,431,318,3,"#20243a");circ(c,445,318,3,"#20243a");tri(c,438,324,462,329,438,332,"#ff8a3d");
  c.beginPath();c.arc(438,330,10,.3,Math.PI-.3);c.strokeStyle="#20243a";c.lineWidth=2.5;c.stroke();
  rect(c,418,338,40,11,v?"#0e9594":"#e23b2e");rect(c,446,346,11,26,v?"#0e9594":"#e23b2e");
  const btns=v?2:3;for(let i=0;i<btns;i++)circ(c,438,362+i*15,3.6,"#20243a");
  line(c,412,356,384,336,"#7a4a2b",5);line(c,464,356,490,340,"#7a4a2b",5);
  // owl on branch — difference: present
  line(c,470,238,540,224,"#5d3820",7);
  if(!v){ell(c,508,206,16,20,"#a87a52");circ(c,501,198,7,"#fff3d6");circ(c,515,198,7,"#fff3d6");circ(c,501,198,3,"#20243a");circ(c,515,198,3,"#20243a");tri(c,508,204,503,210,513,210,"#ffb627");tri(c,494,188,498,176,504,188,"#a87a52");tri(c,512,188,518,176,522,188,"#a87a52");}
  // footprints — difference: present
  if(v){c.fillStyle="rgba(140,170,210,.55)";for(let i=0;i<5;i++){ell(c,250+(i%2)*18,368+i*11,7,4.5,"rgba(140,170,210,.55)",.5);}}
  // sled — difference: colour
  c.beginPath();c.moveTo(120,398);c.lineTo(196,398);c.quadraticCurveTo(214,398,212,384);c.strokeStyle="#8a5a3b";c.lineWidth=6;c.stroke();
  rr(c,126,378,66,13,6);c.fillStyle=v?"#0e9594":"#e23b2e";c.fill();line(c,140,391,140,398,"#8a5a3b",5);line(c,178,391,178,398,"#8a5a3b",5);
  // lantern by door — difference: lit
  line(c,238,252,238,266,"#20243a",3);rr(c,228,266,20,26,5);c.fillStyle="#ffd98e";c.fill();c.strokeStyle="#20243a";c.lineWidth=3;c.stroke();
  circ(c,238,279,22,"rgba(255,217,142,.35)");
}

const LEVELS=[
 {name:"The Corner Café",sub:"Warm light, quiet street — seven things are not quite right.",diff:"Easy",time:180,draw:drawCafe,diffs:[
   {x:112,y:146,r:30,label:"the café sign icon"},{x:280,y:196,r:52,label:"the awning colour"},
   {x:455,y:86,r:34,label:"the clock time"},{x:392,y:322,r:38,label:"the cat on the sill"},
   {x:163,y:326,r:34,label:"the coffee steam"},{x:212,y:342,r:30,label:"the cake cherry"},
   {x:521,y:214,r:36,label:"the open sign"}]},
 {name:"The Garden Gate",sub:"Sunshine, apples and one very smug bird.",diff:"Easy",time:200,draw:drawGarden,diffs:[
   {x:74,y:64,r:46,label:"the sun behind a cloud"},{x:389,y:209,r:30,label:"the cottage window"},
   {x:488,y:84,r:38,label:"the chimney smoke"},{x:128,y:202,r:56,label:"the apple colour"},
   {x:66,y:282,r:34,label:"the bird's feathers"},{x:333,y:158,r:38,label:"the butterfly"},
   {x:216,y:380,r:42,label:"the watering can"},{x:410,y:388,r:40,label:"the missing mushroom"},
   {x:480,y:340,r:44,label:"the tall sunflower"}].slice(0,8)},
 {name:"Harbor Morning",sub:"Salt air, bright sails and a lighthouse to check twice.",diff:"Medium",time:210,draw:drawHarbor,diffs:[
   {x:472,y:190,r:44,label:"the lighthouse stripes"},{x:238,y:218,r:52,label:"the big sail colour"},
   {x:206,y:139,r:34,label:"the flag colour"},{x:366,y:306,r:44,label:"the little boat"},
   {x:86,y:338,r:36,label:"the buoy colour"},{x:330,y:96,r:32,label:"the third gull"},
   {x:300,y:370,r:40,label:"the jumping fish"},{x:74,y:368,r:36,label:"the dock crates"}]},
 {name:"The Reading Room",sub:"Lamplight, old books and a cat who owns the chair.",diff:"Medium",time:230,draw:drawLibrary,diffs:[
   {x:150,y:150,r:34,label:"the gold book"},{x:222,y:296,r:30,label:"the missing book"},
   {x:442,y:86,r:40,label:"the moon turned to sun"},{x:332,y:84,r:40,label:"the clock time"},
   {x:392,y:280,r:44,label:"the cat's coat"},{x:394,y:328,r:42,label:"the open book"},
   {x:300,y:196,r:40,label:"the lamp shade"},{x:120,y:368,r:44,label:"the globe's continents"},
   {x:512,y:252,r:40,label:"the plant's flower"}]},
 {name:"Market Day",sub:"Bunting, balloons and a fountain in full song.",diff:"Hard",time:240,draw:drawMarket,diffs:[
   {x:280,y:104,r:34,label:"the middle flag"},{x:127,y:222,r:62,label:"the left umbrella"},
   {x:108,y:244,r:52,label:"oranges became apples"},{x:433,y:318,r:48,label:"the stall sign"},
   {x:280,y:318,r:52,label:"the fountain water"},{x:298,y:152,r:36,label:"the third balloon"},
   {x:187,y:362,r:36,label:"the bicycle basket"},{x:452,y:390,r:44,label:"the market dog"},
   {x:280,y:228,r:32,label:"the unlit lantern"}]},
 {name:"Winter Cabin",sub:"A quiet night, deep snow — ten small changes hide here.",diff:"Hard",time:270,draw:drawWinter,diffs:[
   {x:486,y:58,r:40,label:"the moon's shadow"},{x:360,y:92,r:42,label:"the chimney smoke"},
   {x:281,y:296,r:34,label:"the wreath bow"},{x:343,y:261,r:34,label:"the dark window"},
   {x:96,y:230,r:52,label:"the tree-top star"},{x:438,y:352,r:44,label:"the snowman's scarf"},
   {x:438,y:378,r:32,label:"the snowman's buttons"},{x:508,y:206,r:38,label:"the owl"},
   {x:258,y:390,r:40,label:"the footprints"},{x:159,y:386,r:44,label:"the sled colour"}]},
];
/* Garden level: keep the sunflower as a real difference by swapping it in
   for the mushroom slot when the scene is drawn in variant 1 — both are
   already drawn above; the list keeps 8 entries for a gentle ramp. */
LEVELS[1].diffs[7]={x:480,y:340,r:46,label:"the tall sunflower"};
