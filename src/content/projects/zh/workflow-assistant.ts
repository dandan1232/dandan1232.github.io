import type { ProjectContent } from "../../types";

export default {
  title: "AI 助手 · 知识问答与文件交付",
  theme: "dark",
  tags: ["fastgpt", "llm", "rag"],
  live: "/notes/fastgpt-qwenpaw-file-delivery.html",
  liveLabel: "阅读工具调用复盘",
  description:
    "我为知识问答设计了意图识别、资料检索和回答校验步骤。在 FastGPT 与 QwenPaw 的工具接入中，我还处理了两件事。用户能在对话里看到工具进度，生成的文件也能交给下一步继续处理。",
  components: [
    {
      type: "text",
      props: {
        title: "先判断问题能不能答",
        text: "先识别意图，选择对应知识库，再检索资料。给每个节点定义输入和输出，方便区分选错知识库、没找到依据和回答偏离原文。资料不足时说明缺口，必要时转人工。",
      },
    },
    {
      type: "list",
      props: {
        title: "再让工具结果回到正确的位置",
        size: "lg",
        items: [
          "把工具的开始、参数和结果按调用编号配对。后发起的任务先返回时，页面也能更新正确的卡片。",
          "收到附件事件就展示下载入口，同时把链接写入节点输出，供后续步骤引用。",
          "分别检查本人取回文件、另一用户搜索文件和持有链接下载。当前链接可以转交，私人目录的限制不会自动延伸到下载链接。",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
