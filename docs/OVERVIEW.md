# RSI

本仓维护持久工单、原工作与独立报告，契约见 [RSI state](state/rsi.md)，公开入口以 [package exports](../package.json) 为准。

独立迁移已完成，当前没有新增实施计划。后续插件消费候选见[原工作报告需求](requirements/RSI-WORK-REPORTS.md)；形成记录按工单薄层、持久化、报告边界保留在 changes/，固定结果见 [迁移验证](verification/EXTRACTION.md)。使用从根 README、[API](reference/RSI-API.md)和[操作指南](guides/RSI-WORK-REPORTS.md)进入。

```yaml
验证底座: npm run check、npm test、npm run check:boundaries；安装消费按 smoke:package 选用
压缩键与活前提判据: 单份 state；保留原请求恢复、旧写入冻结、未完成 UI 与历史验证限制
临时区退场边界: 核清独有改动与待决项后直删过程痕迹；固定证据包原样保留
```
