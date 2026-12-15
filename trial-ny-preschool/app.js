
(function(){
"use strict";
var IMG=window.IMG||{};
function I(n){return IMG[n]||"";}
var stage=document.getElementById("stage");
var SCALE=1;
function fit(){
  var w=window.innerWidth||document.documentElement.clientWidth, h=window.innerHeight||document.documentElement.clientHeight;
  if(!w||!h||w<20||h<20) return;
  SCALE=Math.min(w/1280,h/720);
  var ox=(w-1280*SCALE)/2, oy=(h-720*SCALE)/2;
  stage.style.transform="translate("+ox+"px,"+oy+"px) scale("+SCALE+")";
}
window.addEventListener("resize",fit);
if(window.ResizeObserver){try{new ResizeObserver(fit).observe(document.documentElement);}catch(e){}}
setInterval(fit,1500);
fit();
function el(tag,cls,html,parent){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(parent)parent.appendChild(e);return e;}
function pos(e,x,y){e.style.left=x+"px";e.style.top=y+"px";return e;}
function stagePt(ev){var r=stage.getBoundingClientRect();return {x:(ev.clientX-r.left)/SCALE,y:(ev.clientY-r.top)/SCALE};}
function center(e){var r=e.getBoundingClientRect(),s=stage.getBoundingClientRect();return {x:(r.left+r.width/2-s.left)/SCALE,y:(r.top+r.height/2-s.top)/SCALE};}
function rnd(a,b){return a+Math.random()*(b-a);}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function retrig(e,c){e.classList.remove(c);void e.offsetWidth;e.classList.add(c);}

/* ---------- AUDIO ---------- */
var AC=null,muted=false,NB=null;
function ac(){try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();}if(AC.state==="suspended")AC.resume();}catch(e){}return AC;}
function tone(f,t,d,type,v,f2){var a=ac();if(!a||muted)return;var o=a.createOscillator(),g=a.createGain();o.type=type||"sine";var t0=a.currentTime+(t||0);o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(v||0.2,t0+0.015);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+d+0.05);}
function noise(t,d,v,fq,q,type){var a=ac();if(!a||muted)return;if(!NB){NB=a.createBuffer(1,a.sampleRate*1.5,a.sampleRate);var c=NB.getChannelData(0);for(var i=0;i<c.length;i++)c[i]=Math.random()*2-1;}var s=a.createBufferSource();s.buffer=NB;var f=a.createBiquadFilter();f.type=type||"bandpass";f.frequency.value=fq||2000;f.Q.value=q||1;var g=a.createGain();var t0=a.currentTime+(t||0);g.gain.setValueAtTime(v||0.2,t0);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t0);s.stop(t0+d+0.05);}
var SFX={
 chime:function(p){p=p||1;[1046,1318,1568,2093].forEach(function(f,i){tone(f*p,i*0.07,0.9,"sine",0.12);tone(f*p*2,i*0.07,0.4,"triangle",0.03);});},
 pop:function(){tone(700,0,0.12,"sine",0.25,180);},
 tick:function(){tone(1500,0,0.05,"square",0.06);},
 boing:function(){tone(320,0,0.45,"triangle",0.25,90);tone(330,0.05,0.35,"sine",0.1,140);},
 unwrap:function(){noise(0,0.35,0.25,3000,0.8);noise(0.05,0.3,0.15,6000,1.5,"highpass");setTimeout(function(){SFX.chime(1);},150);},
 heart:function(){[784,988,1175,1568].forEach(function(f,i){tone(f,i*0.08,0.5,"sine",0.12);});},
 fw:function(){noise(0,0.9,0.35,400,0.7,"lowpass");for(var i=0;i<6;i++)noise(0.25+i*0.07,0.08,0.08,5000,2);},
 hooray:function(){var n=[523,659,784,1046];n.forEach(function(f,i){tone(f,i*0.12,0.3,"triangle",0.18);tone(f/2,i*0.12,0.3,"sine",0.1);});[523,659,784,1046,1318].forEach(function(f){tone(f,0.5,1.4,"triangle",0.1);tone(f*2,0.5,1.0,"sine",0.04);});noise(0.5,1.2,0.05,8000,1,"highpass");},
 whoosh:function(){noise(0,0.9,0.25,800,0.6);}
};
function speak(txt){try{if(muted||!window.speechSynthesis)return;var u=new SpeechSynthesisUtterance(txt);u.lang="en-GB";u.rate=0.85;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}

/* ---------- FX CANVAS ---------- */
var fx=document.getElementById("fx"),cx=fx.getContext("2d");fx.width=1280;fx.height=720;
var P=[],COLS=["#ffd86b","#f5b82e","#2ecc8f","#7fe0c4","#b05ce0","#ff9f43","#e84393","#fff3c4"];
function confetti(x,y,n,spread){n=n||60;for(var i=0;i<n;i++){var a=rnd(-Math.PI,0),s=rnd(4,13);P.push({k:"c",x:x,y:y,vx:Math.cos(a)*s*(spread||1),vy:Math.sin(a)*s-3,g:0.28,r:rnd(0,6),vr:rnd(-.3,.3),w:rnd(7,13),h:rnd(4,8),c:COLS[i%COLS.length],l:rnd(70,120)});}}
function sparkle(x,y,n){n=n||18;for(var i=0;i<n;i++){var a=rnd(0,Math.PI*2),s=rnd(1.5,6);P.push({k:"s",x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:0.02,r:rnd(5,11),c:COLS[(i*3)%COLS.length],l:rnd(35,60)});}}
function hearts(x,y,n){n=n||12;for(var i=0;i<n;i++){P.push({k:"h",x:x+rnd(-40,40),y:y+rnd(-10,10),vx:rnd(-2,2),vy:rnd(-7,-3),g:0.05,r:rnd(12,24),c:["#e84393","#ff6fb5","#b05ce0","#ff9f43"][i%4],l:rnd(60,90)});}}
function firework(x,y){var c1=COLS[Math.floor(rnd(0,COLS.length))],c2=COLS[Math.floor(rnd(0,COLS.length))];var n=70;for(var i=0;i<n;i++){var a=i/n*Math.PI*2,s=rnd(3,7.5);P.push({k:"f",x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:0.06,r:rnd(2,3.6),c:i%2?c1:c2,l:rnd(60,95),tr:[]});}SFX.fw();}
function rocket(){var x=rnd(150,1130),ty=rnd(70,330);P.push({k:"r",x:x,y:720,vx:rnd(-1,1),vy:-rnd(11,14),g:0.12,r:3,c:"#fff3c4",l:200,ty:ty});}
function star5(c,x,y,r){c.beginPath();for(var i=0;i<10;i++){var a=i*Math.PI/5-Math.PI/2,rr=i%2?r*0.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();}
function heartP(c,x,y,r){c.beginPath();c.moveTo(x,y+r*0.35);c.bezierCurveTo(x,y,x-r*0.5,y,x-r*0.5,y+r*0.35);c.bezierCurveTo(x-r*0.5,y+r*0.7,x,y+r*0.85,x,y+r);c.bezierCurveTo(x,y+r*0.85,x+r*0.5,y+r*0.7,x+r*0.5,y+r*0.35);c.bezierCurveTo(x+r*0.5,y,x,y,x,y+r*0.35);c.fill();}
function loop(){cx.clearRect(0,0,1280,720);for(var i=P.length-1;i>=0;i--){var p=P[i];p.l--;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;
  if(p.k==="r"){cx.fillStyle="#fff3c4";cx.globalAlpha=1;cx.beginPath();cx.arc(p.x,p.y,3,0,7);cx.fill();for(var t=0;t<3;t++){cx.globalAlpha=0.4;cx.beginPath();cx.arc(p.x-p.vx*t*2,p.y-p.vy*t*2,2,0,7);cx.fill();}if(p.vy>=-1||p.y<=p.ty){P.splice(i,1);firework(p.x,p.y);continue;}}
  else{var al=Math.max(0,Math.min(1,p.l/40));cx.globalAlpha=al;cx.fillStyle=p.c;
   if(p.k==="c"){p.vx*=0.985;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore();}
   else if(p.k==="s"){p.vx*=0.95;p.vy*=0.95;cx.shadowColor=p.c;cx.shadowBlur=12;star5(cx,p.x,p.y,p.r*al+2);cx.shadowBlur=0;}
   else if(p.k==="h"){heartP(cx,p.x,p.y,p.r);}
   else if(p.k==="f"){p.vx*=0.975;p.vy*=0.975;cx.shadowColor=p.c;cx.shadowBlur=14;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill();cx.globalAlpha=al*0.35;cx.beginPath();cx.arc(p.x-p.vx*3,p.y-p.vy*3,p.r*0.8,0,7);cx.fill();cx.shadowBlur=0;}
  }
  if(p.l<=0||p.y>760)P.splice(i,1);}
 cx.globalAlpha=1;requestAnimationFrame(loop);}
requestAnimationFrame(loop);
/* snow */
var sn=document.getElementById("snow"),sc=sn.getContext("2d");sn.width=1280;sn.height=720;var F=[];for(var i=0;i<110;i++)F.push({x:rnd(0,1280),y:rnd(0,720),r:rnd(1,3.6),s:rnd(.3,1.2),d:rnd(0,6)});
(function sl(){sc.clearRect(0,0,1280,720);sc.fillStyle="rgba(255,250,240,.85)";for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.s;f.d+=0.01;f.x+=Math.sin(f.d)*0.4;if(f.y>724){f.y=-4;f.x=rnd(0,1280);}sc.globalAlpha=0.35+f.r/6;sc.beginPath();sc.arc(f.x,f.y,f.r,0,7);sc.fill();}sc.globalAlpha=1;requestAnimationFrame(sl);})();


/* ---------- STATE / NAV ---------- */
var BUD=[{id:"peppa",n:"Peppa"},{id:"chase",n:"Chase"},{id:"mickey",n:"Mickey"},{id:"bluey",n:"Bluey"}];
BUD.forEach(function(b){IMG["c_"+b.id]=IMG["b_"+b.id];});
var S={b:null,words:false,score:{}};
/* soft magical sounds (no bangs) */
SFX.bells=function(){[1568,1760,2093,1760,2349].forEach(function(f,i){tone(f,i*0.06,0.5,"triangle",0.05);tone(f*2,i*0.06,0.25,"sine",0.02);});};
SFX.twinkle=function(){for(var i=0;i<5;i++){var f=1800+Math.random()*1600;tone(f,i*0.07,0.35,"sine",0.035);}};
SFX.pop=function(){tone(660,0,0.18,"sine",0.12,990);tone(1320,0.05,0.2,"sine",0.04);};
SFX.tick=function(){tone(2400+Math.random()*600,0,0.08,"sine",0.025);};
SFX.whoosh=function(){noise(0,0.6,0.06,1200,0.5,"lowpass");tone(1046,0.35,0.6,"sine",0.08);tone(1568,0.42,0.6,"sine",0.05);};
SFX.unwrap=function(){SFX.bells();setTimeout(function(){SFX.chime(1);},180);};
SFX.fw=function(){SFX.twinkle();};
SFX.boing=function(){tone(392,0,0.3,"sine",0.12,262);};
SFX.knock=function(){tone(170,0,.09,"square",.28,90);noise(0,.06,.3,600,1);tone(170,.2,.09,"square",.28,90);noise(.2,.06,.3,600,1);};
var MODS=[
 {id:"gifts",t:"Magical Gifts",ic:"🎁",g:"Start",bg:"bg_village",dim:.55,tip:"Child names the item in English → click the gift to open it. These words sound like Ukrainian — the child already knows English!"},
 {id:"buddy",t:"Choose Your Buddy",ic:"✨",g:"Start",bg:"bg_village",dim:.25,tip:"Child picks a buddy. The tree is still dark — together you will light it at the end. The buddy stays for the whole lesson."},
 {id:"branch",t:"Numbers or Story?",ic:"🔀",g:"Start",bg:"bg_village",dim:.45,tip:"Zero level → Numbers (1–5). Knows some English → Story (counting, animals, food, toys)."},
 {id:"count5",t:"Count 1 – 5",ic:"🔢",g:"Numbers · beginners",bg:"bg_village",dim:.55,pv:"branch",tip:"Click a number bauble → objects appear. Count together, touching each one (a number badge appears)."},
 {id:"song1",t:"Song: How Many Fingers?",ic:"🎵",g:"Numbers · beginners",bg:"bg_village",dim:.6,tip:"Song from the lesson (Super Simple Songs). Then the games."},
 {id:"cube",t:"Magic Cube",ic:"🎲",g:"Numbers · beginners",bg:"bg_village",dim:.55,tip:"Click the cube — it spins and lands on 1–5 New Year things. The child counts aloud and says the number. Show answer — the big number appears."},
 {id:"feed",t:"Give me cookies!",ic:"🍪",g:"Numbers · beginners",bg:"bg_room",dim:.4,tip:"Choose a number (1–5 or 🎲). Say \"Give me 3 cookies, please!\" The child drags cookies to the plate and counts aloud."},
 {id:"move",t:"Let's Move!",ic:"🕺",g:"Numbers · beginners",nx:"thanks",bg:"bg_meadow",dim:.35,tip:"Stand up / Sit down / Clap / Jump… Click a card — the buddy moves, you say the command, the child does it. 🎲 — random command."},
 {id:"count10",t:"Count to 10",ic:"⭐",g:"Story",bg:"bg_village",dim:.55,pv:"branch",tip:"The child counts 1–10 and lights the baubles on the garland."},
 {id:"house",t:"Who lives in the house?",ic:"🏠",g:"Story",bg:"bg_cottage",dim:.1,tip:"\"Who lives in the house?\" Click the door — knock knock, an animal's shadow appears. Child guesses → click the shadow, the animal comes out. Knows animals → go to food."},
 {id:"acards",t:"Animals",ic:"🐾",g:"Animals · extra games",bg:"bg_meadow",dim:.15,tip:"Click an animal, say the word, the child repeats. 😍 / 😠 — the child says \"I like dogs!\" / \"I don't like…\"."},
 {id:"dobble",t:"Animal Dobble",ic:"🃏",g:"Animals · extra games",bg:"bg_meadow",dim:.45,tip:"Find the same animal in both snow globes and name it. 8 rounds."},
 {id:"amiss",t:"What's missing? Animals",ic:"❄️",g:"Animals · extra games",bg:"bg_meadow",dim:.3,tip:"Remember the animals → \"Close your eyes!\" → one disappears. Who is missing? 💡 — shadow hint, 👀 — show."},
 {id:"fridge",t:"Magic Fridge",ic:"🧊",g:"Food",bg:"bg_room",dim:.3,tip:"Open the fridge. The child names the food and feeds the buddy: drag to the plate, say \"I like pizza!\". Knows food → go to toys."},
 {id:"feedme",t:"I'm hungry!",ic:"😋",g:"Food",bg:"bg_room",dim:.35,tip:"Say \"A banana, please!\" (blurred picture in the bubble is the clue). The child gives the right food."},
 {id:"scratch",t:"Snowy Surprise",ic:"🍕",g:"Food",bg:"bg_room",dim:.45,tip:"The child rubs off the snow and guesses what it is. 👀 — show."},
 {id:"sack",t:"Santa's Toy Sack",ic:"🎅",g:"Toys",bg:"bg_room",dim:.35,tip:"Click the sack — a toy's shadow peeks out, the child guesses. Click again — the toy jumps out. Knows toys → go to Thank you."},
 {id:"tmem",t:"Toy Pairs",ic:"🎴",g:"Toys",bg:"bg_room",dim:.5,tip:"Memory game: open 2 gifts. A pair — the child names the toy."},
 {id:"tmiss",t:"What's missing? Toys",ic:"🎄",g:"Toys",bg:"bg_tree",dim:.35,tip:"Toys under the tree. \"Close your eyes!\" → one disappears. What's missing? 💡 — shadow hint."},
 {id:"thanks",t:"Thank you! Light the Tree",ic:"🎆",g:"Finale",bg:"bg_tree",dim:0,tip:"\"Thank you!\" Count 5→1 together — the tree lights up. Certificate: type the name, choose the date, download PNG."},
 {id:"bye",t:"Goodbye Song",ic:"👋",g:"Finale",bg:"bg_village",dim:.55,tip:"Song: See You Later, Alligator. Then the programme for parents."},
 {id:"programs",t:"Programme",ic:"📚",g:"For parents",bg:"bg_tree",dim:.7,tip:"Choose the course for the child (+ Reading if wanted) and show parents the topics, grammar and what the student gets. The green button at the bottom makes a PDF / PNG."}
];
var cur=null,bgA=document.getElementById("bgA"),bgB=document.getElementById("bgB"),bgFront=bgA,dim=document.getElementById("dim");
var SCR={},ENTER={};
MODS.forEach(function(m){SCR[m.id]=el("section","screen",null,document.getElementById("screens"));SCR[m.id].id="s_"+m.id;});
function setBg(n,d){var url='url("'+I(n)+'")';if(bgFront.dataset.n!==n){var back=bgFront===bgA?bgB:bgA;back.style.backgroundImage=url;back.dataset.n=n;back.style.opacity=1;bgFront.style.opacity=0;bgFront=back;}dim.style.opacity=d;}
function go(id){var m=MODS.filter(function(x){return x.id===id;})[0];if(!m)return;if(cur)SCR[cur].classList.remove("active");cur=id;SCR[id].classList.add("active");
 document.querySelectorAll("iframe[data-yt]").forEach(function(f){if(!SCR[id].contains(f)&&f.src!=="about:blank")f.src="about:blank";});
 setBg(m.bg,m.dim);bgA.style.filter=bgB.style.filter="";if(ENTER[id])ENTER[id]();renderDock();closeDock();}
function curM(){return MODS.filter(function(x){return x.id===cur;})[0];}
function idx(){for(var i=0;i<MODS.length;i++)if(MODS[i].id===cur)return i;return 0;}
function next(){var m=curM();if(m&&m.nx){go(m.nx);return;}go(MODS[Math.min(MODS.length-1,idx()+1)].id);}
function prev(){var m=curM();if(m&&m.pv){go(m.pv);return;}go(MODS[Math.max(0,idx()-1)].id);}
function cheer(){var a=document.querySelector("#comp .av");if(!S.b)return;retrig(a,"cheer");var c=center(a);sparkle(c.x,c.y,14);}
function title(sc,t,s){el("div","title",t,sc);if(s)el("div","sub",s,sc);}
function banner(sc,txt,ms){var b=el("div","banner glass",txt,sc);setTimeout(function(){b.classList.add("show");},20);setTimeout(function(){b.classList.remove("show");setTimeout(function(){b.remove();},600);},ms||2400);}
function resetBtn(sc,fn){var r=el("button","tb reset","↺",sc);r.title="Reset";r.onclick=function(){SFX.pop();fn();};}
function playWord(w){}
function sndBtn(parent,key,cls){return document.createElement("span");}
function wl(parent,txt){return el("div","wl",txt,parent);}
function skipBar(sc,items){var b=el("div","skipbar",null,sc);items.forEach(function(it){var x=el("button","btn sm "+(it[2]||"pl"),it[0],b);x.onclick=function(){ac();SFX.chime(1.1);go(it[1]);};});return b;}
function budImg(sc,css){var b=el("img","budcut",null,sc);b.src=I("c_peppa");b.style.cssText="position:absolute;filter:drop-shadow(0 8px 14px rgba(0,0,0,.5));"+css;return b;}
function picEl(parent,key,cls){var d=el("div",cls||"pic2",null,parent);var im=el("img",null,null,d);im.src=I(key);im.alt="";im.draggable=false;return d;}

/* ---------- TOP BAR / DOCK ---------- */
var tb=document.getElementById("topbar");
function tbtn(h,t,fn,cls){var b=el("button","tb "+(cls||""),h,tb);b.title=t;b.onclick=function(e){ac();fn(e);};return b;}
tbtn("◀","Back",prev);tbtn("▶","Next",next);
var mb=tbtn("🔊","Sound on/off",function(){muted=!muted;mb.innerHTML=muted?"🔇":"🔊";});
tbtn("🔀","Numbers / Story",function(){go("branch");});
var fb=tbtn("🎄","Finale",function(){go("thanks");});fb.id="finBtn";
tbtn("☰","Teacher menu",function(){dock.classList.toggle("open");});
var dock=document.getElementById("dock");
function closeDock(){dock.classList.remove("open");}
function renderDock(){var h='<div class="head"><span>🎓 Teacher menu</span><button class="tb" id="dclose">✕</button></div>';var g="";
 MODS.forEach(function(m){if(m.g!==g){g=m.g;h+="<h3>"+g+"</h3>";}h+='<button class="di'+(m.id===cur?" cur":"")+'" data-go="'+m.id+'"><span>'+m.ic+"</span>"+m.t+"</button>"+'<div class="tip">'+m.tip+"</div>";});
 h+='<h3>Options</h3><button class="di" id="dwords">👁 Words under pictures: '+(S.words?"ON":"OFF")+'</button><div class="tip">No-reading lesson: words are hidden. Turn on only if needed.</div>';
 dock.innerHTML=h;
 dock.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){ac();go(b.dataset.go);};});
 document.getElementById("dclose").onclick=closeDock;
 document.getElementById("dwords").onclick=function(){S.words=!S.words;stage.classList.toggle("showw",S.words);renderDock();dock.classList.add("open");};}
