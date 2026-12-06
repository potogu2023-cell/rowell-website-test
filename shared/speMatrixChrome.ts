import type { SeoLanguage } from "./static-seo";

/**
 * Page furniture for an SPE series matrix (`/products/matrix/<slug>`).
 *
 * The series name, the part numbers and the bed/volume/pore values are recorded
 * data and stay as recorded; only the frame around them is translated. The table
 * is the page, so there is no long body that would need a full translation
 * before a language may be listed.
 */
export interface SpeMatrixChrome {
  /** `{{series}}` is replaced with the recorded series name. */
  title: string;
  description: string;
  bodyNote: string;
}

export const SPE_MATRIX_CHROME: Record<SeoLanguage, SpeMatrixChrome> = {
  en: {
    title: "{{series}} SPE Cartridges | ROWELL",
    description:
      "Compare recorded {{series}} SPE cartridge variants by bed mass, volume, particle size, and part number.",
    bodyNote: "Review recorded catalog variants and confirm the exact part number before method use.",
  },
  zh: {
    title: "{{series}} SPE 小柱 | ROWELL",
    description: "按填料量、容积、粒径与货号比较已记录的 {{series}} SPE 小柱规格。",
    bodyNote: "请核对目录中已记录的规格，并在用于方法之前确认准确货号。",
  },
  ja: {
    title: "{{series}} SPE カートリッジ | ROWELL",
    description:
      "記録された {{series}} SPE カートリッジのバリエーションを、充填量・容量・粒子径・品番で比較できます。",
    bodyNote: "カタログに記録されたバリエーションを確認し、分析法で使用する前に正確な品番を確認してください。",
  },
  ko: {
    title: "{{series}} SPE 카트리지 | ROWELL",
    description: "기록된 {{series}} SPE 카트리지 사양을 충진량, 용량, 입자 크기, 품번 기준으로 비교하십시오.",
    bodyNote: "카탈로그에 기록된 사양을 검토하고 방법에 사용하기 전에 정확한 품번을 확인하십시오.",
  },
  ru: {
    title: "{{series}}: картриджи SPE | ROWELL",
    description:
      "Сравните зарегистрированные варианты картриджей SPE {{series}} по массе сорбента, объёму, размеру частиц и номеру по каталогу.",
    bodyNote: "Просмотрите зарегистрированные варианты каталога и уточните точный номер до использования в методике.",
  },
  es: {
    title: "{{series}} Cartuchos SPE | ROWELL",
    description:
      "Compare las variantes registradas de cartuchos SPE {{series}} por masa de lecho, volumen, tamaño de partícula y número de referencia.",
    bodyNote:
      "Revise las variantes registradas en el catálogo y confirme el número de referencia exacto antes de usar el producto en un método.",
  },
  pt: {
    title: "{{series}} Cartuchos SPE | ROWELL",
    description:
      "Compare as variantes registradas de cartuchos SPE {{series}} por massa do leito, volume, tamanho de partícula e número de referência.",
    bodyNote:
      "Revise as variantes registradas no catálogo e confirme o número de referência exato antes de usar o produto em um método.",
  },
  ar: {
    title: "{{series}} خراطيش SPE | ROWELL",
    description:
      "قارن خيارات خراطيش SPE {{series}} المسجّلة حسب كتلة الطبقة والحجم وحجم الجسيمات ورقم القطعة.",
    bodyNote: "راجع الخيارات المسجّلة في الكتالوج وتأكّد من رقم القطعة الدقيق قبل الاستخدام في الطريقة.",
  },
};

export function speMatrixChrome(language?: string | null): SpeMatrixChrome {
  const value = (language ?? "").trim().toLowerCase().split(/[-_]/)[0];
  return (SPE_MATRIX_CHROME as Record<string, SpeMatrixChrome>)[value] ?? SPE_MATRIX_CHROME.en;
}

export function fillSeriesName(template: string, seriesName: string): string {
  return template.replace(/\{\{series\}\}/g, seriesName);
}
