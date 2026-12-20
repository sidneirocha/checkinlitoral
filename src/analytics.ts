/// <reference types="vite/client" />

type AnalyticsEvent = {
  event: string;
  [key: string]: string | number | boolean | undefined;
};

declare global {
  interface Window {
    dataLayer?: AnalyticsEvent[];
  }
}

const GTM_ID = (import.meta.env.VITE_GTM_ID?.trim() || "GTM-NNR4RF76");

export function pushAnalyticsEvent(event: AnalyticsEvent) {
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    ...event,
    page_location: window.location.href,
    page_path: window.location.pathname,
  });
}

function loadGoogleTagManager() {
  if (!GTM_ID || document.querySelector(`script[data-gtm-id="${GTM_ID}"]`)) {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: "gtm.js",
    gtm_start: Date.now(),
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  script.dataset.gtmId = GTM_ID;
  document.head.appendChild(script);
}

export function initializeAnalytics() {
  loadGoogleTagManager();

  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    const link = target?.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;

    const href = link.href;
    if (href.includes("wa.me/") || href.includes("api.whatsapp.com/")) {
      pushAnalyticsEvent({
        event: "generate_lead",
        lead_type: "whatsapp",
        link_url: href,
        link_text: link.textContent?.trim().slice(0, 120),
      });
    } else if (href.startsWith("tel:")) {
      pushAnalyticsEvent({
        event: "generate_lead",
        lead_type: "phone_call",
        link_url: href,
        link_text: link.textContent?.trim().slice(0, 120),
      });
    }
  });
}

