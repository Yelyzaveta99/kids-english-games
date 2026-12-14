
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
var BUD=[{id:"rapunzel",n:"Rapunzel"},{id:"stitch",n:"Stitch"},{id:"olaf",n:"Olaf"},{id:"sulley",n:"Sulley"},{id:"woody",n:"Woody"}];
var S={b:null,words:false,score:{}};
var MODS=[
 {id:"gifts",t:"Magical Gifts",ic:"🎁",g:"Start",bg:"bg_village",dim:.55,tip:"Дитина називає предмет англійською → клік по подарунку: він відкривається і звучить слово (🔊 — повторити). «Ці слова схожі на українські — ти вже знаєш англійську!»"},
 {id:"buddy",t:"Choose Your Buddy",ic:"✨",g:"Start",bg:"bg_village",dim:.25,tip:"Дитина обирає героя, з яким запалюватиме ялинку. Герой супроводжує весь урок і з'являється на сертифікаті."},
 {id:"numbers",t:"Numbers",ic:"🛷",g:"Beginner · Teach & Play",bg:"bg_village",dim:.6,tip:"Дитина веде санчата з героєм і рахує вголос. Легко — перемкніть на 11–20. Фініш — феєрверк."},
 {id:"animals",t:"Animals",ic:"🐾",g:"Beginner · Teach & Play",bg:"bg_meadow",dim:0,tip:"«What's this?» — клік по тварині, герой підходить до неї. Не знає — навчіть (Show words), потім What's missing?"},
 {id:"dobble",t:"Animals Dobble",ic:"🃏",g:"Beginner · Teach & Play",bg:"bg_meadow",dim:.45,extra:"animals",tip:"Знайди однакову тварину на двох картках і назви її. 8 раундів."},
 {id:"attt",t:"Animals Tic-Tac-Toe",ic:"⭕",g:"Beginner · Teach & Play",bg:"bg_meadow",dim:.5,extra:"animals",tip:"Щоб поставити ⭐/❄️, дитина каже «I like… / I don't like…» про тварину в клітинці."},
 {id:"like",t:"I like / I don't like",ic:"😍",g:"Beginner · Teach & Play",bg:"bg_meadow",dim:.45,tip:"Дитина каже «I like cats!» / «I don't like spiders!» і тисне 😍 або 😠. Тексту немає — фразу згадує сама."},
 {id:"food",t:"Festive Food",ic:"🧺",g:"Beginner · Teach & Play",bg:"bg_room",dim:.35,tip:"Дитина перетягує їжу в кошик і каже «I have got…» або «Can I have…, please?». «I like…» — усно за бажанням."},
 {id:"bag",t:"I have got / I haven't got",ic:"🎒",g:"Beginner · Teach & Play",bg:"bg_room",dim:.5,extra:"food",tip:"✔ — «I have got…», ✖ — «I haven't got…». Клік по картці — сказано. New round 🎲 — нова комбінація."},
 {id:"fttt",t:"Food Tic-Tac-Toe",ic:"⭕",g:"Beginner · Teach & Play",bg:"bg_room",dim:.55,extra:"food",tip:"Щоб зайняти клітинку, дитина каже «I have got…» або «Can I have…, please?»."},
 {id:"reading",t:"Reading Ladder",ic:"📖",g:"Reading check",bg:"bg_village",dim:.75,tip:"Letters → Words (короткі слова) → Sounds (диграфи: sh, th, ch, ee, ai, oa, oo, a_e) → Reading. Ідіть, доки читає впевнено. Не читає — пропонуйте курс читання разом з основною програмою."},
 {id:"tobe",t:"To be: am / is / are",ic:"❄️",g:"Level up · Grammar",bg:"bg_village",dim:.7,tip:"Перетягніть am/is/are до займенників, потім 6 речень (дитина спершу каже вголос)."},
 {id:"prep",t:"Prepositions & There is / are",ic:"🎄",g:"Level up · Grammar",bg:"bg_room",dim:0,tip:"«Where is the teddy?» — дитина відповідає реченням, потім обирає. Також There is / There are / Is there…?"},
 {id:"presimple",t:"Present Simple",ic:"⭐",g:"Level up · Grammar",bg:"bg_village",dim:.7,tip:"5 речень: звички, -s у 3-й особі, do/does, every day / usually / always."},
 {id:"precont",t:"Present Continuous",ic:"👀",g:"Level up · Grammar",bg:"bg_village",dim:.7,tip:"5 речень: am/is/are + -ing, now / Look! / Listen!"},
 {id:"past",t:"Past Simple: irregular verbs",ic:"🚀",g:"Level up · Grammar",bg:"bg_village",dim:.7,tip:"Покажіть дієслово (go → ?). Дитина каже минулу форму усно: ✔ Knew it / ✖ Practise. Або Show options — дитина обирає."},
 {id:"finale",t:"Light the Tree!",ic:"🎆",g:"Finale",bg:"bg_tree",dim:0,tip:"Разом відлік 10→1, ялинка спалахує. Впишіть ім'я, оберіть дату 📅, завантажте сертифікат PNG."},
 {id:"programs",t:"Програма навчання",ic:"📚",g:"Programme",bg:"bg_tree",dim:.7,tip:"Оберіть курс, що підходить дитині (+ Reading за потреби), покажіть батькам теми, граматику і блок «Що отримує учень». «Сформувати програму» — файл PDF / PNG для батьків."}
];
var cur=null,bgA=document.getElementById("bgA"),bgB=document.getElementById("bgB"),bgFront=bgA,dim=document.getElementById("dim");
var SCR={},ENTER={};
MODS.forEach(function(m){SCR[m.id]=el("section","screen",null,document.getElementById("screens"));SCR[m.id].id="s_"+m.id;});
function setBg(n,d){var url='url("'+I(n)+'")';if(bgFront.dataset.n===n){}else{var back=bgFront===bgA?bgB:bgA;back.style.backgroundImage=url;back.dataset.n=n;back.style.opacity=1;bgFront.style.opacity=0;bgFront=back;}dim.style.opacity=d;}
function go(id){var m=MODS.filter(function(x){return x.id===id;})[0];if(!m)return;if(cur)SCR[cur].classList.remove("active");cur=id;SCR[id].classList.add("active");setBg(m.bg,m.dim);bgA.style.filter=bgB.style.filter="";if(ENTER[id])ENTER[id]();renderDock();closeDock();}
function MAIN(){return MODS.filter(function(m){return !m.extra;});}
function curM(){return MODS.filter(function(x){return x.id===cur;})[0];}
function idx(){var m=curM(),id=m&&m.extra?m.extra:cur,M=MAIN();for(var i=0;i<M.length;i++)if(M[i].id===id)return i;return 0;}
function next(){var M=MAIN();go(M[Math.min(M.length-1,idx()+1)].id);}
function prev(){var m=curM(),M=MAIN();if(m&&m.extra){go(m.extra);return;}go(M[Math.max(0,idx()-1)].id);}
function backBtn(sc,parent){var b=el("button","btn sm pl",null,sc);b.innerHTML="◀ Back to lesson";b.style.cssText+=";position:absolute;left:20px;bottom:40px;z-index:25";b.onclick=function(){SFX.pop();go(parent);};}
function cheer(){var a=document.querySelector("#comp .av");if(!S.b)return;retrig(a,"cheer");var c=center(a);sparkle(c.x,c.y,14);}
function title(sc,t,s){el("div","title",t,sc);if(s)el("div","sub",s,sc);}
function banner(sc,txt,ms){var b=el("div","banner glass",txt,sc);setTimeout(function(){b.classList.add("show");},20);setTimeout(function(){b.classList.remove("show");setTimeout(function(){b.remove();},600);},ms||2400);}
function resetBtn(sc,fn){var r=el("button","tb reset","↺",sc);r.title="Reset";r.onclick=function(){SFX.pop();fn();};}

