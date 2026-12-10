'use strict';
const $=id=>document.getElementById(id),app=$('app'),vio='#5946da',teal='#008579',orange='#c55412',ink='#202948';
const names=['Entornos y frontera','Acumulación y límite','Del límite al aula'],colors=[vio,teal,orange],pale=['#eeebff','#def8f3','#fff0df'],phase=['Inicio','Desarrollo','Cierre'];
const seq=n=>Array.from({length:n},(_,j)=>j),num=x=>Number(x.toFixed(5)).toLocaleString('es-EC',{maximumFractionDigits:5}),btn=(title,action,cls='outline')=>`<button class="${cls}" onclick="${action}">${title}</button>`,pdf=i=>`<a href="Encuentro-${i+1}.pdf" download>↓ PDF</a>`;
const line=(x,y,u,v,c,w=1,d='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`,dot=(x,y,c,h=false,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${h?'white':c}" stroke="${h?c:'white'}" stroke-width="3"/>`,txt=(x,y,t,c=ink,z=18,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="${a}">${t}</text>`,rect=(x,y,w,h,c,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${o}"/>`;
function surface(){
 const point=(u,v)=>{let x=u-0.62*v,y=0.39*u+0.41*v-1.54*Math.exp(-1.7*((u-.48)**2+(v+.1)**2))+.88*Math.exp(-1.6*((u+.95)**2+(v-.1)**2));return [320+112*x,224+104*y].map(Math.round).join(',')};
 let mesh=(swap,n)=>seq(n+1).map(j=>{let t=4*j/n-2;return '<polyline points="'+seq(101).map(k=>swap?point(t,k/25-2):point(k/25-2,t)).join(' ')+'" fill="none" stroke="url(#aurora)" stroke-width="1.05" opacity=".85"/>'}).join('');
 return '<svg aria-hidden="true" viewBox="0 0 620 420"><defs><linearGradient id="aurora" gradientUnits="userSpaceOnUse" x1="80" y1="300" x2="490" y2="85"><stop stop-color="#7761ff"/><stop offset=".47" stop-color="#af92ff"/><stop offset="1" stop-color="#49ffeb"/></linearGradient><radialGradient id="fade"><stop offset=".44" stop-color="white"/><stop offset="1"/></radialGradient><mask id="mask"><ellipse cx="310" cy="209" rx="333" ry="237" fill="url(#fade)"/></mask></defs><g mask="url(#mask)">'+mesh(false,58)+mesh(true,42)+'</g>'+txt(473,346,'lim   f(x) = L','#c4faff',27)+txt(417,365,'x → a','#c4faff',14)+'</svg>'
}
function art(j){
 let c=colors[j],s=seq(21).map(k=>line(k*20,0,k*20,160,c,.3)+line(0,k*20,400,k*20,c,.3)).join('');
 if(!j)s+=seq(5).map(k=>`<ellipse cx="200" cy="80" rx="${24+k*26}" ry="${12+k*12}" fill="#8674ff22" stroke="${c}" stroke-width="1.6"/>`).join('')+line(28,80,372,80,ink,1.5)+dot(72,80,c,true)+dot(328,80,c,true)+dot(200,80,c)+txt(200,105,'a')+txt(72,105,'a − r')+txt(328,105,'a + r');
 if(j===1)s+=line(40,130,370,130,ink)+line(76,148,76,14,ink)+line(76,74,210,74,c,2,'5 5')+line(210,74,210,130,c,2,'5 5')+'<path d="M45 115 Q145 122 210 74 T355 22" fill="none" stroke="#008579" stroke-width="5"/>'+dot(210,74,c,true)+dot(210,108,vio)+txt(55,79,'L')+txt(210,151,'a');
 if(j===2)s+=rect(44,48,310,64,'#ffb454',.35)+rect(167,10,66,140,vio,.14)+line(44,80,354,80,ink)+line(200,10,200,150,ink)+line(44,48,354,48,c,2,'6 4')+line(44,112,354,112,c,2,'6 4')+line(112,160,288,0,vio,4)+dot(200,80,vio,true)+txt(329,40,'L + ε')+txt(329,135,'L − ε');
 return `<svg class="art" style="background:${pale[j]}" viewBox="0 0 400 160" aria-hidden="true"><g opacity=".25">${s.split('</line>')[0].slice(0,0)}</g>${s}</svg>`
}
let unit=0,tab=0,part=0,step=0,zoom=1,animation=null,remaining=1200,until=0,answers={};
try{answers=JSON.parse(localStorage.entornoV3||'{}')}catch{}
const state=[{a:2,r:.6},{h:.5,k:0},{e:1,d:.75}];
function stop(){clearInterval(animation);animation=null;if($('animate'))$('animate').textContent='▷ Animar'}
function home(){stop();until=0;app.innerHTML=`<section class="hero">${surface()}<div class="eyebrow">Matemática　 /　 Formación docente</div><h1>Del entorno<br>al <em>límite</em></h1><p>Explora la cercanía, interpreta el límite y diseña una experiencia de aprendizaje para Bachillerato.</p>${btn('Comenzar el primer encuentro　 →','openUnit(0,0)','')}</section><div class="row spread section"><h2>Recorrido del taller</h2><span class="muted">3 encuentros　 /　 4 h 30 min</span></div><div class="grid">${names.map((n,i)=>`<article class="card">${art(i)}<div class="pad"><div class="eyebrow" style="color:${colors[i]}">Encuentro 0${i+1}　 ·　90 min</div><h3>${n}</h3><p>${G[i]}</p><div class="row spread">${btn('Entrar　 →','openUnit('+i+',0)','primary')}${pdf(i)}</div></div></article>`).join('')}</div><details class="panel"><summary>Metodología y preparación del taller</summary>Formen equipos de tres y alternen los roles de exploración, registro y observación. Anticipen un resultado, contrasten la gráfica con una construcción en GeoGebra y justifiquen la conclusión. Usen una pizarra compartida para reunir productos. Cada docente debe exportar sus respuestas desde su propio navegador. Los laboratorios funcionan sin conexión en la versión descargable.</details>`;scrollTo(0,0)}
function openUnit(i,t){stop();if(i!==unit){part=step=0;zoom=1;until=0;remaining=1200}unit=i;tab=t;
 app.innerHTML=`<div class="row spread">${btn('← Recorrido','home()','')}<span>${pdf(i)}</span></div><div class="eyebrow">Encuentro 0${i+1}　 /　90 minutos</div><h1>${names[i]}</h1><div class="tabs">${['Cronograma','Laboratorio','Cuaderno','Validación'].slice(0,i===2?4:3).map((n,j)=>btn(n,'openUnit('+i+','+j+')',j===t?'active':'outline')).join('')}</div><div id="body"></div><div class="row spread section">${btn('Guardar evidencias ↓','exportData()')}${btn('Imprimir respuestas','printData()')}${btn(t<2?'Continuar →':i<2?'Siguiente encuentro →':t===2?'Validar →':'Evaluación y entrega','openNext()','primary')}</div><p id="storage">Borrador local. Para enviarlo, abre Evaluación y entrega y confirma el registro.</p>`;
 if(!t)schedule();else if(t===1)lab();else notebook();scrollTo(0,0)}
function openNext(){if(tab<2||unit===2&&tab===2)openUnit(unit,tab+1);else if(unit<2)openUnit(unit+1,0);else review()}
function tick(){if(until){remaining=Math.max(0,Math.ceil((until-Date.now())/1000));if(!remaining)until=0}if($('time')){$('time').textContent=[Math.floor(remaining/60),remaining%60].map(n=>String(n).padStart(2,'0')).join(':');$('pause').textContent=until?'Pausar':'Iniciar'}}
setInterval(tick,300)
function reset(j){part=j;until=0;remaining=j===1?3000:1200;schedule()}
function schedule(){let [title,time,activity,media,product]=D[unit][part];$('body').innerHTML=`<div class="panel"><h3>${G[unit]}</h3><div class="grid">${phase.map((n,j)=>btn(n+'　'+['00–20','20–70','70–90'][j]+' min','reset('+j+')',j===part?'active':'outline')).join('')}</div><div class="timer row"><output id="time"></output><button id="pause" onclick="until=until?0:Date.now()+remaining*1000;tick()"></button>${btn('Reiniciar','reset(part)','')}</div><h2>${title}</h2><p>${activity}</p><div class="note">${P[unit][part]}</div><b>Recursos sugeridos</b><p>${media}</p><b>Producto del equipo</b><p>${product}</p>${field(tasks[unit][part])}${btn('Explorar el laboratorio →','openUnit(unit,1)','primary')}</div>`;restore();tick()}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function field(q,opts){let key=esc('Encuentro '+(unit+1)+' · '+q);return '<label>'+q+(opts?'<select data-key="'+key+'"><option value="">Pendiente</option>'+opts.map(v=>'<option>'+v+'</option>').join('')+'</select>':'<textarea data-key="'+key+'" placeholder="Escribe aquí tu respuesta…"></textarea>')+'</label>'}
function restore(){document.querySelectorAll('[data-key]').forEach(x=>x.value=answers[x.dataset.key]||'')}
document.addEventListener('input',e=>{let k=e.target.dataset.key;if(!k)return;answers[k]=e.target.value;try{localStorage.entornoV3=JSON.stringify(answers)}catch{if($('storage'))$('storage').textContent='Exporta antes de salir. El navegador bloqueó el guardado local.'}})
function report(){return 'DEL ENTORNO AL LÍMITE\nRegistro docente\n\n'+Object.entries(answers).sort().map(([k,v])=>k+'\n'+v).join('\n\n')}
function exportData(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([report()],{type:'text/plain;charset=utf-8'}));a.download='Registro-docente.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function printData(){let p=document.createElement('pre');p.textContent=report();document.body.append(p);print();p.remove()}
function notebook(){let form=tab===3?'<h2>Valoración de los tres encuentros</h2>'+field('Código anónimo, curso y fecha')+'1 = totalmente en desacuerdo · 2 = en desacuerdo · 3 = de acuerdo · 4 = totalmente de acuerdo · N/A = sin evidencia.'+['La secuencia es pertinente para Bachillerato.','Las explicaciones son matemáticamente claras.','Las TIC ayudan a interpretar la aproximación.','Los tiempos permiten completar las tareas.','Los productos permiten valorar el razonamiento.'].map(q=>field(q,[1,2,3,4,'N/A'])).join('')+field('Dictamen',['Aplicar','Adaptar','Revisar antes del pilotaje'])+field('Justifica la decisión con una evidencia y una mejora')+field('Compromiso, fecha y evidencia del pilotaje')+'El facilitador reúne los registros y cuenta las respuestas por criterio, separando N/A. Para evaluar aprendizaje, compara explicaciones antes y después con problemas equivalentes. Esta ficha recoge juicio docente y requiere pilotaje.':'<h2>Bitácora del encuentro</h2>'+tasks[unit].slice(0,3).map(q=>field(q)).join('')+field(['Dibujo o descripción del entorno y argumento','Mapa conceptual y contraejemplo','Microactividad, tiempos, recurso y alternativa sin internet'][unit])+'<h3>Coevaluación</h3>0 = ausente · 1 = parcial · 2 = justificado con evidencia.'+['Precisión matemática','Relación entre gráfica y argumento','Aplicación en el aula'].map(q=>field(q,[0,1,2])).join('')+field('Comentario del par y modificación incorporada')+(unit===0?field('Diagnóstico y cuadro conceptual')+field('Síntesis y comentario del par'):'');$('body').innerHTML='<article class="panel wide">'+form+'</article>';restore()}
function lab(){
 let i=unit,m=state[i],slider=(k,name,min,max)=>`<label>${name}　<strong id="v${k}"></strong><input type="range" min="${min}" max="${max}" step=".05" value="${m[k]}" id="s${k}" oninput="stop();state[unit].${k}=+this.value;paint()"></label>`;
 $('body').innerHTML=`<div class="lab"><section class="panel chart" id="chart"><div class="row spread"><span class="formula">${['A = [1, 3)　 Vᵣ(a) = (a − r, a + r)','x → 2　 ·　 Límites laterales','f(x) = 2x　 ·　 x → 2'][i]}</span><div>${btn('−','scale(.5)')}${btn('+','scale(2)')}${btn('⛶ Ampliar','full()')}</div></div><svg class="plot" id="plot" viewBox="0 0 720 412" role="img" aria-label="${names[i]}"></svg><div class="legend">${['Violeta · conjunto A　　 Verde · entorno abierto　　 ○ excluido　 ● incluido','Verde · izquierda　　 Naranja · derecha　　 ○ hueco　 ● valor definido','Violeta · recta　　 Verde · banda de entrada δ　　 Naranja · tolerancia ε'][i]}</div><div class="note" id="result" aria-live="polite"></div></section><aside class="panel"><div class="eyebrow">Exploración interactiva</div><h3>Ajusta la gráfica</h3>${!i?slider('a','Centro a',0,4)+slider('r','Radio r',.05,1):i===1?'<label>Comportamiento<select onchange="state[1].k=this.selectedIndex;paint()" id="case"><option>Discontinuidad evitable · hueco</option><option>Valor redefinido</option><option>Salto</option><option>Continua</option></select></label>'+slider('h','Distancia h',.05,1):slider('e','Tolerancia ε',.1,2)+slider('d','Radio δ',.05,1)}<button class="primary" id="animate" onclick="animateLab()">▷ Animar</button>${btn('Cargar reto','challenge()')}<hr><b id="counter"></b><p id="prompt"></p>${btn('←','moveStep(-1)')}${btn('Siguiente →','moveStep(1)')}</aside></div><article class="panel section"><h3>Contrasta tu predicción</h3>${field(tasks[i][7]+' Justifica tu respuesta.')}<details><summary>Ver explicación</summary>${tasks[i][6]}</details><h3>Construcción en GeoGebra</h3><p>${H[i]}</p>${btn('Cargar GeoGebra','embedGeo()')}<a href="https://www.geogebra.org/graphing" target="_blank">Abrir en otra pestaña ↗</a><div id="geo"></div></article>`;
 if(i===1)$('case').selectedIndex=m.k;moveStep(0);paint();restore()
}
function embedGeo(){$('geo').innerHTML='<iframe title="GeoGebra" src="https://www.geogebra.org/graphing?lang=es"></iframe>'}
function full(){if(document.fullscreenElement)document.exitFullscreen();else $('chart').requestFullscreen()}
function moveStep(d){step=Math.max(0,Math.min(2,step+d));$('counter').textContent='Paso '+(step+1)+' de 3';$('prompt').textContent=tasks[unit][3+step]}
function scale(d){zoom=Math.min(8,Math.max(.5,zoom*d));paint()}
function challenge(){stop();state[unit]=[{a:3,r:.3},{h:.15,k:2},{e:.4,d:.3}][unit];zoom=1;step=1;lab()}
function animateLab(){if(animation)return stop();let k=['a','h','d'][unit],n=0;$('animate').textContent='Ⅱ Detener';animation=setInterval(()=>{state[unit][k]=unit?(20-n)/20:n/20;paint();if(++n>(unit?19:80))stop()},85)}
function paint(){
 let m=state[unit],s='',msg='',x0=unit?2:m.a,y0=4,dx=(unit?3:3.3)/zoom,dy=3/zoom,X=x=>378+308*(x-x0)/dx,Y=y=>194-166*(y-y0)/dy;
 for(let k in m)if(k!=='k'){$('v'+k).textContent=num(m[k]);$('s'+k).value=m[k]}
 let ticks=zoom>=4?.25:zoom>=2?.5:zoom===1?1:2;
 s='<defs><clipPath id="bounds"><rect x="68" y="24" width="620" height="340"/></clipPath></defs>';
 for(let j=-80;j<=80;j++){let v=j*ticks,x=X(v),y=Y(v);if(x>=70&&x<=686)s+=line(x,25,x,364,'#e1e6f1')+txt(x,392,num(v));if(unit&&y>=28&&y<=360)s+=line(70,y,686,y,'#e1e6f1')+txt(56,y+6,num(v),ink,17,'end')}
 s+=line(70,364,686,364,ink)+txt(704,370,'x')+'<g clip-path="url(#bounds)">';
 if(!unit){
 let {a,r}=m,L=X(a-r),R=X(a+r),b=X(a);
 s+=rect(L,101,R-L,218,teal,.09)+rect(X(1),232,X(3)-X(1),75,vio,.09)+line(b,56,b,364,ink,1.6,'5 6')+line(L,122,R,122,teal,6)+dot(L,122,teal,true)+dot(R,122,teal,true)+dot(b,122,ink,false,4)+line(X(1),270,X(3),270,vio,7)+dot(X(1),270,vio)+dot(X(3),270,vio,true)+txt(b,78,'a = '+num(a),ink,21)+txt(L-8,165,num(a-r),teal,19,'end')+txt(R+8,165,num(a+r),teal,19,'start')+txt(110,212,'A',vio,22)+txt(110,68,'Vᵣ',teal,22);
 msg='El centro '+num(a)+' es '+([1,3].includes(a)?'de frontera':a>1&&a<3?'interior':'exterior')+' y '+(a>=1&&a<3?'pertenece':'no pertenece')+' a A. El entorno '+(a-r>=1-1e-9&&a+r<=3+1e-9?'está contenido en A.':'sale de A.')
 }else{
 s+=line(X(2),24,X(2),364,ink,1.4,'5 5')+line(70,Y(4),686,Y(4),ink,1.4,'5 5');
 if(unit===1){
 let {h,k}=m,jump=k===2?1:0;
 for(let sign of [-1,1]){let c=sign<0?teal:orange,b=sign<0?0:jump,x=X(2+sign*h),y=Y(4+b+sign*h);s+=line(X(2),Y(4+b),X(2+sign*dx),Y(4+b+sign*dx),c,4)+line(x,364,x,y,c,1.5,'4 4')+line(70,y,x,y,c,1.5,'4 4')+dot(x,y,c)}
 s+=dot(X(2),Y(4),vio,k!==3);if(k===1||jump)s+=dot(X(2),Y(jump?5:2),vio);
 msg='f('+num(2-h)+') = '+num(4-h)+'　 ·　 f('+num(2+h)+') = '+num(4+h+jump)+'. '+['El límite es 4 y f(2) no está definida.','El límite es 4 aunque f(2) = 2.','Los laterales son 4 y 5. El límite bilateral no existe.','El límite y f(2) coinciden en 4.'][k]
 }else{
 let {e,d}=m,ok=2*d<=e+1e-10;
 s+=rect(70,Y(4+e),616,Y(4-e)-Y(4+e),orange,.14)+rect(X(2-d),24,X(2+d)-X(2-d),340,teal,.17);
 for(let t of [-1,1])s+=line(70,Y(4+t*e),686,Y(4+t*e),orange,2,'6 4')+line(X(2+t*d),24,X(2+t*d),364,teal,2,'6 4');
 s+=line(X(2-dx),Y(4-2*dx),X(2+dx),Y(4+2*dx),vio,3)+line(X(2-d),Y(4-2*d),X(2+d),Y(4+2*d),ok?teal:vio,6)+dot(X(2),Y(4),vio,true);
 if(!ok){let t=(d+e/2)/2;s+=dot(X(2+t),Y(4+2*t),orange);msg='Contraejemplo en naranja. Para x = '+num(2+t)+', el error '+num(2*t)+' supera ε aunque la distancia de entrada es menor que δ.'}else msg='Se cumple para todo 0 < |x − 2| < δ. Como |2x − 4| = 2|x − 2|, basta δ ≤ '+num(e/2)+'.'
 }}
 $('plot').innerHTML=s+'</g>'+(unit?txt(54,16,'y'):'');$('result').textContent=msg
}

function review(){
 stop();let qs=rubric.map(([name,goal,tip,...items],i)=>'<article class="panel"><span class="pill">Criterio '+(i+1)+' · 2 puntos</span><h3>'+name+'</h3>'+goal+items.map(([q,opts],j)=>'<label>'+q+'<select required data-key="Prueba '+(2*i+j)+'" class="answer"><option value="">Elige una respuesta</option>'+opts.map((o,k)=>'<option value="'+k+'">'+o+'</option>').join('')+'</select></label>').join('')+'</article>').join('');
 app.innerHTML='<div class="wide stack"><div class="eyebrow">Evaluación individual</div><h1>Rúbrica e informe docente</h1><p>Cada criterio vale 2 puntos. Dos aciertos indican logro, uno indica desarrollo y cero señala qué reforzar. Las respuestas abiertas se envían íntegras para revisión pedagógica. La valoración de la propuesta no afecta la nota.</p><form class="stack" id="submission"><article class="panel"><label>Nombre o código del docente<input required maxlength="100" data-key="Docente" id="teacher"></label><label>Institución o grupo<input required maxlength="100" data-key="Grupo" id="group"></label></article>'+qs+'<article class="panel"><h3>Revisa lo que vas a entregar</h3><pre id="preview"></pre><label><input required type="checkbox"> Autorizo guardar mi identificación, respuestas y comentarios y enviar el informe al responsable del taller. No incluyo datos de estudiantes.</label><label>Código de entrega del taller<input id="workshopCode" required type="password" maxlength="64" autocomplete="off" placeholder="Solicítalo al facilitador"></label><button class="primary" id="send">Calificar y entregar informe</button> <button type="button" class="outline" onclick="localGrade()">Vista previa de la nota</button><p id="receipt" role="status"></p></article></form><pre id="graded"></pre>'+btn('Descargar informe','downloadReport()')+btn('Imprimir informe','paper($("graded").textContent)')+'</div>';restore();$('preview').textContent=Object.entries(notes()).map(([k,v])=>k+'\n'+(v||'Sin respuesta')).join('\n\n');$('submission').onsubmit=submitWork;scrollTo(0,0)
}
function notes(){return Object.fromEntries(Object.entries(answers).filter(([k])=>k.startsWith('Encuentro ')))}
function payload(){return {name:$('teacher').value.trim(),group:$('group').value.trim(),choices:[...document.querySelectorAll('.answer')].map(x=>x.value===''?-1:+x.value),notes:notes()}}
function localGrade(){try{$('graded').textContent='BORRADOR LOCAL · SIN ENTREGA\n'+grade(payload()).text}catch{$('graded').textContent='Completa las diez preguntas.'}}
function paper(t){let p=document.createElement('pre');p.textContent=t;document.body.append(p);print();p.remove()}
function file(t,n){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function downloadReport(){if(!$('graded').textContent)localGrade();file($('graded').textContent,'Informe-docente.txt')}
const GOOGLE_ENDPOINT='https://script.google.com/macros/s/AKfycbyUKQSgIfbsxrr1GNoyenoYk5MhqEybYP9IAA4px82enOoTTSaT4Zt0mWYkOmyfV0evBw/exec';
function postToGoogle(fields){
 const f=document.createElement('form');f.method='POST';f.action=GOOGLE_ENDPOINT;f.target='_blank';f.acceptCharset='UTF-8';
 for(const [k,v] of Object.entries(fields)){const x=document.createElement('input');x.type='hidden';x.name=k;x.value=v;f.append(x)}
 document.body.append(f);f.submit();f.remove();
}
function submitWork(e){
 e.preventDefault();const r=$('receipt');
 try{const p=payload();if(!p.name||!p.group||p.choices.some(x=>x<0))throw Error('Completa los datos y las diez preguntas.');
 const code=$('workshopCode').value.trim();if(!code)throw Error('Escribe el código de entrega.');
 const raw=JSON.stringify(p);if(raw.length>35000)throw Error('Reduce la extensión de las evidencias a 35 000 caracteres.');
 let old;try{old=JSON.parse(localStorage.entornoEnvio||'null')}catch{};
 const id=old&&old.raw===raw?old.id:crypto.randomUUID();try{localStorage.entornoEnvio=JSON.stringify({id,raw})}catch{};
 $('graded').textContent='BORRADOR LOCAL · PENDIENTE DE CONFIRMACIÓN\n'+grade(p).text;
 postToGoogle({action:'submit',code,payload:JSON.stringify({...p,id})});
 $('workshopCode').value='';r.textContent='Solicitud abierta en otra pestaña. Revisa allí el comprobante de Google; esta pantalla no confirma la entrega. Si falla, vuelve a intentar con las mismas respuestas.';
 }catch(err){r.textContent=err.message}
}
function panel(){stop();app.innerHTML='<div class="wide stack"><h1>Panel del facilitador</h1><article class="panel"><p>Los informes se guardan en un registro privado de Google. La clave de administración no está incluida en esta página.</p><form id="adminForm"><label>Clave privada del facilitador<input type="password" required id="key" autocomplete="off"></label><button class="primary">Consultar entregas</button></form><p id="notice" role="status"></p></article></div>';$("adminForm").onsubmit=e=>{e.preventDefault();postToGoogle({action:'list',code:$("key").value});$("key").value='';$("notice").textContent='Consulta el registro en la nueva pestaña.'};scrollTo(0,0)}
home();
