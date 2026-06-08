const modules = [
  {
    id:'mapa', title:'1. Mapa jurídico de tránsito', icon:'⚖️', level:'Base de oficina',
    intro:'Antes de contestar una consulta, la abogada debe ubicar tres cosas: autoridad competente, tipo de procedimiento y riesgo para el cliente.',
    sections:[
      {h:'Objetivo de aprendizaje', p:['Comprender cómo se organiza el tránsito en Ecuador: regulación, control, sanción, juzgamiento y trámites administrativos.','Evitar respuestas vagas como “eso ve la ANT” cuando en realidad puede intervenir GAD, juez, agente civil, Fiscalía o Policía Nacional.']},
      {h:'Instituciones clave', list:['ANT: regulación nacional, licencias, títulos habilitantes, base de datos, puntos y servicios relacionados.','GAD municipales/metropolitanos: control operativo y gestión local donde tengan competencia asumida.','Agentes Civiles de Tránsito o CTE/Policía según jurisdicción: control en vía, citaciones, retenciones y partes.','Jueces competentes: conocen impugnaciones, contravenciones y medidas según el caso.','Fiscalía: interviene cuando existen indicios de delito, lesiones graves, muerte u otras circunstancias penales.']},
      {h:'Método de atención en 5 preguntas', list:['¿Qué ocurrió exactamente?','¿Dónde ocurrió y qué autoridad intervino?','¿Hay citación, parte policial, prueba de alcoholemia, acta de retención o noticia del delito?','¿Existen heridos, fallecidos, daños materiales o vehículo retenido?','¿Qué plazo corre desde la notificación o intervención?']},
      {h:'Semáforo de riesgo', list:['Verde: consulta administrativa simple, revisión de multas o requisitos.','Amarillo: impugnación, pérdida de puntos, retención o conflicto con terceros.','Rojo: alcoholemia, lesiones, muerte, fuga, reincidencia o posible delito.']}
    ],
    cases:['Cliente llega con una citación pero no sabe quién la emitió. Identificar autoridad, fecha, lugar, placa, infracción y plazo.','Cliente dice que “le quitaron el carro”. Preguntar causa de retención, patio, parte, autoridad y documentos.'],
    quiz:[['¿Qué es lo primero que debe identificar la abogada?','La autoridad competente y el tipo de procedimiento.'],['¿Cuándo pasa de tránsito administrativo a penal?','Cuando hay posible delito: lesiones, muerte, alcoholemia relevante u otras conductas tipificadas.']]
  },
  {
    id:'multas', title:'2. Multas e impugnaciones', icon:'🧾', level:'Alta demanda',
    intro:'Las multas son la puerta de entrada de muchos clientes. La clave está en verificar notificación, plazo, autoridad, prueba y conveniencia económica de impugnar.',
    sections:[
      {h:'Concepto práctico', p:['Una multa de tránsito nace de una citación o registro de infracción. Para atenderla no basta saber el valor: hay que revisar si fue emitida correctamente, si fue notificada y si todavía se puede impugnar.']},
      {h:'Checklist de atención', list:['Pedir cédula, placa, licencia y documento de citación.','Consultar historial de citaciones y puntos en plataformas oficiales disponibles.','Verificar fecha de emisión y notificación.','Identificar infracción concreta y autoridad emisora.','Revisar si existe evidencia: foto, radar, agente, video, parte o acta.','Decidir: pagar, impugnar, pedir revisión o preparar defensa.']},
      {h:'Criterio para impugnar', list:['Impugnar cuando exista error de placa, falta de notificación, inconsistencia de lugar/fecha, ausencia de evidencia o vulneración del debido proceso.','No prometer eliminación de multas: explicar escenarios, costos, plazos y probabilidad.','Comparar costo jurídico vs valor de la multa. No todo caso conviene litigar.']},
      {h:'Guion breve al cliente', p:['“Primero vamos a verificar quién emitió la multa, cuándo fue notificada, qué prueba existe y si aún estamos dentro del plazo para actuar. Con eso decidimos si conviene impugnar o pagar para evitar mayores recargos o problemas de matrícula.”']}
    ],
    cases:['Cliente afirma que nunca fue notificado de una multa por radar. Revisar fecha, evidencia, autoridad y vía de notificación.','Cliente tiene multas acumuladas y no puede matricular. Priorizar consulta oficial, liquidación y estrategia de pago/impugnación.','Cliente vendió el vehículo y siguen llegando multas. Revisar contrato, traspaso, bloqueo y responsabilidades.'],
    quiz:[['¿Toda multa se debe impugnar?','No. Se analiza prueba, plazo, valor, costo y posibilidad real de éxito.'],['¿Qué dato es indispensable?','Fecha de notificación o emisión, autoridad y documento de citación.']]
  },
  {
    id:'puntos', title:'3. Pérdida y recuperación de puntos', icon:'🪪', level:'Consulta frecuente',
    intro:'El cliente normalmente llega cuando ya está suspendido o cerca de quedarse sin puntos. Aquí la respuesta debe ser clara, rápida y realista.',
    sections:[
      {h:'Idea central', p:['El sistema de puntos busca controlar la conducta del conductor. Las infracciones pueden reducir puntos y, cuando el saldo se agota o se configura una suspensión, el conductor enfrenta consecuencias administrativas y legales.']},
      {h:'Checklist de oficina', list:['Consultar puntos actuales de licencia.','Revisar historial de infracciones.','Identificar si existe suspensión vigente.','Revisar si hay multas pendientes.','Diferenciar recuperación voluntaria, curso autorizado y otras vías aplicables según normativa vigente.','Advertir riesgo de conducir con licencia suspendida o sin puntos.']},
      {h:'Preguntas de diagnóstico', list:['¿Cuántos puntos tiene actualmente?','¿Desde cuándo aparece la reducción?','¿Qué infracciones originaron la pérdida?','¿Tiene multas impagas?','¿Necesita conducir para trabajar?','¿Ya realizó cursos de recuperación antes?']},
      {h:'Respuesta modelo', p:['“Primero verificamos el saldo real de puntos y si existe suspensión. Luego revisamos si procede recuperación mediante curso autorizado o si hay que resolver multas/impugnaciones pendientes. Mientras exista suspensión, conducir puede agravar el problema.”']}
    ],
    cases:['Chofer profesional tiene pocos puntos y trabaja conduciendo. Elaborar plan preventivo y revisión de infracciones.','Cliente perdió todos los puntos y quiere conducir mañana. Explicar límites, riesgos y ruta legal.','Cliente dice que le bajaron puntos por una multa que impugnó. Verificar estado del proceso.'],
    quiz:[['¿Qué se revisa primero?','Saldo de puntos, suspensión y multas pendientes.'],['¿Qué error debe evitarse?','Decirle que puede conducir sin revisar si tiene suspensión vigente.']]
  },
  {
    id:'accidentes', title:'4. Accidentes de tránsito', icon:'🚗', level:'Prioridad máxima',
    intro:'Los accidentes requieren pensamiento litigante: hechos, pruebas, responsabilidad, daños y vía de reclamación.',
    sections:[
      {h:'Primeros 10 minutos de entrevista', list:['Escuchar relato sin interrumpir.','Ubicar fecha, hora y lugar exacto.','Identificar vehículos, conductores, propietarios y aseguradoras.','Preguntar si hubo heridos, fallecidos, fuga o alcohol.','Solicitar parte policial, fotos, videos, proformas, facturas y datos de testigos.','Definir si estamos frente a reclamo civil, contravención, trámite administrativo o posible delito.']},
      {h:'Elementos jurídicos básicos', list:['Conducta: qué hizo o dejó de hacer cada conductor.','Daño: material, físico, económico o moral.','Nexo causal: relación entre conducta y resultado.','Culpa: negligencia, imprudencia, impericia o inobservancia normativa.','Prueba: todo lo que permite demostrar la versión del cliente.']},
      {h:'Pruebas importantes', list:['Parte policial y croquis.','Fotografías de posición final, daños, señales y vía.','Videos de cámaras cercanas.','Testigos.','Informes médicos si hay lesionados.','Proformas y facturas de reparación.','Informe pericial si es necesario.']},
      {h:'Daños reclamables', list:['Daño emergente: gastos reales de reparación, grúa, medicina, etc.','Lucro cesante: ingresos dejados de percibir, especialmente taxis, transporte o trabajo dependiente del vehículo.','Daño moral: debe argumentarse y probarse según caso.','Gastos médicos: facturas, recetas, certificados, rehabilitación.']},
      {h:'Guion profesional', p:['“Vamos a separar tres cosas: quién fue responsable, qué daños se pueden probar y qué vía conviene usar. Sin prueba, el caso se vuelve palabra contra palabra; por eso hoy necesitamos reunir documentos, fotos, testigos y parte policial.”']}
    ],
    cases:['Cliente fue chocado por detrás. Revisar presunción práctica, distancia, parte, daños y seguro.','Accidente en intersección con semáforo. Buscar cámaras, testigos y señalización.','Motociclista lesionado. Priorizar certificados médicos, incapacidad, parte y posible vía penal.','El otro conductor huyó. Levantar denuncia/noticia, cámaras y datos de placa.'],
    quiz:[['¿Qué diferencia a un caso fuerte de uno débil?','La prueba: documentos, imágenes, testigos, parte y pericias.'],['¿Qué debe preguntarse siempre?','Si hubo heridos, alcohol, fuga, fallecidos o vehículo retenido.']]
  },
  {
    id:'liberacion', title:'5. Liberación de vehículos retenidos', icon:'🅿️', level:'Urgente',
    intro:'El cliente quiere sacar el vehículo rápido. La abogada debe ubicar causa de retención, autoridad, patio, requisitos y pagos.',
    sections:[
      {h:'Causas frecuentes', list:['Accidente de tránsito.','Conducción en estado de embriaguez.','Falta de documentos habilitantes.','Infracciones que ameritan retención según normativa aplicable.','Orden judicial o administrativa.']},
      {h:'Checklist documental', list:['Cédula del propietario o autorizado.','Matrícula.','Licencia del conductor cuando corresponda.','Parte, acta o boleta de retención.','Certificado o comprobantes de pago si aplica.','Autorización, poder o documento que acredite representación.','Requisitos específicos del patio o autoridad competente.']},
      {h:'Ruta de trabajo', list:['Identificar dónde está el vehículo.','Leer la causa exacta de retención.','Determinar autoridad que puede autorizar salida.','Verificar multas, tasas, garaje, grúa y documentos.','Preparar solicitud o acompañamiento.','No prometer salida inmediata si hay causa penal o judicial.']},
      {h:'Guion al cliente', p:['“Para liberar el vehículo no basta pagar el patio. Necesitamos saber por qué fue retenido y qué autoridad debe autorizar la salida. Hoy revisamos documentos, deuda, parte y requisitos del patio.”']}
    ],
    cases:['Vehículo retenido por accidente sin heridos. Revisar parte, responsabilidad y autorización.','Vehículo retenido por alcoholemia. Evaluar procedimiento, sanción y autorización.','Propietario no era quien conducía. Revisar representación, matrícula y responsabilidad.'],
    quiz:[['¿Qué se necesita saber primero?','Causa de retención y autoridad competente.'],['¿Qué no debe prometerse?','Liberación inmediata sin verificar causa, pagos y orden necesaria.']]
  },
  {
    id:'embriaguez', title:'6. Conducción en estado de embriaguez', icon:'🚨', level:'Riesgo alto',
    intro:'Tema sensible y urgente. Requiere precisión, prudencia y defensa técnica. No se minimiza: se identifica sanción, procedimiento y riesgos.',
    sections:[
      {h:'Primer filtro', list:['¿Fue operativo o accidente?','¿Existe prueba de alcoholemia/alcoholímetro?','¿Hubo lesiones o muerte?','¿El conductor aceptó, se negó o hay discusión sobre procedimiento?','¿Hubo detención, audiencia o citación?','¿Existe reincidencia?']},
      {h:'Riesgos jurídicos', list:['Multa.','Reducción de puntos.','Suspensión de licencia.','Privación de libertad según el caso.','Agravamiento si hubo accidente, lesionados o fallecidos.']},
      {h:'Defensa técnica responsable', list:['Revisar legalidad del procedimiento.','Solicitar documentos: parte, prueba, acta, cadena de custodia si aplica.','Verificar derechos del detenido o citado.','No construir versiones falsas.','Explicar consecuencias reales al cliente y familia.']},
      {h:'Guion de contención', p:['“Este caso debe tratarse con seriedad. Primero revisaremos el parte, la prueba de alcoholemia, si hubo accidente o heridos, y el estado procesal. Con eso definimos una defensa técnica responsable.”']}
    ],
    cases:['Cliente detenido en operativo con resultado positivo. Revisar prueba, acta, citación y audiencia.','Cliente causa accidente y aparece alcohol. Evaluar posible agravamiento y daños.','Cliente se negó a la prueba. Revisar consecuencia legal y procedimiento.','Familia llega desesperada preguntando si irá preso. Explicar sin prometer resultados.'],
    quiz:[['¿Qué agrava el escenario?','Accidente, lesiones, muerte, fuga o reincidencia.'],['¿Qué se revisa siempre?','Parte, prueba, procedimiento, derechos y estado del proceso.']]
  },
  {
    id:'oficina', title:'7. Simulador de atención', icon:'📞', level:'Práctica bajo presión',
    intro:'Este módulo entrena respuestas rápidas para atención inicial en oficina. La meta no es improvisar bonito, sino ordenar el caso.',
    sections:[
      {h:'Formato de respuesta de 2 minutos', list:['Problema: qué necesita el cliente.','Norma/vía: administrativa, contravencional, civil o penal.','Riesgo: multa, puntos, licencia, vehículo, libertad, indemnización.','Prueba: qué documentos faltan.','Acción: siguiente paso concreto.']},
      {h:'Frase de cierre profesional', p:['“Con esta información puedo darle una orientación inicial. Para tomar una acción formal necesito revisar documentos completos y confirmar plazos, autoridad y estado del trámite.”']},
      {h:'100 preguntas para entrenar', list:['¿Puedo impugnar una multa de radar?','¿Qué pasa si no pago una multa?','¿Por qué no puedo matricular?','¿Cómo recupero puntos?','¿Puedo conducir con cero puntos?','¿Qué hago si me chocaron?','¿Qué hago si choqué?','¿Qué valor tiene el parte policial?','¿Puedo reclamar lucro cesante?','¿Cómo saco mi carro del patio?','¿Qué pasa si manejé con alcohol?','¿Qué pasa si me negué al alcoholímetro?','¿Qué pasa si hubo heridos?','¿Qué hago si el otro conductor huyó?','¿Qué pasa si el vehículo está a nombre de otra persona?']}
    ],
    cases:['Simular 20 llamadas de clientes. Cada respuesta máximo 2 minutos.','Simular 10 consultas presenciales con documentos incompletos.','Simular 5 casos urgentes: alcoholemia, vehículo retenido, accidente con lesionado, multa no notificada, pérdida total de puntos.'],
    quiz:[['¿Cuál es el método de respuesta rápida?','Problema, vía, riesgo, prueba y acción.'],['¿Qué frase protege profesionalmente?','Que la orientación es inicial hasta revisar documentos y plazos.']]
  }
];

