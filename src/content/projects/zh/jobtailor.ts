import type { ProjectContent } from "../../types";

export default {
  title: "JobTailor · 基于证据的 AI 简历优化",
  theme: "light",
  tags: ["next", "react", "llm", "docker"],
  live: "/notes/jobtailor-evidence-based-resume.html",
  liveLabel: "阅读项目复盘",
  source: "https://github.com/dandan1232/JobTailor",
  description:
    "面向目标岗位的简历诊断与优化工作台，将原简历中的事实与岗位要求对照，再由用户逐条决定修改。<br/><br/>围绕文件解析、流式建议、确定性写回和导出完善使用流程，让 AI 的建议可核对、可选择，并准确写入最终版本。",
  components: [
    {
      type: "text",
      props: {
        title: "解决的问题",
        text: "直接让 AI 重写简历，容易掩盖修改过程、加入没有依据的经历，也可能覆盖用户已经确认的内容。JobTailor 将原文、建议和原因放在一起，把建议审阅与最终生成连接起来，让用户知道改了哪里、为什么改。",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        presentation: "screenshot",
        src: "/images/jobtailor/job-match.webp",
        alt: "JobTailor 左侧显示示例简历和后端岗位要求，右侧逐项列出匹配依据。",
        caption: "示例简历里能找到 Python、FastAPI 和 Redis 的使用经历，Kubernetes 部署经验还需要本人确认。",
      },
    },
    {
      type: "list",
      props: {
        title: "我的工作",
        size: "lg",
        items: [
          "串联 PDF/DOCX 解析、岗位匹配、建议审阅、继续编辑和文件导出，处理上传接口空响应与非 JSON 响应。",
          "完善流式解析：完整建议到达后逐条展示；生成阶段由程序替换已采纳内容，校验原文唯一性并拒绝重叠修改。",
          "处理 Docker standalone 部署中缺失的 PDF 解析动态依赖，并结合算法回归与端到端测试验证核心流程。",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        presentation: "screenshot",
        src: "/images/jobtailor/project-studio.webp",
        alt: "JobTailor 的 3D 项目讲解室，左侧展示 Redis 缓存示意图，右侧可勾选简历原句。",
        caption: "从示例简历中选出一句话，用 3D 模型讲解如何缓存热门商品。图中的 42% 来自示例简历。",
      },
    },
    {
      type: "list",
      props: {
        title: "实现结果",
        size: "lg",
        items: [
          "完成从文件上传、诊断和人工决策，到优化版生成、继续编辑与 PDF/DOCX 导出的使用闭环。",
          "只将用户已采纳的建议写回原文，生成阶段无需模型二次全文改写；建议找不到原文、原文重复或修改重叠时明确报错。",
          "保留无模型配置的本地规则预览，并通过隔离 standalone 环境中的真实 PDF 上传验证部署修复。",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "当前边界",
        text: "当前以纯文本编辑为主，不保留原文件的复杂排版，也不支持扫描版 PDF 的文字识别。没有账号和云端版本保存；AI 建议仍需用户核对事实，本地规则预览对非技术岗位的支持有限。",
      },
    },
  ],
} as const satisfies ProjectContent;
