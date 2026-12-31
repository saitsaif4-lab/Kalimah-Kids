/* Hudhud the hoopoe and the clouds, drawn on a canvas (the same drawing as in the Kalimah Kids app and videos) */
window.KK=(()=>{const PI=Math.PI,TAU=PI*2;
let c;                                   // the 2D context being drawn on
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,k)=>a+(b-a)*k;
const pr=(t,a,d)=>clamp((t-a)/d);
const io=k=>k*k*(3-2*k), eo=k=>1-Math.pow(1-k,3), ei=k=>k*k*k;
const eb=k=>{const s=1.9;k=clamp(k);return 1+(s+1)*Math.pow(k-1,3)+s*Math.pow(k-1,2)};
const el=k=>k<=0?0:k>=1?1:1+Math.pow(2,-9*k)*Math.sin((k*9-.75)*TAU/3);   // springy
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mix=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(lerp(v,y[i],k)).toString(16).padStart(2,'0')).join('')};
const lin=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach(([o,k])=>g.addColorStop(o,k));return g};
const rad=(x,y,r0,x1,y1,r,...s)=>{const g=c.createRadialGradient(x,y,r0,x1,y1,r);s.forEach(([o,k])=>g.addColorStop(o,k));return g};
const at=(x,y,s,r,f)=>{c.save();c.translate(x,y);if(r)c.rotate(r);if(Array.isArray(s))c.scale(s[0],s[1]);else if(s!==1)c.scale(s,s);f();c.restore()};
const circ=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,TAU)};
const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
const al=(a,f)=>{if(a<=0)return;c.save();c.globalAlpha*=clamp(a);f();c.restore()};
function cloud(x,y,s,a=1,col='#ffffff',shade='#d9e6fb'){al(a,()=>at(x,y,s,0,()=>{
  c.fillStyle=lin(0,-90,0,50,[0,col],[.55,col],[1,shade]);c.beginPath();c.moveTo(-120,47);c.arc(-120,5,42,PI*.5,PI*1.35);c.arc(-50,-35,62,PI*1.05,PI*1.75);c.arc(45,-28,54,PI*1.25,PI*1.95);c.arc(118,8,38,PI*1.4,PI*.5);c.closePath();c.fill()}))}
function wingShape(len,wd){c.beginPath();c.moveTo(0,-len);c.bezierCurveTo(wd*.75,-len*.8,wd*1.1,-len*.25,wd*.72,len*.06);c.bezierCurveTo(wd*.42,len*.2,-wd*.35,len*.2,-wd*.62,len*.04);c.bezierCurveTo(-wd*1.02,-len*.25,-wd*.55,-len*.8,0,-len);c.closePath()}
function wing(len,wd,far){wingShape(len,wd);c.fillStyle=lin(-wd,0,wd,0,[0,far?'#2b2738':'#332e42'],[.6,far?'#3a3550':'#4a4463'],[1,far?'#443e5c':'#5b5478']);c.fill();c.strokeStyle='#6d6490';c.lineWidth=9;c.stroke();
  c.save();wingShape(len,wd);c.clip();c.strokeStyle=far?'#cfc9e2':'#f6f3ff';c.lineCap='round';c.lineWidth=len*.075;[.36,.6].forEach(k=>{c.beginPath();c.moveTo(-wd*1.0,-len*k);c.quadraticCurveTo(wd*.1,-len*(k+.08),wd*.95,-len*(k-.2));c.stroke()});if(len>560){c.lineWidth=len*.055;c.beginPath();c.moveTo(-wd,-len*.8);c.quadraticCurveTo(0,-len*.86,wd*.9,-len*.68);c.stroke()}c.restore()}