/* ---------- TOP BAR / DOCK ---------- */
var tb=document.getElementById("topbar");
function tbtn(h,t,fn,cls){var b=el("button","tb "+(cls||""),h,tb);b.title=t;b.onclick=function(e){ac();fn(e);};return b;}
tbtn("◀","Previous",prev);tbtn("▶","Next",next);
var mb=tbtn("🔊","Sound on/off",function(){muted=!muted;mb.innerHTML=muted?"🔇":"🔊";});
var fb=tbtn("🎆 Finale","Finale",function(){go("finale");},"wide");fb.id="finBtn";
tbtn("☰","Teacher menu",function(){dock.classList.toggle("open");});
var dock=document.getElementById("dock");
function closeDock(){dock.classList.remove("open");}
function renderDock(){var h='<div class="head"><span>🎓 Teacher menu</span><button class="tb" id="dclose">✕</button></div>';var g="";
 MODS.forEach(function(m){if(m.g!==g){g=m.g;h+="<h3>"+g+"</h3>";}h+='<button class="di'+(m.extra?" ex":"")+(m.id===cur?" cur":"")+'" data-go="'+m.id+'"><span>'+m.ic+"</span>"+(m.extra?"Extra: ":"")+m.t+"</button>"+'<div class="tip'+(m.extra?" ex":"")+'">'+m.tip+"</div>";});
 h+='<h3>Options</h3><button class="di" id="dwords">👁 Words on screen: '+(S.words?"ON":"OFF")+'</button>';
 h+='<div id="notes">'+notes()+'</div>';
 dock.innerHTML=h;
 dock.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){ac();go(b.dataset.go);};});
 document.getElementById("dclose").onclick=closeDock;
 document.getElementById("dwords").onclick=function(){setWords(!S.words);renderDock();dock.classList.add("open");};}
