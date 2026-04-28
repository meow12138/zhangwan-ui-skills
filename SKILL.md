---
name: "zhangwan-ui"
description: "zhangwan-ui 通用 B 端 UI 设计系统。1920px 标准布局（220px Sider + 50px Header + 16px 间距）+ 响应式适配。Vue 3 + TypeScript + Element Plus。"
---

# zhangwan-ui 通用 B 端设计系统

本 Skill 是一套面向 B 端中后台场景的**通用 UI 规范**，涵盖布局架构、视觉规范、交互准则，并新增**响应式适配**能力。可被任意业务模块复用。

---

## 1. Default Tech Stack

| 依赖 | 版本 |
| :--- | :--- |
| Vue | `3.5.22` |
| TypeScript | `^5.6.3` |
| element-plus | `^2.x` |
| @element-plus/icons-vue | `^2.3.1` |

### 1.1 编码规范

*   Vue 页面/组件**优先采用 Vue 3 Composition API + TypeScript**。
*   组件默认使用**单文件组件 (SFC)**，输出 `.vue` 文件。
*   `<script>` 块必须使用 `<script setup lang="ts">`。
*   业务相关样式写在组件 `<style scoped>` 中，全局样式仅放 Element Plus 覆盖和 CSS 变量。

### 1.2 依赖安装

```bash
npm install vue@3.5.22 element-plus @element-plus/icons-vue
npm install -D typescript@^5.6.3
```

> Element Plus 图标在 `main.ts` 全局注册：
> ```ts
> import * as ElementPlusIconsVue from '@element-plus/icons-vue'
> for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
>   app.component(key, component)
> }
> ```

> 如用户指定其他技术栈（React、Naive UI 等），以用户要求为准。

---

## 2. Core Layout（核心布局架构）

标准设计分辨率 **1920px**，支持响应式至 **768px 以下移动端**。

```
┌──────────────────────────────────────────────────────────────┐
│  Sider (220px)     │  Header (h: 50px)  sticky top:0        │
│  position: fixed   ├─────────────────────────────────────────│
│  top: 0            │                                         │
│  height: 100vh     │  Main Content (overflow-y: auto)        │
│                    │  padding: 16px                          │
│  白色, 可折叠      │  background: #f0f2f5                    │
│  至 64px           │  组件间距: 16px                          │
│                    │  └─ Breadcrumb 置顶                     │
└──────────────────────────────────────────────────────────────┘
```

| 区域 | 规格 | 说明 |
| --- | --- | --- |
| 左侧导航 (Sider) | 宽度 220px，`position: fixed` | 覆盖全高，**极浅灰背景 `#f7f8fa`**，右侧 1px 分割线。顶部 Logo（高 60px）：圆形图标容器（36×36，`border-radius: 50%`，绿色背景 `#e6f9f3`）+ 品牌名（18px/700）。支持 1~2 级菜单：一级带图标，二级纯文字，`unique-opened` 互斥展开。**激活叶节点**：绿色填充背景，无右侧指示条（`::after` 隐藏）。**激活父节点**：仅图标+文字变绿、加粗，背景透明。二级菜单缩进 44px、行高 38px、文字色 `#86909c`。**底部右对齐折叠按钮**：`≡`（展开）/`Expand` 图标（折叠）/`Close` 图标（移动端关闭），`justify-content: flex-end`。**768px 以下：Sider 默认隐藏，通过汉堡菜单展开为浮层覆盖。** |
| 顶部栏 (Header) | 高度 50px，sticky | 白色背景 + 底部 1px 分割线。`position: sticky; top: 0; z-index: 100;`。仅放头像、通知等全局操作。**768px 以下：左侧显示汉堡菜单按钮。** |
| 内容区 (Main Content) | padding: 16px | `overflow-y: auto; height: 100vh;` 独立滚动，背景 `#f0f2f5`。业务内容均承载于白色卡片内，间距 16px。面包屑在内容区最顶部。**不显示页面标题**。 |

### 2.1 设计规范

