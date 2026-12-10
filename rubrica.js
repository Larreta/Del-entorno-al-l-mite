const rubric=[
['Entornos y distancia','Expresa la cercanía mediante una desigualdad estricta.','Vuelve al primer simulador y compara la distancia con dos radios.',
['¿Qué condición define el entorno abierto de centro a y radio r?',['|x−a| ≤ r','|x−a| < r','x < r'],1,'Los extremos quedan excluidos.'],
['¿En qué entornos de 2 está 1,9?',['Solo con radio 0,2 entre los dos propuestos','Solo con radio 0,05','En ambos'],0,'La distancia es 0,1, menor que 0,2 y mayor que 0,05.']],
['Interior y frontera','Distingue pertenencia, interior y frontera.','Dibuja entornos de 1 y 3 y marca su intersección con el complemento.',
['En [1,3), el punto 3 es…',['interior','exterior','frontera excluida'],2,'Todo entorno toca el conjunto y su complemento, aunque 3 no pertenece.'],
['¿Cuál es el interior de [1,3) en ℝ?',['[1,3)','(1,3)','[1,3]'],1,'Solo los puntos estrictamente intermedios admiten un entorno contenido en el conjunto.']],
['Acumulación','Identifica puntos de acumulación usando entornos reducidos.','Compara un extremo excluido con un punto aislado.',
['En [1,3) ∪ {5}, ¿cuál es aislado?',['5','1','3'],0,'El entorno de radio 1 alrededor de 5 solo contiene a 5 del conjunto.'],
['Para ser punto de acumulación de A se exige que…',['el punto pertenezca a A','algún entorno toque A','todo entorno contenga otro punto de A'],2,'Se excluye el centro y se consideran todos los radios positivos.']],
['Límite y continuidad','Compara límites laterales y distingue límite de valor puntual.','Contrasta los casos de hueco, valor redefinido y salto.',
['Si f(x)=x+2 para x distinto de 2 y f(2)=7, ¿cuál es el límite en 2?',['7','4','No existe'],1,'Ambos laterales valen 4. El valor puntual impide la continuidad.'],
['Los límites laterales son 4 y 5. El límite bilateral…',['no existe','vale 4,5','depende de f(2)'],0,'Los límites laterales deben coincidir.']],
['Justificación y transferencia didáctica','Selecciona un radio válido y reconoce evidencia de comprensión.','Solicita una predicción y una justificación para todos los puntos del entorno.',
['Para f(x)=2x en 2 y ε=0,4, ¿qué radio garantiza la tolerancia?',['0,4','0,3','0,2'],2,'El error de salida duplica al de entrada. Basta δ ≤ ε/2.'],
['¿Qué evidencia justifica la elección para cualquier ε positivo?',['Una captura de pantalla','Deducir δ=ε/2 de |2x−4|=2|x−2|','Probar tres valores'],1,'La desigualdad abarca todos los puntos del entorno reducido.']]
];
function grade(p){
 let total=0,details=[],next=[];
 rubric.forEach(([name,goal,tip,...qs],i)=>{
 let n=0,rows=qs.map(([q,opts,key,why],j)=>{let v=p.choices[2*i+j];if(!Number.isInteger(v)||!opts[v])throw Error('Falta una respuesta');let ok=v===key;n+=+ok;return q+'\nRespuesta: '+opts[v]+' ('+(ok?1:0)+'/1)\nEsperada: '+opts[key]+'\nFundamento: '+why});
 total+=n;if(n<2)next.push(tip);
 details.push((i+1)+'. '+name+' — '+n+'/2 · '+['Por fortalecer','En desarrollo','Logrado'][n]+'\nIndicador: '+goal+'\n'+rows.join('\n\n')+'\n'+(n===2?'Extensión: explica este criterio con un ejemplo propio.':'Recomendación: '+tip))
 });
 return {total,text:['INFORME INDIVIDUAL · DEL ENTORNO AL LÍMITE','Docente: '+p.name+'\nInstitución / grupo: '+p.group,'Resultado automático: '+total+'/10 ('+total*10+' %)','RÚBRICA ANALÍTICA\nCinco criterios de igual peso. Cada acierto vale un punto.\n0 = por fortalecer (ningún acierto) · 1 = en desarrollo (un acierto) · 2 = logrado (dos aciertos).',...details,'ORIENTACIÓN FORMATIVA\n'+(next.join('\n')||'Diseña un contraejemplo y aplica la microactividad en clase.'),'EVIDENCIAS Y VALORACIÓN DOCENTE · REVISIÓN CUALITATIVA\nLos comentarios, las opiniones y la coevaluación se transcriben sin alterar la nota objetiva.',...Object.entries(p.notes).sort().map(([k,v])=>k+'\n'+(v.trim()||'Sin respuesta'))].join('\n\n')}
}
