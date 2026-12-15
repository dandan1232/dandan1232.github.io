import { isProjectRoute } from "./useRouteObserver";

export const useRouter = () => {
  const push = (path: string) => {
    if (typeof window !== "undefined") {
      const fromHome = window.location.pathname === "/" && isProjectRoute(path);
      window.history.pushState(fromHome ? { homeScrollY: window.scrollY } : null, "", path);
    }
  };

  const replace = (path: string) => {
    if (typeof window !== "undefined") {
      // "Next project" reuses the same history entry and its original return position.
      const state = isProjectRoute(path) ? window.history.state : null;
      window.history.replaceState(state, "", path);
    }
  };

  const back = () => {
    if (typeof window !== "undefined") {
      window.history?.back?.();
    }
  };

  return {
    push,
    replace,
    back,
  };
};