| 项 | 值 |
| :--- | :--- |
| 标准分辨率 | `1920px` |
| Sider 宽度 | `220px`（折叠 `64px`） |
| Header 高度 | `50px` |
| Content padding | `16px` |
| 页面背景 | `#f0f2f5` |
| 主色 (Primary) | `#00BF8A` |
| 主文字 | `#323335` |
| 次要文字 | `#86909C` |
| 选中高亮背景 | `#E6F9F3` |
| 表格表头背景 | `rgb(242, 243, 245)` |
| 表格行分割线 | `1px solid rgb(242, 243, 245)` |
| Card 圆角 | `8px` |
| Button / Input / Select 圆角 | `4px` |

侧边栏浅色方案：主体背景 `#ffffff`，底部折叠区背景 `#f7f8fa`（视觉区隔），分割线 `1px solid rgba(0,0,0,0.06)`，激活叶节点 `#E6F9F3` 填充，hover `rgba(0,0,0,0.04)`（中性灰，非主色）。

---

## 3. Spacing（间距原则）

无特殊要求时，所有间距统一为 **16px**。

| 场景 | 值 |
| :--- | :--- |
| 页面内边距（Content padding） | `16px` |
| 模块间距（Section gap） | `16px` |
| 卡片内边距 | `16px` |
| 表单控件间距 | `16px` |
| 筛选栏控件间距 | `12px`（可降级至 `8px`） |

> 高密度场景可降级至 `12px` 或 `8px`，但需保持页面内一致。

---

## 4. Visual Specs（视觉规范）

### 4.1 色彩体系

- **主色**：`#00BF8A`（通过 `--el-color-primary` 注入 Element Plus）
- **状态色**：成功 `#00B42A`，警告 `#FF7D00`，错误 `#F53F3F`，信息 `#1677ff`
- **文字色**：主 `#323335`，次要 `#86909C`
- **背景色**：页面 `#f0f2f5`，卡片 `#ffffff`，高亮 `#E6F9F3`

### 4.2 排版

| 用途 | 字号 | 字重 |
| :--- | :--- | :--- |
| 模块标题 | `16px` | `600` |
| 正文 / 表头 | `14px` | `400` |
| 辅助文字 | `13px` | `400` |
| KPI 指标 | `24px+` | `700`，建议 DIN/Inter 字体 |

### 4.3 圆角与阴影

- 卡片：圆角 `8px`，阴影 `0 1px 2px rgba(0,0,0,0.03)`，hover 加深
- 按钮/输入框/选择器：圆角 `4px`（轻微圆角，保持 B 端严谨感）
- 标签/头像：圆角 `4px`

---

## 5. Component Guidelines（组件准则）

