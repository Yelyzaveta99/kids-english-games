/* MovaLand · екран «Обери програму навчання» + генератор документа (PDF/PNG) */
(function(){
"use strict";
var A=window.__app||{}, D=window.MOVA_PROGRAMS;
if(!A.SCR||!A.SCR.programs||!D) return;
var s=A.SCR.programs, SFX=A.SFX||{pop:function(){},chime:function(){},hooray:function(){}};
function el(tag,cls,html,parent){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(parent)parent.appendChild(e);return e;}
function esc(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
var st={course:null,reading:false};

/* ---------- SCREEN ---------- */
el("div","title pgt","Обери програму навчання 📚",s);
var L=el("div","pg-left glass",null,s), R=el("div","pg-right glass",null,s);
var nm=el("div","pg-name",'<span>Ім\'я дитини:</span><input id="pname" maxlength="24" autocomplete="off" placeholder="напр. Sofia">',L);
var pin=nm.querySelector("input");pin.addEventListener("input",function(){pin.dataset.t="1";});
var groups=el("div","pg-groups",null,L);
D.groups.forEach(function(g){var gw=el("div","pg-g",null,groups);el("div","pg-gn",esc(g.name),gw);var row=el("div","pg-row",null,gw);
 g.courses.forEach(function(c){var bd=(D.courses[c.id]||{}).badge;var b=el("button","pg-tile"+(c.ready?"":" soon")+(c.label.length>2?" wide":"")+(bd?" hasb":""),esc(c.label)+(c.ready?"":'<i>Скоро</i>')+(bd?'<i class="camb">'+esc(bd)+'</i>':""),row);b.dataset.id=c.id;
  b.title=c.ready?(g.name+" "+c.label):"Програма скоро з'явиться";
  b.onclick=function(){if(!c.ready){SFX.pop();b.classList.remove("nope");void b.offsetWidth;b.classList.add("nope");return;}st.course=(st.course===c.id?null:c.id);SFX.chime&&SFX.chime(1.1);refresh();};});});
var rb=el("button","pg-read",'📖 + Читання (Reading) <small>за бажанням</small> <b>+</b>',L);
rb.onclick=function(){st.reading=!st.reading;SFX.pop();refresh();};
var gen=el("button","btn em pg-gen","✨ Сформувати програму",L);
gen.onclick=function(){if(!st.course&&!st.reading)return;SFX.chime&&SFX.chime(1.2);openDoc();};
var view=el("div","pg-view",null,R);

function courseHTML(c){var h='<div class="pg-ch"><div><div class="pg-cn">'+esc(c.name)+'</div><div class="pg-cp">'+(c.badge||c.publisher?'<span class="pg-camb">🏛 '+esc(c.publisher)+'</span>':'')+[c.edition,c.level].filter(Boolean).map(esc).join(' · ')+'</div></div></div><p class="pg-ab">'+esc(c.about)+'</p><div class="pg-units">';
 c.units.forEach(function(u){h+='<div class="pg-u"><div class="pg-un">'+(u.n==="Starter"||u.n==="Welcome"?"★":esc(u.n))+'</div><div class="pg-ub"><div class="pg-ut">'+(u.n==="Starter"||u.n==="Welcome"?esc(u.n):"Unit "+esc(u.n))+(u.title?" · "+esc(u.title):"")+'</div>'+
  '<div class="pg-ul"><b>Тема:</b> '+esc(u.topic)+'</div><div class="pg-ul"><b>Граматика:</b> '+esc(u.grammar)+'</div>'+'</div></div>';});
 return h+'</div>';}
function readingHTML(){var r=D.reading;var h='<div class="pg-sec rd"><div class="pg-cn">📖 '+esc(r.name)+' · '+esc(r.title)+'</div><p class="pg-ab">'+esc(r.about)+'</p><div class="pg-stages">';
 r.stages.forEach(function(x,i){h+='<div class="pg-st"><span>'+(i+1)+'</span><b>'+esc(x.title)+'</b><em>'+esc(x.topic)+'</em></div>';});
 h+='</div><div class="pg-how"><b>Як вивчаємо:</b> '+r.how.map(esc).join(' · ')+'</div></div>';return h;}
function benefitsHTML(){var h='<div class="pg-sec bn"><div class="pg-cn">🎁 Що отримує учень</div><div class="pg-bens">';
 D.benefits.forEach(function(b){h+='<div class="pg-b"><div class="pg-bi">'+b.icon+'</div><div><b>'+esc(b.title)+'</b><p>'+esc(b.text)+'</p></div></div>';});return h+'</div></div>';}
function refresh(){
 s.querySelectorAll(".pg-tile").forEach(function(b){b.classList.toggle("on",b.dataset.id===st.course);});
 rb.classList.toggle("on",st.reading);rb.querySelector("b").innerHTML=st.reading?"✓":"+";
 gen.classList.toggle("dis",!st.course&&!st.reading);
 var h="";
 if(!st.course&&!st.reading)h+='<div class="pg-hint">👈 Оберіть курс, який підходить дитині.<br>За потреби додайте <b>Reading / Читання</b> — і натисніть <b>«Сформувати програму»</b>, щоб отримати файл для батьків.</div>';
 if(st.course)h+=courseHTML(D.courses[st.course]);
 if(st.reading)h+=readingHTML();
 h+=benefitsHTML();
 view.innerHTML=h;view.scrollTop=0;}
A.ENTER.programs=function(){var c=document.getElementById("cname");if(c&&c.value.trim()&&!pin.dataset.t)pin.value=c.value.trim();refresh();};
refresh();

/* ---------- DOCUMENT (canvas pages → PNG / PDF) ---------- */
var W=1240,H=1754,M=80,FF='"Nunito","Segoe UI","Trebuchet MS","DejaVu Sans",Arial,sans-serif';
var C={plum:"#4a1468",plum2:"#7b2fa8",em:"#0b8a5a",em2:"#13a06a",gold:"#f5b82e",gold2:"#ffd86b",mint:"#7fe0c4",mintBg:"#e6f8f1",or:"#ff8a2b",cream:"#fffaf0",ink:"#2d1a3a",soft:"#6b5a7a",line:"#ead9b0"};
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function star(g,x,y,r,c){g.fillStyle=c;g.beginPath();for(var i=0;i<10;i++){var a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}g.closePath();g.fill();}
function font(g,w,sz){g.font=w+" "+sz+"px "+FF;}
function wrap(g,t,maxW){var words=String(t).split(" "),lines=[],cur="";words.forEach(function(w){var tt=cur?cur+" "+w:w;if(g.measureText(tt).width>maxW&&cur){lines.push(cur);cur=w;}else cur=tt;});if(cur)lines.push(cur);return lines;}
function childName(){return (pin.value||"").trim();}
function today(){var d=new Date(),m=["січня","лютого","березня","квітня","травня","червня","липня","серпня","вересня","жовтня","листопада","грудня"];return d.getDate()+" "+m[d.getMonth()]+" "+d.getFullYear();}

function build(){
 var pages=[],g,y,pageNo=0,mc=document.createElement("canvas").getContext("2d");
 function newPage(first){var cv=document.createElement("canvas");cv.width=W;cv.height=H;g=cv.getContext("2d");pages.push(cv);pageNo++;
  g.fillStyle=C.cream;g.fillRect(0,0,W,H);
  /* soft corner decorations */
  for(var i=0;i<26;i++){var px=(i*397)%W,py=(i*631)%H;star(g,px,py,4+(i%3)*2,["rgba(245,184,46,.18)","rgba(19,160,106,.13)","rgba(123,47,168,.12)","rgba(255,138,43,.14)"][i%4]);}
  var hh=first?330:120;var gr=g.createLinearGradient(0,0,W,hh);gr.addColorStop(0,"#3a1250");gr.addColorStop(.6,C.plum2);gr.addColorStop(1,"#5a1d80");g.fillStyle=gr;g.fillRect(0,0,W,hh);
  for(var k=0;k<40;k++)star(g,(k*173)%W,10+(k*97)%(hh-20),2+(k%4),["#ffd86b","#7fe0c4","#ffc27a","#e7c6ff"][k%4]);
  /* garland: gold / emerald / orange / mint / plum bulbs */
  g.strokeStyle="rgba(255,240,200,.7)";g.lineWidth=3;g.beginPath();for(var x=0;x<=W;x+=10){var yy=hh+8+Math.sin(x/62)*10;x?g.lineTo(x,yy):g.moveTo(x,yy);}g.stroke();
  var bc=[C.gold,C.em2,C.or,C.mint,"#b05ce0"];for(var b=0,x2=30;x2<W;x2+=62,b++){var yb=hh+8+Math.sin(x2/62)*10;g.fillStyle=bc[b%5];g.beginPath();g.ellipse(x2,yb+14,9,12,0,0,7);g.fill();g.fillStyle="#c8a24a";g.fillRect(x2-4,yb+1,8,5);}
  /* wordmark */
  font(g,"900",first?44:34);g.textAlign="left";g.textBaseline="alphabetic";var wy=first?82:72;g.fillStyle="#fff3c4";g.fillText("Mova",M,wy);var mw=g.measureText("Mova").width;g.fillStyle=C.mint;g.fillText("Land",M+mw,wy);
  font(g,"800",first?20:18);g.fillStyle="rgba(255,240,210,.85)";g.fillText("онлайн-школа англійської · уроки 1-на-1",M,wy+(first?32:28));
  if(first){font(g,"900",64);g.fillStyle=C.gold2;g.fillText("Програма навчання",M,206);
   var nmv=childName();font(g,"800",30);g.fillStyle="#ffffff";g.fillText((nmv?"для "+nmv+" · ":"")+today(),M,256);
   star(g,W-150,150,62,C.gold2);star(g,W-150,150,30,"#fff3c4");star(g,W-260,96,20,C.mint);star(g,W-80,250,16,"#ffc27a");}
  else{font(g,"800",24);g.textAlign="right";g.fillStyle=C.gold2;g.fillText("Програма навчання"+(childName()?" · "+childName():""),W-M,72);g.textAlign="left";}
  /* footer */
  g.fillStyle=C.line;g.fillRect(M,H-78,W-2*M,2);font(g,"700",18);g.fillStyle=C.soft;g.fillText("MovaLand English · Програма навчання",M,H-44);g.textAlign="right";g.fillText("— "+pageNo+" —",W-M,H-44);g.textAlign="left";
  y=hh+64;}
 function need(h){if(y+h>H-110)newPage(false);}
 function heading(t,col){need(90);g.fillStyle=col;rr(g,M,y,10,48,5);g.fill();font(g,"900",40);g.fillStyle=C.ink;g.fillText(t,M+28,y+40);y+=74;}
 function para(t,sz,col,w){font(g,"600",sz);var ls=wrap(g,t,w||W-2*M);ls.forEach(function(l){need(sz*1.45);g.fillStyle=col||C.soft;g.fillText(l,M,y+sz);y+=sz*1.45;});y+=10;}
 newPage(true);
 if(st.course){var c=D.courses[st.course];
  heading(c.name,C.gold);var pub=c.publisher||"",pw=0;if(pub){font(g,"900",21);pw=g.measureText(pub).width+56;g.fillStyle=C.plum;rr(g,M,y-22,pw,40,20);g.fill();g.strokeStyle=C.gold;g.lineWidth=3;g.stroke();star(g,M+22,y-2,11,C.gold2);g.fillStyle="#fff3c4";g.fillText(pub,M+40,y+6);}
   var rest=[c.edition,c.level].filter(Boolean).join(" · ");font(g,"800",21);g.fillStyle=C.plum2;g.fillText(rest,M+(pw?pw+18:0),y+6);if(pub||rest)y+=40;para(c.about,23,C.soft);
  c.units.forEach(function(u){var tx=M+112,tw=W-M-tx-28;font(g,"600",22);
   var rows=[["Тема: ",u.topic],["Граматика: ",u.grammar]];
   var lines=[];rows.forEach(function(r){font(g,"800",22);var lw=g.measureText(r[0]).width;font(g,"600",22);var ls=wrap(g,r[1],tw-lw);ls.forEach(function(l,i){lines.push([i?"":r[0],l,lw]);});});
   var bh=66+lines.length*31+18;need(bh+16);
   g.fillStyle="#ffffff";rr(g,M,y,W-2*M,bh,22);g.fill();g.strokeStyle=C.line;g.lineWidth=2;g.stroke();
   g.fillStyle=u.n==="Starter"||u.n==="Welcome"?C.or:C.em2;g.beginPath();g.arc(M+56,y+bh/2,34,0,7);g.fill();g.strokeStyle=C.gold2;g.lineWidth=5;g.stroke();
   g.fillStyle="#fff";g.textAlign="center";if(u.n==="Starter"||u.n==="Welcome"){star(g,M+56,y+bh/2,20,"#fff");}else{font(g,"900",34);g.fillText(u.n,M+56,y+bh/2+12);}g.textAlign="left";
   font(g,"900",28);g.fillStyle=C.plum;g.fillText((u.n==="Starter"||u.n==="Welcome"?u.n:"Unit "+u.n)+(u.title?" · "+u.title:""),tx,y+44);
   var ly=y+82;lines.forEach(function(l){if(l[0]){font(g,"800",22);g.fillStyle=C.em;g.fillText(l[0],tx,ly);}font(g,"600",22);g.fillStyle=C.ink;g.fillText(l[1],tx+l[2],ly);ly+=31;});
   y+=bh+16;});y+=20;}
 if(st.reading){var r=D.reading;heading(r.name+" · "+r.title,C.em2);para(r.about,23,C.soft);
  r.stages.forEach(function(x,i){need(70);g.fillStyle=C.mintBg;rr(g,M,y,W-2*M,58,18);g.fill();g.fillStyle=C.em2;g.beginPath();g.arc(M+32,y+29,19,0,7);g.fill();font(g,"900",22);g.fillStyle="#fff";g.textAlign="center";g.fillText(String(i+1),M+32,y+37);g.textAlign="left";
   font(g,"900",24);g.fillStyle=C.plum;g.fillText(x.title,M+66,y+38);var tw2=g.measureText(x.title).width;font(g,"600",22);g.fillStyle=C.ink;g.fillText("— "+x.topic,M+66+tw2+14,y+37);y+=70;});
  y+=8;need(60);font(g,"900",24);g.fillStyle=C.em;g.fillText("Як вивчаємо:",M,y+24);y+=40;
  r.how.forEach(function(h){font(g,"600",22);var ls=wrap(g,h,W-2*M-40);ls.forEach(function(l,i){need(32);if(!i)star(g,M+12,y+14,11,C.gold);g.fillStyle=C.ink;g.fillText(l,M+36,y+22);y+=32;});});y+=30;}
 /* benefits for parents (extended, PDF only) — grouped cards in 2 columns, reading order row by row, own page */
 (function(){var BD=D.benefitsDoc;if(!BD)return;newPage(false);
  heading(BD.title,C.or);para(BD.intro,23,C.soft);y+=6;
  var gap=22,cw=(W-2*M-gap)/2,pad=18;
  var acc={"💻":"#7b2fa8","📊":"#0b8a5a","👤":"#ff8a2b","🔔":"#13a06a","💬":"#a35ad0","🎁":"#e07b1a"};
  function cardH(cd,w){var P=cd.highlight?pad+6:pad,h=P+(cd.highlight?54:44);font(g,cd.highlight?"700":"600",cd.highlight?23:20);var lh=cd.highlight?31:27;cd.items.forEach(function(it){h+=wrap(g,it,w-P*2-(cd.highlight?32:26)).length*lh+6;});return h+P-6;}
  function draw(cd,x,yy,w,h){var hl=!!cd.highlight,P=hl?pad+6:pad;
   if(hl){var hg=g.createLinearGradient(x,yy,x+w,yy+h);hg.addColorStop(0,"#d9f7ea");hg.addColorStop(1,"#fff1bf");g.fillStyle=hg;rr(g,x,yy,w,h,24);g.fill();g.strokeStyle=C.em2;g.lineWidth=6;g.stroke();g.strokeStyle=C.gold;g.lineWidth=2;rr(g,x+8,yy+8,w-16,h-16,18);g.stroke();star(g,x+w-30,yy+30,16,C.gold);}
   else{var gr2=g.createLinearGradient(x,0,x+w,0);gr2.addColorStop(0,"#fff4dc");gr2.addColorStop(1,"#ffffff");g.fillStyle=gr2;rr(g,x,yy,w,h,22);g.fill();g.strokeStyle=C.gold;g.lineWidth=2;g.stroke();}
   var isz=hl?50:40;g.fillStyle=acc[cd.icon]||C.plum2;rr(g,x+P,yy+P-4,isz,isz,14);g.fill();g.font=(hl?30:24)+"px "+FF;g.textAlign="center";g.fillStyle="#fff";g.fillText(cd.icon,x+P+isz/2,yy+P+isz/2+8);g.textAlign="left";
   font(g,"900",hl?31:25);g.fillStyle=hl?C.em:C.plum;g.fillText(cd.title,x+P+isz+14,yy+P+isz/2+9);
   var ly=yy+P+(hl?54:44),fs=hl?23:20,lh=hl?31:27,ind=hl?32:26;
   cd.items.forEach(function(it){font(g,hl?"700":"600",fs);var ls=wrap(g,it,w-P*2-ind);g.fillStyle=hl?C.em2:C.gold;g.beginPath();g.arc(x+P+8,ly+lh/2-1,hl?6:5,0,7);g.fill();g.fillStyle=C.ink;ls.forEach(function(l,k){g.fillText(l,x+P+ind,ly+lh-7+k*lh);});ly+=ls.length*lh+6;});}
  var cards=BD.cards;
  for(var i=0;i<cards.length;i+=2){var L=cards[i],R=cards[i+1];
   if(!R){var hf=cardH(L,W-2*M);draw(L,M,y,W-2*M,hf);y+=hf+gap;break;}
   var h1=cardH(L,cw),h2=cardH(R,cw),hm=Math.max(h1,h2);
   draw(L,M,y,cw,hm);draw(R,M+cw+gap,y,cw,hm);y+=hm+gap;}
  y+=4;})();
 /* closing note */
 if(y+60>H-110)newPage(false);y+=10;font(g,"800",24);g.fillStyle=C.em;g.textAlign="center";g.fillText("Чекаємо на заняттях! ✶ Команда MovaLand",W/2,y+30);g.textAlign="left";
 return pages;}
function drawIcon(g,i,x,y){g.strokeStyle="#fff";g.fillStyle="#fff";g.lineWidth=5;g.lineCap="round";g.lineJoin="round";
 if(i===0){rr(g,x-24,y-18,48,32,5);g.stroke();g.beginPath();g.moveTo(x-30,y+22);g.lineTo(x+30,y+22);g.stroke();}
 else if(i===1){rr(g,x-24,y-18,48,30,10);g.stroke();g.beginPath();g.moveTo(x-10,y+12);g.lineTo(x-16,y+24);g.lineTo(x+2,y+12);g.stroke();[-11,0,11].forEach(function(d){g.beginPath();g.arc(x+d,y-3,3.5,0,7);g.fill();});}
 else{g.beginPath();g.moveTo(x-22,y+20);g.lineTo(x-22,y-4);g.stroke();g.beginPath();g.moveTo(x-6,y+20);g.lineTo(x-6,y-14);g.stroke();g.beginPath();g.moveTo(x+10,y+20);g.lineTo(x+10,y+2);g.stroke();star(g,x+20,y-18,10,"#fff");}}

/* minimal PDF writer: one JPEG per A4 page */
function makePDF(pages){var enc=new TextEncoder(),parts=[],len=0,offs=[];
 function add(x){var b=typeof x==="string"?enc.encode(x):x;parts.push(b);len+=b.length;}
 function obj(n,body){offs[n]=len;add(n+" 0 obj\n");body.forEach(add);add("\nendobj\n");}
 add("%PDF-1.4\n");add(new Uint8Array([37,226,227,207,211,10]));
 var n=pages.length,kids=[];for(var i=0;i<n;i++)kids.push((3+i*3)+" 0 R");
 obj(1,["<< /Type /Catalog /Pages 2 0 R >>"]);obj(2,["<< /Type /Pages /Kids ["+kids.join(" ")+"] /Count "+n+" >>"]);
 pages.forEach(function(cv,i){var p=3+i*3,im=p+1,ct=p+2;var bin=atob(cv.toDataURL("image/jpeg",0.92).split(",")[1]);var jb=new Uint8Array(bin.length);for(var k=0;k<bin.length;k++)jb[k]=bin.charCodeAt(k);
  obj(p,["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im"+i+" "+im+" 0 R >> >> /Contents "+ct+" 0 R >>"]);
  obj(im,["<< /Type /XObject /Subtype /Image /Width "+cv.width+" /Height "+cv.height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+jb.length+" >>\nstream\n",jb,"\nendstream"]);
  var cs="q 595.28 0 0 841.89 0 0 cm /Im"+i+" Do Q";obj(ct,["<< /Length "+cs.length+" >>\nstream\n"+cs+"\nendstream"]);});
 var xref=len,tot=3+n*3;add("xref\n0 "+tot+"\n0000000000 65535 f \n");for(var j=1;j<tot;j++)add(("0000000000"+offs[j]).slice(-10)+" 00000 n \n");
 add("trailer\n<< /Size "+tot+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF");
 return new Blob(parts,{type:"application/pdf"});}
function fileBase(){var c=st.course?D.courses[st.course].name:"";var t=[c,st.reading?"Reading":""].filter(Boolean).join("-");var n=childName();return ("MovaLand-Programa-"+t+(n?"-"+n:"")).replace(/[^A-Za-z0-9\u0400-\u04FF]+/g,"-");}
function dlBlob(blob,name){var u=URL.createObjectURL(blob);var a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},4000);}

var ov=el("div","pg-doc",null,s);var dbar=el("div","pg-dbar",null,ov);var dscroll=el("div","pg-dscroll",null,ov);
var bPdf=el("button","btn em sm","⬇ Завантажити PDF",dbar),bPng=el("button","btn or sm","🖼 Завантажити PNG",dbar),bX=el("button","btn pl sm","✕ Закрити",dbar);
var curPages=[];
function openDoc(){curPages=build();dscroll.innerHTML="";curPages.forEach(function(cv){var im=el("img","pg-page",null,dscroll);im.src=cv.toDataURL("image/jpeg",0.85);});ov.classList.add("show");dscroll.scrollTop=0;
 if(A.confetti){A.confetti(640,200,90,1.2);}}
bX.onclick=function(){ov.classList.remove("show");};
bPdf.onclick=function(){dlBlob(makePDF(curPages),fileBase()+".pdf");SFX.chime&&SFX.chime(1.2);};
bPng.onclick=function(){var tall=document.createElement("canvas");tall.width=W;tall.height=H*curPages.length;var g=tall.getContext("2d");curPages.forEach(function(cv,i){g.drawImage(cv,0,i*H);});tall.toBlob(function(b){dlBlob(b,fileBase()+".png");},"image/png");SFX.chime&&SFX.chime(1.2);};
window.__programs={state:st,refresh:refresh,build:build,openDoc:openDoc,makePDF:makePDF};
})();
