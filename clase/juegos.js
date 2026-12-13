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
// Equipos sin límite: color + mascota. Los 4 primeros, como siempre; después se combinan formas y colores.
J.COLEQ=[["coral","#e0533d","Rojos","Vermells"],["azul","#2f7bd8","Azules","Blaus"],["verde","#2a9d62","Verdes","Verds"],["amarillo","#e2a20f","Amarillos","Grocs"],
 ["morado","#8a55d6","Morados","Morats"],["turquesa","#1a9fa1","Turquesas","Turqueses"],["naranja","#e8792a","Naranjas","Taronges"],["rosa","#d9568f","Rosas","Roses"],
 // 12-12 (Andrés): más colores por si hay más jugadores (las formas de animales, descartadas)
 ["lima","#7fae1f","Limas","Llimes"],["cielo","#3ea6e0","Celestes","Celestes"],["chocolate","#8a5532","Chocolates","Xocolates"],["granate","#a8324a","Granates","Granats"],
 ["menta","#2fb488","Mentas","Mentes"],["lavanda","#a47fe0","Lavandas","Lavandes"],["melocoton","#ee8a5c","Melocotones","Préssecs"],["pizarra","#5b6c8a","Pizarras","Pissarres"]];
J.FORMEQ=["estrella","bola","gota","malvavisco","gema","nube","brote","gelatina"];
J.equipo=function(i){const N=J.COLEQ.length,F=J.FORMEQ.length,k=i%N,v=Math.floor(i/N),C=J.COLEQ[k],ca=J.idioma&&J.idioma()==="ca";
 return {nombre:(ca?C[3]:C[2])+(v?" "+(v+1):""),col:C[1],masc:J.FORMEQ[(i+v*5)%F]+" "+C[0]};};
J.EQUIPOS=[0,1,2,3].map(i=>J.equipo(i));
// formas de las respuestas (las mismas en la pizarra y en la tableta)
J.FORMA={
 estrella:'<svg viewBox="-12 -12 24 24"><polygon points="0,-11 3.2,-3.6 11,-3.4 4.9,1.6 7,9.6 0,5 -7,9.6 -4.9,1.6 -11,-3.4 -3.2,-3.6" stroke-linejoin="round"/></svg>',
 circulo:'<svg viewBox="-12 -12 24 24"><circle r="10.5"/></svg>',
 gota:'<svg viewBox="-12 -12 24 24"><path d="M0,-11 C6,-3 9,1 9,4.5 A9,9 0 0 1 -9,4.5 C-9,1 -6,-3 0,-11Z"/></svg>',
 cuadrado:'<svg viewBox="-12 -12 24 24"><rect x="-9.5" y="-9.5" width="19" height="19" rx="3.5"/></svg>'};
J.FORMAS=["estrella","circulo","gota","cuadrado"];
J.ICO={atras:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',sig:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',sonido:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',mudo:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',borrar:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5h11v14H9l-6-7z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/></svg>',ok:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'};
// --- configuración elegida por el docente (solo en este aparato) ---
J.CFG0={set:"banco",curso:4,area:"mates",tema:"todos",equipos:4,alumnos:24,propias:"",nombres:[]};
J.config=function(){let c;try{c=Object.assign({},J.CFG0,JSON.parse(localStorage.getItem("juegos:config")||"{}"));}catch(e){c=Object.assign({},J.CFG0);}
 if(c.set!=="propias")c.set="banco";return c;};
