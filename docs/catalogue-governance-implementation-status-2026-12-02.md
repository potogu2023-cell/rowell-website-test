# ROWELL 产品目录治理实施状态（2026-12-02）

## 本轮完成

本地新增只读治理批次生成器 `scripts/build-governance-batch.ts`，用于把已完成的管理员全量快照和本地证据审计结果转换为可审阅批次。批次按以下优先级分组：

1. `COMMERCIAL_CONTENT_QUARANTINE`：规格中出现价格、购物车、交付、可售性等商业抓取污染；
2. `INACTIVE_URL_REVIEW`：明确 `status="inactive"` 但仍保留 slug；
3. `DUPLICATE_PART_NUMBER_REVIEW`：标准化料号重复，等待人工核对是否为同一产品；
4. `CATEGORY_REVIEW`：当前分类为 `Other`，只提出核验，不自动分类；
5. `EVIDENCE_COMPLETION_REVIEW`：缺少原厂料号、规格、目录或技术文件证据。

已从当前已登录管理员会话保存的 HTML 响应中恢复完整生产只读快照：

- 接口口径：`adminProductLookup.governanceSnapshot`，`status=all`，`pageSize=200`；
- 页数：14 页；接口报告总数：2,751；合并行数：2,751；按 `id` 去重后：2,751；
- 快照文件：`docs/authenticated-governance-snapshot-2026-12-02.json`；
- 审计文件：`docs/internal-governance/governance-audit-2026-12-02.json`；
- 只读治理批次：`docs/internal-governance/governance-review-batch-2026-12-02.json`。

本次审计统计为：缺原厂料号 2,594；缺规格 1,326；缺目录链接 2,133；缺技术文档链接 2,751；`Other` 分类 2,460；inactive 仍带 slug 107；标准化料号重复记录 46 条、涉及 23 个重复组；缺描述 123；疑似商业抓取污染 489。治理批次共 2,751 条，其中商业内容隔离 489、分类复核 1,860、inactive URL 复核 102、重复料号复核 11、证据补全复核 289。批次统计与既有正式报告一致；队列计数是按优先级互斥后的分流结果。

所有批次条目固定为：

- `reviewState: PENDING_MANUAL_EVIDENCE`
- `proposedAction: REVIEW_ONLY`

批次文件不复制原始 `specifications`，只保留审计旗标和有限的证据 URL 元数据。因此商业污染不会通过治理批次进入公开产品页、SEO 元数据或 Product JSON-LD。

## 安全边界

本工具是离线/本地只读分析器，不连接生产数据库，不执行 `INSERT`、`UPDATE`、`DELETE`，不修改 URL，不创建 301/404 决策，不自动改分类，不自动下架缺证据产品，也不读取或处理 `standards_products`。`products` 与标准品数据保持物理隔离。

## 验证结果

- `pnpm exec vitest run server/catalogue-governance-audit.test.ts server/catalogue-governance-batch.test.ts`：4 个测试全部通过；
- `pnpm check`：通过；
- `git diff --check`：通过。

## 尚未执行的部分

生产写入、生产部署和线上验收仍未执行。当前批次只是逐条证据审阅队列，不代表任何产品字段可以自动修改。下一步必须先逐条核验原厂公开证据、处理商业抓取污染、确认重复料号和 inactive URL 的真实状态，并形成明确的可回滚变更清单；在获得明确的生产写入批准和受限写入通道后，才可执行最小事务变更。当前不得删除、下架、迁移 URL、创建重定向、修改分类、写入 SEO 或处理 `standards_products`。

商业污染最高优先级已先行建立内部隔离摘要：`docs/internal-governance/commercial-content-quarantine-summary-2026-12-02.md`。其中 489 条记录按品牌和命中类型统计，当前只允许人工证据核验，不允许将商业字段直接清洗后发布。

第二优先级已建立内部 inactive URL 审阅摘要：`docs/internal-governance/inactive-url-review-summary-2026-12-02.md`。共发现 107 条 inactive 且仍带 slug 的记录，其中 102 条独立分流到 URL 审阅队列，5 条与商业污染重叠并继续留在商业隔离队列；当前没有任何 301、404、下架、删除或 URL 迁移动作。

第三优先级已建立重复标准化料号逐组审阅摘要：`docs/internal-governance/duplicate-part-number-review-summary-2026-12-02.md`。共 23 组、46 条记录；其中 4 组涉及多个品牌、23 组均涉及多个 slug、22 组名称存在差异。上述统计仅用于排序和人工核验，未执行合并、删除、料号修改或 URL 变更。

第四优先级已建立 `Other` 分类内部审阅摘要：`docs/internal-governance/other-category-review-summary-2026-12-02.md`。共 2,460 条记录；名称等本地字段关键词命中候选包括 HPLC/LC column 1,493、SPE/sample preparation 555、guard/frit/filter 351、tubing/fitting/connector 268，另有 350 条无关键词命中。关键词仅用于排序，不代表事实分类，当前未自动修改任何分类。

第五优先级已建立证据缺口补全摘要：`docs/internal-governance/evidence-completion-review-summary-2026-12-02.md`。缺原厂料号 2,594、缺规格 1,326、缺描述 123、缺目录链接 2,133、缺技术文档链接 2,751。已按 P0 产品身份/技术真实性、P1 描述/目录来源、P2 技术文档分层；当前仅建立补证计划，未猜测或补写任何字段。

已完成生产变更前置安全断言，报告见 `docs/internal-governance/governance-prewrite-readiness-2026-12-02.md`。2,751 条批次均为 `PENDING_MANUAL_EVIDENCE` / `REVIEW_ONLY`，无自动发布、无自动变更、无原始规格复制，且明确保持 `products` 与 `standards_products` 隔离。结论为 `NOT READY FOR PRODUCTION WRITE`；同时已建立字段级原值、拟写值、证据、审批和回滚值模板。

