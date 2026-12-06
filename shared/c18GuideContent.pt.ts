import type { C18GuideCopy } from "./c18GuideContent";

export const C18_GUIDE_PT: C18GuideCopy = {
  title: "Seleção de cartuchos C18 SPE: massa de leito e volume | ROWELL",
  description:
    "Guia prático de desenvolvimento de métodos C18 SPE que abrange massa de leito, volume do reservatório, carregamento, lavagem, eluição e limites de verificação.",
  h1: "Seleção de cartuchos C18 SPE: massa de leito e volume do reservatório",
  eyebrow: "Guia técnico",
  lede:
    "Um quadro prático de desenvolvimento de métodos para comparar massa de leito, volume do reservatório, carregamento, lavagem, eluição e limites de verificação.",
  byline:
    "Preparado pela redação técnica da ROWELL. Este guia é informação geral de seleção e não substitui a documentação do fabricante nem a validação em laboratório.",
  breadcrumb: {
    home: "Início",
    resources: "Recursos técnicos",
    current: "Seleção de cartuchos C18 SPE",
  },
  sections: [
    {
      heading: "Comece pela pergunta do método",
      paragraphs: [
        "Antes de escolher a configuração do cartucho, defina o grupo de analitos, a matriz da amostra, o objetivo de carregamento e o requisito de limpeza. Uma dimensão de catálogo é um ponto de partida para o desenvolvimento do método, não a prova de um resultado garantido.",
      ],
    },
    {
      heading: "Massa de leito e volume do reservatório",
      paragraphs: [
        "A massa de leito é uma das variáveis a avaliar quando o método pode estar limitado pela capacidade do sorvente ou pelo carregamento da matriz. O volume do reservatório afeta o manuseamento e o fluxo de carregamento. A relação entre as dimensões e o desempenho do método tem de ser confirmada com o produto selecionado, amostras representativas e o sistema de solventes previsto.",
        "Um formato maior não é automaticamente um formato melhor. Pode alterar o consumo de solvente, o trabalho de evaporação, o manuseamento da amostra e a forma prática como o laboratório controla o carregamento e a eluição. Registe estes compromissos durante o rastreio em vez de deduzir o desempenho apenas a partir do tamanho.",
      ],
    },
    {
      heading: "Referências de séries registadas",
      paragraphs: [
        "As páginas ROWELL Matrix seguintes resumem as variantes registadas no catálogo. Verifique o número de peça exato e a documentação do fabricante antes de usar qualquer registo num método.",
      ],
      links: [
        { href: "/products/matrix/hypersep-c18", label: "Matriz registada HyperSep C18" },
        { href: "/products/matrix/bond-elut-c18", label: "Matriz registada Bond Elut C18" },
        { href: "/products/matrix/bakerbond-c18", label: "Matriz registada BAKERBOND C18" },
      ],
    },
    {
      heading: "Lista de verificação prática",
      steps: [
        "Confirme o número de peça exato, as dimensões registadas, a descrição do sorvente e as instruções do fabricante.",
        "Defina as etapas de condicionamento, carregamento, lavagem e eluição antes de comparar configurações.",
        "Verifique brancos e sinais de fundo com os mesmos materiais e o mesmo percurso de manuseamento do método previsto.",
        "Avalie quebra, recuperação, repetibilidade e efeitos de matriz com amostras representativas.",
        "Documente a configuração selecionada e as evidências que sustentam a escolha final do método.",
      ],
    },
    {
      heading: "Consulta técnica",
      paragraphs: [
        "Para uma consulta técnica de produto, indique o número de peça exato, a matriz da amostra, o grupo de analitos e o fluxo de trabalho previsto, para que o registo do catálogo possa ser verificado com exatidão.",
      ],
      cta: { href: "/contact", label: "Contactar a ROWELL" },
    },
  ],
};
