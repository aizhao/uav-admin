# UAV 管理系统

基于 Vue3 + Element Plus + Vite 的无人机电商社区管理系统

## 功能特点

- ✅ **数据看板**: 实时显示用户、商品、订单等关键数据
- ✅ **用户管理**: 用户列表、添加、编辑、删除、状态管理
- ✅ **商品管理**: 商品列表、添加、编辑、删除、分类管理
- ✅ **订单管理**: 订单列表、详情查看、状态更新
- ✅ **社区管理**: 帖子列表、详情查看、删除管理
- ✅ **热点资讯**: 资讯列表、添加、编辑、删除
- ✅ **响应式布局**: 适配不同屏幕尺寸
- ✅ **权限控制**: 登录认证、路由守卫

## 技术栈

- **框架**: Vue 3.4.21 (Composition API)
- **UI 组件库**: Element Plus 2.6.0
- **路由**: Vue Router 4.3.0
- **状态管理**: Pinia 2.1.7
- **HTTP 请求**: Axios 1.6.7
- **图表**: ECharts 5.5.0
- **构建工具**: Vite 5.1.5

## 项目结构

```
uav-admin/
├── src/
│   ├── layout/          # 布局组件
│   │   └── Index.vue    # 主布局（侧边栏+导航栏）
│   ├── router/          # 路由配置
│   │   └── index.js
│   ├── store/           # 状态管理
│   │   └── user.js      # 用户状态
│   ├── utils/           # 工具函数
│   │   ├── request.js   # 请求封装
│   │   └── api.js       # API 接口
│   ├── views/           # 页面组件
│   │   ├── Login.vue    # 登录页
│   │   ├── Dashboard.vue    # 数据看板
│   │   ├── users/       # 用户管理
│   │   ├── products/    # 商品管理
│   │   ├── orders/      # 订单管理
│   │   ├── community/   # 社区管理
│   │   └── hotspots/    # 热点资讯
│   ├── App.vue
│   └── main.js
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 快速开始

### 安装依赖

```bash
cd uav-admin
npm install
```

### 开发环境运行

```bash
npm run dev
```

访问: http://localhost:5174

### 生产环境构建

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

## 配置说明

### API 配置

在 `src/utils/request.js` 中配置 API 基础 URL：

```javascript
const request = axios.create({
  baseURL: '/api',  // 开发环境通过 Vite 代理
  timeout: 10000
})
```

### 代理配置

在 `vite.config.js` 中配置开发服务器代理：

```javascript
server: {
  port: 5174,
  proxy: {
    '/api': {
      target: 'http://localhost:3030',
      changeOrigin: true,
      rewrite: (path) => path
    }
  }
}
```

## 功能模块

### 1. 数据看板

- 核心数据统计（用户、商品、订单、销售额）
- 销售趋势图表
- 商品分类占比
- 最新订单列表
- 热门商品排行

### 2. 用户管理

- 用户列表展示（分页、搜索）
- 新增用户（用户名、密码、手机号等）
- 编辑用户信息
- 删除用户
- 启用/禁用用户状态

### 3. 商品管理

- 商品列表展示（分页、搜索）
- 新增商品（名称、价格、库存、分类等）
- 编辑商品信息
- 删除商品
- 上架/下架管理

### 4. 订单管理

- 订单列表展示（分页、状态筛选、搜索）
- 订单详情查看
- 订单状态更新（发货、完成）
- 订单商品清单

### 5. 社区管理

- 帖子列表展示（分页、搜索）
- 帖子详情查看
- 删除违规帖子
- 查看帖子图片

### 6. 热点资讯管理

- 资讯列表展示（分页、搜索）
- 新增资讯（标题、内容、封面图）
- 编辑资讯
- 删除资讯
- 热门资讯标记

## 设计特点

### 简约现代

- 采用 Element Plus 的默认主题
- 清晰的视觉层次
- 合理的留白和间距

### 交互友好

- 加载状态提示
- 操作确认对话框
- 友好的错误提示
- 响应式布局

### 性能优化

- 路由懒加载
- 请求拦截器
- 进度条显示
- 数据分页加载

## 注意事项

### 后端接口

需要后端提供以下接口：

- `/api/auth/login` - 登录
- `/api/user/info` - 获取用户信息
- `/api/admin/users` - 用户管理
- `/api/admin/products` - 商品管理
- `/api/admin/orders` - 订单管理
- `/api/admin/hotspots` - 资讯管理
- `/api/admin/statistics/dashboard` - 统计数据

部分接口可复用前台接口（商品列表、社区帖子等）

### 权限控制

- 登录后才能访问管理页面
- Token 存储在 localStorage
- 请求自动携带 Token
- Token 过期自动跳转登录

### 数据模拟

当前部分数据为模拟数据，后端接口完成后需要替换为真实接口调用

## 后续优化建议

1. **功能完善**
   - 添加图片上传功能
   - 实现富文本编辑器
   - 添加数据导出功能
   - 实现批量操作

2. **用户体验**
   - 添加骨架屏
   - 优化加载动画
   - 添加操作日志
   - 实现消息通知

3. **性能优化**
   - 虚拟滚动列表
   - 图片懒加载
   - 接口请求缓存
   - 组件按需引入

4. **安全性**
   - XSS 防护
   - CSRF 防护
   - 敏感信息加密
   - 操作权限细分

## 许可证

MIT


基于 Vue3 + Element Plus + Vite 的无人机电商社区管理系统

## 功能特点

- ✅ **数据看板**: 实时显示用户、商品、订单等关键数据
- ✅ **用户管理**: 用户列表、添加、编辑、删除、状态管理
- ✅ **商品管理**: 商品列表、添加、编辑、删除、分类管理
- ✅ **订单管理**: 订单列表、详情查看、状态更新
- ✅ **社区管理**: 帖子列表、详情查看、删除管理
- ✅ **热点资讯**: 资讯列表、添加、编辑、删除
- ✅ **响应式布局**: 适配不同屏幕尺寸
- ✅ **权限控制**: 登录认证、路由守卫

## 技术栈

- **框架**: Vue 3.4.21 (Composition API)
- **UI 组件库**: Element Plus 2.6.0
- **路由**: Vue Router 4.3.0
- **状态管理**: Pinia 2.1.7
- **HTTP 请求**: Axios 1.6.7
- **图表**: ECharts 5.5.0
- **构建工具**: Vite 5.1.5

## 项目结构

```
uav-admin/
├── src/
│   ├── layout/          # 布局组件
│   │   └── Index.vue    # 主布局（侧边栏+导航栏）
│   ├── router/          # 路由配置
│   │   └── index.js
│   ├── store/           # 状态管理
│   │   └── user.js      # 用户状态
│   ├── utils/           # 工具函数
│   │   ├── request.js   # 请求封装
│   │   └── api.js       # API 接口
│   ├── views/           # 页面组件
│   │   ├── Login.vue    # 登录页
│   │   ├── Dashboard.vue    # 数据看板
│   │   ├── users/       # 用户管理
│   │   ├── products/    # 商品管理
│   │   ├── orders/      # 订单管理
│   │   ├── community/   # 社区管理
│   │   └── hotspots/    # 热点资讯
│   ├── App.vue
│   └── main.js
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 快速开始

