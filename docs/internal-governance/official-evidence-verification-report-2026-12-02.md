# 30 条原型候选官方证据核验报告（内部）

- 核验范围：30 条 `products` 原型候选；只读检索品牌官方产品页、官方目录或官方技术资料。
- 核验时间：2026-12-02。
- 结果用途：形成字段级人工预览，不构成生产写入批准。
- 原始结构化结果：`official-evidence-verification-raw-2026-12-02.json`。

## 结果统计

| 品牌   | 候选数 |
| ------ | -----: |
| Waters |      5 |
| Restek |     25 |

| 核验状态     | 数量 |
| ------------ | ---: |
| VERIFIED     |   28 |
| NOT_VERIFIED |    1 |
| PARTIAL      |    1 |

## 关键结论

28 条记录获得官方页面的直接匹配或明确技术字段证据，可进入下一步“字段级变更预览”，但仍不能直接写入生产。1 条 Waters 记录为部分匹配，1 条 Waters 记录未通过精确匹配，必须隔离，不能根据相邻料号自动修复。

## 必须隔离的 Waters 记录

| recordId | 料号      | 结论             | 禁止动作                                             |
| -------: | --------- | ---------------- | ---------------------------------------------------- |
|   151717 | 186003977 | NOT_VERIFIED；NO | 不写入新规格，不改名，不改尺寸，不把相邻料号当作替代 |
|   151722 | 186005302 | PARTIAL；NO      | 不写入新规格，不改名，不改尺寸，不把相邻料号当作替代 |

### 具体问题

- `151717 / Waters 186003977`：官方证据对应的是 BEH Shield RP18 VanGuard Pre-column，且为 2.1 mm × 5 mm、3/pk；候选记录写成 HSS T3、3.0 mm × 5 mm，不能确认。
- `151722 / Waters 186005302`：官方证据对应的是 CSH C18 Column、3 mm × 150 mm、1/pk，不是候选记录中的 VanGuard Pre-column、2.1 mm × 5 mm；相邻的 VanGuard 料号 186005303 不能直接替换。

## 可进入人工变更预览的范围

可以把官方页面明确写出的产品名称、料号、尺寸、粒径、固定相、pH、孔径、碳载量或 USP/L-code 文本整理为“拟写值候选”，但每个字段必须保留来源 URL、原始措辞和证据日期。不能把页面没有明确写出的字段补成空值以外的内容。

特别注意：Restek 官方页面通常使用 `Catalog No.`；这能证明目录号与官方产品匹配，但不能自动把字段语义升级为独立标注的 `manufacturerPartNumber`。

## 当前仍未确认的字段

以下字段在不同记录中仍有缺口，不能批量模板化填充：

- `usp_code`：20 条记录仍未确认或官方页面未明确提供。
- `carbon_load`：11 条记录仍未确认或官方页面未明确提供。
- `pore_size`：10 条记录仍未确认或官方页面未明确提供。
- `ph_range`：10 条记录仍未确认或官方页面未明确提供。
- `manufacturerpartnumber as a separately labeled field`：3 条记录仍未确认或官方页面未明确提供。
- `manufacturerpartnumber`：2 条记录仍未确认或官方页面未明确提供。
- `stationary_phase`：2 条记录仍未确认或官方页面未明确提供。
- `usp code`：2 条记录仍未确认或官方页面未明确提供。
- `manufacturerpartnumber label/value is not separately displayed on the page`：1 条记录仍未确认或官方页面未明确提供。
- `candidate product name`：1 条记录仍未确认或官方页面未明确提供。
- `hss t3 chemistry`：1 条记录仍未确认或官方页面未明确提供。
- `candidate dimension`：1 条记录仍未确认或官方页面未明确提供。

## 下一步建议

1. 先为 28 条 VERIFIED 记录生成字段级草稿预览，严格区分“官方原文确认”与“尚未确认”。
2. 将 151717 和 151722 保持 `EVIDENCE_NEEDED`，不纳入自动草稿写入。
3. 由人工审核字段级预览后，再决定是否进入 staging 事务演练；当前仍不写生产。
4. Product JSON-LD 继续不输出 Offer、价格、库存、交付或购买声明。