已建立 30 条小规模证据核验原型候选：`docs/internal-governance/evidence-verification-pilot-candidates-2026-12-02.md`（结构化数据见同名 JSON）。名单由只读快照按 active、内部/原厂料号、规格存在且无商业污染模式筛选，再按描述、目录链接和分类完整度排序；当前组成是 5 条 Waters 与 25 条 Restek，反映现有数据证据可得性，不代表品牌质量或已完成验证。候选状态仍为 `PENDING_MANUAL_EVIDENCE`，未批准生产写入。

30 条原型候选的官方证据只读核验已完成，报告见 `docs/internal-governance/official-evidence-verification-report-2026-12-02.md`，原始结构化结果见 `docs/internal-governance/official-evidence-verification-raw-2026-12-02.json`。结果为 VERIFIED 28 条、PARTIAL 1 条、NOT_VERIFIED 1 条。`151717 / Waters 186003977` 与 `151722 / Waters 186005302` 因官方料号对应产品与候选名称/尺寸不一致，已阻断，不得自动修复或按相邻料号替换。

已生成字段级证据预览：`docs/internal-governance/field-level-evidence-preview-2026-12-02.md` 及同名 JSON。30 条记录的 `proposedDatabaseChanges` 均为空；28 条 VERIFIED 记录仅可进入人工批准前的草稿阶段，2 条不匹配记录保持证据阻断。当前没有生产写入、staging 写入或部署。

官方证据到数据库字段的映射审查见 `docs/internal-governance/evidence-to-schema-mapping-review-2026-12-02.md`。审查发现历史 `specifications` JSON 中 `ID`/`Length` 语义存在疑似互换，且 `Catalog No.` 不能自动升级为独立 manufacturerPartNumber。为避免把错误固化，当前不生成自动 UPDATE；Render 部署前必须先完成 staging 字段语义验证、事务回滚演练和 SSR 回读。

## 字段归一化与 staging 门禁（本轮新增）

已根据 `drizzle/schema.ts` 核对实际字段类型，并生成只读归一化预览：`docs/internal-governance/normalized-staging-preview-2026-12-02.md` 及同名 JSON。结果为 63 个字段候选可进入 staging 字段复核，5 个候选因官方碳载量依赖粒径而不能安全压缩为单值，继续阻断；原有 2 条 Waters 证据不匹配记录继续阻断。`phMin`/`phMax` 仅在严格匹配整数 pH 文本时归一化为整数；字符串物理字段保留单位；`specifications`、`manufacturerPartNumber`、状态、URL 和 SEO 字段均未触碰。

已建立未执行的事务和回滚计划：`docs/internal-governance/staging-transaction-rollback-plan-2026-12-02.md`。计划要求按 `recordId + partNumber` 双重匹配、事务前快照、全量回读校验、失败整体回滚和回滚后二次回读。当前没有 staging 或生产数据库连接，结论仍为 `NOT READY FOR DATABASE WRITE`。

## Staging 离线前置核验（本轮新增）

已使用已保存的生产只读快照执行 staging 事务前置核验，报告见 `docs/internal-governance/staging-preflight-2026-12-02.md` 及同名 JSON。30 条候选记录全部通过 `recordId + partNumber` 双重身份匹配；63 个可归一化候选字段全部落在白名单内，且候选原值与快照一致；发现问题数为 0。该结果仅表示可以进入 staging 连接阶段，不表示已经写入数据库。当前 `databaseConnected=false`、`writeAttempted=false`，仍阻断生产写入和 Render 部署。

## Staging 连接误写防护（本轮新增）

已新增 `scripts/staging-write-preflight.ts` fail-closed 门禁及 `server/staging-write-preflight.test.ts` 测试。未来 staging 工具只接受 `STAGING_DATABASE_URL`，并要求 `STAGING_DATABASE_TARGET=staging`；未配置、目标未明确、URL 非 MySQL 或与 `DATABASE_URL` 完全相同都会阻断。该门禁只校验配置，不建立连接，不执行写入。4 个门禁测试全部通过；当前沙箱无 staging URL 时默认阻断验证通过。`.env.example` 已声明 staging 专用变量，避免把普通 `DATABASE_URL` 误用为 staging。

## Render 前最终变更包审计（本轮新增）

已生成 `docs/internal-governance/render-predeployment-manifest-2026-12-02.md` 及同名 JSON。变更包共 10 个非 `dist` 文件；构建产物未进入状态清单；保守敏感信息扫描未发现凭证样式内容。`pnpm test`、`pnpm check`、`pnpm build` 和 `git diff --check` 均通过。当前 staging/生产连接均为 false，未执行写入、事务提交、回滚或 Render 部署。下一道门禁仍是取得明确 staging 连接并完成事务回读演练。

## 方案二决策：不创建 staging（用户已确认）

本项目不创建独立 staging 数据库。后续产品数据治理固定为生产只读接口 + 本地快照副本 + 官方证据审查模式。任何产品字段、分类、状态、URL、SEO、图片或标准品数据的生产写入均禁止执行；候选值、归一化值和回滚值只保留在内部审查文件中。代码层面的 fail-closed 门禁、测试和本地构建可以继续，但不得把普通生产 `DATABASE_URL` 当作 staging 使用，也不得通过 Render 间接触发数据库写入。

本决策记录见 `docs/internal-governance/no-staging-execution-policy-2026-12-02.md`。Render 前清单已同步更新，见 `docs/internal-governance/render-predeployment-manifest-2026-12-02.md`。
