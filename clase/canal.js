// Canal entre la pizarra y las tabletas.
// · Si la página se abre desde el servidor de Cloudflare (http/https): por internet, con WebSocket a /sala/<código>.
// · Si se abre como archivo del ordenador: modo de prueba entre pestañas del mismo navegador.
// No se guarda nada en ningún sitio: el servidor solo reenvía los mensajes mientras la sala está abierta.
(function(){
 // Dirección del servidor de salas, puesta en servidor.js (window.SERVIDOR_SALAS):
 //   ""      → modo de prueba entre pestañas del mismo navegador
 //   "mismo" → el servidor es la propia página (Cloudflare o la prueba local con wrangler)
 //   "wss://…" → otro sitio (la web rumboalsaber.app/clase usa el servidor de Cloudflare)
 const CFG=(window.SERVIDOR_SALAS||"").replace(/\/$/,"");
 const BASE=CFG==="mismo"?(/^https?:$/.test(location.protocol)?(location.protocol==="https:"?"wss://":"ws://")+location.host:""):CFG;
 const EN_RED=!!BASE;
 function local(sala,alRecibir){
  const nombre="juegos-sala-"+sala, yo=Math.random().toString(36).slice(2), vistos=new Set();
  const r0=alRecibir; alRecibir=m=>{if(vistos.has(m._t))return;vistos.add(m._t);r0(m);};
  let bc=null;try{bc=new BroadcastChannel(nombre);bc.onmessage=e=>alRecibir(e.data);}catch(e){}
  addEventListener("storage",e=>{if(e.key===nombre&&e.newValue){try{const m=JSON.parse(e.newValue);if(m._de!==yo)alRecibir(m);}catch(x){}}});
  return {red:false,envia(m){m._de=yo;m._t=Date.now()+Math.random();if(bc)try{bc.postMessage(m);}catch(e){}
   try{localStorage.setItem(nombre,JSON.stringify(m));}catch(e){}},cierra(){}};
 }
 // o: {rol:"pizarra"|"alumno", alAbrir(), alFallar(motivo), alCerrarSala()}
 function red(sala,alRecibir,o){
  let ws=null, cola=[], intentos=0, abierto=false, adios=false;
  const url=BASE+"/sala/"+sala+"?rol="+o.rol;
  function conecta(){
   ws=new WebSocket(url);
   ws.onopen=()=>{abierto=true;intentos=0;cola.splice(0).forEach(x=>ws.send(x));o.alAbrir&&o.alAbrir();};
   ws.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch(x){return;}if(m.t==="cerrada"){adios=true;o.alCerrarSala&&o.alCerrarSala();return;}alRecibir(m);};
   ws.onclose=()=>{const eraAbierto=abierto;abierto=false;if(adios)return;
    if(!eraAbierto&&intentos===0){o.alFallar&&o.alFallar(o.rol==="pizarra"?"ocupada":"no-existe");return;}
    if(intentos<5){intentos++;setTimeout(conecta,600*intentos);}else o.alFallar&&o.alFallar("sin-conexion");};
  }
  conecta();
  return {red:true,envia(m){const x=JSON.stringify(m);if(abierto&&ws.readyState===1)ws.send(x);else cola.push(x);},
   cierra(){adios=true;try{ws.close();}catch(e){}}};
 }
 window.Canal=function(sala,alRecibir,o){return EN_RED?red(sala,alRecibir,o||{rol:"alumno"}):local(sala,alRecibir);};
 window.Canal.enRed=EN_RED;
})();
