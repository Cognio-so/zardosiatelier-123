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
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", name, params);
}
