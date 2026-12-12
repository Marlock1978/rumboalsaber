// Motor común de los minijuegos de la app de 4.º pasados a la pizarra por equipos (12-12-2026, maqueta aprobada por Andrés: «Si programalos»).
// El mercado, La balanza, Gráfico de barras, Las tablas, Encuentra la falta, Las sílabas y ¿Dónde va el acento?
// Por turnos: el equipo al que le toca resuelve la ronda (100 puntos). Si falla o se acaba el tiempo, rebote para el siguiente (50).
// Si tampoco, se enseña la solución. Cada juego da: G = {titulo, tema, reglas, unidades, seg, rondas(), enunciado(q), pinta(q,api), solucion(q,api), costado(q), rebote(q,api)}
(function(){
const ca=J.idioma()==="ca",L=(e,k)=>ca?k:e,T=a=>Array.isArray(a)?(ca?a[1]:a[0]):a,$=id=>document.getElementById(id);
J.L=L;J.T=T;
J.mini=function(G){
 const c=J.config(),EQ=J.equiposDe(c),j=$("j"),cont=$("cont");
 J.sinTema=1;
 $("kk").textContent=T(G.titulo)+" · "+T(G.tema);
 document.head.insertAdjacentHTML("beforeend","<style>"+J.estiloResultados+"</style>");
 let PR=[],n=0,turno=0,intento=0,crono=null,costado=[],cerrada=false;
 const seg=()=>intento?Math.max(8,Math.round(G.seg*.6)):G.seg;
 function inicio(){PR=G.rondas();
  J.portada(j,T(G.titulo),T(G.reglas)+" "+L("Si el equipo acierta, gana 100 puntos. Si falla o se acaba el tiempo, el equipo siguiente puede intentarlo y gana 50.","Si l'equip encerta, guanya 100 punts. Si falla o s'acaba el temps, l'equip següent ho pot provar i en guanya 50."),
   EQ,L("Empezar","Començar")+" · "+PR.length+" "+T(G.unidades),ronda);}
 function ronda(){const q=PR[n];intento=0;cerrada=false;
  cont.textContent=L(`Ronda ${n+1} de ${PR.length}`,`Ronda ${n+1} de ${PR.length}`);
  j.innerHTML=`<div class="reloj" id="rl"></div><div class="zona"><div class="area" id="area"></div><div class="lado">
    <div class="tarj busca" id="bu">${G.enunciado(q)}</div><div class="extra" id="ex"></div><div class="msg" id="msg"></div>
    <div class="fila"><div class="turno"><span class="pt" id="pt"></span><span id="tt"></span></div></div>
    <div class="pie" id="pie"></div></div></div>${J.filaEquipos(EQ,turno)}`;
  J.pinta(j);pintaTurno();G.pinta(q,api);J.entra(j.querySelector(".lado"));J.entra($("area"),80);
  crono=J.reloj($("rl"),seg(),tiempo);}
 function tiempo(){api.mal(L("¡Se acabó el tiempo!","S'ha acabat el temps!"));}
 function pintaTurno(){const e=EQ[turno];$("pt").style.background=e.col;$("tt").textContent=J.turno(intento?"rebote":"juegan",e);
  j.querySelectorAll(".equipos .eq").forEach((x,i)=>x.classList.toggle("fuera",i!==turno));}
 const api={
  get turno(){return turno;}, get intento(){return intento;}, get cerrada(){return cerrada;},
  area:()=>$("area"), extra:()=>$("ex"), pie:()=>$("pie"),
  msg(t,cl){const m=$("msg");if(m){m.className="msg"+(cl?" "+cl:"");m.textContent=t||"";}},
  // botones de abajo: [[texto, función, secundario?], …]
  botones(lista){const p=$("pie");p.innerHTML="";lista.forEach(([t,f,s])=>{const b=document.createElement("button");b.className="bt"+(s?" sec":"");b.innerHTML=t;b.onclick=()=>{if(!cerrada)f(b);};p.appendChild(b);});},
  bien(txt){if(cerrada)return;cerrada=true;crono&&crono.parar();J.anota(turno,true);J.suma(j,EQ,turno,intento?50:100);J.purpurina&&J.purpurina(80);
   api.msg(txt||L("¡Muy bien!","Molt bé!"),"bien");const bu=$("bu");bu.classList.add("ok");G.alAcertar&&G.alAcertar(PR[n],api);cierra();},
  mal(txt){if(cerrada)return;J.son&&J.son("err");J.anota(turno,false);
   if(intento===0&&EQ.length>1){intento=1;turno=(turno+1)%EQ.length;pintaTurno();crono&&crono.parar();crono=J.reloj($("rl"),seg(),tiempo);
    api.msg((txt?txt+" ":"")+L("¡Rebote para el equipo siguiente!","Rebot per a l'equip següent!"),"mal");G.rebote&&G.rebote(PR[n],api);return;}
   cerrada=true;crono&&crono.parar();costado.push({p:G.costado(PR[n]),mal:1,total:1});
   api.msg((txt?txt+" ":"")+L("Esta es la solución:","Aquesta és la solució:"),"mal");$("bu").classList.add("no");G.solucion(PR[n],api);cierra();}
 };
 function cierra(){const p=$("pie");p.innerHTML=`<button class="bt" id="sig">${n+1<PR.length?L("Siguiente","Següent")+J.ICO.sig:L("Ver resultados","Veure resultats")}</button>`;
  $("sig").onclick=()=>{n++;turno=(turno+(intento?0:1))%EQ.length;n<PR.length?ronda():fin();};}
 function fin(){cont.textContent=L("Resultados","Resultats");J.resultados(j,EQ,costado.slice(0,4),null);}
 inicio();
};
// utilidades
J.azar=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
J.uno=a=>a[Math.floor(Math.random()*a.length)];
J.euros=c=>(c/100).toFixed(2).replace(".",",")+" €";
// opciones numéricas: la buena y tres cercanas distintas (positivas)
J.opcionesNum=function(ok,cerca){const s=new Set([ok]);J.barajar(cerca.filter(x=>x>0&&x!==ok)).forEach(x=>{if(s.size<4)s.add(x);});let k=1;while(s.size<4){s.add(ok+k);if(s.size<4&&ok-k>0)s.add(ok-k);k++;}
 const ops=J.barajar([...s]);return {ops:ops.map(String),ok:ops.indexOf(ok),v:ops};};
// cuatro respuestas en el lado: un fallo apaga esa respuesta y pasa al rebote
J.miniRespuestas=function(q,api){const ex=api.extra();ex.innerHTML=`<div class="resps" id="rs"></div>`;
 J.respuestas(ex.querySelector("#rs"),q,(i,b)=>{if(api.cerrada||b.disabled)return;
  if(i===q.ok){J.marcaBuena(ex.querySelector("#rs"),q.ok);api.bien();}else{b.disabled=true;b.classList.add("apaga");api.mal(L("No es esa.","No és aquesta."));}});
 const rs=ex.querySelector("#rs");J.ajustaResp(rs);document.fonts&&document.fonts.ready.then(()=>J.ajustaResp(rs));setTimeout(()=>J.ajustaResp(rs),700);};
// la letra de cada respuesta se ajusta para que el texto quepa entero, sin montarse con la letra A-D (pedido por Andrés)
J.ajustaResp=function(rs){if(!rs)return;const spans=[...rs.querySelectorAll(".resp>span:not(.ok)")];if(!spans.length)return;
 spans.forEach(s=>{s.style.removeProperty("font-size");s.style.whiteSpace="nowrap";});
 let px=Math.min(...spans.map(s=>parseFloat(getComputedStyle(s).fontSize)));
 const cabe=()=>spans.every(s=>{const b=s.parentElement,cs=getComputedStyle(b),hueco=b.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-4;const r=document.createRange();r.selectNodeContents(s);return r.getBoundingClientRect().width<=hueco;});
 const pon=v=>spans.forEach(s=>s.style.setProperty("font-size",v+"px","important"));pon(px);
 while(px>14&&!cabe()){px-=1;pon(px);}
 if(!cabe())spans.forEach(s=>{s.style.whiteSpace="normal";});};
addEventListener("resize",()=>document.querySelectorAll(".lado .resps").forEach(J.ajustaResp));
J.miniSolucionRespuestas=function(q,api){const rs=api.extra().querySelector("#rs");if(rs)J.marcaBuena(rs,q.ok);};
})();
