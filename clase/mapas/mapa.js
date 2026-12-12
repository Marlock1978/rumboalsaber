// El mapa de España para los juegos (12-12-2026): pizarra (mapa.html), sala con Chromebook (tabletas.html?juego=mapa) y alumno (tableta.html).
// Necesita mapas/mapa-espana.js (MAPA_SVG y MAPA_DATOS). Mapa: © Instituto Geográfico Nacional (CC BY 4.0).
(function(){
const CSS=`.mapaJ{position:relative;background:#dcedf3;border:4px solid var(--borde,#ead9bf);border-radius:30px;overflow:hidden;box-shadow:0 8px 0 var(--crema2,#f3e9d8);min-height:0}
.mapaJ>svg{display:block;width:100%;height:100%;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.mapaJ .mar{fill:#dcedf3}.mapaJ .vecinos path{fill:#ebe5da;stroke:#d8cebd;stroke-width:1}
.mapaJ .caja-canarias{fill:none;stroke:#9bb8c2;stroke-width:2.5;stroke-dasharray:8 6}
.mapaJ .provincias path{fill:#fbf6ee;stroke:#cdbfa8;stroke-width:.9;transition:fill .5s}
.mapaJ .comunidades path{fill:transparent;stroke:#3a2a1e;stroke-width:2.6;stroke-linejoin:round;transition:fill .5s}
.mapaJ.prov .provincias path{stroke:#8f7d66;stroke-width:1.3}
.mapaJ .t{cursor:pointer}
.mapaJ .sel{stroke:#2b2118!important;stroke-width:7!important;fill:#ffe39a!important}
.mapaJ .foco{fill:#ff6a00!important;stroke:#7a2a00!important;stroke-width:6!important} /* naranja intenso para que se distinga bien (Andrés, 12-12) */
.mapaJ .bien{stroke:#1d7a4b!important;stroke-width:7!important}
.mapaJ .gris{fill:#cfc6b8!important}
.mapaJ .etqM{font:900 30px Nunito,Arial,sans-serif;fill:#fff;paint-order:stroke;stroke:rgba(0,0,0,.5);stroke-width:5px;text-anchor:middle;dominant-baseline:middle;pointer-events:none}
.mapaJ .etqM.os{fill:#2b2118;stroke:#fff;stroke-width:6px}
.mapaJ .fuente{position:absolute;right:14px;bottom:8px;font-size:12px;color:#8a9aa0;font-weight:700;pointer-events:none}
.mapaJ .anillo{fill:none;stroke:#b24718;stroke-width:5;stroke-dasharray:10 7}
.mapaJ .municipios-bal path{fill:none;stroke:#d9ccb6;stroke-width:1;pointer-events:none}
.mapaJ .islas path{fill:#fbf6ee;fill-opacity:.82;stroke:#3a2a1e;stroke-width:3;stroke-linejoin:round;transition:fill .5s}
.mapaJ .municipios path{fill:#fbf6ee;stroke:#8f7d66;stroke-width:2.4;stroke-linejoin:round;transition:fill .5s}
.mapaJ .costa path{fill:none;stroke:#3a2a1e;stroke-width:4;stroke-linejoin:round;pointer-events:none}`;
let puesto=false;
const NS="http://www.w3.org/2000/svg";
J.MAPA_CAPA={com:"comunidades",prov:"provincias",bal:"islas",pit:"municipios"};
// niveles: com y prov (España, mapa-espana.js); bal (islas de Baleares) y pit (municipios de las Pitiusas), en mapa-baleares.js
const NIV=n=>["prov","bal","pit"].includes(n)?n:"com", ISLAS=n=>n==="bal"||n==="pit";
// lo que se juega: comunidades (17, sin Ceuta y Melilla, que en el mapa son un punto) o provincias (50)
J.mapaZonas=function(nivel){nivel=NIV(nivel);const D=MAPA_DATOS[nivel];if(ISLAS(nivel))return Object.keys(D);return Object.keys(D).filter(k=>nivel==="prov"?!["51","52"].includes(k):!["18","19"].includes(k));};
J.mapaNombre=function(nivel,id,corto){const ca=J.idioma()==="ca"?1:0,D=MAPA_DATOS[NIV(nivel)][id];return D?(corto&&D.c?D.c[ca]:D.n[ca]):"";};
// datos que se enseñan al acertar
J.mapaDato=function(nivel,id){const ca=J.idioma()==="ca",L=(e,k)=>ca?k:e,i=ca?1:0;
 if(ISLAS(NIV(nivel)))return MAPA_DATOS[NIV(nivel)][id].d[i];
 if(nivel==="prov"){const p=MAPA_DATOS.prov[id];return L("Capital: ","Capital: ")+p.cap[i]+" · "+L("Comunidad: ","Comunitat: ")+MAPA_DATOS.com[p.com].n[i];}
 const c=MAPA_DATOS.com[id],n=c.prov.length,pr=c.prov.map(p=>MAPA_DATOS.prov[p].n[i]);
 const lista=pr.length>1?pr.slice(0,-1).join(", ")+(ca?" i ":" y ")+pr[pr.length-1]:pr[0];
 return (id==="05"?L("Capitales: ","Capitals: "):L("Capital: ","Capital: "))+c.cap[i]+" · "+(n===1?L("1 provincia","1 província"):n+" "+L("provincias: ","províncies: ")+lista);};
// pinta un mapa dentro de cont. o: {nivel:"com"|"prov", toca:fn(id) (si se puede tocar), encuadre}
J.Mapa=function(cont,o){o=o||{};
 if(!puesto){document.head.insertAdjacentHTML("beforeend","<style>"+CSS+"</style>");puesto=true;}
 const nivel=NIV(o.nivel),pre={com:"c-",prov:"p-",bal:"i-",pit:"m-"}[nivel];
 cont.classList.add("mapaJ");if(nivel==="prov")cont.classList.add("prov");
 cont.innerHTML=(nivel==="bal"?MAPA_SVG_BAL:nivel==="pit"?MAPA_SVG_PIT:MAPA_SVG)+`<span class="fuente">Mapa: ${ISLAS(nivel)?"© OpenStreetMap":"© Instituto Geográfico Nacional"}</span>`;
 const svg=cont.querySelector("svg");svg.setAttribute("viewBox",o.encuadre||(ISLAS(nivel)?"0 0 1600 1150":"60 20 1540 1130"));svg.setAttribute("preserveAspectRatio","xMidYMid meet");
 const el=id=>svg.getElementById(pre+id), zonas=J.mapaZonas(nivel);
 const M={svg,nivel,el,zonas,col:{},
  color(id,c){const e=el(id);if(!e)return;this.col[id]=c;e.style.fill=c||"";},
  clase(id,cl,si){const e=el(id);if(e)e.classList.toggle(cl,si!==false);},
  limpia(cl){svg.querySelectorAll("."+cl).forEach(e=>e.classList.remove(cl));},
  centro(id){const e=el(id);if(!e)return [0,0];if(e.dataset.x)return [+e.dataset.x,+e.dataset.y];const b=e.getBBox();return [b.x+b.width/2,b.y+b.height/2];},
  etiqueta(id,txt,os){const [x,y]=this.centro(id),t=document.createElementNS(NS,"text"),e=el(id),b=e.getBBox();
   t.setAttribute("x",x);t.setAttribute("y",y+(nivel==="com"&&id==="04"?62:0));t.setAttribute("class","etqM"+(os?" os":""));t.dataset.z=id;
   if(ISLAS(nivel))t.style.fontSize=nivel==="pit"?"34px":"36px";else if(b.width*b.height<9000||nivel==="prov")t.style.fontSize=nivel==="prov"?"19px":"22px";t.textContent=txt;svg.appendChild(t);return t;},
  quitaEtiquetas(){svg.querySelectorAll(".etqM,.anillo").forEach(t=>t.remove());},
  // un anillo alrededor de una zona pequeña, para que se vea dónde está
  anillo(id){const b=el(id).getBBox();if(b.width*b.height>(nivel==="pit"?60000:6000))return;const c=document.createElementNS(NS,"circle"),[x,y]=[b.x+b.width/2,b.y+b.height/2];
   c.setAttribute("cx",x);c.setAttribute("cy",y);c.setAttribute("r",Math.max(34,Math.max(b.width,b.height)/2+16));c.setAttribute("class","anillo");svg.appendChild(c);}};
 // en las provincias se dibujan encima las líneas de las comunidades, pero sin tapar los toques
 if(!ISLAS(nivel))svg.querySelector(".comunidades").style.pointerEvents=nivel==="prov"?"none":"";
 if(nivel==="prov")svg.querySelectorAll(".comunidades path").forEach(p=>p.style.strokeWidth="2.4");
 zonas.forEach(id=>{const e=el(id);if(e)e.classList.add("t");});
 if(o.toca){
  // toque: la zona de debajo o, si cae en el mar, la más cercana (las islas son pequeñas)
  svg.addEventListener("click",ev=>{let t=ev.target.closest&&ev.target.closest("path.t");
   if(!t||!t.id.startsWith(pre)){const pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse());
    let mejor=null,dm=60;zonas.forEach(id=>{const b=el(id).getBBox(),dx=Math.max(b.x-p.x,0,p.x-b.x-b.width),dy=Math.max(b.y-p.y,0,p.y-b.y-b.height),d=Math.hypot(dx,dy);if(d<dm){dm=d;mejor=el(id);}});t=mejor;}
   if(t)o.toca(t.id.slice(2));});}
 return M;};
})();
