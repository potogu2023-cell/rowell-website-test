# 字段级候选变更集（内部，只读）

- 记录数：30 条。
- 可进入人工字段复核：28 条。
- 证据阻断：2 条。
- 候选字段变更数：68 条。
- 内存应用—回滚模拟：PASS。
- 重要：没有连接数据库，所有候选变化均未写入生产或 staging。

| recordId | 品牌   | partNumber | 状态                      | 候选字段数 |
| -------: | ------ | ---------- | ------------------------- | ---------: |
|   151715 | Waters | 186003975  | READY_FOR_FIELD_REVIEW    |          0 |
|   151716 | Waters | 186003976  | READY_FOR_FIELD_REVIEW    |          2 |
|   151717 | Waters | 186003977  | BLOCKED_EVIDENCE_MISMATCH |          0 |
|   151722 | Waters | 186005302  | BLOCKED_EVIDENCE_MISMATCH |          0 |
|   151723 | Waters | 186005303  | READY_FOR_FIELD_REVIEW    |          6 |
|   151451 | Restek | 27854      | READY_FOR_FIELD_REVIEW    |          1 |
|   151480 | Restek | 9160572    | READY_FOR_FIELD_REVIEW    |          2 |
|   151482 | Restek | 916556E-T  | READY_FOR_FIELD_REVIEW    |          5 |
|   151486 | Restek | 9175312-T  | READY_FOR_FIELD_REVIEW    |          0 |
|   151487 | Restek | 9175332-T  | READY_FOR_FIELD_REVIEW    |          1 |
|   151488 | Restek | 9175565-T  | READY_FOR_FIELD_REVIEW    |          1 |
|   151490 | Restek | 9178312    | READY_FOR_FIELD_REVIEW    |          5 |
|   151495 | Restek | 9303A12    | READY_FOR_FIELD_REVIEW    |          0 |
|   151496 | Restek | 9303A15    | READY_FOR_FIELD_REVIEW    |          4 |
|   151497 | Restek | 9303A52    | READY_FOR_FIELD_REVIEW    |          2 |
|   151498 | Restek | 9303A5E    | READY_FOR_FIELD_REVIEW    |          4 |
|   151499 | Restek | 9303A62    | READY_FOR_FIELD_REVIEW    |          3 |
|   151500 | Restek | 9303A65    | READY_FOR_FIELD_REVIEW    |          3 |
|   151504 | Restek | 9304A1E-T  | READY_FOR_FIELD_REVIEW    |          1 |
|   151505 | Restek | 9304A62-T  | READY_FOR_FIELD_REVIEW    |          0 |
|   151507 | Restek | 9309252-T  | READY_FOR_FIELD_REVIEW    |          7 |
|   151508 | Restek | 930925E-T  | READY_FOR_FIELD_REVIEW    |          0 |
|   151509 | Restek | 9309512-T  | READY_FOR_FIELD_REVIEW    |          4 |
|   151511 | Restek | 9309A12    | READY_FOR_FIELD_REVIEW    |          5 |
|   151512 | Restek | 9309A12-T  | READY_FOR_FIELD_REVIEW    |          0 |
|   151513 | Restek | 9309A15-T  | READY_FOR_FIELD_REVIEW    |          0 |
|   151514 | Restek | 9309A52    | READY_FOR_FIELD_REVIEW    |          3 |
|   151515 | Restek | 9309A5E    | READY_FOR_FIELD_REVIEW    |          2 |
|   151516 | Restek | 9309A6E-T  | READY_FOR_FIELD_REVIEW    |          7 |
|   151520 | Restek | 9310A12-T  | READY_FOR_FIELD_REVIEW    |          0 |

## 候选字段的限制

- 只有官方核验结果中直接标注字段名的事实才进入候选。
- 仅出现在产品标题或自由文本中的尺寸不会自动映射到 `columnLength` / `innerDiameter`。
- `Catalog No.` 不会自动写入 `manufacturerPartNumber`。
- `151717` 与 `151722` 不产生任何候选字段变更。
- 每条候选都保留原值、拟写值、证据 URL、证据原文和回滚值。

下一步必须由人工批准字段级候选，再进行受限 staging 事务演练；当前不执行数据库写入。