| 组件 | 规范 |
| :--- | :--- |
| **表格 (Table)** | 不加 `border` 属性（无竖向分割线）；不加 `stripe`；行间仅保留水平分割线 `1px solid rgb(242,243,245)`。表头背景 `rgb(242,243,245)`，字号 13px，字重 600，**居中对齐**。数据行 13px，字重 400，行高 40px，**文字/名称列左对齐，数字列右对齐**，状态/操作列居中对齐。Hover 背景 `#f5f7fa`（浅灰，非主色）。底部可加**合计行**（`summary-row`），背景 `rgb(242,243,245)`，字重 600。外套 `.table-wrapper { overflow-x: auto }`，`el-table` 设 `min-width`，支持横向滚动。空状态使用 `el-empty`，加载态 `v-loading`。 |
| **筛选栏 (Filter Bar)** | **网格 + 内嵌标签**：`.filter-grid` 使用 `grid-template-columns: repeat(4, 1fr)`，每项 `.filter-row-item` = 左侧固定宽度标签（`4.5em`）+ 右侧 flex:1 控件。按钮 `.filter-actions` 在 grid **下方独立一行，左对齐**（`justify-content: flex-start`）。外套 `el-card`。**响应式**：`<1200px` 降为 3 列，`<900px` 降为 2 列，`<600px` 降为 1 列。 |
| **统计卡片 (Stat Cards)** | 使用 `el-row :gutter="16"` + `el-col` 响应式断点：`xl=6 lg=6 md=12 sm=12 xs=24`。每项通过 `.stat-card` 包裹，内容含 `.stat-label` + `.stat-value`。 |
| **表单 (Form)** | `label-position="top"`；控件尺寸统一 `default`；必填标星号；输入框/选择器圆角 `6px`。搜索表单水平 `inline`，创建/编辑垂直布局。 |
| **弹窗 (Dialog)** | 标题 16px 加粗居左；"取消"左"确定"右；确定按钮 `type="primary"`。宽度默认 `600px`，大 `800px`，小 `420px`。 |
| **按钮 (Button)** | 主操作 `type="primary"`，次要默认，文字用 `text`，危险用 `type="danger"`。圆角 `6px`。 |
| **标签 (Tag)** | `size="small" effect="plain"`。状态映射：success=已完成/连载中，warning=待审核/停更，danger=异常，info=已终止/已完结。等级类用 `effect="dark"`。 |
| **卡片 (Card)** | 白底、轻阴影、内边距 16px。标题区用 `header` 插槽，文字 16px/600。**卡片标题纯文字，不加左侧色条装饰线**。**卡片标题区、各功能分区标题行均不加 `border-bottom` 分割线**（Tabs nav-wrap `::after`、filter-area、overview-header、table-card-header 等一律去掉下边框）。 |
| **分页 (Pagination)** | 居中；`layout="prev, pager, next"`（不展示 total 和 sizes）；`background` 属性。 |
| **面包屑 (Breadcrumb)** | 内容区最顶部，字号 13px，分隔符 `/`，末项不加链接。 |
| **菜单 (Menu)** | 仅用于 Sider。1~2 级，`unique-opened` 互斥展开，折叠时 Popup 弹出子菜单。**激活叶节点**：`background: var(--zw-primary-bg)`，`color: var(--zw-primary)`，`font-weight: 600`，`::after` 指示条隐藏（`display:none`）。**激活父节点**：图标+标题变绿加粗，背景透明。二级菜单项 `padding-left: 44px`，高度 38px，默认色 `#86909c`。底部折叠按钮右对齐（`≡`/展开图标/关闭图标）。 |
| **加载态** | 全局 `v-loading`，局部 `el-skeleton`，表格 `v-loading` 绑定 `el-table`。 |
| **空状态** | `el-empty` 组件，提示 "暂无XX数据"，可配合操作引导按钮。 |

### 5.1 筛选栏（Filter Bar）标准模式

```html
<el-card shadow="never" class="filter-card">
  <div class="filter-grid">
    <div class="filter-row-item">
      <span class="filter-label">小说分类</span>
      <el-select v-model="..." placeholder="请选择" clearable />
    </div>
    <div class="filter-row-item">
      <span class="filter-label">连载状态</span>
      <el-select v-model="..." placeholder="请选择" clearable />
    </div>
    <div class="filter-row-item">
      <span class="filter-label">更新日期</span>
      <el-date-picker v-model="..." type="daterange" range-separator="~" />
    </div>
    <div class="filter-row-item">
      <span class="filter-label">书名/作者</span>
      <el-input v-model="..." placeholder="请输入" clearable />
    </div>
  </div>
    <!-- 按钮在 grid 内第 5 项，自动换行到第二行第一列 -->
    <div class="filter-actions">
      <el-button type="primary">查询</el-button>
      <el-button>重置</el-button>
    </div>
  </div>
</el-card>
```

CSS：
```css
.filter-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px 16px;
  margin-bottom: 10px;
}
.filter-row-item {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.filter-label {
  font-size: 13px;
  color: var(--zw-text);
  white-space: nowrap;
  flex-shrink: 0;
  width: 4.5em;
}
.filter-row-item :deep(.el-select),
.filter-row-item :deep(.el-input),
.filter-row-item :deep(.el-date-editor) {
  flex: 1;
  min-width: 0;
}
.filter-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  /* 与第一列控件左边缘对齐（跳过 label 宽度 + gap） */
  padding-left: calc(4.5em + 8px);
}
@media (max-width: 600px) {
  .filter-actions { padding-left: 0; }
}
/* 响应式 */
@media (max-width: 1200px) { .filter-grid { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 900px)  { .filter-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px)  { .filter-grid { grid-template-columns: 1fr; } }
```

### 5.2 表格（Table）标准模式

