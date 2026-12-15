<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArrowRight from "../../../components/icons/ArrowRight.vue";
import ArrowRightLong from "../../../components/icons/ArrowRightLong.vue";
import { lenis } from "../../../composables/useScroll";
import { preloaderVisible } from "../../../composables/usePreloader";
import { milestones } from "../../../content/timeline";
import { locale } from "../../../i18n/store";
import { t } from "../../../i18n/utils/translate";

const expanded = ref(false);
const timeline = ref<HTMLElement | null>(null);
const previewCount = 4;
const groups = computed(() => {
  const entries = milestones.map(({ date, href, ...copy }) => ({ date, href, ...copy[locale.value ?? "zh"] }));
  return [entries.slice(0, previewCount), entries.slice(previewCount)];
});

// Wait until the loading screen releases the page before following a direct link.
watch(
  preloaderVisible,
  (loading) => {
    if (!loading && location.hash === "#timeline") {
      timeline.value?.scrollIntoView({ behavior: "instant" });
    }
  },
  { flush: "post" },
);

async function toggleEarlier(event: MouseEvent) {
  const button = event.currentTarget as HTMLButtonElement;
  expanded.value = !expanded.value;
  await nextTick();
  lenis.value?.resize();
  ScrollTrigger.refresh();
  const target = expanded.value ? button : timeline.value;
  target?.scrollIntoView({ behavior: "instant" });
}
</script>

<template>
  <section id="timeline" ref="timeline" class="timeline" aria-labelledby="timeline-title" tabindex="-1">
    <header class="timeline-heading">
      <h3 id="timeline-title">{{ t("timeline") }}</h3>
      <span>{{ milestones.at(-1)?.date.slice(0, 4) }} – {{ milestones[0]?.date.slice(0, 4) }}</span>
    </header>

    <template v-for="(entries, index) in groups" :key="index">
      <button
        v-if="index === 1 && entries.length"
        class="timeline-toggle"
        type="button"
        aria-controls="timeline-earlier"
        :aria-expanded="expanded"
        @click="toggleEarlier"
      >
        {{ expanded ? t("timeline-collapse") : t("timeline-earlier", { count: entries.length }) }}
        <ArrowRight aria-hidden="true" />
      </button>
      <ol v-show="index === 0 || expanded" :id="index === 1 ? 'timeline-earlier' : undefined">
        <li v-for="entry in entries" :key="entry.date + entry.title" class="milestone">
          <div class="milestone-meta">
            <time :datetime="entry.date">{{ entry.date.replace("-", ".") }}</time>
            <span>{{ entry.category }}</span>
          </div>
          <div>
            <h4>
              <a v-if="entry.href" :href="entry.href" rel="noreferrer" target="_blank">
                {{ entry.title }}
                <ArrowRightLong class="milestone-arrow" aria-hidden="true" />
              </a>
              <template v-else>{{ entry.title }}</template>
            </h4>
            <p>{{ entry.detail }}</p>
          </div>
        </li>
      </ol>
    </template>
  </section>
</template>

<style scoped lang="scss">
.timeline {
  --spine: 7px;
  grid-column: 1 / -1;
  min-width: 0;
  padding-top: var(--space-lg);
  margin-top: var(--height-header);
  border-top: 1px solid var(--color-beige-700);
  scroll-margin-top: var(--height-header);

  @include mixins.mq("lg") {
    grid-column: 3 / span 8;
  }

  &-heading {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--space-sm);
    margin-bottom: var(--space-lg);

    h3 {
      font-size: clamp(28px, 4vw, 44px);
      font-weight: 900;
    }

    span {
      font-family: "ProFontWindows", monospace;
      color: var(--color-text-300);
      font-size: var(--font-size-lg);
    }
  }

  ol {
    list-style: none;
  }

  &-toggle {
    scroll-margin-top: var(--height-header);
    display: inline-flex;
    gap: var(--space-xs);
    align-items: center;
    min-height: 44px;
    padding-inline: var(--space-md);
    border: 1px solid currentColor;
    border-radius: 99px;
    background: transparent;
    font-weight: 700;
    cursor: pointer;

    svg {
      width: 14px;
      --stroke-width: 2px;
      transform: rotate(90deg);
    }

    &[aria-expanded="true"] {
      margin-top: calc(var(--height-header) - var(--space-lg));
      margin-bottom: var(--space-lg);

      svg {
        transform: rotate(-90deg);
      }
    }

    &:hover {
      background: var(--color-beige-500);
    }
  }

  :is(a, button):focus-visible {
    outline: 2px solid var(--color-dark-blue-600);
    outline-offset: 4px;
  }
}

.milestone {
  position: relative;
  display: grid;
  gap: var(--space-xs);
  padding: 0 0 var(--space-lg) var(--space-lg);

  @include mixins.mq("md") {
    grid-template-columns: 180px 1fr;
    gap: var(--space-xl);
    padding-left: var(--space-xl);
  }

  &::before,
  &::after {
    position: absolute;
    content: "";
    left: var(--spine);
    top: 10px;
  }

  &:not(:last-child)::before {
    height: 100%;
    border-left: 1px solid var(--color-beige-700);
  }

  &::after {
    width: 12px;
    height: 12px;
    transform: translate(-50%, -50%);
    background: var(--color-beige-400);
    border: 2px solid var(--color-text-400);
    border-radius: 50%;
  }

  ol:first-of-type > &:first-child::after {
    background: var(--color-orange-400);
  }

  &-meta {
    display: flex;
    flex-wrap: wrap;
    align-content: start;
    gap: var(--space-xxs) var(--space-sm);
    color: var(--color-text-300);
    font-size: var(--font-size-sm);
    line-height: 22px;

    time {
      color: var(--color-text-400);
      font: 700 var(--font-size-lg) / 22px "ProFontWindows", monospace;
    }
  }

  h4 {
    font-size: var(--font-size-lg);
    line-height: 1.4;
    text-wrap: pretty;
  }

  a {
    display: inline-flex;
    align-items: baseline;
    gap: var(--space-xs);
    padding-inline-end: var(--space-xxs);
    color: var(--color-dark-blue-600);

    &:hover {
      text-decoration: underline;
      text-underline-offset: 4px;
    }

    &::after {
      content: "";
      position: absolute;
      inset: 0 0 var(--space-lg);
    }
  }

  &-arrow {
    flex-shrink: 0;
    --icon-color: currentColor;
    --stroke-width: 2px;
    width: 15px;
    transform: rotate(-45deg);
  }

  p {
    margin-top: var(--space-xxs);
    font-size: var(--font-size-md);
    color: var(--color-text-300);
    line-height: 1.6;
  }
}
</style>
