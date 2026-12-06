import type { USPLandingCopy } from "./uspLandingContent";

const METHOD_NOTICE =
  "El código L identifica una clasificación de fase estacionaria. No constituye aprobación, certificación ni idoneidad automática como sustitución en un método concreto. Antes de su uso, confirme el método completo, el número de referencia exacto, las dimensiones, los límites de operación y los requisitos de idoneidad del sistema.";

export const USP_PROFILES_ES: Record<string, USPLandingCopy> = {
  l1: {
    name: "Octadecilsilano (C18)",
    heading: "Clasificación de columnas USP L1 C18: referencia para evaluar métodos",
    summary:
      "Consulte los productos de catálogo activos registrados con la clasificación de fase estacionaria USP L1 (octadecilsilano, C18) y compare las especificaciones exactas antes de evaluar el método.",
    overview:
      "L1 se utiliza para la clasificación de fase estacionaria de octadecilsilano (C18). Ayuda a iniciar la búsqueda en el catálogo cuando se revisan métodos de fase inversa, pero la clasificación por sí sola no determina la equivalencia cromatográfica. Contraste el número de referencia exacto, las dimensiones, el tamaño de partícula, el tamaño de poro, el hardware y los límites de operación indicados por el fabricante con el método completo.",
    selectionPoints: [
      "Utilice la clasificación L1 como punto de partida para la búsqueda en catálogo y compare después la fase estacionaria concreta y la documentación del producto.",
      "Ajuste el diámetro interno, la longitud de columna, el tamaño de partícula y el tamaño de poro al método existente y a los límites del instrumento.",
      "Compruebe el tipo de producto activo y el número de referencia exacto: los resultados del catálogo pueden incluir columnas analíticas, precolumnas o productos de preparación de muestra.",
    ],
    faq: [
      {
        question: "¿Qué describe USP L1?",
        answer:
          "L1 es la clasificación de fase estacionaria USP empleada para octadecilsilano (C18). Es una ayuda para la selección, no una aprobación del producto ni una conclusión sobre la transferencia del método.",
      },
      {
        question: "¿Puede cualquier producto L1 sustituir una columna C18 en un método validado?",
        answer: METHOD_NOTICE,
      },
      {
        question: "¿Qué datos deben revisarse tras localizar un producto L1?",
        answer:
          "Revise el número de referencia exacto, la descripción de la fase estacionaria, las dimensiones, el tamaño de partícula, el tamaño de poro, el formato de hardware, los límites de operación y los criterios de idoneidad del propio método.",
      },
    ],
  },
  l7: {
    name: "Octilsilano (C8)",
    heading: "Clasificación de columnas USP L7 C8: referencia para evaluar métodos",
    summary:
      "Consulte los productos de catálogo activos registrados con la clasificación de fase estacionaria USP L7 (octilsilano, C8) y compare las especificaciones exactas para revisar el método.",
    overview:
      "L7 se utiliza para la clasificación de fase estacionaria de octilsilano (C8). Ofrece un filtro de catálogo preciso a los laboratorios que revisan una fase C8, aunque la selección final sigue siendo una decisión a nivel de método. Confirme la química y las condiciones de operación indicadas por el fabricante en lugar de suponer que todos los productos C8 se comportan igual.",
    selectionPoints: [
      "Compare la química C8 documentada con el objetivo analítico y las condiciones del método existente.",
      "Revise dimensiones, tamaño de partícula, tamaño de poro, límites de presión y hardware compatible para la referencia seleccionada.",
      "Verifique el rendimiento del método en las condiciones previstas antes de modificar un flujo de trabajo validado.",
    ],
    faq: [
      {
        question: "¿Qué describe USP L7?",
        answer:
          "L7 es la clasificación de fase estacionaria USP empleada para octilsilano (C8). Ayuda a acotar la búsqueda en catálogo, pero no certifica un producto concreto para un método.",
      },
      {
        question: "¿Son intercambiables todos los productos C8?",
        answer:
          "No. La química de anclaje, el hardware, las dimensiones, el tamaño de partícula y los límites de operación documentados pueden diferir. Utilice la documentación del producto exacto y los criterios de idoneidad del método.",
      },
      {
        question: "¿Puede elegirse un producto L7 solo por su código L?",
        answer: METHOD_NOTICE,
      },
    ],
  },
  l11: {
    name: "Fenilsilano",
    heading: "Clasificación de columnas fenilo USP L11: referencia para evaluar métodos",
    summary:
      "Consulte los productos de catálogo activos registrados con la clasificación de fase estacionaria USP L11 (fenilsilano) y compare los datos concretos de cada producto para revisar el método analítico.",
    overview:
      "L11 se utiliza para la clasificación de fase estacionaria de fenilsilano. Puede apoyar la búsqueda en catálogo cuando el equipo de método evalúa una selectividad de tipo fenilo, pero la química de cada producto y su comportamiento cromatográfico pueden diferir. La selección final debe guiarse por la documentación del producto concreto y la evidencia del método.",
    selectionPoints: [
      "Confirme la química fenilo concreta indicada en la documentación del producto antes de comparar productos.",
      "Revise dimensiones, tamaño de partícula, tamaño de poro y límites de operación frente al sistema y al método previstos.",
      "Evalúe los cambios de fase estacionaria con las condiciones reales del método y criterios de idoneidad predefinidos.",
    ],
    faq: [
      {
        question: "¿Qué describe USP L11?",
        answer:
          "L11 es la clasificación de fase estacionaria USP empleada para fenilsilano. Resulta útil para organizar el catálogo y no confirma por sí misma la idoneidad del método.",
      },
      {
        question: "¿Demuestra la clasificación L11 una selectividad equivalente?",
        answer: METHOD_NOTICE,
      },
      {
        question: "¿Qué debe compararse al revisar una fase fenilo?",
        answer:
          "Compare la descripción exacta de la fase, las dimensiones, el tamaño de partícula y de poro, el hardware, los límites de operación, las condiciones de analito y matriz, y los resultados de idoneidad del sistema.",
      },
    ],
  },
  l43: {
    name: "Pentafluorofenilo (PFP)",
    heading: "Clasificación de columnas USP L43 PFP: referencia para evaluar métodos",
    summary:
      "Consulte los productos de catálogo activos registrados con la clasificación de fase estacionaria USP L43 (pentafluorofenilo, PFP) y compare las especificaciones exactas para evaluar el método.",
    overview:
      "L43 se utiliza para la clasificación de fase estacionaria de pentafluorofenilo (PFP). Proporciona a los laboratorios una vía directa a los productos de catálogo registrados con esta clasificación cuando se valora una opción de selectividad alternativa. El código L no establece que un producto reproduzca la separación de otro; deben revisarse la fase concreta, las dimensiones, las condiciones de operación y la evidencia de idoneidad del sistema.",
    selectionPoints: [
      "Utilice L43 para identificar productos candidatos y confirme después la química PFP concreta y la documentación del fabricante para cada referencia.",
      "Compare el tamaño de partícula, el tamaño de poro, el diámetro interno, la longitud y los límites de operación documentados con el método actual.",
      "Trate el cambio de fase estacionaria como una actividad de evaluación de método y verifique la idoneidad del sistema en las condiciones previstas.",
    ],
    faq: [
      {
        question: "¿Qué describe USP L43?",
        answer:
          "L43 es la clasificación de fase estacionaria USP empleada para la química de pentafluorofenilo (PFP). Apoya la búsqueda en catálogo y no es una certificación ni una afirmación de sustitución.",
      },
      {
        question: "¿Puede sustituirse un producto C18 por uno PFP sin trabajo de método?",
        answer:
          "No. Un cambio de fase estacionaria puede alterar la retención y la selectividad. Evalúe el producto concreto en las condiciones reales del método y con los criterios de aceptación.",
      },
      {
        question: "¿Por qué utilizar la página L43?",
        answer:
          "La página ofrece una vía enfocada a los productos de catálogo activos registrados con L43 y orienta al usuario a comparar las especificaciones exactas antes de solicitar una cotización o iniciar el trabajo de método.",
      },
    ],
  },
  l60: {
    name: "HILIC",
    heading: "Clasificación de columnas USP L60 HILIC: referencia para evaluar métodos",
    summary:
      "Consulte los productos de catálogo activos registrados con la clasificación de fase estacionaria USP L60 (HILIC) y revise la documentación concreta para métodos con analitos polares.",
    overview:
      "L60 se utiliza para la clasificación de fase estacionaria HILIC. Puede emplearse como filtro de catálogo cuando el método requiere retención de analitos polares, pero los productos HILIC difieren en la química de la fase estacionaria y en las condiciones de operación documentadas. La selección final debe basarse en la referencia elegida y en el método completo.",
    selectionPoints: [
      "Revise la fase estacionaria concreta y las indicaciones del fabricante antes de seleccionar las condiciones de fase móvil.",
      "Compare dimensiones, tamaño de partícula, tamaño de poro y límites de presión del instrumento con la escala prevista del método.",
      "Confirme los requisitos de equilibrado, disolvente de muestra e idoneidad del sistema para el producto y el flujo de trabajo elegidos.",
    ],
    faq: [
      {
        question: "¿Qué describe USP L60?",
        answer:
          "L60 es la clasificación de fase estacionaria USP empleada para HILIC. Es una ayuda informativa y de búsqueda, no una aprobación del método ni una declaración de equivalencia.",
      },
      {
        question: "¿Utilizan todos los productos L60 las mismas condiciones de método?",
        answer:
          "No. La química de la fase estacionaria y las condiciones indicadas por el fabricante pueden variar según el producto. Revise la referencia exacta antes de elegir disolventes, aditivos o parámetros de operación.",
      },
      {
        question: "¿Puede la clasificación L60 confirmar una transferencia de método?",
        answer: METHOD_NOTICE,
      },
    ],
  },
};
