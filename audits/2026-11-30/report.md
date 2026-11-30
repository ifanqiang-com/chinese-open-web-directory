# 2026-11-30 全量质量巡检

- 检查生产公开记录、目录导出、静态主站及来源地址，共 1,666 个不同普通 URL；67 个 YouTube 频道全部检查。另检查 123 个既有授权独立栏目地址，仅发布统计。
- 普通 URL：1,479 个 HTTP 200；其余含访问控制、限流、挑战页、地域限制和超时。218 个 URL 待复查，8 个上轮待查地址本轮恢复。HTTP 200 不代表内容或播放能力通过认证。
- 唯一 404 为此前已暂停外链的影视记录；无新增 DNS/证书错误或明确劫持证据。连续超时仍无独立关闭证据，不归档。归档 0，无硬删除。

## 内容改动

新增 [Exercism](https://exercism.org/)：免费编程练习、自动反馈和社区代码辅导。核验 [官方介绍](https://exercism.org/about)、[Python 练习](https://exercism.org/tracks/python)、[上手文档](https://exercism.org/docs/using/getting-started) 和 [官方开源组织](https://github.com/exercism)。标注英文为主及提交练习需注册；未发现内容排除证据。

更新 3 个官方入口及来源地址：

- [Kubernetes Docs](https://kubernetes.io/docs/home/)：原 /docs 永久跳转；简介具体说明教程、部署、运维及 API 资料。
- [Erlang Docs](https://www.erlang.org/docs.html)：原 /docs 永久跳转至官方文档索引。
- [Elastic Docs](https://www.elastic.co/docs)：[旧指南](https://www.elastic.co/guide/index.html) 明确指向新版文档；简介覆盖当前 Stack、Serverless 和旧版本入口。

名称、分类、标签和入口语言核验后仍适用。地区/登录/Cookie 路由保留；缺乏 canonical 内容证据的其他跳转继续观察，不将其视为本轮新迁移。短响应复查 47 项；补充目标中的 CNN header/footer 路径及浏览器协议为提取误报，不据此归档目录条目。

## 候选与政策复核

现有条目检查完成后扫描官方开发者生态和中文学习资源。Hello 算法已收录；CS 自学指南导航包含翻墙相关资料，尚需内容边界核验，本轮不新增。未为凑数添加其他来源。

关键词命中经人工复核：机场航班、反向代理技术文档和宗教文本研究档案不等同于受排除的销售服务或宣传来源。既有独立栏目依据用户授权保留，不扩展或发布明文。未进行全部组织资金来源的重新尽调。

## 同步与验证

生产数据库写入使用锁表事务、完整快照冲突保护、ID 与规范化 URL 重复检查，先回滚预检再提交。公开网站 1,442，频道 67；JSON、CSV、URL 列表和 Markdown 重新导出，静态数据字段一致。

npm 数据/schema 校验、跨数据源重复与字段检查、成人目录 4 项测试、统计 6 项测试、加密数据验证均通过。Astro 类型检查 0 errors/warnings/hints，最终本地静态构建 1,647 页。未执行生产部署，未修改密钥，未绕过审批。依赖安装警告不等于已修复，本报告不声称依赖审计全绿。
