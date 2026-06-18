# 习惯打卡小工具 - 开发文档

## 项目概述

一个简单的习惯打卡 移动端应用，帮助远程办公用户追踪日常习惯，提供打卡记录和历史进度查看，支持邮件提醒功能。

## 项目结构

```
myapp/
├── CLAUDE.md          # 本文件
├── vision.md          # 项目愿景和目标
├── client/            # 前端代码（待创建）
│   ├── public/
│   ├── src/
│   └── package.json
├── server/            # 后端代码（待创建）
│   ├── routes/
│   ├── models/
│   ├── email.js
│   └── server.js
└── data/              # 数据存储目录（待创建）
```

## 技术栈

### 前端
- HTML5 / CSS3 / JavaScript (原生或轻量框架)
- 响应式设计，适配不同屏幕

### 后端
- Node.js + Express (或类似的轻量框架)
- SQLite（轻量级数据库）
- Nodemailer（邮件发送）

## API 端点

### 打卡相关
- `POST /api/habits/check-in` - 打卡
- `GET /api/habits/history` - 获取历史记录
- `GET /api/habits/stats` - 获取统计数据

### 习惯管理
- `GET /api/habits` - 获取所有习惯
- `POST /api/habits` - 添加新习惯
- `DELETE /api/habits/:id` - 删除习惯

### 邮件提醒
- `POST /api/reminder/configure` - 配置提醒时间
- `GET /api/reminder/status` - 查询提醒状态

## 数据模型

### Habit (习惯)
```json
{
  "id": "uuid",
  "name": "习惯名称",
  "description": "习惯描述",
  "created_at": "2026-06-18T10:00:00Z",
  "color": "#FF5733"
}
```

### CheckIn (打卡记录)
```json
{
  "id": "uuid",
  "habit_id": "uuid",
  "check_in_date": "2026-06-18",
  "completed": true
}
```

## 开发指南

### 添加新功能
1. 确保相关 API 端点已实现
2. 更新前端对应的功能
3. 添加必要的测试

### 数据库迁移
- 保持 SQLite 数据库版本化
- 使用迁移脚本来处理数据结构变更

### 代码规范
- 遵循 JavaScript/Node.js 通用规范
- 前端使用 ESLint 进行代码检查
- 保持函数简洁，单一职责

## 邮件提醒说明

### 邮件模板
- 发件人：设置在配置文件中
- 收件人：用户的邮箱地址
- 主题：习惯打卡提醒
- 内容：列出当天需要打卡的习惯

### 配置方式
- 通过 API 配置提醒时间
- 支持每天定时发送

## 部署说明

### 环境要求
- Node.js 14+
- npm 或 yarn

### 启动步骤
1. 安装依赖：`npm install`
2. 配置数据库：初始化 SQLite 数据库
3. 配置邮件服务：设置 SMTP 服务器信息
4. 启动后端：`node server/server.js`
5. 启动前端：使用 `npm start` 或配置静态文件服务

## 测试

### 单元测试
- API 端点测试
- 数据模型测试

### 集成测试
- 完整的用户流程测试

## 注意事项

1. **数据安全**
   - 保护用户数据隐私
   - 不要在代码中硬编码敏感信息

2. **邮件服务**
   - 使用安全的 SMTP 配置
   - 测试邮件发送功能

3. **响应式设计**
   - 确保在移动端和桌面端都有良好体验
   - 考虑远程办公场景的使用习惯
