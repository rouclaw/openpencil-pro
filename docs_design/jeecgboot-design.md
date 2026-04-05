# Design System: JeecgBoot-Vue3

## 1. Visual Theme & Atmosphere
以企业级中后台为核心的“组件优先、数据密集、强一致性”风格。界面强调可配置与可扩展：通过统一的栅格、表单与表格范式，快速承载系统管理、监控、报表、低代码（Online）等高频场景。整体氛围偏克制与专业，信息密度较高，主要通过布局结构、分组背景与组件状态来建立层级，而非依赖装饰性元素。通常同时支持浅色与深色主题，以适配长时间使用与多种业务环境。

## 2. Color Palette & Roles
- **Primary Blue** (#1677FF) — 主按钮、链接、强调态、选中态
- **Success Green** (#52C41A) — 成功提示、通过状态、正向反馈
- **Warning Gold** (#FAAD14) — 风险提示、待处理状态、弱阻断提醒
- **Error Red** (#FF4D4F) — 错误提示、危险操作、校验失败
- **Text Primary** (#1F1F1F / #000000D9) — 主文本、标题、关键数据
- **Text Secondary** (#595959 / #00000073) — 次级说明、辅助信息、占位提示
- **Border / Divider** (#D9D9D9) — 分割线、描边、弱层级边界
- **Page Background** (#F0F2F5) — 页面底色、容器外层背景
- **Surface Background** (#FFFFFF) — 卡片/表格/弹窗等主要承载面
- **Dark Mode Surface** (#141414) — 深色主题下的主要承载面（与浅色主题保持同样的层级语义）

## 3. Typography Rules
- **Font family:** 系统默认无衬线优先（macOS/Windows/Android/iOS 皆为各平台原生字体栈）
- **Base font size:** 14px 为主（列表、表单与正文保持一致的阅读节奏）
- **Hierarchy:** 标题使用更高字号与更高字重，正文与表单使用常规字重；强调信息优先通过字重而非颜色“堆叠”
- **Line-height:** 通常采用偏舒适的中后台阅读行高（接近 1.5–1.6），保证表单与表格在高密度下仍可读
- **Number / Data:** 关键数字与统计卡片建议使用等宽数字或更稳定的数字排布策略（避免跳动）

## 4. Component Stylings
- **Layout:** 典型左侧菜单 + 顶部栏 + 内容区结构；内容区以卡片/容器承载模块，便于分组与复用
- **Menu / Navigation:** 侧边栏支持折叠与多级菜单；选中态突出主色，未选中态以中性文本色为主
- **Tables:** 高频使用数据表格（含复杂表格/行编辑场景），表头强调、行间分隔清晰；支持批量操作、筛选、分页与列配置
- **Forms:** 表单字段对齐、标签与控件间距稳定；校验错误优先用红色与错误文案组合呈现
- **Modal / Drawer:** 弹窗用于轻量编辑与确认，抽屉适用于长表单与详情信息；底部操作区按钮遵循“主次分明”的排列
- **Cards / Panels:** 卡片作为信息容器，使用统一圆角与阴影/描边来区分层级；仪表盘/工作台常用卡片拼接布局

## 5. Layout Principles
- **Grid system:** 以 24 栅格为基础，页面模块按区块拆分；复杂页面通过“区域 + 容器 + 组件”三层结构保持稳定
- **Spacing unit:** 8px 作为主要间距基准（8/16/24/32 递进），局部细节可用 4px 微调
- **Density strategy:** 默认偏高信息密度，但对表格、表单、搜索区提供可控的紧凑/舒适变化空间
- **Responsive:** 支持侧边栏折叠与关键区块换行；移动端/窄屏优先保证主流程可用性
- **State consistency:** 加载、空态、禁用、错误等状态在全局保持一致，避免各模块自定义导致割裂

## 6. Design System Notes
- **Key terms to use:** 企业级中后台、Ant Design 组件范式、卡片化容器、数据密集表格、统一栅格、浅色/深色主题、可配置页面、低代码场景
- **When generating new designs in this style:** 以组件规范优先，优先复用现有表格/表单/弹窗/抽屉范式；主色只用于强调与交互，布局层级用背景与分隔建立；对报表与仪表盘场景，优先使用卡片分区与一致的标题/指标排布
- **Tech stack alignment:** Vue3 + Vite + Ant-Design-Vue（组件体系）+ TypeScript；常见配套包含状态管理、路由与工具链，并结合表格与样式方案支撑复杂页面与低代码模块
- **Browser expectations:** 面向现代浏览器，不考虑 IE；本地开发通常以 Chrome 新版为基准
