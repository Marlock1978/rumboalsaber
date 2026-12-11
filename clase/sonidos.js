// Sonidos de los juegos de clase. Los grabados vienen de la app Rumbo al Saber (sonidos/*.mp3:
// click, ok, err, level, perfect); el tictac, el estallido del confeti, los aplausos y el saltito
// se hacen con el propio navegador (Web Audio), como los sonidos de respaldo de la app.
(function(){
const J=window.J, BASE=(document.currentScript&&document.currentScript.src||location.href).replace(/[^/]*$/,"")+"sonidos/";
J.sonido=function(v){try{if(v!==undefined)localStorage.setItem("juegos:sonido",v?"1":"0");return localStorage.getItem("juegos:sonido")!=="0";}catch(e){return true;}};
let ctx=null;
function ac(){if(!ctx){try{ctx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(ctx&&ctx.state==="suspended")ctx.resume();return ctx;}
const pool={};
function archivo(n,vol){try{const l=pool[n]||(pool[n]=[]);let a=l.find(x=>x.paused||x.ended);
 if(!a){a=new Audio(BASE+n+".mp3");a.preload="auto";l.push(a);}a.volume=vol;a.currentTime=0;a.play().catch(()=>{});}catch(e){}}
function tono(f,t0,dur,type,vol,f2){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;
 o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.02);}
let ruidoBuf=null;
function ruido(t0,dur,vol,frec,q){const c=ac();if(!c)return;
 if(!ruidoBuf){ruidoBuf=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=ruidoBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
 const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+t0;s.buffer=ruidoBuf;
 f.type="bandpass";f.frequency.value=frec||1500;f.Q.value=q||1;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 s.connect(f);f.connect(g);g.connect(ac().destination);s.start(t,Math.random()*.5);s.stop(t+dur+.02);}
J.son=function(k){if(!J.sonido())return;
 switch(k){
  case "clic":archivo("click",.45);break;
  case "ok":archivo("ok",.5);break;
  case "err":archivo("err",.42);break;
  case "nivel":archivo("level",.7);break;
  case "genial":archivo("perfect",.65);break;
  case "tic":tono(1320,0,.06,"square",.05);ruido(0,.03,.08,4000,2);break;          // últimos segundos del crono
  case "fin":tono(660,0,.18,"triangle",.14);tono(440,.16,.32,"triangle",.14);break; // se acaba el tiempo
  case "pop":ruido(0,.16,.5,900,.7);ruido(.02,.1,.25,3500,1.5);                       // estallido del confeti
   [1568,2093,2637,3136].forEach((f,i)=>tono(f,.06+i*.05+Math.random()*.03,.2,"triangle",.05));break;
  case "aplauso":for(let i=0;i<70;i++){const t=Math.random()*2.6,env=Math.sin(Math.PI*Math.min(1,t/2.6));
   ruido(t,.05+Math.random()*.04,.12+.38*env,900+Math.random()*1800,1.2);}break;
  case "salto":tono(330,0,.2,"sine",.16,820);tono(990,.16,.12,"triangle",.07);break; // la mascota se une al juego
  case "adios":tono(700,0,.18,"sine",.12,300);break;
 }};
// clic en cualquier botón, carta o ficha
document.addEventListener("pointerdown",e=>{const bt=e.target.closest&&e.target.closest(".bt");if(bt){const r=bt.getBoundingClientRect();bt.style.setProperty("--px",(e.clientX-r.left)+"px");bt.style.setProperty("--py",(e.clientY-r.top)+"px");}const b=e.target.closest&&e.target.closest("button,.carta,.caja,.ficha,[role=button]");if(b&&!b.disabled&&!b.dataset.sinClic)J.son("clic");},true);
})();