J.guarda=function(c){localStorage.setItem("juegos:config",JSON.stringify(c));};
J.barajar=function(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// preguntas propias: una por línea «pregunta | correcta | otra | otra | otra»
J.leePropias=function(t){return (t||"").split(/\n/).map(l=>l.split("|").map(x=>x.trim())).filter(x=>x.length>=3&&x[0]&&x[1]);};
// --- Banco de preguntas por curso, asignatura y tema (banco/banco-4.js) ---
// idioma de las preguntas: pestaña ES/CA de la entrada (se guarda en este aparato)
J.idioma=function(i){try{if(i)localStorage.setItem("juegos:idioma",i);return localStorage.getItem("juegos:idioma")==="ca"?"ca":"es";}catch(e){return "es";}};
J.curso=function(c){const n=(c||J.config()).curso;return (J.idioma()==="ca"&&(window.BANCO_CA||{})[n])||(window.BANCO||{})[n]||null;};
J.area=function(c){c=c||J.config();const b=J.curso(c);return b?(b.areas.find(a=>a.id===c.area)||b.areas[0]):null;};
J.temas=function(c){c=c||J.config();const a=J.area(c);if(!a)return [];return c.tema==="todos"?a.temas:a.temas.filter(t=>t.id===c.tema);};
J.items=function(c,tipo){c=c||J.config();if(c.set==="propias")return [];return J.barajar([].concat(...J.temas(c).map(t=>t[tipo]||[])));};
J.cuenta=function(c,tipo){c=c||J.config();if(tipo==="test")return J.preguntas(c).length;return J.temas(c).reduce((n,t)=>n+(t[tipo]||[]).length,0);};
J.preguntas=function(c){c=c||J.config();
 if(c.set==="propias"||!J.curso(c)){const base=c.set==="propias"?J.leePropias(c.propias):J.SETS.mates.preguntas;
  return J.barajar(base.map(q=>{const ops=J.barajar(q.slice(1));return {p:q[0],ops,ok:ops.indexOf(q[1])};}));}
 let l=J.items(c,"test").filter(q=>q.o.length<=4).map(q=>{const ops=J.barajar(q.o);return {p:q.q,ops,ok:ops.indexOf(q.o[q.a]),x:q.x,say:q.say||"",voz:q.voz||""};});
 if(l.length<10)l=l.concat(J.items(c,"vf").map(v=>({p:v.q,ops:J.idioma()==="ca"?["Vertader","Fals"]:["Verdadero","Falso"],ok:v.v?0:1,x:v.x})));
 return l;};
J.nombreSet=function(c){c=c||J.config();const ca=J.idioma()==="ca";if(c.set==="propias")return ca?"Preguntes pròpies":"Preguntas propias";const a=J.area(c);if(!a)return "Preguntas";
 const t=c.tema==="todos"?(ca?"Tots els temes":"Todos los temas"):(a.temas.find(t=>t.id===c.tema)||{n:""}).n;return a.n+" · "+t;};
// --- piezas de pantalla ---
J.respuestas=function(cont,q,alTocar){
 // preguntas de «Escucha…»: botón grande para oírla (y volver a oírla); suena sola al salir (Andrés, 13-12)
 const prev=cont.parentNode&&cont.parentNode.querySelector(":scope > .oir.oirJ");if(prev)prev.remove();
 if(q.say&&cont.parentNode){const b=document.createElement("button");b.className="oir oirJ";b.type="button";
  b.innerHTML=`${J.ICO.sonido}<span>${J.idioma()==="ca"?"Escolta-ho":"Escúchalo"}</span>`;b.onclick=()=>J.decir(q.say,q.voz||"en-GB");
  cont.parentNode.insertBefore(b,cont);if(!q.noAuto)setTimeout(()=>{if(b.isConnected)J.decir(q.say,q.voz||"en-GB");},600);}
 cont.innerHTML=q.ops.map((o,i)=>`<button class="resp r${i}" data-i="${i}"><b class="le">${"ABCD"[i]}</b><span>${o}</span><span class="ok">${J.ICO.ok}</span></button>`).join("");
 if(alTocar) cont.querySelectorAll(".resp").forEach(b=>b.onclick=()=>alTocar(+b.dataset.i,b));
};
J.marcaBuena=function(cont,ok){cont.querySelectorAll(".resp").forEach((b,i)=>{b.classList.toggle("buena",i===ok);b.classList.toggle("apaga",i!==ok);});};
// cuenta atrás con anillo; devuelve {parar()}
J.reloj=function(el,seg,alAcabar){
 el.innerHTML=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#fff" stroke="#eadcc6" stroke-width="9"/><circle class="arco" cx="50" cy="50" r="44" fill="none" stroke="#e8622a" stroke-width="9" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="0"/></svg><b>${seg}</b>`;
 const arco=el.querySelector(".arco"),num=el.querySelector("b"),t0=performance.now();let vivo=true;
 (function paso(){if(!vivo)return;const t=(performance.now()-t0)/1000,q=Math.max(0,seg-t);
  arco.setAttribute("stroke-dashoffset",(276.5*(1-q/seg)).toFixed(1));const sq=Math.ceil(q);if(sq!==num._u){if(sq<=5&&sq>0&&num._u!==undefined)J.son&&J.son("tic");num._u=sq;}num.textContent=sq;
  arco.setAttribute("stroke",q<=5?"#e0533d":"#e8622a");
  if(q<=0){vivo=false;J.son&&J.son("fin");alAcabar&&alAcabar();return;}requestAnimationFrame(paso);})();
 return {parar(){vivo=false;}};
};
// «forma+ojos color …»: los ojos elegidos por el equipo van pegados a la forma y aquí se pasan a su sitio (6.º dato)
J.OJOS=["brillo","grande","punto"];
J.pinta=function(r){(r||document).querySelectorAll("[data-m]").forEach(e=>{const a=e.dataset.m.split(" ");if(a[0].includes("+")){const [f,o]=a[0].split("+");a[0]=f;while(a.length<5)a.push("");a[5]=o;e.dataset.m=a.join(" ");}});MASCOTA.pintar(r);};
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
 setTimeout(()=>J.son&&J.son("aplauso"),500);setTimeout(()=>J.son&&J.son("nivel"),300);
 J.guardaPartida&&J.guardaPartida(J.datosEquipos(eq,costado),cont);
 if(peor>0){const ult=orden.filter(e=>puesto(e)===peor).map(e=>e.nombre).join(J.idioma()==='ca'?' i ':' y ');const m=document.createElement('p');m.className='animo-fin';m.textContent=ult+': '+J.animo('final');cont.querySelector('.podio').after(m);J.entra(m,1400);}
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
.guardada{margin-top:28px;font-weight:900;color:var(--marron,#7a4a24);font-size:18px}.guardada.mal{color:var(--suave)}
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
 J.son&&J.son("genial");puntos.forEach(([px,py],k)=>setTimeout(()=>{J.son&&J.son("pop");estalla(px,py,o.n||90,o.fuerza||(H*1.25));},k*160));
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
J.animo=function(tipo,eq){if(tipo==="fallo"&&J.son)J.son("err");const l=(J.idioma()==="ca"&&J.APOYO_CA?J.APOYO_CA:J.APOYO)[tipo];return l[Math.floor(Math.random()*l.length)].replace(/\{e\}/g,eq||"");};
J.bocadillo=function(el,txt,col,lado){if(!el)return;const b=document.createElement("div");b.className="bocata"+(lado?" "+lado:"");b.textContent=txt;if(col)b.style.setProperty("--bc",col);
 if(getComputedStyle(el).position==="static")el.style.position="relative";el.appendChild(b);
 const T=y=>lado==="der"?`translate(${-y}px,-50%)`:`translate(-50%,${y}px)`;
 b.animate([{opacity:0,transform:T(10)+" scale(.6)"},{opacity:1,transform:T(0)+" scale(1.06)",offset:.12},{opacity:1,transform:T(0)+" scale(1)",offset:.2},{opacity:1,transform:T(-2)+" scale(1)",offset:.85},{opacity:0,transform:T(-8)+" scale(.95)"}],{duration:3600,easing:"cubic-bezier(.16,1,.3,1)",fill:"forwards"}).onfinish=()=>b.remove();};
// --- piezas comunes de los juegos por equipos ---
J.equiposDe=function(c){c=c||J.config();const n=Math.max(2,c.equipos|0),nom=c.nombres||[];
 const EQ=Array.from({length:n},(_,i)=>{const e=J.equipo(i),p=(nom[i]||"").trim(),el=(c.mascs||[])[i];
  if(el){const ca=J.idioma&&J.idioma()==="ca";let [f,co]=e.masc.split(" ");if(el.k!=null&&J.COLEQ[el.k]){const C=J.COLEQ[el.k];co=C[0];e.col=C[1];e.nombre=ca?C[3]:C[2];}if(el.f&&J.FORMEQ.includes(el.f))f=el.f;e.masc=f+(J.OJOS.includes(el.o)&&el.o!=="brillo"?"+"+el.o:"")+" "+co;}
  if(p){e.nombre=p;e.propio=true;}e.pts=0;return e;});
 // con muchos equipos, las mascotas se hacen más pequeñas para que quepan todas
 const R=document.documentElement;R.classList.toggle("muchos",n>4);
 R.style.setProperty("--tm",n<=6?"clamp(80px,6.5vw,120px)":n<=8?"clamp(64px,5.2vw,100px)":n<=12?"clamp(52px,4vw,80px)":"clamp(40px,3vw,62px)");
 return EQ;};
// frase de turno: «Juegan los Rojos» o, si el equipo ha puesto nombre a su mascota, «Juega Chispa»
J.turno=function(tipo,e){const ca=J.idioma()==="ca",p=e.propio,n=e.nombre;
 const T={juegan:ca?(p?"Juga ":"Juguen els "):(p?"Juega ":"Juegan los "),contestan:ca?(p?"Respon ":"Responen els "):(p?"Contesta ":"Contestan los "),
  ordenan:ca?(p?"Ordena ":"Ordenen els "):(p?"Ordena ":"Ordenan los "),rebote:ca?(p?"Rebot per a ":"Rebot per als "):(p?"Rebote para ":"Rebote para los "),
  roba:ca?"Pren la pregunta: ":"Roba la pregunta: "};return T[tipo]+n;};
J.filaEquipos=function(EQ,turno,todos){return `<div class="equipos">${EQ.map((e,i)=>{const t=todos||i===turno;return `<div class="eq${t?"":" fuera"}"><i data-m="${e.masc} ${t?"pensando":"feliz"} 150"></i><div class="pl" style="background:${e.col}">${e.nombre} · <b>${e.pts}</b></div></div>`;}).join("")}</div>`;};
J.suma=function(cont,EQ,i,pts){EQ[i].pts+=pts;const b=cont.querySelectorAll(".eq .pl b")[i];if(b)b.textContent=EQ[i].pts;const m=cont.querySelectorAll(".eq i")[i];if(pts>0){J.reac(m,"felicita");J.son&&J.son("ok");}};
J.portada=function(cont,titulo,texto,EQ,boton,alEmpezar){
 cont.innerHTML=`<div class="inicio"><h1>${titulo}</h1><p>${texto}</p>
  <div class="equipos" style="margin-top:10px">${EQ.map(e=>`<div class="eq"><i data-m="${e.masc} feliz 150"></i><div class="pl" style="background:${e.col}">${e.nombre}</div></div>`).join("")}</div>
  <button class="bt" id="go">${boton}</button></div>`;
 J.pinta(cont);J.ponAlumnos&&J.ponAlumnos(cont);cont.querySelector("#go").onclick=alEmpezar;};
J.sinNada=function(cont,que){cont.innerHTML=`<div class="inicio"><h1>No hay ${que} en este tema</h1><p>Vuelve a la entrada y elige otro tema o «Todos los temas».</p><a href="index.html"><button class="bt">Volver</button></a></div>`;};
// voz del navegador; busca una voz del idioma (en Chromebook y Windows «en-GB» a veces no está: vale cualquier inglés)
J.decir=function(txt,lang){try{if(!txt||!window.speechSynthesis)return;lang=lang||"en-GB";const S=speechSynthesis,u=new SpeechSynthesisUtterance(txt);
 u.lang=lang;u.rate=.85;const vs=S.getVoices(),pre=lang.slice(0,2).toLowerCase();
 const v=vs.find(v=>v.lang.replace("_","-").toLowerCase()===lang.toLowerCase())||vs.find(v=>v.lang.toLowerCase().startsWith(pre));if(v)u.voice=v;
 J._habla=u;S.cancel();S.resume();setTimeout(()=>S.speak(u),60);}catch(e){}};
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices();}catch(e){}

// palabras sueltas del tema con su pista (para Palabra secreta y Dibuja y adivina)
J.DIBUJO_MATES={es:["cuadrado","triángulo","círculo","rectángulo","cubo","cilindro","esfera","pirámide","reloj","regla","balanza","moneda","billete","dado","termómetro","calendario","compás","rombo"],
 ca:["quadrat","triangle","cercle","rectangle","cub","cilindre","esfera","piràmide","rellotge","regle","balança","moneda","bitllet","dau","termòmetre","calendari","compàs","rombe"]};
J.palabras=function(c){c=c||J.config();if(c.set==="propias")return [];const ca=J.idioma()==="ca",vale=w=>typeof w==="string"&&/^[a-záéíóúàèòïüñç·'-]{3,13}$/i.test(w.trim()),out=[],vistas=new Set();
 const pon=(w,pista)=>{w=w.trim();const k=w.toLowerCase();if(!vale(w)||vistas.has(k))return;vistas.add(k);out.push({w:k,pista:pista||""});};
 for(const t of J.temas(c)){
  (t.parejas||[]).forEach(g=>(g.p||[]).forEach(([a,b])=>{if(vale(a))pon(a,b);else if(vale(b))pon(b,a);}));
  (t.clasifica||[]).forEach(g=>(g.o||[]).forEach(([w,k])=>pon(w,(g.bins||[])[k])));
  (t.escribe||[]).forEach(g=>(g.a||[]).slice(0,1).forEach(w=>pon(w,c.area==="angles"?(ca?"Paraula en anglès":"Palabra en inglés"):/escucha|escolta|dictado|dictat/i.test(g.q)?(ca?"Paraula del dictat":"Palabra del dictado"):g.q)));}
 if(c.area==="mates")J.DIBUJO_MATES[ca?"ca":"es"].forEach(w=>pon(w,ca?"Geometria i mesura":"Geometría y medida"));
 return J.barajar(out);};
// --- 12-12 (Andrés, maqueta 2): icono grande centrado con el nombre debajo y la mascota del equipo al que le toca,
// grande y dando saltos, mientras las demás la miran. Funciona sola en todos los juegos de la pizarra.
J.FICHA={"gran-reto":["Gran Reto","Gran Repte","#d9472f"],carrera:["Carrera de equipos","Cursa d'equips","#23874f"],parejas:["Parejas","Parelles","#2f6fc8"],
 clasifica:["Clasifica","Classifica","#a87400"],ordena:["Ordena","Ordena","#c2551f"],pizarritas:["Pizarritas","Pissarretes","#16807f"],
 "palabra-secreta":["Palabra secreta","Paraula secreta","#7d4fcf"],dibuja:["Dibuja y adivina","Dibuixa i endevina","#c4407c"],apuesta:["Apuesta segura","Aposta segura","#b24718"],
 reloj:["El reloj","El rellotge","#3b5fc4"],mapa:["El mapa","El mapa","#1f8a70"],
 mercado:["El mercado","El mercat","#b8661c"],balanza:["La balanza","La balança","#5b6170"],barras:["Gráfico de barras","Gràfic de barres","#2a7f62"],tablas:["Las tablas","Les taules","#2f6fc8"],
 falta:["Encuentra la falta","Troba la falta","#c4407c"],silabas:["Las sílabas","Les síl·labes","#7a4fc0"],acento:["¿Dónde va el acento?","On va l'accent?","#d9472f"],tabletas:["Reto con Chromebook","Repte amb Chromebook","#4c5bd4"],ruleta:["Ruleta de la clase","Ruleta de la classe","#8a55d6"]};
J.piel=function(){
 const id=decodeURIComponent(location.pathname.split("/").pop()||"").replace(/\.html$/,""),F=J.FICHA[id],barra=document.querySelector(".barra");
 if(!F||!barra||document.querySelector(".cabj"))return;
 const ca=J.idioma()==="ca",R=document.documentElement;R.classList.add("piel");R.style.setProperty("--jc",F[2]);
 let sub="";try{if(id!=="reloj"&&id!=="ruleta"&&!J.sinTema)sub=J.nombreSet(J.config());}catch(e){}
 // la sala de Chromebook pone su propio título (Pizarritas con Chromebook, El reloj con Chromebook…)
 const cab=document.createElement("div");cab.className="cabj";cab.innerHTML=`<img src="img/juegos/${id}.webp" alt=""><b>${J.tituloPiel||(ca?F[1]:F[0])}</b>${sub?`<small>${sub}</small>`:""}`;barra.after(cab);
 const mk=document.createElement("img");mk.src=`img/juegos/${id}.webp`;mk.alt="";mk.className="pmarca";document.body.prepend(mk);
 const j=document.querySelector(".juego");if(!j)return;
 let prota=null,clave="",pend=0;
 const actualiza=()=>{
  const eqs=[...j.querySelectorAll(".equipos .eq")].filter(e=>!e.closest(".inicio,.res"));
  let a=null;if(eqs.length>1){const on=eqs.filter(e=>!e.classList.contains("fuera"));if(on.length===1)a=on[0];}
  eqs.forEach(e=>e.classList.toggle("yo",e===a));R.classList.toggle("con-prota",!!a);
  if(!a){if(prota){prota.remove();prota=null;clave="";}return;}
  const mi=a.querySelector("i"),pl=a.querySelector(".pl");if(!mi||!pl)return;
  const d=(mi.dataset.m||"").split(" "),nom=pl.textContent.split("·")[0].trim(),col=pl.style.background||F[2];
  const tu=j.querySelector(".turno"),txt=(tu&&tu.textContent.trim())||(ca?"Juguen els ":"Juegan los ")+nom;
  const k=d[0]+" "+d[1]+"|"+nom;
  if(k!==clave){clave=k;if(prota)prota.remove();
   prota=document.createElement("div");prota.className="prota";
   prota.innerHTML=`<div class="dice"><b>${ca?"Ens toca!":"¡Nos toca!"}</b><small></small></div><div class="salta"><i data-m="${d[0]} ${d[1]} feliz 280 ${d[4]||""} ${d[5]||""}"></i></div><div class="pl"></div>`;
   j.parentNode.insertBefore(prota,j);J.pinta(prota);J.son&&J.son("salto");}
  prota.style.setProperty("--pc",col);
  const sm=prota.querySelector(".dice small");if(sm.textContent!==txt)sm.textContent=txt;
  const pp=prota.querySelector(".pl");if(pp.innerHTML!==pl.innerHTML){pp.innerHTML=pl.innerHTML;pp.style.background=col;}
 };
 // 12-12 (Andrés): el texto de las respuestas, lo más grande que quepa; como mínimo, el tamaño del título si cabe
 // 12-12 (Andrés): textos de respuesta lo más grandes posible (como mínimo, el tamaño del título si cabe), dos líneas como mucho,
 // separados siempre igual de la letra y del mismo tamaño en todos los botones; si alguno no cabe, todos ocupan la fila entera
 const cabe=(b,sp,base)=>{const minH=parseFloat(getComputedStyle(b).minHeight)||b.clientHeight,alto=minH-20;
  const prueba=(fs,max)=>{sp.style.fontSize=fs+"px";const lineas=Math.round(sp.scrollHeight/(fs*1.08));return sp.scrollWidth<=sp.clientWidth+1&&sp.scrollHeight<=alto&&lineas<=max;};
  const tope=Math.min(base*2.2,minH*.6);let fs;
  for(fs=tope;fs>=base;fs-=2)if(prueba(fs,1))return fs; // mejor en una línea si sale como mínimo del tamaño del título
  for(fs=tope;fs>14;fs-=2)if(prueba(fs,2))return fs;
  return 14;};
 const grupo=(bs,spDe,css,ensancha,base)=>{if(!bs.length)return;const P=bs.map(b=>[b,spDe(b)]).filter(x=>x[1]);
  const huella=P.map(x=>x[1].textContent).join("|")+"|"+innerWidth+"|"+innerHeight+"|"+base;if(bs[0].dataset.aj===huella)return;
  P.forEach(([b,sp])=>{sp.style.cssText=css;if(ensancha)b.classList.remove("ancho");});
  let fs=Math.min(...P.map(([b,sp])=>cabe(b,sp,base)));
  if(ensancha&&fs<Math.min(base*.75,(parseFloat(getComputedStyle(bs[0]).minHeight)||80)*.3)){P.forEach(([b])=>b.classList.add("ancho"));fs=Math.min(...P.map(([b,sp])=>cabe(b,sp,base)));}
  P.forEach(([b,sp])=>{sp.style.fontSize=fs+"px";});bs[0].dataset.aj=huella;};
 const ajusta=()=>{const h1=j.querySelector(".enun h1"),base=h1?parseFloat(getComputedStyle(h1).fontSize):40;
  grupo([...j.querySelectorAll(".resp")],b=>b.querySelector(":scope>span:not(.ok)"),"flex:1 1 auto;min-width:0;display:block",!j.querySelector(".calle"),base);
  grupo([...j.querySelectorAll(".ops>div")],b=>b.querySelector(":scope>span"),"flex:1 1 auto;min-width:0;display:block",false,base);
  grupo([...j.querySelectorAll(".caja")],b=>{let t=b.querySelector(":scope>.tx");if(!t){t=document.createElement("span");t.className="tx";while(b.firstChild)t.appendChild(b.firstChild);b.appendChild(t);}return t;},"display:block;width:100%",false,base);};
 addEventListener("resize",()=>requestAnimationFrame(ajusta));
 new MutationObserver(()=>{if(!pend)pend=requestAnimationFrame(()=>{pend=0;actualiza();ajusta();});}).observe(j,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class"]});
 actualiza();
 // lo que les pasa a la mascota pequeña escondida (reacciones y bocadillos) lo hace la grande
 const enYo=el=>prota&&el&&el.closest&&el.closest(".eq.yo")?prota.querySelector(".salta i"):null;
 const r0=J.reac;J.reac=function(el,t,o){const g=enYo(el);r0(g||el,t,o);};
 const b0=J.bocadillo;J.bocadillo=function(el,txt,col,lado){const g=enYo(el);b0(g||el,txt,col,g?"der":lado);};
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>J.piel());else setTimeout(()=>J.piel(),0);
window.J=J;
})();
// textos en catalán: se cargan después de juegos.js
document.write('<script src="trad-ca.js"><\/script><script src="sonidos.js"><\/script>');

// --- Espacio del docente (12-12-2026, sin publicar) ---
// Si el docente ha entrado con su cuenta y ha elegido una clase en la entrada, al acabar cada juego
// se guarda la partida en esa clase: puntos y aciertos de cada equipo y las preguntas que más han costado.
// Nunca se envían nombres: los equipos van por color y los alumnos por número de lista.
// J.API_DOCENTES vacío = sin cuentas (los juegos funcionan igual que siempre, sin enviar nada).
// En la prueba (puerto 8791) y en el servidor de docentes de Cloudflare (rumbo-docentes.*.workers.dev) la API está en la misma dirección.
// en rumboalsaber.app/clase (GitHub Pages) la cuenta vive en el servidor de Cloudflare (12-12, Andrés: «tiene que ser posible desde la propia pagina»)
J.API_DOCENTES=window.DOCENTES_API!==undefined?window.DOCENTES_API:(location.port==="8791"||/^rumbo-docentes\./.test(location.hostname)?"/api":location.hostname==="rumboalsaber.app"?"https://rumbo-docentes.rumbo-juegos-clase.workers.dev/api":"");
J.token=function(){try{return localStorage.getItem("docentes:token")||"";}catch(e){return "";}};
J.clase=function(v){try{if(v!==undefined){if(v)localStorage.setItem("juegos:clase",JSON.stringify(v));else localStorage.removeItem("juegos:clase");}
 return JSON.parse(localStorage.getItem("juegos:clase")||"null");}catch(e){return null;}};
// si el servidor no contesta en 10 s (p. ej. bloqueos de Cloudflare en España), se da por caído en vez de esperar sin fin
J.api=function(ruta,metodo,datos){const ab=window.AbortController?new AbortController():null;if(ab)setTimeout(()=>ab.abort(),10000);return fetch(J.API_DOCENTES+ruta,{method:metodo||"GET",signal:ab&&ab.signal,
 headers:{"Content-Type":"application/json",Authorization:"Bearer "+J.token()},body:datos===undefined?undefined:JSON.stringify(datos)})
 .then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok)throw Object.assign(new Error(j.error||"Error"),{estado:r.status});return j;}));};
