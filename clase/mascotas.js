/* Mascotas de «Juegos de clase»: dibujadas con código (SVG), así cada alumno
   o equipo puede cambiar la FORMA, el COLOR y la CARA.
   MASCOTA(forma, color, cara, tamaño) -> texto SVG
   formas: nube, bola, gelatina, estrella, malvavisco, gema, gota, brote
   caras:  feliz, pensando, acierto, super, oh, nervioso, triste                         */
(function(){
let N=0;
const COLORES={blanco:"#f3f4f8",coral:"#f0644f",naranja:"#f59a3a",amarillo:"#f7cf3d",verde:"#5cc46a",
  turquesa:"#35c2c4",azul:"#3f86e6",morado:"#9a6ae0",rosa:"#f27fb0",
  // más colores para cuando hay muchos equipos o jugadores (Andrés, 12-12)
  lima:"#a8d13a",cielo:"#7cc8f4",chocolate:"#a06a44",granate:"#b83a4e",menta:"#7edcb6",lavanda:"#c4a8f2",melocoton:"#ffb187",pizarra:"#6e7f9c"};
function hx(c){c=c.replace("#","");return[0,2,4].map(i=>parseInt(c.substr(i,2),16));}
function mez(c,o,t){const a=hx(c),b=hx(o);return"#"+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,"0")).join("");}
function estrella(R,r,n,rot){let p=[];for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,q=i%2?r:R;p.push((Math.cos(a)*q).toFixed(1)+","+(Math.sin(a)*q).toFixed(1));}return p.join(" ");}
if(typeof window!=="undefined")window.ESTRELLA=estrella;
const CUERPO={
 nube:f=>[[0,-10,25],[-21,2,19],[21,2,19],[-14,17,19],[14,17,19],[0,12,24],[-27,16,12],[27,16,12]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${f}"/>`).join(""),
 bola:f=>`<circle cx="0" cy="4" r="36" fill="${f}"/>`,
 gelatina:f=>`<path fill="${f}" d="M0,-34 C24,-34 37,-14 37,8 L37,30 Q31,38 25,31 Q19,38 12,31 Q6,38 0,31 Q-6,38 -12,31 Q-19,38 -25,31 Q-31,38 -37,30 L-37,8 C-37,-14 -24,-34 0,-34Z"/>`,
 estrella:f=>`<polygon points="${estrella(38,19,5,-Math.PI/2)}" transform="translate(0,6)" fill="${f}" stroke="${f}" stroke-width="12" stroke-linejoin="round"/>`,
 malvavisco:f=>`<rect x="-33" y="-30" width="66" height="68" rx="22" fill="${f}"/>`,
 gema:f=>`<polygon points="${estrella(36,36,3,-Math.PI/2)}" transform="translate(0,5)" fill="${f}" stroke="${f}" stroke-width="10" stroke-linejoin="round"/>`,
 gota:f=>`<path fill="${f}" d="M0,-40 C12,-22 38,-4 38,16 C38,32 22,40 0,40 C-22,40 -38,32 -38,16 C-38,-4 -12,-22 0,-40Z"/>`,
 brote:f=>`<path d="M0,-26 C-4,-40 -22,-48 -32,-40 C-26,-28 -12,-24 0,-26Z" fill="#6bbf59"/><path d="M0,-26 C4,-42 24,-50 34,-42 C28,-28 12,-24 0,-26Z" fill="#7fd06a"/><path d="M0,-28 L0,-18" stroke="#4f9a44" stroke-width="3"/><ellipse cx="0" cy="10" rx="34" ry="31" fill="${f}"/>`
};
// la gema y la estrella llevan la cara un poco más arriba
const CARA_Y={estrella:4,gema:6,brote:8,gelatina:2,malvavisco:2,nube:6,bola:4,gota:14};
const OSC="#3a2418";
// ojos grandes con brillo; dx/dy mueven la pupila
// TIPOS DE OJOS (11-12, Andrés: «diferentes tipos de ojos para elegir», ideas de sus emojis de muestra)
let OJOS="brillo";
const TIPOS_OJOS={brillo:"Brillantes",punto:"Puntitos",grande:"Grandes"}; // 11-12: Andrés deja solo estos tres
let CARA="feliz",NC=0;
// Puntitos expresivos (Andrés, 11-12): el párpado recorta la cápsula por arriba, recto (sueño) o en ángulo (pensar, pena).
// [corte en el borde izquierdo, corte en el borde derecho] en fracción de la altura; ojo izquierdo (x<0) y derecho.
const PARPADO={pensando:{i:[.08,.36],d:[0,0],ki:.9,kd:1.18},triste:{i:[.3,0],d:[0,.3],dy:3},aburrido:{i:[.55,.55],d:[.55,.55]},nervioso:{i:[0,0],d:[0,0],ki:1.25,kd:1.25,w:.75},silba:{i:[.35,.35],d:[.35,.35]},resopla:{i:[0,.32],d:[.32,0]},guino:{i:[0,0],d:[0,0],ki:1.12}};
function capsula(x,y,k,c,P){P=P||{};k=k*((x<0?P.ki:P.kd)||1);const w=4.3*k*(P.w||1),h=16*k,t=y-h/2+(P.dy||0);const r=`<rect x="${x-w}" y="${t}" width="${2*w}" height="${h}" rx="${w}" fill="${OSC}"`;
 if(!c||(!c[0]&&!c[1]))return r+"/>";const id="pp"+(++NC);
 return`<clipPath id="${id}"><polygon points="${x-w-1},${t+c[0]*h} ${x+w+1},${t+c[1]*h} ${x+w+1},${t+h+1} ${x-w-1},${t+h+1}"/></clipPath>`+r+` clip-path="url(#${id})"/>`;}

function ojo(x,y,k){return`<g class="oj">`+ojo0(x,y,k)+`</g>`;}
function ojo0(x,y,k){k=k||1;
 if(OJOS==="punto"){const P=PARPADO[CARA]||{};return capsula(x,y,CARA==="nervioso"?1:k,x<0?P.i:P.d,P);}
 if(OJOS==="grande") return`<ellipse cx="${x}" cy="${y}" rx="${8.2*k}" ry="${9.6*k}" fill="${OSC}"/><circle cx="${x+2.8*k}" cy="${y-3.4*k}" r="${3.7*k}" fill="#fff"/><circle cx="${x-3*k}" cy="${y+3.4*k}" r="${1.9*k}" fill="#fff"/><circle cx="${x+3.6*k}" cy="${y+3.2*k}" r="${1*k}" fill="#fff"/>`;
 if(OJOS==="brillo") k*=.85; // 11-12: algo más pequeños, para distinguirlos de los grandes
 return`<ellipse cx="${x}" cy="${y}" rx="${6.4*k}" ry="${7.6*k}" fill="${OSC}"/><circle cx="${x+2.2*k}" cy="${y-3*k}" r="${2.6*k}" fill="#fff"/><circle cx="${x-2*k}" cy="${y+3*k}" r="${1.1*k}" fill="#fff" opacity=".8"/>`;}

// ojos de la cara «super» (Andrés 11-12): NO son adornos, no desaparecen. Tres estilos para comparar:
// "plano" (el de antes), "perfil" (estrella con perfil oscuro y brillo, como el emoji de referencia) y "gafas" (gafas de sol de pro).
var OJO_SUPER="gafas";
function ojosSuper(y){
 if(OJO_SUPER==="gafas"){ // gafas de sol anchas de una pieza (referencia de Andrés, 11-12), negras, con cejas y brillo
  const Y=y-1;
  return `<path d="M-15,${Y-15} Q-9,${Y-19.5} -3,${Y-16.5}" stroke="#141519" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M5,${Y-18} Q11,${Y-21} 17,${Y-16}" stroke="#141519" stroke-width="2.8" fill="none" stroke-linecap="round"/>`+
   `<path d="M-28,${Y-9} Q-28,${Y-10.5} -26.5,${Y-10.5} Q0,${Y-11.5} 26.5,${Y-10.5} Q28,${Y-10.5} 28,${Y-9} L28,${Y-6.5} Q28,${Y-5} 26.5,${Y-5} L25.5,${Y-5} Q24,${Y+8.5} 13.5,${Y+8.5} Q5.5,${Y+8.5} 3.8,${Y-1.5} Q2.8,${Y-4.2} 0,${Y-4.2} Q-2.8,${Y-4.2} -3.8,${Y-1.5} Q-5.5,${Y+8.5} -13.5,${Y+8.5} Q-24,${Y+8.5} -25.5,${Y-5} L-26.5,${Y-5} Q-28,${Y-5} -28,${Y-6.5}Z" fill="#141519"/>`+
   `<path d="M-21,${Y+3} L-15,${Y-5}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".5"/><path d="M-17,${Y+4.5} L-13.5,${Y-0.5}" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".35"/>`+
   `<path d="M8,${Y+3} L14,${Y-5}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>`+
   `<g transform="translate(20,${Y-4.5})"><polygon class="brillo-gafa" points="${estrella(4.6,1.1,4,-Math.PI/2)}" fill="#fff"/></g>`;}
 if(OJO_SUPER==="perfil"){
  const E=x=>`<g transform="translate(${x*1.08},${y-1.5})"><polygon points="${estrella(12.8,6.2,5,-Math.PI/2)}" fill="url(#estOjoG)" stroke="#7a3f05" stroke-width="2.6" stroke-linejoin="round"/>`+
   `<polygon points="${estrella(7.4,3.5,5,-Math.PI/2)}" transform="translate(-1.6,-1.9)" fill="#fffbe0" opacity=".55"/><circle cx="-3.2" cy="-4.2" r="1.5" fill="#fff"/></g>`;
  return `<defs><linearGradient id="estOjoG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a6"/><stop offset=".55" stop-color="#ffd23f"/><stop offset="1" stop-color="#f4a311"/></linearGradient></defs>`+E(-12)+E(12);}
 const E0=(x)=>`<g transform="translate(${x},${y})"><polygon points="${estrella(8.5,8.5*.45,5,-Math.PI/2)}" fill="#ffd23f" stroke="#ffd23f" stroke-width="2.1" stroke-linejoin="round"/></g>`;
 return E0(-12)+E0(12);}
function est(x,y,r,c){return`<g transform="translate(${x},${y})"><polygon class="deco" points="${estrella(r,r*.45,5,-Math.PI/2)}" fill="${c}" stroke="${c}" stroke-width="${r*.25}" stroke-linejoin="round"/></g>`;}
const S=`stroke="${OSC}" stroke-width="3.2" stroke-linecap="round" fill="none"`;
function mej(y,o){return`<ellipse cx="-20" cy="${y+10}" rx="6" ry="3.8" fill="#ff6f8e" opacity="${o||.5}"/><ellipse cx="20" cy="${y+10}" rx="6" ry="3.8" fill="#ff6f8e" opacity="${o||.5}"/>`;}

// MATERIAL: vinilo (mate) o cristal (transparente con brillo). El metal se quitó: Andrés, 11-12, «quita la opción de metal».
function DEF(mat,id,c,cl,os){
 if(mat==="cristal") return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="4" r="44"><stop offset="0" stop-color="${cl}" stop-opacity=".35"/><stop offset=".6" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${os}" stop-opacity=".9"/></radialGradient>`;
 return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="-14" cy="-20" r="72"><stop offset="0" stop-color="${cl}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${os}"/></radialGradient>`;
}
function BRILLO(mat){

 if(mat==="cristal") return `<ellipse cx="-14" cy="-16" rx="12" ry="6.5" transform="rotate(-30 -14 -16)" fill="#fff" opacity=".85"/><circle cx="-26" cy="-2" r="2.6" fill="#fff" opacity=".9"/><path d="M18,24 Q26,18 28,8" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".6"/>`+est(24,-24,4,"#fff");
 return `<ellipse cx="-15" cy="-14" rx="9" ry="5.5" transform="rotate(-25 -15 -14)" fill="#fff" opacity=".45"/>`;
}
// cada cara: brazos (x,y,giro), postura del cuerpo y dibujo de la cara
const CARAS={
 feliz:{b:[[-37,18,-25],[37,18,25]],t:"",c:y=>ojo(-12,y)+ojo(12,y)+`<path d="M-15,${y-13} Q-11,${y-16} -7,${y-13}" ${S}/><path d="M7,${y-13} Q11,${y-16} 15,${y-13}" ${S}/><g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-9,${y+11} Q0,${y+20} 9,${y+11}" ${S}/></g>`},
 pensando:{b:[[-37,20,-20],[10,30,-70]],t:"rotate(-5)",c:y=>ojo(-9,y-1,.92)+ojo(15,y-1,.92)+
   `<path d="M-16,${y-14} L-6,${y-12}" ${S}/><path d="M8,${y-17} Q13,${y-20} 18,${y-15}" ${S}/><g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-6,${y+13} L8,${y+13}" ${S}/></g>`+
   `<circle class="deco" cx="30" cy="${y-24}" r="3" fill="${OSC}" opacity=".3"/><circle class="deco" cx="37" cy="${y-33}" r="4.2" fill="${OSC}" opacity=".3"/><text class="deco" x="44" y="${y-40}" font-family="Fraunces,Georgia,serif" font-weight="900" font-size="22" fill="${OSC}" opacity=".55">?</text>`},
 acierto:{b:[[-34,-22,35],[34,-22,-35]],t:"translate(0,-1) scale(.99,1.015)",sh:.95,c:y=>mej(y,.7)+`<path d="M-18,${y+1} Q-12,${y-9} -6,${y+1}" ${S}/><path d="M6,${y+1} Q12,${y-9} 18,${y+1}" ${S}/><path d="M-17,${y-12} Q-12,${y-17} -7,${y-13}" ${S}/><path d="M7,${y-13} Q12,${y-17} 17,${y-12}" ${S}/>`+
   `<g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-13,${y+7} Q0,${y+31} 13,${y+7} Z" fill="${OSC}"/><path d="M-7,${y+18} Q0,${y+26} 7,${y+18} Q0,${y+14} -7,${y+18}Z" fill="#ff6b7d"/><path d="M-10,${y+8} L10,${y+8}" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`},
 super:{b:[[-30,-30,50],[30,-30,-50]],t:"translate(0,-1.5) scale(.985,1.02)",sh:.92,c:y=>mej(y,.7)+ojosSuper(y)+`<g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-12,${y+8} Q0,${y+30} 12,${y+8} Z" fill="${OSC}"/><path d="M-6,${y+18} Q0,${y+25} 6,${y+18} Q0,${y+14} -6,${y+18}Z" fill="#ff6b7d"/></g>`+
   est(-40,-38,6,"#ffd23f")+est(42,-30,5,"#ffb703")+est(-44,6,4,"#ffb703")+est(46,10,4.5,"#ffd23f")},
 oh:{b:[[-22,18,25],[22,18,-25]],t:"scale(.97,1.05)",c:y=>`<ellipse cx="-12" cy="${y-1}" rx="7.4" ry="8.8" fill="#fff"/><ellipse cx="12" cy="${y-1}" rx="7.4" ry="8.8" fill="#fff"/><circle cx="-12" cy="${y}" r="3.6" fill="${OSC}"/><circle cx="12" cy="${y}" r="3.6" fill="${OSC}"/>`+
   `<path d="M-19,${y-16} Q-12,${y-22} -5,${y-17}" ${S}/><path d="M5,${y-17} Q12,${y-22} 19,${y-16}" ${S}/><g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><ellipse cx="0" cy="${y+16}" rx="6.5" ry="8.5" fill="${OSC}"/></g>`},
 nervioso:{b:[],t:"",c:y=>ojo(-12,y,.75)+ojo(12,y,.75)+`<path d="M-17,${y-12} L-7,${y-15}" ${S}/><path d="M7,${y-15} L17,${y-12}" ${S}/><g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-11,${y+14} l4,-3 l4,3 l4,-3 l4,3 l4,-3" ${S}/></g>`},
 triste:{b:[[-35,30,-8],[35,30,8]],t:"translate(0,1) scale(1.02,.98)",sh:1.04,c:y=>ojo(-12,y+2)+ojo(12,y+2)+`<path d="M-18,${y-9} L-7,${y-14}" ${S}/><path d="M7,${y-14} L18,${y-9}" ${S}/><g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-9,${y+19} Q0,${y+11} 9,${y+19}" ${S}/></g>`}
};

// ---- caras extra (reacciones y premios) ----
function cerr(x,y,arr){return`<path d="M${x-7},${y} Q${x},${y+(arr?-7:6)} ${x+7},${y}" ${S}/>`;}            // ojo cerrado: ︶ o ^
function medio(x,y){return`<g class="oj">`+medio0(x,y)+`</g>`;}
function medio0(x,y){if(OJOS==="punto")return capsula(x,y,1,[.55,.55]);return`<path d="M${x-6.6},${y-1} A6.6,7.4 0 0 0 ${x+6.6},${y-1} Z" fill="${OSC}"/><path d="M${x-8},${y-1.5} L${x+8},${y-1.5}" ${S}/><circle cx="${x+2.6}" cy="${y+2.2}" r="1.6" fill="#fff"/>`;}
function grande(x,y){return`<g class="oj">`+grande0(x,y)+`</g>`;}
function grande0(x,y){return`<ellipse cx="${x}" cy="${y}" rx="8" ry="9.4" fill="${OSC}"/><circle cx="${x+2.6}" cy="${y-3.4}" r="3.6" fill="#fff"/><circle cx="${x-2.8}" cy="${y+3.2}" r="1.8" fill="#fff"/><circle cx="${x+3.6}" cy="${y+3}" r="1" fill="#fff"/>`;}
function cor(x,y,r,c){return`<path transform="translate(${x},${y}) scale(${r/10})" d="M0,6 C-12,-2 -8,-12 0,-6 C8,-12 12,-2 0,6Z" fill="${c||"#ff4d6d"}"/>`;}
function nube2(x,y,k){return[[0,0,6],[-6,2,4.5],[6,2,4.5],[0,4,5]].map(c=>`<circle class="deco" cx="${x+c[0]*k}" cy="${y+c[1]*k}" r="${c[2]*k}" fill="#fff" stroke="#d9dde6" stroke-width=".8"/>`).join("");}
function confeti(){return[[-40,-40,"#ff6b6b",20],[38,-44,"#4dabf7",-30],[-46,-8,"#ffd43b",45],[44,-6,"#69db7c",10],[30,-52,"#cc5de8",60],[-30,-54,"#ffa94d",-20]].map(([x,y,c,r])=>`<g transform="rotate(${r} ${x} ${y})"><rect class="deco" x="${x}" y="${y}" width="6" height="3.4" rx="1" fill="${c}"/></g>`).join("");}
const B0=[[-37,18,-25],[37,18,25]];
Object.assign(CARAS,{
 aburrido:{b:[[-36,24,-10],[36,24,10]],t:"scale(1.03,.97)",c:y=>medio(-12,y+1)+medio(12,y+1)+`<path d="M-17,${y-12} L-7,${y-11}" ${S}/><path d="M7,${y-11} L17,${y-12}" ${S}/><g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-7,${y+15} L8,${y+12}" ${S}/></g>`},
 bostezo:{b:[[-37,20,-20],[6,y=>0,0]],t:"scale(.97,1.04)",mano:true,c:y=>cerr(-12,y,0)+cerr(12,y,0)+`<path d="M-17,${y-12} Q-12,${y-15} -7,${y-12}" ${S}/><path d="M7,${y-12} Q12,${y-15} 17,${y-12}" ${S}/><g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><ellipse cx="0" cy="${y+16}" rx="7.5" ry="9.5" fill="${OSC}"/><ellipse cx="0" cy="${y+21}" rx="4.6" ry="3.4" fill="#ff6b7d"/></g>`},
 dormido:{b:[[-36,26,-10],[36,26,10]],t:"translate(0,1) scale(1.02,.98)",sh:1.04,c:y=>cerr(-12,y+1,0)+cerr(12,y+1,0)+`<ellipse cx="2" cy="${y+15}" rx="4" ry="3.4" fill="${OSC}"/>`+
   `<text class="deco" x="24" y="-26" font-family="Nunito,Arial" font-weight="900" font-size="16" fill="#4dabf7" stroke="#1c7ed6" stroke-width=".8">z</text><text class="deco" x="34" y="-38" font-family="Nunito,Arial" font-weight="900" font-size="12" fill="#4dabf7" stroke="#1c7ed6" stroke-width=".7">z</text><text class="deco" x="42" y="-48" font-family="Nunito,Arial" font-weight="900" font-size="9" fill="#4dabf7">z</text>`},
 resopla:{b:[[-36,22,-35],[36,22,35]],t:"scale(1.04,.97)",c:y=>`<path d="M-19,${y-12} L-6,${y-6}" ${S}/><path d="M19,${y-12} L6,${y-6}" ${S}/>`+cerr(-12,y+1,1)+cerr(12,y+1,1)+`<g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-7,${y+16} Q0,${y+11} 7,${y+16}" ${S}/></g>`+nube2(-30,y+12,1.1)+nube2(30,y+12,1.1)},
 guino:{b:B0,c:y=>ojo(-12,y)+cerr(12,y,1)+`<path d="M-15,${y-13} Q-11,${y-16} -7,${y-13}" ${S}/><path d="M7,${y-11} Q12,${y-15} 17,${y-12}" ${S}/><g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-9,${y+11} Q1,${y+20} 10,${y+10}" ${S}/></g>`},
 verguenza:{b:[[-22,22,30],[22,22,-30]],t:"scale(.98,1.02)",mano:true,c:y=>`<ellipse cx="-19" cy="${y+8}" rx="8.5" ry="5" fill="#ff5c7c" opacity=".65"/><ellipse cx="19" cy="${y+8}" rx="8.5" ry="5" fill="#ff5c7c" opacity=".65"/>`+cerr(-12,y,1)+cerr(12,y,1)+`<path d="M-5,${y+13} Q0,${y+17} 5,${y+13}" ${S}/>`},
 suplica:{b:[[-20,24,25],[20,24,-25]],mano:true,c:y=>grande(-12,y)+grande(12,y)+`<path d="M-18,${y-13} Q-12,${y-17} -6,${y-15}" ${S}/><path d="M6,${y-15} Q12,${y-17} 18,${y-13}" ${S}/><path d="M-5,${y+15} Q0,${y+12} 5,${y+15}" ${S}/>`},
 silba:{b:B0,c:y=>ojo(-12,y)+ojo(12,y)+`<path d="M-16,${y-14} Q-11,${y-18} -6,${y-14}" ${S}/><path d="M6,${y-13} Q11,${y-17} 16,${y-13}" ${S}/><ellipse cx="6" cy="${y+14}" rx="3.6" ry="3" fill="none" stroke="${OSC}" stroke-width="3"/>`+
   `<text class="deco" x="16" y="${y+14}" font-size="13" font-weight="900" fill="${OSC}">♪</text><text class="deco" x="26" y="${y+4}" font-size="11" font-weight="900" fill="${OSC}">♫</text>`},
 lengua:{b:[[-34,-14,40],[37,18,25]],t:"rotate(-4)",c:y=>cerr(-12,y,1)+grande(12,y-1)+`<path d="M-16,${y-13} Q-11,${y-16} -6,${y-13}" ${S}/><path d="M6,${y-16} Q12,${y-20} 18,${y-15}" ${S}/>`+
   `<g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-11,${y+9} Q0,${y+22} 11,${y+9} Z" fill="${OSC}"/><path d="M-3,${y+14} Q-3,${y+28} 4,${y+27} Q10,${y+26} 8,${y+14}Z" fill="#ff6b7d" stroke="#d6455a" stroke-width="1"/><path d="M-9,${y+10} L9,${y+10}" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g>`},
 angel:{b:[[-37,18,-25],[37,18,25]],c:y=>`<ellipse cx="0" cy="-50" rx="20" ry="5.5" fill="none" stroke="#ffd23f" stroke-width="4"/><ellipse cx="0" cy="-50" rx="20" ry="5.5" fill="none" stroke="#fff" stroke-width="1.2" opacity=".7"/>`+grande(-12,y)+grande(12,y)+`<g transform="translate(0,${y+12}) scale(.7) translate(0,${-y-12})"><path d="M-9,${y+12} Q0,${y+20} 9,${y+12}" ${S}/></g>`},
 fiesta:{b:[[-34,-14,40],[37,18,25]],c:y=>confeti()+`<g transform="rotate(-18 -4 -40)"><path d="M-14,-34 L-4,-64 L8,-34 Z" fill="#9a6ae0"/><path d="M-11,-42 L5,-42 M-8,-50 L2,-50 M-6,-57 L0,-57" stroke="#ffd23f" stroke-width="3"/><circle cx="-4" cy="-65" r="4" fill="#ff6b6b"/></g>`+
   mej(y,.6)+cerr(-12,y,1)+cerr(12,y,1)+`<path d="M-2,${y+11} q4,2 0,4 q4,2 0,4" ${S}/><path d="M4,${y+15} L24,${y+15}" stroke="#4dabf7" stroke-width="5" stroke-linecap="round"/><path d="M4,${y+15} L24,${y+15}" stroke="#fff" stroke-width="5" stroke-dasharray="3 4"/><circle cx="28" cy="${y+12}" r="4.5" fill="none" stroke="#4dabf7" stroke-width="3"/>`},
 beso:{b:B0,c:y=>mej(y,.7)+ojo(-12,y)+cerr(12,y,1)+`<path d="M-16,${y-13} Q-11,${y-16} -6,${y-13}" ${S}/><path d="M7,${y-12} Q12,${y-16} 17,${y-12}" ${S}/><path d="M0,${y+10} q5,2 0,4 q5,2 0,4" ${S}/>`+cor(16,y+18,9)}
});
// manos delante de la cara
CARAS.bostezo.b=[[-37,20,-20],["Y",22,-10]];

// los brazos del nervioso van delante de la boca
CARAS.nervioso.b=[[-12,0,15],[12,0,-15]];
// «Puntitos» va sin cejas (Andrés, 11-12): se quitan los trazos que quedan por encima de los ojos
function sinCejas(h,y){return h.replace(/<path d="M(-?[\d.]+),(-?[\d.]+)[^"]*" stroke="[^"]*" stroke-width="3.2"[^>]*\/>/g,(m,x,yy)=>(+yy<y-7&&Math.abs(+x)<=24)?"":m);}

// ---- MOVIMIENTO (11-12, «luego animalos»): respiran, parpadean, saltan al acertar, tiemblan con nervios ----
const MOV={acierto:"salta",super:"salta",fiesta:"salta",nervioso:"tiembla",oh:"tiembla",resopla:"tiembla",triste:"decae",dormido:"duerme",bostezo:"duerme",aburrido:"duerme",pensando:"balancea"};
const MASC_CSS=`.masc .an{transform-box:fill-box;transform-origin:50% 100%}
.masc{overflow:visible}
.masc .salto{transform-box:fill-box;transform-origin:50% 100%}
.masc .sombra{transform-box:fill-box;transform-origin:50% 50%}
.masc .cara{transform-box:view-box;transform-origin:0 0}
.masc .deco{transform-box:fill-box;transform-origin:50% 50%;opacity:0;animation:mDeco var(--du,2.6s) linear var(--dl,0s) infinite both}
.masc .chis{opacity:0;animation:mChis var(--du,2.6s) linear var(--dl,0s) infinite both}
/* los adornos nacen con un «pop», flotan hacia fuera y revientan en chispitas; luego vuelven a nacer */
@keyframes mDeco{
 0%{opacity:0;transform:translate(calc(var(--dx,0)*-6px),calc(var(--dy,0)*-6px)) scale(0) rotate(-25deg);animation-timing-function:cubic-bezier(.16,1,.3,1)}
 14%{opacity:1;transform:translate(0,0) scale(1.28) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}
 22%{transform:translate(0,0) scale(1) rotate(0)}
 40%{transform:translate(calc(var(--dx,0)*1px),calc(var(--dy,0)*1px - 1px)) scale(1.06) rotate(-5deg)}
 58%{opacity:1;transform:translate(calc(var(--dx,0)*2.5px),calc(var(--dy,0)*2.5px)) scale(1) rotate(4deg);animation-timing-function:cubic-bezier(.55,0,.85,.36)}
 66%{opacity:1;transform:translate(calc(var(--dx,0)*3px),calc(var(--dy,0)*3px)) scale(1.45) rotate(0)}
 70%,100%{opacity:0;transform:translate(calc(var(--dx,0)*3px),calc(var(--dy,0)*3px)) scale(1.7) rotate(0)}}
@keyframes mBrG{0%,62%,100%{transform:scale(0) rotate(0);opacity:0}70%{transform:scale(1.3) rotate(12deg);opacity:1}80%{transform:scale(0) rotate(30deg);opacity:0}}
.masc .brillo-gafa{transform-box:fill-box;transform-origin:50% 50%;animation:mBrG 2.6s ease-in-out infinite}
/* vida en reposo: de vez en cuando mira a un lado y al otro (la cara se desliza como en 3D) */
.masc .an-respira .cara,.masc .an-balancea .cara{animation:mMira var(--mu,8s) cubic-bezier(.45,0,.2,1) var(--ml,0s) infinite}
@keyframes mMira{0%,52%{transform:translate(0,0) scale(1,1)}57%,66%{transform:translate(-7px,.5px) scale(.9,1)}71%,80%{transform:translate(7px,.5px) scale(.9,1)}86%,100%{transform:translate(0,0) scale(1,1)}}
@keyframes mChis{
 0%,65%{opacity:0;transform:translate(0,0) scale(.4)}
 67%{opacity:1;transform:translate(calc(var(--ax)*.3px),calc(var(--ay)*.3px)) scale(1.2);animation-timing-function:cubic-bezier(.16,1,.3,1)}
 84%{opacity:0;transform:translate(calc(var(--ax)*1px),calc(var(--ay)*1px)) scale(.3)}
 100%{opacity:0}}
.masc .an-respira{animation:mResp 2.8s ease-in-out infinite}
.masc .an-duerme{animation:mResp 4.2s ease-in-out infinite}
.masc .an-salta{animation:mSalta 1.05s cubic-bezier(.3,0,.4,1) infinite}
.masc .an-tiembla{animation:mTiem .32s linear infinite}
.masc .an-decae{animation:mDecae 3.4s ease-in-out infinite}
.masc .an-balancea{animation:mBal 3s ease-in-out infinite}
.masc .oj{transform-box:fill-box;transform-origin:50% 50%;animation:mParp 4.6s infinite}
.masc .an-duerme .oj{animation:none}
@keyframes mResp{0%,100%{transform:scale(1,1)}50%{transform:scale(1.035,.965)}}
@keyframes mSalta{0%{transform:translateY(0) scale(1.08,.9)}18%{transform:translateY(0) scale(.94,1.08)}45%{transform:translateY(-16%) scale(.97,1.04)}72%{transform:translateY(0) scale(1.1,.88)}86%{transform:scale(.98,1.03)}100%{transform:translateY(0) scale(1.08,.9)}}
@keyframes mTiem{0%,100%{transform:translateX(0)}25%{transform:translateX(-2.5%) rotate(-1.5deg)}75%{transform:translateX(2.5%) rotate(1.5deg)}}
@keyframes mDecae{0%,100%{transform:scale(1.02,.98)}50%{transform:scale(1.07,.92)}}
@keyframes mBal{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes mParp{0%,91%,97%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}
@media (prefers-reduced-motion:reduce){.masc .an,.masc .oj,.masc .deco,.masc .chis,.masc .cara{animation:none!important}.masc .deco{opacity:1}}`;
window.MASCOTA=function(forma,color,t,tam,mat,ojos){OJOS=TIPOS_OJOS[ojos]?ojos:"brillo";CARA=t;
 const c=COLORES[color]||color||COLORES.blanco, id="m"+(++N), C=CARAS[t]||CARAS.feliz;
 const cl=mez(c,"#ffffff",.55), os=mez(c,"#1a1230",.28), f=`url(#${id})`, y=CARA_Y[forma]||4;
 const br=C.b.map(([x,by,r])=>{const yy=t==="nervioso"?y+22:(x==="Y"?y+18:by),xx=x==="Y"?8:x;return[xx,yy,r];}).map(([x,yy,r])=>`<ellipse cx="${x}" cy="${yy}" rx="${C.mano?8.5:7.5}" ry="${C.mano?12:10.5}" transform="rotate(${r} ${x} ${yy})" fill="${f}" stroke="${os}" stroke-opacity=".6" stroke-width="1.8"/>`).join("");
 const SIN_MANOS=true; // 11-12: bocas al 70 % y coloretes solo al emocionarse (acierto, súper, fiesta, beso, vergüenza)
 const _x=0; // Andrés (11-12): «las manos no me gustan, quitalas»
 const delante=t==="oh"||t==="nervioso"||t==="pensando"||C.mano;
 return `<svg viewBox="-56 -60 112 112" width="${tam||120}" height="${tam||120}" class="masc">
 <defs>${DEF(mat,id,c,cl,os)}</defs>
 <g class="sombra"><ellipse cx="0" cy="45" rx="${30*(C.sh||1)}" ry="5" fill="${mat==="cristal"?c:"#000"}" opacity="${mat==="cristal"?.25:.12}"/></g>
 <g class="salto"><g class="an an-${MOV[t]||"respira"}" style="animation-delay:-${(N*0.37)%3}s"><g transform="${C.t||""}">${delante||SIN_MANOS?"":br}<g ${mat==="cristal"?`stroke="#fff" stroke-opacity=".75" stroke-width="1.6"`:""}>${(CUERPO[forma]||CUERPO.bola)(f)}</g>
 ${BRILLO(mat)}
 <g class="cara">${OJOS==="punto"?sinCejas(C.c(y),y):C.c(y)}</g>${delante&&!SIN_MANOS?br:""}</g></g></g></svg>`;
};
window.MASCOTA.formas=Object.keys(CUERPO);
window.MASCOTA.colores=COLORES;
window.MASCOTA.ojosSuper=function(v){if(v)OJO_SUPER=v;return OJO_SUPER;};
// pinta todo <i data-m="forma color cara tamaño">
window.MASCOTA.ojos=TIPOS_OJOS;
window.MASCOTA.pintar=function(raiz){if(typeof document!=="undefined"&&!document.getElementById("masc-css")){const st=document.createElement("style");st.id="masc-css";st.textContent=MASC_CSS;document.head.appendChild(st);}(raiz||document).querySelectorAll("[data-m]").forEach(e=>{const a=e.dataset.m.split(" ");e.innerHTML=MASCOTA(a[0],a[1],a[2],+a[3]||undefined,a[4],a[5]);});window.MASCOTA.decorar(raiz);};
// prepara los adornos de una mascota ya pintada: cada uno sale hacia fuera desde el centro,
// con su propio ritmo, y al desaparecer revienta en chispitas de su color.
window.MASCOTA.decorar=function(raiz){if(typeof document==="undefined")return;const NS="http://www.w3.org/2000/svg";
 (raiz||document).querySelectorAll("svg.masc").forEach(svg=>{if(svg.dataset.deco)return;svg.dataset.deco=1;
  svg.style.setProperty("--mu",(6.5+Math.random()*4).toFixed(1)+"s");svg.style.setProperty("--ml",(-Math.random()*9).toFixed(1)+"s");
  const pd=(3.6+Math.random()*2.4).toFixed(1)+"s";svg.querySelectorAll(".oj").forEach(o=>{o.style.animationDuration=pd;});
  const ds=[...svg.querySelectorAll(".deco")];if(!ds.length)return;const sc=svg.getScreenCTM&&svg.getScreenCTM();
  const du=2.4+((ds.length*7)%5)*.15;
  ds.forEach((e,i)=>{let bb;try{bb=e.getBBox();}catch(x){return;}
   let cx=bb.x+bb.width/2,cy=bb.y+bb.height/2,gx=cx,gy=cy;
   try{const m=sc&&e.getScreenCTM();if(m){const pt=svg.createSVGPoint();pt.x=cx;pt.y=cy;const q=pt.matrixTransform(m).matrixTransform(sc.inverse());gx=q.x;gy=q.y;}}catch(x){}
   let dx=gx, dy=gy+4, l=Math.hypot(dx,dy)||1; dx/=l; dy/=l;
   const dl=-(du*(.08+ (i*0.37)%0.9)), col=e.getAttribute("fill")||(e.parentNode.getAttribute&&e.parentNode.getAttribute("fill"))||"#ffc83d";
   const st=`--dx:${dx.toFixed(2)};--dy:${dy.toFixed(2)};--du:${du}s;--dl:${dl.toFixed(2)}s`;
   e.setAttribute("style",(e.getAttribute("style")||"")+";"+st);
   const g=document.createElementNS(NS,"g");const r=Math.max(1.1,Math.min(2.2,Math.max(bb.width,bb.height)*.14));
   for(let k=0;k<5;k++){const a=Math.atan2(dy,dx)+(k-2)*0.75, c=document.createElementNS(NS,"circle");
    c.setAttribute("cx",(cx).toFixed(1));c.setAttribute("cy",(cy).toFixed(1));c.setAttribute("r",r.toFixed(1));c.setAttribute("fill",col==="#fff"?"#ffd95e":col);c.setAttribute("class","chis");
    const L=7+Math.max(bb.width,bb.height)*.5;c.setAttribute("style",`--ax:${(Math.cos(a)*L+dx*3*3).toFixed(1)};--ay:${(Math.sin(a)*L+dy*3*3).toFixed(1)};--du:${du}s;--dl:${dl.toFixed(2)}s`);g.appendChild(c);}
   e.parentNode.insertBefore(g,e.nextSibling);});});};

})();

