import type { SeoLanguage } from "./static-seo";

/**
 * Localised card body for the USP L-code classifications.
 *
 * The description and the common applications are catalogue text, recorded per
 * code; this table carries the same two fields per language so a reader who
 * cannot use the English record still gets the substance of the card. Nothing
 * here adds a classification or a claim the catalogue does not already make -
 * every entry is the recorded sentence, translated.
 */
export interface UspCardBody {
  description: string;
  applications: string;
}

export const USP_STANDARD_CARDS: Record<string, Partial<Record<SeoLanguage, UspCardBody>>> = {
  L1: {
    zh: {
      description: "十八烷基硅烷 (C18) 是应用最广的 HPLC 色谱柱填料。它对多种化合物具有优异的保留能力，适用于等度与梯度洗脱。C18 柱特别适合分离非极性至中等极性化合物。",
      applications: "制药、环境分析、食品饮料检测、常规反相分离",
    },
    ja: {
      description: "オクタデシルシラン（C18）は最も広く使用されている HPLC カラム充填剤です。幅広い化合物に対して優れた保持能を示し、アイソクラティック溶離とグラジエント溶離の双方に適しています。C18 カラムは非極性から中極性の化合物の分離に最適です。",
      applications: "医薬品、環境分析、食品・飲料試験、一般的な逆相分離",
    },
    ko: {
      description: "옥타데실실란(C18)은 가장 널리 사용되는 HPLC 컬럼 충전제입니다. 다양한 화합물에 우수한 유지능을 제공하며 등용매 및 구배 용리 모두에 적합합니다. C18 컬럼은 비극성에서 중간 극성 화합물의 분리에 이상적입니다.",
      applications: "제약, 환경 분석, 식품·음료 시험, 일반 역상 분리",
    },
    ru: {
      description: "Октадецилсилан (C18) — наиболее широко применяемый наполнитель колонок для ВЭЖХ. Он обеспечивает превосходное удерживание для широкого круга соединений и подходит как для изократического, так и для градиентного элюирования. Колонки C18 оптимальны для разделения неполярных и умеренно полярных соединений.",
      applications: "Фармацевтика, экологический анализ, контроль пищевых продуктов и напитков, стандартные обращённо-фазовые разделения",
    },
    es: {
      description: "El octadecilsilano (C18) es el relleno de columna de HPLC más utilizado. Ofrece una retención excelente para una amplia gama de compuestos y es adecuado tanto para elución isocrática como en gradiente. Las columnas C18 son ideales para separar compuestos desde no polares hasta moderadamente polares.",
      applications: "Farmacéutica, análisis ambiental, control de alimentos y bebidas, separaciones generales en fase inversa",
    },
    pt: {
      description: "O octadecilsilano (C18) é o material de enchimento de coluna de HPLC mais utilizado. Proporciona excelente retenção para uma ampla faixa de compostos e é adequado tanto para eluição isocrática quanto em gradiente. Colunas C18 são ideais para separar compostos de não polares a moderadamente polares.",
      applications: "Farmacêutica, análise ambiental, controle de alimentos e bebidas, separações em fase reversa em geral",
    },
    ar: {
      description: "الأوكتاديسيل سيلان (C18) هو أكثر مواد حشو أعمدة HPLC استخدامًا. يوفر احتباسًا ممتازًا لمجموعة واسعة من المركبات، ويصلح للفصل بالإيزوقراطية وبالتدرج معًا. أعمدة C18 مثالية لفصل المركبات غير القطبية والمتوسطة القطبية.",
      applications: "المستحضرات الصيدلانية، التحليل البيئي، اختبار الأغذية والمشروبات، الفصل العكسي العام",
    },
  },
  L3: {
    zh: {
      description: "未经改性的多孔硅胶用于正相色谱，适合分离极性化合物。它是最具极性的固定相，与非极性流动相配合使用。",
      applications: "脂类分析、聚合物分析、正相分离",
    },
    ja: {
      description: "未修飾の多孔性シリカは順相クロマトグラフィーに用いられ、極性化合物の分離に適しています。最も極性の高い固定相であり、非極性移動相と組み合わせて使用します。",
      applications: "脂質分析、ポリマー分析、順相分離",
    },
    ko: {
      description: "개질하지 않은 다공성 실리카는 정상 크로마토그래피에 사용되며 극성 화합물 분리에 적합합니다. 가장 극성이 높은 고정상이며 비극성 이동상과 함께 사용합니다.",
      applications: "지질 분석, 고분자 분석, 정상 분리",
    },
    ru: {
      description: "Немодифицированный пористый силикагель применяется в нормально-фазовой хроматографии и подходит для разделения полярных соединений. Это наиболее полярная неподвижная фаза; её используют с неполярными подвижными фазами.",
      applications: "Анализ липидов, анализ полимеров, нормально-фазовые разделения",
    },
    es: {
      description: "La sílice porosa sin modificar se emplea en cromatografía en fase normal y es idónea para separar compuestos polares. Es la fase estacionaria más polar y se usa con fases móviles no polares.",
      applications: "Análisis de lípidos, análisis de polímeros, separaciones en fase normal",
    },
    pt: {
      description: "A sílica porosa não modificada é usada em cromatografia em fase normal e é ideal para separar compostos polares. É a fase estacionária mais polar e é utilizada com fases móveis não polares.",
      applications: "Análise de lipídios, análise de polímeros, separações em fase normal",
    },
    ar: {
      description: "تُستخدم السيليكا المسامية غير المعدّلة في الكروماتوغرافيا بالطور الطبيعي، وهي مناسبة لفصل المركبات القطبية. وهي أكثر الأطوار الثابتة قطبيةً، وتُستخدم مع أطوار متحركة غير قطبية.",
      applications: "تحليل الدهون، تحليل البوليمرات، الفصل بالطور الطبيعي",
    },
  },
  L7: {
    zh: {
      description: "辛基硅烷 (C8) 柱具有中等疏水性，相比 C18 分析时间更短，同时对许多化合物仍保持良好选择性。C8 柱对多肽和蛋白质尤为有用。",
      applications: "多肽与蛋白质分析、制药分析、快速分离",
    },
    ja: {
      description: "オクチルシラン（C8）カラムは中程度の疎水性を持ち、多くの化合物で良好な選択性を保ちながら C18 より速い分析を可能にします。ペプチドやタンパク質に特に有用です。",
      applications: "ペプチド・タンパク質分析、医薬品分析、高速分離",
    },
    ko: {
      description: "옥틸실란(C8) 컬럼은 중간 정도의 소수성을 가지며 많은 화합물에서 양호한 선택성을 유지하면서 C18보다 빠른 분석을 제공합니다. 펩타이드와 단백질에 특히 유용합니다.",
      applications: "펩타이드·단백질 분석, 제약 분석, 고속 분리",
    },
    ru: {
      description: "Колонки с октилсиланом (C8) обладают средней гидрофобностью: разделение идёт быстрее, чем на C18, при сохранении хорошей селективности для многих соединений. Колонки C8 особенно полезны для пептидов и белков.",
      applications: "Анализ пептидов и белков, фармацевтический анализ, быстрое разделение",
    },
    es: {
      description: "Las columnas de octilsilano (C8) ofrecen una hidrofobicidad media, con tiempos de análisis más cortos que las C18 y buena selectividad para muchos compuestos. Resultan especialmente útiles para péptidos y proteínas.",
      applications: "Análisis de péptidos y proteínas, análisis farmacéutico, separaciones rápidas",
    },
    pt: {
      description: "Colunas de octilsilano (C8) oferecem hidrofobicidade média, com tempos de análise mais curtos que as C18 e boa seletividade para muitos compostos. São especialmente úteis para peptídeos e proteínas.",
      applications: "Análise de peptídeos e proteínas, análise farmacêutica, separações rápidas",
    },
    ar: {
      description: "توفر أعمدة الأوكتيل سيلان (C8) هيدروفوبية متوسطة، مع زمن تحليل أقصر من C18 مع الحفاظ على انتقائية جيدة للعديد من المركبات. وهي مفيدة بشكل خاص للببتيدات والبروتينات.",
      applications: "تحليل الببتيدات والبروتينات، التحليل الصيدلاني، فصل أسرع",
    },
  },
  L8: {
    zh: {
      description: "氨基柱含氨丙基基团，具有弱阴离子交换性质与正相保留。它们对糖类分析尤为有用，也可在反相模式下用于某些应用。",
      applications: "糖类分析、弱阴离子交换、正相分离、糖分析",
    },
    ja: {
      description: "アミノカラムはアミノプロピル基を持ち、弱い陰イオン交換性と順相保持を示します。糖類分析に特に有用で、一部の用途では逆相モードでも使用できます。",
      applications: "糖類分析、弱陰イオン交換、順相分離、糖分析",
    },
    ko: {
      description: "아미노 컬럼은 아미노프로필기를 포함하여 약한 음이온 교환 특성과 정상 유지를 제공합니다. 당류 분석에 특히 유용하며 일부 응용에서는 역상 모드로도 사용할 수 있습니다.",
      applications: "당류 분석, 약한 음이온 교환, 정상 분리, 당 분석",
    },
    ru: {
      description: "Колонки с аминогруппой содержат аминопропильные группы, обеспечивающие свойства слабого анионообменника и нормально-фазовое удерживание. Они особенно полезны для анализа углеводов, а в ряде задач применимы и в обращённо-фазовом режиме.",
      applications: "Анализ углеводов, слабый анионный обмен, нормально-фазовые разделения, анализ сахаров",
    },
    es: {
      description: "Las columnas de amino contienen grupos aminopropilo que aportan propiedades de intercambio aniónico débil y retención en fase normal. Son especialmente útiles para el análisis de carbohidratos y también pueden emplearse en modo de fase inversa en ciertas aplicaciones.",
      applications: "Análisis de carbohidratos, intercambio aniónico débil, separaciones en fase normal, análisis de azúcares",
    },
    pt: {
      description: "Colunas de amino contêm grupos aminopropila que conferem propriedades de troca aniônica fraca e retenção em fase normal. São especialmente úteis na análise de carboidratos e também podem ser usadas no modo de fase reversa em certas aplicações.",
      applications: "Análise de carboidratos, troca aniônica fraca, separações em fase normal, análise de açúcares",
    },
    ar: {
      description: "تحتوي أعمدة الأمينو على مجموعات أمينو بروبيل توفر خصائص تبادل أنيوني ضعيف واحتباسًا في الطور الطبيعي. وهي مفيدة بشكل خاص لتحليل الكربوهيدرات، ويمكن استخدامها أيضًا في الوضع العكسي في بعض التطبيقات.",
      applications: "تحليل الكربوهيدرات، التبادل الأنيوني الضعيف، الفصل بالطور الطبيعي، تحليل السكريات",
    },
  },
  L10: {
    zh: {
      description: "氰基键合相通过极性相互作用提供独特选择性，对某些制药与环境应用尤为有用。其极性介于 C18 与 HILIC 之间。",
      applications: "制药分析、环境检测、极性化合物分离",
    },
    ja: {
      description: "ニトリル（シアノ）結合相は極性相互作用による独自の選択性を示し、特定の医薬品・環境分野の用途で特に有用です。極性は C18 と HILIC の中間に位置します。",
      applications: "医薬品分析、環境試験、極性化合物分離",
    },
    ko: {
      description: "니트릴(시아노) 결합상은 극성 상호작용을 통한 독특한 선택성을 제공하며, 특정 제약 및 환경 응용에 특히 유용합니다. 극성은 C18과 HILIC의 중간입니다.",
      applications: "제약 분석, 환경 시험, 극성 화합물 분리",
    },
    ru: {
      description: "Привитые нитрильные (циано) фазы обеспечивают уникальную селективность за счёт полярных взаимодействий и особенно полезны в отдельных фармацевтических и экологических задачах. По полярности они занимают промежуточное положение между C18 и HILIC.",
      applications: "Фармацевтический анализ, экологические испытания, разделение полярных соединений",
    },
    es: {
      description: "Las fases enlazadas de nitrilo (ciano) ofrecen una selectividad única mediante interacciones polares, especialmente útil en determinadas aplicaciones farmacéuticas y ambientales. Su polaridad es intermedia entre C18 y HILIC.",
      applications: "Análisis farmacéutico, ensayos ambientales, separación de compuestos polares",
    },
    pt: {
      description: "As fases ligadas de nitrila (ciano) oferecem seletividade única por meio de interações polares, especialmente úteis em certas aplicações farmacêuticas e ambientais. Sua polaridade é intermediária entre C18 e HILIC.",
      applications: "Análise farmacêutica, ensaios ambientais, separação de compostos polares",
    },
    ar: {
      description: "توفر الأطوار المرتبطة بالنيتريل (السيانو) انتقائية فريدة عبر تفاعلات قطبية، وهي مفيدة بشكل خاص في بعض التطبيقات الصيدلانية والبيئية. قطبيتها متوسطة بين C18 وHILIC.",
      applications: "التحليل الصيدلاني، الاختبارات البيئية، فصل المركبات القطبية",
    },
  },
  L11: {
    zh: {
      description: "苯基硅烷柱通过 π-π 相互作用为芳香化合物提供独特选择性，特别适合分离芳香类分析物，其选择性与烷基键合相互补。",
      applications: "芳香化合物分离、制药分析、异构体分离",
    },
    ja: {
      description: "フェニルシランカラムは π-π 相互作用により芳香族化合物に独自の選択性を示し、芳香族分析物の分離に最適です。アルキル結合相を補完する選択性を持ちます。",
      applications: "芳香族化合物分離、医薬品分析、異性体分離",
    },
    ko: {
      description: "페닐실란 컬럼은 π-π 상호작용을 통해 방향족 화합물에 독특한 선택성을 제공하여 방향족 분석물 분리에 이상적입니다. 알킬 결합상을 보완하는 선택성을 가집니다.",
      applications: "방향족 화합물 분리, 제약 분석, 이성질체 분리",
    },
    ru: {
      description: "Колонки с фенилсиланом обеспечивают уникальную селективность для ароматических соединений за счёт π-π взаимодействий, что делает их оптимальными для разделения ароматических аналитов. Их селективность дополняет алкильные привитые фазы.",
      applications: "Разделение ароматических соединений, фармацевтический анализ, разделение изомеров",
    },
    es: {
      description: "Las columnas de fenilsilano aportan una selectividad única para compuestos aromáticos mediante interacciones π-π, por lo que son ideales para separar analitos aromáticos. Su selectividad es complementaria a la de las fases enlazadas de alquilo.",
      applications: "Separación de compuestos aromáticos, análisis farmacéutico, separación de isómeros",
    },
    pt: {
      description: "Colunas de fenilsilano proporcionam seletividade única para compostos aromáticos por interações π-π, sendo ideais para separar analitos aromáticos. Sua seletividade é complementar à das fases ligadas de alquila.",
      applications: "Separação de compostos aromáticos, análise farmacêutica, separação de isômeros",
    },
    ar: {
      description: "توفر أعمدة الفينيل سيلان انتقائية فريدة للمركبات العطرية عبر تفاعلات π-π، مما يجعلها مثالية لفصل المواد العطرية. انتقائيتها مكمّلة للأطوار المرتبطة بالكيل.",
      applications: "فصل المركبات العطرية، التحليل الصيدلاني، فصل الأيزومرات",
    },
  },
  L20: {
    zh: {
      description: "二醇柱含二羟丙基基团，可提供适合正相色谱的极性相互作用。其极性介于硅胶与键合相柱之间，适用于分离极性化合物。",
      applications: "正相色谱、极性化合物分离、糖类分析",
    },
    ja: {
      description: "ジオールカラムはジヒドロキシプロピル基を持ち、順相クロマトグラフィーに適した極性相互作用を示します。シリカと結合相カラムの中間の極性を持ち、極性化合物の分離に有用です。",
      applications: "順相クロマトグラフィー、極性化合物分離、糖類分析",
    },
    ko: {
      description: "다이올 컬럼은 다이하이드록시프로필기를 포함하여 정상 크로마토그래피에 적합한 극성 상호작용을 제공합니다. 실리카와 결합상 컬럼의 중간 극성을 가지며 극성 화합물 분리에 유용합니다.",
      applications: "정상 크로마토그래피, 극성 화합물 분리, 당류 분석",
    },
    ru: {
      description: "Колонки с диолом содержат дигидроксипропильные группы, обеспечивающие полярные взаимодействия, подходящие для нормально-фазовой хроматографии. Их полярность промежуточна между силикагелем и привитыми фазами; они полезны для разделения полярных соединений.",
      applications: "Нормально-фазовая хроматография, разделение полярных соединений, анализ углеводов",
    },
    es: {
      description: "Las columnas de diol contienen grupos dihidroxipropilo que proporcionan interacciones polares adecuadas para cromatografía en fase normal. Su polaridad es intermedia entre la sílice y las columnas de fase enlazada, y resultan útiles para separar compuestos polares.",
      applications: "Cromatografía en fase normal, separación de compuestos polares, análisis de carbohidratos",
    },
    pt: {
      description: "Colunas de diol contêm grupos di-hidroxipropila que proporcionam interações polares adequadas à cromatografia em fase normal. Têm polaridade intermediária entre a sílica e as colunas de fase ligada e são úteis para separar compostos polares.",
      applications: "Cromatografia em fase normal, separação de compostos polares, análise de carboidratos",
    },
    ar: {
      description: "تحتوي أعمدة الديول على مجموعات ثنائي هيدروكسي بروبيل توفر تفاعلات قطبية مناسبة للكروماتوغرافيا بالطور الطبيعي. قطبيتها متوسطة بين السيليكا وأعمدة الطور المرتبط، وهي مفيدة لفصل المركبات القطبية.",
      applications: "الكروماتوغرافيا بالطور الطبيعي، فصل المركبات القطبية، تحليل الكربوهيدرات",
    },
  },
  L26: {
    zh: {
      description: "丁基硅烷 (C4) 柱的烷基链比 C8 更短，分析时间更快，对疏水化合物的保留更弱。在需要较短保留时间的蛋白质与多肽分离中尤为有用。",
      applications: "蛋白质与多肽分离、疏水化合物分析、快速分离",
    },
    ja: {
      description: "ブチルシラン（C4）カラムは C8 より短いアルキル鎖を持ち、分析時間をさらに短縮し、疎水性化合物の保持を弱めます。短い保持時間が求められるタンパク質・ペプチド分離で特に有用です。",
      applications: "タンパク質・ペプチド分離、疎水性化合物分析、高速分離",
    },
    ko: {
      description: "부틸실란(C4) 컬럼은 C8보다 짧은 알킬 사슬을 가져 분석 시간이 더 빠르고 소수성 화합물의 유지가 감소합니다. 짧은 유지 시간이 필요한 단백질 및 펩타이드 분리에 특히 유용합니다.",
      applications: "단백질·펩타이드 분리, 소수성 화합물 분석, 고속 분리",
    },
    ru: {
      description: "Колонки с бутилсиланом (C4) имеют более короткую алкильную цепь, чем C8, что даёт ещё более быстрое разделение и меньшее удерживание гидрофобных соединений. Они особенно полезны для разделения белков и пептидов, где требуется короткое время удерживания.",
      applications: "Разделение белков и пептидов, анализ гидрофобных соединений, быстрое разделение",
    },
    es: {
      description: "Las columnas de butilsilano (C4) tienen cadenas alquílicas más cortas que las C8, lo que acorta el tiempo de análisis y reduce la retención de compuestos hidrofóbicos. Son especialmente útiles en la separación de proteínas y péptidos cuando se busca una retención más breve.",
      applications: "Separación de proteínas y péptidos, análisis de compuestos hidrofóbicos, separaciones rápidas",
    },
    pt: {
      description: "Colunas de butilsilano (C4) têm cadeias alquílicas mais curtas que as C8, o que encurta o tempo de análise e reduz a retenção de compostos hidrofóbicos. São especialmente úteis na separação de proteínas e peptídeos quando se deseja retenção mais curta.",
      applications: "Separação de proteínas e peptídeos, análise de compostos hidrofóbicos, separações rápidas",
    },
    ar: {
      description: "تمتلك أعمدة البوتيل سيلان (C4) سلاسل ألكيلية أقصر من C8، مما يسرّع التحليل ويقلل احتباس المركبات الهيدروفوبية. وهي مفيدة بشكل خاص في فصل البروتينات والببتيدات عند الرغبة في زمن احتباس أقصر.",
      applications: "فصل البروتينات والببتيدات، تحليل المركبات الهيدروفوبية، فصل أسرع",
    },
  },
  L43: {
    zh: {
      description: "五氟苯基 (PFP) 柱通过氟相互作用提供独特选择性，为传统烷基相提供替代分离机制。它们非常适合卤代化合物，并与 C18 柱的选择性互补。",
      applications: "卤代化合物分离、替代 C18 的选择性、制药分析、极性化合物保留",
    },
    ja: {
      description: "ペンタフルオロフェニル（PFP）カラムはフッ素相互作用による独自の選択性を示し、従来のアルキル相とは異なる分離機構を提供します。ハロゲン化化合物に優れ、C18 カラムを補完する選択性を持ちます。",
      applications: "ハロゲン化化合物分離、C18 とは異なる選択性、医薬品分析、極性化合物の保持",
    },
    ko: {
      description: "펜타플루오로페닐(PFP) 컬럼은 불소 상호작용을 통한 독특한 선택성을 제공하여 기존 알킬상과 다른 분리 메커니즘을 제시합니다. 할로겐화 화합물에 우수하며 C18 컬럼을 보완하는 선택성을 가집니다.",
      applications: "할로겐화 화합물 분리, C18 대체 선택성, 제약 분석, 극성 화합물 유지",
    },
    ru: {
      description: "Колонки с пентафторфенилом (PFP) обеспечивают уникальную селективность за счёт фторных взаимодействий и предлагают иной механизм разделения по сравнению с традиционными алкильными фазами. Они превосходны для галогенсодержащих соединений и дополняют селективность колонок C18.",
      applications: "Разделение галогенсодержащих соединений, альтернативная селективность к C18, фармацевтический анализ, удерживание полярных соединений",
    },
    es: {
      description: "Las columnas de pentafluorofenilo (PFP) ofrecen una selectividad única mediante interacciones con el flúor, con mecanismos de separación alternativos a las fases alquílicas tradicionales. Son excelentes para compuestos halogenados y complementan la selectividad de las columnas C18.",
      applications: "Separación de compuestos halogenados, selectividad alternativa a C18, análisis farmacéutico, retención de compuestos polares",
    },
    pt: {
      description: "Colunas de pentafluorofenila (PFP) oferecem seletividade única por interações com flúor, com mecanismos de separação alternativos às fases alquílicas tradicionais. São excelentes para compostos halogenados e complementam a seletividade das colunas C18.",
      applications: "Separação de compostos halogenados, seletividade alternativa ao C18, análise farmacêutica, retenção de compostos polares",
    },
    ar: {
      description: "توفر أعمدة خماسي فلورو فينيل (PFP) انتقائية فريدة عبر تفاعلات الفلور، بآليات فصل بديلة عن الأطوار الألكيلية التقليدية. وهي ممتازة للمركبات المهلجنة، وتكمل انتقائية أعمدة C18.",
      applications: "فصل المركبات المهلجنة، انتقائية بديلة عن C18، التحليل الصيدلاني، احتباس المركبات القطبية",
    },
  },
  L60: {
    zh: {
      description: "亲水相互作用色谱 (HILIC) 专为极性化合物分离而设计，是反相色谱的补充。HILIC 使用极性固定相，适合强极性、水溶性化合物。",
      applications: "糖类、氨基酸、核苷酸、极性药物",
    },
    ja: {
      description: "親水相互作用クロマトグラフィー（HILIC）は極性化合物の分離用に設計され、逆相クロマトグラフィーを補完します。極性固定相を使用し、高極性・水溶性化合物に最適です。",
      applications: "糖類、アミノ酸、ヌクレオチド、極性医薬品",
    },
    ko: {
      description: "친수성 상호작용 크로마토그래피(HILIC)는 극성 화합물 분리를 위해 설계되어 역상 크로마토그래피를 보완합니다. 극성 고정상을 사용하며 고극성·수용성 화합물에 적합합니다.",
      applications: "당류, 아미노산, 뉴클레오타이드, 극성 의약품",
    },
    ru: {
      description: "Гидрофильная хроматография (HILIC) предназначена для разделения полярных соединений и дополняет обращённо-фазовую хроматографию. В HILIC используют полярные неподвижные фазы; метод оптимален для сильно полярных водорастворимых соединений.",
      applications: "Углеводы, аминокислоты, нуклеотиды, полярные лекарственные вещества",
    },
    es: {
      description: "La cromatografía de interacción hidrofílica (HILIC) está diseñada para separar compuestos polares y complementa la cromatografía en fase inversa. Emplea fases estacionarias polares y es idónea para compuestos muy polares e hidrosolubles.",
      applications: "Carbohidratos, aminoácidos, nucleótidos, fármacos polares",
    },
    pt: {
      description: "A cromatografia de interação hidrofílica (HILIC) foi projetada para separar compostos polares e complementa a cromatografia em fase reversa. Usa fases estacionárias polares e é ideal para compostos altamente polares e hidrossolúveis.",
      applications: "Carboidratos, aminoácidos, nucleotídeos, fármacos polares",
    },
    ar: {
      description: "صُممت كروماتوغرافيا التفاعل المحب للماء (HILIC) لفصل المركبات القطبية، وهي مكمّلة للكروماتوغرافيا العكسية. تستخدم أطوارًا ثابتة قطبية، وتناسب المركبات عالية القطبية والذائبة في الماء.",
      applications: "الكربوهيدرات، الأحماض الأمينية، النيوكليوتيدات، الأدوية القطبية",
    },
  },
  L62: {
    zh: {
      description: "C30 柱具有常用固定相中最长的烷基链，提供最强的疏水保留与出色的形状选择性。它们适合分离几何异构体，广泛用于类胡萝卜素与脂溶性维生素分析。",
      applications: "类胡萝卜素分析、异构体分离、脂溶性维生素分析、形状选择性分离",
    },
    ja: {
      description: "C30 カラムは常用される中で最長のアルキル鎖を持ち、最大の疎水性保持と優れた形状選択性を提供します。幾何異性体の分離に最適で、カロテノイドや脂溶性ビタミンの分析に広く用いられます。",
      applications: "カロテノイド分析、異性体分離、脂溶性ビタミン分析、形状選択的分離",
    },
    ko: {
      description: "C30 컬럼은 일반적으로 사용되는 것 중 가장 긴 알킬 사슬을 갖추어 최대의 소수성 유지와 뛰어난 형태 선택성을 제공합니다. 기하 이성질체 분리에 이상적이며 카로티노이드 및 지용성 비타민 분석에 널리 사용됩니다.",
      applications: "카로티노이드 분석, 이성질체 분리, 지용성 비타민 분석, 형태 선택적 분리",
    },
    ru: {
      description: "Колонки C30 имеют самую длинную алкильную цепь из обычно применяемых, обеспечивая максимальное гидрофобное удерживание и исключительную селективность по форме. Они оптимальны для разделения геометрических изомеров и широко используются в анализе каротиноидов и жирорастворимых витаминов.",
      applications: "Анализ каротиноидов, разделение изомеров, анализ жирорастворимых витаминов, разделения с селективностью по форме",
    },
    es: {
      description: "Las columnas C30 presentan la cadena alquílica más larga de uso habitual, con la máxima retención hidrofóbica y una selectividad de forma excepcional. Son ideales para separar isómeros geométricos y se usan ampliamente en el análisis de carotenoides y vitaminas liposolubles.",
      applications: "Análisis de carotenoides, separación de isómeros, análisis de vitaminas liposolubles, separaciones con selectividad de forma",
    },
    pt: {
      description: "Colunas C30 apresentam a cadeia alquílica mais longa em uso comum, com máxima retenção hidrofóbica e seletividade de forma excepcional. São ideais para separar isômeros geométricos e amplamente usadas na análise de carotenoides e vitaminas lipossolúveis.",
      applications: "Análise de carotenoides, separação de isômeros, análise de vitaminas lipossolúveis, separações com seletividade de forma",
    },
    ar: {
      description: "تتميز أعمدة C30 بأطول سلسلة ألكيلية شائعة الاستخدام، فتقدم أقصى احتباس هيدروفوبي وانتقائية استثنائية حسب الشكل. وهي مثالية لفصل الأيزومرات الهندسية، وتُستخدم على نطاق واسع في تحليل الكاروتينات والفيتامينات الذائبة في الدهون.",
      applications: "تحليل الكاروتينات، فصل الأيزومرات، تحليل الفيتامينات الذائبة في الدهون، فصل انتقائي حسب الشكل",
    },
  },
};

/**
 * Resolves the card body for one code. `recorded` is the catalogue row and is
 * what comes back when the code or the language has no entry, so the card never
 * shows a translation that does not correspond to a record.
 */
export function uspStandardCard(
  code: string,
  language: string | null | undefined,
  recorded: { description: string | null; applications: string | null },
): UspCardBody {
  const key = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  const entry = USP_STANDARD_CARDS[code.trim().toUpperCase()]?.[key as SeoLanguage];
  return {
    description: entry?.description ?? recorded.description ?? "",
    applications: entry?.applications ?? recorded.applications ?? "",
  };
}
