import type { CategoryLandingCopy } from "./categoryLandingContent";

/**
 * Versión en español de las páginas de categoría.
 *
 * Mismo criterio que las versiones china y japonesa: no se traducen campos
 * sueltos, sino que se escribe un objeto copy completo por página. El idioma se
 * activa solo cuando el objeto está completo, de modo que nunca se sirve una
 * página a medio traducir. El texto indica qué debe confirmarse en la
 * documentación del fabricante para el número de parte exacto y no inventa
 * especificaciones que el catálogo no registra.
 */
export const ES_CATEGORY_LANDING_COPY: Record<string, CategoryLandingCopy> = {
  "hplc-columns": {
    name: "Columnas HPLC",
    eyebrow: "Selección de columnas HPLC por modo de separación",
    heading: "Columnas HPLC para separaciones en fase reversa, HILIC y quiral",
    summary:
      "Compare las columnas HPLC de ROWELL por modo de separación y confirme la química de la fase, las dimensiones, el tamaño de partícula y los límites de uso para el número de parte exacto.",
    overview:
      "Las columnas HPLC se comparan mejor cuando el modo de separación se decide primero, porque el modo determina qué mecanismo de retención utiliza el método. Las fases en reversa como C18, C8 y fenilo retienen analitos hidrófobos; HILIC retiene analitos polares poco retenidos en reversa; las fases quirales separan enantiómeros; las fases de intercambio iónico y exclusión por tamaño abordan separaciones por carga y por tamaño molecular. Dentro de un mismo modo, los productos difieren en el injerto, el endcapping, la tecnología de partícula, el hardware y los límites documentados. Por eso el nombre de una química es un punto de partida para comparar y no una declaración de que dos columnas sean intercambiables. Los grupos siguientes siguen esa estructura de modo primero, y cada página de grupo compara los productos registrados para esa química.",
    selectionPoints: [
      "Decida primero el modo de separación: fase reversa, HILIC, quiral, intercambio iónico o exclusión por tamaño. El modo, no la marca, determina qué química puede retener el conjunto de analitos.",
      "Dentro del modo, compare la química de fase registrada y el tipo de injerto, incluidos el endcapping y el carácter fenilo o polar embebido, frente a la selectividad que necesita el método.",
      "Ajuste el diámetro interno y la longitud al flujo de trabajo: sensibilidad, volumen de inyección, tiempo de análisis, consumo de disolvente y configuración del instrumento disponible.",
      "Equilibre el tamaño de partícula con la capacidad de presión documentada del sistema y trate un cambio de partícula como un cambio tanto de eficacia como de contrapresión.",
      "Confirme el tamaño de poro, el rango de pH, los límites de temperatura y presión y la compatibilidad con la fase móvil en la documentación del número de parte exacto antes de una transferencia de método.",
    ],
    selectionFramework: [
      {
        heading: "1. Decida el mecanismo de retención antes del producto",
        body: "Anote el conjunto de analitos, la matriz y las condiciones de fase móvil, y después decida de qué mecanismo de retención depende el método. Una columna en fase reversa retiene compuestos hidrófobos, HILIC retiene compuestos polares y una columna quiral se elige para separar enantiómeros. Comparar productos de modos distintos produce una lista que no se puede transferir entre métodos.",
      },
      {
        heading: "2. Compare la química dentro del modo elegido",
        body: "C18, C8, fenilo y las fases de modo mixto dentro de la fase reversa difieren en hidrofobicidad, selectividad de forma e interacción con grupos aromáticos o polares. Use la descripción registrada de la fase y las notas de selectividad documentadas para acortar la lista, y confirme la química exacta en lugar de fiarse del nombre de la familia.",
      },
      {
        heading: "3. Fije la geometría a partir del flujo de trabajo",
        body: "El diámetro interno determina la sensibilidad y el consumo de disolvente; la longitud determina la capacidad de resolución y el tiempo de análisis. Compare ambos con el método establecido, el volumen de inyección y la configuración del instrumento, y trate cualquier cambio de geometría como un cambio de método que exige su propia evaluación.",
      },
      {
        heading: "4. Concilie el tamaño de partícula con la presión del sistema",
        body: "Las partículas más pequeñas suelen elevar a la vez la eficacia y la contrapresión. Contraste el tamaño de partícula registrado con los límites documentados para la bomba y el hardware de la columna, sobre todo al trasladar un método existente a otro tamaño de partícula.",
      },
      {
        heading: "5. Verifique los límites y los criterios de transferencia",
        body: "Antes de adoptar una columna para trabajo rutinario o regulado, compare el rango de pH, la temperatura, la presión nominal, el tamaño de poro y la compatibilidad de disolventes documentada para el número de parte exacto, y evalúe retención, selectividad, resolución y criterios de idoneidad del sistema en las condiciones previstas.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Comparar columnas C18 de fase reversa", description: "Revise la química de fase reversa más utilizada y sus factores de selección." },
      { href: "/categories/c8-hplc-columns", label: "Comparar columnas C8 de fase reversa", description: "Evalúe una fase alquílica de menor hidrofobicidad cuando la retención C18 supera lo que necesita el método." },
      { href: "/categories/phenyl-hplc-columns", label: "Comparar fases fenilo", description: "Considere selectividad aromática y de forma cuando una fase alquílica lineal no separa el conjunto de analitos." },
      { href: "/categories/hilic-hplc-columns", label: "Comparar columnas HILIC", description: "Revise opciones para analitos polares poco retenidos en condiciones de fase reversa." },
      { href: "/categories/chiral-hplc-columns", label: "Comparar columnas quirales", description: "Revise fases enantioselectivas para separaciones de isómeros ópticos." },
      { href: "/categories/guard-columns", label: "Revisar columnas de guarda", description: "Proteja la columna analítica y confirme que el formato de guarda coincide con el hardware en uso." },
    ],
    faq: [
      {
        question: "¿Cómo elijo entre columnas HPLC de fase reversa, HILIC y quiral?",
        answer:
          "Parta de los analitos y de la retención que necesita el método. La fase reversa cubre muchas moléculas pequeñas hidrófobas y moderadamente polares, HILIC se usa para analitos polares con retención limitada en reversa y las fases quirales se eligen cuando hay que separar enantiómeros. Confirme la elección con el método real, no con el nombre de la familia de producto.",
      },
      {
        question: "¿Puedo sustituir una columna C18 por otra C18?",
        answer:
          "No basándose solo en la etiqueta C18. El injerto, el endcapping, la tecnología de partícula, las dimensiones y los límites documentados pueden diferir entre productos, así que compare los números de parte exactos y evalúe la idoneidad del sistema antes de sustituir.",
      },
      {
        question: "¿Con qué dimensiones de columna debería empezar?",
        answer:
          "Use el método establecido como referencia. El diámetro interno y la longitud afectan sensibilidad, tiempo de análisis y consumo de disolvente, y cambiar cualquiera de ellos es un cambio de método que debe evaluarse con los analitos previstos.",
      },
      {
        question: "¿Por qué el tamaño de partícula afecta la contrapresión?",
        answer:
          "Las partículas más pequeñas forman un lecho más denso, lo que suele mejorar la eficacia y aumentar la resistencia al flujo. Contraste el tamaño registrado con la capacidad de presión documentada para el instrumento y el hardware de la columna.",
      },
    ],
  },
  "c18-columns": {
    name: "Columnas HPLC C18",
    eyebrow: "Selección de columnas HPLC de fase reversa",
    heading: "Columnas HPLC C18 para separaciones fiables en fase reversa",
    summary:
      "Explore la gama de columnas HPLC C18 de ROWELL y use factores prácticos de selección para ajustar fase estacionaria, dimensiones, tamaño de partícula y requisitos del método.",
    overview:
      "Las columnas C18 se usan ampliamente en HPLC de fase reversa porque su fase estacionaria con octadecilo injertado proporciona retención hidrófoba para muchas moléculas pequeñas y analitos moderadamente apolares. Un proceso de selección útil comienza por el objetivo analítico y el método actual, y después compara el formato de la fase estacionaria, las dimensiones, el tamaño de partícula, el tamaño de poro y los límites documentados para el número de parte exacto. C18 es una familia química, no una garantía de intercambiabilidad: el injerto, el endcapping, la tecnología de partícula y el hardware pueden diferir entre productos.",
    selectionPoints: [
      "Empiece por el objetivo analítico: cribado, desarrollo de método, control de calidad rutinario o una transferencia validada.",
      "Ajuste el diámetro interno y la longitud al rendimiento de muestras, la sensibilidad, el volumen de inyección, el consumo de disolvente y la configuración del instrumento.",
      "Compare el tamaño de partícula con el objetivo del método y la capacidad de presión documentada del sistema; un cambio de partícula puede alterar eficacia y contrapresión a la vez.",
      "Confirme el tamaño de poro, el rango de pH, la compatibilidad con la fase móvil y las indicaciones de temperatura en la documentación exacta del fabricante antes de comprar o transferir un método.",
      "Use el número de parte exacto al comparar un producto registrado con un método actual, un procedimiento de farmacopea o el hardware de columna existente.",
    ],
    selectionFramework: [
      {
        heading: "1. Comience por la intención del método y el mecanismo de retención",
        body: "Defina el conjunto de analitos, la matriz, el objetivo de separación y las condiciones de fase móvil antes de elegir una columna. Una fase C18 se evalúa a menudo por su retención hidrófoba en fase reversa, pero el producto elegido debe valorarse frente al método real y no tratarse como un reemplazo automático.",
      },
      {
        heading: "2. Fije la geometría de la columna desde el flujo de trabajo",
        body: "Compare el diámetro interno y la longitud con el método establecido, la sensibilidad del detector, el volumen de inyección, el tiempo de análisis objetivo y la configuración disponible del instrumento. Los cambios de geometría pueden afectar retención, eficacia, consumo de disolvente y las condiciones necesarias para una transferencia comparable.",
      },
      {
        heading: "3. Equilibre el tamaño de partícula con la capacidad del sistema",
        body: "El tamaño de partícula es una parte del compromiso entre eficacia y presión. Confirme el tamaño registrado del producto elegido y el rango de operación documentado del instrumento antes de cambiar un método validado o de fijar un nuevo punto de partida de desarrollo.",
      },
      {
        heading: "4. Compruebe el tamaño de poro y los límites de operación",
        body: "El tamaño de poro debe compararse con el tamaño del analito y con el objetivo del método. Use la documentación exacta del producto para confirmar pH, disolventes, temperatura y presión; estos límites pueden diferir entre familias C18 y no quedan establecidos por la etiqueta C18.",
      },
      {
        heading: "5. Verifique la compatibilidad antes de transferir el método",
        body: "Para métodos rutinarios o flujos regulados, compare la fase estacionaria exacta, las dimensiones, el tamaño de partícula y los límites documentados con la columna existente. Evalúe retención, selectividad, resolución y criterios de idoneidad del sistema en las condiciones previstas antes de adoptar un sustituto.",
      },
    ],
    relatedLinks: [
      { href: "/resources/hplc-c18-column-selection-guide", label: "Leer la guía de selección de columnas C18", description: "Revise la guía técnica existente antes de comparar los registros actuales del catálogo para evaluar un método." },
      { href: "/resources/c18-vs-c8-hplc-column-selection-guide", label: "Comparar fases C18 y C8", description: "Use la guía C18 frente a C8 cuando el desarrollo del método requiera una comparación documentada de selectividad." },
      { href: "/categories/guard-columns", label: "Revisar consideraciones de columnas de guarda", description: "Compare opciones compatibles de guarda junto con el flujo de trabajo de la columna analítica." },
    ],
    faq: [
      {
        question: "¿Cuándo es práctica una columna C18 como punto de partida?",
        answer:
          "Una fase C18 suele evaluarse primero en separaciones de fase reversa donde los analitos muestran una retención hidrófoba útil. La selección final debe confirmarse durante el desarrollo del método con la fase móvil y la matriz previstas.",
      },
      {
        question: "¿Qué dimensiones C18 debería comparar primero?",
        answer:
          "Compare longitud, diámetro interno, tamaño de partícula y tamaño de poro con el método existente, el volumen de inyección, la configuración del instrumento y los límites documentados. Estos parámetros influyen a la vez en retención, eficacia, consumo de disolvente y contrapresión.",
      },
      {
        question: "¿Son intercambiables todas las columnas HPLC C18?",
        answer:
          "No. C18 describe una familia de fases alquílicas, pero el injerto, el endcapping, la tecnología de partícula, las dimensiones, el hardware y los límites documentados pueden diferir. Confirme el número de parte exacto y verifique la idoneidad del método antes de tratar un producto C18 como sustituto de otro.",
      },
      {
        question: "¿Cómo debo proteger una columna analítica C18?",
        answer:
          "Use una preparación de muestra adecuada y, cuando sea compatible con la columna analítica, una columna o cartucho de guarda. Sustituya los componentes de protección según el rendimiento del método y no con un intervalo fijo sin respaldo.",
      },
    ],
  },
  "guard-columns": {
    name: "Columnas de guarda HPLC",
    eyebrow: "Protección de la columna analítica",
    heading: "Columnas y cartuchos de guarda HPLC para proteger el método",
    summary:
      "Seleccione columnas y cartuchos de guarda HPLC compatibles para ayudar a proteger las columnas analíticas de partículas y componentes de muestra fuertemente retenidos.",
    overview:
      "Una columna de guarda se coloca delante de una columna analítica HPLC para aportar una etapa de protección recambiable. Puede reducir el impacto de partículas y componentes de la matriz que de otro modo se acumularían en la entrada de la columna analítica. La compatibilidad importa: el formato de guarda, el diámetro interno y la química de la fase estacionaria deben considerarse junto con el método analítico.",
    selectionPoints: [
      "Use una fase de guarda compatible con la química de la columna analítica y el objetivo del método.",
      "Compruebe el formato del hardware, el tipo de conexión, el diámetro interno y la presión nominal antes de la instalación.",
      "Combine el uso de la guarda con una filtración o limpieza de muestra adecuada para la matriz analizada.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina el origen del riesgo de protección",
        body: "Considere la matriz de la muestra, el historial de inyecciones y los signos de contaminación en la entrada antes de elegir una estrategia de protección. Las partículas y el material fuertemente retenido pueden afectar la entrada de la columna analítica, pero un componente de guarda debe evaluarse como parte de la preparación de muestra y del método, no como remedio universal.",
      },
      {
        heading: "2. Ajuste la compatibilidad de la fase al método analítico",
        body: "Una fase de guarda debe ser compatible con la química de la columna analítica y con la separación prevista. Compare la fase exacta y las indicaciones del producto con el método antes de instalar, porque un componente mal ajustado puede alterar retención o selectividad antes de la columna analítica.",
      },
      {
        heading: "3. Confirme cartucho, soporte y formato de conexión",
        body: "Las columnas y los cartuchos de guarda pueden diferir en geometría, estilo de conexión, diámetro interno y capacidad de presión. Compruebe el número de parte exacto, el soporte requerido y la compatibilidad documentada con la columna analítica y el instrumento antes de pedir o montar el sistema.",
      },
      {
        heading: "4. Acompañe la protección con preparación de muestra",
        body: "Un componente de guarda no sustituye la filtración ni la limpieza adecuadas. Elija el flujo completo en función de la matriz y verifique que la preparación y la configuración de guarda conservan el rendimiento previsto del método.",
      },
      {
        heading: "5. Gestione la sustitución con indicadores observados",
        body: "Evalúe el comportamiento de presión, la retención, la forma de pico, la recuperación y la idoneidad del sistema con el método real. Sustituya el componente de guarda según indicadores documentados de rendimiento y no con un intervalo fijo no validado para esa matriz y flujo de trabajo.",
      },
    ],
    faq: [
      {
        question: "¿Todo método HPLC necesita columna de guarda?",
        answer:
          "No todos. Una columna de guarda es más útil cuando la matriz de la muestra o el historial de inyecciones crean un riesgo creíble de contaminación en la entrada de la columna analítica.",
      },
      {
        question: "¿La química de la guarda debe coincidir con la columna analítica?",
        answer:
          "Una química igual o compatible con el método suele ser el punto de partida más seguro, porque reduce la posibilidad de que la guarda cambie la selectividad antes de la separación analítica.",
      },
      {
        question: "¿Cuándo debe cambiarse un cartucho de guarda?",
        answer:
          "Use indicadores observados del método: cambio de presión, deterioro de la forma de pico, desplazamiento de la retención o recuperación del rendimiento tras el cambio. El intervalo adecuado depende de la matriz y del flujo de trabajo.",
      },
      {
        question: "¿Puede una columna de guarda sustituir la filtración de muestra?",
        answer:
          "No. Un componente de guarda es una etapa de protección, no un sustituto de la preparación de muestra. Elija filtración o limpieza según la matriz y verifique el flujo completo con el método previsto.",
      },
    ],
  },
  "gc-columns": {
    name: "Columnas GC",
    eyebrow: "Selección de columnas capilares GC",
    heading: "Columnas capilares GC para desarrollo de métodos y análisis rutinario",
    summary:
      "Explore la gama de columnas GC de ROWELL y compare la polaridad de la fase estacionaria, las dimensiones, el espesor de película y los requisitos de temperatura del método.",
    overview:
      "La selección de una columna GC comienza por la volatilidad y polaridad de los analitos, la matriz, el detector y el objetivo de separación. La polaridad de la fase estacionaria influye en la selectividad, mientras que el diámetro interno, la longitud y el espesor de película influyen en retención, eficacia, capacidad de muestra y caudal. Elegir una columna debe ser, por tanto, una decisión de método y no una sustitución por marca.",
    selectionPoints: [
      "Compare la polaridad de la fase estacionaria con los analitos y con la selectividad que exige el método.",
      "Revise longitud, diámetro interno y espesor de película en conjunto, no de forma aislada.",
      "Confirme que el programa de horno y las condiciones de entrada previstos son compatibles con los límites de temperatura de la columna.",
    ],
    selectionFramework: [
      {
        heading: "1. Parta del objetivo de separación y del perfil de muestra",
        body: "Defina los analitos, el rango de concentración esperado, la matriz, el detector, el modo de inyección y la separación necesaria antes de elegir la columna. La columna es un componente del método: las condiciones de entrada, el programa de horno y la configuración del detector también influyen en el resultado observado.",
      },
      {
        heading: "2. Compare la selectividad de la fase de forma deliberada",
        body: "En GC capilar, la química de la fase estacionaria es la decisión principal de selectividad. Compare la polaridad de la fase y las indicaciones de aplicación documentadas para el número de parte exacto con la clase de analito y el objetivo de separación. No suponga que una etiqueta conocida establece equivalencia entre productos o métodos.",
      },
      {
        heading: "3. Elija longitud, diámetro y película en conjunto",
        body: "La longitud, el diámetro interno y el espesor de película actúan juntos sobre eficacia, retención, capacidad, caudal y tiempo de análisis. Compare las tres dimensiones con el método establecido y la configuración disponible del instrumento en lugar de cambiar un solo parámetro.",
      },
      {
        heading: "4. Compruebe los límites de operación antes de instalar",
        body: "Confirme los límites de temperatura documentados de la columna exacta, la compatibilidad con la entrada, las condiciones de gas portador y el formato del hardware. El programa de horno, las condiciones de introducción y la configuración del detector deben mantenerse dentro de las indicaciones del fabricante.",
      },
      {
        heading: "5. Verifique la idoneidad antes del uso rutinario o la transferencia",
        body: "Para un método nuevo, una sustitución o una transferencia, evalúe retención, selectividad, resolución, forma de pico y criterios de idoneidad con las condiciones reales. Que la fase y las dimensiones coincidan es un punto de partida, no prueba de que dos columnas se comporten igual.",
      },
    ],
    relatedLinks: [
      { href: "/resources/gc-capillary-column-environmental-analysis", label: "Leer la guía de columnas capilares GC", description: "Use la guía existente para enmarcar la comparación de fases y dimensiones antes de revisar registros." },
      { href: "/resources/gc-troubleshooting-guide", label: "Revisar la resolución de problemas en GC", description: "Use el recurso registrado al evaluar problemas de rendimiento del método o de la entrada." },
    ],
    faq: [
      {
        question: "¿Qué determina la selectividad de una columna GC?",
        answer:
          "La química de la fase estacionaria es el factor central. Las propiedades de los analitos, el programa de temperatura, las condiciones del gas portador y la introducción de muestra también afectan la separación observada.",
      },
      {
        question: "¿Cómo afecta el espesor de película al método?",
        answer:
          "El espesor de película puede afectar la retención y la capacidad de muestra, sobre todo en analitos volátiles. La elección adecuada depende del objetivo del método y de las condiciones de operación.",
      },
      {
        question: "¿Puedo transferir un método GC a otra columna?",
        answer:
          "La transferencia debe evaluarse experimentalmente. Ajuste el tipo de fase y las dimensiones lo más posible y después verifique retención, resolución y criterios de idoneidad en las condiciones previstas.",
      },
      {
        question: "¿Una columna GC más larga siempre da un método mejor?",
        answer:
          "Una columna más larga puede cambiar la eficacia y el tiempo de análisis, pero la elección depende de la fase, las dimensiones, los analitos, las condiciones del instrumento y los criterios del método. Evalúe el método completo y no solo la longitud.",
      },
    ],
  },
  "capillary-gc-columns": {
    name: "Columnas capilares GC",
    eyebrow: "Selección de columnas tubulares abiertas",
    heading: "Columnas capilares GC: especificar una columna tubular abierta para un método",
    summary:
      "Revise cómo interactúan el diámetro interno, la longitud, el espesor de película y la polaridad de fase en una columna capilar GC, y qué límites confirmar antes de una transferencia.",
    overview:
      "Una columna capilar GC es una columna tubular abierta: la fase estacionaria está recubierta o injertada en la pared interna de un tubo de sílice fundida, de modo que el camino de flujo queda abierto y la eficacia es alta. Cuatro parámetros la definen en conjunto. El diámetro interno fija eficacia y capacidad, con 0,25 a 0,32 mm como compromiso analítico habitual y 0,53 mm cuando se necesitan inyecciones mayores o una entrada más simple. La longitud fija el número de platos teóricos y el tiempo de análisis. El espesor de película fija retención, capacidad y la temperatura máxima de horno utilizable, y una película más gruesa retiene más los volátiles a costa de sangrado y temperatura de elución. La polaridad de la fase determina la selectividad para las clases de analito. Las columnas capilares se registran actualmente en la familia GC principal y no en una subfamilia separada, así que compare allí fase, dimensiones y película, y confirme el número de parte exacto antes de una transferencia.",
    selectionPoints: [
      "Compare diámetro interno, longitud y espesor de película juntos; cambiar uno altera a la vez eficacia, capacidad y tiempo de análisis.",
      "Ajuste la polaridad de fase a las clases de analito y mantenga a la vista los límites de temperatura cuando el programa de horno llegue a temperaturas altas.",
      "Contraste la configuración de entrada y gas portador con las dimensiones de la columna, porque las columnas estrechas exigen caudal y división distintos de las de diámetro grande.",
      "Confirme el número de parte exacto, el espesor de película y el límite de temperatura antes de una transferencia o sustitución.",
    ],
    selectionFramework: [
      {
        heading: "1. Declare la separación y la carga de muestra",
        body: "Registre el rango de ebullición de los analitos, el número de componentes a resolver, el rango de concentración esperado y el detector. Esas cuatro respuestas fijan la eficacia y la capacidad que debe aportar la columna y, por tanto, el diámetro interno y el espesor de película.",
      },
      {
        heading: "2. Elija la polaridad de fase de forma deliberada",
        body: "Compare la polaridad documentada de la fase con las clases de analito y después revise las indicaciones de aplicación del número de parte exacto. Una etiqueta como apolar o de polaridad media es un punto de partida; la retención y el orden de elución siguen teniendo que verificarse.",
      },
      {
        heading: "3. Fije el programa de horno y las condiciones de entrada",
        body: "Defina el programa de temperatura, el gas portador y el modo de entrada antes de comparar columnas, para que las diferencias observadas provengan de la columna. Confirme que la temperatura máxima del programa queda dentro del límite documentado para el espesor de película elegido.",
      },
      {
        heading: "4. Confirme las dimensiones frente al instrumento",
        body: "Las columnas estrechas requieren mayor velocidad lineal y caudales menores que las de diámetro grande, y la entrada, el detector y el automuestreador deben ajustarse al formato. Compruebe la documentación del instrumento frente a las dimensiones registradas antes de pedir.",
      },
      {
        heading: "5. Verifique la idoneidad antes del uso rutinario",
        body: "Evalúe retención, resolución, forma de pico, sangrado y criterios de idoneidad en las condiciones previstas. Guarde el registro de la comparación para poder vincular una sustitución posterior con un resultado evaluado.",
      },
    ],
    relatedLinks: [
      { href: "/categories/gc-columns", label: "Ver el catálogo de columnas GC", description: "Los registros capilares se listan en la familia GC principal; compare allí fase y dimensiones." },
      { href: "/categories/packed-gc-columns", label: "Comparar columnas GC empaquetadas", description: "Revise la alternativa cuando se necesita mayor capacidad de muestra o separación de gases permanentes." },
      { href: "/resources/gc-troubleshooting-guide", label: "Revisar la resolución de problemas en GC", description: "Use el recurso registrado al investigar problemas de entrada o de forma de pico." },
    ],
    faq: [
      {
        question: "¿Qué cambia el espesor de película en una columna capilar?",
        answer:
          "Afecta retención, capacidad de muestra y temperatura máxima utilizable. Las películas más gruesas retienen más los analitos volátiles y pueden reducir la temperatura superior limitada por sangrado.",
      },
      {
        question: "¿Qué diámetro interno debe usarse?",
        answer:
          "0,25 a 0,32 mm es el compromiso analítico habitual entre eficacia y capacidad; 0,53 mm se elige cuando se necesitan inyecciones mayores o una entrada más simple, con cierta pérdida de eficacia.",
      },
      {
        question: "¿Dónde se listan las columnas capilares en este catálogo?",
        answer:
          "Se registran en la familia GC principal y no en una subfamilia separada. Compare allí fase, dimensiones y película, y confirme el número de parte exacto antes de pedir.",
      },
    ],
  },
  "packed-gc-columns": {
    name: "Columnas GC empaquetadas",
    eyebrow: "Selección de columnas empaquetadas",
    heading: "Columnas GC empaquetadas: soporte, carga y requisitos del método",
    summary:
      "Revise el material de soporte, la carga de fase, las dimensiones y el acondicionamiento que definen una columna GC empaquetada, y las aplicaciones donde sigue siendo práctica.",
    overview:
      "Una columna GC empaquetada se rellena con un soporte sólido, normalmente tierra de diatomeas, recubierto con una fase líquida en un porcentaje declarado. Frente a una columna capilar ofrece mayor capacidad de muestra y un camino más simple para gases permanentes y compuestos muy volátiles, a costa de eficacia y de un acondicionamiento más largo. La selección depende del tamiz y tratamiento del soporte, de la fase y su carga, del material y las dimensiones del tubo y del programa de acondicionamiento que indica el fabricante. Las dimensiones suelen expresarse en unidades imperiales y la entrada debe configurarse para caudales de columna empaquetada. Estos productos se registran en la familia GC principal, así que confirme número de parte, soporte y carga antes de una transferencia.",
    selectionPoints: [
      "Confirme que la columna empaquetada es el formato adecuado: cambia eficacia por capacidad y suele elegirse para gases permanentes o muestras concentradas.",
      "Compare material de soporte, tamaño de malla y porcentaje de carga de fase, porque fijan juntos retención y capacidad.",
      "Contraste material y dimensiones del tubo con la entrada, el horno y el detector antes de pedir.",
      "Siga el programa de acondicionamiento del fabricante; una columna sin acondicionar como se especifica puede sangrar o desplazar la retención.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina por qué se necesita una columna empaquetada",
        body: "Indique analitos, rango de concentración y límite de detección requerido. Si el método necesita alta eficacia en una mezcla compleja, la comparación mejor suele ser una columna capilar; la empaquetada se elige por capacidad, análisis de gases permanentes o un método heredado.",
      },
      {
        heading: "2. Compare soporte y carga",
        body: "El tamiz del soporte, su tratamiento y el porcentaje de fase determinan retención, capacidad y sangrado. Compare los valores documentados del número de parte exacto en lugar de suponer que dos columnas de la misma longitud son equivalentes.",
      },
      {
        heading: "3. Ajuste el formato al instrumento",
        body: "Las columnas empaquetadas exigen caudales de gas portador mayores y otra configuración de entrada que las capilares, y el material del tubo debe ser adecuado para el horno y las conexiones. Revise la documentación del instrumento antes de instalar.",
      },
      {
        heading: "4. Acondicione y verifique antes de usar",
        body: "Acondicione la columna como indica el fabricante y después verifique estabilidad de línea base, retención y forma de pico con el método previsto. Registre el acondicionamiento y la primera prueba de idoneidad para comparar sustituciones posteriores.",
      },
    ],
    relatedLinks: [
      { href: "/categories/gc-columns", label: "Ver el catálogo de columnas GC", description: "Los registros empaquetados se listan en la familia GC principal; compare allí soporte y carga." },
      { href: "/categories/capillary-gc-columns", label: "Comparar columnas capilares GC", description: "Revise la alternativa de mayor eficacia para mezclas complejas y análisis de trazas." },
      { href: "/resources/gc-troubleshooting-guide", label: "Revisar la resolución de problemas en GC", description: "Use el recurso registrado al investigar línea base, sangrado o retención." },
    ],
    faq: [
      {
        question: "¿Cuándo se sigue usando una columna GC empaquetada?",
        answer:
          "Cuando se necesita alta capacidad de muestra, análisis de gases permanentes o un método heredado establecido. Frente a las capilares, cambia eficacia por capacidad.",
      },
      {
        question: "¿Qué significa la carga de fase?",
        answer:
          "Es el porcentaje de fase líquida sobre el soporte. Afecta retención, capacidad y sangrado, y debe compararse junto con el tamiz y el tratamiento del soporte del número de parte exacto.",
      },
      {
        question: "¿Dónde se listan las columnas empaquetadas en este catálogo?",
        answer:
          "En la familia GC principal, no en una subfamilia separada. Confirme número de parte, soporte y carga antes de pedir.",
      },
    ],
  },
  "gc-guard-columns": {
    name: "Columnas de guarda GC",
    eyebrow: "Protección de la entrada GC",
    heading: "Columnas de guarda GC y huecos de retención para proteger la columna analítica",
    summary:
      "Revise la función de una columna de guarda o un hueco de retención en GC capilar, cómo se ajusta a la columna analítica y cuándo debe sustituirse.",
    overview:
      "Una columna de guarda GC es un tramo corto de tubo desactivado colocado delante de la columna analítica. En GC capilar se usa a menudo como hueco de retención para inyección on-column o de gran volumen, donde el disolvente se evapora en la sección desactivada antes de que los analitos alcancen la fase estacionaria, y también protege la columna del residuo no volátil que de otro modo se depositaría en la entrada. La guarda se ajusta por diámetro interno y por la conexión utilizada, porque una unión sin fugas importa tanto como el tubo. A diferencia de un cartucho de guarda HPLC, en la configuración de hueco de retención no lleva fase estacionaria, así que no cambia la selectividad: cambia dónde se acumula el residuo. La sustitución se guía por síntomas observados —forma de pico, desplazamiento de retención, cola de compuestos activos o subida de fondo— y no por un intervalo fijo. Los registros están en la familia GC principal.",
    selectionPoints: [
      "Confirme si el método necesita un hueco de retención para efectos de disolvente o una longitud de guarda para proteger del residuo; las dos configuraciones se montan por motivos distintos.",
      "Ajuste diámetro interno y conexión a la columna analítica y use una unión sin fugas; una mala conexión causa más problemas que el residuo que evita.",
      "Compruebe la desactivación y la temperatura nominal frente al programa de horno antes de instalar.",
      "Sustituya por síntomas observados y no por un intervalo fijo, y registre los síntomas para tener una referencia la próxima vez.",
    ],
    selectionFramework: [
      {
        heading: "1. Identifique contra qué se protege",
        body: "Registre la técnica de inyección, el disolvente de la muestra, el residuo de la matriz y los síntomas observados en la entrada. Un hueco de retención aborda efectos de disolvente e inyección on-column, mientras que una longitud de guarda aborda el depósito no volátil; la elección se sigue de ese diagnóstico.",
      },
      {
        heading: "2. Ajuste la guarda a la columna analítica",
        body: "Compare diámetro interno, desactivación y temperatura nominal con la columna analítica y confirme el tipo de unión o conector. La guarda no debe introducir volumen muerto ni fugas, porque ambos degradarían la separación que pretende proteger.",
      },
      {
        heading: "3. Encájela en el programa de horno",
        body: "Verifique que la temperatura nominal de la guarda cubre el máximo del horno y que su longitud no desplaza la columna analítica fuera de la zona calibrada. Ajuste el método solo después de confirmar el montaje físico.",
      },
      {
        heading: "4. Gestione la sustitución con indicadores del método",
        body: "Siga la forma de pico, el tiempo de retención, la respuesta de compuestos activos y el fondo. Sustituya la guarda cuando esos indicadores se muevan y conserve las observaciones para justificar el intervalo con datos y no por costumbre.",
      },
    ],
    relatedLinks: [
      { href: "/categories/gc-columns", label: "Ver el catálogo de columnas GC", description: "Los registros de guarda y hueco de retención están en la familia GC principal." },
      { href: "/categories/capillary-gc-columns", label: "Revisar la selección de columnas capilares", description: "Compare las dimensiones de la columna analítica que la guarda debe igualar." },
      { href: "/resources/gc-troubleshooting-guide", label: "Revisar la resolución de problemas en GC", description: "Use la guía registrada cuando la forma de pico o la retención sugieran contaminación de entrada." },
    ],
    faq: [
      {
        question: "¿Para qué sirve una columna de guarda GC?",
        answer:
          "Protege la columna analítica del residuo no volátil y, como hueco de retención, da al disolvente inyectado un lugar donde evaporarse antes de que los analitos alcancen la fase estacionaria.",
      },
      {
        question: "¿Cambia la selectividad una columna de guarda?",
        answer:
          "En la configuración de hueco de retención no lleva fase estacionaria, así que no debe cambiarla. Cambia dónde se acumula el residuo y cómo se gestionan los efectos de disolvente.",
      },
      {
        question: "¿Cuándo debe sustituirse una guarda GC?",
        answer:
          "Cuando se mueven los indicadores del método: forma de pico, tiempo de retención, respuesta de compuestos activos o nivel de fondo. Un intervalo fijo solo es razonable cuando se ha justificado con datos para ese método.",
      },
    ],
  },
  "other-gc-columns": {
    name: "Otras columnas GC",
    eyebrow: "Registros fuera de las familias GC con nombre",
    heading: "Otras columnas GC: localizar registros fuera de las familias con nombre",
    summary:
      "Entienda qué contiene el grupo GC restante, cómo identificar una columna no archivada en una familia con nombre y qué atributos confirmar antes de pedir.",
    overview:
      "Este grupo reúne registros de columnas GC que el catálogo no ha archivado en una subfamilia con nombre. Suele contener formatos de capa porosa y PLOT, columnas especiales o específicas de aplicación y registros cuya fase o formato aún no se ha clasificado. Como el grupo equivalente de HPLC, es una ayuda de búsqueda y no una química: dos registros aquí pueden no compartir nada salvo la ausencia de familia. La ruta práctica es identificar el número de parte exacto, leer la documentación del fabricante para fase, formato, dimensiones y límites de temperatura, y después compararlo con la página de familia con nombre más cercana —capilar, empaquetada o guarda. Las columnas PLOT se comportan de forma distinta a las de pared recubierta, porque la capa porosa aporta retención y capacidad. Actualmente no hay registros activos en este grupo.",
    selectionPoints: [
      "Identifique el número de parte y su formato documentado —pared recubierta, capa porosa, empaquetada o guarda— antes de compararlo con cualquier cosa.",
      "Confirme fase, dimensiones, espesor de película o capa y límites de temperatura documentados para ese número de parte.",
      "Use la página de familia con nombre más cercana para orientar la selección y trate la etiqueta del grupo como un detalle de archivo, no como una química.",
      "Compruebe los requisitos de entrada y caudal, porque los formatos PLOT y empaquetado imponen al instrumento exigencias distintas de una columna capilar de pared recubierta.",
    ],
    selectionFramework: [
      {
        heading: "1. Establezca primero el formato",
        body: "Una capilar de pared recubierta, una tubular abierta de capa porosa y una empaquetada se comparan con atributos distintos. Lea el formato y las dimensiones registrados antes de concluir algo a partir del grupo en el que está el registro.",
      },
      {
        heading: "2. Lea los detalles de fase y capa",
        body: "En columnas PLOT la capa porosa determina retención y capacidad, y su espesor importa tanto como el nombre de la fase. Compare la capa documentada y las dimensiones con los analitos y la capacidad requerida.",
      },
      {
        heading: "3. Ajuste el formato al instrumento",
        body: "Los formatos de capa porosa y empaquetado necesitan caudales y configuraciones de entrada distintas de las capilares de pared recubierta. Revise la documentación del instrumento y los límites registrados de la columna antes de instalar.",
      },
      {
        heading: "4. Evalúe con el método previsto",
        body: "Como el grupo no aporta una referencia de familia, trate cualquier uso como evaluación propia: acondicione según lo especificado y verifique retención, resolución, forma de pico e idoneidad con la muestra real.",
      },
    ],
    relatedLinks: [
      { href: "/categories/gc-columns", label: "Empezar por la visión general de GC", description: "Use la página principal para ver qué subfamilias clasifica el catálogo y comparar primero dentro de ellas." },
      { href: "/categories/capillary-gc-columns", label: "Revisar la selección de columnas capilares", description: "Compare la referencia de pared recubierta antes de evaluar un formato especial." },
      { href: "/products", label: "Buscar en el catálogo por número de parte", description: "Consulte un registro concreto y confirme su formato antes de compararlo con una página de familia." },
    ],
    faq: [
      {
        question: "¿Qué pertenece al grupo de otras columnas GC?",
        answer:
          "Registros no atribuidos a una subfamilia GC con nombre: formatos de capa porosa y PLOT, columnas especiales o de aplicación y columnas cuya fase o formato sigue sin clasificar.",
      },
      {
        question: "¿En qué se diferencia una columna PLOT de una de pared recubierta?",
        answer:
          "Una columna PLOT lleva una capa porosa que aporta retención y capacidad, por lo que se compara por espesor de capa y capacidad además de por fase. También impone exigencias de caudal distintas al instrumento.",
      },
      {
        question: "¿Dónde busco primero orientación para seleccionar en GC?",
        answer:
          "Ajuste el formato documentado a una página con nombre —capilar, empaquetada o guarda— y use sus factores de selección. Confirme el número de parte exacto antes de pedir.",
      },
    ],
  },
  "kinetex-pfp-columns": {
    name: "Columnas Phenomenex Kinetex F5 / PFP (USP L43)",
    eyebrow: "Selección de columnas Kinetex F5 / PFP (USP L43)",
    heading: "Columnas HPLC Phenomenex Kinetex F5 / PFP USP L43",
    summary:
      "Consulte las columnas HPLC Phenomenex Kinetex F5 / PFP (USP L43) registradas actualmente, compare las especificaciones y solicite cotización a ROWELL.",
    overview:
      "Phenomenex identifica Kinetex F5 como una familia de columnas HPLC core-shell de pentafluorofenil-propilo, USP L43. Puede considerarse cuando el equipo de método revisa la selectividad de fase estacionaria junto con químicas de fase reversa convencionales. La selección debe empezar por el objetivo analítico, la matriz y las condiciones del método, y después comparar tamaño de partícula, diámetro interno y longitud con los requisitos del instrumento.",
    selectionPoints: [
      "Confirme que una evaluación de selectividad Kinetex F5 / PFP (USP L43) es adecuada para los analitos y el objetivo del método antes de sustituir.",
      "Compare tamaño de partícula, tamaño de poro, diámetro interno y longitud con el método actual y los límites de presión del instrumento.",
      "Use el número de parte exacto al revisar la documentación del fabricante, preparar una evaluación o solicitar cotización.",
    ],
    relatedLinks: [
      { href: "/products?search=PFP", label: "Ver listados de columnas PFP", description: "Compare los registros activos por número de parte y atributos declarados." },
      { href: "/categories/hplc-columns", label: "Ir a la visión general de columnas HPLC", description: "Sitúe PFP dentro de la estructura por modos de separación." },
      { href: "/contact", label: "Solicitar cotización con contexto de método", description: "Indique el número de parte y las condiciones previstas para contrastar las especificaciones registradas." },
    ],
    faq: [
      {
        question: "¿Qué es una fase estacionaria HPLC PFP?",
        answer:
          "PFP se refiere a la química de fase estacionaria pentafluorofenilo. Se usa en LC de fase reversa y puede evaluarse cuando el desarrollo del método requiere una opción de selectividad distinta de una fase alquílica convencional.",
      },
      {
        question: "¿Qué debe compararse al elegir una columna Kinetex F5 / PFP?",
        answer:
          "Compare la química de fase prevista, el tamaño de partícula, el tamaño de poro, el diámetro interno y la longitud con el objetivo del método, la matriz de la muestra y los límites de operación del instrumento.",
      },
      {
        question: "¿Puede una columna PFP sustituir a una C18 sin trabajo de método?",
        answer:
          "Un cambio de química de fase estacionaria puede cambiar la selectividad. Cualquier sustitución debe evaluarse con las condiciones reales del método y sus criterios de idoneidad.",
      },
    ],
  },
  "chiral-hplc-columns": {
    name: "Columnas HPLC quirales",
    eyebrow: "Selección de columnas para separación quiral",
    heading: "Columnas HPLC quirales para el desarrollo de métodos enantioselectivos",
    summary:
      "Consulte los listados actuales de columnas quirales de ROWELL y compare dimensiones, tamaño de partícula, formato de fase estacionaria y compatibilidad con el método declarados por el fabricante.",
    overview:
      "La selección de una columna quiral debe empezar por el analito exacto, el modo de separación previsto y la documentación del fabricante para el número de parte elegido. El catálogo activo incluye familias quirales de varias marcas; use el catálogo para comparar los listados actuales antes de solicitar cotización o planificar una evaluación.",
    selectionPoints: [
      "Use el número de parte exacto y la documentación del fabricante al revisar una fase estacionaria quiral.",
      "Compruebe si las condiciones previstas de HPLC, fase normal, fase reversa, orgánico polar o SFC están soportadas para la columna elegida.",
      "Confirme dimensiones, tamaño de partícula, compatibilidad de disolventes e idoneidad del método con el flujo analítico real.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina el objetivo de separación enantioselectiva",
        body: "Comience por el analito, la matriz, la relación enantiomérica esperada, el detector y el objetivo del método. Una columna quiral se elige para una evaluación de método, no por una marca conocida o un tamaño nominal, y conviene declarar si el trabajo es exploratorio, control rutinario, evaluación de impurezas, separación preparativa o transferencia validada.",
      },
      {
        heading: "2. Establezca el modo de separación previsto",
        body: "Revise el sistema de disolventes y la técnica antes de comparar una fase quiral. Los flujos de fase normal, fase reversa, orgánico polar y SFC imponen exigencias distintas de compatibilidad y condiciones de operación. Confirme la documentación exacta del producto en lugar de inferir la compatibilidad del nombre de la familia.",
      },
      {
        heading: "3. Compare opciones de fase sin suponer intercambiabilidad",
        body: "La selectividad quiral depende de la interacción entre analito, fase estacionaria y fase móvil. Columnas descritas como quirales pueden diferir en química del selector, formato del soporte y límites documentados. Trate un nuevo número de parte como candidato de desarrollo y verifique resolución, retención y selectividad en las condiciones previstas.",
      },
      {
        heading: "4. Ajuste geometría y partícula al flujo de trabajo",
        body: "Revise longitud, diámetro interno, tamaño de partícula y formato de hardware junto con el flujo analítico o preparativo. Estos parámetros afectan presión, carga, sensibilidad, consumo de disolvente y tiempo de análisis, así que compárelos con el método actual y el rango documentado del instrumento antes de una transferencia o cambio de escala.",
      },
      {
        heading: "5. Confirme la idoneidad antes del uso rutinario",
        body: "Antes de adoptar un producto listado, use la documentación exacta del fabricante y evalúe los criterios del método en las condiciones previstas. En un método enantioselectivo, verifique la separación observada, la repetibilidad y los requisitos de idoneidad en lugar de suponer que coincidir en la categoría establece equivalencia.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=chiral", label: "Ver listados actuales de columnas quirales", description: "Compare registros activos por número de parte y atributos declarados antes de solicitar cotización." },
      { href: "/learning", label: "Explorar el centro de aprendizaje", description: "Revise recursos generales de desarrollo de métodos junto con la documentación del fabricante." },
      { href: "/contact", label: "Solicitar cotización con contexto de método", description: "Indique el número de parte si se conoce, la técnica prevista y los requisitos clave del flujo." },
    ],
    faq: [
      {
        question: "¿Cómo empiezo a seleccionar una columna HPLC quiral?",
        answer:
          "Empiece por el analito, el objetivo de separación, la técnica prevista y la guía del fabricante para el número de parte exacto. La selectividad quiral debe verificarse experimentalmente en las condiciones planificadas.",
      },
      {
        question: "¿Qué modos de separación debo comprobar?",
        answer:
          "Confirme si la documentación exacta del producto soporta las condiciones previstas de HPLC, fase normal, fase reversa, orgánico polar o SFC. No deduzca la compatibilidad de disolventes solo por el nombre de la familia.",
      },
      {
        question: "¿Puede sustituirse una columna quiral sin trabajo de método?",
        answer:
          "Un cambio de fase quiral, de dimensiones o de condiciones puede afectar la selectividad. Cualquier sustitución debe evaluarse con las condiciones reales y los criterios de idoneidad del método.",
      },
      {
        question: "¿Qué dimensiones importan al comparar columnas quirales?",
        answer:
          "Compare longitud, diámetro interno, tamaño de partícula y formato de hardware con el objetivo del método, la configuración del instrumento, la capacidad de presión, la carga de muestra y el tiempo de análisis.",
      },
    ],
  },
  "hilic-hplc-columns": {
    name: "Columnas HPLC HILIC",
    eyebrow: "Retención de analitos polares",
    heading: "Columnas HPLC HILIC para evaluar métodos de compuestos polares",
    summary:
      "Consulte los listados actuales de columnas HILIC de ROWELL y compare fase estacionaria, dimensiones, tamaño de partícula y compatibilidad con el método para analitos polares.",
    overview:
      "Los métodos HILIC se evalúan habitualmente cuando el método necesita un mecanismo de retención distinto para analitos polares. La selección debe basarse en la fase estacionaria exacta, la química de la muestra, las condiciones de fase móvil y la documentación del fabricante para el número de parte elegido.",
    selectionPoints: [
      "Revise la fase estacionaria registrada y la guía de método del fabricante antes de transferir o desarrollar un método HILIC.",
      "Compare dimensiones de columna y tamaño de partícula con los límites de presión del instrumento y la escala prevista.",
      "Confirme equilibrado, disolvente de muestra y fase móvil con la documentación del fabricante seleccionado.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina el objetivo de separación de analitos polares",
        body: "Empiece por las propiedades del analito, la matriz, el detector y el objetivo analítico. HILIC se evalúa a menudo cuando la retención en fase reversa no es el punto de partida deseado, pero la elección debe confirmarse con las condiciones reales del método.",
      },
      {
        heading: "2. Compare el formato exacto de fase estacionaria",
        body: "Las columnas HILIC difieren en química, tecnología de soporte y guía del fabricante. Compare el número de parte exacto y la fase declarada con el método previsto en lugar de tratar todos los listados como intercambiables. Una etiqueta de categoría no establece selectividad ni compatibilidad para un producto concreto.",
      },
      {
        heading: "3. Planifique fase móvil, disolvente de muestra y equilibrado",
        body: "Use la documentación exacta del producto al diseñar la composición de fase móvil, los aditivos, el disolvente de muestra y el equilibrado. Estas condiciones afectan retención, forma de pico y repetibilidad, así que deben definirse en el flujo previsto y no copiarse de otra familia.",
      },
      {
        heading: "4. Ajuste geometría y partícula al sistema",
        body: "Revise diámetro interno, longitud, tamaño de partícula y formato de hardware junto con la sensibilidad requerida, el volumen de inyección, la carga, la capacidad de presión y el tiempo de análisis objetivo. Los cambios de geometría o partícula alteran el comportamiento y deben evaluarse antes de una transferencia.",
      },
      {
        heading: "5. Verifique la idoneidad con el método previsto",
        body: "Antes del uso rutinario o de una sustitución, evalúe la columna con los analitos reales, la matriz y los criterios de idoneidad. Confirme retención, selectividad, resolución, repetibilidad y límites documentados en las condiciones planificadas en lugar de suponer que coincidir en HILIC prueba equivalencia.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=HILIC", label: "Ver listados actuales de columnas HILIC", description: "Compare registros activos por número de parte, fase declarada y atributos antes de solicitar cotización." },
      { href: "/learning", label: "Explorar el centro de aprendizaje", description: "Revise recursos de desarrollo de métodos junto con la documentación del fabricante." },
      { href: "/contact", label: "Solicitar cotización con contexto de método", description: "Indique el número de parte si se conoce, la técnica y los requisitos clave del flujo." },
    ],
    faq: [
      {
        question: "¿Cuándo puede evaluarse una columna HILIC?",
        answer:
          "Cuando el método necesita un mecanismo de retención para analitos polares distinto del de fase reversa convencional. La idoneidad depende del analito y de las condiciones del método.",
      },
      {
        question: "¿Qué debo comprobar para compuestos polares en HILIC?",
        answer:
          "Parta del analito, la matriz y el objetivo de separación, y use la documentación exacta del producto para evaluar fase estacionaria, fase móvil, disolvente de muestra y equilibrado.",
      },
      {
        question: "¿Pueden todas las columnas HILIC usar las mismas condiciones?",
        answer:
          "No. La química de fase y la guía del fabricante difieren por producto. Compruebe el número de parte exacto antes de elegir disolventes, aditivos o condiciones.",
      },
      {
        question: "¿Qué dimensiones comparar en una columna HILIC?",
        answer:
          "Compare longitud, diámetro interno, tamaño de partícula y formato de hardware con el objetivo del método, el volumen de inyección, la capacidad de presión, la sensibilidad y el tiempo de análisis.",
      },
    ],
  },
  "c8-hplc-columns": {
    name: "Columnas HPLC C8",
    eyebrow: "Selección de selectividad en fase reversa",
    heading: "Columnas HPLC C8 para desarrollo de métodos en fase reversa",
    summary:
      "Explore los listados actuales de columnas HPLC C8 de ROWELL y compare dimensiones, tamaño de partícula, tamaño de poro y compatibilidad con el método declarados por el fabricante.",
    overview:
      "C8 es una familia de fase estacionaria en reversa que puede evaluarse junto a otras fases alquílicas durante el desarrollo del método. La elección correcta depende del analito, la fase móvil, el objetivo de separación y los límites documentados para el número de parte exacto de la columna.",
    selectionPoints: [
      "Compare la fase C8 elegida con el objetivo real del método en lugar de suponer equivalencia con otra fase.",
      "Compruebe longitud, diámetro interno, tamaño de partícula y tamaño de poro frente al método actual y los límites del instrumento.",
      "Use la documentación del fabricante para confirmar disolventes, pH y presión aplicables al número de parte exacto.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina el objetivo de separación en fase reversa",
        body: "Empiece por los analitos, la matriz, las condiciones de fase móvil, el detector y la separación requerida. Una fase C8 puede evaluarse como una opción en reversa, pero la selección depende del método real y no de una etiqueta genérica de fase.",
      },
      {
        heading: "2. Compare la selectividad C8 con el método actual",
        body: "Revise la química exacta del producto C8 y el objetivo de retención y selectividad antes de cambiar un método. La descripción C8 no establece equivalencia con otro producto C8 ni con otra fase alquílica; el comportamiento observado debe verificarse en las condiciones previstas.",
      },
      {
        heading: "3. Fije dimensiones y partícula para el flujo de trabajo",
        body: "Compare longitud, diámetro interno, tamaño de partícula y tamaño de poro con el método actual, el volumen de inyección, la sensibilidad requerida, el consumo de disolvente, el tiempo objetivo y la capacidad de presión. Evalúe estos factores juntos en lugar de cambiar una sola dimensión.",
      },
      {
        heading: "4. Confirme las condiciones documentadas de operación",
        body: "Use la documentación exacta del fabricante para confirmar fase móvil, disolventes, pH, temperatura y presión aplicables. Estos límites varían con el diseño del producto y deben comprobarse antes del desarrollo, la transferencia o el uso rutinario.",
      },
      {
        heading: "5. Valide una nueva selección o transferencia",
        body: "Antes de adoptar una columna C8 en un flujo rutinario o validado, evalúe retención, selectividad, resolución, forma de pico y criterios de idoneidad con los analitos reales y las condiciones planificadas. La similitud de producto no prueba equivalencia de método.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=C8", label: "Ver listados de columnas C8", description: "Compare registros activos por número de parte y atributos declarados." },
      { href: "/resources/hplc-c18-column-selection-guide", label: "Leer la guía de selección C18", description: "Consulte las diferencias de selectividad entre C8 y C18." },
      { href: "/categories/c18-columns", label: "Comparar columnas C18 en reversa", description: "Evalúe si la retención C18 se ajusta mejor al método." },
    ],
    faq: [
      {
        question: "¿Cuándo puede evaluarse una fase C8?",
        answer:
          "Como opción en fase reversa cuando el desarrollo del método requiere un perfil de retención distinto del actual. El resultado debe confirmarse experimentalmente.",
      },
      {
        question: "¿Son intercambiables todas las columnas C8?",
        answer:
          "No. La química de injerto, el hardware, las dimensiones, el tamaño de partícula y los límites del fabricante pueden diferir. Compare los productos exactos antes de sustituir.",
      },
      {
        question: "¿Cómo se comparan las dimensiones C8 para un método?",
        answer:
          "Compare longitud, diámetro interno, tamaño de partícula y poro exactos con el método actual, el volumen de inyección, la capacidad de presión, la sensibilidad y el tiempo de análisis.",
      },
      {
        question: "¿Pueden intercambiarse C8 y C18 sin trabajo de método?",
        answer:
          "No. Un cambio de fase estacionaria puede alterar retención y selectividad. Cualquier sustitución debe evaluarse con los analitos reales, las condiciones y los criterios de idoneidad.",
      },
    ],
  },
  "phenyl-hplc-columns": {
    name: "Columnas HPLC fenilo",
    eyebrow: "Selectividad alternativa en fase reversa",
    heading: "Columnas HPLC fenilo para evaluar selectividad alternativa",
    summary:
      "Consulte los listados actuales de columnas HPLC fenilo y fenil-hexilo de ROWELL y compare química, dimensiones, tamaño de partícula y compatibilidad con el método.",
    overview:
      "Las fases tipo fenilo pueden evaluarse cuando el equipo de método considera una opción de selectividad alternativa. La selección debe basarse en la química exacta del producto, el analito y la matriz, y la documentación del fabricante, no en una suposición general sobre el rendimiento.",
    selectionPoints: [
      "Identifique la química exacta de fenilo o fenil-hexilo declarada para el producto candidato.",
      "Compare dimensiones y tamaño de partícula con el objetivo del método y los límites de operación del instrumento.",
      "Verifique las condiciones documentadas del producto antes de cambiar un método validado.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina la pregunta de selectividad del método",
        body: "Empiece por los analitos, la matriz, la fase móvil, el detector y el objetivo de separación. Una fase tipo fenilo puede evaluarse cuando el método exige una comparación de selectividad concreta, pero la elección debe responder a la necesidad real y no a una preferencia por el nombre de la fase.",
      },
      {
        heading: "2. Identifique la química exacta de la fase fenilo",
        body: "Las descripciones fenilo y fenil-hexilo pueden referirse a diseños distintos. Compare la química precisa declarada para el producto candidato y su documentación antes de suponer retención o selectividad similar entre listados.",
      },
      {
        heading: "3. Fije dimensiones y partícula para el flujo",
        body: "Revise longitud, diámetro interno, tamaño de partícula y poro con la capacidad de presión, el volumen de inyección, la sensibilidad, el consumo de disolvente y el tiempo objetivo. Ajuste estos parámetros al flujo completo en lugar de elegir solo por la etiqueta de fase.",
      },
      {
        heading: "4. Confirme las condiciones con la documentación exacta",
        body: "Compruebe fase móvil, disolventes, pH, temperatura y presión documentados antes de un método nuevo o una transferencia. Los límites y el hardware pueden variar entre productos tipo fenilo y no deben deducirse de la pertenencia a la categoría.",
      },
      {
        heading: "5. Verifique la idoneidad en las condiciones previstas",
        body: "Evalúe retención, selectividad, resolución, forma de pico y criterios de idoneidad con los analitos, la matriz y las condiciones previstas. Coincidir en la categoría es un punto de partida, no prueba de sustitución directa ni de rendimiento equivalente.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=phenyl", label: "Ver listados de columnas fenilo", description: "Compare registros activos por número de parte y química declarada." },
      { href: "/categories/c18-columns", label: "Comparar columnas C18 en reversa", description: "Contraste con C18 la diferencia de selectividad que busca la fase fenilo." },
      { href: "/learning", label: "Explorar recursos de aprendizaje", description: "Úselos junto con la documentación del fabricante al planificar una comparación de selectividad." },
    ],
    faq: [
      {
        question: "¿Por qué considerar una columna HPLC fenilo?",
        answer:
          "Una fase tipo fenilo puede evaluarse cuando el desarrollo del método pide una opción de selectividad alternativa. La elección depende del analito y de los datos reales del método.",
      },
      {
        question: "¿Son idénticas las fases fenilo y fenil-hexilo?",
        answer:
          "No. La química del producto y las especificaciones del fabricante pueden diferir. Revise la documentación exacta antes de tratar fases como intercambiables.",
      },
      {
        question: "¿Cómo evaluar un cambio a columna fenilo?",
        answer:
          "Evalúe retención, selectividad, resolución e idoneidad con las condiciones reales de operación y criterios de aceptación predefinidos.",
      },
      {
        question: "¿Puede una columna fenilo sustituir otra fase sin trabajo de método?",
        answer:
          "No. Un cambio de química de fase estacionaria puede alterar retención y selectividad. Cualquier sustitución debe evaluarse con las condiciones reales y los criterios de idoneidad.",
      },
    ],
  },
  "kinetex-hplc-columns": {
    name: "Columnas HPLC Phenomenex Kinetex",
    eyebrow: "Selección de columnas LC core-shell Kinetex",
    heading: "Columnas HPLC Phenomenex Kinetex para evaluación de métodos",
    summary:
      "Consulte los listados actuales de columnas Phenomenex Kinetex de ROWELL y compare la fase declarada, las dimensiones, el tamaño de partícula y la documentación del fabricante.",
    overview:
      "Phenomenex describe la familia Kinetex como columnas LC core-shell con varias opciones de fase estacionaria. El catálogo activo de ROWELL incluye productos Kinetex registrados actualmente; revise cada número de parte exacto y su documentación antes de elegir una fase o planificar trabajo de método.",
    selectionPoints: [
      "Use el catálogo activo para identificar el producto Kinetex exacto y comparar fase, dimensiones y tamaño de partícula declarados.",
      "Confirme la compatibilidad con el instrumento, la fase móvil y el método validado antes de cambiar de columna.",
      "Trate cada fase estacionaria como una opción distinta de desarrollo en lugar de suponer que todas las variantes Kinetex son intercambiables.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina el objetivo analítico antes de elegir el miembro de la serie",
        body: "Empiece por los analitos, la matriz, la fase móvil, el detector y el objetivo de separación. Un listado Kinetex es un punto de partida para la evaluación y no prueba de que una fase concreta cumpla un método nuevo o transferido sin ensayo.",
      },
      {
        heading: "2. Compare la química al nivel del producto exacto",
        body: "La familia Kinetex incluye varias fases. Compare la química declarada, el tamaño de partícula, el tamaño de poro y la documentación con la pregunta de selectividad del método. Un nombre de familia compartido no establece retención o selectividad equivalentes.",
      },
      {
        heading: "3. Ajuste geometría y partícula al flujo de trabajo",
        body: "Revise longitud, diámetro interno y tamaño de partícula con el método actual, el volumen de inyección, la sensibilidad, el consumo de disolvente, el tiempo objetivo y la capacidad de presión. Los cambios de geometría o partícula deben evaluarse juntos y no como simple sustitución de referencia.",
      },
      {
        heading: "4. Confirme los límites con la documentación del fabricante",
        body: "Use la documentación del número de parte exacto para confirmar fase móvil, disolventes, pH, temperatura y presión. No deduzca límites de una fase Kinetex relacionada ni de una columna de tamaño similar.",
      },
      {
        heading: "5. Verifique la idoneidad antes del uso rutinario",
        body: "Para desarrollo, sustitución o transferencia regulada, evalúe retención, selectividad, resolución, forma de pico y criterios de idoneidad con las condiciones reales. Una coincidencia de catálogo es un candidato a evaluación, no prueba de equivalencia.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=Kinetex", label: "Ver listados actuales Kinetex", description: "Compare registros activos por número de parte, fase y dimensiones antes de solicitar cotización." },
      { href: "/categories/kinetex-pfp-columns", label: "Revisar Kinetex F5 / PFP", description: "Compare listados PFP (USP L43) y los límites de evaluación cuando la selectividad lo exija." },
      { href: "/learning", label: "Explorar recursos de aprendizaje", description: "Úselos junto con la documentación del fabricante al enmarcar una evaluación de método." },
    ],
    faq: [
      {
        question: "¿Qué es la familia de columnas Kinetex?",
        answer:
          "Phenomenex describe Kinetex como una familia de columnas LC core-shell con varias opciones de fase. Revise la documentación exacta del número de parte elegido.",
      },
      {
        question: "¿Cómo comparar las fases Kinetex?",
        answer:
          "Parta del objetivo de selectividad del método y compare la química declarada, las dimensiones, el tamaño de partícula, el poro y la documentación. Un nombre común no hace intercambiables fases distintas.",
      },
      {
        question: "¿Qué dimensiones revisar en una columna Kinetex?",
        answer:
          "Compare longitud, diámetro interno y tamaño de partícula con el método actual, el volumen de inyección, la capacidad de presión, la sensibilidad y el tiempo objetivo.",
      },
      {
        question: "¿Puede sustituirse una fase Kinetex por otra directamente?",
        answer:
          "No. Un cambio de fase, geometría o partícula puede alterar el comportamiento cromatográfico. Evalúe la sustitución con las condiciones reales y los requisitos de idoneidad.",
      },
    ],
  },
  "agilent-poroshell-columns": {
    name: "Columnas HPLC Agilent InfinityLab Poroshell",
    eyebrow: "Selección de columnas core-shell Poroshell",
    heading: "Columnas HPLC Agilent InfinityLab Poroshell",
    summary:
      "Explore los listados actuales de columnas Agilent InfinityLab Poroshell de ROWELL y compare química, dimensiones, tamaño de partícula y compatibilidad con el método.",
    overview:
      "Agilent describe la familia InfinityLab Poroshell 120 como columnas LC superficialmente porosas con varias químicas y tamaños de partícula. Use el catálogo activo para identificar los listados actuales y después confirme la documentación exacta del producto antes de elegir una columna para un método.",
    selectionPoints: [
      "Compare la química y las dimensiones Poroshell declaradas con el objetivo del método y la configuración existente del instrumento.",
      "Revise la documentación del fabricante para el número de parte antes de fijar condiciones de operación.",
      "Verifique una transferencia o sustitución con los criterios de idoneidad del propio método.",
    ],
    relatedLinks: [
      { href: "/products?search=Poroshell", label: "Ver listados de columnas Poroshell", description: "Compare registros activos por número de parte y especificaciones declaradas." },
      { href: "/categories/hplc-columns", label: "Ir a la visión general de columnas HPLC", description: "Sitúe las columnas core-shell en la estructura por modos." },
      { href: "/contact", label: "Solicitar cotización con contexto de método", description: "Indique número de parte y condiciones previstas para contrastar especificaciones." },
    ],
    faq: [
      {
        question: "¿Qué es la familia InfinityLab Poroshell 120?",
        answer:
          "Agilent describe Poroshell 120 como una familia de columnas LC superficialmente porosas con varias químicas y tamaños de partícula. Las especificaciones dependen del número de parte exacto.",
      },
      {
        question: "¿Pueden los productos Poroshell servir para distintos métodos LC?",
        answer:
          "La familia incluye varias químicas, pero la idoneidad depende del producto elegido, el analito, la fase móvil y los requisitos del método.",
      },
      {
        question: "¿Cómo comparar los listados Poroshell actuales?",
        answer:
          "Compare fase, dimensiones, tamaño de partícula y documentación exactos con el método existente y los límites del instrumento.",
      },
    ],
  },
  "silica-columns": {
    name: "Columnas HPLC de sílice (USP L3)",
    eyebrow: "Selección de sílice en fase normal (USP L3)",
    heading: "Columnas HPLC de sílice para separaciones en fase normal y no acuosa",
    summary:
      "Compare las columnas HPLC de sílice desnuda registradas por tamaño de poro, partícula, dimensiones y límites documentados, y confirme el número de parte antes de transferir un método.",
    overview:
      "La sílice desnuda, clasificada como USP L3, es la fase estacionaria clásica de fase normal. La retención depende de la adsorción de grupos funcionales polares en los silanoles, así que la fuerza de elución crece con la polaridad de la fase móvil y el orden de disolventes es aproximadamente el inverso del de fase reversa. El agua traza es un modificador fuerte: desactiva silanoles y desplaza la retención, por lo que estos métodos especifican calidad de disolvente y volumen de equilibrado, no solo una proporción. La sílice desnuda se usa para clases de lípidos, tocoferoles y vitaminas, isómeros cis/trans y posicionales; también puede operar en condiciones no acuosas. En el catálogo, los productos difieren en poro, partícula, área superficial, tratamiento, hardware y límites, así que el nombre de la química es un punto de partida y no una declaración de intercambiabilidad.",
    selectionPoints: [
      "Confirme que el método depende de adsorción en fase normal y no de retención en reversa o HILIC, porque el orden de disolventes, el diluyente y el equilibrado difieren entre modos.",
      "Controle explícitamente el contenido de agua de la fase móvil: pequeñas cantidades cambian la actividad de la sílice y desplazan la retención entre análisis o lotes.",
      "Compare el poro registrado con el tamaño del analito, la partícula con la capacidad de presión, y el diámetro interno y la longitud con sensibilidad, inyección y tiempo de análisis.",
      "Compruebe pH, compatibilidad de disolventes, temperatura y presión documentados para el número de parte exacto; la sílice desnuda tolera menos el pH alto que una fase injertada.",
      "Trate un cambio de lote, marca o tratamiento superficial como variable del método que exige su propia evaluación de retención y selectividad.",
    ],
    selectionFramework: [
      {
        heading: "1. Formule el problema de separación en términos de fase normal",
        body: "Describa las clases de polaridad de los analitos, la matriz, el modo de detección y el problema de selectividad que debe resolverse. Un método con sílice desnuda se elige porque se necesita selectividad por adsorción, así que anote qué no resolvió la retención en reversa o HILIC antes de comparar columnas.",
      },
      {
        heading: "2. Fije el sistema de disolventes y el contenido de agua",
        body: "Elija el disolvente base apolar y el modificador de polaridad, y después defina el contenido de agua y el volumen de equilibrado del método. Los métodos isocráticos premezclados y en gradiente imponen exigencias distintas de calidad del disolvente, y la humedad ambiental puede mover la retención si el reservorio no se controla.",
      },
      {
        heading: "3. Compare actividad y atributos del soporte",
        body: "El área superficial, el poro, la partícula y el tratamiento documentado influyen en actividad y carga. La sílice de distintas líneas de producto no es intercambiable automáticamente, así que compare atributos y la guía del fabricante sobre actividad o desactivación, no solo el nombre.",
      },
      {
        heading: "4. Ajuste geometría y partícula al instrumento",
        body: "El diámetro interno y la longitud fijan sensibilidad, volumen de inyección, consumo y tiempo de análisis, mientras que partículas menores elevan eficacia y contrapresión. Compare la geometría con la bomba, el detector y los límites de presión documentados antes de una transferencia.",
      },
      {
        heading: "5. Verifique equilibrado y criterios de transferencia",
        body: "Antes del uso rutinario, confirme que el tiempo de retención y la forma de pico son estables en inyecciones repetidas, que los blancos son limpios y que el volumen de equilibrado es suficiente. Evalúe los criterios de idoneidad con el número de parte exacto y su documentación.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Comparar una alternativa en fase reversa", description: "Revise C18 cuando el método tolere fases móviles acuosas y retención hidrófoba." },
      { href: "/categories/hilic-hplc-columns", label: "Comparar HILIC para analitos polares", description: "Considere una fase polar injertada cuando se necesiten fases móviles con alto contenido orgánico." },
      { href: "/categories/guard-columns", label: "Revisar opciones de guarda", description: "Proteja la columna de sílice analítica y confirme que el formato coincide con el hardware." },
      { href: "/resources/syringe-filter-membrane-selection-hplc-ptfe-nylon-rc", label: "Revisar preparación de muestra y filtración", description: "Use el recurso registrado al planificar el flujo antes de una inyección en fase normal." },
    ],
    faq: [
      {
        question: "¿Qué es una columna USP L3?",
        answer:
          "USP L3 designa sílice porosa, el soporte sin injertar usado en cromatografía de adsorción en fase normal. La retención depende de la superficie de sílice y de la polaridad de la fase móvil, no de una cadena alquílica.",
      },
      {
        question: "¿Puede usarse sílice desnuda con fases móviles acuosas?",
        answer:
          "La sílice desnuda suele operar con fases móviles apolares y un modificador polar limitado. Si se requiere una fase rica en agua, evalúe una fase injertada o una opción HILIC y confirme la compatibilidad documentada para el número de parte.",
      },
      {
        question: "¿Por qué deriva la retención en una columna de sílice?",
        answer:
          "La actividad cambia al adsorberse o perderse agua y modificadores polares, así que la retención puede derivar hasta alcanzar un estado estacionario. Controle el agua del disolvente, respete el volumen de equilibrado y confirme la estabilidad antes de informar resultados.",
      },
      {
        question: "¿Hay que reevaluar el método al cambiar de marca de sílice?",
        answer:
          "Sí. El área superficial, la estructura de poro, la partícula y el tratamiento pueden diferir y alterar retención y selectividad. Trate el cambio de producto como variable del método y verifique el rendimiento en las condiciones previstas.",
      },
    ],
  },
  "pfp-columns": {
    name: "Columnas HPLC PFP (USP L43)",
    eyebrow: "Selección de fase pentafluorofenilo (USP L43)",
    heading: "Columnas HPLC PFP para selectividad alternativa en métodos de fase reversa",
    summary:
      "Compare columnas de pentafluorofenilo (PFP, USP L43) registradas por partícula, poro, dimensiones y límites cuando un método C18 necesita otra selectividad.",
    overview:
      "El pentafluorofenilo, clasificado como USP L43, combina un anillo aromático hidrófobo con sustitución de flúor fuertemente atrayente de electrones. El resultado es una fase de reversa que también participa en interacciones pi-pi, dipolo y de forma, por lo que puede separar mezclas que coeluyen en C18 o C8: compuestos halogenados, isómeros posicionales, ácidos y bases aromáticos y algunos analitos polares. La retención de compuestos puramente hidrófobos suele ser menor que en C18, y la fase puede usarse con fases móviles con alto contenido orgánico y tamponadas dentro del rango de pH documentado. PFP es una herramienta de selectividad y no un reemplazo directo, porque cambiar la química altera el orden de elución además de la retención. Los listados actuales están dominados por la serie YMC-Triart PFP en 120 Å y 1,9 µm de diámetro estrecho, con registros de otras marcas.",
    selectionPoints: [
      "Establezca qué problema de selectividad tiene el método C18 o C8 actual, para elegir la fase alternativa por una carencia definida y no como reemplazo general.",
      "Compare partícula, poro, diámetro interno y longitud registrados con el método existente, los límites de presión y el tiempo de gradiente disponible.",
      "Compruebe si el rango documentado de pH y disolventes cubre la fase móvil tamponada o con alto contenido orgánico que necesita el método.",
      "Trate cualquier cambio de química como un paso de desarrollo de método y reevalúe retención, selectividad, resolución e idoneidad en las condiciones previstas.",
      "Use el número de parte exacto al revisar la documentación, porque la selectividad difiere entre columnas y marcas incluso dentro de la misma clase USP.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina la carencia de selectividad del método actual",
        body: "Registre los analitos que coeluyen o la resolución que falla, junto con la fase móvil, el modo de detección y la matriz. Una evaluación PFP se justifica por un problema de separación concreto, así que describa el problema antes de comparar productos y mantenga el método actual como referencia.",
      },
      {
        heading: "2. Decida el punto de partida de la fase móvil",
        body: "Las fases PFP se usan tanto en condiciones con alto contenido orgánico como tamponadas. Elija una composición inicial que refleje la ionización del analito y los requisitos de detección, y confirme los límites documentados de pH y disolventes en lugar de suponer que un método C18 se transfiere sin cambios.",
      },
      {
        heading: "3. Compare fase, partícula y poro en conjunto",
        body: "La selectividad alternativa proviene de la química injertada, pero la partícula y el poro determinan eficacia, presión y acceso a la superficie. Compare los atributos como un conjunto y mantenga partícula y geometría cerca del método existente cuando la presión o la inyección limiten la transferencia.",
      },
      {
        heading: "4. Evalúe el cambio en el método real",
        body: "Ejecute los analitos y la matriz previstos en la columna candidata y compare retención, selectividad, resolución y forma de pico con el método de referencia. No suponga que una clase USP documentada establece equivalencia, porque la selectividad que resuelve una separación puede invertir otra.",
      },
      {
        heading: "5. Confirme límites e idoneidad antes del uso rutinario",
        body: "Antes de adoptar una columna PFP, verifique los límites documentados de presión, temperatura y pH, el requisito de equilibrado y los criterios de idoneidad en las condiciones planificadas. Registre la comparación para vincular un cambio posterior con un resultado evaluado.",
      },
    ],
    relatedLinks: [
      { href: "/categories/kinetex-pfp-columns", label: "Comparar la serie Phenomenex Kinetex F5 / PFP", description: "Revise el listado PFP de marca cuando la evaluación Kinetex F5 sea el punto de partida." },
      { href: "/categories/phenyl-hplc-columns", label: "Comparar fases fenilo", description: "Considere fenilo cuando se necesite selectividad aromática con hidrofobicidad distinta." },
      { href: "/categories/c18-columns", label: "Volver al método de referencia C18", description: "Use la página C18 para comparar la selectividad de referencia antes de evaluar una fase alternativa." },
      { href: "/categories/guard-columns", label: "Revisar opciones de guarda", description: "Proteja la columna PFP analítica y confirme que el formato coincide con el hardware." },
    ],
    faq: [
      {
        question: "¿Qué es una columna USP L43?",
        answer:
          "USP L43 designa una fase estacionaria de pentafluorofenilo. Se usa en LC de fase reversa y aporta interacciones aromáticas, de dipolo y de forma además de retención hidrófoba.",
      },
      {
        question: "¿En qué se diferencia PFP de una columna fenilo?",
        answer:
          "Ambas contienen un anillo aromático, pero la sustitución de flúor de PFP cambia la densidad electrónica y produce otra selectividad. Compare ambas químicas con el conjunto real de analitos.",
      },
      {
        question: "¿Puede una columna PFP sustituir una C18 sin trabajo de método?",
        answer:
          "No. Un cambio de química puede alterar el orden de elución además de la retención. Cualquier sustitución debe evaluarse con las condiciones reales y los criterios de idoneidad.",
      },
      {
        question: "¿Qué analitos se evalúan típicamente en fases PFP?",
        answer:
          "Compuestos halogenados, isómeros posicionales, ácidos y bases aromáticos y analitos polares son candidatos cuando un método C18 no resuelve la mezcla. La idoneidad debe confirmarse experimentalmente.",
      },
    ],
  },
  "cyano-columns": {
    name: "Columnas HPLC ciano (CN) (USP L10)",
    eyebrow: "Selección de fase nitrilo (USP L10)",
    heading: "Columnas HPLC ciano para separaciones débiles en reversa y en fase normal",
    summary:
      "Compare columnas ciano (nitrilo, USP L10) y sorbentes CN registrados por formato, dimensiones, partícula y límites documentados antes de elegir un número de parte.",
    overview:
      "El cianopropilo, clasificado como USP L10, es una fase de cadena corta con baja hidrofobicidad. En fase reversa retiene débilmente, lo que resulta útil cuando C18 o C8 retienen demasiado un compuesto hidrófobo o cuando se busca una separación rápida con bajo contenido orgánico. En fase normal actúa como fase moderadamente polar, menos adsorbente que la sílice desnuda, con selectividad distinta para compuestos polares y básicos. Al estar injertada, su rango de disolventes es más amplio que el de un soporte sin injertar, aunque los límites de pH del soporte siguen aplicándose. La química ciano también se usa como sorbente de SPE para limpiar extractos polares, así que los registros de esta familia pueden incluir columnas analíticas y cartuchos CN. Confirme el formato antes de comparar retención.",
    selectionPoints: [
      "Decida primero si el método necesita una separación débil en reversa o una separación en fase normal; la misma fase sirve para ambas, pero los sistemas de disolventes y el equilibrado difieren.",
      "Compare dimensiones y partícula registradas con el método existente, porque las separaciones ciano suelen ser gradientes cortos y rápidos donde importan el volumen muerto y la presión.",
      "Confirme el formato del producto antes de comparar registros: una columna analítica, una guarda y un cartucho de SPE se especifican con atributos distintos.",
      "Compruebe pH, disolventes y temperatura documentados para el número de parte en lugar de suponer que todas las fases nitrilo comparten rango de operación.",
      "Trate un cambio de C18 a CN, o entre productos CN, como un cambio de selectividad que requiere evaluación de método.",
    ],
    selectionFramework: [
      {
        heading: "1. Elija el modo que el método necesita realmente",
        body: "Indique si la separación depende de retención hidrófoba débil, de adsorción en fase normal o de un mecanismo mixto. La polaridad de la fase móvil, el diluyente y el equilibrado se derivan de esa decisión, y la misma columna puede comportarse de forma muy distinta entre modos.",
      },
      {
        heading: "2. Compare la retención con el método de referencia",
        body: "Las fases nitrilo suelen retener menos que una C18 de geometría comparable. Compruebe si la retención resultante basta para el conjunto de analitos y si el diluyente sigue siendo compatible, porque la retención débil hace más visibles los efectos del disolvente de inyección.",
      },
      {
        heading: "3. Separe los registros de columna de los de sorbente",
        body: "Una columna ciano se compara por fase, dimensiones, partícula y poro, mientras que un cartucho CN de SPE se compara por masa de sorbente, volumen de reservorio y formato. Mezclar ambos tipos produce una comparación que no se puede transferir a ninguno de los dos flujos.",
      },
      {
        heading: "4. Ajuste geometría y partícula al flujo de trabajo",
        body: "El diámetro interno, la longitud y la partícula fijan sensibilidad, tiempo de análisis y contrapresión. Las columnas cortas de diámetro estrecho son habituales en métodos ciano rápidos, pero deben respetar la capacidad de presión documentada y el volumen de inyección.",
      },
      {
        heading: "5. Verifique límites e idoneidad antes del uso rutinario",
        body: "Confirme pH, temperatura y rango de disolventes del producto exacto y después evalúe retención, selectividad e idoneidad en las condiciones previstas. Un método estable en una línea de producto no prueba que otra fase nitrilo se comporte igual.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Comparar con una referencia C18", description: "Revise la retención C18 cuando un método ciano no retiene lo suficiente." },
      { href: "/categories/silica-columns", label: "Comparar una opción de sílice en fase normal", description: "Considere sílice desnuda cuando se necesite mayor selectividad por adsorción." },
      { href: "/categories/spe-cartridges", label: "Revisar formatos de limpieza con sorbente CN", description: "Compare cartuchos CN cuando la química ciano se destine a limpieza de muestra." },
      { href: "/categories/guard-columns", label: "Revisar opciones de guarda", description: "Proteja la columna ciano analítica y confirme el formato de guarda." },
    ],
    faq: [
      {
        question: "¿Qué es una columna USP L10?",
        answer:
          "USP L10 designa una fase estacionaria de nitrilo o cianopropilo. Es una fase injertada de baja hidrofobicidad usada en separaciones de fase reversa y fase normal.",
      },
      {
        question: "¿Es una columna ciano de fase reversa o de fase normal?",
        answer:
          "Se usan ambos modos. En reversa retiene débilmente y en fase normal actúa como fase polar moderada. El modo determina el sistema de disolventes y debe declararse antes de comparar productos.",
      },
      {
        question: "¿Por qué los listados ciano incluyen cartuchos?",
        answer:
          "Los sorbentes de nitrilo también se usan en extracción en fase sólida para limpiar extractos polares. Un cartucho se especifica por masa de sorbente y formato, así que confirme qué tipo de producto es el registro.",
      },
      {
        question: "¿Puede una columna ciano sustituir a una C18?",
        answer:
          "No sin evaluación. Retención y selectividad difieren entre ambas químicas, así que la sustitución debe probarse con los analitos reales, la fase móvil y los criterios de idoneidad.",
      },
    ],
  },
  "amino-columns": {
    name: "Columnas HPLC amino (NH2) (USP L8)",
    eyebrow: "Selección de fase aminopropilo (USP L8)",
    heading: "Columnas HPLC amino para carbohidratos y separaciones débiles de intercambio aniónico",
    summary:
      "Compare columnas amino (NH2, USP L8) y sorbentes NH2 registrados por formato, dimensiones y límites documentados, y revise el equilibrado que exige una fase amino.",
    overview:
      "La sílice aminopropilo, clasificada como USP L8, reúne una función débil de intercambio aniónico y una función polar de fase normal en una sola química. Con fases móviles de alto contenido orgánico y poca agua separa carbohidratos, polialcoholes y otros analitos polares en modo normal o tipo HILIC; a pH ácido controlado, la amina protonada puede actuar como intercambiador aniónico débil. La fase es sensible al equilibrado: retención y estabilidad de línea base dependen del contenido de agua y de que la superficie amínica alcance un estado estacionario, por lo que los métodos suelen especificar volumen de equilibrado y contenido de agua definido. Los azúcares reductores pueden reaccionar con grupos aminopropilo, motivo por el que se vigilan deriva y forma de pico. Las fases amino también se usan como sorbentes NH2 de SPE, así que los registros pueden incluir columnas y cartuchos.",
    selectionPoints: [
      "Confirme si el método necesita separación de carbohidratos en modo de alto contenido orgánico o intercambio aniónico débil a pH controlado; los modos usan fases móviles y equilibrado distintos.",
      "Prevea el equilibrado más largo que suele requerir una fase amino y defina el volumen en el método en lugar de suponer un número fijo de volúmenes de columna.",
      "Compare dimensiones y partícula con el tiempo y la presión previstos, ya que los métodos de carbohidratos suelen operar a temperatura elevada y caudal bajo.",
      "Compruebe el formato del producto y la masa o dimensiones del lecho antes de comparar registros, porque cartuchos y columnas NH2 se especifican de forma distinta.",
      "Revise pH, temperatura y límites de disolventes documentados para el número de parte, junto con cualquier nota sobre azúcares reductores o formación de bases de Schiff.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina la clase de analito y el mecanismo de retención",
        body: "Registre si los analitos son mono o disacáridos, polialcoholes, aminas u otros compuestos polares, y decida de qué mecanismo depende el método. La separación de carbohidratos en fases con alto contenido orgánico y el intercambio aniónico débil a pH controlado son métodos distintos sobre la misma química.",
      },
      {
        heading: "2. Fije la fase móvil y el contenido de agua",
        body: "Ajuste la relación orgánico-agua, cualquier tampón o sal y la temperatura de columna, y declare explícitamente el volumen de equilibrado. Las fases amino equilibran despacio y un método que no lo prevea puede mostrar retención derivada y línea base inestable.",
      },
      {
        heading: "3. Compare atributos del soporte y dimensiones",
        body: "Poro, partícula, área superficial y carga de fase influyen en retención y eficacia, mientras que diámetro interno y longitud fijan sensibilidad y tiempo. Compare los atributos en conjunto y mantenga la geometría cerca del método de referencia cuando el instrumento limite presión o inyección.",
      },
      {
        heading: "4. Mantenga separadas las comparaciones de columna y cartucho",
        body: "Una columna NH2 se compara por fase, dimensiones y partícula, mientras que un cartucho NH2 de SPE se compara por masa de sorbente, volumen de reservorio y formato. Un registro de una categoría no sirve para juzgar la otra aunque el nombre químico coincida.",
      },
      {
        heading: "5. Verifique estabilidad e idoneidad con el método",
        body: "Antes del uso rutinario, confirme estabilidad del tiempo de retención, forma de pico, línea base, blancos y arrastre en las condiciones planificadas. En carbohidratos, revise el comportamiento de azúcares reductores y los criterios de idoneidad definidos por el laboratorio.",
      },
    ],
    relatedLinks: [
      { href: "/categories/hilic-hplc-columns", label: "Comparar una alternativa HILIC", description: "Revise fases HILIC injertadas cuando se necesite un método de alto contenido orgánico más estable." },
      { href: "/categories/silica-columns", label: "Comparar sílice desnuda para fase normal", description: "Considere sílice sin injertar cuando se requiera mayor selectividad por adsorción." },
      { href: "/categories/spe-cartridges", label: "Revisar formatos de limpieza NH2", description: "Compare cartuchos NH2 cuando la química amina se destine a limpieza de muestra." },
      { href: "/resources/syringe-filter-membrane-selection-hplc-ptfe-nylon-rc", label: "Revisar preparación de muestra y filtración", description: "Úselo al planificar el manejo antes de una inyección de carbohidratos." },
    ],
    faq: [
      {
        question: "¿Qué es una columna USP L8?",
        answer:
          "USP L8 designa una fase estacionaria de aminopropilo. Aporta intercambio aniónico débil y retención polar de fase normal según la fase móvil y el pH.",
      },
      {
        question: "¿Por qué las columnas amino necesitan equilibrado largo?",
        answer:
          "La retención depende del contenido de agua y de que la superficie amínica alcance un estado estacionario, así que puede tardar más que una fase alquílica. Defina el volumen de equilibrado y confirme la estabilidad antes de informar resultados.",
      },
      {
        question: "¿Se usan las columnas amino solo para carbohidratos?",
        answer:
          "No. La separación de carbohidratos en fases con alto contenido orgánico es habitual, pero la amina protonada también actúa como intercambiador aniónico débil a pH controlado. Declare el mecanismo previsto antes de comparar productos.",
      },
      {
        question: "¿Por qué los listados amino incluyen cartuchos de SPE?",
        answer:
          "Los sorbentes aminopropilo también se usan para limpiar compuestos polares. Los cartuchos se especifican por masa y formato, así que confirme si el registro es columna o cartucho.",
      },
    ],
  },
  "c4-columns": {
    name: "Columnas HPLC C4 (butilo) (USP L26)",
    eyebrow: "Selección de fase butilo (USP L26)",
    heading: "Columnas HPLC C4 para proteínas, péptidos y biopolímeros hidrófobos",
    summary:
      "Compare columnas C4 (butilo, USP L26) registradas por tamaño de poro, partícula, dimensiones y límites documentados para trabajo en reversa con proteínas y péptidos.",
    overview:
      "El butilo, clasificado como USP L26, es la más corta de las cadenas alquílicas habituales en fase reversa. Su menor hidrofobicidad hace que proteínas y péptidos eluyan generalmente a menor concentración orgánica que en C8 o C18, lo que puede mejorar la recuperación de proteínas muy hidrófobas y reducir la carga orgánica del método. El trabajo C4 con biopolímeros suele combinar la química con un soporte de poro ancho, porque el poro debe permitir que el analito alcance la superficie injertada; después, la partícula, la temperatura de columna y el reactivo de par iónico moldean forma de pico y recuperación. En macromoléculas, el poro y la reproducibilidad entre lotes importan tanto como la carga de carbono. Solo hay unos pocos registros C4 en el catálogo, lo que hace especialmente importante confirmar número de parte, poro y dimensiones.",
    selectionPoints: [
      "Confirme que los analitos son suficientemente grandes o hidrófobos para justificar una cadena alquílica corta; en moléculas pequeñas una fase C4 apenas retiene.",
      "Ajuste el poro registrado al tamaño del analito y confirme que el soporte está destinado a trabajo macromolecular.",
      "Compare partícula, diámetro interno y longitud con el límite de presión del sistema y con el tiempo de gradiente disponible.",
      "Revise pH, temperatura y límites de disolventes documentados y las condiciones de par iónico del método para el número de parte exacto.",
      "Trate un cambio de C4 a C18 o C8 como un cambio de selectividad y recuperación que requiere evaluación, no como sustitución equivalente.",
    ],
    selectionFramework: [
      {
        heading: "1. Caracterice el biopolímero y su hidrofobicidad",
        body: "Registre el tamaño de la proteína o péptido, la tendencia a agregarse, la hidrofobicidad y el modo de detección. Una fase C4 se elige porque el analito se retiene demasiado o se recupera mal en una cadena más larga, así que declare ese problema antes de comparar productos.",
      },
      {
        heading: "2. Ajuste el poro a la molécula",
        body: "El poro debe permitir el acceso a la superficie injertada; un soporte para moléculas pequeñas puede excluir o restringir estéricamente una proteína. Compare el poro registrado con las dimensiones del analito y confirme el uso previsto en la documentación del número de parte.",
      },
      {
        heading: "3. Fije gradiente, temperatura y par iónico",
        body: "Las separaciones de proteínas y péptidos son sensibles a la pendiente del gradiente, la temperatura de columna y el reactivo de par iónico. Fije estas condiciones antes de comparar columnas para que las diferencias de retención y recuperación se deban a la columna y no al método.",
      },
      {
        heading: "4. Ajuste geometría y partícula al instrumento",
        body: "El diámetro interno y la longitud fijan carga, sensibilidad y tiempo de análisis, mientras que la partícula determina eficacia y contrapresión. Compare la geometría con la bomba y los límites de presión documentados, sobre todo al pasar entre formatos estrechos y analíticos.",
      },
      {
        heading: "5. Verifique recuperación e idoneidad antes del uso rutinario",
        body: "Antes de adoptar una columna C4, evalúe recuperación, forma de pico, arrastre y repetibilidad con muestras representativas en las condiciones previstas. Confirme los límites documentados y registre la comparación para tener una referencia.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Comparar el método de referencia C18", description: "Revise C18 cuando el analito no sea muy hidrófobo o haya que aumentar la retención." },
      { href: "/categories/pfp-columns", label: "Considerar una fase de selectividad alternativa", description: "Revise PFP cuando el problema sea de selectividad y no de retención hidrófoba." },
      { href: "/categories/guard-columns", label: "Revisar opciones de guarda", description: "Proteja la columna C4 analítica y confirme que el formato coincide con el hardware." },
      { href: "/contact", label: "Solicitar cotización con contexto de método", description: "Indique el analito, el requisito de poro y el gradiente previsto para revisar el número de parte." },
    ],
    faq: [
      {
        question: "¿Qué es una columna USP L26?",
        answer:
          "USP L26 designa una fase estacionaria de butilo, la más corta de las cadenas alquílicas habituales. Su menor hidrofobicidad suele dar retención más débil que C8 o C18.",
      },
      {
        question: "¿Por qué usar C4 en lugar de C18 para proteínas?",
        answer:
          "Una cadena más corta es menos hidrófoba, así que proteínas y péptidos muy hidrófobos suelen eluir a menor concentración orgánica, lo que puede mejorar la recuperación. La idoneidad debe confirmarse experimentalmente.",
      },
      {
        question: "¿Importa el tamaño de poro en una columna C4?",
        answer:
          "Sí. El poro debe ser lo bastante grande para que el analito alcance la superficie injertada, por lo que el trabajo macromolecular usa soportes de poro ancho. Confirme poro y uso previsto.",
      },
      {
        question: "¿Es adecuada una columna C4 para moléculas pequeñas?",
        answer:
          "Normalmente solo las retiene débilmente. Para moléculas pequeñas se compara C8 o C18, salvo que se busque deliberadamente baja hidrofobicidad.",
      },
    ],
  },
  "spe-cartridges": {
    name: "Cartuchos de SPE",
    eyebrow: "Selección de extracción en fase sólida",
    heading: "Cartuchos de SPE para limpieza y concentración dirigidas de muestra",
    summary:
      "Elija cartuchos de SPE considerando la química del analito, la matriz, el objetivo de limpieza, la selectividad del sorbente y la estrategia de elución.",
    overview:
      "La extracción en fase sólida puede reducir la interferencia de la matriz, concentrar analitos y preparar muestras antes del análisis cromatográfico. Un proceso fiable empieza por definir las propiedades del analito y la matriz, y después elige un mecanismo de sorbente y un flujo que sostenga las etapas previstas de retención, lavado y elución. La idoneidad debe demostrarse con muestras representativas y controles de recuperación.",
    selectionPoints: [
      "Defina analitos, matriz, rango de concentración y limpieza requerida antes de elegir la química del sorbente.",
      "Compare masa de sorbente y formato del cartucho con la carga esperada y el volumen de carga previsto.",
      "Valide acondicionamiento, carga, lavado y elución con datos de recuperación y efecto matriz del método real.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina analito, matriz y objetivo de limpieza",
        body: "Empiece por la polaridad del analito, su ionización, el rango de concentración y los constituyentes de la matriz. Declare si el flujo necesita concentración, eliminación de una interferencia concreta, fraccionamiento o limpieza amplia antes de elegir formato o mecanismo.",
      },
      {
        heading: "2. Ajuste el mecanismo del sorbente al plan de retención",
        body: "Compare mecanismos de fase reversa, fase normal, intercambio iónico o modo mixto con el analito y la matriz en las condiciones previstas. La elección depende de la muestra y el método reales: el nombre de una familia no prueba retención o selectividad suficiente.",
      },
      {
        heading: "3. Fije formato y masa de sorbente desde la carga",
        body: "Evalúe la masa del lecho, el formato del reservorio y el volumen de carga con la concentración del analito y la carga de matriz. Confirme el formato y el número de parte antes de especificar el flujo, porque capacidad y manejo varían entre productos.",
      },
      {
        heading: "4. Construya acondicionamiento, carga, lavado y elución",
        body: "Un flujo de SPE se diseña como una secuencia de acondicionamiento, carga, lavado y elución. Seleccione disolventes y volúmenes según el analito, la matriz y la documentación exacta del sorbente, y pruebe recuperación y limpieza con muestras representativas.",
      },
      {
        heading: "5. Verifique recuperación y efecto matriz antes del uso",
        body: "Antes de adoptar un cartucho en un método rutinario, evalúe recuperación, repetibilidad, blancos y efecto matriz en las condiciones planificadas. Los criterios de validación o idoneidad debe definirlos el laboratorio y no deducirse de una categoría genérica.",
      },
    ],
    relatedLinks: [
      { href: "/resources/spe-sorbent-selection-guide-reversed-phase-ion-exchange-mixed-mode", label: "Comparar SPE y extracción líquido-líquido", description: "Use la guía existente para enmarcar las opciones de preparación antes de elegir un cartucho." },
      { href: "/resources/syringe-filter-membrane-selection-hplc-ptfe-nylon-rc", label: "Revisar la guía de filtración de muestra", description: "Use el recurso registrado al planificar el flujo alrededor de una etapa de SPE." },
    ],
    faq: [
      {
        question: "¿Cómo elijo un sorbente de SPE?",
        answer:
          "Empiece por la polaridad del analito, su ionización y la composición de la matriz. Compare opciones de fase reversa, fase normal, intercambio iónico y modo mixto con el mecanismo de retención y limpieza previsto.",
      },
      {
        question: "¿Puede un cartucho de SPE servir para cualquier muestra?",
        answer:
          "No. La selección y las condiciones deben evaluarse con la matriz y los analitos reales, porque la composición de la matriz afecta retención y recuperación.",
      },
      {
        question: "¿Qué comprobar tras elegir un cartucho?",
        answer:
          "Confirme recuperación, precisión, efecto matriz y blancos en las etapas planificadas de acondicionamiento, carga, lavado y elución antes del uso rutinario.",
      },
      {
        question: "¿Cómo comparar la masa del lecho?",
        answer:
          "Compare masa de sorbente y formato con la carga esperada, el volumen de carga, la concentración del analito y la carga de matriz. Confirme capacidad y manejo para el número de parte exacto.",
      },
    ],
  },
  "diol-columns": {
    name: "Columnas HPLC diol",
    eyebrow: "Selección de fase polar neutra",
    heading: "Columnas HPLC diol para separaciones en fase normal y normal acuosa",
    summary:
      "Revise los factores de selección de las fases diol (diol vecinal), incluidos nivel de adsorción, rango de disolventes y equilibrado, antes de comparar un número de parte.",
    overview:
      "Una fase diol lleva grupos diol vecinales sobre un soporte injertado, lo que la convierte en una fase estacionaria neutra y débilmente polar: no tiene función cargada ni de intercambio iónico y adsorbe menos que la sílice desnuda o una fase amino. Esa combinación es útil cuando un método en fase normal necesita retener menos compuestos muy polares, o cuando los analitos son sensibles a superficies más adsorbentes. Las columnas diol también se usan en fase normal acuosa y condiciones tipo HILIC, donde una pequeña fracción de agua en una fase móvil con alto contenido orgánico impulsa la retención. Al ser neutra, la retención depende de enlaces de hidrógeno y polaridad más que de carga, pero el rango de pH del soporte sigue limitando la fase móvil. Actualmente no hay registros activos en esta subfamilia.",
    selectionPoints: [
      "Confirme si el método necesita una fase polar neutra en lugar de sílice o amino, porque las tres difieren en adsorción y en respuesta al agua.",
      "Compare poro, partícula y dimensiones registrados con los analitos y el límite de presión antes de una transferencia.",
      "Compruebe pH y rango de disolventes documentados para el número de parte; una fase neutra elimina efectos de carga pero no los límites del soporte.",
      "Trate el contenido de agua de una fase móvil con alto contenido orgánico como variable controlada, porque impulsa la retención igual que en otras fases polares.",
    ],
    selectionFramework: [
      {
        heading: "1. Decida si una fase polar neutra es la herramienta adecuada",
        body: "Indique los analitos, su polaridad y su carácter ácido-base, y decida si la separación necesita adsorción, partición o mecanismo mixto. Una fase diol es candidata cuando sílice o amino adsorben demasiado o introducen interacciones de carga que el método no desea.",
      },
      {
        heading: "2. Fije el sistema de disolventes y el agua",
        body: "Elija el disolvente base, el modificador de polaridad y la fracción de agua, y defina el volumen de equilibrado. Las fases diol equilibran más rápido que la sílice desnuda en muchos métodos de fase normal, pero la retención sigue dependiendo del agua que toma la superficie.",
      },
      {
        heading: "3. Compare atributos del soporte y geometría",
        body: "Poro, partícula, cobertura de injerto y endcapping moldean retención, eficacia y carga, mientras que diámetro interno y longitud fijan sensibilidad y tiempo. Compare los atributos en conjunto con el método de referencia y los límites del instrumento.",
      },
      {
        heading: "4. Confirme límites e idoneidad del método",
        body: "Antes del uso rutinario, revise pH, temperatura, presión y rango de disolventes documentados para el número de parte y evalúe retención, forma de pico e idoneidad en las condiciones previstas. Coincidir en la clase de fase no prueba equivalencia entre productos.",
      },
    ],
    relatedLinks: [
      { href: "/categories/silica-columns", label: "Comparar sílice desnuda para fase normal", description: "Revise la opción de adsorción más fuerte cuando el diol no retiene lo suficiente." },
      { href: "/categories/amino-columns", label: "Comparar una fase amino", description: "Considere aminopropilo cuando se requiera intercambio aniónico débil o retención de carbohidratos." },
      { href: "/categories/hilic-hplc-columns", label: "Comparar fases HILIC", description: "Revise opciones HILIC injertadas para analitos polares en fases con alto contenido orgánico." },
      { href: "/categories/hplc-columns", label: "Ver el catálogo actual de columnas HPLC", description: "Compare los registros realmente listados antes de especificar un número de parte diol." },
    ],
    faq: [
      {
        question: "¿Qué es una fase HPLC diol?",
        answer:
          "Una fase injertada con grupos diol vecinales. Es neutra y débilmente polar y se usa en separaciones de fase normal y normal acuosa.",
      },
      {
        question: "¿Por qué elegir diol en lugar de sílice?",
        answer:
          "Adsorbe menos que la sílice desnuda y no lleva carga, lo que puede convenir a analitos polares retenidos en exceso o degradados en superficies más adsorbentes. La elección debe verificarse con el método real.",
      },
      {
        question: "¿Se usan columnas diol en modo HILIC?",
        answer:
          "Pueden usarse con una fase móvil de alto contenido orgánico y una pequeña fracción de agua. Confirme el modo previsto y el rango de disolventes documentado antes de transferir un método.",
      },
    ],
  },
  "c30-columns": {
    name: "Columnas HPLC C30",
    eyebrow: "Selección de fase alquílica de cadena larga",
    heading: "Columnas HPLC C30 para compuestos muy hidrófobos y separación de isómeros",
    summary:
      "Revise los factores de selección de las fases C30 (triacontilo), incluidos consumo de disolvente orgánico, selectividad de forma, control de temperatura y tiempo de análisis.",
    overview:
      "Una fase C30 lleva una cadena alquílica de treinta carbonos, la más larga de las químicas habituales en reversa y, por tanto, la más hidrófoba. La retención es tan fuerte que los métodos suelen operar con alto contenido orgánico, a veces con 100 % de metanol, acetonitrilo o acetona, y los tiempos son mayores que en C18. La cadena larga aporta además selectividad de forma: se usa para isómeros de carotenoides, vitaminas A, D y E, tocoferoles y tocotrienoles, y lípidos o terpenoides donde importa el orden cis/trans y posicional. Como la retención es muy hidrófoba, la temperatura de columna es una variable real y el disolvente orgánico cambia la selectividad tanto como la fuerza de elución. Actualmente no hay registros activos en esta subfamilia.",
    selectionPoints: [
      "Confirme que la separación necesita realmente C30; si una C18 ya resuelve la mezcla, la cadena larga sobre todo añade tiempo y consumo.",
      "Prevea alto contenido orgánico y trate la elección de disolvente como variable de selectividad, no solo de fuerza de elución.",
      "Controle explícitamente la temperatura de columna, porque retención y selectividad de isómeros responden a ella en fases de cadena larga.",
      "Compruebe disolventes, temperatura y pH documentados para el número de parte antes de una transferencia.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina el problema de hidrofobicidad e isómeros",
        body: "Registre la clase de analito, el rango de logP y los isómeros concretos que deben resolverse. Una evaluación C30 se justifica cuando se necesitan a la vez retención hidrófoba y selectividad de forma, no solo porque los analitos sean hidrófobos.",
      },
      {
        heading: "2. Elija el disolvente orgánico por selectividad",
        body: "Metanol, acetonitrilo y acetona dan selectividad distinta en una fase de cadena larga. Compare disolventes candidatos con el orden de isómeros requerido y el modo de detección, y confirme que el disolvente elegido está dentro del rango documentado.",
      },
      {
        heading: "3. Fije temperatura y gradiente antes de comparar",
        body: "Ajuste primero la temperatura de columna y el programa de gradiente, para que las diferencias entre productos C30 se atribuyan a la fase y no al método. Las fases de cadena larga pueden mostrar dependencia de temperatura apreciable.",
      },
      {
        heading: "4. Ajuste geometría y partícula al sistema",
        body: "Las fases móviles con alto contenido orgánico son viscosas y generan más contrapresión, así que compare partícula, diámetro interno y longitud con la bomba y los límites de presión antes de acortar o alargar el método.",
      },
      {
        heading: "5. Verifique resolución e idoneidad con el método",
        body: "Antes del uso rutinario, evalúe retención, resolución de isómeros, forma de pico y criterios de idoneidad con la muestra real. Confirme los límites documentados del número de parte en lugar de inferirlos de otro producto C30.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Comparar el método de referencia C18", description: "Revise primero C18 cuando la separación de isómeros ya pueda lograrse en una fase alquílica estándar." },
      { href: "/categories/phenyl-hplc-columns", label: "Comparar fases fenilo", description: "Considere selectividad aromática cuando el problema sea de forma o de interacción pi." },
      { href: "/categories/hplc-columns", label: "Ver el catálogo actual de columnas HPLC", description: "Compare los registros realmente listados antes de especificar un número de parte C30." },
    ],
    faq: [
      {
        question: "¿Para qué se usa una columna HPLC C30?",
        answer:
          "Para compuestos muy hidrófobos y para separaciones de isómeros donde la cadena larga aporta selectividad de forma, como carotenoides, vitaminas liposolubles y lípidos relacionados.",
      },
      {
        question: "¿Por qué un método C30 necesita tanto disolvente orgánico?",
        answer:
          "Es la química alquílica más hidrófoba, así que los analitos se retienen fuertemente y eluyen con una fracción orgánica alta. El disolvente también cambia la selectividad en esta fase.",
      },
      {
        question: "¿Es intercambiable una columna C30 con una C18?",
        answer:
          "No. Retención, selectividad y tiempo de análisis difieren de forma sustancial. Cualquier sustitución debe evaluarse con los analitos reales, la temperatura, el sistema de disolventes y los criterios de idoneidad.",
      },
    ],
  },
  "other-columns": {
    name: "Otras columnas HPLC",
    eyebrow: "Registros fuera de las familias con nombre",
    heading: "Otras columnas HPLC: localizar registros fuera de las familias de fase con nombre",
    summary:
      "Entienda qué contiene el grupo restante de columnas HPLC, cómo identificar una fase no archivada en una familia con nombre y qué atributos confirmar antes de pedir.",
    overview:
      "Este grupo reúne registros de columnas HPLC que el catálogo no ha archivado en una familia de fase estacionaria con nombre. Suele contener fases de modo mixto y especiales, columnas descritas solo por una serie o aplicación y registros cuya química aún no se ha clasificado. Por eso es una ayuda de búsqueda y no una química: dos registros aquí pueden no compartir nada salvo que a ninguno se le asignó familia. El enfoque práctico es identificar el número de parte exacto, leer la documentación del fabricante para fase declarada, clasificación USP y límites, y solo entonces compararlo con una página de familia. Cuando un registro puede atribuirse a C18, C8, fenilo, HILIC, sílice o ciano, esa página es el mejor punto de comparación. Actualmente no hay registros activos en este grupo.",
    selectionPoints: [
      "Identifique el número de parte exacto y la fase declarada por el fabricante antes de concluir algo por el grupo en que está.",
      "Compruebe la letra de clasificación USP si está documentada y use la página de familia correspondiente.",
      "Confirme dimensiones, partícula, poro y los límites documentados de pH, disolventes y presión para ese número de parte.",
      "Trate un registro del grupo como no clasificado hasta confirmar la fase; no deduzca la química de la etiqueta de categoría.",
    ],
    selectionFramework: [
      {
        heading: "1. Empiece por el número de parte, no por la categoría",
        body: "Busque en el catálogo por número de parte o marca y lea la descripción de fase registrada. Un registro de este grupo no lleva guía de selección de familia, así que el número de parte es el único ancla fiable.",
      },
      {
        heading: "2. Atribuya la fase antes de comparar",
        body: "Ajuste la fase documentada a una familia con nombre —C18, C8, fenilo, PFP, HILIC, sílice, ciano, amino, diol o C30— y use esa página. Si la fase es realmente de modo mixto o especial, la documentación del fabricante es la única base de los límites.",
      },
      {
        heading: "3. Confirme los atributos que permiten transferir un método",
        body: "Reúna dimensiones, partícula, poro, formato de hardware y límites documentados, y compárelos con el método y el instrumento. Un atributo que falta es motivo para preguntar antes de pedir, no un detalle que suponer.",
      },
      {
        heading: "4. Evalúe el registro con el método previsto",
        body: "Como estos registros no tienen referencia de familia, trate cualquier uso como evaluación propia: compruebe retención, selectividad, forma de pico e idoneidad con los analitos y condiciones reales.",
      },
    ],
    relatedLinks: [
      { href: "/categories/hplc-columns", label: "Empezar por la visión general de HPLC", description: "Use la página principal para ver qué familias clasifica el catálogo y comparar primero dentro de ellas." },
      { href: "/products", label: "Buscar en el catálogo por número de parte", description: "Consulte un registro concreto y confirme su fase antes de compararlo con una página de familia." },
      { href: "/contact", label: "Solicitar confirmación de fase", description: "Indique el número de parte y el método previsto para contrastar fase y límites con la documentación." },
    ],
    faq: [
      {
        question: "¿Qué pertenece al grupo de otras columnas HPLC?",
        answer:
          "Registros no atribuidos a una familia con nombre: fases de modo mixto y especiales, descripciones solo de serie y fases aún sin clasificar en el catálogo.",
      },
      {
        question: "¿Puedo comparar directamente dos productos de este grupo?",
        answer:
          "Solo tras confirmar qué es cada fase. El grupo no aporta orientación química, así que el número de parte y su documentación son la base de cualquier comparación.",
      },
      {
        question: "¿Dónde busco primero una guía de selección?",
        answer:
          "Ajuste la fase documentada a una página de familia con nombre. Si es realmente de modo mixto o especial, trabaje con la documentación del fabricante y confirme los límites de ese número de parte.",
      },
    ],
  },
  "filters": {
    name: "Filtros de jeringa y filtros de membrana",
    eyebrow: "Selección de filtración de muestra",
    heading: "Filtros de jeringa y de membrana para la preparación de muestras cromatográficas",
    summary:
      "Compare los filtros de jeringa registrados por material de membrana, tamaño de poro, diámetro, formato de carcasa y esterilidad, y confirme el número de parte frente a la muestra y la fase móvil.",
    overview:
      "La filtración es la última etapa antes de la inyección en la mayoría de flujos de cromatografía líquida y protege a la columna, el frit y el instrumento de partículas que de otro modo entrarían en el camino de flujo. La selección la impulsan tres propiedades que interactúan: el material de membrana determina la compatibilidad química y cuánto analito se adsorbe, el tamaño de poro determina qué partículas se retienen y cuánta contrapresión añade el filtro, y el diámetro determina el volumen retenido y la muestra que se puede procesar. Los listados de esta familia son filtros de jeringa en membranas y diámetros habituales, así que compare membrana, poro y formato registrados en lugar de suponer que filtros del mismo diámetro son equivalentes.",
    selectionPoints: [
      "Ajuste el material de membrana al disolvente de la muestra y a los analitos: la compatibilidad química no garantiza que un analito muy diluido no se adsorba.",
      "Elija el poro según la carga de partículas y la columna: 0,45 µm es el punto de partida convencional en HPLC y 0,22 µm se usa cuando hay que excluir partículas submicrónicas.",
      "Compare el diámetro y el volumen retenido con la muestra disponible, porque un filtro grande puede retener una fracción significativa de una muestra pequeña.",
      "Confirme el formato de carcasa y la conexión: luer-slip y luer-lock sirven para jeringas y presiones distintas, y los formatos estériles y no estériles responden a flujos diferentes.",
      "Compruebe la documentación del número de parte, incluida la presión máxima de operación y cualquier dato de adsorción de proteínas o extractables.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina qué debe eliminar la filtración",
        body: "Registre la matriz, la carga de partículas esperada y el tamaño de partícula que toleran la columna y el instrumento. Una etapa de filtración se especifica por lo que debe retener, así que la membrana y el poro se derivan de la muestra y no de una costumbre.",
      },
      {
        heading: "2. Ajuste la membrana al disolvente y al analito",
        body: "Las muestras acuosas, ácidas, básicas y puramente orgánicas imponen exigencias distintas, y algunas membranas adsorben ciertos analitos con fuerza. Compare la compatibilidad documentada del producto exacto con el disolvente de la muestra y revise la recuperación cuando las concentraciones sean bajas.",
      },
      {
        heading: "3. Fije el poro frente al límite de partículas",
        body: "Un poro menor retiene más partículas pero añade contrapresión y puede colmatarse antes. Compare el poro registrado con el límite que documentan el método o el instrumento y confirme que el filtro deja pasar el volumen necesario.",
      },
      {
        heading: "4. Dimensione el filtro para el volumen de muestra",
        body: "El diámetro y el volumen retenido determinan cuánta muestra se pierde y cuánto volumen puede procesarse. Los flujos de pequeño volumen se benefician de un diámetro menor, mientras que volúmenes grandes y muestras con partículas necesitan un formato que no se bloquee antes de pasar.",
      },
      {
        heading: "5. Confirme manejo y documentación antes del uso rutinario",
        body: "Revise la conexión de la carcasa, la designación de esterilidad, la presión máxima y el formato de envase, y después confirme recuperación y blancos con muestras representativas. La filtración forma parte del método, así que un cambio de membrana o poro debe evaluarse.",
      },
    ],
    relatedLinks: [
      { href: "/resources/syringe-filter-membrane-selection-hplc-ptfe-nylon-rc", label: "Revisar la guía de preparación y filtración", description: "Sitúe la elección de filtro dentro del flujo completo de preparación de muestra." },
      { href: "/categories/spe-cartridges", label: "Comparar opciones de limpieza por SPE", description: "Revise la extracción en fase sólida cuando la filtración sola no elimina la interferencia." },
      { href: "/categories/vials", label: "Revisar viales y manejo de muestra", description: "Compare el recipiente del filtrado y los consumibles con el formato de filtración en uso." },
      { href: "/categories/chromatography-syringes", label: "Comparar jeringas para cargar el filtro", description: "Confirme que el volumen y la conexión de la jeringa coinciden con la carcasa del filtro." },
    ],
    faq: [
      {
        question: "¿Debo usar un filtro de jeringa de 0,22 o de 0,45 µm?",
        answer:
          "0,45 µm es el punto de partida convencional en preparación de muestras HPLC, mientras que 0,22 µm se elige cuando hay que excluir partículas submicrónicas o aplicar un límite más estricto. Confirme el requisito con la documentación de columna e instrumento y compruebe que el poro menor pasa el volumen necesario.",
      },
      {
        question: "¿Qué membrana usar para muestras acuosas y orgánicas?",
        answer:
          "La elección depende de la compatibilidad con el disolvente y de la adsorción de analitos, además del tipo de muestra. Compare la compatibilidad documentada del producto exacto y evalúe la recuperación en lugar de aplicar una regla general.",
      },
      {
        question: "¿Puede la filtración eliminar analito de la muestra?",
        answer:
          "La adsorción en membrana o carcasa puede reducir la concentración, y el efecto es más visible a baja concentración o con compuestos muy adsorbentes. Compruebe la recuperación con muestras representativas antes de adoptar un filtro para un método cuantitativo.",
      },
      {
        question: "¿Pueden los filtros de jeringa filtrar fases móviles?",
        answer:
          "Algunos formatos se usan para filtrar disolventes, pero la membrana debe ser compatible y el filtro debe estar especificado para el volumen y la presión implicados. Confirme el uso previsto y los límites del número de parte.",
      },
    ],
  },
  "vials": {
    name: "Viales de cromatografía",
    eyebrow: "Selección de viales para cromatografía",
    heading: "Viales de cromatografía para el manejo de muestras en HPLC, UHPLC y GC",
    summary:
      "Consulte viales de cromatografía para flujos de HPLC, UHPLC y GC y compare capacidad, tipo de vidrio, acabado de cuello, dimensiones, formato de cierre y cantidad por envase.",
    overview:
      "Un vial de cromatografía se elige en torno al volumen de muestra, el formato del automuestreador, el sistema de cierre y la compatibilidad química que exige el método. Compare la capacidad, el tipo de vidrio, el acabado de cuello y las dimensiones registradas con la documentación del automuestreador y el flujo previsto. Cuando vial, tapa y septo se ofrecen por separado, confirme dimensiones y formatos de cierre compatibles.",
    selectionPoints: [
      "Ajuste capacidad y formato de recuperación al volumen de inyección previsto, al volumen restante y al flujo del método.",
      "Compare acabado de cuello, dimensiones del vial y estilo de cierre con el automuestreador previsto y la tapa o septo elegidos.",
      "Revise el formato de vidrio transparente o ámbar, la cantidad por envase y el número de parte exacto antes de solicitar apoyo de compra.",
    ],
    relatedLinks: [
      { href: "/categories/caps-septa", label: "Comparar tapas y septos compatibles", description: "Revise los formatos de cierre junto con el acabado de cuello y el flujo del automuestreador." },
      { href: "/resources/hplc-autosampler-vial-inserts-septa-selection-guide", label: "Leer la guía de selección de viales", description: "Use el recurso técnico existente para comparar factores de manejo antes de elegir un número de parte." },
    ],
    faq: [
      {
        question: "¿Cómo elijo la capacidad de un vial de cromatografía?",
        answer:
          "Empiece por el volumen de muestra, el volumen de inyección requerido y el formato del automuestreador. Compare la capacidad y las dimensiones registradas con el flujo real y la documentación del instrumento.",
      },
      {
        question: "¿Son intercambiables los viales de rosca y de presión?",
        answer:
          "No. El acabado de cuello y el formato de cierre deben ser compatibles. Confirme las especificaciones exactas de vial, tapa y septo antes de montar un recipiente.",
      },
      {
        question: "¿Cuándo considerar vidrio ámbar?",
        answer:
          "Cuando el método o el procedimiento de manejo exijan reducir la exposición a la luz. Confirme la idoneidad del material con los requisitos de muestra y método.",
      },
    ],
  },
  "caps-septa": {
    name: "Tapas y septos para viales",
    eyebrow: "Selección de cierre y septo",
    heading: "Tapas y septos para el manejo de muestras cromatográficas",
    summary:
      "Compare tapas y septos de viales de cromatografía por formato de cierre, dimensiones, material del septo, diseño de ranura, color y cantidad por envase.",
    overview:
      "Tapas y septos completan el sistema de cierre del vial y deben elegirse con el acabado de cuello exacto, la configuración de aguja del automuestreador y los requisitos de manejo de muestra en mente. Use el número de parte exacto para confirmar que la tapa y el septo son compatibles con el vial y las condiciones previstas del método.",
    selectionPoints: [
      "Ajuste el diámetro de tapa y el formato de cierre al vial de rosca, presión o engaste elegido.",
      "Compare el material del septo y el diseño de ranura registrados con la muestra, el tipo de aguja y el flujo de inyección.",
      "Verifique la cantidad por envase y si el listado contiene tapa, septo o un conjunto montado.",
    ],
    relatedLinks: [
      { href: "/categories/vials", label: "Revisar viales compatibles", description: "Ajuste tapas y septos al acabado de cuello y formato de cierre registrados." },
      { href: "/resources/hplc-autosampler-vial-inserts-septa-selection-guide", label: "Leer la guía de viales y cierres", description: "Revise la compatibilidad del recipiente antes de solicitar un número de parte." },
    ],
    faq: [
      {
        question: "¿Cómo ajusto una tapa y un septo a un vial?",
        answer:
          "Primero ajuste el acabado de cuello, el estilo de cierre y las dimensiones registradas. Después confirme la configuración de tapa y septo con el automuestreador y los requisitos de manejo.",
      },
      {
        question: "¿Qué significa un septo pre-ranurado?",
        answer:
          "Es un septo con una abertura hecha por el fabricante. Su idoneidad depende de la aguja, la volatilidad de la muestra y el flujo del método, así que revise las especificaciones exactas.",
      },
      {
        question: "¿Sirve el color de la tapa como único criterio?",
        answer:
          "No. El color identifica una configuración, pero el formato de cierre, las dimensiones, el material del septo y el número de parte exacto son las comprobaciones clave.",
      },
    ],
  },
  "chromatography-syringes": {
    name: "Jeringas de cromatografía",
    eyebrow: "Selección de jeringas para GC y cromatografía",
    heading: "Jeringas de cromatografía para GC e introducción de muestra en laboratorio",
    summary:
      "Consulte jeringas de cromatografía y compare volumen, calibre y longitud de aguja, configuración de aguja, uso previsto y formato de envase antes de elegir un número de parte.",
    overview:
      "La selección de una jeringa de cromatografía depende de la técnica de inyección, el volumen requerido, la configuración de aguja y el flujo manual o del instrumento. Compare la capacidad, el calibre, la longitud y el formato de aguja fija o desmontable registrados por el fabricante con la documentación real del método y del instrumento.",
    selectionPoints: [
      "Ajuste el volumen registrado al volumen de inyección y a los requisitos de precisión del flujo previsto.",
      "Compare calibre, longitud y configuración fija o desmontable con el inyector, la entrada o el procedimiento manual.",
      "Revise si el fabricante indica uso reutilizable o de un solo uso y confirme el formato de envase.",
    ],
    relatedLinks: [
      { href: "/resources/hplc-carryover-troubleshooting-needle-wash-vials-column-memory", label: "Leer la guía de jeringas", description: "Compare volumen, configuración de aguja y flujo previsto." },
      { href: "/categories/vials", label: "Revisar consumibles de manejo de muestra", description: "Compare las jeringas con los requisitos registrados de vial y preparación." },
    ],
    faq: [
      {
        question: "¿Qué volumen de jeringa elegir para un método cromatográfico?",
        answer:
          "Use el requisito de inyección del método como punto de partida y compare la capacidad y configuración registradas con el inyector o el procedimiento manual.",
      },
      {
        question: "¿Por qué importa la configuración de la aguja?",
        answer:
          "El calibre, la longitud y la construcción fija o desmontable afectan la compatibilidad física con el flujo de inyección previsto. Verifique los requisitos exactos del producto antes de usar.",
      },
      {
        question: "¿Puede elegirse una jeringa solo por volumen?",
        answer:
          "No. El volumen es un solo parámetro. Revise también los detalles de aguja registrados, el uso previsto, el formato del producto y la documentación del método o instrumento.",
      },
    ],
  },
  "hplc-fittings-tubing": {
    name: "Conexiones y tubos para HPLC",
    eyebrow: "Selección de conexiones fluídicas HPLC",
    heading: "Conexiones y tubos HPLC para el camino fluídico del cromatógrafo",
    summary:
      "Explore conexiones y tubos HPLC, incluidos componentes de PEEK y acero inoxidable, y compare formato de conexión, dimensiones del tubo, material, presión nominal y cantidad por envase.",
    overview:
      "Las conexiones y los tubos HPLC unen los componentes del camino fluídico cromatográfico. La selección debe partir del formato de puerto y rosca existente, del diámetro exterior e interior del tubo, de la compatibilidad de materiales y de los requisitos de presión documentados. Revise el número de parte exacto y la documentación del sistema antes de cambiar una conexión.",
    selectionPoints: [
      "Confirme el formato de puerto o rosca y ajústelo a los requisitos de diámetro exterior registrados para conexiones y tubos.",
      "Compare diámetro interior, material, longitud y presión nominal del tubo con el camino de flujo y las condiciones del sistema.",
      "Use el número de parte exacto para revisar la cantidad por envase y no suponer que incluye conexiones, férulas o tubo si no se indica.",
    ],
    relatedLinks: [
      { href: "/resources/hplc-column-length-inner-diameter-selection-guide", label: "Leer la guía de tubos y conexiones PEEK", description: "Compare materiales, dimensiones y requisitos de conexión." },
      { href: "/resources/hplc-carryover-troubleshooting-needle-wash-vials-column-memory", label: "Revisar el mantenimiento del sistema HPLC", description: "Úsela al evaluar un cambio de conexión dentro del mantenimiento del instrumento." },
    ],
    faq: [
      {
        question: "¿Qué comprobar antes de elegir un tubo HPLC?",
        answer:
          "Compruebe los diámetros exterior e interior registrados, el material, la longitud, la presión nominal y los requisitos de conexión del sistema existente.",
      },
      {
        question: "¿Son intercambiables las conexiones de PEEK y acero inoxidable?",
        answer:
          "La idoneidad depende del método, la exposición a disolventes, el requisito de presión y la configuración del hardware. Compare el componente exacto con la documentación del sistema antes de instalar.",
      },
      {
        question: "¿Por qué importa el diámetro interior del tubo?",
        answer:
          "El diámetro interior influye en el camino de flujo y el volumen muerto. Use el método y la configuración del sistema para determinar las dimensiones registradas adecuadas.",
      },
    ],
  },
};