J.ID_EQ=["rojo","azul","verde","amarillo","morado","turquesa","naranja","rosa"];
J.idEquipo=function(i){return J.ID_EQ[i%8]+(i>=8?"-"+(Math.floor(i/8)+1):"");};
// aciertos de cada equipo en esta partida: J.anota(número de equipo, ¿ha acertado?)
J.marca=[];J.anota=function(i,ok){const m=J.marca[i]||(J.marca[i]={a:0,t:0});m.t++;if(ok)m.a++;};
J.guardaPartida=function(datos,cont){const cl=J.clase();
 if(!J.API_DOCENTES||!J.token()||!cl||J.guardaPartida.hecha)return;J.guardaPartida.hecha=true;
 const c=J.config(),a=c.set==="propias"?null:J.area(c),t=a&&c.tema!=="todos"?(a.temas.find(x=>x.id===c.tema)||{}).n:"";
 const juego=J.juegoId||(location.pathname.split("/").pop()||"").replace(/\.html$/,"");
 const nota=document.createElement("p");nota.className="guardada";nota.style.cssText="margin-top:28px;font-weight:900;font-size:18px;color:#7a4a24"; // separado del botón y en marrón en todos los juegos (Andrés, 12-12)
 J.api(`/clases/${cl.id}/partidas`,"POST",{juego,area:c.set==="propias"?"propias":c.area,tema:t||"",datos})
  .then(()=>{nota.textContent=(J.idioma()==="ca"?"✓ Desat a ":"✓ Guardado en ")+cl.nombre;})
  .catch(()=>{nota.textContent=J.idioma()==="ca"?"No s'ha pogut desar la partida":"No se ha podido guardar la partida";nota.classList.add("mal");nota.style.color="var(--suave)";})
  .finally(()=>{const d=cont&&(cont.querySelector(".bts")||cont.querySelector(".cost"));if(d)d.after(nota);});};
