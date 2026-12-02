# 治理生产变更前置检查（内部）

- 检查对象：2,751 条只读治理审阅批次。
- 检查结论：**NOT READY FOR PRODUCTION WRITE**。
- 原因：全部条目仍为 `PENDING_MANUAL_EVIDENCE` + `REVIEW_ONLY`，尚未完成逐条证据核验、人工批准和字段级回滚值确认。

## 安全断言结果

| 断言                        | 结果 |
| --------------------------- | ---- |
| 批次记录数为 2,751          | PASS |
| 五类队列计数总和为 2,751    | PASS |
| 所有记录来源均为 `products` | PASS |
| 所有记录为人工证据待审      | PASS |
| 无自动发布                  | PASS |
| 无自动变更                  | PASS |
| 不包含原始 specifications   | PASS |
| 不处理 `standards_products` | PASS |
| 不写数据库                  | PASS |
| 不修改路由、状态、SEO       | PASS |

## 当前禁止动作

- 禁止批量 INSERT、UPDATE、DELETE。
- 禁止根据关键词自动清洗商业字段并发布。
- 禁止自动改分类、合并重复记录、删除 inactive 产品或创建 301/404。
- 禁止把缺失字段用模板、系列名或经销商页面推断补齐。

## 字段级回滚变更清单模板

以下模板只有在完成证据核验、人工批准和写入权限确认后才能填写；空模板本身不构成写入授权。

| recordId | table    | field | oldValue | proposedValue | evidenceUrl | evidenceDate | reviewer | approvalState           | rollbackValue |
| -------: | -------- | ----- | -------- | ------------- | ----------- | ------------ | -------- | ----------------------- | ------------- |
|          | products |       |          |               |             |              |          | PENDING_MANUAL_APPROVAL |               |

## 进入生产写入前的必要条件

1. 每一条拟变更记录都有可访问、可复核的证据 URL 或原始文件。
2. 明确字段级原值、拟写值和回滚值。
3. 业务方明确批准具体记录和具体字段，而不是仅批准“整体治理”。
4. 生产写入通道为受限权限，并先在 staging 或事务回滚演练中验证。
5. 写入后逐条回读，并保存审计日志和回滚脚本。