const menu = document.getElementById('menu');
const homeCards = document.getElementById('homeCards');
const moduleView = document.getElementById('moduleView');
const home = document.getElementById('home');
const searchInput = document.getElementById('searchInput');

function renderMenu(items=modules){
  menu.innerHTML='';
  items.forEach(m=>{
    const b=document.createElement('button');
    b.className='navbtn'; b.textContent=`${m.icon} ${m.title}`;
    b.onclick=()=>renderModule(m.id);
    menu.appendChild(b);
  });
}
function renderHome(){
  homeCards.innerHTML=modules.map(m=>`<div class="card"><h3>${m.icon} ${m.title}</h3><p>${m.intro}</p><span class="tag">${m.level}</span></div>`).join('');
}
function renderModule(id){
  const m=modules.find(x=>x.id===id); if(!m)return;
  home.classList.remove('active'); moduleView.classList.add('active');
  document.querySelectorAll('.navbtn').forEach(btn=>btn.classList.toggle('active',btn.textContent.includes(m.title)));
  moduleView.innerHTML=`
    <h2>${m.icon} ${m.title}</h2>
    <p class="subtitle2"><strong>Nivel:</strong> ${m.level}</p>
    <div class="box"><p>${m.intro}</p></div>
    ${m.sections.map(s=>`<section><h3>${s.h}</h3>${s.p? s.p.map(x=>`<p>${x}</p>`).join(''):''}${s.list?`<ul>${s.list.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</section>`).join('')}
    <h3>Casos prácticos</h3>${m.cases.map(c=>`<div class="case">${c}</div>`).join('')}
    <h3>Mini examen</h3><div class="quiz">${m.quiz.map((q,i)=>`<div class="box"><strong>${i+1}. ${q[0]}</strong><button onclick="toggleAnswer(${i})">Ver respuesta</button><div class="answer" id="ans${i}">${q[1]}</div></div>`).join('')}</div>
  `;
  window.scrollTo(0,0);
}
function toggleAnswer(i){document.getElementById('ans'+i).classList.toggle('show')}
searchInput.addEventListener('input',e=>{
  const q=e.target.value.toLowerCase().trim();
  if(!q){renderMenu();return;}
  const filtered=modules.filter(m=>JSON.stringify(m).toLowerCase().includes(q));
  renderMenu(filtered);
});
document.getElementById('printBtn').onclick=()=>window.print();
renderMenu(); renderHome();
