import type { ProjectContent } from "../../types";

export default {
  title: "AI Assistant · Knowledge Retrieval and File Delivery",
  theme: "dark",
  tags: ["fastgpt", "llm", "rag"],
  live: "/notes/fastgpt-qwenpaw-file-delivery.html",
  liveLabel: "Read the case study (Chinese)",
  description:
    "I designed a question-answering workflow that identifies intent, retrieves supporting material and checks the answer. For the FastGPT and QwenPaw integration, I added live tool progress in chat and made generated files available to later workflow steps.",
  components: [
    {
      type: "text",
      props: {
        title: "Is there enough evidence to answer?",
        text: "Explicit inputs and outputs help distinguish a routing mistake from a retrieval miss or an unsupported answer. When evidence is missing, the assistant explains the gap or asks for human review.",
      },
    },
    {
      type: "list",
      props: {
        title: "Matching each result to its destination",
        size: "lg",
        items: [
          "Match tool starts, arguments and results by call ID so out-of-order responses update the correct card.",
          "Show a download as soon as a file arrives and pass the link to subsequent workflow steps.",
          "Check file retrieval, cross-user search and shared links separately. A private workspace can still produce a transferable download link.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
