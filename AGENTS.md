# AGENTS.md — 客户洞察分析平台 (CEM Platform)

## Project Overview

This is a Customer Experience Management (CEM) platform built with **React + TypeScript**. The project covers survey design (调研问卷设计), experience maps (体验地图), data analysis (数据分析), and insight reports (洞察报告).

PRD documents are located in `/prd/`. Key modules:
- `module_01` - 需求调研前置流程管理 (Demand & Research Project Management)
- `module_02` - 客户体验地图搭建与管理 (Customer Experience Maps)
- `module_03` - 调研问卷设计与管理 (Survey Design)
- `module_04` - 问卷分发、人群包与渠道圈选 (Survey Distribution & Targeting)
- `module_05` - 问卷数据收集与清洗 (Data Collection & Cleansing)
- `module_06` - 数据处理与洞察分析 (Data Processing & Insight Analysis)
- `module_07` - 洞察报告与知识管理 (Insight Reports)

`prd_客户洞察分析平台_20260409.md` contains the overall project information. WHEN working on a specific feature, ALWAYS read its corresponding `module_xx` PRD file first.

## Dictionary & Terminology
- **Research Goal (`ResearchGoal`)**: Use **调研项目** (Research Project) in UI texts, do NOT use 调研目标.
- **Experience Map (`ExperienceMap`)**: 体验地图
- **Insight Project (`InsightProject`)**: 洞察项目
- **Demand (`Demand`)**: 需求或需求池

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ui/           # Base components (Button, Input, Card, etc.)
│   ├── forms/        # Form-specific components
│   ├── charts/       # Data visualization components
│   └── layout/       # Layout components (Header, Sidebar, etc.)
├── pages/            # Route/page components
├── hooks/            # Custom React hooks
├── lib/              # Utilities, API clients, helpers
├── types/            # TypeScript type definitions
├── styles/           # Global styles, theme variables
└── stores/           # State management (Zustand/Context)

document/            # 项目文档（迭代计划、部署文档等）
```



## UI/UX Guidelines

Read DESIGN.md

### Error States
- Show retry options for failed operations.
- Provide clear error messages in user's language.

### Responsive Behavior
- Design for mobile-first (375px base).
- Tablet breakpoint: 768px.
- Desktop breakpoint: 1024px.
- Large desktop: 1280px+.

---

## Additional Guidelines

### Dark Mode Support
- Use CSS variables for colors.
- Test components in both light and dark themes.

### Form Validation
- Validate on blur and submit.
- Show inline errors below fields.
- Disable submit until form is valid.

### Testing
- Write unit tests for utilities and hooks.
- Write component tests for critical UI components.
- Test user flows: creation, editing, deletion.

### Documentation
- Document complex business logic with comments.
- Keep JSDoc for public APIs and utilities.

---

## Reference Skills

For detailed React best practices, see:
- `.agents/skills/vercel-react-best-practices/SKILL.md` - Vercel React optimization guidelines
- `.agents/skills/frontend-design/SKILL.md` - Frontend aesthetics guidelines
