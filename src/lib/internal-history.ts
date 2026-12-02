const key = "__wdaReturn";
type ScrollPosition = { x: number; y: number };
type ReturnEntry = { url: string; previous: string | null; scroll?: ScrollPosition };
type HistoryData = Record<string, unknown>;
let restoreUrl: string | null = null;

function record(value: unknown): HistoryData {
  return value !== null && typeof value === "object" ? value as HistoryData : {};
}

function scrollPosition(value: unknown): ScrollPosition | undefined {
  const position = record(value);
  if (typeof position.x !== "number" || typeof position.y !== "number" || !Number.isFinite(position.x) || !Number.isFinite(position.y)) return;
  return { x: Math.max(0, position.x), y: Math.max(0, position.y) };
}

function entry(): ReturnEntry | null {
  const value = record(record(window.history.state)[key]);
  if (value.url !== window.location.href) return null;
  if (value.previous !== null && typeof value.previous !== "string") return null;
  return { url: window.location.href, previous: value.previous as string | null, scroll: scrollPosition(value.scroll) };
}

function state(data: unknown, url: string, previous: string | null, scroll?: ScrollPosition): HistoryData {
  // Mantém os campos do Next.js; cada entrada guarda apenas sua própria origem.
  return { ...record(data), [key]: { url, previous, scroll } satisfies ReturnEntry };
}

export function restoreInternalScroll(): void {
  if (restoreUrl !== window.location.href) return;
  const position = entry()?.scroll;
  if (position) window.scrollTo({ left: position.x, top: position.y, behavior: "instant" });
}

export function previousInternalPage(): string | null {
  const previous = entry()?.previous;
  if (!previous || window.history.length < 2) return null;
  try {
    const url = new URL(previous);
    return url.origin === window.location.origin ? url.pathname + url.search + url.hash : null;
  } catch {
    return null;
  }
}

export function observeInternalHistory(): () => void {
  const history = window.history;
  const push = history.pushState;
  const replace = history.replaceState;
  const initial = entry();
  replace.call(history, state(history.state, window.location.href, initial?.previous ?? null, initial?.scroll), "");

  const pushState: History["pushState"] = (data, unused, url) => {
    restoreUrl = null;
    const target = new URL(url?.toString() ?? window.location.href, window.location.href);
    const next = target.origin === window.location.origin
      ? state(data, target.href, window.location.href)
      : data;
    push.call(history, next, unused, url);
  };
  const replaceState: History["replaceState"] = (data, unused, url) => {
    const target = new URL(url?.toString() ?? window.location.href, window.location.href);
    const current = entry();
    const samePage = target.href === window.location.href;
    if (!samePage) restoreUrl = null;
    const position = samePage ? scrollPosition(record(record(data)[key]).scroll) ?? current?.scroll : undefined;
    // replace não cria uma página anterior: preserva a origem da entrada existente.
    const next = target.origin === window.location.origin
      ? state(data, target.href, current?.previous ?? null, position)
      : data;
    replace.call(history, next, unused, url);
  };
  function hashChange(event: HashChangeEvent) {
    if (entry() || new URL(event.oldURL).origin !== window.location.origin) return;
    replace.call(history, state(history.state, window.location.href, event.oldURL), "");
  }
  function rememberPosition(event: MouseEvent) {
    const target = event.target instanceof Element ? event.target.closest("a[href], .return-link") : null;
    if (!target) return;
    if (target instanceof HTMLAnchorElement && (target.target === "_blank" || target.origin !== window.location.origin)) return;
    const current = entry();
    if (current) history.replaceState(state(history.state, current.url, current.previous, { x: window.scrollX, y: window.scrollY }), "");
  }
  function popState() {
    restoreUrl = window.location.href;
    // A segunda conferência acontece no commit React da rota, sem temporizador.
    requestAnimationFrame(restoreInternalScroll);
  }
  history.pushState = pushState;
  history.replaceState = replaceState;
  window.addEventListener("hashchange", hashChange);
  window.addEventListener("popstate", popState);
  document.addEventListener("click", rememberPosition, true);
  return () => {
    if (history.pushState === pushState) history.pushState = push;
    if (history.replaceState === replaceState) history.replaceState = replace;
    window.removeEventListener("hashchange", hashChange);
    window.removeEventListener("popstate", popState);
    document.removeEventListener("click", rememberPosition, true);
    restoreUrl = null;
  };
}
