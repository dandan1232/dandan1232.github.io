import type { Locale } from "../../i18n/types";

interface CollectionProject {
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  source?: string;
  demo?: string;
  preview?: string;
  thumbnail: string;
  badge?: Record<Locale, string>;
}

export const projectCollection: CollectionProject[] = [
  {
    title: { zh: "层境 · LayerScape", en: "LayerScape" },
    description: {
      zh: "用中文课程、二维计算与三维模型，逐步看懂 Transformer。",
      en: "Explore Transformers through Chinese lessons, 2D calculations and 3D models.",
    },
    source: "https://github.com/dandan1232/transformer-layerscape",
    demo: "https://150.158.48.172/tl/",
    thumbnail: "layerscape",
  },
  {
    title: { zh: "声悦 · NarratorAI", en: "NarratorAI" },
    description: {
      zh: "有记忆、有性格、会成长的 AI 陪伴，关系随对话逐步积累。",
      en: "AI companionship with evolving characters, relationships and lasting memories.",
    },
    source: "https://github.com/dandan1232/NarratorAI",
    thumbnail: "narratorai",
  },
  {
    title: { zh: "赛博小镇 · Cyber Town", en: "Cyber Town" },
    description: {
      zh: "在像素办公室里和三位居民交谈，他们会记住你说过的话，好感度也会随交流变化。",
      en: "Meet three residents in a pixel-art office. They remember your conversations, and your relationship changes as you talk.",
    },
    source: "https://github.com/dandan1232/cyber-town",
    demo: "https://cyber-town.vercel.app/",
    preview: "https://github.com/dandan1232/cyber-town/blob/main/docs/screenshots/office.webp",
    thumbnail: "cyber-town",
  },
  {
    title: { zh: "就这样吧", en: "Just Like This" },
    description: {
      zh: "把晚饭选择、购物决策和解压小工具放在一起，让生活轻松一点。",
      en: "Everyday decision and relaxation tools, from dinner choices to shopping dilemmas.",
    },
    source: "https://github.com/dandan1232/Just-Like-This",
    demo: "https://just-like-this.vercel.app/",
    preview: "https://github.com/dandan1232/Just-Like-This/blob/main/image-5.png",
    thumbnail: "just-like-this",
  },
  {
    title: { zh: "雷神自动暂停", en: "Raiden Auto Pause" },
    description: {
      zh: "检测游戏或 Steam 退出后尝试暂停雷神加速器，减少忘记暂停的时长消耗。",
      en: "Try to pause the Raiden accelerator when a game or Steam exits to save unused time.",
    },
    source: "https://github.com/dandan1232/raiden_pause",
    thumbnail: "raiden",
  },
  {
    title: { zh: "小鲜知 · 智能到期提醒", en: "Fresh Reminder" },
    description: {
      zh: "集中管理食品保质期、证件、账单与纪念日的微信小程序。",
      en: "A WeChat mini program for expiry dates, documents, bills and anniversaries.",
    },
    source: "https://github.com/dandan1232/reminder-anything-uniapp",
    thumbnail: "reminder",
  },
  {
    title: { zh: "LearnSphere", en: "LearnSphere" },
    description: {
      zh: "把文档和在线书籍变成章节测验，结合评分、原文证据与 AI 讲解复习。",
      en: "Turn documents into chapter quizzes with scoring, source evidence and AI explanations.",
    },
    source: "https://github.com/dandan1232/LearnSphere",
    demo: "https://150.158.48.172/learnsphere",
    thumbnail: "learnsphere",
  },
  {
    title: { zh: "CollabDocs", en: "CollabDocs" },
    description: {
      zh: "面向多人实时协作与内容创作的在线文档工作室。",
      en: "An online document studio for real-time collaborative writing and content creation.",
    },
    source: "https://github.com/dandan1232/CollabDocs",
    demo: "https://150.158.48.172/",
    thumbnail: "collabdocs",
  },
  {
    title: { zh: "物证档案局", en: "Evidence Bureau" },
    description: {
      zh: "观察三维物证、归档线索、串联证据，调查《消失的住客》。",
      en: "Examine 3D evidence and connect clues to investigate The Vanished Tenant.",
    },
    source: "https://github.com/dandan1232/evidence-bureau",
    demo: "https://evidence-bureau.vercel.app/",
    preview: "https://github.com/dandan1232/evidence-bureau/blob/main/assets/screenshots/room-407.jpg",
    thumbnail: "evidence-bureau",
  },
  {
    title: { zh: "模型评测实验室", en: "Model Eval Lab" },
    description: {
      zh: "整理 23 组视觉生成任务，按模型归档已有作品，方便对照提示词逐项复查。",
      en: "Compare available outputs across models against the original prompts for 23 visual tasks.",
    },
    source: "https://github.com/dandan1232/model-eval-lab",
    thumbnail: "model-eval-lab",
  },
  {
    title: { zh: "麦迹 · mai-recap", en: "Mai Recap" },
    description: {
      zh: "把近期麦当劳点餐记录变成五页回顾与分享卡，支持网页查询和本地生成。",
      en: "Turn recent McDonald's orders into a five-page recap and share card, online or locally.",
    },
    source: "https://github.com/dandan1232/mai-recap",
    thumbnail: "mai-recap",
    badge: { zh: "开发者大赛", en: "Developer Contest" },
  },
  {
    title: { zh: "FlowGuard AI", en: "FlowGuard AI" },
    description: {
      zh: "对照操作规程复核装配视频，区分疑似漏装和画面遮挡，保留返工前后的证据。",
      en: "Review assembly footage against a procedure, flag blocked views separately and trace rework.",
    },
    source: "https://github.com/SparkAgentForge/flowguard-ai/tree/main",
    thumbnail: "flowguard",
    badge: { zh: "黑客松", en: "Hackathon" },
  },
  {
    title: { zh: "JobTailor", en: "JobTailor" },
    description: {
      zh: "对照目标岗位分析简历，逐条审阅有依据的修改建议，再生成和导出。",
      en: "Review evidence-based resume suggestions for a target role, then generate and export.",
    },
    source: "https://github.com/dandan1232/JobTailor",
    demo: "https://150.158.48.172/job",
    thumbnail: "jobtailor",
  },
  {
    title: { zh: "ConvertKit", en: "ConvertKit" },
    description: {
      zh: "在浏览器本地批量转换文件格式，支持 EPUB 导出，文件无需上传。",
      en: "Convert files locally in the browser, with batch processing and EPUB export.",
    },
    source: "https://github.com/dandan1232/ConvertKit",
    thumbnail: "convertkit",
  },
  {
    title: { zh: "HeartCloud Live", en: "HeartCloud Live" },
    description: {
      zh: "学生提交英文单词，大屏实时汇成彩色爱心词云，让课堂互动被看见。",
      en: "Turn students' submitted words into a live heart-shaped word cloud for the classroom.",
    },
    source: "https://github.com/dandan1232/heartcloud-live",
    thumbnail: "heartcloud",
  },
  {
    title: { zh: "洞庭山泉 · 山泉弹珠台", en: "Mountain Spring Pinball" },
    description: {
      zh: "操控一滴山泉穿过岩层、灌装站与配送岔路，把它送进你的杯子。",
      en: "Guide a spring-water droplet through rock layers, bottling and delivery into your cup.",
    },
    source: "https://github.com/dandan1232/WaytoAGI-MountainSpringPinball-games",
    thumbnail: "mountain-spring-pinball",
    badge: { zh: "WaytoAGI黑客松", en: "WaytoAGI Hackathon" },
  },
  {
    title: { zh: "清洁小世界 · Clean a Little", en: "Clean a Little" },
    description: {
      zh: "拖动卡赫清洁设备洗净庭院、窗户、厨房与沙发，让原色与风景逐渐显现。",
      en: "Clean courtyards, windows, kitchens and sofas with Kärcher tools to reveal their colors.",
    },
    source: "https://github.com/dandan1232/WaytoAGI-games",
    thumbnail: "clean-a-little",
    badge: { zh: "WaytoAGI黑客松", en: "WaytoAGI Hackathon" },
  },
  {
    title: { zh: "我靠洗地飞起来了", en: "Pressure Washer Flight" },
    description: {
      zh: "用水枪反冲力爬上摩天楼，洗亮窗户、发现住户秘密，登顶生成专属海报。",
      en: "Climb a skyscraper with water-jet recoil, clean windows, uncover secrets and make a summit poster.",
    },
    source: "https://github.com/dandan1232/WaytoAGI-fly-games",
    thumbnail: "pressure-washer-flight",
    badge: { zh: "WaytoAGI黑客松", en: "WaytoAGI Hackathon" },
  },
  {
    title: { zh: "WaytoAGI 短剧", en: "WaytoAGI Short-form Drama" },
    description: {
      zh: "围绕生活误会创作短剧，整理剧本、分镜与镜头提示词。仓库保持私有。",
      en: "A short comedy project with a script, storyboards and shot prompts. The repository remains private.",
    },
    thumbnail: "waytoagi-short-drama",
    badge: { zh: "WaytoAGI黑客松", en: "WaytoAGI Hackathon" },
  },
];
