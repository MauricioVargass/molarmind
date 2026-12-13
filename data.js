/* Contenido de tratamientos y artículos del blog (editable) */
const TRATAMIENTOS = {
limpieza:{
  titulo:"Limpieza dental (profilaxis)", etiqueta:"Prevención", opt:"Limpieza dental", img:"img/foto0.jpg",
  intro:"La limpieza dental, o profilaxis, es un procedimiento preventivo que elimina la placa bacteriana, los restos de comida y las manchas superficiales que el cepillado diario no logra retirar. Es la base de una boca sana y de un aliento fresco.",
  quien:["Pacientes sin enfermedad periodontal avanzada que quieren mantener su salud oral.","Personas con manchas por café, té, tabaco o alimentos.","Quienes se preparan para otro tratamiento (restauraciones, prótesis) y necesitan una boca limpia.","Niños y adultos como control de rutina, generalmente cada 6 meses."],
  pasos:["Evaluación inicial de dientes y encías para detectar caries, inflamación o sarro.","Remoción de placa y sarro superficial con ultrasonido o instrumental manual.","Pulido de las superficies dentales con pasta profiláctica para retirar manchas.","Uso de hilo dental para limpiar entre los dientes y enjuague.","Aplicación de flúor cuando está indicado y recomendaciones de higiene personalizadas."],
  duracion:"Aproximadamente 30 a 45 minutos, en una sola sesión.",
  cuidados:["Es normal una ligera sensibilidad por uno o dos días.","Evita alimentos muy pigmentados (café, vino tinto) durante las primeras horas.","Mantén un cepillado de 2 minutos, 3 veces al día, y usa hilo dental a diario.","Repite la limpieza cada 6 meses o según te indique tu odontóloga."],
  nota:"La limpieza no es dolorosa. Si tus encías sangran al cepillarte, no lo postergues: puede ser señal de gingivitis."
},
detartraje:{
  titulo:"Detartraje (remoción de sarro)", etiqueta:"Prevención · Periodoncia", opt:"Detartraje", img:"img/foto1.jpg",
  intro:"El sarro es placa bacteriana endurecida que se adhiere al diente y no se puede quitar cepillándose. El detartraje lo remueve de forma profesional, sobre y bajo la línea de la encía, deteniendo la inflamación y protegiendo el hueso que sostiene tus dientes.",
  quien:["Personas con sarro visible (depósitos amarillentos o marrones junto a la encía).","Pacientes con encías rojas, inflamadas o que sangran fácilmente.","Quienes tienen mal aliento persistente.","Pacientes con gingivitis o inicio de enfermedad periodontal."],
  pasos:["Diagnóstico: revisión de encías y, si es necesario, medición de bolsas periodontales.","Anestesia tópica o local en caso de sensibilidad.","Remoción del sarro con ultrasonido y curetas manuales.","Irrigación de la zona y pulido de las superficies.","Indicaciones de higiene y programación de controles."],
  duracion:"De 45 a 60 minutos; en casos extensos puede dividirse en dos citas.",
  cuidados:["Puede haber leve sangrado y sensibilidad los primeros días.","Cepilla con suavidad y usa un cepillo de cerdas blandas.","Enjuagues con agua tibia con sal pueden ayudar a la cicatrización.","Mantén controles cada 3 a 6 meses si tu odontóloga lo indica."],
  nota:"Eliminar el sarro a tiempo evita que la gingivitis avance a periodontitis, que sí puede provocar pérdida dental."
},
restauraciones:{
  titulo:"Curaciones y restauraciones con resina", etiqueta:"Operatoria dental", opt:"Curación / restauración", img:"img/foto4.jpg",
  intro:"Una curación o restauración consiste en retirar el tejido dental dañado por caries o fracturas y reconstruir el diente con resina compuesta, un material del color del diente que devuelve forma, función y estética.",
  quien:["Pacientes con caries (manchas oscuras, hoyos o dolor al comer dulces o frío).","Dientes fracturados o desgastados.","Restauraciones antiguas filtradas o en mal estado.","Niños y adultos con lesiones cariosas de tamaño pequeño a moderado."],
  pasos:["Diagnóstico clínico y, de ser necesario, radiografía.","Anestesia local para que el procedimiento sea cómodo.","Eliminación cuidadosa de la caries y preparación de la cavidad.","Aislamiento del diente, aplicación del adhesivo y colocación de la resina por capas.","Fotopolimerización con luz especial para endurecer el material.","Ajuste de la mordida y pulido final."],
  duracion:"30 a 60 minutos por diente, según el tamaño de la lesión.",
  cuidados:["Evita masticar duro hasta que pase la anestesia.","Una leve sensibilidad inicial es normal y suele desaparecer.","Cepillado e hilo dental diarios para evitar nuevas caries.","Acude a control cada 6 meses."],
  nota:"Mientras más temprano se trate una caries, más pequeña y sencilla será la restauración. Si el diente ya duele de forma espontánea, puede requerir endodoncia."
},
incrustaciones:{
  titulo:"Incrustaciones dentales", etiqueta:"Rehabilitación", opt:"Incrustación", img:"img/foto0.jpg",
  intro:"Las incrustaciones (inlays y onlays) son restauraciones indirectas: se fabrican fuera de la boca, en resina o cerámica, y luego se cementan. Se usan cuando el diente perdió demasiada estructura para una resina directa, pero aún no necesita una corona completa.",
  quien:["Molares y premolares con caries extensas.","Dientes con restauraciones grandes que se han fracturado.","Pacientes que buscan una solución más duradera y estética que una resina grande.","Casos donde se quiere conservar la mayor cantidad posible de diente sano."],
  pasos:["Evaluación y planificación del caso.","Preparación del diente bajo anestesia local, retirando la zona dañada.","Toma de impresión (física o digital) y selección del color.","Colocación de una restauración provisional mientras se fabrica la pieza.","En la segunda cita: prueba, ajuste y cementado definitivo de la incrustación.","Control de la mordida y pulido."],
  duracion:"Dos citas de 45 a 60 minutos, con una semana aproximada entre ambas.",
  cuidados:["Cuida el provisional: evita alimentos pegajosos o muy duros.","Tras el cementado, mantén higiene minuciosa en los bordes.","Controles periódicos para vigilar el sellado."],
  nota:"Con buen cuidado, una incrustación puede durar muchos años y proteger al diente de fracturas."
},
exodoncias:{
  titulo:"Exodoncias (extracciones dentales)", etiqueta:"Cirugía oral", opt:"Exodoncia", img:"img/foto3.jpg",
  intro:"La exodoncia es la extracción de un diente. Siempre se plantea como última opción, cuando el diente no se puede conservar o su presencia perjudica la salud oral. Se realiza con anestesia y técnica cuidadosa para que sea lo más cómoda posible.",
  quien:["Dientes con destrucción tan grande que no se pueden restaurar.","Dientes con enfermedad periodontal avanzada y gran movilidad.","Restos radiculares o piezas con infección recurrente.","Dientes que bloquean la erupción de otros o que se indican por razones ortodóncicas o protésicas."],
  pasos:["Historia clínica y radiografía para planificar la extracción.","Anestesia local y verificación de que la zona está adormecida.","Aflojamiento del diente con instrumentos específicos y extracción.","Limpieza de la cavidad y, si hace falta, puntos de sutura.","Colocación de gasa con presión y entrega de indicaciones por escrito."],
  duracion:"20 a 40 minutos, según la complejidad.",
  cuidados:["Muerde la gasa 30 a 40 minutos para controlar el sangrado.","Durante las primeras 24 horas: no escupir con fuerza, no usar sorbetes, no fumar ni enjuagarte.","Dieta blanda y fría el primer día.","Toma solo los medicamentos indicados y aplica frío por fuera de la zona.","Si hay sangrado abundante, fiebre o dolor creciente, consulta de inmediato."],
  nota:"Tras una extracción conviene conversar sobre cómo reponer el diente (prótesis o implante) para evitar que se muevan los dientes vecinos."
},
protesis:{
  titulo:"Prótesis dental", etiqueta:"Rehabilitación", opt:"Prótesis dental", img:"img/foto0.jpg",
  intro:"La prótesis dental reemplaza dientes perdidos para recuperar la masticación, la pronunciación y la estética de la sonrisa. Puede ser removible (se retira para higienizarla) o fija (cementada sobre dientes o implantes).",
  quien:["Personas que han perdido uno, varios o todos sus dientes.","Adultos mayores que necesitan recuperar la función masticatoria.","Pacientes que quieren mejorar su sonrisa y el soporte de labios y mejillas.","Quienes tras una extracción desean reponer la pieza."],
  pasos:["Evaluación completa y preparación previa de la boca (tratamientos pendientes).","Impresiones para obtener el modelo de estudio.","Registro de la mordida y selección del color y forma de los dientes.","Prueba de la prótesis en cera para validar estética y ajuste.","Instalación definitiva, con ajustes para que sea cómoda.","Controles posteriores para afinar detalles."],
  duracion:"Varias citas, por lo general entre 3 y 5, distribuidas en algunas semanas.",
  cuidados:["Retira y limpia la prótesis removible después de cada comida con cepillo suave y jabón neutro.","Retírala para dormir y guárdala en agua.","Nunca uses pasta abrasiva ni agua hirviendo.","Acude a control al menos una vez al año: la boca cambia con el tiempo."],
  nota:"Las primeras semanas pueden requerir adaptación al hablar y masticar. Los ajustes son parte normal del proceso."
},
endodoncia:{
  titulo:"Endodoncia (tratamiento de conductos)", etiqueta:"Endodoncia", opt:"Endodoncia", img:"img/foto14.jpg",
  intro:"La endodoncia trata el interior del diente cuando la pulpa (el “nervio”) se inflama o se infecta por una caries profunda, un golpe o una fractura. Se limpia el conducto, se desinfecta y se sella, conservando el diente en lugar de extraerlo.",
  quien:["Dolor intenso, espontáneo o nocturno en un diente.","Sensibilidad prolongada al frío o al calor.","Diente oscurecido tras un golpe.","Absceso, flemón o fístula (“granito”) en la encía.","Caries profundas cercanas a la pulpa."],
  pasos:["Diagnóstico con pruebas clínicas y radiografía periapical.","Anestesia local profunda.","Aislamiento del diente con dique de goma para mantenerlo limpio.","Apertura del diente, remoción de la pulpa y medición del largo de los conductos.","Limpieza, conformación y desinfección con irrigantes.","Obturación (sellado) de los conductos con material biocompatible.","Restauración provisional o definitiva; muchas veces se requiere después espigo muñón y corona."],
  duracion:"Una a tres sesiones de 45 a 90 minutos, según el diente y la infección.",
  cuidados:["Puede haber molestia al morder unos días; se controla con la medicación indicada.","Evita masticar sobre ese diente hasta que se restaure definitivamente.","No abandones el tratamiento: el diente debe restaurarse para protegerlo.","Controles radiográficos periódicos."],
  nota:"Con la anestesia actual, la endodoncia no tiene por qué doler; es el dolor previo el que la hace necesaria."
},
periodoncia:{
  titulo:"Periodoncia (cuidado de encías)", etiqueta:"Periodoncia", opt:"Periodoncia", img:"img/foto2.jpg",
  intro:"La periodoncia se ocupa de las encías y del hueso que sostienen los dientes. Trata la gingivitis (inflamación reversible) y la periodontitis (daño de los tejidos de soporte), principal causa de pérdida dental en adultos.",
  quien:["Encías rojas, inflamadas o que sangran al cepillarte.","Mal aliento persistente.","Retracción de encías o dientes que se ven “más largos”.","Dientes que se mueven o se han separado.","Pacientes con diabetes, fumadores o antecedentes familiares de enfermedad periodontal."],
  pasos:["Evaluación periodontal: sondaje, movilidad y radiografías.","Instrucción de higiene y control de placa.","Raspado y alisado radicular (limpieza profunda bajo la encía), con anestesia si es necesario.","Reevaluación a las pocas semanas para medir la respuesta.","Fase de mantenimiento con controles periódicos."],
  duracion:"Varias sesiones de 45 a 60 minutos, seguidas de mantenimiento cada 3 a 4 meses.",
  cuidados:["Higiene meticulosa: cepillo suave, hilo dental o cepillos interdentales.","Enjuague antiséptico solo si se indica.","Dejar de fumar mejora notablemente el pronóstico.","No faltar a los controles de mantenimiento."],
  nota:"La enfermedad periodontal suele ser indolora al inicio; el sangrado de encías es la señal de alerta más temprana."
},
espigo:{
  titulo:"Espigo muñón", etiqueta:"Rehabilitación", opt:"Espigo muñón", img:"img/foto14.jpg",
  intro:"Cuando un diente tratado con endodoncia pierde gran parte de su estructura, se refuerza con un espigo (un poste) alojado en el conducto y un muñón que reconstruye la porción coronaria. Sirve como base firme para colocar una corona.",
  quien:["Dientes con endodoncia y poca estructura remanente.","Piezas muy destruidas por caries o fracturas que serán rehabilitadas con corona.","Pacientes que desean conservar su diente natural en lugar de extraerlo."],
  pasos:["Evaluación radiográfica del tratamiento de conductos previo.","Desobturación parcial del conducto y preparación del espacio para el espigo.","Prueba del espigo (de fibra de vidrio, metálico o colado según el caso).","Cementado del espigo y reconstrucción del muñón.","Tallado del muñón para recibir la corona e impresión.","Colocación de provisional y, luego, de la corona definitiva."],
  duracion:"Una o dos citas de 45 a 60 minutos, previas a la corona.",
  cuidados:["Evita morder alimentos duros con ese diente mientras tenga provisional.","Higiene cuidadosa del borde de la encía.","Completar el tratamiento con la corona definitiva para proteger el diente."],
  nota:"El espigo no es un tratamiento por sí solo: es un paso dentro de la rehabilitación del diente con endodoncia."
},
odontopediatria:{
  titulo:"Odontopediatría", etiqueta:"Niños y adolescentes", opt:"Odontopediatría", img:"img/foto8.jpg",
  intro:"La odontopediatría cuida la salud oral desde la erupción del primer diente hasta la adolescencia. Combina prevención, tratamientos adaptados a cada edad y un trato lúdico y paciente para que los niños pierdan el miedo al dentista.",
  quien:["Bebés desde la erupción del primer diente (primera visita alrededor del año).","Niños con caries, dolor o dientes golpeados.","Niños que necesitan sellantes, flúor o control del cambio de dientes.","Familias que desean orientación sobre alimentación, chupón, biberón y hábitos."],
  pasos:["Primera cita de conocimiento: juego, “mostrar-decir-hacer” y revisión suave.","Evaluación de dientes, encías, mordida y hábitos.","Profilaxis y aplicación de flúor.","Sellantes de fosas y fisuras en molares permanentes recién erupcionados.","Restauraciones, pulpotomías o exodoncias de dientes temporales cuando se requieren.","Orientación a padres sobre cepillado, dieta y controles."],
  duracion:"Citas cortas de 20 a 40 minutos, adaptadas a la atención del niño.",
  cuidados:["Supervisar el cepillado hasta aproximadamente los 8 años.","Usar pasta con flúor en la cantidad adecuada para la edad.","Limitar azúcares y jugos entre comidas.","Controles cada 6 meses."],
  nota:"Los dientes de leche importan: guardan el espacio de los definitivos y, si se enferman, pueden afectar a los dientes permanentes."
},
cirugia:{
  titulo:"Cirugía oral menor", etiqueta:"Cirugía oral", opt:"Cirugía oral", img:"img/foto3.jpg",
  intro:"Incluye procedimientos quirúrgicos de baja complejidad en la boca, como extracciones complejas, remoción de restos radiculares o cirugías de tejidos blandos. Se realizan en un entorno controlado, con asepsia estricta y anestesia local.",
  quien:["Dientes fracturados a nivel de la encía o con raíces complejas.","Restos radiculares que no pueden extraerse de forma convencional.","Pacientes que requieren preparar la boca antes de una prótesis.","Lesiones o tejidos que necesitan ser evaluados o removidos."],
  pasos:["Historia clínica detallada y evaluación de salud general.","Estudios de apoyo (radiografías) para planificar el abordaje.","Anestesia local y preparación del campo estéril.","Procedimiento quirúrgico con técnica atraumática.","Sutura y control del sangrado.","Indicaciones postoperatorias y cita de retiro de puntos."],
  duracion:"De 30 a 60 minutos, según el procedimiento.",
  cuidados:["Aplicar frío externo las primeras 24 horas.","Reposo relativo y dieta blanda.","Higiene suave sin tocar la zona operada.","Tomar solo la medicación indicada y acudir al control de puntos."],
  nota:"Es indispensable informar enfermedades o medicamentos (por ejemplo, anticoagulantes) antes de cualquier cirugía."
},
diagnostico:{
  titulo:"Diagnóstico y prevención", etiqueta:"Primera consulta", opt:"Evaluación / consulta", img:"img/foto1.jpg",
  intro:"Todo buen tratamiento empieza con un buen diagnóstico. La consulta de evaluación permite conocer el estado real de tu boca, detectar problemas a tiempo y diseñar un plan de tratamiento ordenado y claro.",
  quien:["Cualquier persona que no se haya revisado en el último año.","Pacientes con molestias, sangrado o sensibilidad.","Quienes desean conocer qué tratamientos necesitan y en qué orden.","Familias que quieren iniciar controles preventivos."],
  pasos:["Conversación sobre tus molestias, antecedentes médicos y hábitos.","Examen clínico de dientes, encías, mucosas y mordida.","Radiografías cuando son necesarias.","Explicación de los hallazgos en lenguaje sencillo.","Plan de tratamiento por prioridades: urgente, necesario y estético.","Educación en higiene oral personalizada."],
  duracion:"Entre 30 y 45 minutos.",
  cuidados:["Lleva tus radiografías o exámenes previos si los tienes.","Informa alergias y medicamentos que tomas.","Sigue el orden del plan acordado para evitar que los problemas empeoren."],
  nota:"Es el mejor primer paso: sin compromiso, conociendo tus opciones y con total claridad."
}
};

