import type { Locale } from "../i18n/types";

type Milestone = {
  date: string;
  href?: string;
} & Record<Locale, { category: string; title: string; detail: string }>;

// Newest first. Use month-level dates and public links only.
export const milestones: readonly Milestone[] = [
  {
    date: "2026-12",
    href: "/notes/fastgpt-qwenpaw-file-delivery.html",
    zh: {
      category: "工程实践",
      title: "让智能体把文件交给下一步",
      detail: "接通 FastGPT 和 QwenPaw，按调用编号显示进度，让后续节点直接引用附件。",
    },
    en: {
      category: "Engineering",
      title: "Passing files between agent workflow steps",
      detail: "Connected FastGPT and QwenPaw to match tool progress by call ID and pass generated files to later steps.",
    },
  },
  {
    date: "2026-11",
    href: "/notes/model-eval-lab.html",
    zh: {
      category: "技术分享",
      title: "同一道题，怎么比较模型的作品？",
      detail: "整理视觉生成评测分享稿，把能否运行、是否符合题意和个人审美分开讨论。",
    },
    en: {
      category: "Talk preparation",
      title: "Comparing models on the same visual prompt",
      detail: "Prepared a talk about checking whether outputs run, match the prompt and appeal to viewers.",
    },
  },
  {
    date: "2026-10",
    href: "/notes/waytoagi-mountain-spring-pinball.html",
    zh: {
      category: "黑客松",
      title: "WaytoAGI 城市站双赛道获奖",
      detail: "长短剧叙事赛道获一等奖，游戏赛道获创新奖。参赛游戏包括《山泉弹珠台》。",
    },
    en: {
      category: "Hackathon",
      title: "Two awards at a regional WaytoAGI event",
      detail: "First prize in screen storytelling and an innovation award in games. Mountain Spring Pinball was one of my entries.",
    },
  },
  {
    date: "2026-09",
    zh: {
      category: "黑客松",
      title: "Datawhale 个人网站展示一等奖",
      detail: "参加首届 Datawhale 黑客松，用个人网站展示自己的项目和技术积累。",
    },
    en: {
      category: "Hackathon",
      title: "First prize for a personal website",
      detail: "Presented my projects and technical work through a portfolio at the first Datawhale hackathon.",
    },
  },
  {
    date: "2026-08",
    href: "/notes/learnsphere-ai-active-recall.html",
    zh: {
      category: "个人作品",
      title: "LearnSphere 把技术文档变成测验",
      detail: "按章节生成问题，答完后把评分和讲解对回原文，方便查漏补缺。",
    },
    en: {
      category: "Personal project",
      title: "Turning documentation into quizzes with LearnSphere",
      detail: "Built chapter quizzes that connect scores and explanations to passages in the source material.",
    },
  },
  {
    date: "2026-05",
    href: "https://github.com/datawhalechina/easy-langent/pull/66",
    zh: {
      category: "开源贡献",
      title: "为 Datawhale 智能体教程写案例",
      detail: "用客服工单和招聘面试演示多步流程，两个案例已合入 Easy-Langent 第八章。",
    },
    en: {
      category: "Open source",
      title: "Contributing to Datawhale’s agent course",
      detail: "My support ticket and interview workflow examples were merged into Chapter 8 of Easy-Langent.",
    },
  },
  {
    date: "2025-08",
    zh: {
      category: "知识检索",
      title: "把知识图谱和向量检索结合起来",
      detail: "用图谱追踪实体间的关系，用向量检索查找语义相近的段落。",
    },
    en: {
      category: "Retrieval",
      title: "Combining graph and vector search for Q&A",
      detail: "Used a knowledge graph to trace relationships and vector search to find passages with similar meanings.",
    },
  },
  {
    date: "2024-05",
    zh: {
      category: "软件著作权",
      title: "向量数据库知识库系统",
      detail: "围绕文档内容的向量表示和检索开发知识库系统，完成软件著作权登记。",
    },
    en: {
      category: "Software copyright",
      title: "A vector database for knowledge retrieval",
      detail: "Developed and registered a knowledge base that stores and retrieves documents as vectors.",
    },
  },
  {
    date: "2023-07",
    zh: {
      category: "全栈开发",
      title: "从音乐管理后台做到听众端",
      detail: "先完成音乐系统的管理后台，再用 Vue 开发面向听众的客户端。",
    },
    en: {
      category: "Full-stack development",
      title: "From music administration to a listening app",
      detail: "Built the management interface first, then developed the listener-facing client in Vue.",
    },
  },
  {
    date: "2022-08",
    zh: {
      category: "小程序",
      title: "协同办公小程序与管理后台",
      detail: "为同一套办公流程开发移动端和管理端，分别完成软件著作权登记。",
    },
    en: {
      category: "Mini program",
      title: "A workplace mini program and its admin tools",
      detail: "Built mobile and administrative interfaces for the same workflow and registered both applications.",
    },
  },
  {
    date: "2021-12",
    zh: {
      category: "软件著作权",
      title: "三维虚拟建筑全景展示",
      detail: "把建筑空间做成可以全景浏览的三维场景，完成展示系统的软件著作权登记。",
    },
    en: {
      category: "Software copyright",
      title: "Panoramic 3D architecture",
      detail: "Built and registered a simulation system for exploring virtual buildings in panoramic views.",
    },
  },
];