**HTML：**
```html
<div class="table-wrapper">
  <el-table
    :data="tableData"
    v-loading="loading"
    style="width: 100%"
    :header-cell-style="{
      background: 'rgb(242,243,245)',
      color: '#323335',
      fontWeight: '600',
      fontSize: '13px'
    }"
    class="zw-table"
  >
    <!-- 文字列：left-align（默认） -->
    <el-table-column prop="name" label="名称" min-width="160" />

    <!-- 数字列：right-align -->
    <el-table-column prop="views" label="阅读量" width="100" align="right">
      <template #default="{ row }">
        <span class="cell-num">{{ formatViews(row.views) }}</span>
      </template>
    </el-table-column>

    <!-- 状态列：center-align -->
    <el-table-column prop="status" label="状态" width="80" align="center">
      <template #default="{ row }">
        <el-tag :type="getStatusType(row.status)" size="small" effect="light">
          {{ getStatusLabel(row.status) }}
        </el-tag>
      </template>
    </el-table-column>

    <!-- 操作列：固定右侧 -->
    <el-table-column label="操作" width="120" align="center" fixed="right">
      <template #default="{ row }">
        <el-button text size="small" type="primary" @click.stop="onView(row)">详情</el-button>
        <el-button text size="small" type="danger" @click.stop>删除</el-button>
      </template>
    </el-table-column>
  </el-table>

  <!-- 合计行（可选） -->
  <div class="summary-row">
    <div class="summary-cell summary-label">合计</div>
    <div class="summary-cell">{{ total }} 条</div>
    <div class="summary-cell summary-right">{{ formatViews(totalViews) }}</div>
    <div class="summary-cell"></div>
    <div class="summary-cell"></div>
  </div>
</div>

<!-- 分页 -->
<el-pagination
  v-model:current-page="currentPage"
  v-model:page-size="pageSize"
  :total="total"
  :background="true"
  layout="prev, pager, next"
/>

<!-- 空状态 -->
<el-empty v-if="!loading && tableData.length === 0" description="暂无数据" />
```

**CSS：**
```css
/* 外层容器，支持横向滚动 */
.table-wrapper {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

/* 表格基础：无竖向分割线，hover 浅灰 */
.zw-table { cursor: pointer; }
.zw-table :deep(.el-table__inner-wrapper::before) { display: none; }
.zw-table :deep(.el-table__row) { transition: background-color 0.15s; }
.zw-table :deep(.el-table__row:hover > td) { background-color: #f5f7fa !important; }
.zw-table :deep(td.el-table__cell) {
  border-bottom: 1px solid rgb(242, 243, 245);
  font-size: 13px;
  height: 40px;
  padding: 0 12px;
}
.zw-table :deep(th.el-table__cell) {
  background: rgb(242, 243, 245);
  font-weight: 600;
  font-size: 13px;
  height: 40px;
  padding: 0 12px;
}

/* 数字单元格 */
.cell-num {
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}

/* 合计行 */
.summary-row {
  display: flex;
  background: rgb(242, 243, 245);
  border-top: 1px solid rgb(235, 236, 240);
}
.summary-cell {
  padding: 10px 12px;
  font-size: 13px;
  font-weight: 600;
  color: #323335;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.summary-label { color: #86909c; text-align: center; }
.summary-right  { text-align: right; }
```

**对齐规则：**

| 列类型 | 对齐方式 | `align` 属性 |
| :--- | :--- | :--- |
| 名称/文字/描述 | 左对齐 | 省略（默认） |
| 数字/金额/数量 | 右对齐 | `align="right"` |
| 状态/标签/图标 | 居中 | `align="center"` |
| 操作按钮 | 居中 | `align="center"` |
| 排名序号 | 居中 | `align="center"` |

### 5.3 侧边栏（Sider）标准模式

**HTML 结构（SiderMenu.vue）：**
```html
<aside class="sider" :class="{ collapsed: isCollapsed, 'mobile-open': mobileOpen }">
  <!-- Logo -->
  <div class="logo">
    <div class="logo-icon"><el-icon size="20" color="#00BF8A"><Reading /></el-icon></div>
    <span v-show="!isCollapsed || mobileOpen" class="logo-text">{{ logoText }}</span>
  </div>

  <!-- Menu：unique-opened 互斥展开，collapse-transition 关闭防闪 -->
  <el-menu
    :default-active="activeMenu"
    :collapse="isCollapsed && !mobileOpen"
    :collapse-transition="false"
    :unique-opened="true"
  >
    <!-- 无子菜单的一级项 -->
    <el-menu-item v-if="!item.children" :index="item.path">
      <el-icon><component :is="item.icon" /></el-icon>
      <template #title>{{ item.title }}</template>
    </el-menu-item>

    <!-- 有子菜单的父项 -->
    <el-sub-menu v-else :index="item.title">
      <template #title>
        <el-icon><component :is="item.icon" /></el-icon>
        <span>{{ item.title }}</span>
      </template>
      <el-menu-item v-for="child in item.children" :index="child.path">
        {{ child.title }}
      </el-menu-item>
    </el-sub-menu>
  </el-menu>

  <!-- 折叠按钮：右下角 -->
  <div class="collapse-btn" @click="mobileOpen ? emit('mobile-close') : toggleCollapse()">
    <span v-if="!isCollapsed && !mobileOpen" class="collapse-icon">≡</span>
    <el-icon v-else-if="isCollapsed && !mobileOpen" :size="16"><Expand /></el-icon>
    <el-icon v-else :size="16"><Close /></el-icon>
  </div>
</aside>
```

