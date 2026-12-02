# Staging 字段归一化预览（只读）

- 本文件仅是 schema-safe 归一化预览，没有连接 staging 或生产数据库。
- `products.specifications`、`manufacturerPartNumber`、URL、SEO 字段均未触碰。

## 结果

- 30 条记录审阅；证据阻断记录：2 条。
- 可进入 staging 字段复核的归一化变化：63 条。
- 因条件值或格式不支持而阻断：5 条。
- `carbonLoad` 含粒径条件的记录不压缩为单值，继续阻断。
- `phMin` / `phMax` 仅在严格匹配 `数字 pH` 且为整数时转换为整数。
- `phRange` 只做显示格式统一，不拆写为未经批准的新字段。

## Staging 事务门禁

1. 仅允许人工批准的 `READY_FOR_STAGING_REVIEW` 字段进入 staging。
2. 事务开始前必须按 `recordId` + `partNumber` 双重匹配，并锁定目标行。
3. 更新前保存原值快照；任何一条校验失败都必须整体 `ROLLBACK`。
4. 提交后回读所有字段，与归一化预览逐项比对；不一致则立即回滚。
5. 回滚后再次回读，必须与事务前快照完全一致。
6. 不处理 `standards_products`，不更新 `specifications`，不修改状态、URL、SEO 或商业字段。

## 当前阻断

- `151717 / 186003977`：证据与候选产品不匹配。
- `151722 / 186005302`：证据与候选产品不匹配。
- 多条 Restek `carbonLoad` 证据依赖粒径，不能安全写入单值字符串。

结论：归一化预览完成，但尚未达到 staging 写入条件；当前没有任何数据库写入。
