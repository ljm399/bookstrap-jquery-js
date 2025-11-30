# Bootstrap 响应式企业官网

## 📖 项目简介

这是一个**基于 Bootstrap 4 框架的响应式企业官网项目**，完整实现了现代企业网站的核心功能，包括响应式导航栏、轮播图、栅格布局等模块。项目充分利用 Bootstrap 的组件系统和栅格系统，实现了跨设备的完美适配。

## 🖼️ 项目展示
### 大于1024px:切换大图
![项目首页](./img/github.png)

### 768px-1024px:切换大图
![项目首页](./img/github2.png)

### 小于768px:切换小图
![项目首页](./img/github3.png)

## 🛠️ 技术栈

### 核心技术

- **Bootstrap 4.6.2**：响应式 UI 框架，提供栅格系统和组件库
- **jQuery 3.6.0**：JavaScript 库，配合 Bootstrap 实现交互功能
- **HTML5**：语义化标签，移动端 viewport 设置
- **CSS3**：自定义样式，配合 Bootstrap 样式定制

### 技术亮点

- **响应式图片切换**：根据屏幕宽度动态切换大图/小图，优化移动端加载速度
- **双重性能优化**：
  - 节流函数（200ms）优化 resize 事件
  - 条件渲染避免不必要的重新渲染（判断当前图片类型）
- **智能轮播图渲染**：
  - 使用 Bootstrap Carousel API（pause/cycle）
  - 动态 DOM 操作（empty + append）
  - 断点判断（768px）切换图片资源
- **模块化架构**：
  - CSS 模块化（navbar、carousel、content、reset、common）
  - JS 模块化（banner.js、hy-throttle.js）
- **响应式设计**：Bootstrap 栅格系统（col-md-6、col-xl-3）实现多端适配
- **移动优先**：viewport 设置禁止缩放，优化移动体验

## 📚 优化

- ✅ **响应式图片优化**：大屏加载大图，小屏加载小图，减少移动端流量消耗
- ✅ **条件渲染优化**：通过 curImg 变量判断，避免相同状态重复渲染
- ✅ **节流函数优化**：200ms 节流优化 resize 事件，防止频繁触发
- ✅ **Bootstrap API 应用**：灵活使用 carousel('pause') 控制轮播图
- ✅ **动态 DOM 操作**：使用 empty() + append() 实现轮播图动态渲染
- ✅ **断点设计**：768px 作为响应式临界点，符合 Bootstrap 标准
- ✅ **栅格系统应用**：col-md-6、col-xl-3 实现多列响应式布局
- ✅ **模块化开发**：CSS 和 JS 分模块管理，便于维护