// para «Repetir las falladas»: la ronda nueva se guarda como otra partida
J.nuevaPartida=function(){J.marca=[];J.guardaPartida.hecha=false;};
J.datosEquipos=function(eq,costado){const equipos={};eq.forEach((e,i)=>{const m=J.marca[i]||{a:0,t:0};equipos[J.idEquipo(i)]={puntos:e.pts|0,aciertos:m.a,total:m.t};});
 return {equipos,preguntas:(costado||[]).map(q=>({texto:String(q.p).slice(0,140),aciertos:q.total-q.mal,total:q.total}))};};
// --- quién va en cada equipo, según la clase elegida (12-12, sin publicar) ---
// Los equipos vienen de la clase (números de lista). Los nombres solo existen en este aparato
// (los escribe el docente en su espacio) y nunca se envían.
J.nombresClase=function(id){try{return JSON.parse(localStorage.getItem("docentes:nombres:"+id)||"{}");}catch(e){return {};}};
J.alumnosEquipos=function(n){const cl=J.API_DOCENTES&&J.token()&&J.clase();if(!cl||!Array.isArray(cl.equipos)||cl.equipos.length!==n)return null;
 const nom=J.nombresClase(cl.id);return cl.equipos.map(l=>(l||[]).map(a=>({n:a,nom:nom[a]||""})));};
