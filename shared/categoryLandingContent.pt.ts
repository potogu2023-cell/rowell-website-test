import type { CategoryLandingCopy } from "./categoryLandingContent";

/**
 * Versão em português das páginas de categoria.
 *
 * Mesmo critério das versões chinesa e japonesa: não se traduzem campos
 * isolados, mas se escreve um objeto copy completo por página. O idioma só entra
 * no ar quando o objeto está completo, de modo que uma página meio traduzida
 * nunca é servida. O texto diz o que deve ser confirmado na documentação do
 * fabricante para o número de peça exato e não inventa especificações que o
 * catálogo não registra.
 */
export const PT_CATEGORY_LANDING_COPY: Record<string, CategoryLandingCopy> = {
  "hplc-columns": {
    name: "Colunas HPLC",
    eyebrow: "Seleção de colunas HPLC por modo de separação",
    heading: "Colunas HPLC para separações em fase reversa, HILIC e quiral",
    summary:
      "Compare as colunas HPLC da ROWELL por modo de separação e confirme química da fase, dimensões, tamanho de partícula e limites de uso para o número de peça exato.",
    overview:
      "As colunas HPLC ficam mais fáceis de comparar quando o modo de separação é definido primeiro, porque o modo determina qual mecanismo de retenção o método utiliza. Fases de fase reversa como C18, C8 e fenila retêm analitos hidrofóbicos; HILIC retém analitos polares pouco retidos em reversa; fases quirais separam enantiômeros; fases de troca iônica e exclusão por tamanho tratam de separações por carga e por tamanho molecular. Dentro de um mesmo modo, os produtos diferem em ligação, endcapping, tecnologia de partícula, hardware e limites documentados. Por isso o nome de uma química é um ponto de partida para comparar, e não uma declaração de que duas colunas são intercambiáveis. Os grupos abaixo seguem essa estrutura de modo primeiro, e cada página de grupo compara os produtos registrados para aquela química.",
    selectionPoints: [
      "Defina primeiro o modo de separação: fase reversa, HILIC, quiral, troca iônica ou exclusão por tamanho. O modo, e não a marca, decide qual química consegue reter o conjunto de analitos.",
      "Dentro do modo, compare a química de fase registrada e o tipo de ligação, incluindo endcapping e caráter fenila ou polar embutido, com a seletividade que o método exige.",
      "Ajuste diâmetro interno e comprimento ao fluxo de trabalho: sensibilidade, volume de injeção, tempo de corrida, consumo de solvente e configuração disponível do instrumento.",
      "Equilibre o tamanho de partícula com a capacidade de pressão documentada do sistema e trate uma mudança de partícula como alteração simultânea de eficiência e contrapressão.",
      "Confirme tamanho de poro, faixa de pH, limites de temperatura e pressão e compatibilidade com a fase móvel na documentação do número de peça exato antes de uma transferência de método.",
    ],
    selectionFramework: [
      {
        heading: "1. Decida o mecanismo de retenção antes do produto",
        body: "Registre o conjunto de analitos, a matriz e as condições de fase móvel e então decida de qual mecanismo de retenção o método depende. Uma coluna de fase reversa retém compostos hidrofóbicos, HILIC retém compostos polares e uma coluna quiral é escolhida para separar enantiômeros. Comparar produtos de modos diferentes gera uma lista que não pode ser transferida entre métodos.",
      },
      {
        heading: "2. Compare a química dentro do modo escolhido",
        body: "C18, C8, fenila e fases de modo misto diferem em hidrofobicidade, seletividade de forma e interação com grupos aromáticos ou polares. Use a descrição registrada da fase e as notas de seletividade documentadas para reduzir a lista, e confirme a química exata em vez do nome da família.",
      },
      {
        heading: "3. Fixe a geometria a partir do fluxo de trabalho",
        body: "O diâmetro interno determina sensibilidade e consumo de solvente; o comprimento determina capacidade de resolução e tempo de corrida. Compare ambos com o método estabelecido, o volume de injeção e a configuração do instrumento, e trate qualquer mudança de geometria como mudança de método que exige avaliação própria.",
      },
      {
        heading: "4. Concilie tamanho de partícula e pressão do sistema",
        body: "Partículas menores normalmente elevam eficiência e contrapressão ao mesmo tempo. Confira o tamanho de partícula registrado com os limites documentados da bomba e do hardware da coluna, sobretudo ao transferir um método existente para outra partícula.",
      },
      {
        heading: "5. Verifique limites e critérios de transferência",
        body: "Antes de adotar uma coluna para uso rotineiro ou regulado, compare faixa de pH, temperatura, pressão nominal, tamanho de poro e compatibilidade de solventes documentada para o número de peça exato, e avalie retenção, seletividade, resolução e critérios de adequação do sistema nas condições previstas.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Comparar colunas C18 de fase reversa", description: "Revise a química de fase reversa mais usada e seus fatores de seleção." },
      { href: "/categories/c8-hplc-columns", label: "Comparar colunas C8 de fase reversa", description: "Avalie uma fase alquílica menos hidrofóbica quando a retenção C18 excede a necessidade do método." },
      { href: "/categories/phenyl-hplc-columns", label: "Comparar fases fenila", description: "Considere seletividade aromática e de forma quando uma fase alquílica linear não separa o conjunto." },
      { href: "/categories/hilic-hplc-columns", label: "Comparar colunas HILIC", description: "Revise opções para analitos polares pouco retidos em fase reversa." },
      { href: "/categories/chiral-hplc-columns", label: "Comparar colunas quirais", description: "Revise fases enantioseletivas para separação de isômeros ópticos." },
      { href: "/categories/guard-columns", label: "Revisar colunas de guarda", description: "Proteja a coluna analítica e confirme que o formato de guarda combina com o hardware em uso." },
    ],
    faq: [
      {
        question: "Como escolho entre colunas HPLC de fase reversa, HILIC e quiral?",
        answer:
          "Comece pelos analitos e pela retenção que o método precisa. A fase reversa cobre muitas moléculas pequenas hidrofóbicas e moderadamente polares, HILIC é usada para analitos polares com retenção limitada em reversa e fases quirais são escolhidas quando é preciso separar enantiômeros. Confirme com o método real, não com o nome da família.",
      },
      {
        question: "Posso substituir uma coluna C18 por outra C18?",
        answer:
          "Não apenas com base no rótulo C18. Ligação, endcapping, tecnologia de partícula, dimensões e limites documentados podem diferir entre produtos, então compare os números de peça exatos e avalie a adequação do sistema antes da substituição.",
      },
      {
        question: "Com quais dimensões de coluna devo começar?",
        answer:
          "Use o método estabelecido como referência. Diâmetro interno e comprimento afetam sensibilidade, tempo de corrida e consumo de solvente, e mudar qualquer um deles é uma mudança de método que deve ser avaliada.",
      },
      {
        question: "Por que o tamanho de partícula afeta a contrapressão?",
        answer:
          "Partículas menores formam leito mais denso, o que normalmente melhora a eficiência e aumenta a resistência ao fluxo. Confira o tamanho registrado com a capacidade de pressão documentada do instrumento e do hardware.",
      },
    ],
  },
  "c18-columns": {
    name: "Colunas HPLC C18",
    eyebrow: "Seleção de colunas HPLC de fase reversa",
    heading: "Colunas HPLC C18 para separações confiáveis em fase reversa",
    summary:
      "Explore a linha de colunas HPLC C18 da ROWELL e use fatores práticos de seleção para alinhar fase estacionária, dimensões, tamanho de partícula e requisitos do método.",
    overview:
      "Colunas C18 são amplamente usadas em HPLC de fase reversa porque a fase estacionária com octadecila ligada oferece retenção hidrofóbica para muitas moléculas pequenas e analitos moderadamente apolares. Um processo útil começa pelo objetivo analítico e pelo método atual e depois compara formato da fase, dimensões, tamanho de partícula, tamanho de poro e limites documentados para o número de peça exato. C18 é uma família química, não garantia de intercambialidade: ligação, endcapping, tecnologia de partícula e hardware podem diferir entre produtos.",
    selectionPoints: [
      "Comece pelo objetivo analítico: triagem, desenvolvimento de método, controle de qualidade rotineiro ou transferência validada.",
      "Ajuste diâmetro interno e comprimento à produtividade, sensibilidade, volume de injeção, consumo de solvente e configuração do instrumento.",
      "Compare o tamanho de partícula com o objetivo do método e a capacidade de pressão documentada; a mudança de partícula pode alterar eficiência e contrapressão juntas.",
      "Confirme poro, faixa de pH, compatibilidade com fase móvel e orientação de temperatura na documentação exata do fabricante antes de comprar ou transferir.",
      "Use o número de peça exato ao comparar um produto registrado com o método atual, um procedimento farmacopeico ou o hardware existente.",
    ],
    selectionFramework: [
      {
        heading: "1. Comece pela intenção do método e pelo mecanismo de retenção",
        body: "Defina conjunto de analitos, matriz, objetivo de separação e condições de fase móvel antes de escolher a coluna. Uma fase C18 costuma ser avaliada pela retenção hidrofóbica em fase reversa, mas o produto escolhido deve ser julgado pelo método real e não tratado como substituto automático.",
      },
      {
        heading: "2. Fixe a geometria pelo fluxo de trabalho",
        body: "Compare diâmetro interno e comprimento com o método estabelecido, a sensibilidade do detector, o volume de injeção, o tempo de corrida desejado e a configuração disponível. Mudanças de geometria podem afetar retenção, eficiência, consumo e as condições necessárias para uma transferência comparável.",
      },
      {
        heading: "3. Equilibre partícula e capacidade do sistema",
        body: "O tamanho de partícula é uma parte do compromisso entre eficiência e pressão. Confirme o tamanho registrado do produto e a faixa documentada do instrumento antes de mudar um método validado ou definir um novo ponto de partida.",
      },
      {
        heading: "4. Verifique poro e limites de operação",
        body: "O poro deve ser comparado com o tamanho do analito e com o objetivo do método. Use a documentação exata para confirmar pH, solventes, temperatura e pressão; esses limites variam entre famílias C18 e não são definidos pelo rótulo C18.",
      },
      {
        heading: "5. Verifique compatibilidade antes da transferência",
        body: "Para métodos rotineiros ou regulados, compare fase estacionária, dimensões, partícula e limites documentados com a coluna existente. Avalie retenção, seletividade, resolução e critérios de adequação nas condições previstas antes de adotar um substituto.",
      },
    ],
    relatedLinks: [
      { href: "/resources/hplc-c18-column-selection-guide", label: "Ler o guia de seleção de colunas C18", description: "Revise o guia técnico existente antes de comparar registros atuais do catálogo." },
      { href: "/resources/c18-vs-c8-hplc-column-selection-guide", label: "Comparar fases C18 e C8", description: "Use o guia C18 versus C8 quando o desenvolvimento exigir comparação documentada de seletividade." },
      { href: "/categories/guard-columns", label: "Revisar considerações de coluna de guarda", description: "Compare opções compatíveis de guarda junto com o fluxo da coluna analítica." },
    ],
    faq: [
      {
        question: "Quando uma coluna C18 é um ponto de partida prático?",
        answer:
          "Uma fase C18 costuma ser avaliada primeiro em separações de fase reversa em que os analitos mostram retenção hidrofóbica útil. A seleção final deve ser confirmada durante o desenvolvimento com a fase móvel e a matriz previstas.",
      },
      {
        question: "Quais dimensões C18 devo comparar primeiro?",
        answer:
          "Compare comprimento, diâmetro interno, tamanho de partícula e poro com o método existente, o volume de injeção, a configuração do instrumento e os limites documentados.",
      },
      {
        question: "Todas as colunas HPLC C18 são intercambiáveis?",
        answer:
          "Não. C18 descreve uma família de fases alquílicas, mas ligação, endcapping, tecnologia de partícula, dimensões, hardware e limites podem diferir. Confirme o número de peça exato e verifique a adequação do método antes de tratar um produto como substituto de outro.",
      },
      {
        question: "Como proteger uma coluna analítica C18?",
        answer:
          "Use preparação de amostra adequada e, quando compatível com a coluna analítica, coluna ou cartucho de guarda. Substitua os componentes de proteção conforme o desempenho do método, não por um intervalo fixo sem base.",
      },
    ],
  },
  "guard-columns": {
    name: "Colunas de guarda HPLC",
    eyebrow: "Proteção da coluna analítica",
    heading: "Colunas e cartuchos de guarda HPLC para proteger o método",
    summary:
      "Selecione colunas e cartuchos de guarda HPLC compatíveis para ajudar a proteger colunas analíticas de partículas e componentes de amostra fortemente retidos.",
    overview:
      "Uma coluna de guarda é colocada antes da coluna analítica HPLC para fornecer um estágio de proteção substituível. Ela pode reduzir o impacto de partículas e componentes da matriz que de outra forma se acumulariam na entrada da coluna analítica. A compatibilidade importa: formato de guarda, diâmetro interno e química da fase estacionária devem ser considerados junto com o método analítico.",
    selectionPoints: [
      "Use uma fase de guarda compatível com a química da coluna analítica e com o objetivo do método.",
      "Verifique formato do hardware, tipo de conexão, diâmetro interno e pressão nominal antes da instalação.",
      "Combine o uso da guarda com filtração ou limpeza de amostra adequada para a matriz analisada.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina a origem do risco de proteção",
        body: "Considere a matriz, o histórico de injeções e os sinais de contaminação na entrada antes de escolher uma estratégia. Partículas e material fortemente retido podem afetar a entrada da coluna, mas o componente de guarda deve ser avaliado como parte da preparação de amostra e do método, não como solução universal.",
      },
      {
        heading: "2. Alinhe a compatibilidade da fase ao método",
        body: "A fase de guarda deve ser compatível com a química da coluna analítica e com a separação prevista. Compare a fase exata e as orientações do produto com o método antes de instalar, porque um componente incompatível pode alterar retenção ou seletividade.",
      },
      {
        heading: "3. Confirme cartucho, suporte e formato de conexão",
        body: "Colunas e cartuchos de guarda diferem em geometria, estilo de conexão, diâmetro interno e capacidade de pressão. Verifique o número de peça exato, o suporte necessário e a compatibilidade documentada antes de pedir ou montar o sistema.",
      },
      {
        heading: "4. Combine proteção com preparação de amostra",
        body: "Um componente de guarda não substitui filtração ou limpeza adequadas. Escolha o fluxo completo em função da matriz e verifique que a preparação e a configuração de guarda preservam o desempenho previsto do método.",
      },
      {
        heading: "5. Gerencie a substituição por indicadores observados",
        body: "Avalie comportamento de pressão, retenção, formato de pico, recuperação e adequação do sistema no método real. Substitua a guarda segundo indicadores documentados de desempenho, não por um intervalo fixo não validado para aquela matriz.",
      },
    ],
    faq: [
      {
        question: "Todo método HPLC precisa de coluna de guarda?",
        answer:
          "Não. A guarda é mais útil quando a matriz ou o histórico de injeções cria risco real de contaminação na entrada da coluna analítica.",
      },
      {
        question: "A química da guarda deve ser igual à da coluna analítica?",
        answer:
          "Uma química igual ou compatível com o método costuma ser o ponto de partida mais seguro, porque reduz a chance de a guarda alterar a seletividade antes da separação analítica.",
      },
      {
        question: "Quando trocar um cartucho de guarda?",
        answer:
          "Use indicadores observados: mudança de pressão, piora do formato de pico, deslocamento de retenção ou recuperação de desempenho após a troca. O intervalo adequado depende da matriz e do fluxo.",
      },
      {
        question: "Uma coluna de guarda substitui a filtração da amostra?",
        answer:
          "Não. A guarda é um estágio de proteção, não substituto da preparação de amostra. Escolha filtração ou limpeza conforme a matriz e verifique o fluxo completo com o método previsto.",
      },
    ],
  },
  "gc-columns": {
    name: "Colunas GC",
    eyebrow: "Seleção de colunas capilares GC",
    heading: "Colunas capilares GC para desenvolvimento de método e análise rotineira",
    summary:
      "Explore a linha de colunas GC da ROWELL e compare polaridade da fase estacionária, dimensões, espessura de filme e requisitos de temperatura do método.",
    overview:
      "A seleção de coluna GC começa pela volatilidade e polaridade dos analitos, pela matriz, pelo detector e pelo objetivo de separação. A polaridade da fase influi na seletividade, enquanto diâmetro interno, comprimento e espessura de filme influem em retenção, eficiência, capacidade de amostra e vazão. Escolher uma coluna deve ser, portanto, uma decisão de método e não uma substituição por marca.",
    selectionPoints: [
      "Compare a polaridade da fase estacionária com os analitos e com a seletividade que o método exige.",
      "Revise comprimento, diâmetro interno e espessura de filme em conjunto, não isoladamente.",
      "Confirme que o programa de forno e as condições de entrada previstos são compatíveis com os limites de temperatura da coluna.",
    ],
    selectionFramework: [
      {
        heading: "1. Comece pelo objetivo de separação e pelo perfil da amostra",
        body: "Defina analitos, faixa de concentração esperada, matriz, detector, modo de injeção e separação necessária antes de escolher a coluna. A coluna é um componente do método: condições de entrada, programa de forno e detector também influem no resultado.",
      },
      {
        heading: "2. Compare a seletividade da fase de forma deliberada",
        body: "Em GC capilar, a química da fase é a decisão principal de seletividade. Compare polaridade e orientações de aplicação documentadas para o número de peça exato com a classe de analito e o objetivo. Não presuma que um rótulo conhecido estabelece equivalência entre produtos ou métodos.",
      },
      {
        heading: "3. Escolha comprimento, diâmetro e filme juntos",
        body: "Comprimento, diâmetro interno e espessura de filme atuam juntos em eficiência, retenção, capacidade, vazão e tempo de corrida. Compare as três dimensões com o método estabelecido e a configuração do instrumento em vez de mudar um parâmetro isolado.",
      },
      {
        heading: "4. Verifique os limites antes de instalar",
        body: "Confirme limites de temperatura documentados da coluna exata, compatibilidade de entrada, condições de gás de arraste e formato do hardware. O programa de forno e a introdução de amostra devem permanecer dentro das orientações do fabricante.",
      },
      {
        heading: "5. Verifique adequação antes do uso rotineiro",
        body: "Para método novo, substituição ou transferência, avalie retenção, seletividade, resolução, formato de pico e critérios de adequação com as condições reais. Coincidir fase e dimensões é ponto de partida, não prova de comportamento idêntico.",
      },
    ],
    relatedLinks: [
      { href: "/resources/gc-capillary-column-environmental-analysis", label: "Ler o guia de colunas capilares GC", description: "Use o guia existente para enquadrar comparações de fase e dimensões antes de revisar registros." },
      { href: "/resources/gc-troubleshooting-guide", label: "Revisar solução de problemas em GC", description: "Use o recurso registrado ao avaliar problemas de desempenho do método ou da entrada." },
    ],
    faq: [
      {
        question: "O que determina a seletividade de uma coluna GC?",
        answer:
          "A química da fase estacionária é o fator central. Propriedades dos analitos, programa de temperatura, condições de gás de arraste e introdução de amostra também afetam a separação observada.",
      },
      {
        question: "Como a espessura de filme afeta o método?",
        answer:
          "Pode afetar retenção e capacidade de amostra, sobretudo em analitos voláteis. A escolha adequada depende do objetivo do método e das condições de operação.",
      },
      {
        question: "Posso transferir um método GC para outra coluna?",
        answer:
          "A transferência deve ser avaliada experimentalmente. Aproxime ao máximo o tipo de fase e as dimensões e depois verifique retenção, resolução e critérios de adequação nas condições previstas.",
      },
      {
        question: "Uma coluna GC mais longa sempre dá um método melhor?",
        answer:
          "Uma coluna mais longa pode mudar eficiência e tempo de corrida, mas a escolha depende da fase, das dimensões, dos analitos, das condições do instrumento e dos critérios do método. Avalie o método completo.",
      },
    ],
  },
  "capillary-gc-columns": {
    name: "Colunas capilares GC",
    eyebrow: "Seleção de colunas tubulares abertas",
    heading: "Colunas capilares GC: especificar uma coluna tubular aberta para um método",
    summary:
      "Revise como diâmetro interno, comprimento, espessura de filme e polaridade da fase atuam juntos em uma coluna capilar GC e quais limites confirmar antes de uma transferência.",
    overview:
      "Uma coluna capilar GC é uma coluna tubular aberta: a fase estacionária é recoberta ou ligada na parede interna de um tubo de sílica fundida, de modo que o caminho de fluxo fica aberto e a eficiência é alta. Quatro parâmetros a definem em conjunto. O diâmetro interno fixa eficiência e capacidade, com 0,25 a 0,32 mm como compromisso analítico usual e 0,53 mm quando são necessárias injeções maiores ou entrada mais simples. O comprimento fixa pratos teóricos e tempo de corrida. A espessura de filme fixa retenção, capacidade e temperatura máxima utilizável, e um filme mais espesso retém mais os voláteis ao custo de sangria e temperatura de eluição. A polaridade determina a seletividade para as classes de analito. As colunas capilares estão registradas na família GC principal, então compare ali fase, dimensões e filme.",
    selectionPoints: [
      "Compare diâmetro interno, comprimento e espessura de filme juntos; mudar um deles altera eficiência, capacidade e tempo de corrida ao mesmo tempo.",
      "Alinhe a polaridade da fase às classes de analito e mantenha os limites de temperatura à vista quando o forno atingir temperaturas altas.",
      "Confira entrada e gás de arraste com as dimensões da coluna, porque colunas estreitas exigem vazão e divisão diferentes das de diâmetro grande.",
      "Confirme número de peça, espessura de filme e limite de temperatura antes de uma transferência ou troca.",
    ],
    selectionFramework: [
      {
        heading: "1. Declare a separação e a carga de amostra",
        body: "Registre a faixa de ebulição dos analitos, o número de componentes a resolver, a faixa de concentração e o detector. Essas quatro respostas definem a eficiência e a capacidade que a coluna deve entregar, e portanto o diâmetro interno e a espessura de filme.",
      },
      {
        heading: "2. Escolha a polaridade da fase de forma deliberada",
        body: "Compare a polaridade documentada com as classes de analito e confira as orientações de aplicação do número de peça exato. Um rótulo como apolar ou de polaridade média é ponto de partida; retenção e ordem de eluição ainda precisam ser verificadas.",
      },
      {
        heading: "3. Fixe o programa de forno e as condições de entrada",
        body: "Defina programa de temperatura, gás de arraste e modo de entrada antes de comparar colunas, para que diferenças observadas venham da coluna. Confirme que a temperatura máxima do programa fica dentro do limite documentado para o filme escolhido.",
      },
      {
        heading: "4. Confirme dimensões frente ao instrumento",
        body: "Colunas estreitas exigem maior velocidade linear e vazões menores, e entrada, detector e amostrador devem caber no formato. Verifique a documentação do instrumento contra as dimensões registradas antes de pedir.",
      },
      {
        heading: "5. Verifique adequação antes do uso rotineiro",
        body: "Avalie retenção, resolução, formato de pico, sangria e critérios de adequação nas condições previstas. Guarde o registro da comparação para rastrear uma troca posterior a um resultado avaliado.",
      },
    ],
    relatedLinks: [
      { href: "/categories/gc-columns", label: "Ver o catálogo de colunas GC", description: "Registros capilares ficam na família GC principal; compare ali fase e dimensões." },
      { href: "/categories/packed-gc-columns", label: "Comparar colunas GC empacotadas", description: "Revise a alternativa quando for necessária maior capacidade ou separação de gases permanentes." },
      { href: "/resources/gc-troubleshooting-guide", label: "Revisar solução de problemas em GC", description: "Use o recurso registrado ao investigar entrada ou formato de pico." },
    ],
    faq: [
      {
        question: "O que a espessura de filme muda em uma coluna capilar?",
        answer:
          "Afeta retenção, capacidade de amostra e temperatura máxima utilizável. Filmes mais espessos retêm mais os analitos voláteis e podem reduzir a temperatura superior limitada por sangria.",
      },
      {
        question: "Qual diâmetro interno deve ser usado?",
        answer:
          "0,25 a 0,32 mm é o compromisso analítico usual entre eficiência e capacidade; 0,53 mm é escolhido quando são necessárias injeções maiores ou entrada mais simples, com alguma perda de eficiência.",
      },
      {
        question: "Onde as colunas capilares estão registradas neste catálogo?",
        answer:
          "Na família GC principal, não em uma subfamília separada. Compare ali fase, dimensões e filme e confirme o número de peça exato antes de pedir.",
      },
    ],
  },
  "packed-gc-columns": {
    name: "Colunas GC empacotadas",
    eyebrow: "Seleção de colunas empacotadas",
    heading: "Colunas GC empacotadas: suporte, carga e requisitos do método",
    summary:
      "Revise o material de suporte, a carga de fase, as dimensões e o condicionamento que definem uma coluna GC empacotada, e as aplicações em que ela ainda é prática.",
    overview:
      "Uma coluna GC empacotada é preenchida com suporte sólido, geralmente terra de diatomáceas, recoberto com fase líquida em percentual declarado. Em comparação com a coluna capilar, oferece maior capacidade de amostra e caminho mais simples para gases permanentes e compostos muito voláteis, ao custo de eficiência e de condicionamento mais longo. A seleção depende da malha e do tratamento do suporte, da fase e sua carga, do material e dimensões do tubo e do programa de condicionamento indicado pelo fabricante. As dimensões costumam ser expressas em unidades imperiais e a entrada deve ser configurada para vazões de coluna empacotada. Esses produtos estão registrados na família GC principal, então confirme número de peça, suporte e carga antes de uma transferência.",
    selectionPoints: [
      "Confirme que a coluna empacotada é o formato certo: troca eficiência por capacidade e costuma ser escolhida para gases permanentes ou amostras concentradas.",
      "Compare material de suporte, malha e percentual de carga de fase, porque definem retenção e capacidade em conjunto.",
      "Confira material e dimensões do tubo com entrada, forno e detector antes de pedir.",
      "Siga o programa de condicionamento do fabricante; uma coluna não condicionada como especificado pode sangrar ou deslocar a retenção.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina por que a coluna empacotada é necessária",
        body: "Indique analitos, faixa de concentração e limite de detecção requerido. Se o método precisa de alta eficiência em mistura complexa, a comparação melhor costuma ser uma coluna capilar; a empacotada é escolhida por capacidade, análise de gases permanentes ou método herdado.",
      },
      {
        heading: "2. Compare suporte e carga",
        body: "Malha, tratamento e percentual de fase determinam retenção, capacidade e sangria. Compare os valores documentados do número de peça exato em vez de supor que duas colunas do mesmo comprimento são equivalentes.",
      },
      {
        heading: "3. Ajuste o formato ao instrumento",
        body: "Colunas empacotadas exigem vazões maiores de gás de arraste e outra configuração de entrada que as capilares, e o material do tubo deve servir ao forno e às conexões. Verifique a documentação do instrumento antes de instalar.",
      },
      {
        heading: "4. Condicione e verifique antes de usar",
        body: "Condicione a coluna como o fabricante especifica e depois verifique estabilidade de linha de base, retenção e formato de pico com o método previsto. Registre o condicionamento e a primeira prova de adequação para comparar trocas futuras.",
      },
    ],
    relatedLinks: [
      { href: "/categories/gc-columns", label: "Ver o catálogo de colunas GC", description: "Registros empacotados estão na família GC principal; compare ali suporte e carga." },
      { href: "/categories/capillary-gc-columns", label: "Comparar colunas capilares GC", description: "Revise a alternativa de maior eficiência para misturas complexas e análise de traços." },
      { href: "/resources/gc-troubleshooting-guide", label: "Revisar solução de problemas em GC", description: "Use o recurso registrado ao investigar linha de base, sangria ou retenção." },
    ],
    faq: [
      {
        question: "Quando uma coluna GC empacotada ainda é usada?",
        answer:
          "Quando se precisa de alta capacidade de amostra, análise de gases permanentes ou um método herdado estabelecido. Em relação às capilares, troca eficiência por capacidade.",
      },
      {
        question: "O que significa carga de fase?",
        answer:
          "É o percentual de fase líquida sobre o suporte. Afeta retenção, capacidade e sangria e deve ser comparado junto com malha e tratamento do suporte do número de peça exato.",
      },
      {
        question: "Onde as colunas empacotadas estão registradas neste catálogo?",
        answer:
          "Na família GC principal, não em uma subfamília separada. Confirme número de peça, suporte e carga antes de pedir.",
      },
    ],
  },
  "gc-guard-columns": {
    name: "Colunas de guarda GC",
    eyebrow: "Proteção da entrada GC",
    heading: "Colunas de guarda GC e intervalos de retenção para proteger a coluna analítica",
    summary:
      "Revise o papel de uma coluna de guarda ou intervalo de retenção em GC capilar, como ela é alinhada à coluna analítica e quando deve ser trocada.",
    overview:
      "Uma coluna de guarda GC é um trecho curto de tubo desativado colocado antes da coluna analítica. Em GC capilar é usada como intervalo de retenção para injeção on-column ou de grande volume, na qual o solvente evapora na seção desativada antes de os analitos alcançarem a fase, e também protege a coluna do resíduo não volátil que se depositaria na entrada. A guarda é alinhada por diâmetro interno e pelo tipo de conexão, porque uma união sem vazamento importa tanto quanto o tubo. Diferente de um cartucho de guarda HPLC, na configuração de intervalo não carrega fase estacionária, portanto não altera a seletividade: altera onde o resíduo se acumula. A troca é guiada por sintomas observados e não por intervalo fixo. Os registros ficam na família GC principal.",
    selectionPoints: [
      "Confirme se o método precisa de intervalo de retenção para efeitos de solvente ou de comprimento de guarda para resíduo; as configurações são montadas por motivos diferentes.",
      "Alinhe diâmetro interno e conexão à coluna analítica e use união sem vazamento; uma conexão ruim causa mais problemas que o resíduo evitado.",
      "Verifique desativação e temperatura nominal frente ao programa de forno antes de instalar.",
      "Troque por sintomas observados, registrando-os para ter referência na próxima troca.",
    ],
    selectionFramework: [
      {
        heading: "1. Identifique contra o que se protege",
        body: "Registre a técnica de injeção, o solvente da amostra, o resíduo da matriz e os sintomas na entrada. O intervalo de retenção trata efeitos de solvente e injeção on-column, enquanto o comprimento de guarda trata depósito não volátil; a escolha segue esse diagnóstico.",
      },
      {
        heading: "2. Alinhe a guarda à coluna analítica",
        body: "Compare diâmetro interno, desativação e temperatura nominal com a coluna analítica e confirme o tipo de união. A guarda não deve introduzir volume morto nem vazamento, pois ambos degradariam a separação que ela protege.",
      },
      {
        heading: "3. Encaixe no programa de forno",
        body: "Verifique se a temperatura nominal da guarda cobre o máximo do forno e se seu comprimento não desloca a coluna analítica para fora da zona calibrada. Ajuste o método somente após confirmar a montagem física.",
      },
      {
        heading: "4. Gerencie a troca por indicadores do método",
        body: "Acompanhe formato de pico, tempo de retenção, resposta de compostos ativos e linha de base. Troque a guarda quando esses indicadores mudarem e guarde as observações para justificar o intervalo com dados.",
      },
    ],
    relatedLinks: [
      { href: "/categories/gc-columns", label: "Ver o catálogo de colunas GC", description: "Registros de guarda e intervalo estão na família GC principal." },
      { href: "/categories/capillary-gc-columns", label: "Revisar seleção de colunas capilares", description: "Compare as dimensões da coluna analítica que a guarda deve igualar." },
      { href: "/resources/gc-troubleshooting-guide", label: "Revisar solução de problemas em GC", description: "Use o guia registrado quando formato de pico ou retenção sugerirem contaminação de entrada." },
    ],
    faq: [
      {
        question: "Para que serve uma coluna de guarda GC?",
        answer:
          "Protege a coluna analítica de resíduo não volátil e, como intervalo de retenção, dá ao solvente injetado um local para evaporar antes de os analitos alcançarem a fase estacionária.",
      },
      {
        question: "A guarda altera a seletividade?",
        answer:
          "Na configuração de intervalo de retenção não carrega fase estacionária, portanto não deve alterá-la. Muda onde o resíduo se acumula e como os efeitos de solvente são tratados.",
      },
      {
        question: "Quando trocar uma guarda GC?",
        answer:
          "Quando indicadores do método mudam: formato de pico, tempo de retenção, resposta de compostos ativos ou nível de linha de base. Intervalo fixo só é razoável com dados que o justifiquem.",
      },
    ],
  },
  "other-gc-columns": {
    name: "Outras colunas GC",
    eyebrow: "Registros fora das famílias GC nomeadas",
    heading: "Outras colunas GC: localizar registros fora das famílias nomeadas",
    summary:
      "Entenda o que contém o grupo GC restante, como identificar uma coluna não arquivada em família nomeada e quais atributos confirmar antes de pedir.",
    overview:
      "Este grupo reúne registros de colunas GC que o catálogo não arquivou em subfamília nomeada. Costuma conter formatos de camada porosa e PLOT, colunas especiais ou específicas de aplicação e registros cuja fase ou formato ainda não foi classificado. Como o grupo equivalente de HPLC, é auxílio de busca e não uma química: dois registros aqui podem não compartilhar nada além da ausência de família. O caminho prático é identificar o número de peça exato, ler a documentação do fabricante para fase, formato, dimensões e limites de temperatura, e então comparar com a página de família mais próxima — capilar, empacotada ou guarda. Colunas PLOT se comportam de modo diferente das de parede recoberta, porque a camada porosa fornece retenção e capacidade. Atualmente não há registros ativos neste grupo.",
    selectionPoints: [
      "Identifique o número de peça e seu formato documentado — parede recoberta, camada porosa, empacotada ou guarda — antes de comparar.",
      "Confirme fase, dimensões, espessura de filme ou camada e limites de temperatura documentados para esse número de peça.",
      "Use a página de família nomeada mais próxima para orientar a seleção e trate o rótulo do grupo como detalhe de arquivo.",
      "Verifique requisitos de entrada e vazão, porque formatos PLOT e empacotado impõem ao instrumento exigências diferentes.",
    ],
    selectionFramework: [
      {
        heading: "1. Estabeleça o formato primeiro",
        body: "Capilar de parede recoberta, tubular aberta de camada porosa e empacotada são comparadas por atributos diferentes. Leia o formato e as dimensões registrados antes de concluir algo a partir do grupo.",
      },
      {
        heading: "2. Leia os detalhes de fase e camada",
        body: "Em colunas PLOT a camada porosa determina retenção e capacidade, e sua espessura importa tanto quanto o nome da fase. Compare a camada documentada e as dimensões com os analitos e a capacidade necessária.",
      },
      {
        heading: "3. Ajuste o formato ao instrumento",
        body: "Formatos de camada porosa e empacotado exigem vazões e configurações de entrada diferentes das capilares de parede recoberta. Verifique a documentação do instrumento e os limites registrados da coluna antes de instalar.",
      },
      {
        heading: "4. Avalie com o método previsto",
        body: "Como o grupo não traz referência de família, trate qualquer uso como avaliação própria: condicione conforme especificado e verifique retenção, resolução, formato de pico e adequação com a amostra real.",
      },
    ],
    relatedLinks: [
      { href: "/categories/gc-columns", label: "Começar pela visão geral de GC", description: "Use a página principal para ver quais subfamílias o catálogo classifica e comparar primeiro dentro delas." },
      { href: "/categories/capillary-gc-columns", label: "Revisar seleção de colunas capilares", description: "Compare a referência de parede recoberta antes de avaliar um formato especial." },
      { href: "/products", label: "Buscar no catálogo por número de peça", description: "Consulte um registro específico e confirme o formato antes de comparar com uma página de família." },
    ],
    faq: [
      {
        question: "O que pertence ao grupo de outras colunas GC?",
        answer:
          "Registros não atribuídos a subfamília GC nomeada: formatos de camada porosa e PLOT, colunas especiais ou de aplicação e colunas cuja fase ainda não foi classificada.",
      },
      {
        question: "Como uma coluna PLOT difere de uma de parede recoberta?",
        answer:
          "A PLOT leva camada porosa que fornece retenção e capacidade, então é comparada por espessura de camada e capacidade além da fase. Também impõe exigências de vazão distintas.",
      },
      {
        question: "Onde buscar primeiro orientação de seleção em GC?",
        answer:
          "Alinhe o formato documentado a uma página nomeada — capilar, empacotada ou guarda — e use seus fatores de seleção. Confirme o número de peça exato antes de pedir.",
      },
    ],
  },
  "kinetex-pfp-columns": {
    name: "Colunas Phenomenex Kinetex F5 / PFP (USP L43)",
    eyebrow: "Seleção de colunas Kinetex F5 / PFP (USP L43)",
    heading: "Colunas HPLC Phenomenex Kinetex F5 / PFP USP L43",
    summary:
      "Consulte as colunas HPLC Phenomenex Kinetex F5 / PFP (USP L43) registradas atualmente, compare especificações e solicite cotação à ROWELL.",
    overview:
      "A Phenomenex identifica a Kinetex F5 como família de colunas HPLC core-shell de pentafluorofenil-propila, USP L43. Pode ser considerada quando a equipe de método revisa a seletividade da fase estacionária junto com químicas de fase reversa convencionais. A seleção deve começar pelo objetivo analítico, pela matriz e pelas condições do método e depois comparar partícula, diâmetro interno e comprimento com os requisitos do instrumento.",
    selectionPoints: [
      "Confirme que uma avaliação de seletividade Kinetex F5 / PFP (USP L43) é adequada aos analitos e ao objetivo antes de substituir.",
      "Compare partícula, poro, diâmetro interno e comprimento com o método atual e os limites de pressão do instrumento.",
      "Use o número de peça exato ao revisar a documentação, preparar uma avaliação ou solicitar cotação.",
    ],
    relatedLinks: [
      { href: "/products?search=PFP", label: "Ver listagens de colunas PFP", description: "Compare registros ativos por número de peça e atributos declarados." },
      { href: "/categories/hplc-columns", label: "Ir à visão geral de colunas HPLC", description: "Situe a PFP na estrutura por modos de separação." },
      { href: "/contact", label: "Solicitar cotação com contexto de método", description: "Informe número de peça e condições previstas para conferir as especificações registradas." },
    ],
    faq: [
      {
        question: "O que é uma fase estacionária HPLC PFP?",
        answer:
          "PFP refere-se à química de fase estacionária pentafluorofenila. É usada em LC de fase reversa e pode ser avaliada quando o desenvolvimento exige opção de seletividade diferente de uma fase alquílica convencional.",
      },
      {
        question: "O que comparar ao escolher uma coluna Kinetex F5 / PFP?",
        answer:
          "Compare química de fase prevista, partícula, poro, diâmetro interno e comprimento com o objetivo do método, a matriz e os limites de operação do instrumento.",
      },
      {
        question: "Uma coluna PFP substitui uma C18 sem trabalho de método?",
        answer:
          "Mudar a química da fase pode alterar a seletividade. Qualquer substituição deve ser avaliada com as condições reais do método e seus critérios de adequação.",
      },
    ],
  },
  "chiral-hplc-columns": {
    name: "Colunas HPLC quirais",
    eyebrow: "Seleção de colunas para separação quiral",
    heading: "Colunas HPLC quirais para desenvolvimento de métodos enantiosseletivos",
    summary:
      "Consulte as listagens atuais de colunas quirais da ROWELL e compare dimensões, partícula, formato da fase estacionária e compatibilidade com o método.",
    overview:
      "A seleção de coluna quiral deve começar pelo analito exato, pelo modo de separação previsto e pela documentação do fabricante para o número de peça escolhido. O catálogo ativo inclui famílias quirais de várias marcas; use o catálogo para comparar as listagens atuais antes de solicitar cotação ou planejar uma avaliação.",
    selectionPoints: [
      "Use o número de peça exato e a documentação do fabricante ao revisar uma fase quiral.",
      "Verifique se as condições previstas de HPLC, fase normal, fase reversa, orgânico polar ou SFC são suportadas pela coluna escolhida.",
      "Confirme dimensões, partícula, compatibilidade de solventes e adequação ao fluxo analítico real.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina o objetivo de separação enantioseletiva",
        body: "Comece pelo analito, matriz, relação enantiomérica esperada, detector e objetivo do método. A coluna quiral é escolhida para avaliação de método, não por marca conhecida ou tamanho nominal, e convém declarar se o trabalho é exploratório, controle rotineiro, avaliação de impurezas, separação preparativa ou transferência validada.",
      },
      {
        heading: "2. Estabeleça o modo de separação previsto",
        body: "Verifique o sistema de solventes e a técnica antes de comparar uma fase quiral. Fluxos de fase normal, reversa, orgânico polar e SFC impõem exigências distintas. Confirme a documentação exata do produto em vez de deduzir compatibilidade do nome da família.",
      },
      {
        heading: "3. Compare fases sem supor intercambialidade",
        body: "A seletividade quiral depende da interação entre analito, fase estacionária e fase móvel. Colunas descritas como quirais podem diferir em química do seletor, formato do suporte e limites documentados. Trate um novo número de peça como candidato de desenvolvimento.",
      },
      {
        heading: "4. Ajuste geometria e partícula ao fluxo",
        body: "Revise comprimento, diâmetro interno, partícula e formato de hardware com o fluxo analítico ou preparativo. Esses parâmetros afetam pressão, carga, sensibilidade, consumo e tempo, então compare com o método atual e a faixa documentada do instrumento antes de transferir.",
      },
      {
        heading: "5. Confirme adequação antes do uso rotineiro",
        body: "Antes de adotar o produto, use a documentação exata e avalie os critérios do método nas condições previstas. Em método enantiosseletivo, verifique separação observada, repetibilidade e requisitos de adequação em vez de supor equivalência pela categoria.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=chiral", label: "Ver listagens atuais de colunas quirais", description: "Compare registros ativos por número de peça e atributos antes de solicitar cotação." },
      { href: "/learning", label: "Explorar o centro de aprendizado", description: "Revise recursos gerais de desenvolvimento com a documentação do fabricante." },
      { href: "/contact", label: "Solicitar cotação com contexto de método", description: "Informe número de peça, técnica prevista e requisitos-chave do fluxo." },
    ],
    faq: [
      {
        question: "Como começo a selecionar uma coluna HPLC quiral?",
        answer:
          "Comece pelo analito, objetivo de separação, técnica prevista e orientação do fabricante para o número de peça. A seletividade quiral deve ser verificada experimentalmente nas condições planejadas.",
      },
      {
        question: "Quais modos de separação devo verificar?",
        answer:
          "Confirme se a documentação exata suporta as condições previstas de HPLC, fase normal, fase reversa, orgânico polar ou SFC. Não deduza compatibilidade de solventes só pelo nome da família.",
      },
      {
        question: "Posso substituir uma coluna quiral sem trabalho de método?",
        answer:
          "Mudanças de fase, dimensões ou condições podem afetar a seletividade. Qualquer substituição deve ser avaliada com as condições reais e os critérios de adequação.",
      },
      {
        question: "Quais dimensões importam ao comparar colunas quirais?",
        answer:
          "Compare comprimento, diâmetro interno, partícula e formato de hardware com o objetivo do método, a configuração do instrumento, a capacidade de pressão, a carga e o tempo de corrida.",
      },
    ],
  },
  "hilic-hplc-columns": {
    name: "Colunas HPLC HILIC",
    eyebrow: "Retenção de analitos polares",
    heading: "Colunas HPLC HILIC para avaliar métodos de compostos polares",
    summary:
      "Consulte as listagens atuais de colunas HILIC da ROWELL e compare fase estacionária, dimensões, partícula e compatibilidade com o método para analitos polares.",
    overview:
      "Métodos HILIC costumam ser avaliados quando o método precisa de outro mecanismo de retenção para analitos polares. A seleção deve basear-se na fase estacionária exata, na química da amostra, nas condições de fase móvel e na documentação do fabricante para o número de peça escolhido.",
    selectionPoints: [
      "Revise a fase estacionária registrada e a orientação de método do fabricante antes de transferir ou desenvolver um método HILIC.",
      "Compare dimensões de coluna e partícula com os limites de pressão do instrumento e a escala prevista.",
      "Confirme equilíbrio, solvente da amostra e fase móvel com a documentação do fabricante selecionado.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina o objetivo de separação de analitos polares",
        body: "Comece pelas propriedades do analito, matriz, detector e objetivo analítico. HILIC é avaliada quando a retenção em fase reversa não é o ponto de partida desejado, mas a escolha deve ser confirmada nas condições reais.",
      },
      {
        heading: "2. Compare o formato exato da fase estacionária",
        body: "Colunas HILIC diferem em química, tecnologia de suporte e orientação do fabricante. Compare o número de peça exato e a fase declarada com o método previsto em vez de tratar todas as listagens como intercambiáveis.",
      },
      {
        heading: "3. Planeje fase móvel, solvente e equilíbrio",
        body: "Use a documentação exata ao desenhar composição de fase móvel, aditivos, solvente da amostra e equilíbrio. Essas condições afetam retenção, formato de pico e repetibilidade e devem ser definidas no fluxo previsto.",
      },
      {
        heading: "4. Ajuste geometria e partícula ao sistema",
        body: "Revise diâmetro interno, comprimento, partícula e hardware com a sensibilidade requerida, o volume de injeção, a carga, a capacidade de pressão e o tempo objetivo. Mudanças de geometria ou partícula alteram o comportamento e exigem avaliação.",
      },
      {
        heading: "5. Verifique adequação no método previsto",
        body: "Antes do uso rotineiro, avalie a coluna com os analitos reais, a matriz e os critérios de adequação. Confirme retenção, seletividade, resolução, repetibilidade e limites documentados nas condições planejadas.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=HILIC", label: "Ver listagens atuais de colunas HILIC", description: "Compare registros ativos por número de peça, fase declarada e atributos." },
      { href: "/learning", label: "Explorar o centro de aprendizado", description: "Revise recursos de desenvolvimento com a documentação do fabricante." },
      { href: "/contact", label: "Solicitar cotação com contexto de método", description: "Informe número de peça, técnica e requisitos-chave do fluxo." },
    ],
    faq: [
      {
        question: "Quando avaliar uma coluna HILIC?",
        answer:
          "Quando o método precisa de mecanismo de retenção para analitos polares diferente do de fase reversa convencional. A adequação depende do analito e das condições.",
      },
      {
        question: "O que verificar para compostos polares em HILIC?",
        answer:
          "Parta do analito, matriz e objetivo de separação e use a documentação exata para avaliar fase estacionária, fase móvel, solvente da amostra e equilíbrio.",
      },
      {
        question: "Todas as colunas HILIC usam as mesmas condições?",
        answer:
          "Não. Química de fase e orientação do fabricante diferem por produto. Verifique o número de peça antes de escolher solventes, aditivos ou condições.",
      },
      {
        question: "Quais dimensões comparar em uma coluna HILIC?",
        answer:
          "Compare comprimento, diâmetro interno, partícula e hardware com o objetivo do método, o volume de injeção, a capacidade de pressão, a sensibilidade e o tempo de corrida.",
      },
    ],
  },
  "c8-hplc-columns": {
    name: "Colunas HPLC C8",
    eyebrow: "Seleção de seletividade em fase reversa",
    heading: "Colunas HPLC C8 para desenvolvimento de métodos em fase reversa",
    summary:
      "Explore as listagens atuais de colunas HPLC C8 da ROWELL e compare dimensões, partícula, poro e compatibilidade com o método declaradas pelo fabricante.",
    overview:
      "C8 é uma família de fase estacionária de fase reversa que pode ser avaliada junto com outras fases alquílicas durante o desenvolvimento do método. A escolha correta depende do analito, da fase móvel, do objetivo de separação e dos limites documentados para o número de peça exato.",
    selectionPoints: [
      "Compare a fase C8 escolhida com o objetivo real do método em vez de supor equivalência com outra fase.",
      "Verifique comprimento, diâmetro interno, partícula e poro frente ao método atual e aos limites do instrumento.",
      "Use a documentação do fabricante para confirmar solventes, pH e pressão aplicáveis ao número de peça exato.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina o objetivo de separação em fase reversa",
        body: "Comece pelos analitos, matriz, condições de fase móvel, detector e separação necessária. Uma fase C8 pode ser avaliada como opção em reversa, mas a seleção depende do método real e não de um rótulo genérico.",
      },
      {
        heading: "2. Compare a seletividade C8 com o método atual",
        body: "Revise a química exata do produto C8 e o objetivo de retenção e seletividade antes de mudar um método. A descrição C8 não estabelece equivalência com outro produto C8 nem com outra fase alquílica.",
      },
      {
        heading: "3. Fixe dimensões e partícula para o fluxo",
        body: "Compare comprimento, diâmetro interno, partícula e poro com o método atual, o volume de injeção, a sensibilidade, o consumo, o tempo objetivo e a capacidade de pressão. Avalie os fatores juntos.",
      },
      {
        heading: "4. Confirme as condições documentadas",
        body: "Use a documentação exata para confirmar fase móvel, solventes, pH, temperatura e pressão. Esses limites variam com o projeto do produto e devem ser verificados antes do desenvolvimento, da transferência ou do uso rotineiro.",
      },
      {
        heading: "5. Valide nova seleção ou transferência",
        body: "Antes de adotar uma coluna C8 em fluxo rotineiro ou validado, avalie retenção, seletividade, resolução, formato de pico e critérios de adequação com os analitos e condições reais. Semelhança de produto não prova equivalência de método.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=C8", label: "Ver listagens de colunas C8", description: "Compare registros ativos por número de peça e atributos declarados." },
      { href: "/resources/hplc-c18-column-selection-guide", label: "Ler o guia de seleção C18", description: "Consulte as diferenças de seletividade entre C8 e C18." },
      { href: "/categories/c18-columns", label: "Comparar colunas C18", description: "Avalie se a retenção C18 atende melhor ao método." },
    ],
    faq: [
      {
        question: "Quando avaliar uma fase C8?",
        answer:
          "Como opção em fase reversa quando o desenvolvimento precisa de perfil de retenção diferente do atual. O resultado deve ser confirmado experimentalmente.",
      },
      {
        question: "Todas as colunas C8 são intercambiáveis?",
        answer:
          "Não. Química de ligação, hardware, dimensões, partícula e limites do fabricante podem diferir. Compare os produtos exatos antes de substituir.",
      },
      {
        question: "Como comparar dimensões C8 para um método?",
        answer:
          "Compare comprimento, diâmetro interno, partícula e poro exatos com o método atual, o volume de injeção, a capacidade de pressão, a sensibilidade e o tempo de corrida.",
      },
      {
        question: "C8 e C18 podem ser trocadas sem trabalho de método?",
        answer:
          "Não. Mudar a fase estacionária pode alterar retenção e seletividade. A substituição deve ser avaliada com os analitos e critérios de adequação reais.",
      },
    ],
  },
  "phenyl-hplc-columns": {
    name: "Colunas HPLC fenila",
    eyebrow: "Seletividade alternativa em fase reversa",
    heading: "Colunas HPLC fenila para avaliar seletividade alternativa",
    summary:
      "Consulte as listagens atuais de colunas HPLC fenila e fenil-hexila da ROWELL e compare química, dimensões, partícula e compatibilidade com o método.",
    overview:
      "Fases do tipo fenila podem ser avaliadas quando a equipe de método considera uma opção de seletividade alternativa. A seleção deve basear-se na química exata do produto, no analito e na matriz e na documentação do fabricante, não em suposição genérica de desempenho.",
    selectionPoints: [
      "Identifique a química exata de fenila ou fenil-hexila declarada para o produto candidato.",
      "Compare dimensões e partícula com o objetivo do método e os limites de operação do instrumento.",
      "Verifique as condições documentadas do produto antes de mudar um método validado.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina a pergunta de seletividade do método",
        body: "Comece pelos analitos, matriz, fase móvel, detector e objetivo de separação. Uma fase tipo fenila pode ser avaliada quando o método exige comparação de seletividade específica, mas a escolha deve responder à necessidade real.",
      },
      {
        heading: "2. Identifique a química exata da fase",
        body: "Descrições fenila e fenil-hexila podem indicar projetos diferentes. Compare a química precisa declarada para o candidato e sua documentação antes de supor retenção ou seletividade semelhantes.",
      },
      {
        heading: "3. Fixe dimensões e partícula para o fluxo",
        body: "Revise comprimento, diâmetro interno, partícula e poro com a capacidade de pressão, o volume de injeção, a sensibilidade, o consumo e o tempo objetivo.",
      },
      {
        heading: "4. Confirme as condições na documentação exata",
        body: "Verifique fase móvel, solventes, pH, temperatura e pressão documentados antes de método novo ou transferência. Limites e hardware variam entre produtos tipo fenila e não devem ser deduzidos da categoria.",
      },
      {
        heading: "5. Verifique adequação nas condições previstas",
        body: "Avalie retenção, seletividade, resolução, formato de pico e critérios de adequação com os analitos e condições previstos. Coincidir na categoria é ponto de partida, não prova de substituição direta.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=phenyl", label: "Ver listagens de colunas fenila", description: "Compare registros ativos por número de peça e química declarada." },
      { href: "/categories/c18-columns", label: "Comparar colunas C18", description: "Contraste com C18 a diferença de seletividade buscada pela fase fenila." },
      { href: "/learning", label: "Explorar recursos de aprendizado", description: "Use-os com a documentação do fabricante ao planejar comparação de seletividade." },
    ],
    faq: [
      {
        question: "Por que considerar uma coluna HPLC fenila?",
        answer:
          "Uma fase tipo fenila pode ser avaliada quando o desenvolvimento pede opção de seletividade alternativa. A escolha depende do analito e dos dados reais do método.",
      },
      {
        question: "Fases fenila e fenil-hexila são idênticas?",
        answer:
          "Não. Química do produto e especificações do fabricante podem diferir. Revise a documentação exata antes de tratar fases como intercambiáveis.",
      },
      {
        question: "Como avaliar a mudança para coluna fenila?",
        answer:
          "Avalie retenção, seletividade, resolução e adequação com as condições reais e critérios de aceitação predefinidos.",
      },
      {
        question: "Uma coluna fenila substitui outra fase sem trabalho de método?",
        answer:
          "Não. Mudar a química da fase pode alterar retenção e seletividade. A substituição deve ser avaliada nas condições reais e com critérios de adequação.",
      },
    ],
  },
  "kinetex-hplc-columns": {
    name: "Colunas HPLC Phenomenex Kinetex",
    eyebrow: "Seleção de colunas LC core-shell Kinetex",
    heading: "Colunas HPLC Phenomenex Kinetex para avaliação de métodos",
    summary:
      "Consulte as listagens atuais de colunas Phenomenex Kinetex da ROWELL e compare fase declarada, dimensões, partícula e documentação do fabricante.",
    overview:
      "A Phenomenex descreve a família Kinetex como colunas LC core-shell com várias opções de fase estacionária. O catálogo ativo da ROWELL inclui produtos Kinetex registrados atualmente; revise cada número de peça exato e sua documentação antes de escolher fase ou planejar trabalho de método.",
    selectionPoints: [
      "Use o catálogo ativo para identificar o produto Kinetex exato e comparar fase, dimensões e partícula declaradas.",
      "Confirme compatibilidade com o instrumento, a fase móvel e o método validado antes de trocar de coluna.",
      "Trate cada fase como opção distinta de desenvolvimento em vez de supor que todas as variantes são intercambiáveis.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina o objetivo analítico antes do membro da série",
        body: "Comece pelos analitos, matriz, fase móvel, detector e objetivo de separação. Uma listagem Kinetex é ponto de partida para avaliação e não prova de que uma fase atenda a um método novo ou transferido sem ensaio.",
      },
      {
        heading: "2. Compare a química no nível do produto exato",
        body: "A família inclui várias fases. Compare a química declarada, a partícula, o poro e a documentação com a pergunta de seletividade do método. Nome de família compartilhado não estabelece retenção ou seletividade equivalentes.",
      },
      {
        heading: "3. Ajuste geometria e partícula ao fluxo",
        body: "Revise comprimento, diâmetro interno e partícula com o método atual, o volume de injeção, a sensibilidade, o consumo, o tempo objetivo e a capacidade de pressão.",
      },
      {
        heading: "4. Confirme os limites na documentação",
        body: "Use a documentação do número de peça exato para confirmar fase móvel, solventes, pH, temperatura e pressão. Não deduza limites de uma fase relacionada ou de coluna de tamanho semelhante.",
      },
      {
        heading: "5. Verifique adequação antes do uso rotineiro",
        body: "Para desenvolvimento, substituição ou transferência regulada, avalie retenção, seletividade, resolução, formato de pico e critérios de adequação nas condições reais.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=Kinetex", label: "Ver listagens atuais Kinetex", description: "Compare registros ativos por número de peça, fase e dimensões antes de solicitar cotação." },
      { href: "/categories/kinetex-pfp-columns", label: "Revisar Kinetex F5 / PFP", description: "Compare listagens PFP (USP L43) e os limites de avaliação quando a seletividade exigir." },
      { href: "/learning", label: "Explorar recursos de aprendizado", description: "Use-os com a documentação do fabricante ao enquadrar uma avaliação de método." },
    ],
    faq: [
      {
        question: "O que é a família de colunas Kinetex?",
        answer:
          "A Phenomenex descreve Kinetex como família de colunas LC core-shell com várias opções de fase. Revise a documentação exata do número de peça escolhido.",
      },
      {
        question: "Como comparar as fases Kinetex?",
        answer:
          "Parta do objetivo de seletividade do método e compare química declarada, dimensões, partícula, poro e documentação. Nome comum não torna fases intercambiáveis.",
      },
      {
        question: "Quais dimensões verificar em uma coluna Kinetex?",
        answer:
          "Compare comprimento, diâmetro interno e partícula com o método atual, o volume de injeção, a capacidade de pressão, a sensibilidade e o tempo objetivo.",
      },
      {
        question: "Uma fase Kinetex pode ser substituída diretamente?",
        answer:
          "Não. Mudar fase, geometria ou partícula pode alterar o comportamento cromatográfico. Avalie a substituição com as condições reais e os requisitos de adequação.",
      },
    ],
  },
  "agilent-poroshell-columns": {
    name: "Colunas HPLC Agilent InfinityLab Poroshell",
    eyebrow: "Seleção de colunas core-shell Poroshell",
    heading: "Colunas HPLC Agilent InfinityLab Poroshell",
    summary:
      "Explore as listagens atuais de colunas Agilent InfinityLab Poroshell da ROWELL e compare química, dimensões, partícula e compatibilidade com o método.",
    overview:
      "A Agilent descreve a família InfinityLab Poroshell 120 como colunas LC superficialmente porosas com várias químicas e tamanhos de partícula. Use o catálogo ativo para identificar as listagens atuais e depois confirme a documentação exata do produto antes de escolher uma coluna para o método.",
    selectionPoints: [
      "Compare a química e as dimensões Poroshell declaradas com o objetivo do método e a configuração existente do instrumento.",
      "Revise a documentação do fabricante para o número de peça antes de definir condições de operação.",
      "Verifique transferência ou substituição com os critérios de adequação do próprio método.",
    ],
    relatedLinks: [
      { href: "/products?search=Poroshell", label: "Ver listagens de colunas Poroshell", description: "Compare registros ativos por número de peça e especificações declaradas." },
      { href: "/categories/hplc-columns", label: "Ir à visão geral de colunas HPLC", description: "Situe as colunas core-shell na estrutura por modos." },
      { href: "/contact", label: "Solicitar cotação com contexto de método", description: "Informe número de peça e condições previstas para conferir especificações." },
    ],
    faq: [
      {
        question: "O que é a família InfinityLab Poroshell 120?",
        answer:
          "A Agilent descreve Poroshell 120 como família de colunas LC superficialmente porosas com várias químicas e partículas. As especificações dependem do número de peça exato.",
      },
      {
        question: "Produtos Poroshell servem para métodos LC diferentes?",
        answer:
          "A família inclui várias químicas, mas a adequação depende do produto escolhido, do analito, da fase móvel e dos requisitos do método.",
      },
      {
        question: "Como comparar as listagens Poroshell atuais?",
        answer:
          "Compare fase, dimensões, partícula e documentação exatas com o método existente e os limites do instrumento.",
      },
    ],
  },
  "silica-columns": {
    name: "Colunas HPLC de sílica (USP L3)",
    eyebrow: "Seleção de sílica em fase normal (USP L3)",
    heading: "Colunas HPLC de sílica para separações em fase normal e não aquosa",
    summary:
      "Compare as colunas HPLC de sílica nua registradas por poro, partícula, dimensões e limites documentados e confirme o número de peça antes de transferir um método.",
    overview:
      "A sílica nua, classificada como USP L3, é a fase estacionária clássica de fase normal. A retenção depende da adsorção de grupos polares nos silanóis, então a força de eluição cresce com a polaridade da fase móvel e a ordem de solventes é aproximadamente o inverso da fase reversa. Água em traços é modificador forte: desativa silanóis e desloca a retenção, por isso esses métodos especificam qualidade de solvente e volume de equilíbrio, não só proporção. A sílica nua é usada para classes de lipídeos, tocoferóis e vitaminas, isômeros cis/trans e posicionais; também pode operar em condições não aquosas. No catálogo, os produtos diferem em poro, partícula, área superficial, tratamento, hardware e limites, então o nome da química é ponto de partida e não declaração de intercambialidade.",
    selectionPoints: [
      "Confirme que o método depende de adsorção em fase normal e não de retenção em reversa ou HILIC; ordem de solventes, diluente e equilíbrio diferem entre modos.",
      "Controle explicitamente a água da fase móvel: pequenas quantidades mudam a atividade da sílica e deslocam a retenção entre corridas ou lotes.",
      "Compare poro com tamanho do analito, partícula com capacidade de pressão e diâmetro interno e comprimento com sensibilidade, injeção e tempo.",
      "Verifique pH, compatibilidade de solventes, temperatura e pressão documentados para o número de peça; a sílica nua tolera menos pH alto que uma fase ligada.",
      "Trate mudança de lote, marca ou tratamento superficial como variável do método que exige avaliação própria.",
    ],
    selectionFramework: [
      {
        heading: "1. Formule o problema em termos de fase normal",
        body: "Descreva as classes de polaridade dos analitos, a matriz, o modo de detecção e o problema de seletividade. Um método com sílica nua é escolhido porque se precisa de seletividade por adsorção, então anote o que a fase reversa ou HILIC não resolveu.",
      },
      {
        heading: "2. Fixe o sistema de solventes e a água",
        body: "Escolha o solvente base apolar e o modificador de polaridade e defina teor de água e volume de equilíbrio. Métodos isocráticos pré-misturados e em gradiente impõem exigências diferentes, e a umidade do ambiente pode mover a retenção se o reservatório não for controlado.",
      },
      {
        heading: "3. Compare atividade e atributos do suporte",
        body: "Área superficial, poro, partícula e tratamento documentado influem em atividade e carga. Sílica de linhas diferentes não é automaticamente intercambiável, então compare atributos e orientação do fabricante, não só o nome.",
      },
      {
        heading: "4. Ajuste geometria e partícula ao instrumento",
        body: "Diâmetro interno e comprimento fixam sensibilidade, injeção, consumo e tempo, enquanto partículas menores elevam eficiência e contrapressão. Compare com bomba, detector e limites de pressão documentados antes de transferir.",
      },
      {
        heading: "5. Verifique equilíbrio e critérios de transferência",
        body: "Antes do uso rotineiro, confirme estabilidade de tempo de retenção e formato de pico em injeções repetidas, brancos limpos e volume de equilíbrio suficiente. Avalie os critérios de adequação com o número de peça e sua documentação.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Comparar alternativa em fase reversa", description: "Revise C18 quando o método tolerar fase móvel aquosa e retenção hidrofóbica." },
      { href: "/categories/hilic-hplc-columns", label: "Comparar HILIC para analitos polares", description: "Considere fase polar ligada quando forem necessárias fases móveis com alto teor orgânico." },
      { href: "/categories/guard-columns", label: "Revisar opções de guarda", description: "Proteja a coluna de sílica e confirme o formato de guarda." },
      { href: "/resources/syringe-filter-membrane-selection-hplc-ptfe-nylon-rc", label: "Revisar preparação e filtração", description: "Use o recurso registrado ao planejar o fluxo antes de injeção em fase normal." },
    ],
    faq: [
      {
        question: "O que é uma coluna USP L3?",
        answer:
          "USP L3 designa sílica porosa, o suporte sem ligação usado em cromatografia de adsorção em fase normal. A retenção depende da superfície e da polaridade da fase móvel, não de cadeia alquílica.",
      },
      {
        question: "Sílica nua pode ser usada com fase móvel aquosa?",
        answer:
          "A sílica nua normalmente opera com fases apolares e modificador polar limitado. Se for necessária fase rica em água, avalie fase ligada ou opção HILIC e confirme a compatibilidade documentada.",
      },
      {
        question: "Por que a retenção deriva em sílica?",
        answer:
          "A atividade muda ao adsorver ou perder água e modificadores, então a retenção pode derivar até o estado estacionário. Controle a água, respeite o volume de equilíbrio e confirme estabilidade.",
      },
      {
        question: "É preciso reavaliar o método ao trocar de marca de sílica?",
        answer:
          "Sim. Área superficial, estrutura de poro, partícula e tratamento podem diferir e alterar retenção e seletividade. Trate a troca como variável do método.",
      },
    ],
  },
  "pfp-columns": {
    name: "Colunas HPLC PFP (USP L43)",
    eyebrow: "Seleção de fase pentafluorofenila (USP L43)",
    heading: "Colunas HPLC PFP para seletividade alternativa em métodos de fase reversa",
    summary:
      "Compare colunas de pentafluorofenila (PFP, USP L43) registradas por partícula, poro, dimensões e limites quando um método C18 precisa de outra seletividade.",
    overview:
      "O pentafluorofenilo, classificado como USP L43, combina anel aromático hidrofóbico com substituição de flúor fortemente atraente de elétrons. O resultado é uma fase de reversa que também atua em interações pi-pi, dipolo e forma, podendo separar misturas que coeluem em C18 ou C8: compostos halogenados, isômeros posicionais, ácidos e bases aromáticos e alguns analitos polares. A retenção de compostos puramente hidrofóbicos costuma ser menor que em C18, e a fase pode ser usada em fases móveis com alto teor orgânico e tamponadas dentro da faixa de pH documentada. PFP é ferramenta de seletividade e não substituto direto, porque mudar a química altera a ordem de eluição além da retenção. As listagens atuais são dominadas pela série YMC-Triart PFP em 120 Å e 1,9 µm de diâmetro estreito.",
    selectionPoints: [
      "Estabeleça qual problema de seletividade o método atual tem, para escolher a fase alternativa por uma lacuna definida e não como troca geral.",
      "Compare partícula, poro, diâmetro interno e comprimento com o método, os limites de pressão e o tempo de gradiente disponível.",
      "Verifique se a faixa documentada de pH e solventes cobre a fase móvel tamponada ou com alto teor orgânico necessária.",
      "Trate qualquer mudança de química como etapa de desenvolvimento e reavalie retenção, seletividade, resolução e adequação.",
      "Use o número de peça exato ao revisar a documentação, porque a seletividade difere entre colunas e marcas na mesma classe USP.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina a lacuna de seletividade do método atual",
        body: "Registre os analitos que coeluem ou a resolução que falha, com fase móvel, modo de detecção e matriz. Uma avaliação PFP se justifica por problema concreto de separação, então descreva-o antes de comparar produtos.",
      },
      {
        heading: "2. Decida o ponto de partida da fase móvel",
        body: "Fases PFP são usadas em condições com alto teor orgânico e tamponadas. Escolha composição inicial que reflita a ionização do analito e os requisitos de detecção e confirme limites documentados de pH e solventes.",
      },
      {
        heading: "3. Compare fase, partícula e poro em conjunto",
        body: "A seletividade alternativa vem da química ligada, mas partícula e poro determinam eficiência, pressão e acesso à superfície. Compare os atributos como conjunto e mantenha geometria próxima do método existente quando pressão ou injeção limitarem.",
      },
      {
        heading: "4. Avalie a mudança no método real",
        body: "Rode os analitos e a matriz previstos na coluna candidata e compare retenção, seletividade, resolução e formato de pico com o método de referência. Classe USP documentada não estabelece equivalência.",
      },
      {
        heading: "5. Confirme limites e adequação antes do uso",
        body: "Antes de adotar a coluna, verifique limites de pressão, temperatura e pH, requisito de equilíbrio e critérios de adequação nas condições planejadas. Registre a comparação.",
      },
    ],
    relatedLinks: [
      { href: "/categories/kinetex-pfp-columns", label: "Comparar Phenomenex Kinetex F5 / PFP", description: "Revise a listagem PFP de marca quando a avaliação Kinetex F5 for o ponto de partida." },
      { href: "/categories/phenyl-hplc-columns", label: "Comparar fases fenila", description: "Considere fenila quando for necessária seletividade aromática com hidrofobicidade distinta." },
      { href: "/categories/c18-columns", label: "Voltar ao método de referência C18", description: "Compare a seletividade de referência antes de avaliar uma fase alternativa." },
      { href: "/categories/guard-columns", label: "Revisar opções de guarda", description: "Proteja a coluna PFP e confirme o formato de guarda." },
    ],
    faq: [
      {
        question: "O que é uma coluna USP L43?",
        answer:
          "USP L43 designa fase estacionária de pentafluorofenila. É usada em LC de fase reversa e fornece interações aromáticas, de dipolo e de forma além da retenção hidrofóbica.",
      },
      {
        question: "Como PFP difere de uma coluna fenila?",
        answer:
          "Ambas contêm anel aromático, mas a substituição de flúor da PFP muda a densidade eletrônica e produz outra seletividade. Compare as duas químicas no conjunto real de analitos.",
      },
      {
        question: "PFP substitui C18 sem trabalho de método?",
        answer:
          "Não. Mudar a química pode alterar a ordem de eluição além da retenção. A substituição deve ser avaliada nas condições reais e com critérios de adequação.",
      },
      {
        question: "Quais analitos são avaliados em PFP?",
        answer:
          "Compostos halogenados, isômeros posicionais, ácidos e bases aromáticos e analitos polares são candidatos quando um método C18 não resolve a mistura.",
      },
    ],
  },
  "cyano-columns": {
    name: "Colunas HPLC ciano (CN) (USP L10)",
    eyebrow: "Seleção de fase nitrila (USP L10)",
    heading: "Colunas HPLC ciano para separações fracas em reversa e em fase normal",
    summary:
      "Compare colunas ciano (nitrila, USP L10) e sorventes CN registrados por formato, dimensões, partícula e limites documentados antes de escolher um número de peça.",
    overview:
      "O cianopropilo, classificado como USP L10, é fase de cadeia curta com baixa hidrofobicidade. Em fase reversa retém fracamente, o que é útil quando C18 ou C8 retêm demais um composto hidrofóbico ou quando se busca separação rápida com baixo teor orgânico. Em fase normal atua como fase moderadamente polar, menos adsorvente que a sílica nua, com seletividade diferente para compostos polares e básicos. Por ser ligada, sua faixa de solventes é mais ampla que a de suporte sem ligação, embora os limites de pH do suporte se apliquem. A química ciano também é usada como sorvente de SPE para limpar extratos polares, então os registros podem incluir colunas e cartuchos CN.",
    selectionPoints: [
      "Decida primeiro se o método precisa de separação fraca em reversa ou de fase normal; a mesma fase serve às duas, mas solventes e equilíbrio diferem.",
      "Compare dimensões e partícula com o método, porque separações ciano costumam ser gradientes curtos e rápidos em que volume morto e pressão importam.",
      "Confirme o formato antes de comparar registros: coluna analítica, guarda e cartucho de SPE têm atributos distintos.",
      "Verifique pH, solventes e temperatura documentados para o número de peça em vez de supor faixa comum entre fases nitrila.",
      "Trate a mudança de C18 para CN, ou entre produtos CN, como mudança de seletividade que exige avaliação.",
    ],
    selectionFramework: [
      {
        heading: "1. Escolha o modo que o método realmente precisa",
        body: "Indique se a separação depende de retenção hidrofóbica fraca, de adsorção em fase normal ou de mecanismo misto. Polaridade da fase móvel, diluente e equilíbrio derivam dessa decisão.",
      },
      {
        heading: "2. Compare a retenção com o método de referência",
        body: "Fases nitrila costumam reter menos que uma C18 de geometria comparável. Verifique se a retenção basta e se o diluente ainda é compatível, porque retenção fraca torna os efeitos do solvente de injeção mais visíveis.",
      },
      {
        heading: "3. Separe registros de coluna e de sorvente",
        body: "Uma coluna ciano é comparada por fase, dimensões, partícula e poro, enquanto um cartucho CN de SPE é comparado por massa de sorvente, volume de reservatório e formato.",
      },
      {
        heading: "4. Ajuste geometria e partícula ao fluxo",
        body: "Diâmetro interno, comprimento e partícula fixam sensibilidade, tempo e contrapressão. Colunas curtas de diâmetro estreito são comuns em métodos ciano rápidos, mas devem respeitar a capacidade de pressão e o volume de injeção.",
      },
      {
        heading: "5. Verifique limites e adequação antes do uso",
        body: "Confirme pH, temperatura e faixa de solventes do produto exato e avalie retenção, seletividade e adequação nas condições previstas. Um método estável em uma linha não prova comportamento igual em outra fase nitrila.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Comparar com referência C18", description: "Revise a retenção C18 quando um método ciano não retém o suficiente." },
      { href: "/categories/silica-columns", label: "Comparar opção de sílica em fase normal", description: "Considere sílica nua quando for necessária maior seletividade por adsorção." },
      { href: "/categories/spe-cartridges", label: "Revisar formatos de limpeza com CN", description: "Compare cartuchos CN quando a química ciano for destinada à limpeza." },
      { href: "/categories/guard-columns", label: "Revisar opções de guarda", description: "Proteja a coluna ciano e confirme o formato." },
    ],
    faq: [
      {
        question: "O que é uma coluna USP L10?",
        answer:
          "USP L10 designa fase estacionária de nitrila ou cianopropila. É fase ligada de baixa hidrofobicidade usada em separações de fase reversa e fase normal.",
      },
      {
        question: "A coluna ciano é de fase reversa ou normal?",
        answer:
          "Ambos os modos são usados. Em reversa retém fracamente e em fase normal atua como fase polar moderada. O modo determina o sistema de solventes.",
      },
      {
        question: "Por que as listagens ciano incluem cartuchos?",
        answer:
          "Sorventes nitrila também são usados em extração em fase sólida para limpar extratos polares. O cartucho é especificado por massa e formato.",
      },
      {
        question: "Uma coluna ciano substitui uma C18?",
        answer:
          "Não sem avaliação. Retenção e seletividade diferem, então a substituição deve ser testada com os analitos, a fase móvel e os critérios reais.",
      },
    ],
  },
  "amino-columns": {
    name: "Colunas HPLC amino (NH2) (USP L8)",
    eyebrow: "Seleção de fase aminopropila (USP L8)",
    heading: "Colunas HPLC amino para carboidratos e troca aniônica fraca",
    summary:
      "Compare colunas amino (NH2, USP L8) e sorventes NH2 registrados por formato, dimensões e limites documentados, e revise o equilíbrio que a fase exige.",
    overview:
      "A sílica aminopropila, classificada como USP L8, reúne função fraca de troca aniônica e função polar de fase normal na mesma química. Com fase móvel de alto teor orgânico e pouca água separa carboidratos, polióis e outros analitos polares em modo normal ou tipo HILIC; em pH ácido controlado a amina protonada atua como trocador aniônico fraco. A fase é sensível ao equilíbrio: retenção e linha de base dependem do teor de água e de a superfície amínica atingir estado estacionário, por isso os métodos especificam volume de equilíbrio e teor de água. Açúcares redutores podem reagir com grupos aminopropila, motivo pelo qual se monitoram deriva e formato de pico. Fases amino também são sorventes NH2 de SPE, então os registros podem incluir colunas e cartuchos.",
    selectionPoints: [
      "Confirme se o método precisa de carboidratos em modo de alto teor orgânico ou de troca aniônica fraca em pH controlado; os modos usam fases móveis e equilíbrio distintos.",
      "Preveja o equilíbrio mais longo da fase amino e defina o volume no método em vez de supor número fixo de volumes de coluna.",
      "Compare dimensões e partícula com o tempo e a pressão previstos, já que métodos de carboidratos costumam operar em temperatura elevada e vazão baixa.",
      "Verifique formato e massa ou dimensões do leito antes de comparar registros, porque cartuchos e colunas NH2 têm especificações distintas.",
      "Revise pH, temperatura e solventes documentados e qualquer nota sobre açúcares redutores ou bases de Schiff.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina a classe de analito e o mecanismo",
        body: "Registre se os analitos são mono ou dissacarídeos, polióis, aminas ou outros polares e decida de qual mecanismo o método depende. Carboidratos em alto teor orgânico e troca aniônica fraca em pH controlado são métodos distintos sobre a mesma química.",
      },
      {
        heading: "2. Fixe a fase móvel e a água",
        body: "Ajuste relação orgânico-água, tampão ou sal e temperatura da coluna, e declare o volume de equilíbrio. Fases amino equilibram devagar e um método que não prevê isso mostra retenção derivada e linha de base instável.",
      },
      {
        heading: "3. Compare atributos do suporte e dimensões",
        body: "Poro, partícula, área superficial e carga de fase influem em retenção e eficiência, enquanto diâmetro interno e comprimento fixam sensibilidade e tempo.",
      },
      {
        heading: "4. Mantenha separadas as comparações de coluna e cartucho",
        body: "Coluna NH2 é comparada por fase, dimensões e partícula; cartucho NH2 de SPE por massa, volume de reservatório e formato. Um registro não serve para julgar o outro.",
      },
      {
        heading: "5. Verifique estabilidade e adequação no método",
        body: "Antes do uso rotineiro, confirme estabilidade de retenção, formato de pico, linha de base, brancos e carryover. Em carboidratos, revise açúcares redutores e critérios de adequação definidos pelo laboratório.",
      },
    ],
    relatedLinks: [
      { href: "/categories/hilic-hplc-columns", label: "Comparar alternativa HILIC", description: "Revise fases HILIC ligadas quando for necessário método de alto teor orgânico mais estável." },
      { href: "/categories/silica-columns", label: "Comparar sílica nua para fase normal", description: "Considere sílica sem ligação quando for necessária maior seletividade por adsorção." },
      { href: "/categories/spe-cartridges", label: "Revisar formatos de limpeza NH2", description: "Compare cartuchos NH2 quando a química amina for para limpeza." },
      { href: "/resources/syringe-filter-membrane-selection-hplc-ptfe-nylon-rc", label: "Revisar preparação e filtração", description: "Use ao planejar o manuseio antes de injetar carboidratos." },
    ],
    faq: [
      {
        question: "O que é uma coluna USP L8?",
        answer:
          "USP L8 designa fase estacionária de aminopropila. Fornece troca aniônica fraca e retenção polar de fase normal conforme fase móvel e pH.",
      },
      {
        question: "Por que colunas amino precisam de equilíbrio longo?",
        answer:
          "A retenção depende do teor de água e de a superfície amínica atingir estado estacionário, o que pode levar mais tempo que uma fase alquílica. Defina o volume e confirme estabilidade.",
      },
      {
        question: "Colunas amino servem só para carboidratos?",
        answer:
          "Não. Carboidratos em alto teor orgânico são uso comum, mas a amina protonada também atua como trocador aniônico fraco em pH controlado.",
      },
      {
        question: "Por que as listagens amino incluem cartuchos de SPE?",
        answer:
          "Sorventes aminopropila também limpam compostos polares. Cartuchos são especificados por massa e formato, então confirme o tipo de registro.",
      },
    ],
  },
  "c4-columns": {
    name: "Colunas HPLC C4 (butila) (USP L26)",
    eyebrow: "Seleção de fase butila (USP L26)",
    heading: "Colunas HPLC C4 para proteínas, peptídeos e biopolímeros hidrofóbicos",
    summary:
      "Compare colunas C4 (butila, USP L26) registradas por poro, partícula, dimensões e limites documentados para trabalho em reversa com proteínas e peptídeos.",
    overview:
      "A butila, classificada como USP L26, é a mais curta das cadeias alquílicas usuais em fase reversa. Sua menor hidrofobicidade faz proteínas e peptídeos eluírem geralmente em menor concentração orgânica que em C8 ou C18, o que pode melhorar a recuperação de proteínas muito hidrofóbicas e reduzir a carga orgânica. Trabalho C4 com biopolímeros costuma unir a química a suporte de poro largo, porque o poro deve permitir que o analito alcance a superfície ligada; depois, partícula, temperatura e reagente de par iônico moldam formato de pico e recuperação. Em macromoléculas, poro e reprodutibilidade entre lotes importam tanto quanto a carga de carbono. Há poucos registros C4 no catálogo, o que torna especialmente importante confirmar número de peça, poro e dimensões.",
    selectionPoints: [
      "Confirme que os analitos são grandes ou hidrofóbicos o suficiente para justificar cadeia curta; em moléculas pequenas C4 retém pouco.",
      "Ajuste o poro ao tamanho do analito e confirme que o suporte é destinado a trabalho macromolecular.",
      "Compare partícula, diâmetro interno e comprimento com o limite de pressão e o tempo de gradiente disponível.",
      "Revise pH, temperatura e limites de solventes e as condições de par iônico do método para o número de peça exato.",
      "Trate a mudança de C4 para C18 ou C8 como mudança de seletividade e recuperação que exige avaliação.",
    ],
    selectionFramework: [
      {
        heading: "1. Caracterize o biopolímero e sua hidrofobicidade",
        body: "Registre tamanho, tendência de agregação, hidrofobicidade e modo de detecção. A fase C4 é escolhida porque o analito é retido demais ou recuperado mal em cadeia mais longa, então declare esse problema antes de comparar.",
      },
      {
        heading: "2. Ajuste o poro à molécula",
        body: "O poro deve permitir acesso à superfície ligada; suporte para moléculas pequenas pode excluir ou restringir estericamente uma proteína. Compare o poro registrado com as dimensões do analito e confirme o uso previsto.",
      },
      {
        heading: "3. Fixe gradiente, temperatura e par iônico",
        body: "Separações de proteínas e peptídeos são sensíveis à inclinação do gradiente, à temperatura e ao reagente de par iônico. Fixe essas condições antes de comparar colunas.",
      },
      {
        heading: "4. Ajuste geometria e partícula ao instrumento",
        body: "Diâmetro interno e comprimento fixam carga, sensibilidade e tempo, enquanto partícula determina eficiência e contrapressão. Compare com a bomba e os limites documentados.",
      },
      {
        heading: "5. Verifique recuperação e adequação antes do uso",
        body: "Antes de adotar a coluna, avalie recuperação, formato de pico, carryover e repetibilidade com amostras representativas. Confirme os limites documentados e registre a comparação.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Comparar o método de referência C18", description: "Revise C18 quando o analito não for muito hidrofóbico ou for preciso aumentar a retenção." },
      { href: "/categories/pfp-columns", label: "Considerar fase de seletividade alternativa", description: "Revise PFP quando o problema for de seletividade e não de retenção hidrofóbica." },
      { href: "/categories/guard-columns", label: "Revisar opções de guarda", description: "Proteja a coluna C4 e confirme o formato de guarda." },
      { href: "/contact", label: "Solicitar cotação com contexto de método", description: "Informe analito, requisito de poro e gradiente previsto para revisar o número de peça." },
    ],
    faq: [
      {
        question: "O que é uma coluna USP L26?",
        answer:
          "USP L26 designa fase estacionária de butila, a mais curta das cadeias alquílicas usuais. Sua menor hidrofobicidade costuma dar retenção mais fraca que C8 ou C18.",
      },
      {
        question: "Por que usar C4 em vez de C18 para proteínas?",
        answer:
          "Cadeia mais curta é menos hidrofóbica, então proteínas e peptídeos muito hidrofóbicos eluem em menor teor orgânico, o que pode melhorar a recuperação. A adequação deve ser confirmada experimentalmente.",
      },
      {
        question: "O poro importa em uma coluna C4?",
        answer:
          "Sim. O poro deve ser grande o suficiente para o analito alcançar a superfície ligada, por isso trabalho macromolecular usa poro largo. Confirme poro e uso previsto.",
      },
      {
        question: "C4 é adequada para moléculas pequenas?",
        answer:
          "Normalmente retém pouco. Para moléculas pequenas compara-se C8 ou C18, salvo quando se busca baixa hidrofobicidade de propósito.",
      },
    ],
  },
  "spe-cartridges": {
    name: "Cartuchos de SPE",
    eyebrow: "Seleção de extração em fase sólida",
    heading: "Cartuchos de SPE para limpeza e concentração direcionadas",
    summary:
      "Escolha cartuchos de SPE considerando química do analito, matriz, objetivo de limpeza, seletividade do sorvente e estratégia de eluição.",
    overview:
      "A extração em fase sólida pode reduzir interferência da matriz, concentrar analitos e preparar amostras antes da análise cromatográfica. Um processo confiável começa por definir propriedades do analito e matriz e depois escolhe mecanismo de sorvente e fluxo que sustente as etapas previstas de retenção, lavagem e eluição. A adequação deve ser demonstrada com amostras representativas e controles de recuperação.",
    selectionPoints: [
      "Defina analitos, matriz, faixa de concentração e limpeza necessária antes de escolher a química do sorvente.",
      "Compare massa de sorvente e formato do cartucho com a carga esperada e o volume de carregamento previsto.",
      "Valide condicionamento, carregamento, lavagem e eluição com dados de recuperação e efeito matriz do método real.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina analito, matriz e objetivo",
        body: "Comece pela polaridade, ionização, faixa de concentração e constituintes da matriz. Declare se o fluxo precisa de concentração, remoção de interferência específica, fracionamento ou limpeza ampla.",
      },
      {
        heading: "2. Ajuste o mecanismo ao plano de retenção",
        body: "Compare mecanismos de fase reversa, fase normal, troca iônica ou modo misto com o analito e a matriz. A escolha depende da amostra e do método reais: nome de família não prova retenção suficiente.",
      },
      {
        heading: "3. Fixe formato e massa de sorvente pela carga",
        body: "Avalie massa do leito, formato do reservatório e volume de carga com a concentração do analito e a carga de matriz. Confirme formato e número de peça antes de especificar o fluxo.",
      },
      {
        heading: "4. Construa condicionamento, carga, lavagem e eluição",
        body: "Um fluxo de SPE é uma sequência dessas etapas. Escolha solventes e volumes conforme analito, matriz e documentação exata do sorvente, e teste recuperação com amostras representativas.",
      },
      {
        heading: "5. Verifique recuperação e efeito matriz",
        body: "Antes de adotar o cartucho, avalie recuperação, repetibilidade, brancos e efeito matriz. Critérios de validação devem ser definidos pelo laboratório e não deduzidos de categoria genérica.",
      },
    ],
    relatedLinks: [
      { href: "/resources/spe-sorbent-selection-guide-reversed-phase-ion-exchange-mixed-mode", label: "Comparar SPE e extração líquido-líquido", description: "Use o guia existente para enquadrar opções de preparação antes de escolher o cartucho." },
      { href: "/resources/syringe-filter-membrane-selection-hplc-ptfe-nylon-rc", label: "Revisar guia de filtração", description: "Use o recurso ao planejar o fluxo em torno de uma etapa de SPE." },
    ],
    faq: [
      {
        question: "Como escolho um sorvente de SPE?",
        answer:
          "Comece pela polaridade do analito, sua ionização e a composição da matriz. Compare fase reversa, fase normal, troca iônica e modo misto com o mecanismo previsto.",
      },
      {
        question: "Um cartucho serve para qualquer amostra?",
        answer:
          "Não. A seleção e as condições devem ser avaliadas com a matriz e os analitos reais, porque a composição da matriz afeta retenção e recuperação.",
      },
      {
        question: "O que verificar após escolher o cartucho?",
        answer:
          "Confirme recuperação, precisão, efeito matriz e brancos nas etapas planejadas antes do uso rotineiro.",
      },
      {
        question: "Como comparar a massa do leito?",
        answer:
          "Compare massa e formato com a carga esperada, o volume de carga, a concentração do analito e a carga de matriz. Confirme capacidade e manuseio.",
      },
    ],
  },
  "diol-columns": {
    name: "Colunas HPLC diol",
    eyebrow: "Seleção de fase polar neutra",
    heading: "Colunas HPLC diol para separações em fase normal e normal aquosa",
    summary:
      "Revise os fatores de seleção das fases diol (diol vicinal), incluindo nível de adsorção, faixa de solventes e equilíbrio, antes de comparar um número de peça.",
    overview:
      "Uma fase diol leva grupos diol vicinais em suporte ligado, o que a torna fase estacionária neutra e fracamente polar: não tem função carregada nem de troca iônica e adsorve menos que a sílica nua ou uma fase amino. Essa combinação é útil quando um método em fase normal precisa reter menos compostos muito polares ou quando os analitos são sensíveis a superfícies mais adsorventes. Colunas diol também são usadas em fase normal aquosa e condições tipo HILIC, em que uma pequena fração de água em fase móvel de alto teor orgânico impulsiona a retenção. Por ser neutra, a retenção depende de ligações de hidrogênio e polaridade mais que de carga, mas a faixa de pH do suporte ainda limita a fase móvel. Atualmente não há registros ativos nesta subfamília.",
    selectionPoints: [
      "Confirme se o método precisa de fase polar neutra em vez de sílica ou amino, porque as três diferem em adsorção e resposta à água.",
      "Compare poro, partícula e dimensões com os analitos e o limite de pressão antes de uma transferência.",
      "Verifique pH e faixa de solventes documentados para o número de peça; uma fase neutra remove efeitos de carga, não os limites do suporte.",
      "Trate o teor de água da fase móvel de alto teor orgânico como variável controlada, porque impulsiona a retenção.",
    ],
    selectionFramework: [
      {
        heading: "1. Decida se uma fase polar neutra é a ferramenta certa",
        body: "Indique analitos, polaridade e caráter ácido-base e decida se a separação precisa de adsorção, partição ou mecanismo misto. A fase diol é candidata quando sílica ou amino adsorvem demais ou introduzem interações de carga indesejadas.",
      },
      {
        heading: "2. Fixe o sistema de solventes e a água",
        body: "Escolha solvente base, modificador de polaridade e fração de água e defina o volume de equilíbrio. Fases diol equilibram mais rápido que sílica nua em muitos métodos, mas a retenção ainda depende da água retida na superfície.",
      },
      {
        heading: "3. Compare atributos do suporte e geometria",
        body: "Poro, partícula, cobertura de ligação e endcapping moldam retenção, eficiência e carga, enquanto diâmetro interno e comprimento fixam sensibilidade e tempo.",
      },
      {
        heading: "4. Confirme limites e adequação",
        body: "Antes do uso rotineiro, revise pH, temperatura, pressão e faixa de solventes documentados e avalie retenção, formato de pico e adequação nas condições previstas.",
      },
    ],
    relatedLinks: [
      { href: "/categories/silica-columns", label: "Comparar sílica nua para fase normal", description: "Revise a opção de adsorção mais forte quando o diol não retém o suficiente." },
      { href: "/categories/amino-columns", label: "Comparar uma fase amino", description: "Considere aminopropila quando for necessária troca aniônica fraca ou retenção de carboidratos." },
      { href: "/categories/hilic-hplc-columns", label: "Comparar fases HILIC", description: "Revise opções HILIC ligadas para analitos polares em fase móvel de alto teor orgânico." },
      { href: "/categories/hplc-columns", label: "Ver o catálogo atual de colunas HPLC", description: "Compare registros realmente listados antes de especificar um número de peça diol." },
    ],
    faq: [
      {
        question: "O que é uma fase HPLC diol?",
        answer:
          "Uma fase ligada com grupos diol vicinais. É neutra e fracamente polar e é usada em separações de fase normal e normal aquosa.",
      },
      {
        question: "Por que escolher diol em vez de sílica?",
        answer:
          "Adsorve menos que a sílica nua e não tem carga, o que pode servir a analitos polares retidos em excesso ou degradados em superfícies mais adsorventes. A escolha deve ser verificada com o método real.",
      },
      {
        question: "Colunas diol são usadas em modo HILIC?",
        answer:
          "Podem ser, com fase móvel de alto teor orgânico e pequena fração de água. Confirme o modo previsto e a faixa de solventes antes de transferir um método.",
      },
    ],
  },
  "c30-columns": {
    name: "Colunas HPLC C30",
    eyebrow: "Seleção de fase alquílica de cadeia longa",
    heading: "Colunas HPLC C30 para compostos muito hidrofóbicos e separação de isômeros",
    summary:
      "Revise os fatores de seleção das fases C30 (triacontila), incluindo consumo de solvente orgânico, seletividade de forma, controle de temperatura e tempo de corrida.",
    overview:
      "Uma fase C30 leva cadeia alquílica de trinta carbonos, a mais longa das químicas usuais em reversa e, portanto, a mais hidrofóbica. A retenção é tão forte que os métodos costumam operar com alto teor orgânico, às vezes 100 % de metanol, acetonitrila ou acetona, e os tempos são maiores que em C18. A cadeia longa também produz seletividade de forma: é usada para isômeros de carotenoides, vitaminas A, D e E, tocoferóis e tocotrienóis e lipídeos ou terpenoides em que importa a ordem cis/trans e posicional. Como a retenção é muito hidrofóbica, a temperatura da coluna é variável real e o solvente orgânico muda a seletividade tanto quanto a força de eluição. Atualmente não há registros ativos nesta subfamília.",
    selectionPoints: [
      "Confirme que a separação realmente precisa de C30; se uma C18 já resolve a mistura, a cadeia longa sobretudo acrescenta tempo e consumo.",
      "Preveja alto teor orgânico e trate a escolha de solvente como variável de seletividade, não só de força de eluição.",
      "Controle explicitamente a temperatura da coluna, porque retenção e seletividade de isômeros respondem a ela.",
      "Verifique solventes, temperatura e pH documentados para o número de peça antes de uma transferência.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina o problema de hidrofobicidade e isômeros",
        body: "Registre classe de analito, faixa de logP e os isômeros a resolver. Uma avaliação C30 se justifica quando são necessárias retenção hidrofóbica e seletividade de forma ao mesmo tempo.",
      },
      {
        heading: "2. Escolha o solvente orgânico pela seletividade",
        body: "Metanol, acetonitrila e acetona dão seletividade diferente em cadeia longa. Compare candidatos com a ordem de isômeros requerida e o modo de detecção e confirme que o solvente está na faixa documentada.",
      },
      {
        heading: "3. Fixe temperatura e gradiente antes de comparar",
        body: "Ajuste primeiro temperatura e programa de gradiente, para que diferenças entre produtos C30 venham da fase e não do método.",
      },
      {
        heading: "4. Ajuste geometria e partícula ao sistema",
        body: "Fases móveis com alto teor orgânico são viscosas e geram mais contrapressão, então compare partícula, diâmetro interno e comprimento com a bomba e os limites de pressão.",
      },
      {
        heading: "5. Verifique resolução e adequação",
        body: "Antes do uso rotineiro, avalie retenção, resolução de isômeros, formato de pico e critérios de adequação com a amostra real. Confirme os limites do número de peça.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Comparar o método de referência C18", description: "Revise primeiro C18 quando a separação de isômeros já possa ser obtida em fase alquílica padrão." },
      { href: "/categories/phenyl-hplc-columns", label: "Comparar fases fenila", description: "Considere seletividade aromática quando o problema for de forma ou interação pi." },
      { href: "/categories/hplc-columns", label: "Ver o catálogo atual de colunas HPLC", description: "Compare registros realmente listados antes de especificar um número de peça C30." },
    ],
    faq: [
      {
        question: "Para que serve uma coluna HPLC C30?",
        answer:
          "Para compostos muito hidrofóbicos e separações de isômeros em que a cadeia longa fornece seletividade de forma, como carotenoides, vitaminas lipossolúveis e lipídeos relacionados.",
      },
      {
        question: "Por que um método C30 consome tanto solvente orgânico?",
        answer:
          "É a química alquílica mais hidrofóbica, então os analitos são retidos com força e eluem com fração orgânica alta. O solvente também muda a seletividade.",
      },
      {
        question: "C30 é intercambiável com C18?",
        answer:
          "Não. Retenção, seletividade e tempo diferem substancialmente. A substituição deve ser avaliada com os analitos, a temperatura, os solventes e os critérios de adequação.",
      },
    ],
  },
  "other-columns": {
    name: "Outras colunas HPLC",
    eyebrow: "Registros fora das famílias nomeadas",
    heading: "Outras colunas HPLC: localizar registros fora das famílias de fase nomeadas",
    summary:
      "Entenda o que contém o grupo restante de colunas HPLC, como identificar uma fase não arquivada em família nomeada e quais atributos confirmar antes de pedir.",
    overview:
      "Este grupo reúne registros de colunas HPLC que o catálogo não arquivou em família de fase estacionária nomeada. Costuma conter fases de modo misto e especiais, colunas descritas apenas por série ou aplicação e registros cuja química ainda não foi classificada. Por isso é auxílio de busca e não uma química: dois registros aqui podem não compartilhar nada além de não terem família atribuída. A abordagem prática é identificar o número de peça exato, ler a documentação do fabricante para fase declarada, classificação USP e limites, e só então comparar com uma página de família. Quando um registro pode ser atribuído a C18, C8, fenila, HILIC, sílica ou ciano, essa página é o melhor ponto de comparação. Atualmente não há registros ativos neste grupo.",
    selectionPoints: [
      "Identifique o número de peça e a fase declarada pelo fabricante antes de concluir algo pelo grupo em que está.",
      "Verifique a letra de classificação USP, se documentada, e use a página de família correspondente.",
      "Confirme dimensões, partícula, poro e os limites documentados de pH, solventes e pressão para esse número de peça.",
      "Trate um registro do grupo como não classificado até confirmar a fase; não deduza a química do rótulo da categoria.",
    ],
    selectionFramework: [
      {
        heading: "1. Comece pelo número de peça, não pela categoria",
        body: "Busque no catálogo por número de peça ou marca e leia a descrição de fase. Um registro deste grupo não traz orientação de família, então o número de peça é a única âncora confiável.",
      },
      {
        heading: "2. Atribua a fase antes de comparar",
        body: "Alinhe a fase documentada a uma família nomeada — C18, C8, fenila, PFP, HILIC, sílica, ciano, amino, diol ou C30 — e use essa página. Se for realmente de modo misto ou especial, a documentação do fabricante é a única base dos limites.",
      },
      {
        heading: "3. Confirme os atributos que permitem transferir",
        body: "Reúna dimensões, partícula, poro, hardware e limites e compare com o método e o instrumento. Um atributo faltante é motivo para perguntar antes de pedir.",
      },
      {
        heading: "4. Avalie o registro com o método previsto",
        body: "Como não há referência de família, trate qualquer uso como avaliação própria: verifique retenção, seletividade, formato de pico e adequação com os analitos e condições reais.",
      },
    ],
    relatedLinks: [
      { href: "/categories/hplc-columns", label: "Começar pela visão geral de HPLC", description: "Use a página principal para ver quais famílias o catálogo classifica e comparar primeiro dentro delas." },
      { href: "/products", label: "Buscar no catálogo por número de peça", description: "Consulte um registro e confirme a fase antes de comparar com uma página de família." },
      { href: "/contact", label: "Solicitar confirmação de fase", description: "Informe número de peça e método previsto para conferir fase e limites com a documentação." },
    ],
    faq: [
      {
        question: "O que pertence ao grupo de outras colunas HPLC?",
        answer:
          "Registros não atribuídos a família nomeada: fases de modo misto e especiais, descrições apenas de série e fases ainda não classificadas.",
      },
      {
        question: "Posso comparar diretamente dois produtos deste grupo?",
        answer:
          "Somente após confirmar o que é cada fase. O grupo não traz orientação química, então o número de peça e sua documentação são a base.",
      },
      {
        question: "Onde buscar primeiro um guia de seleção?",
        answer:
          "Alinhe a fase documentada a uma página de família nomeada. Se for realmente de modo misto ou especial, trabalhe com a documentação do fabricante.",
      },
    ],
  },
  "filters": {
    name: "Filtros de seringa e filtros de membrana",
    eyebrow: "Seleção de filtração de amostra",
    heading: "Filtros de seringa e de membrana para preparação de amostras cromatográficas",
    summary:
      "Compare os filtros de seringa registrados por material de membrana, poro, diâmetro, formato da carcaça e esterilidade, e confirme o número de peça frente à amostra e à fase móvel.",
    overview:
      "A filtração é a última etapa antes da injeção na maioria dos fluxos de cromatografia líquida e protege coluna, frit e instrumento de partículas que entrariam no caminho de fluxo. A seleção é conduzida por três propriedades que interagem: o material da membrana determina compatibilidade química e adsorção de analito, o poro determina quais partículas são retidas e quanta contrapressão o filtro acrescenta, e o diâmetro determina volume retido e amostra processável. As listagens desta família são filtros de seringa em membranas e diâmetros usuais, então compare membrana, poro e formato registrados em vez de supor equivalência entre filtros do mesmo diâmetro.",
    selectionPoints: [
      "Alinhe o material da membrana ao solvente da amostra e aos analitos: compatibilidade química não garante que um analito muito diluído não seja adsorvido.",
      "Escolha o poro pela carga de partículas e pela coluna: 0,45 µm é o ponto de partida convencional em HPLC e 0,22 µm é usado quando é preciso excluir partículas submicrométricas.",
      "Compare diâmetro e volume retido com a amostra disponível, porque um filtro grande pode reter fração significativa de uma amostra pequena.",
      "Confirme formato da carcaça e conexão: luer-slip e luer-lock servem a seringas e pressões distintas, e formatos estéreis e não estéreis atendem fluxos diferentes.",
      "Verifique a documentação do número de peça, incluindo pressão máxima e dados de adsorção de proteínas ou extractables.",
    ],
    selectionFramework: [
      {
        heading: "1. Defina o que a filtração deve remover",
        body: "Registre matriz, carga de partículas esperada e tamanho de partícula tolerado pela coluna e pelo instrumento. A etapa é especificada pelo que deve reter, então membrana e poro derivam da amostra.",
      },
      {
        heading: "2. Alinhe a membrana ao solvente e ao analito",
        body: "Amostras aquosas, ácidas, básicas e puramente orgânicas impõem exigências distintas, e algumas membranas adsorvem certos analitos com força. Compare a compatibilidade documentada do produto exato e revise a recuperação em concentrações baixas.",
      },
      {
        heading: "3. Fixe o poro frente ao limite de partículas",
        body: "Poro menor retém mais partículas mas acrescenta contrapressão e pode colmatar antes. Compare o poro registrado com o limite documentado e confirme que o filtro passa o volume necessário.",
      },
      {
        heading: "4. Dimensione o filtro para o volume",
        body: "Diâmetro e volume retido determinam quanto se perde e quanto pode ser processado. Volumes pequenos se beneficiam de diâmetro menor; volumes grandes e amostras com partículas precisam de formato que não bloqueie.",
      },
      {
        heading: "5. Confirme manuseio e documentação",
        body: "Revise conexão, esterilidade, pressão máxima e formato de embalagem e depois confirme recuperação e brancos com amostras representativas. A filtração é parte do método, então mudanças devem ser avaliadas.",
      },
    ],
    relatedLinks: [
      { href: "/resources/syringe-filter-membrane-selection-hplc-ptfe-nylon-rc", label: "Revisar o guia de preparação e filtração", description: "Situe a escolha do filtro no fluxo completo de preparação." },
      { href: "/categories/spe-cartridges", label: "Comparar opções de limpeza por SPE", description: "Revise extração em fase sólida quando a filtração sozinha não remove a interferência." },
      { href: "/categories/vials", label: "Revisar frascos e manuseio de amostra", description: "Compare o recipiente do filtrado e os consumíveis com o formato em uso." },
      { href: "/categories/chromatography-syringes", label: "Comparar seringas para carregar o filtro", description: "Confirme que volume e conexão da seringa coincidem com a carcaça." },
    ],
    faq: [
      {
        question: "Devo usar filtro de seringa de 0,22 ou 0,45 µm?",
        answer:
          "0,45 µm é o ponto de partida convencional em preparação de amostras HPLC, enquanto 0,22 µm é escolhido quando é preciso excluir partículas submicrométricas ou aplicar limite mais estrito. Confirme com a documentação de coluna e instrumento.",
      },
      {
        question: "Qual membrana usar para amostras aquosas e orgânicas?",
        answer:
          "A escolha depende da compatibilidade com o solvente e da adsorção de analitos, além do tipo de amostra. Compare a compatibilidade documentada do produto exato e avalie a recuperação.",
      },
      {
        question: "A filtração pode remover analito da amostra?",
        answer:
          "A adsorção na membrana ou carcaça pode reduzir a concentração, e o efeito é mais visível em baixa concentração ou compostos muito adsorventes. Verifique a recuperação com amostras representativas.",
      },
      {
        question: "Filtros de seringa podem filtrar fases móveis?",
        answer:
          "Alguns formatos são usados para filtrar solventes, mas a membrana deve ser compatível e o filtro deve ser especificado para volume e pressão. Confirme o uso previsto e os limites do número de peça.",
      },
    ],
  },
  "vials": {
    name: "Frascos de cromatografia",
    eyebrow: "Seleção de frascos para cromatografia",
    heading: "Frascos de cromatografia para manuseio de amostras em HPLC, UHPLC e GC",
    summary:
      "Consulte frascos de cromatografia para HPLC, UHPLC e GC e compare capacidade, tipo de vidro, acabamento do gargalo, dimensões, formato de fechamento e quantidade por embalagem.",
    overview:
      "Um frasco de cromatografia é escolhido em torno do volume de amostra, do formato do amostrador automático, do sistema de fechamento e da compatibilidade química que o método exige. Compare capacidade, tipo de vidro, acabamento do gargalo e dimensões registrados com a documentação do amostrador e o fluxo previsto. Quando frasco, tampa e septo são oferecidos separadamente, confirme dimensões e formatos de fechamento compatíveis.",
    selectionPoints: [
      "Alinhe capacidade e formato de recuperação ao volume de injeção previsto, ao volume restante e ao fluxo do método.",
      "Compare acabamento do gargalo, dimensões do frasco e estilo de fechamento com o amostrador previsto e a tampa ou septo escolhidos.",
      "Revise formato de vidro transparente ou âmbar, quantidade por embalagem e número de peça antes de solicitar apoio de compra.",
    ],
    relatedLinks: [
      { href: "/categories/caps-septa", label: "Comparar tampas e septos compatíveis", description: "Revise formatos de fechamento junto com o gargalo e o fluxo do amostrador." },
      { href: "/resources/hplc-autosampler-vial-inserts-septa-selection-guide", label: "Ler o guia de seleção de frascos", description: "Use o recurso técnico para comparar fatores de manuseio antes de escolher um número de peça." },
    ],
    faq: [
      {
        question: "Como escolho a capacidade de um frasco?",
        answer:
          "Comece pelo volume de amostra, pelo volume de injeção requerido e pelo formato do amostrador. Compare capacidade e dimensões registradas com o fluxo real e a documentação do instrumento.",
      },
      {
        question: "Frascos de rosca e de pressão são intercambiáveis?",
        answer:
          "Não. Acabamento do gargalo e formato de fechamento devem ser compatíveis. Confirme as especificações exatas de frasco, tampa e septo antes de montar o recipiente.",
      },
      {
        question: "Quando considerar vidro âmbar?",
        answer:
          "Quando o método ou o procedimento exigirem menor exposição à luz. Confirme a adequação do material com os requisitos de amostra e método.",
      },
    ],
  },
  "caps-septa": {
    name: "Tampas e septos para frascos",
    eyebrow: "Seleção de fechamento e septo",
    heading: "Tampas e septos para manuseio de amostras cromatográficas",
    summary:
      "Compare tampas e septos de frascos de cromatografia por formato de fechamento, dimensões, material do septo, desenho de fenda, cor e quantidade por embalagem.",
    overview:
      "Tampas e septos completam o sistema de fechamento do frasco e devem ser escolhidos com o acabamento exato do gargalo, a configuração da agulha do amostrador e os requisitos de manuseio em mente. Use o número de peça exato para confirmar que tampa e septo são compatíveis com o frasco e as condições previstas.",
    selectionPoints: [
      "Alinhe diâmetro da tampa e formato de fechamento ao frasco de rosca, pressão ou crimpagem escolhido.",
      "Compare material do septo e desenho de fenda registrados com a amostra, o tipo de agulha e o fluxo de injeção.",
      "Verifique a quantidade por embalagem e se a listagem contém tampa, septo ou conjunto montado.",
    ],
    relatedLinks: [
      { href: "/categories/vials", label: "Revisar frascos compatíveis", description: "Alinhe tampas e septos ao gargalo e formato de fechamento registrados." },
      { href: "/resources/hplc-autosampler-vial-inserts-septa-selection-guide", label: "Ler o guia de frascos e fechamentos", description: "Revise a compatibilidade do recipiente antes de solicitar um número de peça." },
    ],
    faq: [
      {
        question: "Como alinho tampa e septo a um frasco?",
        answer:
          "Primeiro alinhe gargalo, estilo de fechamento e dimensões registradas. Depois confirme a configuração de tampa e septo com o amostrador e os requisitos de manuseio.",
      },
      {
        question: "O que significa septo pré-fendido?",
        answer:
          "É um septo com abertura feita pelo fabricante. A adequação depende da agulha, da volatilidade da amostra e do fluxo, então verifique as especificações exatas.",
      },
      {
        question: "A cor da tampa serve como único critério?",
        answer:
          "Não. A cor identifica uma configuração, mas formato de fechamento, dimensões, material do septo e número de peça são as verificações-chave.",
      },
    ],
  },
  "chromatography-syringes": {
    name: "Seringas de cromatografia",
    eyebrow: "Seleção de seringas para GC e cromatografia",
    heading: "Seringas de cromatografia para GC e introdução de amostra",
    summary:
      "Consulte seringas de cromatografia e compare volume, calibre e comprimento da agulha, configuração, uso previsto e formato de embalagem antes de escolher um número de peça.",
    overview:
      "A seleção de uma seringa de cromatografia depende da técnica de injeção, do volume necessário, da configuração da agulha e do fluxo manual ou do instrumento. Compare capacidade, calibre, comprimento e formato de agulha fixa ou removível registrados pelo fabricante com a documentação real do método e do instrumento.",
    selectionPoints: [
      "Alinhe o volume registrado ao volume de injeção e aos requisitos de precisão do fluxo previsto.",
      "Compare calibre, comprimento e configuração fixa ou removível com o injetor, a entrada ou o procedimento manual.",
      "Revise se o fabricante indica uso reutilizável ou de uso único e confirme o formato de embalagem.",
    ],
    relatedLinks: [
      { href: "/resources/hplc-carryover-troubleshooting-needle-wash-vials-column-memory", label: "Ler o guia de seringas", description: "Compare volume, configuração de agulha e fluxo previsto." },
      { href: "/categories/vials", label: "Revisar consumíveis de manuseio", description: "Compare as seringas com os requisitos registrados de frasco e preparação." },
    ],
    faq: [
      {
        question: "Qual volume de seringa escolher para um método?",
        answer:
          "Use o requisito de injeção do método como ponto de partida e compare capacidade e configuração registradas com o injetor ou o procedimento manual.",
      },
      {
        question: "Por que a configuração da agulha importa?",
        answer:
          "Calibre, comprimento e construção fixa ou removível afetam a compatibilidade física com o fluxo previsto. Verifique os requisitos exatos antes de usar.",
      },
      {
        question: "Posso escolher uma seringa só pelo volume?",
        answer:
          "Não. O volume é um parâmetro. Revise também detalhes de agulha, uso previsto, formato do produto e documentação do método ou instrumento.",
      },
    ],
  },
  "hplc-fittings-tubing": {
    name: "Conexões e tubos para HPLC",
    eyebrow: "Seleção de conexões fluídicas HPLC",
    heading: "Conexões e tubos HPLC para o caminho fluídico do cromatógrafo",
    summary:
      "Explore conexões e tubos HPLC, incluindo componentes de PEEK e aço inoxidável, e compare formato de conexão, dimensões do tubo, material, pressão nominal e quantidade por embalagem.",
    overview:
      "Conexões e tubos HPLC unem os componentes do caminho fluídico cromatográfico. A seleção deve partir do formato de porta e rosca existente, do diâmetro externo e interno do tubo, da compatibilidade de materiais e dos requisitos de pressão documentados. Revise o número de peça exato e a documentação do sistema antes de mudar uma conexão.",
    selectionPoints: [
      "Confirme o formato de porta ou rosca e alinhe aos requisitos de diâmetro externo registrados para conexões e tubos.",
      "Compare diâmetro interno, material, comprimento e pressão nominal do tubo com o caminho de fluxo e as condições do sistema.",
      "Use o número de peça exato para revisar a quantidade por embalagem e não suponha que inclui conexões, ferrules ou tubo.",
    ],
    relatedLinks: [
      { href: "/resources/hplc-column-length-inner-diameter-selection-guide", label: "Ler o guia de tubos e conexões PEEK", description: "Compare materiais, dimensões e requisitos de conexão." },
      { href: "/resources/hplc-carryover-troubleshooting-needle-wash-vials-column-memory", label: "Revisar manutenção do sistema HPLC", description: "Use ao avaliar mudança de conexão dentro da manutenção do instrumento." },
    ],
    faq: [
      {
        question: "O que verificar antes de escolher um tubo HPLC?",
        answer:
          "Verifique diâmetros externo e interno registrados, material, comprimento, pressão nominal e requisitos de conexão do sistema existente.",
      },
      {
        question: "Conexões de PEEK e aço inoxidável são intercambiáveis?",
        answer:
          "A adequação depende do método, da exposição a solventes, do requisito de pressão e da configuração do hardware. Compare o componente exato com a documentação do sistema.",
      },
      {
        question: "Por que o diâmetro interno do tubo importa?",
        answer:
          "Influencia o caminho de fluxo e o volume morto. Use o método e a configuração do sistema para determinar as dimensões registradas adequadas.",
      },
    ],
  },
};
