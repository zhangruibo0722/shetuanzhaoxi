# 社团招新智能匹配平台

一个基于AI匹配算法的高校社团招新平台，帮助新生快速发现并加入最适合的社团。

## 📋 目录

- [项目简介](#项目简介)
- [核心功能](#核心功能)
- [技术栈](#技术栈)
- [项目结构](#项目结构)
- [快速开始](#快速开始)
- [API文档](#api文档)
- [功能模块说明](#功能模块说明)
- [数据库设计](#数据库设计)
- [匹配算法](#匹配算法)
- [部署指南](#部署指南)

## 🎯 项目简介

本平台旨在解决高校社团招新过程中的痛点：
- **信息不对称**：新生对社团了解有限
- **流程繁琐**：线下报名效率低下
- **匹配困难**：新生难以快速找到适合的社团

通过智能化推荐引擎，为学生精准匹配社团，同时为社团提供高效的招新管理工具。

## ✨ 核心功能

### 新生端
- 🏠 首页：热门社团推荐、兴趣测评入口
- 🔍 社团浏览：分类筛选、关键词搜索
- 💡 智能推荐：基于兴趣测评的个性化推荐
- 📝 兴趣测评：快速测评/深度测评两种模式
- 📋 社团详情：详细社团信息、活动时间、联系方式
- 📤 在线报名：一键报名、查看申请状态
- 👥 我的社团：查看已加入社团、申请记录

### 社团端
- 📊 概览统计：成员数量、报名统计、活跃度
- 📢 招新管理：创建/编辑招新活动、查看报名情况
- ✅ 报名审核：查看申请、批量审核、面试评分
- 👥 成员管理：成员列表、信息查看
- 📈 数据分析：报名趋势、专业分布、留存率

### 管理端
- 📊 数据概览：全校统计数据
- 🏛️ 社团管理：社团审核、状态管理
- 📈 数据分析：趋势分析、对比分析、报表导出

## 🛠️ 技术栈

### 后端
- **运行时**: Node.js + TypeScript
- **框架**: Express.js
- **数据库**: SQLite (开发) / MySQL (生产)
- **ORM**: better-sqlite3 / mysql2
- **API**: RESTful API

### 前端
- **框架**: React 19 + TypeScript
- **构建**: Vite
- **样式**: Tailwind CSS
- **状态管理**: React Hooks
- **图表**: Recharts
- **图标**: Lucide React

### AI/算法
- **匹配引擎**: 自研多维匹配算法
- **权重系统**: 可配置的匹配权重
- **推荐算法**: 基于内容的推荐 + 协同过滤

## 📁 项目结构

```
self_map123/
├── backend/                 # 后端服务
│   └── src/
│       ├── modules/         # 业务模块
│       │   ├── clubs/      # 社团管理
│       │   ├── students/   # 学生管理
│       │   ├── recruitments/ # 招新管理
│       │   ├── registrations/ # 报名管理
│       │   ├── matching/   # 匹配引擎
│       │   └── analytics/  # 数据分析
│       ├── database/        # 数据库
│       │   ├── schema.ts   # 数据库模式
│       │   ├── db.ts       # 数据库连接
│       │   └── seed.ts     # 种子数据
│       ├── types/           # 类型定义
│       ├── routes/          # API路由
│       └── config/          # 配置
├── frontend/               # 前端应用
│   └── src/
│       ├── components/      # 通用组件
│       ├── pages/          # 页面
│       │   ├── student/    # 新生端
│       │   ├── club/       # 社团端
│       │   └── admin/      # 管理端
│       ├── services/        # API服务
│       ├── types/          # 类型定义
│       └── hooks/          # 自定义Hooks
├── public/                 # 静态资源
├── data/                   # 数据库文件（SQLite）
└── package.json

```

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0
- npm >= 9.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

服务将在 `http://localhost:3000` 启动

### 初始化数据库

首次启动时，数据库会自动初始化。如需手动重置：

```bash
# 访问数据库重置API
curl -X POST http://localhost:3000/api/seed
```

### 访问应用

- 新生端: 右下角切换到"学生端"
- 社团端: 右下角切换到"社团端"
- 管理端: 右下角切换到"管理端"

## 📚 API文档

### 基础URL
```
http://localhost:3000/api
```

### 社团相关

| 方法 | 路径 | 描述 |
|-----|------|------|
| GET | /clubs | 获取社团列表（支持分页、筛选） |
| GET | /clubs/:id | 获取社团详情 |
| GET | /clubs/popular | 获取热门社团 |
| GET | /clubs/category/:category | 按分类获取社团 |
| GET | /clubs/search/:keyword | 搜索社团 |
| GET | /clubs/:id/reviews | 获取社团评价 |
| POST | /clubs/:id/reviews | 添加社团评价 |

### 学生相关

| 方法 | 路径 | 描述 |
|-----|------|------|
| POST | /students | 创建学生 |
| GET | /students/:studentId | 获取学生信息 |
| PUT | /students/:studentId | 更新学生信息 |
| GET | /students/:studentId/profile | 获取兴趣档案 |
| PUT | /students/:studentId/profile | 更新兴趣档案 |
| GET | /students/:studentId/clubs | 获取学生社团 |
| GET | /students/:studentId/stats | 获取学生统计 |

### 测评相关

| 方法 | 路径 | 描述 |
|-----|------|------|
| GET | /assessments | 获取测评列表 |
| GET | /assessments/:id | 获取测评详情 |
| POST | /assessments/:id/submit | 提交测评结果 |
| GET | /students/:studentId/assessment-results | 获取测评结果 |

### 推荐相关

| 方法 | 路径 | 描述 |
|-----|------|------|
| GET | /recommendations/:studentId | 获取学生推荐 |
| POST | /recommendations/assessment | 基于测评获取推荐 |

### 报名相关

| 方法 | 路径 | 描述 |
|-----|------|------|
| POST | /registrations | 创建报名 |
| GET | /registrations/:id | 获取报名详情 |
| GET | /students/:studentId/registrations | 获取学生报名列表 |
| GET | /clubs/:clubId/registrations | 获取社团报名列表 |
| PUT | /registrations/:id/status | 更新报名状态 |
| PUT | /registrations/:id/withdraw | 取消报名 |
| POST | /registrations/batch-update | 批量更新状态 |

### 招新相关

| 方法 | 路径 | 描述 |
|-----|------|------|
| GET | /recruitments | 获取招新列表 |
| GET | /recruitments/active | 获取活跃招新 |
| GET | /recruitments/:id | 获取招新详情 |
| POST | /recruitments | 创建招新 |
| PUT | /recruitments/:id | 更新招新 |
| DELETE | /recruitments/:id | 删除招新 |

### 数据分析

| 方法 | 路径 | 描述 |
|-----|------|------|
| GET | /analytics/dashboard | 获取仪表盘统计 |
| GET | /analytics/clubs/:clubId | 获取社团分析 |
| GET | /analytics/school | 获取全校分析 |
| GET | /analytics/trend | 获取报名趋势 |
| GET | /analytics/status-distribution | 获取状态分布 |
| GET | /analytics/match-score-distribution | 获取匹配度分布 |

## 🔧 功能模块说明

### 匹配算法

匹配度计算采用多维加权评分：

```
匹配度 = 权重1 × 兴趣匹配
       + 权重2 × 技能匹配
       + 权重3 × 时间匹配
       + 权重4 × 目标匹配
       + 权重5 × 分类匹配
       + 权重6 × 热度加成
```

#### 各维度说明

| 维度 | 权重 | 说明 |
|-----|------|------|
| 兴趣匹配 | 35% | 用户兴趣标签 vs 社团标签 |
| 技能匹配 | 20% | 用户技能 vs 社团需求技能 |
| 时间匹配 | 15% | 用户可用时间 vs 社团活动时间 |
| 目标匹配 | 15% | 用户期望 vs 社团能提供 |
| 分类匹配 | 10% | 用户兴趣 vs 社团分类 |
| 热度加成 | 5% | 基于评分和浏览量 |

### 兴趣测评

#### 快速测评（5分钟）
- 20道情境化题目
- 涵盖兴趣、技能、期望、时间四大维度
- 输出：3个推荐兴趣方向

#### 深度测评（15分钟）
- 50道心理测评题
- MBTI职业倾向测试
- 输出：完整兴趣画像 + 社团匹配报告

## 🗄️ 数据库设计

### 核心表结构

#### 用户表 (users)
- 存储学生基本信息
- 支持三种角色：学生、社团管理员、学校管理员

#### 兴趣档案表 (interest_profiles)
- 存储学生兴趣标签、技能、时间偏好
- 支持MBTI类型存储

#### 社团表 (clubs)
- 存储社团基本信息
- 包含活动时间、标签、评分等

#### 招新表 (recruitments)
- 存储招新活动信息
- 支持自定义字段、面试流程

#### 报名表 (registrations)
- 存储报名申请
- 包含匹配度分数、审核状态、面试评分

#### 测评表 (assessments)
- 存储测评题目和选项
- 支持JSON格式题目配置

#### 测评结果表 (assessment_results)
- 存储学生测评答案和分数
- 包含推荐兴趣方向

## 📊 部署指南

### 生产环境配置

1. **环境变量**

创建 `.env.production`:

```env
# 数据库配置
DB_TYPE=mysql
DB_HOST=your-db-host
DB_PORT=3306
DB_NAME=club_recruitment
DB_USER=your-db-user
DB_PASSWORD=your-db-password

# 服务配置
PORT=3000
NODE_ENV=production

# CORS配置
ALLOWED_ORIGINS=https://your-domain.com
```

2. **构建前端**

```bash
npm run build
```

3. **启动服务**

```bash
npm start
```

### Docker部署

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### 数据库迁移

```bash
# 创建数据库表
npm run db:migrate

# 填充种子数据（可选）
npm run db:seed
```

## 🧪 测试

```bash
# 运行测试
npm test

# 测试覆盖率
npm run test:coverage
```

## 📝 开发指南

### 添加新API

1. 在 `backend/src/modules/` 创建新模块
2. 实现 Service 类
3. 在 `backend/src/routes/index.ts` 添加路由
4. 在 `frontend/src/services/api.ts` 添加前端调用

### 添加新页面

1. 在 `frontend/src/pages/` 创建新页面组件
2. 在 `frontend/src/main.tsx` 添加路由
3. 添加类型定义到 `frontend/src/types/`

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

## 📄 许可证

MIT License

## 👥 联系方式

- 项目地址: [GitHub Repository](https://github.com/yourusername/club-recruitment-platform)
- 问题反馈: [Issues](https://github.com/yourusername/club-recruitment-platform/issues)

---

**感谢使用社团招新智能匹配平台！** 🎉