// ---- REACCIONES (11-12, Andrés). Principios clásicos (GUIA-ANIMACION.md) + física de muelle («gelatina»).
// Cada emoción tiene varias formas y nunca repite la última en la misma mascota («deben alternar la forma para no ser siempre igual»).
(function(){
 if(typeof window==="undefined")return;
 const NS="http://www.w3.org/2000/svg", PASO=1000/60;
 const q=(el,s)=>el.querySelector(s), qa=(el,s)=>[...el.querySelectorAll(s)];
 const rnd=(a,b)=>a+Math.random()*(b-a);
 // muelle amortiguado: empieza en «amp» y vibra cada vez menos (gelatina)
 const muelle=(t,amp,frec,amort)=>t<0?0:amp*Math.exp(-amort*t)*Math.cos(2*Math.PI*frec*t);
 // arco de salto físico: sube frenando y cae acelerando (t y dur en s)
 const arco=(t,t0,dur,h)=>{const u=(t-t0)/dur;return u<=0||u>=1?0:-h*4*u*(1-u);};
 const suave=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
 const sale=u=>u<=0?0:u>=1?1:1-Math.pow(1-u,3);
 function cambiaCara(el,cara){const a=el.dataset.m.split(" ");a[2]=cara;el.dataset.m=a.join(" ");el.innerHTML=MASCOTA(a[0],a[1],a[2],+a[3]||undefined,a[4],a[5]);window.MASCOTA.decorar(el);}
 // convierte una función del tiempo en animaciones para cuerpo, sombra, cara y adornos
 function anima(el,dur,f,o){o=o||{};const sal=q(el,".salto"),som=q(el,".sombra"),cara=q(el,".cara"),decos=qa(el,".deco");if(!sal)return;
  let h=90;try{h=sal.getBBox().height||90;}catch(e){}
  const KS=[],KO=[],KC=[],KD=[],n=Math.ceil(dur*1000/PASO);
  for(let k=0;k<=n;k++){const t=k/n*dur,v=Object.assign({x:0,y:0,sx:1,sy:1,r:0,fx:0,fy:0,fs:1},f(t,h));
   KS.push({transform:`translate(${v.x.toFixed(2)}px,${v.y.toFixed(2)}px) translate(0,${(-h/2).toFixed(1)}px) rotate(${v.r.toFixed(2)}deg) translate(0,${(h/2).toFixed(1)}px) scale(${v.sx.toFixed(3)},${v.sy.toFixed(3)})`});
   const alto=Math.min(1,Math.max(0,-v.y/45));
   KO.push({transform:`translate(${(v.x*.9).toFixed(2)}px,0) scale(${(v.sx*(1-alto*.55)).toFixed(3)},${(1-alto*.4).toFixed(3)})`,opacity:(1-alto*.55).toFixed(3)});
   KC.push({transform:`translate(${v.fx.toFixed(2)}px,${v.fy.toFixed(2)}px) scale(${v.fs.toFixed(3)},1)`});
   const atr=Object.assign({y:0},f(Math.max(0,t-.09),h));KD.push({translate:`0 ${((atr.y-v.y)*.45).toFixed(2)}px`});}
  const op={duration:dur*1000,delay:o.delay||0,easing:"linear",fill:"backwards"};
  sal.animate(KS,op);if(som)som.animate(KO,op);
  if(cara){cara.style.transformBox="view-box";cara.style.transformOrigin="0 0";cara.animate(KC,op);}
  decos.forEach((d,i)=>d.animate(KD,Object.assign({},op,{delay:(o.delay||0)+i*25})));}
 // polvo al aterrizar: nubecillas en el suelo que se abren hacia los lados
 function polvo(el,cuando){setTimeout(()=>{const svg=q(el,"svg");if(!svg)return;const g=document.createElementNS(NS,"g");svg.insertBefore(g,q(el,".salto"));
  for(let k=0;k<4;k++){const lado=k%2?1:-1,c=document.createElementNS(NS,"circle");c.setAttribute("cx",lado*(14+k*2));c.setAttribute("cy",43);c.setAttribute("r",1.6+k%2);c.setAttribute("fill","#e9dfcf");g.appendChild(c);
   c.style.transformBox="fill-box";c.style.transformOrigin="50% 50%";
   c.animate([{transform:"translate(0,0) scale(.3)",opacity:.95},{transform:`translate(${lado*rnd(5,9)}px,${-rnd(1,3)}px) scale(1.1)`,opacity:.7,offset:.4},{transform:`translate(${lado*rnd(9,14)}px,${-rnd(2,5)}px) scale(.5)`,opacity:0}],{duration:620,easing:"cubic-bezier(.16,1,.3,1)"});}
  setTimeout(()=>g.remove(),700);},cuando);}
 // estrellitas que nacen detrás del cuerpo y salen en abanico
 function estallido(el,delay){setTimeout(()=>{const sal=q(el,".salto");if(!sal)return;const g=document.createElementNS(NS,"g");g.setAttribute("class","estallido");sal.insertBefore(g,sal.firstChild);
  const cols=["#ffc83d","#ff8fb8","#ffd95e","#ffb03d","#8fd3ff","#ffc83d","#b8f28c"];
  for(let i=0;i<5;i++){const ang=Math.PI*(1.1+0.8*i/4)+rnd(-.1,.1),r1=34,r2=rnd(44,50);
   const p=document.createElementNS(NS,"polygon");p.setAttribute("points",window.ESTRELLA(rnd(3,4.2),1.6,5,-Math.PI/2));p.setAttribute("fill",cols[i]);g.appendChild(p);
   p.style.transformBox="view-box";p.style.transformOrigin="0 0";
   const x1=Math.cos(ang)*r1,y1=Math.sin(ang)*r1-4,x2=Math.cos(ang)*r2,y2=Math.sin(ang)*r2-14;
   p.animate([{transform:`translate(${x1*.6}px,${y1*.6}px) scale(0)`,opacity:0},{transform:`translate(${x1}px,${y1}px) scale(1.3) rotate(40deg)`,opacity:1,offset:.28},{transform:`translate(${x2}px,${y2+10}px) scale(.3) rotate(140deg)`,opacity:0}],{duration:1100,delay:i*30,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"});}
  setTimeout(()=>g.remove(),1500);},delay);}
 // aterrizaje con gelatina: a partir de tl el cuerpo se aplasta y vibra
 // Andrés 11-12: «son demasiado exagerados, no quiero que se deformen y salten tan alto».
 // Ajustado a la referencia de Duolingo (cabeceos, parpadeos, movimientos pequeños que se asientan solos):
 // saltos de 4 a 12 unidades (antes hasta 62), deformación máxima del 4 % y muelle corto que se para enseguida.
 const gel=(t,tl,amp)=>muelle(t-tl,amp,2.4,7);
 const V={
  felicita:[
   // 1 · dos botecitos
   {dur:1.3,f(t){const y=arco(t,.08,.34,11)+arco(t,.5,.26,5);const g=t>=.42&&t<.5?gel(t,.42,.03):t>=.76?gel(t,.76,.025):0;
     return {y,sx:1+g,sy:1-g,r:y<-1?-2.5*Math.sin((t-.08)*9):0};},polvo:[.42],est:.08},
   // 2 · asiente contento (cabeceo, sin saltar)
   {dur:1.4,f(t){const n=t<1.1?Math.sin(t*2*Math.PI*2.2)*(1-t/1.1):0;return {fy:2.6*Math.max(0,n),sy:1-.015*Math.max(0,n),sx:1+.01*Math.max(0,n),r:0};},est:.1},
   // 3 · se balancea de alegría
   {dur:1.5,f(t){const e=1-suave((t-1)/.5),b=Math.sin(t*2*Math.PI*1.6)*e;return {r:5*b,x:1.2*b,fx:2*b};},est:.15},
   // 4 · saltito y mira a todos contento
   {dur:1.6,f(t){const y=arco(t,.06,.32,8),m=t>.4&&t<1.4?Math.sin((t-.4)*Math.PI*2):0;const g=t>=.38?gel(t,.38,.025):0;
     return {y,sx:1+g,sy:1-g,fx:6*m,fs:1-Math.abs(m)*.08};},est:.06},
   // 5 · tres rebotes pequeñitos en el sitio
   {dur:1.3,f(t){let y=0,g=0;[.05,.37,.66].forEach((t0,k)=>{y+=arco(t,t0,.26,5-k*1.2);if(t>=t0+.26)g+=gel(t,t0+.26,.015);});return {y,sx:1+g,sy:1-g};},est:.05}],
  preocupado:[
   // 1 · mira a un lado y a otro (la cara se desliza como en 3D)
   {dur:2.8,f(t){const P=[[0,0],[.35,-1],[.9,-1],[1.25,1],[1.9,1],[2.3,0]];let l=0;
     for(let k=1;k<P.length;k++)if(t>=P[k-1][0]){const u=sale((t-P[k-1][0])/((P[k][0]-P[k-1][0])||1));l=P[k-1][1]+(P[k][1]-P[k-1][1])*Math.min(1,u);}
     return {x:l*1.5,r:l*2,fx:l*9,fy:Math.abs(l)*1.2,fs:1-Math.abs(l)*.1};}},
   // 2 · tiembla un poquito
   {dur:2.2,f(t){const e=suave(Math.min(1,t/.3))*(1-suave((t-1.7)/.4)),tr=Math.sin(t*2*Math.PI*8)*e;return {x:tr*.7,fy:1.2*e,fx:Math.sin(t*3)*1.5*e};}},
   // 3 · se encoge un poco y mira de reojo
   {dur:2.4,f(t){const e=sale(Math.min(1,t/.45))*(1-suave((t-1.9)/.5)),m=Math.sin(Math.min(1,Math.max(0,(t-.5)/1.1))*Math.PI);
     return {sx:1+.025*e,sy:1-.04*e,fx:6*m,fy:-1.5*m+1*e,fs:1-.07*m,r:-2*m};}}],
  fallo:[
   {dur:1.2,f(t){const e=sale(Math.min(1,t/.35));return {sx:1+.025*e,sy:1-.04*e,fy:1.5*e};},fin:true},
   {dur:1.5,f(t){const d=t>.25?sale((t-.25)/.8):0;return {sy:1-.045*d,sx:1+.01*d,fy:2*d};},fin:true},
   {dur:1.4,f(t){const e=sale(Math.min(1,t/.6));return {r:-3.5*e,fx:-3*e,fy:2.5*e};},fin:true}],
  espera:[
   {dur:.8,f(t){return {sx:1+gel(t,0,.02),sy:1-gel(t,0,.02)};}},
   {dur:1,f(t){return {y:arco(t,.05,.24,4)};}},
   {dur:1.6,f(t){const m=Math.sin(Math.min(1,t/1.4)*Math.PI*2);return {fx:m*5,fs:1-Math.abs(m)*.07};}}]
 };
 const CARA={felicita:"super",preocupado:"nervioso",fallo:"triste",espera:"pensando"};
 function reaccion(el,tipo,o){o=o||{};if(!el||!el.dataset||!el.dataset.m)return;
  if(matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){cambiaCara(el,o.cara||CARA[tipo]||"feliz");return;}
  const L=V[tipo]||V.espera;let i=o.variante;
  if(i==null){const ult=+(el.dataset["u"+tipo]??-1);do{i=Math.floor(Math.random()*L.length);}while(L.length>1&&i===ult);}
  el.dataset["u"+tipo]=i;const v=L[i];
  cambiaCara(el,o.cara||CARA[tipo]||"feliz");
  const d=o.delay||0;anima(el,v.dur,v.f,{delay:d});
  if(v.polvo)v.polvo.forEach(t=>polvo(el,d+t*1000));
  if(v.est!=null)estallido(el,d+v.est*1000);
  if(v.fin){const fF=v.f(v.dur,90);setTimeout(()=>{const s=q(el,".salto");if(s)s.style.transform=`scale(${fF.sx||1},${fF.sy||1})`;},d+v.dur*1000);}
  return i;}
 window.MASCOTA.reaccion=reaccion;window.MASCOTA.variantes=t=>(V[t]||[]).length;
})();
