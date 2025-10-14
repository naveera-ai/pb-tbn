
const attachGptEventListeners = (requestedTimestamp) => {
    if (window._gptListenersAttached) return;
    window._gptListenersAttached = true;

    googletag.pubads().addEventListener("slotRequested", (event) => {
        const id = event.slot.getSlotElementId();
        requestedTimestamp[id] = Date.now();
    });

    googletag.pubads().addEventListener("slotOnload", (event) => {
    });

    googletag.pubads().addEventListener("slotRenderEnded", (event) => {
        const id = event.slot.getSlotElementId();
        const duration = Date.now() - (requestedTimestamp[id] || 0);
    });
};

const enableGptServicesOnce = (requestedTimestamp) => {
    if (!window._gptServicesEnabled) {
        googletag.pubads().disableInitialLoad();
        attachGptEventListeners(requestedTimestamp);
        googletag.enableServices();
        window._gptServicesEnabled = true;
    }
};

export const renderGptSlot = (slotId, config) => {
    if (!slotId || !config || !config.slotName || !config.dimensions) {
        return;
    }

    const isViafoura = slotId.includes("vf-promo-conversation-starter-1");
    const requestedTimestamp = {};

    // Global GPT setup and targeting - must be before any slot is defined
    window.googletag = window.googletag || { cmd: [] };

    if (!window.__gptPageLevelTargetingSet__) {
        window.__gptPageLevelTargetingSet__ = true;

        googletag.cmd.push(() => {
            const pageTypeMeta = document.querySelector("meta[name='pageType']");
            const pageType = pageTypeMeta?.getAttribute("content") || "front";
            googletag.pubads().setTargeting("DOMAIN", "TPC");
            googletag.pubads().setTargeting("PAGE-TYPE", pageType);
        });
    }

    googletag.cmd.push(() => {
        const sizeMapping = googletag.sizeMapping()
            .addSize([1960, 0], config.responsiveDimensions?.largeDesktop || config.dimensions)
            .addSize([1800, 0], config.responsiveDimensions?.largeDesktop || config.dimensions)
            .addSize([1440, 0], config.responsiveDimensions?.largeDesktop || config.dimensions)
            .addSize([1024, 0], config.responsiveDimensions?.laptop || config.dimensions)
            .addSize([768, 0], config.responsiveDimensions?.iPad || config.dimensions)
            .addSize([480, 0], config.responsiveDimensions?.mobile || config.dimensions)
            .addSize([0, 0], config.responsiveDimensions?.mobile || config.dimensions)
            .build();

        const buildSlot = () => {
            let slot;
            requestedTimestamp[slotId] = Date.now();
            enableGptServicesOnce(requestedTimestamp);

            slot = googletag.defineSlot(config.slotName, config.dimensions, slotId)
                .defineSizeMapping(sizeMapping)
                .addService(googletag.pubads());

            if (config.targeting && typeof config.targeting === "object") {
                Object.entries(config.targeting).forEach(([key, value]) => {
                    slot.setTargeting(key, value);
                });
            }

            googletag.display(slotId);
            if (slot && !isViafoura) {
                setTimeout(() => {
                    googletag.pubads().refresh([slot]);
                }, 2000);
            }
        };
        buildSlot();
    });
};