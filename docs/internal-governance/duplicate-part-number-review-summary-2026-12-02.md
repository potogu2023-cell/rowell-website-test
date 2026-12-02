# 重复标准化料号审阅摘要（内部）

- 重复组：23 组。
- 涉及记录：46 条。
- 归一化规则：转大写并移除非字母数字字符；这是发现候选重复的规则，不是合并依据。
- 安全状态：不合并、不删除、不修改料号、不修改 slug、不写数据库。

## 审阅原则

同一归一化料号可能代表同一产品，也可能只是格式差异、不同品牌记录、不同包装或不同技术变体。任何合并或保留决策都必须核对官方目录、规格、品牌和原始证据；仅凭字符串相同不得自动处理。

## 重复组逐组对比

| 归一化料号     | 记录 ID | 原始料号                                     | 品牌          | 名称                                                                                      | status   | slug                     | 规格 |
| -------------- | ------- | -------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------- | -------- | ------------------------ | ---- |
| 17126104630    | 30067   | 17126-104630                                 | Thermo Fisher | Accucore C18, 2.6 um, 4.6 x 100 mm                                                        | active   | 17126-104630             | 无   |
| ↳              | 120088  | 17-126-104630                                | Thermo Fisher | Accucore C18, 2.6 um, 4.6 x 100 mm                                                        | inactive | 17-126-104630            | 无   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 17126152130    | 120091  | 17-126-152130                                | Thermo Fisher | Accucore C18, 2.6 um, 2.1 x 150 mm                                                        | inactive | 17-126-152130            | 无   |
| ↳              | 150051  | 17126-152130                                 | Thermo Fisher | Accucore™ C18 HPLC Columns                                                               | active   | thermofisher-17126152130 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 17126153030    | 120092  | 17-126-153030                                | Thermo Fisher | Accucore C18, 2.6 um, 3 x 150 mm                                                          | inactive | 17-126-153030            | 无   |
| ↳              | 150052  | 17126-153030                                 | Thermo Fisher | Accucore™ C18 HPLC Columns                                                               | active   | thermofisher-17126153030 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 17126154630    | 120090  | 17-126-154630                                | Thermo Fisher | Accucore C18, 2.6 um, 4.6 x 150 mm                                                        | inactive | 17-126-154630            | 无   |
| ↳              | 150053  | 17126-154630                                 | Thermo Fisher | Accucore™ C18 HPLC Columns                                                               | active   | thermofisher-17126154630 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 25002103030    | 120073  | 25002103030                                  | Thermo Fisher | Hypersil GOLD C18, 1.9 um, 3 x 100 mm                                                     | inactive | 25002103030              | 无   |
| ↳              | 150069  | 25002-103030                                 | Thermo Fisher | Hypersil GOLD™ C18 Selectivity HPLC Columns                                              | active   | thermofisher-25002103030 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 25002104630    | 120075  | 25-002-104630                                | Thermo Fisher | Hypersil GOLD C18, 2 um, 4.6 x 100 mm                                                     | inactive | 25-002-104630            | 无   |
| ↳              | 150070  | 25002-104630                                 | Thermo Fisher | Hypersil GOLD™ C18 Selectivity HPLC Columns                                              | active   | thermofisher-25002104630 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 25003152130    | 120078  | 25003152130                                  | Thermo Fisher | Hypersil GOLD C18, 3 um, 2.1 x 150 mm                                                     | inactive | 25003152130              | 无   |
| ↳              | 150087  | 25003-152130                                 | Thermo Fisher | Hypersil GOLD™ C18 Selectivity HPLC Columns                                              | active   | thermofisher-25003152130 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 25003153030    | 120079  | 25003153030                                  | Thermo Fisher | Hypersil GOLD C18, 3 um, 3 x 150 mm                                                       | inactive | 25003153030              | 无   |
| ↳              | 150088  | 25003-153030                                 | Thermo Fisher | Hypersil GOLD™ C18 Selectivity HPLC Columns                                              | active   | thermofisher-25003153030 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 25003154630    | 120080  | 25003154630                                  | Thermo Fisher | Hypersil GOLD C18, 3 um, 4.6 x 150 mm                                                     | inactive | 25003154630              | 无   |
| ↳              | 150090  | 25003-154630                                 | Thermo Fisher | Hypersil GOLD™ C18 Selectivity HPLC Columns                                              | active   | thermofisher-25003154630 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 25005104630    | 120074  | 25005104630                                  | Thermo Fisher | Hypersil GOLD C18, 5 um, 4.6 x 100 mm                                                     | inactive | 25005104630              | 无   |
| ↳              | 150100  | 25005-104630                                 | Thermo Fisher | Hypersil GOLD™ C18 Selectivity HPLC Columns                                              | active   | thermofisher-25005104630 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 25005152130    | 120081  | 25005152130                                  | Thermo Fisher | Hypersil GOLD C18, 5 um, 2.1 x 150 mm                                                     | inactive | 25005152130              | 无   |
| ↳              | 150101  | 25005-152130                                 | Thermo Fisher | Hypersil GOLD™ C18 Selectivity HPLC Columns                                              | active   | thermofisher-25005152130 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 25005153030    | 120082  | 25005153030                                  | Thermo Fisher | Hypersil GOLD C18, 5 um, 3 x 150 mm                                                       | inactive | 25005153030              | 无   |
| ↳              | 150102  | 25005-153030                                 | Thermo Fisher | Hypersil GOLD™ C18 Selectivity HPLC Columns                                              | active   | thermofisher-25005153030 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 25005154630    | 120076  | 25005154630                                  | Thermo Fisher | Hypersil GOLD C18, 5 um, 4.6 x 150 mm                                                     | inactive | 25005154630              | 无   |
| ↳              | 150104  | 25005-154630                                 | Thermo Fisher | Hypersil GOLD™ C18 Selectivity HPLC Columns                                              | active   | thermofisher-25005154630 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 25005254630    | 120083  | 25005254630                                  | Thermo Fisher | Hypersil GOLD C18, 5 um, 4.6 x 250 mm                                                     | inactive | 25005254630              | 无   |
| ↳              | 150106  | 25005-254630                                 | Thermo Fisher | Hypersil GOLD™ C18 Selectivity HPLC Columns                                              | active   | thermofisher-25005254630 | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 260980200      | 120097  | 26-098-0200                                  | Thermo Fisher | TraceGOLD TG-5MS, 0.1 um, 0.1 mm x 10 m                                                   | inactive | 26-098-0200              | 无   |
| ↳              | 150119  | 26098-0200                                   | Thermo Fisher | TraceGOLD™ TG-5MS GC Columns, 0.25μm, 0.25mm I.D., 30m length                            | active   | thermofisher-260980200   | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 260981420      | 120099  | 26-098-1420                                  | Thermo Fisher | TraceGOLD TG-5MS, 0.25 um, 0.25 mm x 30 m                                                 | inactive | 26-098-1420              | 无   |
| ↳              | 180021  | 26098-1420                                   | Thermo Fisher | TraceGOLD TG-5MS, 0.25mm x 30m, 0.25um film                                               | active   | THER-26098-1420          | 无   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 260981440      | 120100  | 26-098-1440                                  | Thermo Fisher | TraceGOLD TG-5MS, 0.25 um, 0.53 mm x 30 m                                                 | inactive | 26-098-1440              | 无   |
| ↳              | 180023  | 26098-1440                                   | Thermo Fisher | TraceGOLD TG-5MS, 0.53mm x 30m, 0.25um film                                               | active   | THER-26098-1440          | 无   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 260982240      | 120101  | 26-098-2240                                  | Thermo Fisher | TraceGOLD TG-5MS, 0.5 um, 0.32 mm x 30 m                                                  | inactive | 26-098-2240              | 无   |
| ↳              | 180024  | 26098-2240                                   | Thermo Fisher | TraceGOLD TG-5MS, 0.32mm x 30m, 0.5um film                                                | active   | THER-26098-2240          | 无   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 260982970      | 120102  | 26-098-2970                                  | Thermo Fisher | TraceGOLD TG-5MS, 1 um, 0.32 mm x 30 m                                                    | inactive | 26-098-2970              | 无   |
| ↳              | 180025  | 26098-2970                                   | Thermo Fisher | TraceGOLD TG-5MS, 0.32mm x 30m, 1um film                                                  | active   | THER-26098-2970          | 无   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| 420546010W     | 150769  | 420-546010W                                  | Phenomenex    | Guard Column Fusion C8, 5µm, 4.6x10                                                       | active   | phenomenex-420546010w    | 有   |
| ↳              | 151229  | 420-546010W                                  | Develosil     | Develosil Guard Column 420-546010W                                                        | active   | develosil-420546010w     | 无   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| ACE1110103GD   | 150934  | ACE-111-0103GD                               | ACE           | Avantor® ACE® Guard Cartridge, C18 3 µm, 1.0x10 mm                                      | inactive | ace-ace1110103gd         | 有   |
| ↳              | 151119  | ACE-111-0103GD                               | Avantor       | ACE C18 Guard Cartridge, 100 Å, 3 µm, for 3.0, 4.0 and 4.6 mm ID Analytical Columns, 5/pk | active   | avantor-ace1110103gd     | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| ACE1210103GD   | 150992  | ACE-121-0103GD                               | ACE           | Avantor® ACE® Guard Cartridge, C18-Amide 3 µm, 1.0x10 mm                                | inactive | ace-ace1210103gd         | 有   |
| ↳              | 151140  | ACE-121-0103GD                               | Avantor       | ACE® Guard Cartridge C18 5µm                                                             | active   | avantor-ace1210103gd     | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |
| ACE1220103GD   | 151017  | ACE-122-0103GD                               | ACE           | Avantor® ACE® Guard Cartridge, CN-ES 3 µm, 1.0x10 mm                                    | active   | ace-ace1220103gd         | 有   |
| ↳              | 151143  | ACE-122-0103GD                               | Avantor       | ACE® Guard Cartridge C8 5µm                                                              | active   | avantor-ace1220103gd     | 有   |
| **审阅组小结** | colspan | 需核验是否同一物理产品、不同包装或跨品牌误报 |               |                                                                                           |          |                          |

## 自动统计（仅用于排序）

| 指标                 | 数值 |
| -------------------- | ---: |
| 含多个品牌的重复组   |    4 |
| 含多个 slug 的重复组 |   23 |
| 含不同名称的重复组   |   22 |

## 后续人工字段

1. 核对官方品牌与官方原厂料号是否完全一致。
2. 核对规格、包装量、尺寸、固定相、粒径和孔径等是否一致。
3. 确认哪个记录拥有正确的 slug、图片、目录链接和技术文档链接。
4. 若只是格式差异，提出规范化建议但保留回滚值；若是合法变体，禁止合并。
5. 在证据不足时保持两条记录不变，并将该组标记为 `PENDING_MANUAL_EVIDENCE`。