function scv(k){return S.score[k]||"–";}
function notes(){return "<b>Level notes</b><br>Letters "+scv("letters")+" · Words "+scv("words")+"<br>Sounds "+scv("sounds")+" · Reading "+scv("rd")+"<br>To be "+scv("tobe")+" · Prepositions "+scv("prep")+"<br>Pres. Simple "+scv("presimple")+" · Pres. Cont. "+scv("precont")+"<br>Past (irregular) "+scv("past");}
function upNotes(){var n=document.getElementById("notes");if(n)n.innerHTML=notes();}
var wordsHooks=[];
function setWords(v){S.words=v;wordsHooks.forEach(function(f){f();});}
document.addEventListener("keydown",function(e){if(e.target.tagName==="INPUT")return;if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")prev();});

/* ---------- DRAG ---------- */
function drag(e,opt){e.addEventListener("pointerdown",function(ev){if(opt.can&&!opt.can())return;ev.preventDefault();ac();var p=stagePt(ev),ox=parseFloat(e.style.left)||0,oy=parseFloat(e.style.top)||0,dx=p.x-ox,dy=p.y-oy;e.classList.add("drag");try{e.setPointerCapture(ev.pointerId);}catch(x){}
  function mv(ev2){var q=stagePt(ev2);pos(e,q.x-dx,q.y-dy);if(opt.move)opt.move(q);}
  function up(ev2){e.removeEventListener("pointermove",mv);e.removeEventListener("pointerup",up);e.removeEventListener("pointercancel",up);e.classList.remove("drag");var q=stagePt(ev2);var ok=opt.drop?opt.drop(q):true;if(!ok&&opt.back!==false){e.style.transition="left .35s,top .35s";pos(e,ox,oy);setTimeout(function(){e.style.transition="";},380);}}
  e.addEventListener("pointermove",mv);e.addEventListener("pointerup",up);e.addEventListener("pointercancel",up);});}

/* ========== 1. GIFTS ========== */
function playWord(w){if(muted)return;var src=(window.AUD||{})[w];if(!src){speak(w);return;}try{var a=new Audio(src);a.volume=1;var pr=a.play();if(pr&&pr.catch)pr.catch(function(){speak(w);});}catch(e){speak(w);}}
(function(){var s=SCR.gifts;title(s,"Magical Gifts ✨","Can you name these in English?");
 var gp=el("div","glass",null,s);gp.id="gprog";var stars=[];for(var i=0;i<6;i++)stars.push(el("span","st","⭐",gp));var gt=el("span",null," 0 / 6",gp);
 var items=[["g_pizza","pizza"],["g_princess","princess"],["g_chocolate","chocolate"],["g_telephone","telephone"],["g_robot","robot"],["g_banana","banana"]];
 var colors=[["#8e3fc0","#ffd86b"],["#13a06a","#ffd86b"],["#f5b82e","#8e3fc0"],["#ff8a2b","#13a06a"],["#5fd8b4","#8e3fc0"],["#d63384","#ffd86b"]];
 var XY=[[330,290],[640,290],[950,290],[330,525],[640,525],[950,525]],opened=0,G=[];
 items.forEach(function(it,i){var g=pos(el("div","gift",null,s),XY[i][0],XY[i][1]);var w=el("div","wob",null,g);w.style.animationDelay=(i*0.3)+"s";
  var c=colors[i];el("div","rays",null,g);var body=el("div","body",null,w);body.style.background="linear-gradient(135deg,"+c[0]+","+c[0]+"cc)";el("div","rv",null,body).style.background=c[1];
  var lid=el("div","lid",null,w);lid.style.background=c[0];lid.style.filter="brightness(1.12)";el("div","rv",null,lid).style.background=c[1];var bow=el("div","bow",null,lid);bow.style.setProperty("--rb",c[1]);el("div","shine",null,w);
  var im=el("img","item",null,g);im.src=I(it[0]);im.alt="";
  var ctl=el("div","ctl",null,g);var sp=el("button","mini","🔊",ctl);sp.title="Listen";
  sp.onclick=function(e){e.stopPropagation();ac();playWord(it[1]);};
  g.onclick=function(){ac();if(g.classList.contains("open")){retrig(im,"cheer");var q=center(g);sparkle(q.x,q.y,10);return;}g.classList.add("open");SFX.unwrap();var p=center(g);confetti(p.x,p.y,70);sparkle(p.x,p.y,20);opened++;stars[opened-1].classList.add("on");gt.innerHTML=" "+opened+" / 6";
   if(opened===6){setTimeout(function(){gt.innerHTML=" 6 / 6 — You already know 6 English words! 🎉";SFX.hooray();firework(320,200);setTimeout(function(){firework(960,180);},300);setTimeout(function(){firework(640,140);},600);},1500);}};
  G.push(g);});
 resetBtn(s,function(){G.forEach(function(g){g.classList.remove("open");});opened=0;stars.forEach(function(x){x.classList.remove("on");});gt.innerHTML=" 0 / 6";});
})();

/* ========== 2. BUDDY ========== */
var BC=[];
(function(){var s=SCR.buddy;title(s,"Choose Your Buddy","Who do you want to help light up the New Year Tree?");
 var bub=el("div","bubble",null,s);pos(bub,230,598);bub.style.width="560px";
 var go1=el("button","btn",null,s);go1.innerHTML="Let's go! ➜";pos(go1,450,655);go1.style.position="absolute";go1.style.display="none";go1.onclick=function(){SFX.chime(1.1);go("numbers");};
 var tr=el("img",null,null,s);tr.id="darktree";tr.src=I("tree_dark");tr.style.cssText="position:absolute;left:905px;top:92px;height:570px;filter:drop-shadow(0 6px 14px rgba(0,0,0,.55))";var trl=el("div","tcap","Who will light me up? 🌟",s);trl.style.cssText="position:absolute;left:855px;top:664px;width:420px;text-align:center;font-size:22px;font-weight:900;color:#ffe9a8;text-shadow:0 2px 6px rgba(0,0,0,.7)";
 BUD.forEach(function(b,i){var PX=[260,480,700,370,590],PY=[128,128,128,356,356];var c=pos(el("div","bcard float",null,s),PX[i],0);c.style.top=PY[i]+"px";c.style.width="180px";c.style.marginLeft="-90px";c.style.animationDelay=(i*0.4)+"s";var p=el("div","pic",null,c);p.style.width=p.style.height="152px";p.style.backgroundImage='url("'+I("b_"+b.id)+'")';el("div","nm",b.n,c);
  c.onclick=function(){ac();pick(b.id);BC.forEach(function(x){x.classList.toggle("dimmed",x!==c);x.classList.toggle("chosen",x===c);});SFX.chime(1);SFX.hooray();var q=center(c);confetti(q.x,q.y-60,90);sparkle(q.x,q.y-60,24);
   bub.innerHTML="Hooray! I'm "+b.n+"! Let's light up the New Year Tree together! 🎄";bub.classList.remove("show");void bub.offsetWidth;bub.classList.add("show");go1.style.display="inline-flex";};BC.push(c);});
 ENTER.buddy=function(){if(!S.b){bub.classList.remove("show");go1.style.display="none";}};
})();
function pick(id){S.b=BUD.filter(function(x){return x.id===id;})[0];var url='url("'+I("b_"+id)+'")';var comp=document.getElementById("comp");comp.style.display="flex";comp.querySelector(".av").style.backgroundImage=url;comp.querySelector(".nm").innerHTML=S.b.n;document.querySelectorAll(".budimg").forEach(function(e){e.style.backgroundImage=url;});document.querySelectorAll(".budcut").forEach(function(e){e.src=I("c_"+id);});document.querySelectorAll(".budname").forEach(function(e){e.innerHTML=S.b.n;});}
function bname(){return S.b?S.b.n:"Olaf";}

/* ========== 3. NUMBERS ========== */
(function(){var s=SCR.numbers;title(s,"Sleigh Ride 🛷");
 var ch=el("div","chips",null,s);pos(ch,540,92);var c1=el("div","chip on","1 – 10",ch),c2=el("div","chip","11 – 20",ch);
 var PTS=[[290,300],[480,255],[670,300],[860,255],[1050,300],[1050,520],[860,565],[670,520],[480,565],[290,520]];
 var svg='<svg width="1280" height="720" style="position:absolute;left:0;top:0;pointer-events:none"><defs><filter id="gl"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
 var d="M120 270 C 200 250, 220 300, 290 300";for(var i=1;i<PTS.length;i++){var a=PTS[i-1],b=PTS[i];if(i===5){d+=" C 1200 320, 1200 500, 1050 520";}else{var mx=(a[0]+b[0])/2;d+=" C "+mx+" "+a[1]+", "+mx+" "+b[1]+", "+b[0]+" "+b[1];}}d+=" C 220 520, 180 560, 130 560";
 svg+='<path d="'+d+'" fill="none" stroke="#2a6b3f" stroke-width="16" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#ffd86b" stroke-width="6" stroke-dasharray="2 22" stroke-linecap="round" filter="url(#gl)"/></svg>';
 s.insertAdjacentHTML("beforeend",svg);
 var OC=["#b05ce0","#13a06a","#f5b82e","#ff8a2b","#2ecc8f","#d63384","#8e3fc0","#e0a020","#5fd8b4","#ff9f43"];var O=[];
 PTS.forEach(function(p,i){var o=pos(el("div","orn",String(i+1),s),p[0],p[1]);o.style.background="radial-gradient(circle at 35% 30%,#fff6,"+OC[i]+" 55%)";o.onclick=function(){light(i);};O.push(o);});
 var fin=pos(el("div",null,"🎆<span>Finish!</span>",s),130,560);fin.id="finish";fin.style.fontSize="22px";
 var sl=el("div",null,null,s);sl.id="sleigh";var cutI=el("img","cut budcut",null,sl);cutI.src=I("c_olaf");var si=el("img","s",null,sl);si.src=I("p_sleigh");
 function home(){pos(sl,25,95);}home();
 function light(i){var o=O[i];if(o.classList.contains("lit"))return;o.classList.add("lit");SFX.chime(1+i*0.06);var c=center(o);sparkle(c.x,c.y,16);if(i===9)cheer();}
 function finish(){SFX.hooray();for(var k=0;k<5;k++)setTimeout(rocket,k*260);cheer();banner(s,"You did it! 🎉 Super counting!",2600);}
 fin.onclick=finish;
 drag(sl,{move:function(q){O.forEach(function(o,i){var c=center(o);if(Math.hypot(c.x-q.x,c.y-(q.y+60))<80)light(i);});},drop:function(q){if(Math.hypot(q.x-130,q.y-560)<110){finish();}return true;},back:false});
 function setRange(r){c1.classList.toggle("on",r===1);c2.classList.toggle("on",r===2);O.forEach(function(o,i){o.innerHTML=String(r===1?i+1:i+11);o.classList.remove("lit");});home();SFX.pop();}
 c1.onclick=function(){setRange(1);};c2.onclick=function(){setRange(2);};
 resetBtn(s,function(){O.forEach(function(o){o.classList.remove("lit");});home();});
})();

/* ========== 4. ANIMALS ========== */
(function(){var s=SCR.animals;title(s,"Snowy Meadow: Who lives here? 🐾");
 var wrap=el("div",null,null,s);wrap.style.cssText="position:absolute;inset:0";
 var A=[["a_fishhole","fish",110,350,135],["frog","frog",330,420,145],["dog","dog",520,470,190],["cat","cat",760,470,175],["mouse","mouse",960,500,150],["lizard","lizard",700,290,140],["spider","spider",960,280,135]];var E=[];
 var bud=el("img","budcut",null,s);bud.src=I("c_olaf");bud.style.cssText="position:absolute;left:1110px;top:330px;height:210px;z-index:6;transition:left .9s cubic-bezier(.4,1.3,.5,1),top .9s cubic-bezier(.4,1.3,.5,1);filter:drop-shadow(0 8px 10px rgba(0,0,0,.45))";
 function walk(e){var x=parseFloat(e.style.left),y=parseFloat(e.style.top),h=parseFloat(e.style.height),w=e.offsetWidth||h;var nx=x+w+5;if(nx>1120)nx=x-150;pos(bud,nx,y+h-200);setTimeout(function(){retrig(bud,"cheer");},850);}
 A.forEach(function(a){var e=pos(el("div","ani",null,wrap),a[2],a[3]);e.style.height=a[4]+"px";var im=el("img",null,null,e);im.src=I(a[0]);el("div","word",a[1],e);
  e.onclick=function(){ac();if(e.classList.contains("focus")){e.classList.toggle("peek");SFX.pop();return;}E.forEach(function(x){x.classList.remove("focus");x.classList.remove("peek");});e.classList.add("focus");SFX.chime(1.1);var c=center(e);sparkle(c.x,c.y,18);walk(e);};E.push(e);});
 var bar=el("div","ctrlbar",null,s);var wbtn=el("button","btn sm pl","👁 Show words",bar);var mbtn=el("button","btn sm em","✨ What's missing?",bar);var abtn=el("button","btn sm or","🔍 Show answer",bar);abtn.style.display="none";
 var fl=el("div",null,null,s);fl.id="flurry";var gone=null;
 function upW(){wrap.classList.toggle("showw",S.words);wbtn.innerHTML=S.words?"🙈 Hide words":"👁 Show words";wbtn.classList.toggle("on",S.words);}wordsHooks.push(upW);
 wbtn.onclick=function(){SFX.pop();setWords(!S.words);};
 mbtn.onclick=function(){if(gone){gone.classList.remove("gone");}E.forEach(function(x){x.classList.remove("focus","peek");});SFX.whoosh();fl.classList.add("on");
  for(var k=0;k<70;k++)P.push({k:"s",x:rnd(0,1280),y:rnd(-40,500),vx:rnd(-.6,.6),vy:rnd(1,2.6),g:0,r:rnd(3,6),c:"#f3eaff",l:rnd(70,110)});
  setTimeout(function(){var pool=E.filter(function(x){return x!==gone;});gone=pool[Math.floor(Math.random()*pool.length)];gone.classList.add("gone");},650);
  setTimeout(function(){fl.classList.remove("on");abtn.style.display="inline-flex";},1300);};
 abtn.onclick=function(){if(!gone)return;var gg=gone;gg.classList.remove("gone");gg.classList.add("focus","peek");SFX.chime(1.3);walk(gg);setTimeout(function(){var c2=center(gg);confetti(c2.x,c2.y,50);sparkle(c2.x,c2.y,24);},350);cheer();gone=null;abtn.style.display="none";};
 resetBtn(s,function(){E.forEach(function(x){x.classList.remove("focus","peek","gone");});gone=null;abtn.style.display="none";pos(bud,1110,330);});
 ENTER.animals=upW;
})();

/* ========== 5. I LIKE ========== */
(function(){var s=SCR.like;title(s,"I like… 😍  /  I don't like… 😠");
 var L=[["cat","cats"],["frog","frogs"],["fish","fish"],["mouse","mice"],["dog","dogs"],["spider","spiders"],["lizard","lizards"]],k=0;
 var card=el("div","glass",null,s);card.id="lcard";var dots=el("div","dots",null,s);var dd=L.map(function(){return el("i",null,null,dots);});
 var sent=el("div",null,null,s);sent.id="lsent";
 var lb=el("button","btn em bigbtn emo","😍",s);lb.style.left="360px";lb.title="I like…";var db=el("button","btn pl bigbtn emo","😠",s);db.style.right="360px";db.title="I don't like…";
 var pa=pos(el("button","arrow","◀",s),250,0);pa.style.top="255px";var na=pos(el("button","arrow","▶",s),966,0);na.style.top="255px";
 function show(){card.innerHTML="";for(var j=0;j<3;j++){var im=el("img",null,null,card);im.src=I(L[k][0]);}dd.forEach(function(d,i){d.classList.toggle("on",i===k);});sent.innerHTML="";retrig(card,"cheer");}
 pa.onclick=function(){k=(k+L.length-1)%L.length;SFX.pop();show();};na.onclick=function(){k=(k+1)%L.length;SFX.pop();show();};
 lb.onclick=function(){ac();SFX.heart();var c=center(card);hearts(c.x,c.y,18);var b=center(lb);hearts(b.x,b.y-30,10);retrig(card,"cheer");cheer();};
 db.onclick=function(){ac();SFX.boing();retrig(card,"frost");var c=center(card);for(var j=0;j<14;j++)P.push({k:"s",x:c.x+rnd(-260,260),y:c.y-170,vx:rnd(-1,1),vy:rnd(1,4),g:0.1,r:rnd(5,9),c:"#e8fff6",l:60});};
 show();
})();

/* ========== 6. FOOD ========== */
var FOODS=[["f_pizza","pizza","pizza","some pizza","pizza"],["f_chicken","chicken","chicken","some chicken","chicken"],["f_sausages","sausages","sausages","some sausages","sausages"],["f_toast","toast","toast","some toast","toast"],["f_peas","peas","peas","some peas","peas"],["f_carrots","carrots","carrots","some carrots","carrots"],["f_apple","apple","apples","an apple","an apple"],["f_banana","banana","bananas","a banana","a banana"],["f_cupcake","cupcake","cupcakes","a cupcake","a cupcake"],["f_milk","milk","milk","some milk","milk"],["f_juice","juice","juice","some juice","juice"],["f_water","water","water","some water","water"]];
(function(){var s=SCR.food;title(s,"Festive Food Basket 🧺");
 var ch=el("div","chips",null,s);pos(ch,470,88);var m1=el("div","chip on","I have got…",ch),m2=el("div","chip","Can I have…?",ch),mode=1;
 m1.onclick=function(){mode=1;m1.classList.add("on");m2.classList.remove("on");SFX.pop();};m2.onclick=function(){mode=2;m2.classList.add("on");m1.classList.remove("on");SFX.pop();};
 el("div","shelf glass",null,s).style.left="30px";el("div","shelf glass",null,s).style.right="30px";
 var bk=el("img",null,null,s);bk.id="basket";bk.src=I("p_basket");
 var bub=el("div","bubble",null,s);bub.id="fbub";bub.style.position="absolute";
 var FD=FOODS;
 var HOME=[],ITEMS=[],inb=0;
 FD.forEach(function(f,i){var col=i%2,row=Math.floor(i/2)%3,left=i<6;var x=(left?110:1030)+col*140,y=225+row*145;HOME.push([x,y]);
  var e=pos(el("div","food",null,s),x,y);var im=el("img",null,null,e);im.src=I(f[0]);ITEMS.push(e);
  drag(e,{can:function(){return !e.classList.contains("inb");},drop:function(q){if(q.x>470&&q.x<810&&q.y>300&&q.y<640){e.classList.add("inb");inb++;pos(e,560+((inb*53)%170),430+((inb*37)%60));e.style.transform="rotate("+rnd(-18,18)+"deg)";SFX.chime(1+((inb%5)*0.08));sparkle(640,450,20);
    var icon='<img class="ic" src="'+I(f[0])+'">';var word,pre,post;if(mode===1){pre="I have got ";post=".";word=S.words?f[4]:((/^an? /.test(f[4])?f[4].split(" ")[0]+" ":"")+icon);}else{pre="Can I have ";post=", please?";word=S.words?f[3]:(f[3].split(" ")[0]+" "+icon);}
    bub.innerHTML=pre+word+post;bub.classList.remove("show");void bub.offsetWidth;bub.classList.add("show");cheer();return true;}return false;}});});
 resetBtn(s,function(){ITEMS.forEach(function(e,i){e.classList.remove("inb");e.style.transform="";pos(e,HOME[i][0],HOME[i][1]);});inb=0;bub.classList.remove("show");});
})();

/* ========== 7. READING LADDER ========== */
(function(){var s=SCR.reading;title(s,"Reading Ladder 📖");
 var tabs=el("div","tabs",null,s);var names=[["🔤 Letters","letters"],["⛄ Words","words"],["⭐ Sounds","sounds"],["📖 Reading","rd"]];var panes=[],chips=[];
 names.forEach(function(n,i){var c=el("div","chip"+(i?"":" on"),n[0],tabs);chips.push(c);var p=el("div","rpane"+(i?"":" on"),null,s);panes.push(p);c.onclick=function(){chips.forEach(function(x,j){x.classList.toggle("on",j===i);panes[j].classList.toggle("on",j===i);});SFX.pop();};});
 function score(k,n,tot){S.score[k]=n+"/"+tot;upNotes();}
 var LT=["A","b","D","g","M","r","S","t","K","p","W","e"],OC=["#b05ce0","#13a06a","#f5b82e","#ff8a2b","#2ecc8f","#d63384"];
 panes[0].insertAdjacentHTML("beforeend",'<svg width="1280" height="720" style="position:absolute;left:0;top:0;pointer-events:none"><path d="M60 175 Q 640 260 1220 175" stroke="#ffd86b" stroke-width="5" fill="none" stroke-dasharray="3 14"/><path d="M60 405 Q 640 490 1220 405" stroke="#ffd86b" stroke-width="5" fill="none" stroke-dasharray="3 14"/></svg>');
 var ln=0;LT.forEach(function(l,i){var row=Math.floor(i/6),c=i%6;var x=190+c*180;var sag=Math.sin((x-60)/1160*Math.PI)*42;var y=(row?415:185)+sag+20;var o=pos(el("div","lorn",l,panes[0]),x,y);o.style.background="radial-gradient(circle at 35% 30%,#fff6,"+OC[(i+row)%6]+" 55%)";el("div","ck","✓",o);
  o.onclick=function(){ac();o.classList.toggle("lit");if(o.classList.contains("lit")){ln++;SFX.chime(1+i*0.03);var q=center(o);sparkle(q.x,q.y,14);}else{ln--;SFX.pop();}score("letters",ln,12);};});
 var CVC=[["cat","i_cat"],["dog","i_dog"],["sun","i_sun"],["pen","i_pen"],["pig","i_pig"],["hat","i_hat"],["box","i_box"],["cup","i_cup"]],cn=0;
 CVC.forEach(function(w,i){var x=220+(i%4)*280,y=i<4?290:540;var b=pos(el("div","snowb",null,panes[1]),x,y);var im=el("img","rimg",null,b);im.src=I(w[1]);el("span",null,w[0],b);el("div","ck","✓",b);
  b.onclick=function(){ac();b.classList.toggle("done");if(b.classList.contains("done")){cn++;SFX.chime(1.1);var q=center(b);sparkle(q.x,q.y,16);}else{cn--;SFX.pop();}score("words",cn,8);};});
 var WD=[["cake","i_cake"],["train","i_train"],["green","i_green"],["sheep","i_sheep"],["three","i_three"],["cheese","i_cheese"],["moon","i_moon"],["boat","i_boat"]],wn=0;
 WD.forEach(function(w,i){var x=220+(i%4)*280,y=i<4?280:530;var b=pos(el("div","star",null,panes[2]),x,y);el("div","sh",null,b);var im=el("img","rimg",null,b);im.src=I(w[1]);im.style.position="relative";el("div","tx",w[0],b);el("div","ck","✓",b);
  b.onclick=function(){ac();b.classList.toggle("done");if(b.classList.contains("done")){wn++;SFX.chime(1.2);var q=center(b);sparkle(q.x,q.y,18);}else{wn--;SFX.pop();}score("sounds",wn,8);};});
 var ST=["The green elf has a big red gift.","Look! The happy dog is under the tree.","Yesterday Sam went to the park and made a huge snowman."],rn=0;
 ST.forEach(function(t,i){var c=pos(el("div","sent glass",null,panes[3]),110,190+i*150);el("span",null,t,c);var rb=el("button","btn sm em rb","✔ Read it!",c);el("div","ck","✓",c);
  rb.onclick=function(){ac();c.classList.toggle("done");if(c.classList.contains("done")){rn++;rb.innerHTML="⭐ Great!";SFX.chime(1);var q=center(c);confetti(q.x,q.y,40);}else{rn--;rb.innerHTML="✔ Read it!";SFX.pop();}score("rd",rn,3);};});
 resetBtn(s,function(){s.querySelectorAll(".lit,.done").forEach(function(e){e.classList.remove("lit","done");});s.querySelectorAll(".sent .rb").forEach(function(b){b.innerHTML="✔ Read it!";});ln=cn=wn=rn=0;["letters","sounds","words","rd"].forEach(function(k){delete S.score[k];});upNotes();});
})();

/* ---------- generic quiz ---------- */
function quiz(s,key,Q,opt){opt=opt||{};var card=el("div","qcard glass",null,s);if(opt.left)card.style.left=opt.left+"px";if(opt.width)card.style.width=opt.width+"px";if(opt.top)card.style.top=opt.top+"px";
 var hint=el("div","hint",null,card),qt=el("div","qtext",null,card),chs=el("div","choices",null,card),nav=el("div","qnav",null,card);
 var pv=el("button","btn sm pl","◀",nav),pr=el("div","prog",null,nav),nx=el("button","btn sm pl","▶",nav);var stars=Q.map(function(){return el("i",null,"⭐",pr);});
 var k=0,done={};
 function txt(q){return typeof q.q==="function"?q.q():q.q;}
 function render(fill){var q=Q[k];hint.innerHTML=q.h||"";var t=txt(q);var g='<span class="gap">'+(fill||"&nbsp;")+"</span>";qt.innerHTML=t.indexOf("___")>=0?t.replace("___",g):t+(fill?'<br><span class="gap">'+fill+"</span>":"");chs.innerHTML="";
  var ops=q.o.slice();if(!q.keep)shuffle(ops);ops.forEach(function(o){var b=el("button","btn "+(q.cls||"or"),o,chs);b.onclick=function(){ac();if(o===q.a){render(q.a);done[k]=1;stars[k].classList.add("on");SFX.chime(1.15);var c=center(qt);confetti(c.x,c.y,45);sparkle(c.x,c.y,16);cheer();if(opt.ok)opt.ok(k);var n=Object.keys(done).length;S.score[key]=n+"/"+Q.length;upNotes();if(n===Q.length&&!done.all){done.all=1;setTimeout(function(){SFX.hooray();for(var r=0;r<4;r++)setTimeout(rocket,r*250);banner(s,"Amazing! ⭐ "+Q.length+" / "+Q.length,2200);},500);}}else{retrig(b,"shake");SFX.boing();}};});
  if(opt.show)opt.show(k);}
 pv.onclick=function(){k=(k+Q.length-1)%Q.length;SFX.pop();render();};nx.onclick=function(){k=(k+1)%Q.length;SFX.pop();render();};
 render();return {reset:function(){done={};k=0;stars.forEach(function(x){x.classList.remove("on");});delete S.score[key];upNotes();render();},render:render};}

/* ========== 8. TO BE ========== */
(function(){var s=SCR.tobe;title(s,"Snow Blocks: am / is / are ❄️");
 var tabs=el("div","tabs",null,s);var t1=el("div","chip on","🧱 Build",tabs),t2=el("div","chip","⭐ Challenges",tabs);
 var p1=el("div","rpane on",null,s),p2=el("div","rpane",null,s);
 t1.onclick=function(){t1.classList.add("on");t2.classList.remove("on");p1.classList.add("on");p2.classList.remove("on");SFX.pop();};
 t2.onclick=function(){t2.classList.add("on");t1.classList.remove("on");p2.classList.add("on");p1.classList.remove("on");SFX.pop();};
 var PR=[["I","am"],["He / She / It","is"],["You / We / They","are"]],SL=[],ok=0;
 PR.forEach(function(p,i){var y=200+i*130;var b=pos(el("div","blk pron",p[0],p1),170,y);var sl=pos(el("div","blk slot",null,p1),560,y);sl.dataset.a=p[1];SL.push(sl);});
 var VB=["are","am","is"],VE=[];var bud=pos(el("div","budimg",null,p1),1010,560);bud.style.cssText+=";position:absolute;width:130px;height:130px;border-radius:50%;background-size:cover;border:5px solid #ffd86b";
 function placeV(){VE.forEach(function(v,i){pos(v,900,200+i*130);v.dataset.done="";});}
 VB.forEach(function(w){var v=el("div","blk verb",w,p1);VE.push(v);drag(v,{can:function(){return !v.dataset.done;},drop:function(q){for(var i=0;i<SL.length;i++){var r=SL[i];var x=parseFloat(r.style.left),y=parseFloat(r.style.top);if(q.x>x-30&&q.x<x+200&&q.y>y-30&&q.y<y+114){if(r.dataset.a===w&&!r.classList.contains("ok")){r.classList.add("ok");v.dataset.done=1;pos(v,x+5,y);SFX.chime(1.1);sparkle(x+85,y+42,18);ok++;cheer();if(ok===3){setTimeout(function(){SFX.hooray();confetti(640,360,120);banner(s,"Super! ⭐ I am · He is · They are",2400);},400);}return true;}SFX.boing();retrig(v,"shake");return false;}}return false;}});});
 placeV();
 var Q=[{q:"I ___ eight years old.",a:"am"},{q:"She ___ my sister.",a:"is"},{q:"We ___ friends.",a:"are"},{q:"The tree ___ big and green.",a:"is"},{q:"You ___ a star!",a:"are"},{q:"The elves ___ happy.",a:"are"}];
 Q.forEach(function(q){q.o=["am","is","are"];q.keep=true;});
 var qz=quiz(p2,"tobe",Q,{top:200});
 resetBtn(s,function(){SL.forEach(function(r){r.classList.remove("ok");});ok=0;placeV();qz.reset();});
})();

/* ========== 9. PREPOSITIONS ========== */
(function(){var s=SCR.prep;
 var R={};function obj(n,src,x,y,h){var e=pos(el("img","room",null,s),x,y);e.src=I(src);e.style.height=h+"px";R[n]=e;return e;}
 obj("ball","p_ball",128,578,62);obj("basket","p_basket",80,575,140);obj("teddy","p_teddy",560,395,120);obj("cat","cat",585,585,110);obj("gift1","p_giftbox",930,470,95);obj("gift2","i_gift",1090,480,85);obj("stock","p_stocking",470,300,90);
 R.ball.style.zIndex=3;R.basket.style.zIndex=2;
 var Q=[{q:"The teddy is ___ the table.",a:"on",o:["in","on","under"],t:"teddy"},{q:"The cat is ___ the table.",a:"under",o:["in","on","under"],t:"cat"},{q:"The ball is ___ the basket.",a:"in",o:["in","on","under"],t:"ball"},{q:"___ two presents under the tree.",a:"There are",o:["There is","There are"],t:"gift1",cls:"em"},{q:"Is there a dog in the room?",a:"No, there isn't.",o:["Yes, there is.","No, there isn't."],cls:"em"},{q:"___ a teddy on the table.",a:"There is",o:["There is","There are"],t:"teddy",cls:"em"}];
 Q.forEach(function(q){q.keep=true;});
 var qz=quiz(s,"prep",Q,{top:16,left:250,width:780,ok:function(k){var t=Q[k].t;if(t){R[t].classList.add("hl");if(t==="gift1")R.gift2.classList.add("hl");var c=center(R[t]);sparkle(c.x,c.y,22);}},show:function(){Object.keys(R).forEach(function(n){R[n].classList.remove("hl");});}});
 s.querySelector(".qcard").style.minHeight="0";s.querySelector(".qcard").style.padding="14px 30px";s.querySelector(".qtext").style.minHeight="80px";s.querySelector(".qtext").style.fontSize="40px";
 resetBtn(s,function(){qz.reset();});
})();

/* ========== 10. PRESENT SIMPLE / CONTINUOUS ========== */
(function(){var s=SCR.presimple;title(s,"Present Simple: every day 🔁");
 var Q=[{q:'She ___ to school <span class="sig">every day</span>.',a:"goes",o:["goes","go","going"]},{q:'I <span class="sig">usually</span> ___ breakfast at eight.',a:"have",o:["have","has","having"]},{q:"Tom ___ like spiders.",a:"doesn't",o:["doesn't","don't","isn't"]},{q:"___ you play football?",a:"Do",o:["Do","Does","Are"]},{q:'Cats <span class="sig">always</span> ___ milk.',a:"drink",o:["drink","drinks","drinking"]}];
 Q.forEach(function(q){q.cls="pl";});var qz=quiz(s,"presimple",Q,{top:170});
 var bud=el("img","budcut",null,s);bud.src=I("c_olaf");bud.style.cssText="position:absolute;left:40px;bottom:30px;height:200px";
 resetBtn(s,function(){qz.reset();});})();
(function(){var s=SCR.precont;title(s,"Present Continuous: right now 👀");
 var Q=[{q:'<span class="sig">Look!</span> The children ___ a snowman.',a:"are making",o:["are making","is making","make"]},{q:'I ___ a book <span class="sig">now</span>.',a:"am reading",o:["am reading","is reading","read"]},{q:function(){return '<span class="sig">Listen!</span> '+bname()+' ___ a song.';},a:"is singing",o:["is singing","are singing","sings"]},{q:'We ___ TV <span class="sig">right now</span>.',a:"are watching",o:["are watching","is watching","watch"]},{q:'___ it snowing <span class="sig">now</span>?',a:"Is",o:["Is","Are","Does"]}];
 Q.forEach(function(q){q.cls="em";});var qz=quiz(s,"precont",Q,{top:170});ENTER.precont=function(){qz.render();};
 var bud=el("img","budcut",null,s);bud.src=I("c_olaf");bud.style.cssText="position:absolute;left:40px;bottom:30px;height:200px";
 resetBtn(s,function(){qz.reset();});})();

/* ========== 11. PAST (irregular verbs) ========== */
(function(){var s=SCR.past;title(s,"Time Machine ⏰");
 var ck=el("div",null,null,s);ck.id="clock";for(var i=1;i<=12;i++){var a=i/12*Math.PI*2;var t=el("div","tk",String(i),ck);t.style.transform="translate(-50%,-50%) translate("+(Math.sin(a)*112)+"px,"+(-Math.cos(a)*112)+"px)";}
 var hh=el("div","hand",null,ck);hh.style.height="80px";var mh=el("div","hand",null,ck);mh.style.height="118px";mh.style.width="6px";mh.style.marginLeft="-3px";mh.style.background="#13a06a";var spin=0;
 var V=[["go","went","goed","goes"],["have","had","haved","has"],["see","saw","seed","sees"],["eat","ate","eated","eats"],["make","made","maked","makes"],["do","did","doed","does"],["come","came","comed","comes"],["give","gave","gived","gives"],["drink","drank","drinked","drinks"],["take","took","taked","takes"]];
 var card=el("div","qcard glass",null,s);card.style.left="410px";card.style.width="820px";card.style.top="150px";
 var vt=el("div","qtext",null,card);vt.style.fontSize="84px";
 var r1=el("div","choices",null,card);var sob=el("button","btn sm pl","👀 Show options",r1),rvb=el("button","btn sm or","💡 Reveal answer",r1);
 var ops=el("div","choices",null,card);
 var r3=el("div","choices",null,card);var kb=el("button","btn em","✔ Knew it",r3),pb=el("button","btn pl","✖ Practise",r3);
 var nav=el("div","qnav",null,card);var pv=el("button","btn sm pl","◀",nav),pr=el("div","prog",null,nav),nx=el("button","btn sm pl","▶",nav);var st=V.map(function(){return el("i",null,"⭐",pr);});
 var k=0,res={};
 function upS(){var n=0;for(var j in res)if(res[j]===1)n++;S.score.past=n+"/"+V.length;upNotes();}
 function render(fill){var v=V[k];vt.innerHTML=v[0]+' → <span class="gap">'+(fill||"?")+"</span>";ops.innerHTML="";ops.style.display="none";}
 function good(){var v=V[k];render(v[1]);res[k]=1;st[k].classList.add("on");st[k].innerHTML="⭐";upS();spin-=720;mh.style.transform="rotate("+spin+"deg)";hh.style.transform="rotate("+(spin/12)+"deg)";SFX.chime(1.15);var c=center(vt);confetti(c.x,c.y,50);sparkle(c.x,c.y,16);cheer();setTimeout(function(){if(k<V.length-1){k++;render();}else{SFX.hooray();for(var r=0;r<4;r++)setTimeout(rocket,r*250);}},1300);}
 sob.onclick=function(){ac();SFX.pop();var v=V[k];ops.innerHTML="";shuffle([v[1],v[2],v[3]]).forEach(function(o){var b=el("button","btn or",o,ops);b.onclick=function(){if(o===v[1])good();else{retrig(b,"shake");SFX.boing();}};});ops.style.display="flex";};
 rvb.onclick=function(){ac();SFX.pop();render(V[k][1]);};
 kb.onclick=function(){ac();good();};
 pb.onclick=function(){ac();res[k]=0;st[k].classList.remove("on");st[k].innerHTML="❄️";st[k].style.filter="none";upS();render(V[k][1]);SFX.pop();setTimeout(function(){if(k<V.length-1){k++;render();}},1300);};
 pv.onclick=function(){k=(k+V.length-1)%V.length;SFX.pop();render();};nx.onclick=function(){k=(k+1)%V.length;SFX.pop();render();};
 render();
 resetBtn(s,function(){res={};k=0;st.forEach(function(x){x.classList.remove("on");x.innerHTML="⭐";x.style.filter="";});delete S.score.past;upNotes();render();spin=0;mh.style.transform=hh.style.transform="";});
})();

/* ========== 12. FINALE ========== */
(function(){var s=SCR.finale;
 var lw=el("div",null,null,s);lw.id="lights";var LC=["#ffd86b","#2ecc8f","#ff9f43","#e84393","#7fe0c4","#c77be8","#fff3c4"];
 for(var i=0;i<95;i++){var t=Math.sqrt(Math.random());var y=100+t*510;var half=t*250;var x=640+rnd(-half,half);var d=el("div","lt",null,lw);pos(d,x,y);var c=LC[i%LC.length];d.style.background=c;d.style.boxShadow="0 0 12px 4px "+c;d.style.animationDelay=rnd(0,1.6)+"s";}
 var sg=el("div",null,null,s);sg.id="starglow";
 var fbud=el("img","budcut",null,s);fbud.id="fbuddy";fbud.src=I("c_olaf");
 var cd=el("div",null,"",s);cd.id="cdn";
 var bar=el("div","ctrlbar",null,s);var cbtn=el("button","btn",null,bar);cbtn.style.fontSize="30px";var lbtn=el("button","btn sm em","✨ Light now!",bar);var certb=el("button","btn sm pl","🏅 Certificate",bar);
 var n=10,lit=false;
 function setC(){cbtn.innerHTML=n>0?"🔔 Countdown: "+n:"✨ LIGHT IT UP!";}
 cbtn.onclick=function(){ac();if(lit)return;if(n>0){cd.innerHTML=n;retrig(cd,"popn");SFX.tick();tone(400+(10-n)*60,0,.25,"sine",.15);n--;setC();}else{lightUp();}};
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
  var im=new Image();im.onload=function(){g.save();g.beginPath();g.arc(470,450,200,0,7);g.closePath();g.clip();g.drawImage(im,270,250,400,400);g.restore();g.lineWidth=14;g.strokeStyle="#13a06a";g.beginPath();g.arc(470,450,205,0,7);g.stroke();g.lineWidth=8;g.strokeStyle="#ffd86b";g.beginPath();g.arc(470,450,217,0,7);g.stroke();fin();};
  im.onerror=fin;im.src=I("b_"+(S.b?S.b.id:"olaf"));
  function fin(){var F='ui-rounded,"Segoe UI Rounded","Arial Rounded MT Bold","Trebuchet MS",sans-serif';g.textAlign="left";g.fillStyle="#7b2fa8";g.font="900 76px "+F;g.fillText("Happy New Year,",740,330);
   g.fillStyle="#0b8a5a";var fs=104;g.font="900 "+fs+"px "+F;while(g.measureText(name+"!").width>660&&fs>50){fs-=6;g.font="900 "+fs+"px "+F;}g.fillText(name+"!",740,460);
   function fitF(t,w,sz,wt){g.font=wt+" "+sz+"px "+F;while(g.measureText(t).width>w&&sz>16){sz-=2;g.font=wt+" "+sz+"px "+F;}}g.fillStyle="#c8611a";fitF("⭐ Official MovaLand Winter Hero! ⭐",660,48,"900");g.fillText("⭐ Official MovaLand Winter Hero! ⭐",740,560);
   g.fillStyle="#7b5a2a";fitF("with "+bname()+" · "+document.getElementById("cdate").textContent+" · MovaLand English",660,32,"800");g.fillText("with "+bname()+" · "+document.getElementById("cdate").textContent+" · MovaLand English",740,640);
   g.font="70px "+F;g.fillText("🎄",150,190);g.fillText("⭐",1380,190);g.fillText("🎁",150,790);g.fillText("❄️",1380,790);
   try{var a=document.createElement("a");a.download="MovaLand-Winter-Hero-"+name.replace(/[^A-Za-z0-9\u0400-\u04FF]+/g,"-")+".png";a.href=C.toDataURL("image/png");document.body.appendChild(a);a.click();a.remove();SFX.chime(1.2);}catch(e){window.open(C.toDataURL("image/png"));}}}
 ENTER.finale=function(){n=10;lit=false;setC();cd.innerHTML="";cbtn.style.display="inline-flex";bar.style.display="flex";lw.classList.remove("on");sg.classList.remove("on");cert.classList.remove("show");bgA.style.filter=bgB.style.filter="brightness(.6) saturate(.85)";};
})();

/* ========== EXTRA GAMES ========== */
var ANI=["cat","dog","mouse","spider","lizard","frog","fish"];
(function(){var s=SCR.dobble;title(s,"Animals Dobble 🃏");backBtn(s,"animals");
 var info=el("div","sub","Round 1 / 8",s);var c1=el("div","dcard glass",null,s),c2=el("div","dcard glass",null,s);pos(c1,150,150);pos(c2,690,150);var round=0,busy=false;
 var SL=[[-95,-85],[85,-95],[-85,90],[95,80]];
 function fill(card,list,match){card.innerHTML="";list.forEach(function(a,i){var im=el("img","dimg",null,card);im.src=I(a);var sz=rnd(105,150);im.style.height=sz+"px";pos(im,220+SL[i][0]-sz/2+rnd(-10,10),220+SL[i][1]-sz/2+rnd(-10,10));im.style.transform="rotate("+rnd(-35,35)+"deg)";
  im.onclick=function(){ac();if(busy)return;if(a===match){busy=true;SFX.chime(1.2);s.querySelectorAll(".dimg").forEach(function(x){if(x.dataset.a===match)x.classList.add("hl");});[c1,c2].forEach(function(c){var q=center(c);confetti(q.x,q.y,40);});cheer();setTimeout(function(){busy=false;next1();},1300);}else{retrig(im,"shake");SFX.boing();}};im.dataset.a=a;});}
 function next1(){round++;if(round>8){SFX.hooray();for(var r=0;r<5;r++)setTimeout(rocket,r*250);banner(s,"Super eyes! ⭐ 8 / 8",2400);round=0;}var a=shuffle(ANI.slice());var m=a[0];info.innerHTML="Round "+Math.max(1,round)+" / 8";fill(c1,shuffle([m,a[1],a[2],a[3]]),m);fill(c2,shuffle([m,a[4],a[5],a[6]]),m);}
 ENTER.dobble=function(){if(!round)next1();};
 resetBtn(s,function(){round=0;next1();});
})();
function ttt(s,pool,hintTxt){var hint=el("div","sub",hintTxt,s);var turn=el("div","chip on","⭐ turn",s);turn.style.cssText+=";position:absolute;left:1000px;top:150px;font-size:26px";
 var grid=el("div","tgrid",null,s);var cells=[],marks=[],p=0,over=false;
 var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 function setT(){turn.innerHTML=(p?"❄️":"⭐")+" turn";}
 function build(){grid.innerHTML="";cells=[];marks=[];over=false;p=0;setT();var items=pool();items.forEach(function(it,i){var c=el("div","tcell",null,grid);var im=el("img",null,null,c);im.src=I(it);var mk=el("div","tmark",null,c);cells.push(c);marks.push(null);
  c.onclick=function(){ac();if(over||marks[i]!==null)return;marks[i]=p;mk.innerHTML=p?"❄️":"⭐";c.classList.add(p?"o":"x");SFX.chime(p?1.25:1);var q=center(c);sparkle(q.x,q.y,14);
   for(var j=0;j<L.length;j++){var l=L[j];if(marks[l[0]]===p&&marks[l[1]]===p&&marks[l[2]]===p){over=true;l.forEach(function(n){cells[n].classList.add("win");});SFX.hooray();confetti(640,360,140,1.3);for(var r=0;r<4;r++)setTimeout(rocket,r*250);banner(s,(p?"❄️":"⭐")+" wins! 🎉",2400);return;}}
   if(marks.every(function(m){return m!==null;})){over=true;banner(s,"Draw! 🤝",2000);SFX.pop();return;}p=1-p;setT();};});}
 build();var nb=el("button","btn sm em","🔄 New game",s);nb.style.cssText+=";position:absolute;left:1000px;top:230px";nb.onclick=function(){SFX.pop();build();};}
(function(){var s=SCR.attt;title(s,"Animals Tic-Tac-Toe ⭐❄️");backBtn(s,"animals");ttt(s,function(){return shuffle(ANI.concat(["cat","dog"]));},"😍 I like…   😠 I don't like…");})();
(function(){var s=SCR.fttt;title(s,"Food Tic-Tac-Toe ⭐❄️");backBtn(s,"food");ttt(s,function(){return shuffle(FOODS.map(function(f){return f[0];})).slice(0,9);},"I have got…   ·   Can I have…, please?");})();
(function(){var s=SCR.bag;title(s,"What's in the bag? 🎒");backBtn(s,"food");
 el("div","sub","✔ I have got…    ✖ I haven't got…",s);
 var sk=el("img",null,null,s);sk.src=I("p_sack");sk.style.cssText="position:absolute;left:60px;top:200px;height:330px;filter:drop-shadow(0 12px 18px rgba(0,0,0,.5))";
 var bud=el("img","budcut",null,s);bud.src=I("c_olaf");bud.style.cssText="position:absolute;left:300px;top:330px;height:230px";
 var area=el("div",null,null,s);area.style.cssText="position:absolute;left:520px;top:150px;width:720px;height:460px";
 function round(){area.innerHTML="";var f=shuffle(FOODS.slice()).slice(0,6);var have=shuffle([1,1,1,0,0,0]);f.forEach(function(it,i){var t=el("div","btile glass",null,area);pos(t,(i%3)*240,Math.floor(i/3)*230);var im=el("img",null,null,t);im.src=I(it[0]);var bd=el("div","bbad "+(have[i]?"yes":"no"),have[i]?"✔":"✖",t);
  t.onclick=function(){ac();t.classList.toggle("said");if(t.classList.contains("said")){SFX.chime(have[i]?1.1:0.9);var q=center(t);sparkle(q.x,q.y,14);cheer();}else SFX.pop();};});}
 round();var nb=el("button","btn sm or","New round 🎲",s);nb.style.cssText+=";position:absolute;left:640px;top:640px";nb.onclick=function(){SFX.pop();round();};
})();

window.__app={go:go,pick:pick,setWords:setWords,SCR:SCR,ENTER:ENTER,SFX:SFX,confetti:confetti,sparkle:sparkle};
go("gifts");
})();