### 安装依赖

```bash
cd uav-admin
npm install
```

### 开发环境运行

```bash
npm run dev
```

访问: http://localhost:5174

### 生产环境构建

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

## 配置说明

### API 配置

在 `src/utils/request.js` 中配置 API 基础 URL：

```javascript
const request = axios.create({
  baseURL: '/api',  // 开发环境通过 Vite 代理
  timeout: 10000
})
```

### 代理配置

在 `vite.config.js` 中配置开发服务器代理：

```javascript
server: {
  port: 5174,
  proxy: {
    '/api': {
      target: 'http://localhost:3030',
      changeOrigin: true,
      rewrite: (path) => path
    }
  }
}
```

## 功能模块

### 1. 数据看板

- 核心数据统计（用户、商品、订单、销售额）
- 销售趋势图表
- 商品分类占比
- 最新订单列表
- 热门商品排行

### 2. 用户管理

- 用户列表展示（分页、搜索）
- 新增用户（用户名、密码、手机号等）
- 编辑用户信息
- 删除用户
- 启用/禁用用户状态

### 3. 商品管理

- 商品列表展示（分页、搜索）
- 新增商品（名称、价格、库存、分类等）
- 编辑商品信息
- 删除商品
- 上架/下架管理

### 4. 订单管理

- 订单列表展示（分页、状态筛选、搜索）
- 订单详情查看
- 订单状态更新（发货、完成）
- 订单商品清单

