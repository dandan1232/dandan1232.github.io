<script setup lang="ts">
import Banner from "../../../components/Banner.vue";
import NotchSection from "../../../components/NotchSection.vue";
import { t } from "../../../i18n/utils/translate";
import { locale } from "../../../i18n/store";

const notes = [
  {
    href: "/notes/model-eval-lab.html",
    zh: { meta: "模型评测", title: "同一道题，三份模型作品怎么比？" },
    en: { meta: "Model evaluation", title: "How do you compare three answers to the same visual prompt?" },
  },
  {
    href: "/notes/fastgpt-qwenpaw-file-delivery.html",
    zh: { meta: "智能体工作流", title: "FastGPT 与 QwenPaw 如何把文件交给下一步" },
    en: { meta: "Agent workflows", title: "Matching tool results and delivering files in FastGPT and QwenPaw" },
  },
  {
    href: "/notes/flowguard-video-evidence.html",
    zh: { meta: "视频证据复核", title: "FlowGuard AI 如何区分漏装和遮挡" },
    en: { meta: "Video review", title: "FlowGuard AI and the difference between a missed step and a blocked view" },
  },
  {
    href: "/notes/decision-model-inference-checks.html",
    zh: { meta: "模型部署与验收", title: "模型加载了，第一次推理为什么还会失败？" },
    en: { meta: "Inference testing", title: "Testing the first real request on Open-Jev and Intern-Decision" },
  },
  {
    href: "/notes/oceanbase-vector-index-memory.html",
    zh: { meta: "向量索引排障", title: "OceanBase 加了内存，向量索引为什么还报错？" },
    en: { meta: "Vector indexing", title: "Why a larger OceanBase instance still ran out of vector index memory" },
  },
] as const;
</script>

<template>
  <section class="notes-section">
    <NotchSection class="notes-section-notch" />
    <div class="grid">
      <div class="notes-heading">
        <Banner class="notes-heading-banner" :copy="locale === 'zh' ? '沉淀' : 'Filed'" size="sm" animated />
        <h2 class="notes-title">{{ t("notes") }}</h2>
        <p class="notes-copy">
          {{
            locale === "zh"
              ? "我把项目里最难判断的那一步记下来，写清当时看到了什么、试了哪些办法，最后靠什么确认结果。"
              : "What I observed, what I tried, and how I checked the result. Articles are in Chinese."
          }}
        </p>
      </div>

      <div class="notes-panel">
        <a class="notes-card" href="/notes/index.html">
          <span class="notes-card-meta">{{ locale === "zh" ? "专栏入口" : "Index" }}</span>
          <span class="notes-card-title">{{ locale === "zh" ? "进入博客 / 笔记专栏" : "Open Notes" }}</span>
          <span class="notes-card-desc">
            {{
              locale === "zh"
                ? "搜索标题、标签、摘要或分类。"
                : "Search titles, tags, summaries or categories."
            }}
          </span>
        </a>

        <a v-for="note in notes" :key="note.href" class="notes-card" :href="note.href">
          <span class="notes-card-meta">{{ note[locale ?? "zh"].meta }}</span>
          <span class="notes-card-title">{{ note[locale ?? "zh"].title }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.notes-section {
  position: relative;
  width: 100%;
  padding: 96px var(--space-outer);
  background: var(--color-beige-600);
  color: var(--color-text-400);

  @include mixins.mq("md") {
    padding-top: 132px;
    padding-bottom: 132px;
  }

  &-notch {
    position: absolute;
    top: 0;
    left: 0;
    transform: translateY(-100%);
    color: var(--color-beige-600);
    --icon-color: var(--color-beige-600);
  }
}

.notes-heading {
  grid-column: 1 / 13;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding-top: var(--space-md);

  @include mixins.mq("lg") {
    grid-column: 2 / 6;
  }

  &-banner {
    position: absolute;
    top: 0;
    left: -8px;
    transform: translate(0, -20%) rotate(-4deg);
  }
}

.notes-title {
  font-weight: 900;
  letter-spacing: 0.02em;
  font-size: var(--font-size-title-md);

  @include mixins.mq("sm") {
    font-size: var(--font-size-title-lg);
  }
}

.notes-copy {
  line-height: var(--line-height-copy);
  color: var(--color-text-300);
}

.notes-panel {
  grid-column: 1 / 13;
  display: grid;
  gap: var(--space-sm);

  @include mixins.mq("md") {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include mixins.mq("lg") {
    grid-column: 7 / 12;
  }
}

.notes-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  min-height: 116px;
  border: var(--stroke-md) solid var(--color-beige-500);
  border-radius: var(--radius-lg);
  padding: var(--space-md);
  color: inherit;
  text-decoration: none;
  background: color-mix(in srgb, var(--color-beige-500) 34%, transparent);
  transition:
    transform 0.25s var(--ease-smooth),
    border-color 0.25s ease,
    background-color 0.25s ease;

  @include mixins.hover {
    &:hover {
      transform: translateY(-4px);
      border-color: var(--color-orange-400);
      background: color-mix(in srgb, var(--color-orange-400) 16%, var(--color-beige-500));
    }
  }

  &-meta {
    font-family: "ProFontWindows";
    font-size: var(--font-size-sm);
    color: var(--color-orange-400);
  }

  &-title {
    font-size: var(--font-size-lg);
    font-weight: 900;
    line-height: var(--line-height-md);
  }

  &-desc {
    color: var(--color-text-300);
    line-height: var(--line-height-copy);
  }
}
</style>
