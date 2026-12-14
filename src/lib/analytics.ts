// Google Analytics 4 loads only when VITE_GA_MEASUREMENT_ID is set.
export const GA_ID: string | undefined = import.meta.env.VITE_GA_MEASUREMENT_ID;

export function analyticsScripts() {
  if (!GA_ID) return [];
  return [
    { src: `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`, async: true },
    {
      children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`,
    },
  ];
}

export function trackEvent(name: string, params: Record<string, string> = {}) {
  const tools = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    datafast?: (goal: string, params?: Record<string, string>) => void;
  };
  tools.gtag?.("event", name, params);
  tools.datafast?.(name, params);
}
