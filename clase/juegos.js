// Juegos de clase · código común. No guarda nada de los alumnos: solo la elección del docente (preguntas y equipos) en este aparato.
(function(){
const J={};
// --- Preguntas de muestra (en la versión final salen de la lección elegida) ---
J.SETS={
 mates:{nombre:"Matemáticas · Multiplicar",preguntas:[
  ["¿Cuánto es 7 × 8?","56","54","48","64"],
  ["En el comedor hay 8 mesas y en cada una se sientan 6 niños. ¿Cuántos niños hay?","48","42","54","14"],
  ["¿Cuánto es 6 × 9?","54","56","45","63"],
  ["¿Cuál es el doble de 35?","70","60","65","75"],
  ["Hay 3 cajas con 12 huevos cada una. ¿Cuántos huevos hay?","36","15","32","39"],
  ["¿Cuánto es 9 × 4?","36","32","40","27"],
  ["¿Cuánto es 25 × 4?","100","90","75","125"],
  ["¿Cuánto es 8 × 9?","72","64","81","63"],
  ["Si 1 cuaderno cuesta 5 €, ¿cuánto cuestan 12?","60 €","55 €","17 €","50 €"],
  ["¿Cuánto es 7 × 7?","49","42","56","47"]]},
 lengua:{nombre:"Lengua · Palabras",preguntas:[
  ["¿Qué palabra significa lo mismo que «alegre»?","contento","cansado","serio","lejano"],
  ["¿Cuál es lo contrario de «rápido»?","lento","veloz","ligero","pronto"],
  ["¿Qué palabra lleva tilde?","árbol","mesa","camino","silla"],
  ["¿Cuál es el plural de «lápiz»?","lápices","lápizes","lápizs","lápiz"],
  ["¿Qué palabra es un verbo?","saltar","salto","saltarín","saltamontes"],
  ["¿Qué palabra significa lo mismo que «comenzar»?","empezar","terminar","parar","esperar"],
  ["¿Cuál es una palabra aguda?","canción","lápiz","música","mesa"],
  ["¿Cuál es el femenino de «actor»?","actriz","actora","actorina","actrisa"]]},
 ciencias:{nombre:"Ciencias · El cuerpo y la naturaleza",preguntas:[
  ["¿Qué órgano bombea la sangre?","el corazón","el pulmón","el estómago","el hígado"],
  ["¿Cómo fabrican las plantas su alimento?","con la fotosíntesis","con la digestión","con la respiración","con la lluvia"],
  ["¿En qué estado está el agua del hielo?","sólido","líquido","gaseoso","vapor"],
  ["¿Qué planeta está más cerca del Sol?","Mercurio","Venus","la Tierra","Marte"],
  ["¿Cuál de estos animales es vertebrado?","la rana","el caracol","la araña","la lombriz"],
  ["¿Qué gas necesitamos respirar para vivir?","oxígeno","humo","dióxido de carbono","helio"],
  ["Todos los huesos del cuerpo forman el…","esqueleto","músculo","cerebro","estómago"],
  ["¿Qué parte de la planta absorbe el agua?","la raíz","la flor","la hoja","el fruto"]]}
};
// --- Equipos: color + forma + mascota ---
J.EQUIPOS=[
 {nombre:"Rojos",col:"#e0533d",forma:"estrella",masc:"estrella coral"},
 {nombre:"Azules",col:"#2f7bd8",forma:"circulo",masc:"bola azul"},
 {nombre:"Verdes",col:"#2a9d62",forma:"gota",masc:"gota verde"},
 {nombre:"Amarillos",col:"#e2a20f",forma:"cuadrado",masc:"malvavisco amarillo"}];
// formas de las respuestas (las mismas en la pizarra y en la tableta)
J.FORMA={
 estrella:'<svg viewBox="-12 -12 24 24"><polygon points="0,-11 3.2,-3.6 11,-3.4 4.9,1.6 7,9.6 0,5 -7,9.6 -4.9,1.6 -11,-3.4 -3.2,-3.6" stroke-linejoin="round"/></svg>',
 circulo:'<svg viewBox="-12 -12 24 24"><circle r="10.5"/></svg>',
 gota:'<svg viewBox="-12 -12 24 24"><path d="M0,-11 C6,-3 9,1 9,4.5 A9,9 0 0 1 -9,4.5 C-9,1 -6,-3 0,-11Z"/></svg>',
 cuadrado:'<svg viewBox="-12 -12 24 24"><rect x="-9.5" y="-9.5" width="19" height="19" rx="3.5"/></svg>'};
J.FORMAS=["estrella","circulo","gota","cuadrado"];
// --- configuración elegida por el docente (solo en este aparato) ---
J.config=function(){try{return Object.assign({set:"mates",equipos:4,alumnos:24,propias:""},JSON.parse(localStorage.getItem("juegos:config")||"{}"));}catch(e){return {set:"mates",equipos:4,alumnos:24,propias:""};}};
J.guarda=function(c){localStorage.setItem("juegos:config",JSON.stringify(c));};
J.barajar=function(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// preguntas propias: una por línea «pregunta | correcta | otra | otra | otra»
J.leePropias=function(t){return (t||"").split(/\n/).map(l=>l.split("|").map(x=>x.trim())).filter(x=>x.length>=3&&x[0]&&x[1]);};
J.preguntas=function(c){c=c||J.config();
 const base=c.set==="propias"?J.leePropias(c.propias):(J.SETS[c.set]||J.SETS.mates).preguntas;
 return base.map(q=>{const ops=J.barajar(q.slice(1));return {p:q[0],ops,ok:ops.indexOf(q[1])};});};
J.nombreSet=function(c){c=c||J.config();return c.set==="propias"?"Preguntas propias":(J.SETS[c.set]||J.SETS.mates).nombre;};
// --- piezas de pantalla ---
J.respuestas=function(cont,q,alTocar){
 cont.innerHTML=q.ops.map((o,i)=>`<button class="resp r${i}" data-i="${i}">${J.FORMA[J.FORMAS[i]]}<span>${o}</span><span class="ok">✓</span></button>`).join("");
 if(alTocar) cont.querySelectorAll(".resp").forEach(b=>b.onclick=()=>alTocar(+b.dataset.i,b));
};
J.marcaBuena=function(cont,ok){cont.querySelectorAll(".resp").forEach((b,i)=>{b.classList.toggle("buena",i===ok);b.classList.toggle("apaga",i!==ok);});};
// cuenta atrás con anillo; devuelve {parar()}
J.reloj=function(el,seg,alAcabar){
 el.innerHTML=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#fff" stroke="#eadcc6" stroke-width="9"/><circle class="arco" cx="50" cy="50" r="44" fill="none" stroke="#e8622a" stroke-width="9" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="0"/></svg><b>${seg}</b>`;
 const arco=el.querySelector(".arco"),num=el.querySelector("b"),t0=performance.now();let vivo=true;
 (function paso(){if(!vivo)return;const t=(performance.now()-t0)/1000,q=Math.max(0,seg-t);
  arco.setAttribute("stroke-dashoffset",(276.5*(1-q/seg)).toFixed(1));num.textContent=Math.ceil(q);
  arco.setAttribute("stroke",q<=5?"#e0533d":"#e8622a");
  if(q<=0){vivo=false;alAcabar&&alAcabar();return;}requestAnimationFrame(paso);})();
 return {parar(){vivo=false;}};
};
J.pinta=function(r){MASCOTA.pintar(r);};
J.reac=function(el,tipo,o){if(el&&el.dataset&&el.dataset.m)MASCOTA.reaccion(el,tipo,o);};
// entrada suave de un bloque
J.entra=function(el,d){if(!el)return;el.animate([{opacity:0,transform:"translateY(24px)"},{opacity:1,transform:"none"}],{duration:650,delay:d||0,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"});};

// --- pantalla de resultados por equipos: podio con mascotas + «lo que más ha costado» ---
// eq: [{nombre,col,masc,pts}], costado: [{p, mal, total}], alRepetir: fn | null
J.resultados=function(cont,eq,costado,alRepetir){
 const orden=eq.map((e,i)=>Object.assign({i},e)).sort((a,b)=>b.pts-a.pts);
 const puesto=e=>orden.filter(x=>x.pts>e.pts).length; // empates comparten puesto
 const alto=[300,235,185,160];
 const pod=[orden[1],orden[0],orden[2],orden[3]].filter(Boolean);
 cont.innerHTML=`<div class="res"><div>
  <div class="podio">${pod.map(e=>`<div class="pd"><i data-m="${e.masc} ${puesto(e)===0?"super":"feliz"} 190 vinilo"></i>
    <div class="esc" style="height:${alto[puesto(e)]||120}px;background:${e.col}"><b>${puesto(e)+1}.º</b><span>${e.nombre}</span><em>${e.pts} puntos</em></div></div>`).join("")}</div></div>
  <div class="cost tarj"><div class="k" style="font-size:16px;letter-spacing:.14em;color:var(--naranja);font-weight:900">PARA EL DOCENTE</div><h2>Lo que más ha costado</h2>
   ${costado.length?costado.map(c=>`<div class="cf"><span>${c.p}</span><b>${c.total-c.mal} de ${c.total} aciertan</b><div class="bar"><div style="width:${Math.round(100*(c.total-c.mal)/c.total)}%"></div></div></div>`).join(""):`<p class="aviso" style="margin-top:14px">¡Todo acertado! No hay nada que repasar.</p>`}
   <div class="bts">${alRepetir&&costado.length?`<button class="bt sec" id="rep">Repetir las falladas</button>`:""}<a href="index.html"><button class="bt">Otro juego</button></a></div></div></div>`;
 J.pinta(cont);
 const ms=[...cont.querySelectorAll(".pd i")];
 const peor=Math.max(...orden.map(puesto));
 pod.forEach((e,k)=>{const m=ms[k];J.entra(m.parentNode,k*140);
  setTimeout(()=>{ if(puesto(e)===0) J.reac(m,"felicita",{cara:"super"}); else if(puesto(e)===peor&&peor>0) J.reac(m,"preocupado"); else J.reac(m,"espera",{cara:"feliz"}); },700+k*120);});
 const r=cont.querySelector("#rep");if(r)r.onclick=alRepetir;
 setTimeout(()=>J.purpurinaEn(cont.querySelectorAll('.esc')),650);
 if(peor>0){const ult=orden.filter(e=>puesto(e)===peor).map(e=>e.nombre).join(' y ');const m=document.createElement('p');m.className='animo-fin';m.textContent=ult+': '+J.animo('final');cont.querySelector('.podio').after(m);J.entra(m,1400);}
};
J.estiloResultados=`.res{flex:1;display:grid;grid-template-columns:1.25fr 1fr;gap:40px;align-items:end;padding-top:10px}
.podio{display:flex;align-items:flex-end;justify-content:center;gap:22px;height:100%}
.pd{display:flex;flex-direction:column;align-items:center;width:clamp(150px,11vw,210px)}
.pd i{width:190px;height:190px;margin-bottom:-22px}
.esc{width:100%;border-radius:24px 24px 0 0;color:#fff;display:flex;flex-direction:column;align-items:center;padding-top:18px}
.esc b{font-family:Fraunces,Georgia,serif;font-size:52px;line-height:1}.esc span{font-size:24px;font-weight:900;margin-top:6px}.esc em{font-style:normal;font-size:19px;opacity:.9}
.cost{padding:30px 34px;align-self:center}.cost h2{font-size:clamp(30px,2.4vw,44px);margin:6px 0 10px}
.cf{margin-top:16px}.cf span{display:block;font-size:20px}.cf b{display:block;font-size:17px;color:var(--suave)}
.bar{height:14px;border-radius:7px;background:#f3e8d6;margin-top:6px;overflow:hidden}.bar div{height:100%;background:var(--naranja);border-radius:7px}
.bts{display:flex;gap:16px;margin-top:26px;flex-wrap:wrap}
.res>div:first-child{display:flex;flex-direction:column}
.animo-fin{text-align:center;font-family:Fraunces,Georgia,serif;font-weight:900;font-size:clamp(20px,1.6vw,30px);color:var(--naranja);margin-top:14px}`;

// --- purpurina y confeti: estallan desde unos puntos (los trofeos) y caen balanceándose ---
// puntos: [[x,y],…] en píxeles de la ventana; si no hay, estalla desde abajo a los lados.
J.purpurina=function(puntos,o){o=o||{};
 if(matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const cv=document.createElement("canvas"),W=innerWidth,H=innerHeight,dpr=Math.min(2,devicePixelRatio||1);
 cv.width=W*dpr;cv.height=H*dpr;cv.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:50";
 document.body.appendChild(cv);const x=cv.getContext("2d");x.scale(dpr,dpr);
 const COL=["#ffc83d","#ff8fb8","#4dabf7","#69db7c","#e0533d","#cc5de8","#ffa94d","#ffe066"], ORO=["#fff3b0","#ffd95e","#ffffff","#ffe9a8"];
 const P=[], R=Math.random;
 puntos=puntos&&puntos.length?puntos:[[W*.15,H],[W*.85,H]];
 function estalla(px,py,n,fuerza){for(let i=0;i<n;i++){const purp=R()<.45,a=-Math.PI/2+(R()-.5)*Math.PI*.95,v=fuerza*(.45+R()*.75);
  P.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,vida:4.5+R()*2.5,purp,
   c:purp?ORO[i%ORO.length]:COL[i%COL.length],w:purp?2+R()*2.5:7+R()*6,h:purp?0:4+R()*4,
   rot:R()*6.28,vr:(R()-.5)*12,fase:R()*6.28,vf:6+R()*8,bal:R()*6.28});}}
 puntos.forEach(([px,py],k)=>setTimeout(()=>estalla(px,py,o.n||90,o.fuerza||(H*1.25)),k*160));
 // segunda tanda: lluvia suave desde arriba
 setTimeout(()=>{for(let i=0;i<(o.lluvia??110);i++){const purp=R()<.5;P.push({x:R()*W,y:-20-R()*H*.6,vx:(R()-.5)*40,vy:40+R()*60,t:0,vida:7,purp,c:purp?ORO[i%4]:COL[i%8],w:purp?2+R()*2.5:7+R()*6,h:purp?0:4+R()*4,rot:R()*6.28,vr:(R()-.5)*8,fase:R()*6.28,vf:5+R()*6,bal:R()*6.28});}},650);
 let t0=performance.now(),tp=t0;
 (function paso(ahora){const dt=Math.min(.05,(ahora-tp)/1000);tp=ahora;x.clearRect(0,0,W,H);let vivos=0;
  for(const p of P){p.t+=dt;if(p.t>p.vida||p.y>H+40)continue;vivos++;
   const g=p.purp?520:620, aire=p.purp?2.2:2.8; // gravedad y rozamiento: suben rápido, frenan y caen despacio
   p.vy+=g*dt;p.vx-=p.vx*aire*dt;p.vy-=p.vy*(p.vy>0?aire*1.1:aire*.6)*dt;
   const vT=p.purp?70:110;if(p.vy>vT)p.vy=vT; // velocidad máxima al caer, como papel
   p.bal+=dt*2.2;p.x+=(p.vx+Math.sin(p.bal)*(p.purp?14:28))*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;p.fase+=p.vf*dt;
   const fin=Math.min(1,(p.vida-p.t)/.8);x.globalAlpha=Math.max(0,fin);
   x.save();x.translate(p.x,p.y);x.rotate(p.rot);
   if(p.purp){const br=.55+.45*Math.sin(p.fase*1.7);x.globalAlpha*=br;x.fillStyle=p.c;const r=p.w*(1+br*.6);
    x.beginPath();x.moveTo(0,-r*1.8);x.quadraticCurveTo(0,0,r*1.8,0);x.quadraticCurveTo(0,0,0,r*1.8);x.quadraticCurveTo(0,0,-r*1.8,0);x.quadraticCurveTo(0,0,0,-r*1.8);x.fill();}
   else{x.scale(1,Math.cos(p.fase));x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);}
   x.restore();}
  x.globalAlpha=1;
  if(vivos||performance.now()-t0<1000)requestAnimationFrame(paso);else cv.remove();})(t0);
};
J.purpurinaEn=function(els){setTimeout(()=>J.purpurina([...els].map(e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.4];})),0);};

// --- ánimo para quien va por el final: nunca se le dice el puesto, se le anima a superarse ---
J.APOYO={
 fallo:["¡Casi! La próxima es tuya.","Equivocarse también es aprender.","Respira, mira bien la pregunta… ¡tú puedes!","Cada pregunta es una oportunidad nueva.","Los grandes campeones también fallan. ¡Sigue!"],
 acierto:["¡Eso es! ¡Vas remontando!","¡Muy bien! Sigue así y subirás.","¡Genial! Se nota que te esfuerzas.","¡Bien hecho! Paso a paso se llega lejos."],
 equipo:["¡Ánimo, {e}! ¡Aún podéis remontar!","¡Vamos, {e}! La siguiente es vuestra.","¡{e}, no os rindáis! Todo puede cambiar.","¡Fuerza, {e}! Juntos lo conseguís."],
 final:["¡Gran esfuerzo! Hoy habéis aprendido mucho.","¡Lo habéis dado todo! La próxima, a por el podio.","¡Qué bien habéis luchado hasta el final!"]};
J.animo=function(tipo,eq){const l=J.APOYO[tipo];return l[Math.floor(Math.random()*l.length)].replace(/\{e\}/g,eq||"");};
J.bocadillo=function(el,txt,col,lado){if(!el)return;const b=document.createElement("div");b.className="bocata"+(lado?" "+lado:"");b.textContent=txt;if(col)b.style.setProperty("--bc",col);
 if(getComputedStyle(el).position==="static")el.style.position="relative";el.appendChild(b);
 const T=y=>lado==="der"?`translate(${-y}px,-50%)`:`translate(-50%,${y}px)`;
 b.animate([{opacity:0,transform:T(10)+" scale(.6)"},{opacity:1,transform:T(0)+" scale(1.06)",offset:.12},{opacity:1,transform:T(0)+" scale(1)",offset:.2},{opacity:1,transform:T(-2)+" scale(1)",offset:.85},{opacity:0,transform:T(-8)+" scale(.95)"}],{duration:3600,easing:"cubic-bezier(.16,1,.3,1)",fill:"forwards"}).onfinish=()=>b.remove();};
window.J=J;
})();