### 5. 社区管理

- 帖子列表展示（分页、搜索）
- 帖子详情查看
- 删除违规帖子
- 查看帖子图片

### 6. 热点资讯管理

- 资讯列表展示（分页、搜索）
- 新增资讯（标题、内容、封面图）
- 编辑资讯
- 删除资讯
- 热门资讯标记

## 设计特点

### 简约现代

- 采用 Element Plus 的默认主题
- 清晰的视觉层次
- 合理的留白和间距

### 交互友好

- 加载状态提示
- 操作确认对话框
- 友好的错误提示
- 响应式布局

### 性能优化

- 路由懒加载
- 请求拦截器
- 进度条显示
- 数据分页加载

## 注意事项

### 后端接口

需要后端提供以下接口：

- `/api/auth/login` - 登录
- `/api/user/info` - 获取用户信息
- `/api/admin/users` - 用户管理
- `/api/admin/products` - 商品管理
- `/api/admin/orders` - 订单管理
- `/api/admin/hotspots` - 资讯管理
- `/api/admin/statistics/dashboard` - 统计数据

部分接口可复用前台接口（商品列表、社区帖子等）

### 权限控制

- 登录后才能访问管理页面
- Token 存储在 localStorage
- 请求自动携带 Token
- Token 过期自动跳转登录

### 数据模拟

当前部分数据为模拟数据，后端接口完成后需要替换为真实接口调用

## 后续优化建议

1. **功能完善**
   - 添加图片上传功能
   - 实现富文本编辑器
   - 添加数据导出功能
   - 实现批量操作

2. **用户体验**
   - 添加骨架屏
   - 优化加载动画
   - 添加操作日志
   - 实现消息通知

3. **性能优化**
   - 虚拟滚动列表
   - 图片懒加载
   - 接口请求缓存
   - 组件按需引入

4. **安全性**
   - XSS 防护
   - CSRF 防护
   - 敏感信息加密
   - 操作权限细分

## 许可证

MIT


基于 Vue3 + Element Plus + Vite 的无人机电商社区管理系统

## 功能特点

- ✅ **数据看板**: 实时显示用户、商品、订单等关键数据
- ✅ **用户管理**: 用户列表、添加、编辑、删除、状态管理
- ✅ **商品管理**: 商品列表、添加、编辑、删除、分类管理
- ✅ **订单管理**: 订单列表、详情查看、状态更新
- ✅ **社区管理**: 帖子列表、详情查看、删除管理
- ✅ **热点资讯**: 资讯列表、添加、编辑、删除
- ✅ **响应式布局**: 适配不同屏幕尺寸
- ✅ **权限控制**: 登录认证、路由守卫

## 技术栈

- **框架**: Vue 3.4.21 (Composition API)
- **UI 组件库**: Element Plus 2.6.0
- **路由**: Vue Router 4.3.0
- **状态管理**: Pinia 2.1.7
- **HTTP 请求**: Axios 1.6.7
- **图表**: ECharts 5.5.0
- **构建工具**: Vite 5.1.5

## 项目结构

