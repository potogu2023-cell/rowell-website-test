# 官方证据到 products 字段映射审查（内部）

## 结论

当前不能把 28 条 VERIFIED 结果直接转换为生产写入。原因是只读快照显示 `specifications` 目前以 JSON 字符串保存，且已有字段存在语义风险：例如部分记录的 `ID` 值实际是柱长、`Length` 值实际是内径。如果现在批量覆盖这些键，可能把原有错误进一步固化，或者把官方字段写入错误列。

因此本轮只保留“官方原文证据”和“待人工批准的候选映射”，不生成自动 UPDATE。

## 已确认的模型字段

`products` 表中存在以下可承接字段：

- `manufacturerPartNumber`
- `specifications`
- `particleSize`
- `poreSize`
- `columnLength`
- `innerDiameter`
- `phRange`
- `usp`
- `phaseType`
- `catalogUrl`
- `technicalDocsUrl`
- `carbonLoad`
- `uspCode`

但字段存在不代表当前记录的语义和值已经正确。尤其需要先解决：

1. `specifications` 是 JSON 列，但快照返回的部分值是 JSON 字符串；
2. `ID`、`Length` 的历史键值在多个样本中疑似互换；
3. 官方页面使用 `Catalog No.` 时，不能自动把它升级为独立标注的 `manufacturerPartNumber`；
4. 页面明确出现的单位、范围和多值条件必须保留原文，不能未经规则确认写入整数列；
5. `usp` 与 `uspCode` 的历史使用需要统一，不能同时产生两个冲突来源；
6. 同一页面对压力存在 1240 Bar 与 1241 bar 的文本差异时，不能静默选择一个值。

## 当前映射规则

- 仅允许把官方页面明确给出的事实放入“候选映射”；
- 候选映射必须包含记录 ID、字段名、原值、拟写值、证据 URL、原文和回滚值；
- 未明确标注的字段保持空，不根据固定相名称、系列名或常识推断；
- 对 `151717` 和 `151722` 不生成任何候选映射；
- 对所有记录不生成价格、库存、交期、MOQ、兼容性或替代关系字段；
- 未完成 `ID`/`Length` 语义修复方案前，不执行批量规格覆盖。

## 进入 staging 前的技术条件

1. 建立字段语义测试样本，验证 `columnLength` 和 `innerDiameter` 的方向；
2. 决定 `specifications` 是统一保存对象，还是继续兼容 JSON 字符串；
3. 为官方原文和规范化值分别保留来源，避免丢失原始证据；
4. 为每条候选变更生成事务回滚值；
5. 仅在 staging 回读值与页面 SSR 展示一致后，才考虑 Render 部署。

当前结论：**证据核验已完成，但字段映射和 staging 写入尚未获准执行；生产数据库保持不变。**