**CSS：**
```css
/* Sider 壳 */
.sider {
  position: fixed; top: 0; left: 0;
  width: var(--zw-sider-width); height: 100vh;
  background: #ffffff;
  border-right: 1px solid var(--zw-border);
  display: flex; flex-direction: column;
  z-index: 200;
  transition: width 0.3s, transform 0.3s;
  overflow: hidden;
}
.sider.collapsed { width: var(--zw-sider-collapsed-width); }

/* Logo */
.logo {
  height: 60px; display: flex; align-items: center;
  justify-content: center; gap: 10px;
  flex-shrink: 0; padding: 0 16px;
}
.logo-icon {
  width: 36px; height: 36px; border-radius: 50%;
  background: #e6f9f3;           /* 绿色圆形容器 */
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.logo-text { font-size: 18px; font-weight: 700; color: var(--zw-text); white-space: nowrap; }

/* 菜单基础 */
:deep(.el-menu) { flex: 1; border-right: none !important; background: transparent; overflow-y: auto; }
:deep(.el-menu-item), :deep(.el-sub-menu__title) {
  height: 46px; line-height: 46px;
  border-radius: 4px; margin: 2px 8px; width: calc(100% - 16px);
  color: #4e5969 !important; font-size: 14px;
  transition: background-color 0.15s, color 0.15s;
}
:deep(.el-menu-item:hover), :deep(.el-sub-menu__title:hover) {
  background-color: rgba(0,0,0,0.04) !important;
  color: var(--zw-text) !important;
}

/* 激活叶节点：绿色填充，无右侧指示条 */
:deep(.el-menu-item.is-active) {
  background-color: var(--zw-primary-bg) !important;
  color: var(--zw-primary) !important;
  font-weight: 600;
}
:deep(.el-menu-item.is-active::after) { display: none !important; }

/* 激活父节点：图标+文字变绿，背景透明 */
:deep(.el-sub-menu.is-active > .el-sub-menu__title) {
  color: var(--zw-primary) !important; font-weight: 600;
  background-color: transparent !important;
}
:deep(.el-sub-menu.is-active > .el-sub-menu__title .el-icon) { color: var(--zw-primary) !important; }

/* 二级菜单项：更深缩进，更小行高，次要文字色 */
:deep(.el-sub-menu .el-menu-item) {
  padding-left: 44px !important;
  height: 38px; line-height: 38px; font-size: 13px; color: #86909c !important;
}
:deep(.el-sub-menu .el-menu-item.is-active) {
  color: var(--zw-primary) !important;
  background-color: var(--zw-primary-bg) !important;
  font-weight: 500;
}
:deep(.el-menu--inline) { background: transparent !important; }

/* 折叠按钮：底部右对齐，极浅灰背景区隔 */
.collapse-btn {
  height: 44px; display: flex; align-items: center;
  justify-content: flex-end; padding-right: 16px;
  background: #f7f8fa;
  border-top: 1px solid var(--zw-border);
  cursor: pointer; color: var(--zw-text-secondary);
  flex-shrink: 0;
}
.collapse-btn:hover { color: var(--zw-primary); }
.collapse-icon { font-size: 18px; line-height: 1; font-weight: 400; letter-spacing: -1px; }

/* 折叠状态：Logo 和菜单项图标居中 */
.sider.collapsed .logo { padding: 0; }
.sider.collapsed :deep(.el-menu-item),
.sider.collapsed :deep(.el-sub-menu__title) {
  margin: 2px 0;
  width: 100%;
  padding: 0 !important;
  justify-content: center;
}

/* 移动端：默认隐藏，mobile-open 时滑入 */
@media (max-width: 768px) {
  .sider { transform: translateX(-100%); }
  .sider.mobile-open { transform: translateX(0); }
  .sider.collapsed { width: var(--zw-sider-width); }
}
```

