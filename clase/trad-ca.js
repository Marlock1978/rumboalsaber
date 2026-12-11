// Textos de los juegos en catalán (pestaña ES/CA de la entrada). Se cargan desde juegos.js.
// Traduce los textos de la pantalla al vuelo; las preguntas ya llegan en catalán desde banco-4-ca.js.
(function(){
const J=window.J;
J.ord=n=>J.idioma()==="ca"?(n==1?"1r":n==2?"2n":n==3?"3r":n==4?"4t":n+"è"):n+".º";
J.EQ_CA={Rojos:"Vermells",Azules:"Blaus",Verdes:"Verds",Amarillos:"Grocs"};
J.APOYO_CA={
 fallo:["Gairebé! La pròxima és teva.","Equivocar-se també és aprendre.","Respira, mira bé la pregunta… tu pots!","Cada pregunta és una oportunitat nova.","Els grans campions també fallen. Endavant!"],
 acierto:["Això és! Estàs remuntant!","Molt bé! Continua així i pujaràs.","Genial! Es nota que t'hi esforces.","Ben fet! Pas a pas s'arriba lluny."],
 equipo:["Ànim, {e}! Encara podeu remuntar!","Som-hi, {e}! La següent és vostra.","{e}, no us rendiu! Tot pot canviar.","Força, {e}! Junts ho aconseguireu."],
 final:["Gran esforç! Avui heu après molt.","Ho heu donat tot! La pròxima, a pel podi.","Que bé que heu lluitat fins al final!"]};
const JOC={"Gran Reto":"Gran Repte","Carrera de equipos":"Cursa d'equips","Carrera":"Cursa","Parejas":"Parelles","Clasifica":"Classifica","Ordena":"Ordena","Pizarritas":"Pissarretes","Reto con tabletas":"Repte amb tauletes","Ruleta de la clase":"Ruleta de la classe","Juegos de clase":"Jocs de classe","Tableta":"Tauleta","Pizarra":"Pissarra"};
const NOHAY={"ejercicios de clasificar":"exercicis de classificar","secuencias para ordenar":"seqüències per ordenar","parejas":"parelles","preguntas de respuesta escrita":"preguntes de resposta escrita","preguntas":"preguntes"};
const D={
"← Juegos":"← Jocs","Juegos":"Jocs","Siguiente":"Següent","Siguiente pregunta":"Pregunta següent","Siguiente equipo":"Equip següent","Escuchar":"Escoltar","Volver":"Tornar","No hay preguntas":"No hi ha preguntes","Resultados":"Resultats","Ver resultados":"Veure resultats","Siguiente →":"Següent →","Siguiente pregunta →":"Pregunta següent →","Siguiente equipo →":"Equip següent →","Otro juego":"Un altre joc","Repetir las falladas":"Repetir les fallades","PARA EL DOCENTE":"PER AL DOCENT","Lo que más ha costado":"El que més ha costat","¡Todo acertado! No hay nada que repasar.":"Tot encertat! No hi ha res per repassar.","¡Todo acertado!":"Tot encertat!",
"Vuelve a la entrada y escribe tus preguntas o elige un tema.":"Torna a l'entrada i escriu les teves preguntes o tria un tema.","Vuelve a la entrada y elige otro tema o «Todos los temas».":"Torna a l'entrada i tria un altre tema o «Tots els temes».",
// carrera
"Toca los equipos que han acertado.":"Toqueu els equips que han encertat.","Ver la respuesta":"Veure la resposta","Avanzar":"Avançar","Salida":"Sortida","¡Bien! Seguimos.":"Molt bé! Seguim.","Nadie avanza esta vez.":"Aquesta vegada no avança ningú.","La acertaron menos de la mitad de los equipos":"L'han encertada menys de la meitat dels equips","¡Meta!":"Meta!",
// clasifica
"Costó a la primera":"Va costar a la primera","Sale una palabra y el equipo que tiene el turno la manda a su grupo: 100 puntos. Si se equivoca, rebota al equipo siguiente, que puede ganar 50.":"Surt una paraula i l'equip que té el torn l'envia al seu grup: 100 punts. Si s'equivoca, rebota a l'equip següent, que en pot guanyar 50.",
// gran reto
"Cada equipo contesta por turnos. Acertar da 100 puntos y contestar rápido, hasta 50 más. Si un equipo falla, el siguiente puede robar la pregunta.":"Cada equip respon per torns. Encertar dona 100 punts i respondre ràpid, fins a 50 més. Si un equip falla, el següent pot prendre-li la pregunta.","La respuesta era esta.":"La resposta era aquesta.","Ningún equipo la acertó a la primera":"Cap equip la va encertar a la primera",
// ordena
"Tocad la primera ficha…":"Toqueu la primera fitxa…","Cada equipo tiene su secuencia. Hay que tocar las fichas en orden: cada una bien colocada seguida suma 20 puntos y la secuencia completa, 50 más. Al primer error se acaba el turno y se enseña el orden bueno.":"Cada equip té la seva seqüència. Cal tocar les fitxes en ordre: cada una ben col·locada seguida suma 20 punts i la seqüència completa, 50 més. Al primer error s'acaba el torn i es mostra l'ordre correcte.",
// parejas
"Carta de borde azul":"Carta de vora blava","Su pareja, de borde naranja":"La seva parella, de vora taronja","Las parejas":"Les parelles","¡Otra vez!":"Una altra vegada!","Por turnos, cada equipo da la vuelta a dos cartas. Una de borde azul y otra de borde naranja que vayan juntas: 100 puntos y vuelve a tirar. Si no van juntas, se giran otra vez y le toca al siguiente.":"Per torns, cada equip gira dues cartes. Una de vora blava i una altra de vora taronja que vagin juntes: 100 punts i torna a tirar. Si no van juntes, es tornen a girar i li toca al següent.",
// pizarritas
"Mostrar la respuesta":"Mostrar la resposta","¿Quién ha acertado?":"Qui ha encertat?","Cada equipo, con un papel o una pizarrita. Sale la pregunta y todos escriben a la vez. Cuando acabe el tiempo, levantad la respuesta: cada equipo que acierte gana 100 puntos.":"Cada equip, amb un paper o una pissarreta. Surt la pregunta i tothom escriu alhora. Quan s'acabi el temps, aixequeu la resposta: cada equip que encerti guanya 100 punts.","Escribid el número":"Escriviu el número","Escribid la respuesta":"Escriviu la resposta","¿Verdadero o falso?":"Vertader o fals?","🔊 Escuchar":"🔊 Escoltar","Verdadero":"Vertader","Falso":"Fals",
// ruleta
"LE TOCA A":"LI TOCA A","Darle una pregunta":"Fer-li una pregunta","Empezar de nuevo":"Tornar a començar","Girar la ruleta":"Girar la ruleta","Ya han salido (no se repiten hasta que salgan todos):":"Ja han sortit (no es repeteixen fins que surtin tots):",
// tableta del alumno
"La sala se ha cerrado":"La sala s'ha tancat","¡Gracias por jugar!":"Gràcies per jugar!","Esperando…":"Esperant…","Mira la pizarra. Empezamos enseguida.":"Mira la pissarra. Comencem de seguida.","¡Ya estás dentro!":"Ja ets a dins!","Elige tu mascota":"Tria la teva mascota","Comprueba el wifi de la tableta.":"Comprova la wifi de la tauleta.","Escribe el código":"Escriu el codi","Espera a que se cierre la pregunta.":"Espera que es tanqui la pregunta.","Lo tienes en la pizarra.":"El tens a la pissarra.","Mira la pregunta en la pizarra":"Mira la pregunta a la pissarra","Revisa el código de la pizarra.":"Revisa el codi de la pissarra.","Se ha perdido la conexión":"S'ha perdut la connexió","Solo el número, sin nombre.":"Només el número, sense nom.","Tu número de lista":"El teu número de llista","Volver a intentarlo":"Tornar-ho a provar","¡Casi!":"Gairebé!","¡Contestado!":"Contestat!","¡Correcto!":"Correcte!","¡Estás en el podio!":"Ets al podi!","¡Reto terminado!":"Repte acabat!","¡Se acabó el tiempo!":"S'ha acabat el temps!","Lo has dado todo! La próxima vez, aún mejor.":"Ho has donat tot! La pròxima vegada, encara millor.",
// pizarra de tabletas
"1 · Abrid en el Chromebook o la tableta":"1 · Obriu al Chromebook o la tauleta","Reto con Chromebook":"Repte amb Chromebook","Abrir un alumno de prueba":"Obrir un alumne de prova","la página de la tableta":"la pàgina de la tauleta","2 · Escribid el código":"2 · Escriviu el codi","Cerrar la pregunta":"Tancar la pregunta","ENTRAD EN LA SALA":"ENTREU A LA SALA","SALA PRIVADA · ENTRAD CON EL CÓDIGO":"SALA PRIVADA · ENTREU AMB EL CODI","Entrad en la sala":"Entreu a la sala","Las tabletas tienen que estar conectadas a internet. No hace falta cuenta ni nombre real.":"Les tauletes han d'estar connectades a internet. No cal compte ni nom real.","No hace falta cuenta ni nombre real.":"No cal compte ni nom real.","Abrir una tableta de prueba":"Obrir una tauleta de prova","Aún no ha entrado nadie.":"Encara no ha entrat ningú.","Código":"Codi","Las tabletas tienen que estar conectadas a internet.":"Les tauletes han d'estar connectades a internet.","Simular 12 alumnos":"Simular 12 alumnes","Sin conexión con el servidor de salas":"Sense connexió amb el servidor de sales","Versión de prueba: las tabletas tienen que ser pestañas de este mismo navegador.":"Versió de prova: les tauletes han de ser pestanyes d'aquest mateix navegador.","Cada alumno entra con su número de lista. Al cerrar el juego no queda nada guardado.":"Cada alumne entra amb el seu número de llista. En tancar el joc no queda res guardat.",
};
for(const k in JOC)D[k]=JOC[k];
for(const t of ["fallo","acierto","final"])J.APOYO[t].forEach((s,i)=>D[s]=J.APOYO_CA[t][i]);
const eq=s=>s.replace(/\b(Rojos|Azules|Verdes|Amarillos)\b/g,m=>J.EQ_CA[m]);
const tr=s=>D[s]!==undefined?D[s]:s;
const RX=[
 [/^(Juegan|Contestan|Ordenan) los (.+)$/,(m,v,e)=>({Juegan:"Juguen",Contestan:"Responen",Ordenan:"Ordenen"})[v]+" els "+eq(e)],
 [/^Rebote para los (.+)$/,(m,e)=>"Rebot per als "+eq(e)],
 [/^Roba la pregunta: (.+)$/,(m,e)=>"Pren la pregunta: "+eq(e)],
 [/^(.+?) · (.+)$/,(m,a,b)=>JOC[a]?JOC[a]+" · "+tr(b):m],
 [/^Empezar · (\d+) (rondas?|secuencias?|parejas|preguntas)$/,(m,n,u)=>"Començar · "+n+" "+({ronda:"ronda",rondas:"rondes",secuencia:"seqüència",secuencias:"seqüències",parejas:"parelles",preguntas:"preguntes"})[u]],
 [/^Pregunta (\d+) de (\d+)(?: · Código (\d+))?$/,(m,a,b,c)=>"Pregunta "+a+" de "+b+(c?" · Codi "+c:"")],
 [/^Secuencia (\d+) de (\d+)$/,"Seqüència $1 de $2"],
 [/^(\d+) de (\d+) parejas$/,"$1 de $2 parelles"],
 [/^(\d+) de (\d+) equipos aciertan$/,"$1 de $2 equips encerten"],
 [/^(\d+) de (\d+) aciertan$/,"$1 de $2 encerten"],
 [/^(\d+) de (\d+) han acertado$/,"$1 de $2 han encertat"],
 [/^Han contestado (\d+) de (\d+)$/,"Han contestat $1 de $2"],
 [/^(\d+) puntos$/,"$1 punts"],
 [/^(\d+) por salir$/,"$1 per sortir"],
 [/^(\d+)\.º$/,(m,n)=>J.ord(+n)],
 [/^¡Correcto! \+(\d+)$/,"Correcte! +$1"],
 [/^¡Perfecto! \+(\d+)$/,"Perfecte! +$1"],
 [/^(\d+) bien seguidas: \+(\d+)\. (.+)$/,(m,a,b,c)=>a+" ben seguides: +"+b+". "+tr(c)],
 [/^¡Bien! «(.+)» va en (.+)\.$/,"Molt bé! «$1» va a $2."],
 [/^«(.+)» va en (.+?)\. (.+)$/,(m,a,b,c)=>"«"+a+"» va a "+b+". "+tr(c)],
 [/^No hay (.+) en este tema$/,(m,q)=>"No n'hi ha, de "+(NOHAY[q]||q)+", en aquest tema"],
 [/^Todos los equipos contestan a la vez, en papel o en voz baja\. Después se marca qué equipos han acertado y su mascota avanza una casilla\. Gana quien llega antes a la meta \((\d+) casillas\)\.$/,"Tots els equips responen alhora, en paper o en veu baixa. Després es marca quins equips han encertat i la seva mascota avança una casella. Guanya qui arriba abans a la meta ($1 caselles)."],
 [/^No hay ninguna sala con el código (.*)$/,"No hi ha cap sala amb el codi $1"],
 [/^Has acertado (\d+) preguntas?\. (.+)$/,(m,n,r)=>"Has encertat "+n+(n==1?" pregunta. ":" preguntes. ")+(r==="¡Enhorabuena!"?"Enhorabona!":tr(r.replace(/^¡/,"")))],
 [/^¡Estás en el podio! Vas el (\d+)\.º$/,(m,n)=>"Ets al podi! Ets el "+J.ord(+n)],
 [/^¡Has subido puestos! Vas el (\d+)\.º$/,(m,n)=>"Has pujat llocs! Ets el "+J.ord(+n)],
 [/^Vas el (\d+)\.º de la clase(\. ¡A por la siguiente!)?$/,(m,n,s)=>"Ets el "+J.ord(+n)+" de la classe"+(s?". A per la següent!":"")],
 [/^(.+): (.+)$/,(m,a,b)=>D[b]?eq(a).replace(/ y /g," i ")+": "+D[b]:m],
 [/^(Rojos|Azules|Verdes|Amarillos)( ·)?$/,(m)=>eq(m)],
 [/^Ya están dentro · (\d+) de (\d+)$/,"Ja són dins · $1 de $2"],
];
J.tradTexto=function(s){if(J.idioma()!=="ca")return s;const t=s.trim();if(!t)return s;
 let r=D[t];if(r===undefined){for(const [re,f] of RX){if(re.test(t)){const v=t.replace(re,f);if(v!==t){r=v;break;}}}}
 return r===undefined?s:s.replace(t,r);};
function recorre(n){if(n.nodeType===3){const v=J.tradTexto(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return;}
 if(n.nodeType!==1||n.tagName==="SCRIPT"||n.tagName==="STYLE")return;
 for(const a of ["placeholder","title","aria-label"])if(n.hasAttribute&&n.hasAttribute(a)){const v=J.tradTexto(n.getAttribute(a));if(v!==n.getAttribute(a))n.setAttribute(a,v);}
 n.childNodes.forEach(recorre);}
J.traduce=function(){if(J.idioma()!=="ca")return;document.documentElement.lang="ca";
 document.title=document.title.split(" · ").map(p=>JOC[p]||p).join(" · ");recorre(document.body);};
function arranca(){if(document.body.dataset.sinTrad!==undefined)return;J.traduce();
 new MutationObserver(ms=>{if(J.idioma()!=="ca")return;for(const m of ms){if(m.type==="characterData")recorre(m.target);else m.addedNodes.forEach(recorre);}}).observe(document.body,{childList:true,subtree:true,characterData:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",arranca);else arranca();
})();