function hud(x,y,s,t,o={}){            // o: pose stand|fly, wing rest|ear|wave|point|cheer, beak 0..1, crest 0..1, dir, rot, look, hop
  const fly=o.pose==='fly',beak=o.beak||0,cr=o.crest==null?.72+.05*Math.sin(t*2.2):o.crest,dir=o.dir||1,bl=((t+1.6)*1000%3300)<130?.08:1,br=Math.sin(t*3.1)*.012;
  if(!fly&&!o.noSh){c.fillStyle='rgba(40,25,60,.2)';c.beginPath();const k=1-clamp((o.hop||0)/260)*.55;c.ellipse(x,y+4*s,330*s*k,34*s*k,0,0,TAU);c.fill()}
  c.save();c.translate(x,y-(o.hop||0)*s*2.2);c.scale(dir*s,s);if(o.rot)c.rotate(o.rot);
  if(o.sq)c.scale(1+o.sq*.12,1-o.sq*.12);
  c.translate(-715,-1122);c.lineJoin='round';c.lineCap='round';
  const f=o.flap==null?t*TAU*3.4:o.flap,up=Math.sin(f),fk=lerp(-.78,1,(up+1)/2),fs=Math.abs(fk)<.14?.14*(Math.sign(fk)||1):fk,fa=-.5*fk;     // the wing beats up and down
  if(fly)c.translate(0,up*26);
  if(fly){c.save();c.translate(770,680);c.rotate(fa*.7+.2);c.scale(1,fs*.92);wing(640,140,true);c.restore()}
  if(!fly&&o.wing==='cheer')at(800,735,1,.95+Math.sin(t*16)*.3,()=>wing(430,104,true));
  /* tail */
  at(430,800,1,(fly?.02:0)+Math.sin(t*2.6)*.025+(o.hop?-.12:0),()=>{c.fillStyle=lin(-360,0,0,40,[0,'#2c283a'],[1,'#57506f']);c.strokeStyle='#6d6490';c.lineWidth=9;c.beginPath();c.moveTo(-358,32);c.lineTo(-40,-56);c.lineTo(-40,82);c.lineTo(-325,152);c.closePath();c.fill();c.stroke();c.fillStyle='#f6f3ff';c.beginPath();c.moveTo(-193,-10);c.lineTo(-128,-28);c.lineTo(-100,96);c.lineTo(-168,113);c.closePath();c.fill()});
  /* legs */
  if(fly){c.strokeStyle='#d9821f';c.lineWidth=26;[[610,985],[700,1000]].forEach(([a,b])=>{c.beginPath();c.moveTo(a,b);c.lineTo(a-92,b+52);c.stroke()})}
  else{[[653,0],[776,1]].forEach(([a,i])=>{const lift=o.step?Math.max(0,Math.sin(t*14+i*PI))*46:0;c.fillStyle=lin(a-17,0,a+17,0,[0,'#ffb45c'],[1,'#c9741a']);c.fillRect(a-17,1000,34,112-lift);c.fillStyle='#e0881f';c.strokeStyle='#b96912';c.lineWidth=5;rr(a-68,1104-lift,134,34,17);c.fill();c.stroke()})}
  /* body */
  c.fillStyle=rad(540,650,20,660,800,330,[0,'#ffe8c6'],[.35,'#f7bd7c'],[.75,'#e79a55'],[1,'#c8763a']);c.strokeStyle='#b06a2a';c.lineWidth=11;
  c.beginPath();c.ellipse(663,785+br*200,300,240,.04,0,TAU);c.fill();c.stroke();
  c.fillStyle=lin(700,720,900,980,[0,'#fff0d6'],[1,'#f6c78f']);c.beginPath();c.moveTo(936,738);c.bezierCurveTo(880,690,660,700,662,905);c.quadraticCurveTo(666,950,690,980);c.bezierCurveTo(840,962,950,850,936,738);c.fill();
  /* head */
  const hr=(o.tilt||0)+(fly?.05*Math.sin(f):.03*Math.sin(t*1.9));
  at(820,640,1,hr,()=>{c.translate(-820,-640);
    /* crest: five feathers from the middle of the head */
    for(let i=4;i>=0;i--){const a=(-4.7-i*lerp(7,17,cr))*PI/180-(1-cr)*.55+Math.sin(t*3+i*.7)*.012;at(848,497,1,a,()=>{const L=lerp(330,402,cr);
      c.fillStyle=lin(-50,0,50,0,[0,'#ffd29a'],[1,'#e79a55']);c.strokeStyle='#b06a2a';c.lineWidth=9;c.beginPath();c.moveTo(-46,-110);c.lineTo(-47,-L+100);c.quadraticCurveTo(0,-L+58,47,-L+100);c.lineTo(52,-110);c.closePath();c.fill();c.stroke();
      c.fillStyle=lin(-40,0,50,0,[0,'#2c283a'],[1,'#5b5478']);c.strokeStyle='#6d6490';c.lineWidth=8;c.beginPath();c.moveTo(0,-L);c.quadraticCurveTo(-44,-L+44,-48,-L+100);c.quadraticCurveTo(0,-L+128,48,-L+100);c.quadraticCurveTo(44,-L+44,0,-L);c.fill();c.stroke()})}
    /* beak */
    at(1024,540,1,-beak*.1,()=>{c.fillStyle=lin(0,-50,0,60,[0,'#6d6588'],[.5,'#3b354c'],[1,'#2c283a']);c.strokeStyle='#6d6490';c.lineWidth=8;c.beginPath();c.moveTo(0,-54);c.quadraticCurveTo(160,-52,274,60);c.quadraticCurveTo(140,16,0,22);c.closePath();
      c.save();at(-4,22,1,beak*.36+beak*.1,()=>{c.save();c.fillStyle=lin(0,0,0,70,[0,'#8d86a6'],[1,'#645c7e']);c.beginPath();c.moveTo(0,-8);c.quadraticCurveTo(130,0,204,62);c.quadraticCurveTo(90,72,0,34);c.closePath();c.fill();c.stroke();c.restore()});c.restore();
      c.beginPath();c.moveTo(0,-54);c.quadraticCurveTo(160,-52,274,60);c.quadraticCurveTo(140,16,0,22);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(210,205,230,.55)';c.lineWidth=9;c.beginPath();c.moveTo(22,-36);c.quadraticCurveTo(130,-30,196,20);c.stroke()});
    c.fillStyle=rad(790,400,10,848,497,215,[0,'#fff0d8'],[.35,'#fbc98c'],[.8,'#eaa05c'],[1,'#d5874a']);c.strokeStyle='#b06a2a';c.lineWidth=11;circ(848,497,188);c.fill();c.stroke();
    c.fillStyle=rad(912,582,4,912,582,58,[0,'rgba(255,110,110,.62)'],[1,'rgba(255,110,110,0)']);circ(912,582,58);c.fill();
    const [lx,ly]=o.look||[Math.sin(t*.9)*6,0];
    if(o.happy){c.strokeStyle='#4a2a14';c.lineWidth=17;c.beginPath();c.arc(907,486,50,PI*1.12,PI*1.88);c.stroke()}
    else{c.fillStyle='#fff';c.strokeStyle='#6b3f1c';c.lineWidth=8;c.beginPath();c.ellipse(907,467,63,63*bl,0,0,TAU);c.fill();c.stroke();if(bl>.5){c.fillStyle='#3b2110';circ(922+lx,471+ly,38);c.fill();c.fillStyle='#fff';circ(938+lx,456+ly,14);c.fill();circ(910+lx,488+ly,6);c.fill()}}
  });
  /* near wing */
  const P=[700,748];
  if(fly){c.save();c.translate(655,735);c.rotate(fa);c.scale(1,fs);wing(700,165);c.restore()}
  else{const g={rest:-2.06+Math.sin(t*3.1)*.015,ear:.02+Math.sin(t*2)*.02,wave:-.42+Math.sin(t*11)*.3,point:1.05+Math.sin(t*5)*.05,cheer:-.5+Math.sin(t*16)*.36}[o.wing||'rest'];
    at(P[0],P[1],1,g,()=>wing(440,112))}
  c.restore()}

return{use:x=>c=x,hud,cloud,io,eo,pr,lerp,clamp}})();
