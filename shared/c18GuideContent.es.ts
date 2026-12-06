import type { C18GuideCopy } from "./c18GuideContent";

export const C18_GUIDE_ES: C18GuideCopy = {
  title: "Selección de cartuchos C18 SPE: masa de lecho y volumen | ROWELL",
  description:
    "Guía práctica de desarrollo de métodos C18 SPE que abarca masa de lecho, volumen de reservorio, carga, lavado, elución y límites de verificación.",
  h1: "Selección de cartuchos C18 SPE: masa de lecho y volumen de reservorio",
  eyebrow: "Guía técnica",
  lede:
    "Un marco práctico de desarrollo de métodos para comparar masa de lecho, volumen de reservorio, carga, lavado, elución y límites de verificación.",
  byline:
    "Preparado por la redacción técnica de ROWELL. Esta guía es información general de selección y no sustituye la documentación del fabricante ni la validación en laboratorio.",
  breadcrumb: {
    home: "Inicio",
    resources: "Recursos técnicos",
    current: "Selección de cartuchos C18 SPE",
  },
  sections: [
    {
      heading: "Empiece por la pregunta del método",
      paragraphs: [
        "Antes de elegir la configuración del cartucho, defina el grupo de analitos, la matriz de la muestra, el objetivo de carga y el requisito de limpieza. Una dimensión de catálogo es un punto de partida para el desarrollo del método, no la prueba de un resultado garantizado.",
      ],
    },
    {
      heading: "Masa de lecho y volumen de reservorio",
      paragraphs: [
        "La masa de lecho es una de las variables que conviene evaluar cuando el método puede estar limitado por la capacidad del sorbente o por la carga de matriz. El volumen de reservorio afecta el manejo y el flujo de trabajo de carga. La relación entre las dimensiones y el rendimiento del método debe comprobarse con el producto seleccionado, muestras representativas y el sistema de disolventes previsto.",
        "Un formato mayor no es automáticamente un formato mejor. Puede cambiar el consumo de disolvente, la carga de evaporación, el manejo de la muestra y la forma práctica en que el laboratorio controla la carga y la elución. Registre estos compromisos durante el cribado en lugar de deducir el rendimiento solo a partir del tamaño.",
      ],
    },
    {
      heading: "Referencias de series registradas",
      paragraphs: [
        "Las siguientes páginas de ROWELL Matrix resumen las variantes registradas en el catálogo. Revise el número de pieza exacto y la documentación del fabricante antes de usar cualquier registro en un método.",
      ],
      links: [
        { href: "/products/matrix/hypersep-c18", label: "Matriz registrada HyperSep C18" },
        { href: "/products/matrix/bond-elut-c18", label: "Matriz registrada Bond Elut C18" },
        { href: "/products/matrix/bakerbond-c18", label: "Matriz registrada BAKERBOND C18" },
      ],
    },
    {
      heading: "Lista de verificación práctica",
      steps: [
        "Confirme el número de pieza exacto, las dimensiones registradas, la descripción del sorbente y las instrucciones del fabricante.",
        "Defina los pasos de acondicionamiento, carga, lavado y elución antes de comparar configuraciones.",
        "Compruebe los blancos y las señales de fondo con los mismos materiales y la misma ruta de manejo que el método previsto.",
        "Evalúe la ruptura, la recuperación, la repetibilidad y los efectos de matriz con muestras representativas.",
        "Documente la configuración seleccionada y la evidencia que respalda la elección final del método.",
      ],
    },
    {
      heading: "Consulta técnica",
      paragraphs: [
        "Para una consulta técnica de producto, indique el número de pieza exacto, la matriz de la muestra, el grupo de analitos y el flujo de trabajo previsto, de modo que el registro del catálogo pueda revisarse con exactitud.",
      ],
      cta: { href: "/contact", label: "Contactar con ROWELL" },
    },
  ],
};
