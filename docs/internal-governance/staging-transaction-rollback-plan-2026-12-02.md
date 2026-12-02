# Staging 事务与回滚计划（未执行）

## 目标

只对人工批准的字段候选进行最小事务演练，验证写入、回读和全量回滚；不连接生产库，不处理 `standards_products`。

## 执行前置条件

- 明确的 staging 数据库连接；
- 人工批准的字段级清单；
- `recordId`、`partNumber` 双重身份匹配；
- 目标字段类型检查通过；
- 备份事务前原值快照；
- 14 条受保护 SEO 实验页面保持不变。

## 事务伪代码

```sql
START TRANSACTION;

-- 1. 按 recordId + partNumber 锁定目标行；不允许模糊匹配
-- 2. 保存原值快照到本次临时审计记录
-- 3. 仅应用 approved normalizedChanges
-- 4. 回读并逐字段校验规范化值
-- 5. 任一校验失败：ROLLBACK
-- 6. 仅在全部回读一致后 COMMIT

COMMIT;
```

## 回滚验收

若需要回滚：

```sql
START TRANSACTION;
-- 使用事务前快照恢复每一个被改字段
-- 回读并与事务前快照逐项比较
-- 不一致则 ROLLBACK 并报告，不得部分提交
COMMIT;
```

本计划仅作为工程门禁文档，当前没有执行任何 SQL，也没有建立数据库连接。