```
uav-admin/
├── src/
│   ├── layout/          # 布局组件
│   │   └── Index.vue    # 主布局（侧边栏+导航栏）
│   ├── router/          # 路由配置
│   │   └── index.js
│   ├── store/           # 状态管理
│   │   └── user.js      # 用户状态
│   ├── utils/           # 工具函数
│   │   ├── request.js   # 请求封装
│   │   └── api.js       # API 接口
│   ├── views/           # 页面组件
│   │   ├── Login.vue    # 登录页
│   │   ├── Dashboard.vue    # 数据看板
│   │   ├── users/       # 用户管理
│   │   ├── products/    # 商品管理
│   │   ├── orders/      # 订单管理
│   │   ├── community/   # 社区管理
│   │   └── hotspots/    # 热点资讯
│   ├── App.vue
│   └── main.js
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 快速开始

### 安装依赖

```bash
cd uav-admin
npm install
```

### 开发环境运行

```bash
npm run dev
```

访问: http://localhost:5174

### 生产环境构建

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

## 配置说明

### API 配置

在 `src/utils/request.js` 中配置 API 基础 URL：

```javascript
const request = axios.create({
  baseURL: '/api',  // 开发环境通过 Vite 代理
  timeout: 10000
})
```

### 代理配置

在 `vite.config.js` 中配置开发服务器代理：

```javascript
server: {
  port: 5174,
  proxy: {
    '/api': {
      target: 'http://localhost:3030',
      changeOrigin: true,
      rewrite: (path) => path
    }
  }
}
```

## 功能模块

### 1. 数据看板

- 核心数据统计（用户、商品、订单、销售额）
- 销售趋势图表
- 商品分类占比
- 最新订单列表
- 热门商品排行

### 2. 用户管理

- 用户列表展示（分页、搜索）
- 新增用户（用户名、密码、手机号等）
- 编辑用户信息
- 删除用户
- 启用/禁用用户状态

### 3. 商品管理

- 商品列表展示（分页、搜索）
- 新增商品（名称、价格、库存、分类等）
- 编辑商品信息
- 删除商品
- 上架/下架管理

### 4. 订单管理

- 订单列表展示（分页、状态筛选、搜索）
- 订单详情查看
- 订单状态更新（发货、完成）
- 订单商品清单

### 5. 社区管理

- 帖子列表展示（分页、搜索）
- 帖子详情查看
- 删除违规帖子
- 查看帖子图片

### 6. 热点资讯管理

- 资讯列表展示（分页、搜索）
- 新增资讯（标题、内容、封面图）
- 编辑资讯
- 删除资讯
- 热门资讯标记

## 设计特点

### 简约现代

- 采用 Element Plus 的默认主题
- 清晰的视觉层次
- 合理的留白和间距

### 交互友好

- 加载状态提示
- 操作确认对话框
- 友好的错误提示
- 响应式布局

### 性能优化

- 路由懒加载
- 请求拦截器
- 进度条显示
- 数据分页加载

## 注意事项

### 后端接口

需要后端提供以下接口：

- `/api/auth/login` - 登录
- `/api/user/info` - 获取用户信息
- `/api/admin/users` - 用户管理
- `/api/admin/products` - 商品管理
- `/api/admin/orders` - 订单管理
- `/api/admin/hotspots` - 资讯管理
- `/api/admin/statistics/dashboard` - 统计数据

部分接口可复用前台接口（商品列表、社区帖子等）

### 权限控制

- 登录后才能访问管理页面
- Token 存储在 localStorage
- 请求自动携带 Token
- Token 过期自动跳转登录

### 数据模拟

当前部分数据为模拟数据，后端接口完成后需要替换为真实接口调用

## 后续优化建议

1. **功能完善**
   - 添加图片上传功能
   - 实现富文本编辑器
   - 添加数据导出功能
   - 实现批量操作

2. **用户体验**
   - 添加骨架屏
   - 优化加载动画
   - 添加操作日志
   - 实现消息通知

3. **性能优化**
   - 虚拟滚动列表
   - 图片懒加载
   - 接口请求缓存
   - 组件按需引入

4. **安全性**
   - XSS 防护
   - CSRF 防护
   - 敏感信息加密
   - 操作权限细分

## 许可证

MIT

