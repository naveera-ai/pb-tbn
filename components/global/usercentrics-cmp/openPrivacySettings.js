const openPrivacySettings = (event) => {
  event.preventDefault();

  if (window.__ucCmp && typeof window.__ucCmp.showSecondLayer === "function") {
    window.__ucCmp.showSecondLayer();
    return;
  }

  window.addEventListener(
    "UC_CMP_API_READY",
    () => {
      if (
        window.__ucCmp &&
        typeof window.__ucCmp.showSecondLayer === "function"
      ) {
        window.__ucCmp.showSecondLayer();
      }
    },
    { once: true },
  );

  if (!window.__ucCmp) {
    // eslint-disable-next-line no-console
    console.warn(
      "Usercentrics CMP (window.__ucCmp) is not available on this page.",
    );
  }
};

export default openPrivacySettings;