document.addEventListener("keydown",function(e){if(e.target.tagName==="INPUT")return;if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")prev();});

/* ---------- DRAG ---------- */
function drag(e,opt){e.addEventListener("pointerdown",function(ev){if(opt.can&&!opt.can())return;ev.preventDefault();ac();var p=stagePt(ev),ox=parseFloat(e.style.left)||0,oy=parseFloat(e.style.top)||0,dx=p.x-ox,dy=p.y-oy,moved=false;e.classList.add("drag");try{e.setPointerCapture(ev.pointerId);}catch(x){}
  function mv(ev2){var q=stagePt(ev2);if(Math.abs(q.x-p.x)+Math.abs(q.y-p.y)>6)moved=true;pos(e,q.x-dx,q.y-dy);if(opt.move)opt.move(q);}
  function up(ev2){e.removeEventListener("pointermove",mv);e.removeEventListener("pointerup",up);e.removeEventListener("pointercancel",up);e.classList.remove("drag");var q=stagePt(ev2);
   if(!moved){pos(e,ox,oy);if(opt.tap)opt.tap();return;}
   var ok=opt.drop?opt.drop(q):true;if(!ok&&opt.back!==false){e.style.transition="left .35s,top .35s";pos(e,ox,oy);setTimeout(function(){e.style.transition="";},380);}}
  e.addEventListener("pointermove",mv);e.addEventListener("pointerup",up);e.addEventListener("pointercancel",up);});}
function inRect(q,r){return q.x>=r[0]&&q.x<=r[0]+r[2]&&q.y>=r[1]&&q.y<=r[1]+r[3];}

var ANI=["dog","cat","bird","fish","rabbit","monkey"],FOOD=["apple","banana","orange","pizza","cheese","chicken"],TOYS=["ball","car","doll","train","teddy","plane"];
var WORD={teddy:"teddy bear"};function wd(k){return WORD[k]||k;}

/* ========== 1. GIFTS ========== */
(function(){var s=SCR.gifts;title(s,"Magical Gifts ✨","Can you name these in English?");
 var gp=el("div","glass",null,s);gp.id="gprog";var stars=[];for(var i=0;i<6;i++)stars.push(el("span","st","⭐",gp));var gt=el("span",null," 0 / 6",gp);
 var items=[["g_pizza","pizza"],["g_princess","princess"],["g_chocolate","chocolate"],["g_telephone","telephone"],["g_robot","robot"],["g_banana","banana"]];
 var colors=[["#8e3fc0","#ffd86b"],["#13a06a","#ffd86b"],["#f5b82e","#8e3fc0"],["#ff8a2b","#13a06a"],["#5fd8b4","#8e3fc0"],["#d63384","#ffd86b"]];
 var XY=[[330,290],[640,290],[950,290],[330,525],[640,525],[950,525]],opened=0,G=[];
 items.forEach(function(it,i){var g=pos(el("div","gift",null,s),XY[i][0],XY[i][1]);var w=el("div","wob",null,g);w.style.animationDelay=(i*0.3)+"s";
  var c=colors[i];el("div","rays",null,g);var body=el("div","body",null,w);body.style.background="linear-gradient(135deg,"+c[0]+","+c[0]+"cc)";el("div","rv",null,body).style.background=c[1];
  var lid=el("div","lid",null,w);lid.style.background=c[0];lid.style.filter="brightness(1.12)";el("div","rv",null,lid).style.background=c[1];var bow=el("div","bow",null,lid);bow.style.setProperty("--rb",c[1]);el("div","shine",null,w);
  var im=el("img","item",null,g);im.src=I(it[0]);im.alt="";
  var ctl=el("div","ctl",null,g);sndBtn(ctl,"g_"+it[1]);
  g.onclick=function(){ac();if(g.classList.contains("open")){retrig(im,"cheer");var q=center(g);sparkle(q.x,q.y,10);return;}g.classList.add("open");SFX.unwrap();var p=center(g);confetti(p.x,p.y,70);sparkle(p.x,p.y,20);opened++;stars[opened-1].classList.add("on");gt.innerHTML=" "+opened+" / 6";
   if(opened===6){setTimeout(function(){gt.innerHTML=" 6 / 6 — You already know English! 🎉";SFX.hooray();firework(320,200);setTimeout(function(){firework(960,180);},300);setTimeout(function(){firework(640,140);},600);},1500);}};
  G.push(g);});
 resetBtn(s,function(){G.forEach(function(g){g.classList.remove("open");});opened=0;stars.forEach(function(x){x.classList.remove("on");});gt.innerHTML=" 0 / 6";});
})();

/* ========== 2. BUDDY ========== */
var BC=[];
(function(){var s=SCR.buddy;title(s,"Choose Your Buddy","Who will help us light up the New Year Tree?");
 var bub=el("div","bubble",null,s);pos(bub,130,535);bub.style.width="640px";
 var go1=el("button","btn",null,s);go1.innerHTML="Let's go! ➜";pos(go1,345,625);go1.style.position="absolute";go1.style.display="none";go1.onclick=function(){SFX.chime(1.1);go("branch");};
 var tr=el("img",null,null,s);tr.id="darktree";tr.src=I("tree_dark");tr.style.cssText="position:absolute;left:915px;top:96px;height:560px;filter:drop-shadow(0 6px 14px rgba(0,0,0,.55))";
 var tst=el("div","tstar","★",s);tst.style.cssText="position:absolute;left:1065px;top:62px;z-index:4";
 tr.onload=function(){tst.style.left=(915+tr.offsetWidth/2)+"px";};
 var trl=el("div","tcap","Who will light me up? 🌟",s);trl.style.cssText="position:absolute;left:870px;top:662px;width:400px;text-align:center;font-size:22px;font-weight:900;color:#ffe9a8;text-shadow:0 2px 6px rgba(0,0,0,.7)";
 BUD.forEach(function(b,i){var c=pos(el("div","bcard float",null,s),150+i*205,170);c.style.animationDelay=(i*0.4)+"s";var p=el("div","pic",null,c);p.style.backgroundImage='url("'+I("b_"+b.id)+'")';el("div","nm",b.n,c);
  c.onclick=function(){ac();pick(b.id);BC.forEach(function(x){x.classList.toggle("dimmed",x!==c);x.classList.toggle("chosen",x===c);});SFX.chime(1);SFX.hooray();var q=center(c);confetti(q.x,q.y-60,90);sparkle(q.x,q.y-60,24);
   tst.classList.add("on");var t=center(tst);sparkle(t.x,t.y,30);
   bub.innerHTML="Hooray! I'm "+b.n+"! Let's light up the New Year Tree together! 🎄";bub.classList.remove("show");void bub.offsetWidth;bub.classList.add("show");go1.style.display="inline-flex";};BC.push(c);});
 ENTER.buddy=function(){if(!S.b){bub.classList.remove("show");go1.style.display="none";}tst.style.left=(915+tr.offsetWidth/2)+"px";};
})();
function pick(id){S.b=BUD.filter(function(x){return x.id===id;})[0];var url='url("'+I("b_"+id)+'")';var comp=document.getElementById("comp");comp.style.display="flex";comp.querySelector(".av").style.backgroundImage=url;comp.querySelector(".nm").innerHTML=S.b.n;document.querySelectorAll(".budimg").forEach(function(e){e.style.backgroundImage=url;});document.querySelectorAll(".budcut").forEach(function(e){e.src=I("c_"+id);});document.querySelectorAll(".budname").forEach(function(e){e.innerHTML=S.b.n;});}
function bname(){return S.b?S.b.n:"Peppa";}

/* ========== 3. BRANCH ========== */
(function(){var s=SCR.branch;title(s,"Hello! Let's play! ✨");
 var bd=budImg(s,"left:520px;top:230px;height:330px;z-index:5");bd.classList.add("float");
 var bub=el("div","bubble show",'Hello! 👋 ',s);pos(bub,535,140);bub.style.width="210px";sndBtn(bub,"hello");
 [["count5","🔢","Numbers","1 · 2 · 3 · 4 · 5","zero level",80],["count10","📖","Story","🏠 🐾 🍕 🧸","knows some English",860]].forEach(function(c){var b=el("div","brcard glass",'<div class="e">'+c[1]+'</div><div class="t">'+c[2]+'</div><div class="d">'+c[3]+'</div><div class="u">'+c[4]+'</div>',s);pos(b,c[5],190);
  b.onclick=function(){ac();SFX.chime(1.1);var q=center(b);confetti(q.x,q.y,60);setTimeout(function(){go(c[0]);},350);};});
})();

/* ========== 4. COUNT 1-5 ========== */
var OC=["#b05ce0","#13a06a","#f5b82e","#ff8a2b","#d63384","#8e3fc0","#2ecc8f","#e0a020","#5fd8b4","#ff9f43"];
function orn(parent,txt,x,y,i){var o=pos(el("div","orn",txt,parent),x,y);o.style.background="radial-gradient(circle at 35% 30%,#fff6,"+OC[i%OC.length]+" 55%)";return o;}
(function(){var s=SCR.count5;title(s,"Count with me! 1 – 5");
 var OBJ=["gift","tree","bauble","star","snowman"];var O=[];
 var area=el("div","glass carea",null,s);pos(area,110,290);
 var bd=budImg(s,"left:1050px;top:340px;height:270px;z-index:5");
 for(var i=0;i<5;i++)(function(i){var o=orn(s,String(i+1),340+i*150,190,i);O.push(o);o.onclick=function(){ac();O.forEach(function(x){x.classList.remove("lit");});o.classList.add("lit");playWord("n"+(i+1));show(i+1);};})(i);
 var tm=[];
 function show(n){tm.forEach(clearTimeout);tm=[];area.innerHTML="";var W=170,L=(900-n*W)/2;for(var k=0;k<n;k++)(function(k){tm.push(setTimeout(function(){var d=picEl(area,OBJ[n-1],"cobj");pos(d,L+k*W+5,60);SFX.pop();var q=center(d);sparkle(q.x,q.y,8);
   var bn=el("div","cnum",String(k+1),d);d.onclick=function(){ac();d.classList.add("counted");retrig(d,"cheer");playWord("n"+(k+1));};if(k===n-1)setTimeout(function(){retrig(bd,"cheer");},300);},250+k*380));})(k);}
 resetBtn(s,function(){tm.forEach(clearTimeout);area.innerHTML="";O.forEach(function(x){x.classList.remove("lit");});});
})();

/* ========== 5. FEED (give me cookies) ========== */
(function(){var s=SCR.feed;title(s,"Give me cookies! 🍪");
 var ch=el("div","chips",null,s);pos(ch,390,92);var C=[];for(var i=1;i<=5;i++)(function(i){var c=el("div","chip",String(i),ch);c.onclick=function(){ac();setN(i);};C.push(c);})(i);
 var rr=el("div","chip","🎲",ch);rr.onclick=function(){ac();setN(1+Math.floor(Math.random()*5));};
 var jar=el("div","glass jar",null,s);pos(jar,60,170);
 var bd=budImg(s,"left:880px;top:200px;height:300px;z-index:8");
 var bub=el("div","bubble show fbub",null,s);pos(bub,610,170);
 var plate=el("div","plate",null,s);pos(plate,790,470);var PR=[760,440,320,170];
 var cnt=el("div","pcount",null,s);pos(cnt,820,600);
 var N=3,on=0,CK=[];
 function slots(k){return [880+(k%3-1)*62,520+Math.floor(k/3)*-26-((k%3)===1?8:0)];}
 function build(){CK.forEach(function(c){c.remove();});CK=[];on=0;for(var k=0;k<8;k++)(function(k){var c=el("div","food ck2",null,s);var im=el("img",null,null,c);im.src=I("cookie");var hx=125+(k%4)*95,hy=280+Math.floor(k/4)*130;pos(c,hx,hy);c.dataset.on="0";
   drag(c,{drop:function(q){if(inRect(q,PR)){if(c.dataset.on==="1")return true;c.dataset.on="1";var sl=slots(on);on++;c.classList.add("inb");pos(c,sl[0],sl[1]);SFX.pop();upd();return true;}if(c.dataset.on==="1"){c.dataset.on="0";on--;c.classList.remove("inb");pos(c,hx,hy);upd();return true;}return false;}});CK.push(c);})(k);upd();}
 function upd(){var h="";for(var i=0;i<Math.max(N,on);i++)h+='<i class="'+(i<on?(i<N?"on":"over"):"")+'"></i>';cnt.innerHTML=h;
  if(on===N){SFX.hooray();hearts(900,330,14);retrig(bd,"cheer");banner(s,"Yummy! Thank you! 😋",2000);cheer();}
  else if(on>N){SFX.boing();retrig(bd,"shake");}}
 function setN(n){N=n;C.forEach(function(c,i){c.classList.toggle("on",i===n-1);});var h="";for(var i=0;i<n;i++)h+='<img src="'+I("cookie")+'">';bub.innerHTML='<div class="cks">'+h+'</div>';sndBtn(bub,"give"+n);build();SFX.pop();}
 setN(3);
 resetBtn(s,function(){build();});
})();

/* ========== 6. MAGIC CUBE ========== */
(function(){var s=SCR.cube;title(s,"Magic Cube 🎲","Spin, count and say the number!");
 var sc=el("div","cscene",null,s);pos(sc,450,190);var cube=el("div","cube",null,sc);
 var FN=["front","back","right","left","top","bottom"],ROT=[[0,0],[0,180],[0,-90],[0,90],[-90,0],[90,0]];
 var F=FN.map(function(n){return el("div","cface "+n,null,cube);});
 var ITEMS=["bauble","gift","star","tree","snowman","cookie"];
 var PIP={1:[[50,50]],2:[[27,27],[73,73]],3:[[25,25],[50,50],[75,75]],4:[[27,27],[73,27],[27,73],[73,73]],5:[[25,25],[75,25],[50,50],[25,75],[75,75]]};
 function fill(f,n){f.innerHTML="";var it=ITEMS[Math.floor(Math.random()*ITEMS.length)];var mix=Math.random()<.3;PIP[n].forEach(function(q,k){var im=el("img",null,null,f);im.src=I(mix?ITEMS[(k+Math.floor(Math.random()*6))%6]:it);im.draggable=false;im.style.left=q[0]+"%";im.style.top=q[1]+"%";if(n===1){im.style.width=im.style.height="150px";}});}
 F.forEach(function(f){fill(f,1+Math.floor(Math.random()*5));});
 var bd=budImg(s,"left:860px;top:300px;height:300px;z-index:5");
 var big=el("div","cbig",null,s);pos(big,190,250);
 var bar=el("div","ctrlbar",null,s);var b1=el("button","btn","🎲 Spin!",bar);var b2=el("button","btn sm em","👀 Show answer",bar);
 var bag=[],last=0,cur=0,fi=0,rx=0,ry=0,busy=false;
 function nextN(){if(!bag.length){bag=shuffle([1,2,3,4,5]);if(bag[0]===last)bag.push(bag.shift());}return bag.shift();}
 function spin(){if(busy)return;busy=true;big.classList.remove("show");var n=nextN();last=n;cur=n;var nf;do{nf=Math.floor(Math.random()*6);}while(nf===fi);fi=nf;
  F.forEach(function(f,k){if(k!==nf)fill(f,1+Math.floor(Math.random()*5));});fill(F[nf],n);
  var t=ROT[nf];rx=(Math.floor(rx/360)+2)*360+t[0];ry=(Math.floor(ry/360)+3)*360+t[1];cube.style.transform="rotateX("+rx+"deg) rotateY("+ry+"deg)";
  SFX.whoosh();var tw=setInterval(function(){SFX.tick();},160);
  setTimeout(function(){clearInterval(tw);SFX.chime(1);var q=center(sc);sparkle(q.x,q.y,24);retrig(bd,"cheer");busy=false;},1900);}
 cube.onclick=b1.onclick=function(){ac();spin();};
 b2.onclick=function(){ac();if(!cur||busy)return;big.innerHTML=String(cur);big.classList.remove("show");void big.offsetWidth;big.classList.add("show");SFX.twinkle();var q=center(big);sparkle(q.x,q.y,20);cheer();};
 resetBtn(s,function(){bag=[];last=0;cur=0;big.classList.remove("show");});
})();

/* ========== 7. MOVE ========== */
(function(){var s=SCR.move;title(s,"Let's move! 🕺");
 var A=[["standup","🧍"],["sitdown","🪑"],["clap","👏"],["jump","🦘"],["turn","🔄"],["touch","👃"]],K=[];
 var bd=budImg(s,"left:1040px;top:300px;height:300px;z-index:5;transition:transform .5s");
 function act(i){var a=A[i];K.forEach(function(k){k.classList.remove("hl");});K[i].classList.add("hl");playWord(a[0]);bd.classList.remove("jumpa","spina","squat");void bd.offsetWidth;bd.classList.add(i===3||i===0?"jumpa":i===4?"spina":i===1?"squat":"jumpa");var q=center(K[i]);sparkle(q.x,q.y,14);}
 A.forEach(function(a,i){var c=pos(el("div","acard glass",'<div class="em">'+a[1]+"</div>",s),170+(i%3)*270,150+Math.floor(i/3)*250);wl(c,{standup:"Stand up!",sitdown:"Sit down!",clap:"Clap your hands!",jump:"Jump!",turn:"Turn around!",touch:"Touch your nose!"}[a[0]]);c.onclick=function(){ac();act(i);};K.push(c);});
 var rb=el("button","btn em","🎲 Simon says…",s);pos(rb,420,660);rb.style.position="absolute";rb.onclick=function(){ac();act(Math.floor(Math.random()*A.length));};
 skipBar(s,[["🐾 Animals","acards","pl sm2"],["Thank you 🎄 ➜","thanks","em"]]);
})();

/* ========== YouTube helper ========== */
function ytScreen(s,id,label,top){var fr=el("iframe","yt",null,s);fr.setAttribute("data-yt","1");fr.setAttribute("allow","autoplay; encrypted-media; fullscreen; picture-in-picture");fr.setAttribute("allowfullscreen","");fr.src="about:blank";pos(fr,296,top||120);
 var a=el("a","btn sm pl ytl","▶ "+label+" — YouTube",s);a.href="https://www.youtube.com/watch?v="+id;a.target="_blank";a.rel="noopener";
 return function(){fr.src="https://www.youtube-nocookie.com/embed/"+id+"?rel=0&modestbranding=1";};}
(function(){var s=SCR.song1;title(s,"Song: How Many Fingers? 🎵");ENTER.song1=ytScreen(s,"xNw1SSz18Gg","How Many Fingers?");
 skipBar(s,[["Let's play ➜","cube","em"]]);})();

/* ========== 8. COUNT 10 ========== */
(function(){var s=SCR.count10;title(s,"Count to 10 with me! ⭐");
 var P=[];for(var i=0;i<10;i++)P.push([150+i*109,300+Math.sin(i*0.85)*70]);
 var d="M60 260";P.forEach(function(p,i){var a=i?P[i-1]:[60,260];var mx=(a[0]+p[0])/2;d+=" C "+mx+" "+(a[1]-30)+", "+mx+" "+(p[1]-30)+", "+p[0]+" "+(p[1]-50);});
 s.insertAdjacentHTML("beforeend",'<svg width="1280" height="720" style="position:absolute;left:0;top:0;pointer-events:none"><path d="'+d+'" fill="none" stroke="#2a6b3f" stroke-width="12" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#ffd86b" stroke-width="4" stroke-dasharray="2 18" stroke-linecap="round"/></svg>');
 var O=[];P.forEach(function(p,i){var o=orn(s,String(i+1),p[0],p[1],i);o.onclick=function(){ac();playWord("n"+(i+1));if(o.classList.contains("lit")){retrig(o,"cheer");return;}o.classList.add("lit");SFX.chime(1+i*.05);var q=center(o);sparkle(q.x,q.y,16);
   if(O.every(function(x){return x.classList.contains("lit");})){SFX.hooray();for(var r=0;r<5;r++)setTimeout(rocket,r*250);banner(s,"Super! 10! 🎉",2200);cheer();}};O.push(o);});
 var bd=budImg(s,"left:560px;top:450px;height:240px;z-index:5");bd.classList.add("float");
 resetBtn(s,function(){O.forEach(function(o){o.classList.remove("lit");});});
})();

/* ========== 9. HOUSE (who lives in the house?) ========== */
(function(){var s=SCR.house;title(s,"Who lives in the house? 🏠");
 var DOOR=[372,322,90,160];
 var door=el("div","door",null,s);pos(door,DOOR[0],DOOR[1]);door.style.width=DOOR[2]+"px";door.style.height=DOOR[3]+"px";
 var bd=budImg(s,"left:1040px;top:340px;height:270px;z-index:5");
 var bub=el("div","bubble show",'Who lives in the house? ',s);pos(bub,740,190);bub.style.width="330px";sndBtn(bub,"who");
 var dots=el("div","pdots",null,s);pos(dots,520,92);
 var ord=ANI.slice(),k=0,stateA=0,cur1=null,ctl=null;
 var parade=el("div",null,null,s);
 function upd(){var h="";for(var i=0;i<ord.length;i++)h+='<i class="'+(i<k?"on":"")+'"></i>';dots.innerHTML=h;}
 var nb=el("button","btn em",null,s);nb.innerHTML="Next ➜";nb.style.cssText+=";position:absolute;left:600px;top:560px;display:none;z-index:9";
 function knock(){if(stateA!==0||k>=ord.length)return;SFX.knock();retrig(door,"shake");stateA=1;var a=ord[k];
  cur1=el("div","hani sil",null,s);var im=el("img",null,null,cur1);im.src=I(a);pos(cur1,470,330);
  setTimeout(function(){cur1.classList.add("out");},60);
  cur1.onclick=function(){ac();reveal();};}
 function reveal(){if(stateA!==1)return;stateA=2;cur1.classList.remove("sil");SFX.chime(1.1);var q=center(cur1);sparkle(q.x,q.y,26);confetti(q.x,q.y-40,60);retrig(cur1,"cheer");
  ctl=el("div","hctl",null,s);pos(ctl,520,555);sndBtn(ctl,ord[k]);wl(ctl,wd(ord[k]));nb.style.display="inline-flex";cheer();}
 nb.onclick=function(){ac();if(stateA!==2)return;var a=ord[k];var e=cur1;var i=k;e.classList.add("park");e.style.left=(80+i*112)+"px";e.style.top="585px";e.onclick=function(){ac();playWord(a);retrig(e,"cheer");};
  if(ctl)ctl.remove();k++;stateA=0;nb.style.display="none";upd();SFX.pop();
  if(k>=ord.length){SFX.hooray();banner(s,"Well done! 🎉",2000);for(var r=0;r<4;r++)setTimeout(rocket,r*250);}};
 door.onclick=function(){ac();knock();};
 skipBar(s,[["✔ Knows animals → Food","fridge","em"],["Learn animals ➜","acards","or"]]);
 resetBtn(s,function(){s.querySelectorAll(".hani,.hctl").forEach(function(e){e.remove();});k=0;stateA=0;nb.style.display="none";upd();});
 upd();
})();

/* ========== 10. ANIMAL CARDS ========== */
(function(){var s=SCR.acards;title(s,"Animals 🐾");
 var pond=el("div","pond",null,s);pos(pond,770,470);
 var L=[["dog",150,300,210],["cat",400,360,190],["bird",640,190,160],["fish",820,445,135],["rabbit",1010,260,200],["monkey",610,400,200]];
 var bd=budImg(s,"left:20px;top:470px;height:200px;z-index:6;transition:left .9s cubic-bezier(.4,1.3,.5,1),top .9s cubic-bezier(.4,1.3,.5,1)");
 L.forEach(function(a){var e=pos(el("div","ani",null,s),a[1],a[2]);e.style.height=a[3]+"px";var im=el("img",null,null,e);im.src=I(a[0]);im.draggable=false;el("div","word",wd(a[0]),e);
  e.onclick=function(){ac();playWord(a[0]);s.querySelectorAll(".ani").forEach(function(x){x.classList.remove("focus");});e.classList.add("focus");SFX.pop();var q=center(e);sparkle(q.x,q.y,14);
   var nx=a[1]+(e.offsetWidth||a[3])+10;if(nx>1110)nx=a[1]-170;pos(bd,nx,Math.min(500,a[2]+a[3]-200));setTimeout(function(){retrig(bd,"cheer");},850);};});
 var bar=el("div","ctrlbar",null,s);var b1=el("button","btn em emo2","😍",bar);var b2=el("button","btn or emo2","😠",bar);b1.title="I like…";b2.title="I don't like…";
 b1.onclick=function(){ac();SFX.heart();hearts(560,600,14);cheer();};b2.onclick=function(){ac();SFX.boing();retrig(bd,"shake");};
})();

/* ========== 11. DOBBLE ========== */
(function(){var s=SCR.dobble;title(s,"Animal Dobble 🃏","Find the same animal!");
 var c1=el("div","dcard globe",null,s),c2=el("div","dcard globe",null,s);pos(c1,150,170);pos(c2,690,170);
 var info=el("div","chip on",null,s);info.style.cssText+=";position:absolute;left:575px;top:640px";
 var SL=[[-85,-80],[90,-55],[0,100]],round=0,busy=false;
 function fill(card,list,m){card.innerHTML="";list.forEach(function(a,i){var im=el("img","dimg",null,card);im.src=I(a);im.draggable=false;var sz=rnd(120,155);im.style.height=sz+"px";pos(im,220+SL[i][0]-sz/2+rnd(-10,10),220+SL[i][1]-sz/2+rnd(-10,10));im.style.transform="rotate("+rnd(-30,30)+"deg)";
  im.onclick=function(){ac();if(busy)return;if(a===m){busy=true;s.querySelectorAll(".dimg").forEach(function(x){if(x.dataset.a===m)x.classList.add("hl");});playWord(m);SFX.chime(1.1);var q=center(im);confetti(q.x,q.y,60);cheer();setTimeout(nx,1700);}else{SFX.boing();retrig(im,"shake");}};im.dataset.a=a;});}
 function nx(){busy=false;round++;if(round>8){SFX.hooray();for(var r=0;r<5;r++)setTimeout(rocket,r*250);banner(s,"Super eyes! ⭐ 8 / 8",2400);round=1;}var a=shuffle(ANI.slice());var m=a[0];info.innerHTML="Round "+round+" / 8";fill(c1,shuffle([m,a[1],a[2]]),m);fill(c2,shuffle([m,a[3],a[4]]),m);}
 ENTER.dobble=function(){if(!round)nx();};
 resetBtn(s,function(){round=0;nx();});
})();

/* ========== 12/19. WHAT'S MISSING (generic) ========== */
function missing(s,items,P,h){var E=[],gone=-1,busy=false;
 var fl=el("div","flurry",'<span>❄️</span><span>❄️</span><span>❄️</span>',s);
 items.forEach(function(a,i){var e=pos(el("div","ani mi",null,s),P[i][0],P[i][1]);e.style.height=h+"px";var im=el("img",null,null,e);im.src=I(a);im.draggable=false;el("div","word",wd(a),e);
  e.onclick=function(){ac();if(e.classList.contains("gone"))return;playWord(a);retrig(e,"cheer");};E.push(e);});
 var bar=el("div","ctrlbar",null,s);var b1=el("button","btn","🙈 Close your eyes!",bar);var b2=el("button","btn sm pl","💡 Hint",bar);var b3=el("button","btn sm em","👀 Show",bar);
 function restore(){if(gone<0)return;var e=E[gone];e.classList.remove("gone","hint");var q=center(e);sparkle(q.x,q.y,22);SFX.chime(1.1);cheer();gone=-1;}
 b1.onclick=function(){ac();if(busy)return;busy=true;if(gone>=0){E[gone].classList.remove("gone","hint");}fl.classList.add("on");SFX.whoosh();setTimeout(function(){gone=Math.floor(Math.random()*E.length);E[gone].classList.add("gone");},700);setTimeout(function(){fl.classList.remove("on");busy=false;},1700);};
 b2.onclick=function(){ac();if(gone<0)return;E[gone].classList.toggle("hint");SFX.pop();};
 b3.onclick=function(){ac();restore();};
 return function(){if(gone>=0)E[gone].classList.remove("gone","hint");gone=-1;};}
(function(){var s=SCR.amiss;title(s,"What's missing? ❄️");var P=[];for(var i=0;i<6;i++)P.push([95+i*190,300+(i%2)*60]);var rs=missing(s,ANI,P,180);resetBtn(s,rs);})();

/* ========== 13. FRIDGE ========== */
(function(){var s=SCR.fridge;title(s,"Magic Fridge ✨","What's in the fridge?");
 var F=[110,130,400,540];
 var fb=el("div","fridge",null,s);pos(fb,F[0],F[1]);
 [0,1,2].forEach(function(r){var sh=el("div","fshelf",null,fb);sh.style.top=(150+r*125)+"px";});
 var fz=el("div","fdoor top",'<i></i>',s),fd=el("div","fdoor bot",'<i></i>',s);pos(fz,F[0],F[1]);pos(fd,F[0],F[1]+135);
 var table=el("div","table",null,s);pos(table,620,555);
 var bd=budImg(s,"left:800px;top:210px;height:330px;z-index:9");
 var plate=el("div","plate",null,s);pos(plate,760,535);plate.style.zIndex=11;var PR=[700,430,420,200];
 var open=false,FE=[],onp=0;
 var slots=[[175,240],[355,240],[175,365],[355,365],[175,490],[355,490]];
 function build(){FE.forEach(function(e){e.remove();});FE=[];onp=0;FOOD.forEach(function(f,i){var e=el("div","food fi",null,s);var im=el("img",null,null,e);im.src=I(f);var hx=slots[i][0],hy=slots[i][1]+F[1]-150;pos(e,hx,hy);wl(e,wd(f));
   drag(e,{can:function(){return open;},tap:function(){playWord(f);retrig(e,"cheer");},drop:function(q){if(inRect(q,PR)){e.classList.add("inb");pos(e,820+(onp%3)*70,560-Math.floor(onp/3)*30);onp++;SFX.heart();hearts(900,380,12);retrig(bd,"cheer");cheer();return true;}return false;}});FE.push(e);});}
 function toggle(){open=!open;fz.classList.toggle("open",open);fd.classList.toggle("open",open);SFX.whoosh();if(open){sparkle(310,400,30);setTimeout(function(){SFX.chime(1);},300);}}
 fz.onclick=fd.onclick=function(){ac();toggle();};
 build();
 skipBar(s,[["✔ Knows food → Toys","sack","em"],["Food games ➜","feedme","or"]]);
 resetBtn(s,function(){build();if(open)toggle();});
})();

/* ========== 14. I'M HUNGRY ========== */
(function(){var s=SCR.feedme;title(s,"I'm hungry! 😋");
 var bd=budImg(s,"left:860px;top:210px;height:300px;z-index:8");
 var th=el("div","think",null,s);pos(th,600,110);var tim=el("img",null,null,th);var ts=el("div","tsnd",null,th);
 var plate=el("div","plate",null,s);pos(plate,860,520);var PR=[800,420,360,200];
 var shelf=el("div","glass tray",null,s);pos(shelf,40,520);
 var ord=[],k=0,FE=[],done=false;
 var nb=el("button","btn em",null,s);nb.innerHTML="Next ➜";nb.style.cssText+=";position:absolute;left:640px;top:420px;display:none;z-index:9";
 function round(){FE.forEach(function(e){e.remove();});FE=[];done=false;nb.style.display="none";var f=ord[k%ord.length];tim.src=I(f);th.classList.remove("got");ts.innerHTML="";sndBtn(ts,"want_"+f);
  shuffle(FOOD.slice()).forEach(function(g,i){var e=el("div","food",null,s);var im=el("img",null,null,e);im.src=I(g);var hx=110+i*120,hy=600;pos(e,hx,hy);wl(e,wd(g));
   drag(e,{tap:function(){playWord(g);},drop:function(q){if(done)return false;if(inRect(q,PR)){if(g===f){done=true;e.classList.add("inb");pos(e,960,560);th.classList.add("got");SFX.hooray();hearts(980,330,16);retrig(bd,"cheer");cheer();nb.style.display="inline-flex";return true;}SFX.boing();retrig(bd,"shake");return false;}return false;}});FE.push(e);});}
 nb.onclick=function(){ac();k++;if(k>=ord.length){k=0;ord=shuffle(FOOD.slice());banner(s,"Great job! 🎉",1800);}round();SFX.pop();};
 ENTER.feedme=function(){if(!ord.length){ord=shuffle(FOOD.slice());round();}};
 resetBtn(s,function(){ord=shuffle(FOOD.slice());k=0;round();});
})();

/* ========== 15. SCRATCH ========== */
(function(){var s=SCR.scratch;title(s,"Snowy Surprise ❄️","Rub the snow! What is it?");
 var card=el("div","glass scard",null,s);pos(card,390,130);var im=el("img",null,null,card);im.draggable=false;
 var cv=el("canvas","scv",null,card);cv.width=500;cv.height=430;var g=cv.getContext("2d");
 var ctl=el("div","sctl",null,s);pos(ctl,600,575);
 var dots=el("div","pdots",null,s);pos(dots,530,640);
 var ord=shuffle(FOOD.slice()),k=0,down=false,revealed=false;
 function paint(){g.globalCompositeOperation="source-over";var gr=g.createLinearGradient(0,0,500,430);gr.addColorStop(0,"#f4f1ff");gr.addColorStop(.5,"#dcd3f5");gr.addColorStop(1,"#f8f6ff");g.fillStyle=gr;g.fillRect(0,0,500,430);
  g.font="34px serif";g.textAlign="center";g.fillStyle="rgba(150,120,210,.55)";for(var i=0;i<26;i++)g.fillText("❄",rnd(20,480),rnd(30,420));
  g.font="900 60px ui-rounded,Arial";g.fillStyle="rgba(150,120,210,.6)";g.fillText("?",250,240);}
 function load(){im.src=I(ord[k]);paint();revealed=false;ctl.innerHTML="";var h="";for(var i=0;i<ord.length;i++)h+='<i class="'+(i<k?"on":"")+'"></i>';dots.innerHTML=h;}
 function pt(ev){var r=cv.getBoundingClientRect();return {x:(ev.clientX-r.left)/r.width*500,y:(ev.clientY-r.top)/r.height*430};}
 function rub(ev){var p=pt(ev);g.globalCompositeOperation="destination-out";g.beginPath();g.arc(p.x,p.y,36,0,7);g.fill();if(Math.random()<.15)SFX.tick();}
 cv.addEventListener("pointerdown",function(ev){ac();down=true;try{cv.setPointerCapture(ev.pointerId);}catch(e){}rub(ev);});
 cv.addEventListener("pointermove",function(ev){if(down)rub(ev);});
 ["pointerup","pointercancel","pointerleave"].forEach(function(t){cv.addEventListener(t,function(){down=false;});});
 var bar=el("div","ctrlbar",null,s);bar.style.bottom="78px";bar.style.left="1060px";bar.style.flexDirection="column";
 var b1=el("button","btn sm em","👀 Show",bar),b2=el("button","btn sm","Next ➜",bar);
 b1.onclick=function(){ac();g.clearRect(0,0,500,430);if(!revealed){revealed=true;SFX.chime(1.1);var q=center(card);sparkle(q.x,q.y,26);cheer();ctl.innerHTML="";sndBtn(ctl,ord[k]);wl(ctl,wd(ord[k]));}};
 b2.onclick=function(){ac();k++;if(k>=ord.length){k=0;ord=shuffle(FOOD.slice());SFX.hooray();banner(s,"Super! 🎉",1800);}load();SFX.pop();};
 load();resetBtn(s,function(){k=0;ord=shuffle(FOOD.slice());load();});
})();

/* ========== 16. TOY SACK ========== */
(function(){var s=SCR.sack;title(s,"Santa's Toy Sack 🎁","What's in the sack?");
 var sk=el("img","sackimg",null,s);sk.src=I("p_sack");sk.draggable=false;pos(sk,120,250);
 var shelf=el("div","glass tshelf",null,s);pos(shelf,560,160);
 var k=0,st=0,curT=null;var ord=TOYS.slice();
 function step(){if(k>=ord.length){SFX.boing();retrig(sk,"shake");return;}var t=ord[k];
  if(st===0){curT=el("div","peek sil",null,s);var im=el("img",null,null,curT);im.src=I(t);pos(curT,200,250);SFX.whoosh();setTimeout(function(){curT.classList.add("up");},40);retrig(sk,"shake");st=1;curT.onclick=function(){ac();step();};return;}
  if(st===1){var e=curT,i=k;e.classList.remove("sil","up","peek");e.classList.add("toy");pos(e,610+(i%3)*215,200+Math.floor(i/3)*215);SFX.unwrap();setTimeout(function(){var q=center(e);confetti(q.x,q.y,50);sparkle(q.x,q.y,20);},450);
   var sb=el("div","tsb",null,e);sndBtn(sb,t);wl(sb,wd(t));e.onclick=function(){ac();retrig(e,"cheer");};k++;st=0;cheer();
   if(k>=ord.length)setTimeout(function(){SFX.hooray();banner(s,"Wow! 6 toys! 🎉",2000);},700);}}
 sk.onclick=function(){ac();step();};
 skipBar(s,[["✔ Knows toys → Thank you","thanks","em"],["Toy games ➜","tmem","or"]]);
 resetBtn(s,function(){s.querySelectorAll(".toy,.peek").forEach(function(e){e.remove();});k=0;st=0;});
})();

/* ========== 17. TOY PAIRS ========== */
(function(){var s=SCR.tmem;title(s,"Toy Pairs 🎴","Find two the same!");
 var grid=el("div","mgrid",null,s);var sc=el("div","chip on",null,s);sc.style.cssText+=";position:absolute;left:560px;top:650px";
 var first=null,lock=false,pairs=0;
 function build(){grid.innerHTML="";first=null;lock=false;pairs=0;sc.innerHTML="⭐ 0 / 6";shuffle(TOYS.concat(TOYS)).forEach(function(t,i){var c=el("div","mcard",'<div class="in"><div class="bk"><span>?</span></div><div class="fr"><img src="'+I(t)+'" draggable="false"></div></div>',grid);pos(c,100+(i%6)*185,160+Math.floor(i/6)*235);c.dataset.t=t;
  c.onclick=function(){ac();if(lock||c.classList.contains("up"))return;c.classList.add("up");SFX.pop();if(!first){first=c;return;}var a=first;first=null;
   if(a.dataset.t===c.dataset.t){[a,c].forEach(function(x){x.classList.add("ok");var q=center(x);sparkle(q.x,q.y,16);});SFX.chime(1.1);pairs++;sc.innerHTML="⭐ "+pairs+" / 6";var sb=el("div","msb",null,c);sndBtn(sb,t);cheer();if(pairs===6){setTimeout(function(){SFX.hooray();confetti(640,360,140,1.3);for(var r=0;r<5;r++)setTimeout(rocket,r*250);banner(s,"You found them all! 🎉",2400);},600);}}
   else{lock=true;setTimeout(function(){a.classList.remove("up");c.classList.remove("up");lock=false;},950);}};});}
 build();resetBtn(s,build);
})();

/* ========== 18. TOYS MISSING ========== */
(function(){var s=SCR.tmiss;title(s,"What's missing under the tree? 🎄");var P=[[140,450],[330,500],[520,460],[720,500],[910,450],[1080,500]];var rs=missing(s,TOYS,P,140);resetBtn(s,rs);})();

/* ========== 12. FINALE ========== */
(function(){var s=SCR.thanks;var tt=el("div","title","Thank you! 🎄",s);var tsb=el("div","tsbx",null,s);sndBtn(tsb,"thankyou");
 var lw=el("div",null,null,s);lw.id="lights";var LC=["#ffd86b","#2ecc8f","#ff9f43","#e84393","#7fe0c4","#c77be8","#fff3c4"];
 for(var i=0;i<95;i++){var t=Math.sqrt(Math.random());var y=100+t*510;var half=t*250;var x=640+rnd(-half,half);var d=el("div","lt",null,lw);pos(d,x,y);var c=LC[i%LC.length];d.style.background=c;d.style.boxShadow="0 0 12px 4px "+c;d.style.animationDelay=rnd(0,1.6)+"s";}
 var sg=el("div",null,null,s);sg.id="starglow";
 var fbud=el("img","budcut",null,s);fbud.id="fbuddy";fbud.src=I("c_peppa");
 var cd=el("div",null,"",s);cd.id="cdn";
 var bar=el("div","ctrlbar",null,s);var cbtn=el("button","btn",null,bar);cbtn.style.fontSize="30px";var lbtn=el("button","btn sm em","✨ Light now!",bar);var certb=el("button","btn sm pl","🏅 Certificate",bar);
 var n=5,lit=false;
 function setC(){cbtn.innerHTML=n>0?"🔔 Countdown: "+n:"✨ LIGHT IT UP!";}
 cbtn.onclick=function(){ac();if(lit)return;if(n>0){cd.innerHTML=n;retrig(cd,"popn");SFX.tick();tone(400+(5-n)*90,0,.25,"sine",.15);n--;setC();}else{lightUp();}};
 lbtn.onclick=function(){ac();lightUp();};
 function lightUp(){if(lit){for(var r=0;r<6;r++)setTimeout(rocket,r*200);SFX.hooray();return;}lit=true;cd.innerHTML="";cbtn.style.display="none";bgA.style.filter=bgB.style.filter="brightness(1.15) saturate(1.25)";lw.classList.add("on");sg.classList.add("on");SFX.hooray();sparkle(640,52,40);confetti(640,300,160,1.4);
  for(var r=0;r<18;r++)setTimeout(rocket,300+r*380);retrig(fbud,"cheer");cheer();setTimeout(function(){showCert();},4200);}
 var cert=el("div",null,null,s);cert.id="cert";var ci=el("div","in",null,cert);
 var cav=el("div","cav budimg",null,ci);var ct=el("div",null,null,ci);ct.style.flex="1";
 ct.innerHTML='<h1>Happy New Year,</h1><input id="cname" placeholder="Type name…" maxlength="22" autocomplete="off"><div class="hero">⭐ Official MovaLand Winter Hero! ⭐</div><div class="meta">with <span class="budname">Olaf</span> · <span id="cdate"></span> · MovaLand English</div>';
 [["🎄",-26,-30],["⭐",820,-34],["🎁",-30,410],["❄️",828,412]].forEach(function(r){var e=el("div","rib",r[0],ci);pos(e,r[1],r[2]);});
 var cb=el("div",null,null,cert);cb.id="certbar";var dpk=el("label","dpick",'📅 <input type="date" id="cdatein">',cb);var dl=el("button","btn em","⬇ Download Certificate (PNG)",cb);var mf=el("button","btn or","🎆 More fireworks",cb);var cl=el("button","btn pl sm","✕",cb);
 var M=["January","February","March","April","May","June","July","August","September","October","November","December"];function fmtD(d){return M[d.getMonth()]+" "+d.getDate()+", "+d.getFullYear();}function p2(n){return (n<10?"0":"")+n;}var dIn=document.getElementById("cdatein");var dt=new Date();dIn.value=dt.getFullYear()+"-"+p2(dt.getMonth()+1)+"-"+p2(dt.getDate());document.getElementById("cdate").innerHTML=fmtD(dt);dIn.addEventListener("change",function(){var v=dIn.value.split("-");if(v.length===3){var d=new Date(+v[0],+v[1]-1,+v[2]);document.getElementById("cdate").innerHTML=fmtD(d);SFX.pop();}});
 function showCert(){cert.classList.add("show");bar.style.display="none";setTimeout(function(){try{document.getElementById("cname").focus();}catch(e){}},700);}
 certb.onclick=function(){ac();if(!lit)lightUp();else showCert();};
 cl.onclick=function(){cert.classList.remove("show");bar.style.display="flex";};
 mf.onclick=function(){SFX.hooray();for(var r=0;r<8;r++)setTimeout(rocket,r*220);};
 dl.onclick=function(){download();};
 function download(){var name=(document.getElementById("cname").value||"").trim()||"Winter Hero";var C=document.createElement("canvas");C.width=1600;C.height=900;var g=C.getContext("2d");
  var gr=g.createLinearGradient(0,0,1600,900);gr.addColorStop(0,"#3a1250");gr.addColorStop(1,"#1d0a33");g.fillStyle=gr;g.fillRect(0,0,1600,900);
  for(var i=0;i<140;i++){g.fillStyle=["#ffd86b","#7fe0c4","#c77be8","#ff9f43"][i%4];g.globalAlpha=Math.random()*.7+.2;g.beginPath();g.arc(Math.random()*1600,Math.random()*900,Math.random()*3+1,0,7);g.fill();}g.globalAlpha=1;
  function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
  var gg=g.createLinearGradient(0,0,1600,900);gg.addColorStop(0,"#ffe58f");gg.addColorStop(.5,"#c8891a");gg.addColorStop(1,"#ffe58f");g.fillStyle=gg;rr(110,90,1380,720,44);g.fill();
  var pg=g.createRadialGradient(800,300,50,800,450,900);pg.addColorStop(0,"#fffaf0");pg.addColorStop(1,"#f7dfa6");g.fillStyle=pg;rr(135,115,1330,670,32);g.fill();g.strokeStyle="#13a06a";g.lineWidth=7;rr(150,130,1300,640,26);g.stroke();
  var im=new Image();im.onload=function(){g.save();g.beginPath();g.arc(470,450,200,0,7);g.closePath();g.clip();g.fillStyle="#fff3c4";g.fillRect(270,250,400,400);var k2=Math.min(360/im.width,370/im.height);g.drawImage(im,470-im.width*k2/2,455-im.height*k2/2,im.width*k2,im.height*k2);g.restore();g.lineWidth=14;g.strokeStyle="#13a06a";g.beginPath();g.arc(470,450,205,0,7);g.stroke();g.lineWidth=8;g.strokeStyle="#ffd86b";g.beginPath();g.arc(470,450,217,0,7);g.stroke();fin();};
  im.onerror=fin;im.src=I("b_"+(S.b?S.b.id:"peppa"));
  function fin(){var F='ui-rounded,"Segoe UI Rounded","Arial Rounded MT Bold","Trebuchet MS",sans-serif';g.textAlign="left";g.fillStyle="#7b2fa8";g.font="900 76px "+F;g.fillText("Happy New Year,",740,330);
   g.fillStyle="#0b8a5a";var fs=104;g.font="900 "+fs+"px "+F;while(g.measureText(name+"!").width>660&&fs>50){fs-=6;g.font="900 "+fs+"px "+F;}g.fillText(name+"!",740,460);
   function fitF(t,w,sz,wt){g.font=wt+" "+sz+"px "+F;while(g.measureText(t).width>w&&sz>16){sz-=2;g.font=wt+" "+sz+"px "+F;}}g.fillStyle="#c8611a";fitF("⭐ Official MovaLand Winter Hero! ⭐",660,48,"900");g.fillText("⭐ Official MovaLand Winter Hero! ⭐",740,560);
   g.fillStyle="#7b5a2a";fitF("with "+bname()+" · "+document.getElementById("cdate").textContent+" · MovaLand English",660,32,"800");g.fillText("with "+bname()+" · "+document.getElementById("cdate").textContent+" · MovaLand English",740,640);
   g.font="70px "+F;g.fillText("🎄",150,190);g.fillText("⭐",1380,190);g.fillText("🎁",150,790);g.fillText("❄️",1380,790);
   try{var a=document.createElement("a");a.download="MovaLand-Winter-Hero-"+name.replace(/[^A-Za-z0-9\u0400-\u04FF]+/g,"-")+".png";a.href=C.toDataURL("image/png");document.body.appendChild(a);a.click();a.remove();SFX.chime(1.2);}catch(e){window.open(C.toDataURL("image/png"));}}}
 ENTER.thanks=function(){n=5;lit=false;setC();cd.innerHTML="";cbtn.style.display="inline-flex";bar.style.display="flex";lw.classList.remove("on");sg.classList.remove("on");cert.classList.remove("show");bgA.style.filter=bgB.style.filter="brightness(.6) saturate(.85)";};
})();


/* ========== 21. GOODBYE ========== */
(function(){var s=SCR.bye;title(s,"Goodbye! See you soon! 👋");var tsb=el("div","tsbx",null,s);tsb.style.left="1010px";sndBtn(tsb,"goodbye");
 var bd=budImg(s,"left:40px;top:300px;height:320px;z-index:5");bd.classList.add("wave");
 ENTER.bye=ytScreen(s,"UQfvAlmr5g0","See You Later, Alligator");
 skipBar(s,[["📚 Programme for parents ➜","programs","em"]]);
})();
window.__app={go:go,pick:pick,SCR:SCR,ENTER:ENTER,SFX:SFX,confetti:confetti,sparkle:sparkle};
go("gifts");
})();