const ARTICULOS = [
{ id:"limpieza-frecuencia", cat:"Prevención", titulo:"¿Cada cuánto debo hacerme una limpieza dental?", img:"img/foto0.jpg", pos:"center 30%", min:3,
  resumen:"Lo ideal es una vez cada seis meses, aunque depende de tu historial y tus hábitos.",
  cuerpo:["La recomendación general es realizar una limpieza (profilaxis) cada seis meses. Es un intervalo que permite retirar la placa y el sarro antes de que causen caries o inflamación de las encías.","Hay personas que necesitan controles más frecuentes: quienes tienen antecedentes de enfermedad periodontal, fuman, tienen diabetes, usan ortodoncia o producen sarro con rapidez. En esos casos, cada tres o cuatro meses puede ser lo adecuado.","¿Y si me cepillo muy bien? Aun con una excelente higiene, hay zonas que el cepillo y el hilo no alcanzan. Además, el sarro ya formado solo se retira con instrumental profesional.","Señales de que necesitas una limpieza pronto: sangrado al cepillarte, mal aliento que no se va, manchas visibles o sensación de dientes “ásperos”."] },
{ id:"primera-visita-ninos", cat:"Odontopediatría", titulo:"Primera visita al dentista: cómo preparar a tu hijo", img:"img/foto8.jpg", pos:"center 55%", min:4,
  resumen:"Una experiencia positiva desde pequeños construye hábitos para toda la vida.",
  cuerpo:["La primera visita se recomienda alrededor del año de edad o cuando aparece el primer diente. Más que un tratamiento, es una cita de conocimiento y prevención.","Habla con tu hijo con naturalidad y evita palabras como “dolor”, “inyección” o “no te va a doler”. Usa expresiones positivas: “el doctor va a contar tus dientes y a hacerles cosquillas”.","Programa la cita en un horario en el que esté descansado y con hambre ya satisfecha. Los niños cansados o con hambre colaboran menos.","Nunca uses la visita al dentista como amenaza o castigo. Queremos que lo asocien con cuidado, no con miedo.","Durante la cita, la técnica “mostrar-decir-hacer” permite que el niño conozca cada instrumento antes de que se use."] },
{ id:"cuidado-protesis", cat:"Rehabilitación", titulo:"Prótesis dental: cuidados para que duren más", img:"img/foto1.jpg", pos:"center 35%", min:3,
  resumen:"Una buena higiene y controles regulares prolongan la vida de tu prótesis.",
  cuerpo:["Limpia tu prótesis removible todos los días, de preferencia después de cada comida, con un cepillo suave y jabón neutro. Evita las pastas dentales abrasivas porque la rayan y favorecen la acumulación de bacterias.","Retírala por la noche para que tus encías descansen y guárdala sumergida en agua o en una solución limpiadora específica.","Nunca la expongas a agua hirviendo: puede deformarla. Y manéjala sobre una toalla o lavatorio con agua para evitar que se rompa si se cae.","Acude a control al menos una vez al año. Con el tiempo el hueso y la encía cambian, y la prótesis necesita rebasados o ajustes para seguir siendo cómoda y funcional."] },
{ id:"encias-sangrado", cat:"Periodoncia", titulo:"Si te sangran las encías, no lo ignores", img:"img/foto2.jpg", pos:"center 30%", min:3,
  resumen:"El sangrado es la primera señal de inflamación y casi siempre es reversible si se actúa a tiempo.",
  cuerpo:["Muchas personas creen que sangrar al cepillarse es normal. No lo es: indica inflamación causada por la placa acumulada en la línea de la encía.","La buena noticia: la gingivitis es completamente reversible con una limpieza profesional y una buena higiene en casa.","Si se deja avanzar, puede convertirse en periodontitis, donde se pierde el hueso que sostiene los dientes. En esa etapa el daño ya no se recupera, solo se controla.","¿Qué hacer? Cepíllate con suavidad (no dejes de cepillar la zona que sangra), usa hilo dental a diario y agenda una evaluación para descartar sarro o enfermedad periodontal."] },
{ id:"endodoncia-mitos", cat:"Endodoncia", titulo:"Endodoncia: 5 mitos que debes dejar de creer", img:"img/foto14.jpg", pos:"center 40%", min:4,
  resumen:"No, no duele como se cuenta. Aclaramos las dudas más comunes sobre el tratamiento de conductos.",
  cuerpo:["Mito 1: “La endodoncia duele muchísimo”. Con anestesia local el procedimiento es similar a una restauración grande. El dolor lo causa la infección que ya existía.","Mito 2: “Es mejor sacar el diente”. Conservar tu diente natural casi siempre es mejor que extraerlo; mantiene el hueso y evita mover los dientes vecinos.","Mito 3: “Un diente sin nervio está muerto y se cae”. Con una buena restauración (muchas veces espigo muñón y corona), el diente puede durar muchos años.","Mito 4: “Si no me duele, no necesito tratamiento”. Algunas infecciones avanzan sin síntomas; el dolor puede desaparecer cuando el nervio muere, pero la infección continúa.","Mito 5: “Hay que hacerlo en una sola cita”. Depende del caso: algunas infecciones requieren medicación intermedia y más de una sesión."] },
{ id:"muelas-juicio", cat:"Cirugía oral", titulo:"Después de una extracción: guía de cuidados paso a paso", img:"img/foto3.jpg", pos:"center 60%", min:4,
  resumen:"Lo que hagas las primeras 24 horas determina una buena cicatrización.",
  cuerpo:["Primera hora: muerde la gasa con firmeza durante 30 a 40 minutos. Si sigue sangrando, coloca una gasa limpia y vuelve a morder.","Primeras 24 horas: no escupas con fuerza, no uses sorbetes, no fumes y no te enjuagues. Esto protege el coágulo, esencial para cicatrizar.","Alimentación: dieta blanda y fría (yogur, puré, helados suaves). Evita alimentos calientes, duros o picantes por un par de días.","Inflamación: aplica frío por fuera de la mejilla en intervalos de 15 minutos durante el primer día. Desde el segundo día puede ayudar el calor suave.","Higiene: cepilla los demás dientes con normalidad, evitando la zona. A partir del día siguiente, enjuagues suaves con agua tibia y sal.","Consulta si presentas fiebre, sangrado abundante, dolor que aumenta después del tercer día o mal sabor persistente."] }
];

