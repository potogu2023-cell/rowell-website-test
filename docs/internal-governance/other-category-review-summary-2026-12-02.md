# `Other` 分类审阅摘要（内部）

- `category=Other` 记录：2460 条。
- 目的：建立人工复核优先级，不自动修改任何分类。
- 关键词命中可多选；命中只是候选，不是事实确认。
- 安全状态：不写数据库、不改分类、不改 slug、不改 URL、不发布。

## 候选产品线关键词命中（可多选）

| 候选产品线                    | 命中记录数 |
| ----------------------------- | ---------: |
| HPLC/LC column                |       1493 |
| SPE / sample preparation      |        555 |
| Guard / frit / filter         |        351 |
| Tubing / fitting / connector  |        268 |
| Injection / valve / syringe   |         65 |
| Vial / cap / septum           |         42 |
| Syringe filter / membrane     |         35 |
| Well plate / collection plate |         14 |
| Standard / reference material |         11 |

## 品牌分布（前 30）

| 品牌          | 记录数 |
| ------------- | -----: |
| Thermo Fisher |    358 |
| Daicel        |    299 |
| Agilent       |    272 |
| Waters        |    249 |
| Shimadzu      |    196 |
| Phenomenex    |    187 |
| Restek        |    170 |
| Merck         |    156 |
| ACE           |    143 |
| Avantor       |    131 |
| Develosil     |    118 |
| Tosoh         |     95 |
| YMC           |     86 |

## 当前状态

| status   | 记录数 |
| -------- | -----: |
| active   |   2353 |
| inactive |    107 |

## 无关键词命中记录

共 350 条，必须优先人工查看原始证据，不能依据空缺信息猜测分类。

## 人工复核顺序

1. 优先核验名称中明确出现 column、SPE、syringe filter、vial/cap/septum 的记录。
2. 对每条候选记录核对官方目录、规格和产品类型；关键词命中不直接等于分类事实。
3. 同时检查 `products` 与 `standards_products` 的物理隔离，标准品不得因名称关键词被迁入耗材分类。
4. 对证据不足、名称为空或多个候选产品线同时命中的记录保持 `Other`，等待证据。
5. 只有形成字段级、可回滚、经人工批准的变更清单后，才考虑未来受控写入。