**关键设计决策：**

| 项 | 值 | 理由 |
| :--- | :--- | :--- |
| 背景色 | 主体 `#ffffff`，折叠按钮区 `#f7f8fa` | 主体纯白保持清爽；底部区域用浅灰形成视觉分区 |
| 激活状态 | 绿色填充，无 `::after` 右侧条 | 扁平化，视觉更现代 |
| 激活父节点 | 仅变色，背景透明 | 避免双重高亮，主层级保持轻量 |
| 折叠按钮位置 | 右下角，`≡` 字符 | 不占用菜单空间，符合 B 端习惯 |
| 二级缩进 | `44px` | 与一级图标对齐后再深入，层级感清晰 |

---

## 6. Responsive Design（响应式设计）

### 6.1 断点方案

| 断点 | 范围 | 布局调整 |
| :--- | :--- | :--- |
| `≥768px` | 桌面/平板 | 标准三栏布局，Sider 常驻 |
| `<768px` | 移动端 | Sider 隐藏为浮层（汉堡菜单触发），筛选栏 100% 宽纵向，统计卡片 2×2 或 1 列 |

### 6.2 关键实现

- **Sider 移动端浮层**：`transform: translateX(-100%)` 默认隐藏，`.mobile-open` 时 `translateX(0)`，配合全屏半透明 overlay
- **Header 汉堡菜单**：`<768px` 显示 `el-button` 触发 `menu-toggle` 事件
- **统计卡片**：`xl="6" lg="6" md="12" sm="12" xs="24"` 断点控制列数
- **表格横向滚动**：外套 `<div class="table-wrapper">`（`overflow-x: auto`），内部 `el-table` 设 `min-width`
- **筛选栏纵向**：`<768px` 时 `.filter-items` 改为纵向，`.filter-item` 设 `width: 100%`
- **内容区满宽**：页面容器不设 `max-width`，内容自适应填满视口

### 6.3 HTML Meta

确保 `index.html` 包含：`<meta name="viewport" content="width=device-width, initial-scale=1.0" />`

---

## 7. CSS 变量体系

全局 CSS 变量（定义在 `:root` 或 `style.css`）：

| 变量 | 默认值 | 用途 |
| :--- | :--- | :--- |
| `--zw-gap` | `16px` | 页面/卡片/模块间距 |
| `--zw-header-height` | `50px` | Header 高度 |
| `--zw-sider-width` | `220px` | Sider 展开宽度 |
| `--zw-sider-collapsed-width` | `64px` | Sider 折叠宽度 |
| `--zw-filter-item-width` | `180px` | 筛选项宽度 |
| `--zw-primary` | `#00bf8a` | 主色 |
| `--zw-primary-bg` | `#e6f9f3` | 主色背景 |
| `--zw-text` | `#323335` | 主文字色 |
| `--zw-text-secondary` | `#86909c` | 次要文字色 |
| `--zw-bg` | `#f0f2f5` | 页面背景 |
| `--zw-table-header-bg` | `rgb(242,243,245)` | 表头背景 |

---

## 8. 全局 CSS 基线

