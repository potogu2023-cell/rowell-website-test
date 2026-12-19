/**
 * Localised boundary statement and small SSR-only link sentences shared by
 * server/_core/static-rich-body.ts. English is the source copy; the other
 * seven languages mirror the same meaning and must stay in sync with
 * shared/homeCopy.ts (heroNot / heroNote).
 */
import type { SeoLanguage } from "./static-seo";

export interface StaticBoundaryCopy {
  boundary: string;
  homeMethodLi: string;
  learningTitle: string;
  learningBody: string;
  learningMethodLink: string;
}

export const STATIC_BOUNDARY_COPY: Record<SeoLanguage, StaticBoundaryCopy> = {
  en: {
    boundary:
      "ROWELL is not a manufacturer and not an authorized distributor or official agent of any brand. Selection references only - price, stock, lead time and availability are confirmed for each inquiry.",
    homeMethodLi: "Select consumables by method: map a published method to recorded parts.",
    learningTitle: "Technical learning center",
    learningBody:
      "Published articles, resources and selection guides on HPLC, GC and SPE consumables: stationary-phase classes, dimensions, method context and workflow boundaries.",
    learningMethodLink: "Select consumables by method for a regulation-to-part-number map.",
  },
  zh: {
    boundary:
      "ROWELL 不是生产商，也不是任何品牌的授权经销商或官方代理。仅作选型参考——价格、库存、交期与可供情况按每次询价确认。",
    homeMethodLi: "按方法选择耗材：把已发布的方法映射到已记录货号。",
    learningTitle: "技术学习中心",
    learningBody:
      "已发布的 HPLC、GC 与 SPE 耗材文章、资源与选型指南：固定相分类、尺寸、方法背景与工作流边界。",
    learningMethodLink: "按方法选择耗材，查看从法规到货号的映射。",
  },
  ja: {
    boundary:
      "ROWELLはメーカーではなく、いかなるブランドの正規代理店・公式代理店でもありません。選定参考のみ——価格、在庫、納期、供給可否は問い合わせごとに確認します。",
    homeMethodLi: "メソッド別に消耗品を選択：公表されたメソッドを記録済み品番に対応付けます。",
    learningTitle: "テクニカル学習センター",
    learningBody:
      "HPLC・GC・SPE消耗品に関する公開記事、リソース、選定ガイド：固定相クラス、寸法、メソッドの背景、ワークフローの境界。",
    learningMethodLink: "メソッド別に消耗品を選択し、規制から品番への対応表をご覧ください。",
  },
  ko: {
    boundary:
      "ROWELL은 제조사가 아니며, 어떤 브랜드의 공인 대리점이나 공식 에이전트도 아닙니다. 선택 참고용이며 가격, 재고, 납기, 공급 가능 여부는 문의 시 확인합니다.",
    homeMethodLi: "메서드별 소모품 선택: 공개된 메서드를 기록된 품번에 매핑합니다.",
    learningTitle: "기술 학습 센터",
    learningBody:
      "HPLC·GC·SPE 소모품에 관한 공개 기사, 리소스, 선택 가이드: 고정상 등급, 치수, 메서드 맥락, 워크플로 경계.",
    learningMethodLink: "메서드별 소모품 선택에서 규정→품번 매핑을 확인하세요.",
  },
  ru: {
    boundary:
      "ROWELL не является производителем и не является авторизованным дистрибьютором или официальным агентом какой-либо марки. Только справочные материалы для подбора — цена, наличие, срок и доступность подтверждаются по каждому запросу.",
    homeMethodLi: "Подбор расходных материалов по методике: сопоставляйте опубликованную методику с учтёнными артикулами.",
    learningTitle: "Технический учебный центр",
    learningBody:
      "Опубликованные статьи, ресурсы и руководства по подбору расходных материалов для ВЭЖХ, ГХ и ТФЭ: классы неподвижных фаз, размеры, контекст методик и границы рабочих процессов.",
    learningMethodLink: "Подбор расходных материалов по методике: карта соответствия «регламент → артикул».",
  },
  es: {
    boundary:
      "ROWELL no es fabricante ni distribuidor autorizado ni agente oficial de ninguna marca. Solo referencias de selección: precio, existencias, plazo y disponibilidad se confirman en cada consulta.",
    homeMethodLi: "Seleccionar consumibles por método: asigne un método publicado a referencias registradas.",
    learningTitle: "Centro de aprendizaje técnico",
    learningBody:
      "Artículos publicados, recursos y guías de selección sobre consumibles de HPLC, GC y SPE: clases de fase estacionaria, dimensiones, contexto del método y límites del flujo de trabajo.",
    learningMethodLink: "Seleccione consumibles por método para ver la correspondencia regulación → referencia.",
  },
  pt: {
    boundary:
      "A ROWELL não é fabricante nem distribuidora autorizada ou agente oficial de nenhuma marca. Apenas referências de seleção — preço, estoque, prazo e disponibilidade são confirmados a cada consulta.",
    homeMethodLi: "Selecionar consumíveis por método: mapeie um método publicado para referências registradas.",
    learningTitle: "Centro de aprendizagem técnica",
    learningBody:
      "Artigos publicados, recursos e guias de seleção sobre consumíveis de HPLC, GC e SPE: classes de fase estacionária, dimensões, contexto do método e limites do fluxo de trabalho.",
    learningMethodLink: "Selecione consumíveis por método para ver o mapeamento regulamentação → referência.",
  },
  ar: {
    boundary:
      "ROWELL ليست مصنّعًا وليست موزعًا معتمدًا أو وكيلًا رسميًا لأي علامة تجارية. مراجع اختيار فقط — يُؤكد السعر والمخزون ومدة التسليم والتوفر عند كل استفسار.",
    homeMethodLi: "اختيار المستهلكات حسب الطريقة: اربط طريقة منشورة بأرقام القطع المسجلة.",
    learningTitle: "مركز التعلّم الفني",
    learningBody:
      "مقالات وموارد وأدلة اختيار منشورة حول مستهلكات HPLC وGC وSPE: فئات الطور الثابت، الأبعاد، سياق الطريقة، وحدود سير العمل.",
    learningMethodLink: "اختر المستهلكات حسب الطريقة للاطلاع على خريطة الربط من التنظيم إلى رقم القطعة.",
  },
};

export function staticBoundaryCopy(language: SeoLanguage): StaticBoundaryCopy {
  return STATIC_BOUNDARY_COPY[language] ?? STATIC_BOUNDARY_COPY.en;
}
