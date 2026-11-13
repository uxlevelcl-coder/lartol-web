// ------------------------------------------------------------------
// PREGUNTAS FRECUENTES — fuente única.
// Alimenta el bloque visible (Faq.astro) y el schema FAQPage.
// Si se edita una respuesta acá, el schema se actualiza solo.
// Respuestas cortas (≤55 palabras) y con un dato concreto: son las que
// los motores de IA pueden citar tal cual.
// ------------------------------------------------------------------

export type Pregunta = {
  pregunta: string;
  respuesta: string;
};

export const faq: Pregunta[] = [
  {
    pregunta: '¿Qué hace LARTOL?',
    respuesta:
      'LARTOL hace ingeniería de detalle, cálculo estructural, fabricación y montaje de estructuras metálicas, habilitación de faena y comisionamiento. Trabaja para minería, energía, agua e industria, con un solo contrato entre el diseño y la entrega en terreno.',
  },
  {
    pregunta: '¿Se puede contratar solo la ingeniería, sin el montaje?',
    respuesta:
      'Sí. La ingeniería de detalle se contrata por separado: modelo tridimensional, memoria de cálculo firmada, planos de fabricación y cubicación. Es habitual usarla para licitar la fabricación y el montaje con otro proveedor.',
  },
  {
    pregunta: '¿Qué se entrega en un trabajo de ingeniería de detalle?',
    respuesta:
      'Modelo tridimensional y memoria de cálculo firmada, planos de fabricación y montaje por eje, cubicación de perfiles, planchas y consumibles, especificaciones técnicas y protocolos de soldadura. Se entrega en PDF más el modelo nativo.',
  },
  {
    pregunta: '¿Cuánto demora un proyecto de ingeniería?',
    respuesta:
      'Entre 2 y 6 semanas según la complejidad de la estructura. El plazo se cierra en la propuesta, después de la visita técnica, no antes.',
  },
  {
    pregunta: '¿Trabajan en plantas en operación?',
    respuesta:
      'Sí. La condición es definir la secuencia antes de intervenir la faena: qué se arma en taller, qué se iza y qué se aperna en terreno. Se suma plan de izaje, análisis de riesgo por tarea y permisos de trabajo.',
  },
  {
    pregunta: '¿Qué normas aplican al cálculo y a la soldadura?',
    respuesta:
      'En cálculo, NCh 432 para estructuras de acero, NCh 2369 para diseño sísmico industrial, NCh 1537 para cargas y AISC 360 en método LRFD. En soldadura, AWS D1.1, ASME IX y API 1104.',
  },
  {
    pregunta: '¿Qué tamaño de estructura pueden fabricar y montar?',
    respuesta:
      'Desde 250 kg hasta 40 toneladas por paquete. Sobre ese rango la estructura se divide en paquetes de fabricación y montaje para poder izarla y transportarla.',
  },
  {
    pregunta: '¿Cómo se cotiza un proyecto?',
    respuesta:
      'Con visita técnica y alcance cerrado por escrito: supuestos, exclusiones, gastos generales y utilidad explícitos. Sin ítems abiertos que después aparezcan como orden de cambio.',
  },
];