J.listaAlumnos=function(l){return `<div class="alus-eq">${l.map(a=>`<span class="al${a.nom?"":" solo"}"><b>${a.n}</b>${a.nom?String(a.nom).replace(/[<>&"]/g,""):""}</span>`).join("")}</div>`;};
// añade la lista debajo de cada mascota de la portada (.inicio .equipos .eq)
J.ponAlumnos=function(cont){const eqs=[...cont.querySelectorAll(".inicio .equipos .eq")],L=J.alumnosEquipos(eqs.length);if(!L)return;
 eqs.forEach((e,i)=>e.insertAdjacentHTML("beforeend",J.listaAlumnos(L[i])));cont.querySelector(".inicio").classList.add("con-alus");};

// --- Reloj de agujas compartido (sala de Chromebook, 12-12) ---
// J.esferaSVG(id): esfera con agujas; J.agujas(svg,h,m): coloca las agujas;
// J.relojMovil(svg,alCambiar): arrastrar con ratón o dedo; devuelve {h,m,pon(h,m),mueve(minutos)}.
J.h12=h=>((h-1+12)%12)+1;
J.esferaSVG=function(id,cls){let s=`<svg class="${cls||"esfera"}" id="${id}" viewBox="-110 -110 220 220"><circle r="104" fill="#fff" stroke="#3a2a1e" stroke-width="7"/><circle r="96" fill="none" stroke="#f3e8d6" stroke-width="4"/>`;
 for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=i%5?88:82;s+=`<line x1="${(Math.sin(a)*r1).toFixed(2)}" y1="${(-Math.cos(a)*r1).toFixed(2)}" x2="${(Math.sin(a)*92).toFixed(2)}" y2="${(-Math.cos(a)*92).toFixed(2)}" stroke="#3a2a1e" stroke-width="${i%5?1.5:3.5}" stroke-linecap="round"/>`;}
 for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;s+=`<text x="${(Math.sin(a)*68).toFixed(2)}" y="${(-Math.cos(a)*68+8).toFixed(2)}" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="900" font-size="22" fill="#2b2118">${i}</text>`;}
 return s+`<g class="ah"><line x1="0" y1="10" x2="0" y2="-48" stroke="#e8622a" stroke-width="9" stroke-linecap="round"/></g><g class="am"><line x1="0" y1="14" x2="0" y2="-78" stroke="#2b2118" stroke-width="5" stroke-linecap="round"/></g><circle r="7" fill="#2b2118"/></svg>`;};
J.agujas=function(sv,h,m){if(!sv)return;sv.querySelector(".am").setAttribute("transform",`rotate(${m*6})`);sv.querySelector(".ah").setAttribute("transform",`rotate(${((h%12)+m/60)*30})`);};
J.relojMovil=function(sv,alCambiar){const R={h:12,m:0};let cual=null,prev=0;
 const pinta=()=>{J.agujas(sv,R.h,R.m);alCambiar&&alCambiar(R);};
 R.pon=(h,m)=>{R.h=h;R.m=m;pinta();};
 R.mueve=d=>{let t=((R.h%12)*60+R.m+d)%720;if(t<0)t+=720;R.h=Math.floor(t/60)||12;R.m=t%60;pinta();J.son&&J.son("click");};
 const ang=e=>{const r=sv.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;let a=Math.atan2(x,-y)*180/Math.PI;return a<0?a+360:a;};
 const dif=(a,b)=>{const d=Math.abs(a-b)%360;return d>180?360-d:d;};
 const mover=e=>{if(!cual)return;const a=ang(e);
  if(cual==="m"){const m=Math.round(a/30)*5%60;if(prev>=45&&m<=15)R.h=J.h12(R.h+1);else if(prev<=15&&m>=45)R.h=J.h12(R.h-1);if(m!==R.m){R.m=m;J.son&&J.son("click");}prev=m;}
  else{let h=Math.round(a/30-R.m/60);h=J.h12(((h%12)+12)%12||12);if(h!==R.h){R.h=h;J.son&&J.son("click");}}
  pinta();};
 sv.style.touchAction="none";
 sv.onpointerdown=e=>{const a=ang(e),r=sv.getBoundingClientRect(),dist=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)/(r.width/2);
  cual=(dif(a,((R.h%12)+R.m/60)*30)<dif(a,R.m*6)&&dist<.62)?"h":"m";prev=R.m;sv.setPointerCapture(e.pointerId);sv.classList.add("mueve");mover(e);};
 sv.onpointermove=mover;sv.onpointerup=sv.onpointercancel=()=>{cual=null;sv.classList.remove("mueve");};
 pinta();return R;};
// frase de una hora en castellano o en catalán (en catalán solo en punto y quarts; si no hay, null)
J.fraseHora=function(h,m){const ca=J.idioma()==="ca",ES=["doce","una","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","diez","once","doce"],CA=["dotze","una","dues","tres","quatre","cinc","sis","set","vuit","nou","deu","onze","dotze"],MIN={5:"cinco",10:"diez",20:"veinte",25:"veinticinco"};
 if(!ca){if(m===0)return (h===1?"Es la una":"Son las "+ES[h])+" en punto";
  if(m<=30){const t=m===15?"cuarto":m===30?"media":MIN[m];return (h===1?"Es la una":"Son las "+ES[h])+" y "+t;}
  const s=J.h12(h+1),t=m===45?"cuarto":MIN[60-m];return (s===1?"Es la una":"Son las "+ES[s])+" menos "+t;}
 const s=J.h12(h+1),de=(s===1||s===11)?"d'"+CA[s]:"de "+CA[s];
 if(m===0)return (h===1?"És la una":"Són les "+CA[h])+" en punt";
 if(m===15)return "És un quart "+de;if(m===30)return "Són dos quarts "+de;if(m===45)return "Són tres quarts "+de;return null;};