const FAQ = [
{ q:"¿La atención es realizada por una odontóloga ya titulada?", a:"Lauren cursa su internado, la etapa final de la carrera de Odontología en la Universidad San Martín de Porres (Chiclayo). La atención se realiza dentro de su formación clínica, con rigor, supervisión y mucho cuidado." },
{ q:"¿Qué tratamientos puedo recibir?", a:"Durante el internado se priorizan endodoncias, exodoncias, restauraciones, periodoncia, espigo muñón y odontopediatría, además de limpiezas, detartrajes, incrustaciones y prótesis según cada caso." },
{ q:"¿Atiende a niños?", a:"Sí. La odontopediatría es una de sus áreas favoritas. Atiende a niños con un trato paciente y lúdico para que se sientan seguros." },
{ q:"¿Cómo coordino mi cita?", a:"Escríbele por WhatsApp al +51 933 537 778 o usa el formulario de esta página. Te responderá para coordinar el día, la hora y resolver tus dudas." },
{ q:"¿Cuánto cuesta y dónde se realiza la atención?", a:"Los costos, horarios y lugar de atención se coordinan directamente por WhatsApp, según el tratamiento que necesites." },
{ q:"¿Qué debo llevar a la primera cita?", a:"Tu DNI, radiografías o exámenes previos si los tienes, y la lista de medicamentos que tomas o alergias que conozcas." },
{ q:"¿Duelen los tratamientos?", a:"Se utiliza anestesia local siempre que el procedimiento lo requiere. Lo más importante es que le avises cualquier molestia: se detiene y ajusta lo necesario." },
{ q:"¿Cuántas citas necesitaré?", a:"Depende de tu caso. En la primera consulta se hace un diagnóstico y se te explica un plan de tratamiento con sus etapas y tiempos aproximados." }
];
