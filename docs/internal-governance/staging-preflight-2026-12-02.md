# Staging 前置核验（离线，只读）

- 数据源为已保存的生产管理员只读快照，不是数据库连接。
- 本核验没有执行 INSERT、UPDATE、DELETE，也没有尝试连接 staging。

## 结果

- 检查记录：30 条。
- 双重身份匹配失败：0 条。
- 可进入受控事务的候选字段：63 个。
- 发现问题：0 个。
- 结论：可进入 staging 连接前置阶段。

## 通过的门禁

- `recordId + partNumber` 精确匹配。
- 仅允许字段白名单：`particleSize`、`poreSize`、`columnLength`、`innerDiameter`、`phRange`、`carbonLoad`、`uspCode`、`phMin`、`phMax`。
- 候选原值与只读快照一致。
- 两条证据不匹配 Waters 记录不在可写候选中。
- `standards_products` 物理隔离。

## 仍需外部条件

- 必须提供明确 staging 数据库连接，且能证明不是生产库。
- 必须启用事务、行锁、事务前快照、回读校验和失败整体回滚。
- 当前仍不执行任何数据库写入和 Render 部署。
