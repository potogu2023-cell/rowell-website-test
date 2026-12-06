import type { USPLandingCopy } from "./uspLandingContent";

const METHOD_NOTICE =
  "O código L identifica uma classificação de fase estacionária. Ele não constitui aprovação, certificação ou adequação automática como substituição em um método específico. Antes do uso, confirme o método completo, o número de referência exato, as dimensões, os limites de operação e os requisitos de adequabilidade do sistema.";

export const USP_PROFILES_PT: Record<string, USPLandingCopy> = {
  l1: {
    name: "Octadecilsilano (C18)",
    heading: "Classificação de colunas USP L1 C18: referência para avaliar métodos",
    summary:
      "Consulte os produtos ativos do catálogo registrados com a classificação de fase estacionária USP L1 (octadecilsilano, C18) e compare as especificações exatas antes de avaliar o método.",
    overview:
      "L1 é usado para a classificação de fase estacionária octadecilsilano (C18). Ele ajuda a iniciar a busca no catálogo ao revisar métodos de fase reversa, mas a classificação isolada não determina equivalência cromatográfica. Compare o número de referência exato, as dimensões, o tamanho de partícula, o tamanho de poro, o hardware e os limites de operação informados pelo fabricante com o método completo.",
    selectionPoints: [
      "Use a classificação L1 como ponto de partida para a busca no catálogo e depois compare a fase estacionária específica e a documentação do produto.",
      "Alinhe diâmetro interno, comprimento da coluna, tamanho de partícula e tamanho de poro com o método existente e os limites do instrumento.",
      "Verifique o tipo de produto ativo e o número de referência exato: os resultados do catálogo podem incluir colunas analíticas, pré-colunas ou produtos de preparo de amostra.",
    ],
    faq: [
      {
        question: "O que o USP L1 descreve?",
        answer:
          "L1 é a classificação de fase estacionária USP usada para octadecilsilano (C18). É uma informação de apoio à seleção, não uma aprovação do produto nem uma conclusão sobre transferência de método.",
      },
      {
        question: "Qualquer produto L1 pode substituir uma coluna C18 em um método validado?",
        answer: METHOD_NOTICE,
      },
      {
        question: "Quais dados devem ser verificados após localizar um produto L1?",
        answer:
          "Verifique o número de referência exato, a descrição da fase estacionária, as dimensões, o tamanho de partícula, o tamanho de poro, o formato de hardware, os limites de operação e os critérios de adequabilidade do próprio método.",
      },
    ],
  },
  l7: {
    name: "Octilsilano (C8)",
    heading: "Classificação de colunas USP L7 C8: referência para avaliar métodos",
    summary:
      "Consulte os produtos ativos do catálogo registrados com a classificação de fase estacionária USP L7 (octilsilano, C8) e compare as especificações exatas para a revisão do método.",
    overview:
      "L7 é usado para a classificação de fase estacionária octilsilano (C8). Ele oferece um filtro de catálogo preciso para laboratórios que avaliam uma fase C8, mas a seleção final continua sendo uma decisão no nível do método. Confirme a química e as condições de operação informadas pelo fabricante em vez de supor que todos os produtos C8 se comportam da mesma forma.",
    selectionPoints: [
      "Compare a química C8 documentada com o objetivo analítico e as condições do método existente.",
      "Revise dimensões, tamanho de partícula, tamanho de poro, limites de pressão e hardware compatível para a referência selecionada.",
      "Confirme o desempenho do método nas condições pretendidas antes de alterar um fluxo de trabalho validado.",
    ],
    faq: [
      {
        question: "O que o USP L7 descreve?",
        answer:
          "L7 é a classificação de fase estacionária USP usada para octilsilano (C8). Ajuda a restringir a busca no catálogo, mas não certifica um produto específico para um método.",
      },
      {
        question: "Todos os produtos C8 são intercambiáveis?",
        answer:
          "Não. A química de ligação, o hardware, as dimensões, o tamanho de partícula e os limites de operação documentados podem diferir. Use a documentação do produto exato e os critérios de adequabilidade do método.",
      },
      {
        question: "Um produto L7 pode ser escolhido apenas pelo código L?",
        answer: METHOD_NOTICE,
      },
    ],
  },
  l11: {
    name: "Fenilsilano",
    heading: "Classificação de colunas fenil USP L11: referência para avaliar métodos",
    summary:
      "Consulte os produtos ativos do catálogo registrados com a classificação de fase estacionária USP L11 (fenilsilano) e compare os dados específicos de cada produto para a revisão do método analítico.",
    overview:
      "L11 é usado para a classificação de fase estacionária fenilsilano. Pode apoiar a busca no catálogo quando a equipe do método avalia uma seletividade do tipo fenil, mas a química de cada produto e o comportamento cromatográfico podem variar. A seleção final deve ser guiada pela documentação do produto específico e pelas evidências do método.",
    selectionPoints: [
      "Confirme a química fenil específica indicada na documentação do produto antes de comparar produtos.",
      "Revise dimensões, tamanho de partícula, tamanho de poro e limites de operação frente ao sistema e ao método pretendidos.",
      "Avalie mudanças de fase estacionária com as condições reais do método e critérios de adequabilidade predefinidos.",
    ],
    faq: [
      {
        question: "O que o USP L11 descreve?",
        answer:
          "L11 é a classificação de fase estacionária USP usada para fenilsilano. É útil para organizar o catálogo e não confirma, por si só, a adequabilidade do método.",
      },
      {
        question: "A classificação L11 comprova seletividade equivalente?",
        answer: METHOD_NOTICE,
      },
      {
        question: "O que deve ser comparado ao revisar uma fase fenil?",
        answer:
          "Compare a descrição exata da fase, dimensões, tamanho de partícula e de poro, hardware, limites de operação, condições de analito e matriz, e resultados de adequabilidade do sistema.",
      },
    ],
  },
  l43: {
    name: "Pentafluorofenil (PFP)",
    heading: "Classificação de colunas USP L43 PFP: referência para avaliar métodos",
    summary:
      "Consulte os produtos ativos do catálogo registrados com a classificação de fase estacionária USP L43 (pentafluorofenil, PFP) e compare as especificações exatas para avaliar o método.",
    overview:
      "L43 é usado para a classificação de fase estacionária pentafluorofenil (PFP). Ele oferece aos laboratórios um caminho direto para os produtos do catálogo registrados com essa classificação ao avaliar uma opção alternativa de seletividade. O código L não estabelece que um produto reproduza a separação de outro; a fase específica, as dimensões, as condições de operação e as evidências de adequabilidade do sistema devem ser revisadas.",
    selectionPoints: [
      "Use L43 para identificar produtos candidatos e depois confirme a química PFP específica e a documentação do fabricante para cada referência.",
      "Compare tamanho de partícula, tamanho de poro, diâmetro interno, comprimento e limites de operação documentados com o método atual.",
      "Trate a mudança de fase estacionária como uma atividade de avaliação de método e verifique a adequabilidade do sistema nas condições pretendidas.",
    ],
    faq: [
      {
        question: "O que o USP L43 descreve?",
        answer:
          "L43 é a classificação de fase estacionária USP usada para a química pentafluorofenil (PFP). Apoia a busca no catálogo e não é uma certificação nem uma alegação de substituição.",
      },
      {
        question: "Um produto PFP pode substituir um produto C18 sem trabalho de método?",
        answer:
          "Não. Uma mudança de fase estacionária pode alterar retenção e seletividade. Avalie o produto específico nas condições reais do método e nos critérios de aceitação.",
      },
      {
        question: "Por que usar a página L43?",
        answer:
          "A página oferece um caminho focado para os produtos ativos do catálogo registrados com L43 e orienta o usuário a comparar especificações exatas antes de solicitar cotação ou iniciar o trabalho de método.",
      },
    ],
  },
  l60: {
    name: "HILIC",
    heading: "Classificação de colunas USP L60 HILIC: referência para avaliar métodos",
    summary:
      "Consulte os produtos ativos do catálogo registrados com a classificação de fase estacionária USP L60 (HILIC) e verifique a documentação específica para métodos com analitos polares.",
    overview:
      "L60 é usado para a classificação de fase estacionária HILIC. Pode servir como filtro de catálogo quando o método exige retenção de analitos polares, mas os produtos HILIC diferem na química da fase estacionária e nas condições de operação documentadas. A seleção final deve se basear na referência escolhida e no método completo.",
    selectionPoints: [
      "Revise a fase estacionária específica e as orientações do fabricante antes de selecionar as condições de fase móvel.",
      "Compare dimensões, tamanho de partícula, tamanho de poro e limites de pressão do instrumento com a escala pretendida do método.",
      "Confirme os requisitos de equilíbrio, solvente de amostra e adequabilidade do sistema para o produto e o fluxo de trabalho escolhidos.",
    ],
    faq: [
      {
        question: "O que o USP L60 descreve?",
        answer:
          "L60 é a classificação de fase estacionária USP usada para HILIC. É um apoio informativo e de busca, não uma aprovação de método nem uma declaração de equivalência.",
      },
      {
        question: "Todos os produtos L60 usam as mesmas condições de método?",
        answer:
          "Não. A química da fase estacionária e as condições informadas pelo fabricante podem variar por produto. Verifique a referência exata antes de escolher solventes, aditivos ou parâmetros de operação.",
      },
      {
        question: "A classificação L60 pode confirmar uma transferência de método?",
        answer: METHOD_NOTICE,
      },
    ],
  },
};
