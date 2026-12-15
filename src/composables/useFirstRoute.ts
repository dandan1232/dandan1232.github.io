import { watch } from "vue";
import { projectId } from "./useRouteObserver";
import { useRouter } from "./useRouter";
import { lenis } from "./useScroll";

export function useFirstRoute() {
  const router = useRouter();
  let homeScrollY: number | undefined;

  watch(
    projectId,
    (id, previousId) => {
      if (id) {
        homeScrollY = window.history.state?.homeScrollY;
      } else if (previousId) {
        // The home layout is scrollable again after Vue removes the project overlay.
        const top = homeScrollY ?? document.getElementById("projects")?.offsetTop ?? 0;
        lenis.value?.resize();
        if (lenis.value) lenis.value.scrollTo(top, { immediate: true, force: true });
        else window.scrollTo({ top, behavior: "instant" });
      }
    },
    { immediate: true, flush: "post" },
  );

  const returnHome = () => {
    if (typeof homeScrollY === "number" && window.history.length > 1) router.back();
    else router.replace("/");
  };

  return { returnHome };
}
