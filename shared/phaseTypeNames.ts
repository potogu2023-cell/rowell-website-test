import type { SeoLanguage } from "./static-seo";

/**
 * Display names for the descriptive values in `products.phaseType`.
 *
 * The column holds 139 distinct strings. 78 of them are designations - C18,
 * EC-C18, PFP, CHIRALPAK IA-3, DB-5ms, BEH, HSS, DCpak P4VP - which are the
 * international vocabulary of chromatography and must stay as recorded: a
 * translated part number is a wrong part number. The remaining 61 are English
 * phrases that describe a chemistry (bonded phase, polymer, sorbent, column
 * mode). Those are translated here.
 *
 * A value that is not in the table is returned unchanged, so a newly imported
 * phase never renders a fabricated name. Keys are lowercase with whitespace
 * collapsed, because the column also holds a value with an embedded newline
 * ("Reversed Phase\nEndcapped").
 */

type Tuple = [string, string, string, string, string, string, string];
const ORDER: SeoLanguage[] = ["zh", "ja", "ko", "ru", "es", "pt", "ar"];

/** zh, ja, ko, ru, es, pt, ar */
export const PHASE_TYPE_NAMES: Record<string, Tuple> = {
  "polystyrene-divinylbenzene (ps-dvb)": [
    "聚苯乙烯-二乙烯基苯（PS-DVB）", "ポリスチレン-ジビニルベンゼン（PS-DVB）",
    "폴리스티렌-디비닐벤젠(PS-DVB)", "Полистирол-дивинилбензол (PS-DVB)",
    "Poliestireno-divinilbenceno (PS-DVB)", "Poliestireno-divinilbenzeno (PS-DVB)",
    "بوليستيرين-ثنائي فينيل بنزين (PS-DVB)",
  ],
  "100% dimethyl polysiloxane": [
    "100% 二甲基聚硅氧烷", "100% ジメチルポリシロキサン", "100% 디메틸폴리실록산",
    "100% диметилполисилоксан", "100% dimetilpolisiloxano", "100% dimetilpolissiloxano",
    "%100 ثنائي ميثيل بولي سيلوكسان",
  ],
  "5% diphenyl / 95% dimethyl polysiloxane": [
    "5% 二苯基 / 95% 二甲基聚硅氧烷", "5% ジフェニル / 95% ジメチルポリシロキサン",
    "5% 디페닐 / 95% 디메틸폴리실록산", "5% дифенил / 95% диметилполисилоксан",
    "5% difenilo / 95% dimetilpolisiloxano", "5% difenil / 95% dimetilpolissiloxano",
    "%5 ثنائي فينيل / %95 ثنائي ميثيل بولي سيلوكسان",
  ],
  "5% diphenyl polysiloxane": [
    "5% 二苯基聚硅氧烷", "5% ジフェニルポリシロキサン", "5% 디페닐폴리실록산",
    "5% дифенилполисилоксан", "5% difenilpolisiloxano", "5% difenilpolissiloxano",
    "%5 ثنائي فينيل بولي سيلوكسان",
  ],
  "5% phenyl polysiloxane": [
    "5% 苯基聚硅氧烷", "5% フェニルポリシロキサン", "5% 페닐폴리실록산",
    "5% фенилполисилоксан", "5% fenilpolisiloxano", "5% fenilpolissiloxano",
    "%5 فينيل بولي سيلوكسان",
  ],
  "35% phenyl polysiloxane": [
    "35% 苯基聚硅氧烷", "35% フェニルポリシロキサン", "35% 페닐폴리실록산",
    "35% фенилполисилоксан", "35% fenilpolisiloxano", "35% fenilpolissiloxano",
    "%35 فينيل بولي سيلوكسان",
  ],
  "5% phenyl arylene": [
    "5% 苯基亚芳基", "5% フェニルアリーレン", "5% 페닐아릴렌",
    "5% фениларилен", "5% fenil arileno", "5% fenil arileno",
    "%5 فينيل أريلين",
  ],
  "c18 organic/inorganic hybrid silica, reversed phase": [
    "C18 有机/无机杂化硅胶，反相", "C18 有機・無機ハイブリッドシリカ、逆相",
    "C18 유기/무기 하이브리드 실리카, 역상", "Гибридный органо-неорганический силикагель C18, обращённая фаза",
    "Sílice híbrida orgánica/inorgánica C18, fase inversa", "Sílica híbrida orgânica/inorgânica C18, fase reversa",
    "سيليكا هجينة عضوية/غير عضوية C18، طور معكوس",
  ],
  "c8 organic/inorganic hybrid silica, reversed phase": [
    "C8 有机/无机杂化硅胶，反相", "C8 有機・無機ハイブリッドシリカ、逆相",
    "C8 유기/무기 하이브리드 실리카, 역상", "Гибридный органо-неорганический силикагель C8, обращённая фаза",
    "Sílice híbrida orgánica/inorgánica C8, fase inversa", "Sílica híbrida orgânica/inorgânica C8, fase reversa",
    "سيليكا هجينة عضوية/غير عضوية C8، طور معكوس",
  ],
  "pentafluorophenyl-bonded organic/inorganic hybrid silica": [
    "五氟苯基键合有机/无机杂化硅胶", "ペンタフルオロフェニル結合有機・無機ハイブリッドシリカ",
    "펜타플루오로페닐 결합 유기/무기 하이브리드 실리카",
    "Органо-неорганический гибридный силикагель с привитыми пентафторфенильными группами",
    "Sílice híbrida orgánica/inorgánica con grupos pentafluorofenilo",
    "Sílica híbrida orgânica/inorgânica com grupos pentafluorofenilo",
    "سيليكا هجينة عضوية/غير عضوية مرتبطة بخماسي فلورو فينيل",
  ],
  "phenylbutyl-bonded organic/inorganic hybrid silica": [
    "苯丁基键合有机/无机杂化硅胶", "フェニルブチル結合有機・無機ハイブリッドシリカ",
    "페닐부틸 결합 유기/무기 하이브리드 실리카",
    "Органо-неорганический гибридный силикагель с привитыми фенилбутильными группами",
    "Sílice híbrida orgánica/inorgánica con grupos fenilbutilo",
    "Sílica híbrida orgânica/inorgânica com grupos fenilbutilo",
    "سيليكا هجينة عضوية/غير عضوية مرتبطة بفينيل بوتيل",
  ],
  "dihydroxypropyl-bonded organic/inorganic hybrid silica, hilic": [
    "二羟丙基键合有机/无机杂化硅胶，HILIC",
    "ジヒドロキシプロピル結合有機・無機ハイブリッドシリカ、HILIC",
    "디하이드록시프로필 결합 유기/무기 하이브리드 실리카, HILIC",
    "Органо-неорганический гибридный силикагель с привитыми дигидроксипропильными группами, HILIC",
    "Sílice híbrida orgánica/inorgánica con grupos dihidroxipropilo, HILIC",
    "Sílica híbrida orgânica/inorgânica com grupos di-hidroxipropilo, HILIC",
    "سيليكا هجينة عضوية/غير عضوية مرتبطة بثنائي هيدروكسي بروبيل، HILIC",
  ],
  "c18 (rp18), endcapped": [
    "C18（RP18），封端", "C18（RP18）、エンドキャップ済み", "C18(RP18), 엔드캡 처리",
    "C18 (RP18), эндкеппированный", "C18 (RP18), con sellado final",
    "C18 (RP18), com encapamento final", "C18 (RP18)، مُغلق الطرف",
  ],
  "c8 (rp8), endcapped": [
    "C8（RP8），封端", "C8（RP8）、エンドキャップ済み", "C8(RP8), 엔드캡 처리",
    "C8 (RP8), эндкеппированный", "C8 (RP8), con sellado final",
    "C8 (RP8), com encapamento final", "C8 (RP8)، مُغلق الطرف",
  ],
  "c18, endcapped, base-deactivated silica": [
    "C18，封端，碱去活硅胶", "C18、エンドキャップ済み、塩基不活性化シリカ",
    "C18, 엔드캡 처리, 염기 불활성화 실리카", "C18, эндкеппированный, щелочно-дезактивированный силикагель",
    "C18, con sellado final, sílice desactivada para bases",
    "C18, com encapamento final, sílica desativada para bases",
    "C18، مُغلق الطرف، سيليكا مُعطَّلة قاعديًا",
  ],
  "c18 reversed-phase silica": [
    "C18 反相硅胶", "C18 逆相シリカ", "C18 역상 실리카",
    "Силикагель C18 обращённой фазы", "Sílice C18 de fase inversa",
    "Sílica C18 de fase reversa", "سيليكا C18 ذات الطور المعكوس",
  ],
  "c8 reversed-phase silica": [
    "C8 反相硅胶", "C8 逆相シリカ", "C8 역상 실리카",
    "Силикагель C8 обращённой фазы", "Sílice C8 de fase inversa",
    "Sílica C8 de fase reversa", "سيليكا C8 ذات الطور المعكوس",
  ],
  "dc18 c18 reversed-phase silica": [
    "dC18 C18 反相硅胶", "dC18 C18 逆相シリカ", "dC18 C18 역상 실리카",
    "dC18 C18, силикагель обращённой фазы", "dC18 C18, sílice de fase inversa",
    "dC18 C18, sílica de fase reversa", "dC18 C18، سيليكا ذات الطور المعكوس",
  ],
  "t3 c18 silica reversed-phase": [
    "T3 C18 硅胶反相", "T3 C18 シリカ逆相", "T3 C18 실리카 역상",
    "T3 C18, силикагель обращённой фазы", "T3 C18, sílice de fase inversa",
    "T3 C18, sílica de fase reversa", "T3 C18، سيليكا ذات الطور المعكوس",
  ],
  "hss t3 c18 silica reversed-phase": [
    "HSS T3 C18 硅胶反相", "HSS T3 C18 シリカ逆相", "HSS T3 C18 실리카 역상",
    "HSS T3 C18, силикагель обращённой фазы", "HSS T3 C18, sílice de fase inversa",
    "HSS T3 C18, sílica de fase reversa", "HSS T3 C18، سيليكا ذات الطور المعكوس",
  ],
  "beh c18 reversed-phase hybrid": [
    "BEH C18 反相杂化", "BEH C18 逆相ハイブリッド", "BEH C18 역상 하이브리드",
    "BEH C18, гибрид обращённой фазы", "BEH C18, híbrido de fase inversa",
    "BEH C18, híbrido de fase reversa", "BEH C18، هجين ذو طور معكوس",
  ],
  "beh c8 reversed-phase hybrid": [
    "BEH C8 反相杂化", "BEH C8 逆相ハイブリッド", "BEH C8 역상 하이브리드",
    "BEH C8, гибрид обращённой фазы", "BEH C8, híbrido de fase inversa",
    "BEH C8, híbrido de fase reversa", "BEH C8، هجين ذو طور معكوس",
  ],
  "beh phenyl-hexyl reversed-phase hybrid": [
    "BEH 苯基己基反相杂化", "BEH フェニルヘキシル逆相ハイブリッド",
    "BEH 페닐헥실 역상 하이브리드", "BEH фенилгексил, гибрид обращённой фазы",
    "BEH fenil-hexilo, híbrido de fase inversa", "BEH fenil-hexilo, híbrido de fase reversa",
    "BEH فينيل هكسيل، هجين ذو طور معكوس",
  ],
  "beh shield rp18 c18 reversed-phase hybrid": [
    "BEH Shield RP18 C18 反相杂化", "BEH Shield RP18 C18 逆相ハイブリッド",
    "BEH Shield RP18 C18 역상 하이브리드", "BEH Shield RP18 C18, гибрид обращённой фазы",
    "BEH Shield RP18 C18, híbrido de fase inversa", "BEH Shield RP18 C18, híbrido de fase reversa",
    "BEH Shield RP18 C18، هجين ذو طور معكوس",
  ],
  "beh amide hilic hybrid": [
    "BEH 酰胺 HILIC 杂化", "BEH アミド HILIC ハイブリッド", "BEH 아미드 HILIC 하이브리드",
    "BEH амид, гибрид HILIC", "BEH amida, híbrido HILIC", "BEH amida, híbrido HILIC",
    "BEH أميد، هجين HILIC",
  ],
  "beh hybrid c18 reversed-phase xp": [
    "BEH 杂化 C18 反相 XP", "BEH ハイブリッド C18 逆相 XP", "BEH 하이브리드 C18 역상 XP",
    "BEH гибрид C18 обращённой фазы XP", "BEH híbrido C18 fase inversa XP",
    "BEH híbrido C18 fase reversa XP", "BEH هجين C18 ذو طور معكوس XP",
  ],
  "unbonded beh hilic hybrid": [
    "未键合 BEH HILIC 杂化", "未結合 BEH HILIC ハイブリッド", "미결합 BEH HILIC 하이브리드",
    "Непривитый BEH гибрид HILIC", "BEH híbrido HILIC sin fase bonded",
    "BEH híbrido HILIC sem fase ligada", "هجين BEH HILIC غير مرتبط",
  ],
  "unbonded beh hybrid substrate": [
    "未键合 BEH 杂化基质", "未結合 BEH ハイブリッド基材", "미결합 BEH 하이브리드 기질",
    "Непривитая гибридная подложка BEH", "Sustrato híbrido BEH sin fase bonded",
    "Substrato híbrido BEH sem fase ligada", "ركيزة BEH هجينة غير مرتبطة",
  ],
  "csh hybrid reversed-phase": [
    "CSH 杂化反相", "CSH ハイブリッド逆相", "CSH 하이브리드 역상",
    "CSH, гибрид обращённой фазы", "CSH, híbrido de fase inversa",
    "CSH, híbrido de fase reversa", "CSH، هجين ذو طور معكوس",
  ],
  "csh hybrid phenyl-hexyl reversed-phase": [
    "CSH 杂化苯基己基反相", "CSH ハイブリッドフェニルヘキシル逆相",
    "CSH 하이브리드 페닐헥실 역상", "CSH фенилгексил, гибрид обращённой фазы",
    "CSH fenil-hexilo, híbrido de fase inversa", "CSH fenil-hexilo, híbrido de fase reversa",
    "CSH فينيل هكسيل، هجين ذو طور معكوس",
  ],
  "evo c18 core-shell": [
    "EVO C18 核壳型", "EVO C18 コアシェル", "EVO C18 코어-셸",
    "EVO C18, ядро-оболочка", "EVO C18, núcleo-corteza", "EVO C18, núcleo-casca",
    "EVO C18، نواة-قشرة",
  ],
  "f5 core-shell pentafluorophenyl propyl": [
    "F5 核壳型五氟苯丙基", "F5 コアシェルペンタフルオロフェニルプロピル",
    "F5 코어-셸 펜타플루오로페닐프로필", "F5 ядро-оболочка, пентафторфенилпропил",
    "F5 núcleo-corteza, pentafluorofenilpropilo", "F5 núcleo-casca, pentafluorofenilpropilo",
    "F5 نواة-قشرة، بنتافلورو فينيل بروبيل",
  ],
  "hydroxylated polymethacrylate": [
    "羟基化聚甲基丙烯酸酯", "水酸化ポリメタクリレート", "하이드록실화 폴리메타크릴레이트",
    "Гидроксилированный полиметакрилат", "Polimetacrilato hidroxilado",
    "Polimetacrilato hidroxilado", "بولي ميثاكريلات مُهدرَج",
  ],
  "hydrophilic polymethacrylate": [
    "亲水聚甲基丙烯酸酯", "親水性ポリメタクリレート", "친수성 폴리메타크릴레이트",
    "Гидрофильный полиметакрилат", "Polimetacrilato hidrofílico",
    "Polimetacrilato hidrofílico", "بولي ميثاكريلات محب للماء",
  ],
  "hydrophilic methacrylate": [
    "亲水甲基丙烯酸酯", "親水性メタクリレート", "친수성 메타크릴레이트",
    "Гидрофильный метакрилат", "Metacrilato hidrofílico", "Metacrilato hidrofílico",
    "ميثاكريلات محب للماء",
  ],
  "polymethacrylate with cationic surface groups": [
    "带阳离子表面基团的聚甲基丙烯酸酯", "カチオン性表面基を持つポリメタクリレート",
    "양이온 표면기를 지닌 폴리메타크릴레이트", "Полиметакрилат с катионными поверхностными группами",
    "Polimetacrilato con grupos superficiales catiónicos", "Polimetacrilato com grupos superficiais catiónicos",
    "بولي ميثاكريلات بمجموعات سطحية كاتيونية",
  ],
  "cross-linked poly(styrene/divinylbenzene)": [
    "交联聚（苯乙烯/二乙烯基苯）", "架橋ポリ（スチレン/ジビニルベンゼン）",
    "가교 폴리(스티렌/디비닐벤젠)", "Сшитый поли(стирол/дивинилбензол)",
    "Poli(estireno/divinilbenceno) reticulado", "Poli(estireno/divinilbenzeno) reticulado",
    "بولي(ستيرين/ثنائي فينيل بنزين) مُشابك",
  ],
  "crossbond polyethylene glycol": [
    "交联键合聚乙二醇", "架橋結合ポリエチレングリコール", "가교 결합 폴리에틸렌글리콜",
    "Сшитый полиэтиленгликоль", "Polietilenglicol entrecruzado",
    "Polietilenoglicol reticulado", "بولي إيثيلين جليكول مُشابك",
  ],
  "silica-based aqueous sec/gfc phase": [
    "硅胶基质水相 SEC/GFC 固定相", "シリカ系水系 SEC/GFC 固定相",
    "실리카계 수성 SEC/GFC 고정상", "Силикагелевая фаза для водной SEC/GFC",
    "Fase de sílice para SEC/GFC acuosa", "Fase de sílica para SEC/GFC aquosa",
    "طور سيليكا مائي SEC/GFC",
  ],
  "rigid polymer mixed-bed sec phase": [
    "刚性聚合物混合床 SEC 固定相", "硬質ポリマー混合床 SEC 固定相",
    "강성 폴리머 혼합층 SEC 고정상", "Жёсткий полимер, смешанный слой, фаза SEC",
    "Polímero rígido, lecho mixto, fase SEC", "Polímero rígido, leito misto, fase SEC",
    "بوليمر صلب ذو طبقة مختلطة SEC",
  ],
  "rigid polymer multipore sec phase": [
    "刚性聚合物多孔 SEC 固定相", "硬質ポリマーマルチポア SEC 固定相",
    "강성 폴리머 다공성 SEC 고정상", "Жёсткий полимер, мультипористая фаза SEC",
    "Polímero rígido, fase SEC multiporo", "Polímero rígido, fase SEC multiporos",
    "بوليمر صلب متعدد المسام SEC",
  ],
  "rigid polymer": [
    "刚性聚合物", "硬質ポリマー", "강성 폴리머", "Жёсткий полимер",
    "Polímero rígido", "Polímero rígido", "بوليمر صلب",
  ],
  "polymer": [
    "聚合物", "ポリマー", "폴리머", "Полимер", "Polímero", "Polímero", "بوليمر",
  ],
  "silica with hydrophilic diol-type bonded phase": [
    "二醇型亲水键合相硅胶", "親水性ジオール型結合相シリカ",
    "친수성 디올형 결합상 실리카", "Силикагель с гидрофильной диольной привитой фазой",
    "Sílice con fase hidrofílica de tipo diol", "Sílica com fase hidrofílica de tipo diol",
    "سيليكا بطور مرتبط محب للماء من نوع ديول",
  ],
  "silica-based reversed phase": [
    "硅胶基质反相固定相", "シリカ系逆相固定相", "실리카계 역상 고정상",
    "Силикагелевая обращённая фаза", "Fase inversa a base de sílice",
    "Fase reversa à base de sílica", "طور معكوس قائم على السيليكا",
  ],
  "silica hilic phase": [
    "硅胶 HILIC 固定相", "シリカ HILIC 固定相", "실리카 HILIC 고정상",
    "Силикагелевая фаза HILIC", "Fase HILIC de sílice", "Fase HILIC de sílica",
    "طور سيليكا HILIC",
  ],
  "c18-bonded silica": [
    "C18 键合硅胶", "C18 結合シリカ", "C18 결합 실리카",
    "Силикагель с привитой фазой C18", "Sílice con fase C18", "Sílica com fase C18",
    "سيليكا مرتبطة بـ C18",
  ],
  "c8-bonded silica": [
    "C8 键合硅胶", "C8 結合シリカ", "C8 결합 실리카",
    "Силикагель с привитой фазой C8", "Sílice con fase C8", "Sílica com fase C8",
    "سيليكا مرتبطة بـ C8",
  ],
  "c18-bonded silica spe sorbent": [
    "C18 键合硅胶固相萃取吸附剂", "C18 結合シリカ SPE 吸着剤",
    "C18 결합 실리카 고상추출 흡착제", "Сорбент ТФЭ на основе силикагеля с фазой C18",
    "Adsorbente SPE de sílice con fase C18", "Adsorbente SPE de sílica com fase C18",
    "مادة امتزاز استخلاص صلب من سيليكا C18",
  ],
  "cyano-bonded silica spe sorbent": [
    "氰基键合硅胶固相萃取吸附剂", "シアノ結合シリカ SPE 吸着剤",
    "시아노 결합 실리카 고상추출 흡착제", "Сорбент ТФЭ на основе силикагеля с цианофазой",
    "Adsorbente SPE de sílice con fase ciano", "Adsorbente SPE de sílica com fase ciano",
    "مادة امتزاز استخلاص صلب من سيليكا سيانو",
  ],
  "silica gel (sioh) spe sorbent": [
    "硅胶（SiOH）固相萃取吸附剂", "シリカゲル（SiOH）SPE 吸着剤",
    "실리카겔(SiOH) 고상추출 흡착제", "Сорбент ТФЭ на силикагеле (SiOH)",
    "Adsorbente SPE de gel de sílice (SiOH)", "Adsorbente SPE de gel de sílica (SiOH)",
    "مادة امتزاز استخلاص صلب من هلام السيليكا (SiOH)",
  ],
  "florisil spe sorbent": [
    "Florisil 硅镁型固相萃取吸附剂", "フロリジル SPE 吸着剤",
    "플로리실 고상추출 흡착제", "Сорбент ТФЭ Флоризил",
    "Adsorbente SPE Florisil", "Adsorbente SPE Florisil", "مادة امتزاز استخلاص صلب Florisil",
  ],
  "mcx mixed-mode polymeric spe sorbent": [
    "MCX 混合模式聚合物固相萃取吸附剂", "MCX 混合モードポリマー SPE 吸着剤",
    "MCX 혼합 모드 폴리머 고상추출 흡착제", "Полимерный сорбент ТФЭ смешанного режима MCX",
    "Adsorbente SPE polimérico de modo mixto MCX", "Adsorbente SPE polimérico de modo misto MCX",
    "مادة امتزاز استخلاص صلب بوليمرية متعددة الأطوار MCX",
  ],
  "quaternary ammonium": [
    "季铵", "第四級アンモニウム", "4차 암모늄", "Четвертичный аммоний",
    "Amonio cuaternario", "Amônio quaternário", "أمونيوم رباعي",
  ],
  "biphenyl": [
    "联苯", "ビフェニル", "비페닐", "Бифенил", "Bifenilo", "Bifenilo", "ثنائي فينيل",
  ],
  "phenyl-hexyl": [
    "苯基己基", "フェニルヘキシル", "페닐헥실", "Фенилгексил",
    "Fenil-hexilo", "Fenil-hexilo", "فينيل هكسيل",
  ],
  "cyclohexyl": [
    "环己基", "シクロヘキシル", "시클로헥실", "Циклогексил",
    "Ciclohexilo", "Ciclo-hexilo", "سيكلوهكسيل",
  ],
  "alumina a": [
    "氧化铝 A", "アルミナ A", "알루미나 A", "Оксид алюминия A",
    "Alúmina A", "Alumina A", "ألومينا A",
  ],
  "alumina b": [
    "氧化铝 B", "アルミナ B", "알루미나 B", "Оксид алюминия B",
    "Alúmina B", "Alumina B", "ألومينا B",
  ],
  "wax": [
    "聚乙二醇（Wax）", "ポリエチレングリコール（Wax）", "폴리에틸렌글리콜(Wax)",
    "ПЭГ (Wax)", "PEG (Wax)", "PEG (Wax)", "بولي إيثيلين جليكول (Wax)",
  ],
  "reversed phase endcapped": [
    "反相 / 封端", "逆相 / エンドキャップ済み", "역상 / 엔드캡 처리",
    "Обращённая фаза / эндкеппированный", "Fase inversa / con sellado final",
    "Fase reversa / com encapamento final", "طور معكوس / مُغلق الطرف",
  ],
};