```css
:root {
  --zw-gap: 16px;
  --zw-header-height: 50px;
  --zw-sider-width: 220px;
  --zw-sider-collapsed-width: 64px;
  --zw-filter-item-width: 180px;

  --zw-text: #323335;
  --zw-text-secondary: #86909c;
  --zw-bg: #f0f2f5;
  --zw-card-bg: #ffffff;
  --zw-primary: #00bf8a;
  --zw-primary-bg: #e6f9f3;
  --zw-border: rgba(0, 0, 0, 0.06);

  --el-color-primary: var(--zw-primary);
  --el-color-success: #00b42a;
  --el-color-warning: #ff7d00;
  --el-color-danger: #f53f3f;
  --el-color-info: #1677ff;

  color-scheme: light;
  font: 14px/1.4 system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans',
    'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
  color: var(--zw-text);
  background: var(--zw-bg);
}

* { margin: 0; padding: 0; box-sizing: border-box; }
body { margin: 0; min-height: 100vh; background: var(--zw-bg); }
#app { width: 100%; min-height: 100vh; }

.el-card { border-radius: 8px; box-shadow: 0 1px 2px rgba(0,0,0,0.03); }
.el-card__header { padding: var(--zw-gap); }
.el-card__body { padding: var(--zw-gap); }
.el-button { border-radius: 4px; }

.el-table {
  --el-table-border-color: rgb(242, 243, 245);
  --el-table-header-bg-color: rgb(242, 243, 245);
  --el-table-header-text-color: #323335;
  --el-table-row-hover-bg-color: #f5f7fa; /* 浅灰 hover，非主色 */
  border: none;
}
.el-table::before { display: none; }
.el-table :deep(.el-table__inner-wrapper::before) { display: none; }
.el-table th.el-table__cell {
  background-color: rgb(242, 243, 245);
  color: #323335;
  font-weight: 600;
  font-size: 13px;
  height: 40px;
  padding: 0 12px;
}
.el-table td.el-table__cell {
  border-bottom: 1px solid rgb(242, 243, 245);
  border-right: none; /* 无竖向分割线 */
  font-size: 13px;
  height: 40px;
  padding: 0 12px;
}

.el-input__wrapper,
.el-select__wrapper,
.el-date-editor .el-input__wrapper { border-radius: 4px; }

.el-dialog { border-radius: 8px; }
.el-dialog__header { padding: 20px 24px 0; margin-right: 0; }
.el-dialog__title { font-size: 16px; font-weight: 600; }
.el-dialog__body { padding: 16px 24px; }
.el-dialog__footer { padding: 0 24px 20px; }
.el-pagination { justify-content: center; margin-top: 16px; }
.el-empty { padding: 32px 0; }
```

---

## 9. Assets

```
zhangwan-ui/
├── SKILL.md
└── assets/
    └── reference.css
```

---

## 10. Quick Checklist

- [ ] `<script setup lang="ts">`
- [ ] 布局：220px Sider(fixed, `#ffffff` 主体 / `#f7f8fa` 折叠区) + 50px Header(sticky)，内容区独立滚动
- [ ] **Sider**：圆形 Logo 容器（36px，`#e6f9f3`）；激活叶节点绿色填充 + `::after` 隐藏；激活父节点仅变色；二级缩进 44px；底部右对齐 `≡` 折叠按钮
- [ ] 间距 16px（`var(--zw-gap)`），筛选栏控件间距 12px
- [ ] Element Plus + `@element-plus/icons-vue`（全局注册）
- [ ] 表格：不加 `border` 属性（无竖向分割线）、无 `stripe`、Hover `#f5f7fa`、数字列右对齐、文字列左对齐
- [ ] 表格：分页、空状态、加载态齐备；可选合计行（`summary-row`）
- [ ] **筛选栏结构**：`.filter-grid` 4列网格，每项 `.filter-row-item` = 标签（`4.5em`）+ 控件（`flex:1`）
- [ ] **按钮独行左对齐**：`.filter-actions` 独立于 `.filter-grid` 下方，`justify-content: flex-start`
- [ ] **响应式**：Sider <768px 浮层、统计卡片断点、筛选栏纵向、表格横向滚动
- [ ] **分页**：`layout="prev, pager, next"`，不加 total 和 sizes
- [ ] **内容区**：不设 `max-width`，自适应填满视口
- [ ] 面包屑在内容区顶部，Header 内无页面标题
- [ ] Tag 状态映射：success/warning/danger/info
- [ ] 色彩/字号符合视觉规范
- [ ] 表单控件尺寸一致，圆角 6px
- [ ] CSS 变量统一使用 `var(--zw-*)`

---

## 11. 执行约束 & 样式优先级

1. 若无法读取 `assets/reference.css`，使用上方"全局 CSS 基线"。
2. 间距通过 `var(--zw-gap)` token 控制。
3. 侧边栏默认浅色（白底 + 分割线 + `#E6F9F3` 高亮）。
4. **业务组件样式必须写在 `<style scoped>` 中**，全局 `style.css` 只放 CSS 变量和 Element Plus 覆盖。