/** Values that are trade designations, kept as recorded in every language. */
export const PHASE_TYPE_CODES = new Set([
  "300sb-c18", "aq-c18", "bonus-rp", "c18",
  "c18(2)", "c2", "c4", "c8",
  "chiralcel od-3", "chiralcel od-h", "chiralcel oj-3", "chiralcel oj-h",
  "chiralcel oz-3", "chiralcel oz-h", "chiralpak ad-3", "chiralpak ad-h",
  "chiralpak as-3", "chiralpak as-h", "chiralpak ay-3", "chiralpak ay-h",
  "chiralpak ia-3", "chiralpak ib-3", "chiralpak ic-3", "chiralpak id-3",
  "chiralpak ie-3", "chiralpak if-3", "chiralpak ig-3", "chiralpak ih-3",
  "chiralpak ij-3", "chiralpak ik-3", "chiralpak im-3", "chiralpak ma(+)",
  "chiralpak wh", "cn-e", "crownpak cr(+)", "crownpak cr(-)",
  "db-1", "db-1701", "db-17ms", "db-1ms",
  "db-225", "db-23", "db-5", "db-5ms",
  "db-624", "db-ffap", "db-wax", "dcpak p4vp",
  "ec-c18", "ec-c8", "eclipse plus c18", "eclipse plus c8",
  "eclipse xdb-c18", "envirelut", "evo c18", "extend-c18",
  "f5", "hilic", "hp-1", "hp-5",
  "hp-5ms", "hph-c18", "lms", "nexus",
  "original nh2", "pfp", "plexa", "polymethacrylate",
  "ppl", "psa", "sax", "sb-aq",
  "sb-c18", "sb-c8", "sb-phenyl", "scx",
  "sp-c18", "xb-c18",
]);

function key(value: string): string {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

function languageKey(language: string | null | undefined): SeoLanguage {
  const short = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return (ORDER as string[]).includes(short) ? (short as SeoLanguage) : "en";
}

/**
 * Localises a descriptive phase type. A designation, an English request, or an
 * unknown value comes back exactly as recorded.
 */
export function phaseTypeName(
  value: string | null | undefined,
  language: string | null | undefined,
): string {
  const raw = (value ?? "").trim();
  if (!raw) return "";
  const lang = languageKey(language);
  if (lang === "en") return raw;
  const entry = PHASE_TYPE_NAMES[key(raw)];
  if (!entry) return raw;
  const index = ORDER.indexOf(lang);
  return entry[index] || raw;
}

export function phaseTypeLanguages(): SeoLanguage[] {
  return [...ORDER];
}

/** Filter chips hold several recorded values; Arabic uses its own separator. */
export function phaseTypeList(
  values: readonly (string | null | undefined)[] | null | undefined,
  language: string | null | undefined,
): string {
  const labels = (values ?? [])
    .map((value) => phaseTypeName(value, language))
    .filter((label): label is string => Boolean(label));
  const separator = languageKey(language) === "ar" ? "، " : ", ";
  return labels.join(separator);
}
