// Helper to wait for a DOM element
const waitForElement = (id, timeout = 5000) => {
    return new Promise((resolve, reject) => {
        const el = document.getElementById(id);
        if (el) return resolve(el);

        const observer = new MutationObserver(() => {
            const el = document.getElementById(id);
            if (el) {
                observer.disconnect();
                resolve(el);
            }
        });

        observer.observe(document.body, { childList: true, subtree: true });

        setTimeout(() => {
            observer.disconnect();
            reject(new Error(`Element with id ${id} not found within ${timeout}ms`));
        }, timeout);
    });
};

const hasIframeLoadedInSlot = (slotId) => {
    const container = document.getElementById(slotId);
    if (!container) return false;
    const iframe = container.querySelector("iframe");
    return iframe && iframe.offsetHeight > 0 && iframe.offsetWidth > 0;
};

const retryAdUntilVisible = (slotId, slotObj, maxAttempts = 5, interval = 3000) => {
    let attempts = 0;
    const intervalId = setInterval(() => {
        if (hasIframeLoadedInSlot(slotId)) {
            clearInterval(intervalId);
            return;
        }
        if (attempts >= maxAttempts) {
            clearInterval(intervalId);
            return;
        }
        attempts++;
        googletag.pubads().refresh([slotObj]);
    }, interval);
};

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

const fetchAmazonBids = (slots, adSlot, timeout = 2000, onBids) => {
    if (!window.apstag || !Array.isArray(slots) || slots.length === 0) {
        if (typeof onBids === "function") onBids([]);
        return;
    }

    apstag.fetchBids({ slots, timeout }, (bids) => {
        googletag.cmd.push(() => {
            apstag.setDisplayBids();
            apstag.debug(true);
            googletag.pubads().refresh([adSlot]);
            if (typeof onBids === "function") onBids(bids);
        });
    });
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
            const kvpMeta = document.querySelector("meta[name='campaignData']");
            const kvpDetail = kvpMeta?.getAttribute("content") || kvpMeta?.getAttribute("value");
            googletag.pubads().setTargeting("DOMAIN", "TPC");
            googletag.pubads().setTargeting("PAGE-TYPE", pageType);
            if (kvpDetail) {
                const kvpPairs = kvpDetail.split(",");
                kvpPairs.forEach(pair => {
                    const [key, value] = pair.trim().split(":");
                    if (key && value) {
                        googletag.pubads().setTargeting(key.trim(), value.trim());
                    }
                });
            }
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

            if (config.name === "Adhesion") {
                slot = googletag.defineOutOfPageSlot(config.slotName, googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR);
                if (slot) {
                    googletag.pubads().collapseEmptyDivs(true);
                    fetchAmazonBids([{
                        slotName: config.slotName,
                        sizes: config.dimensions,
                        slotID: slotId
                    }], slot, 2000, (bids) => {
                    });
                }
            } else {
                slot = googletag.defineSlot(config.slotName, config.dimensions, slotId)
                    .defineSizeMapping(sizeMapping)
                    .addService(googletag.pubads());

                if (config.targeting && typeof config.targeting === "object") {
                    Object.entries(config.targeting).forEach(([key, value]) => {
                        slot.setTargeting(key, value);
                    });
                }

                if (["SiteSponsorWeather", "SiteSponsorSearch"].includes(config.name)) {
                    googletag.display(slotId);
                    if (slot && !isViafoura) {
                        setTimeout(() => googletag.pubads().refresh([slot]), 2000);
                    }
                } else {
                    googletag.display(slotId);
                    if (slot && !isViafoura) {
                        setTimeout(() => googletag.pubads().refresh([slot]), 2000);
                    }

                    // Enabled, If Amazon Bids is needed
                    // fetchAmazonBids([{
                    //     slotName: config.slotName,
                    //     sizes: config.dimensions,
                    //     slotID: slotId
                    // }], slot, 2000, (bids) => {
                    // });
                }

                if (isViafoura) {
                    setTimeout(() => {
                        if (!hasIframeLoadedInSlot(slotId)) {
                            retryAdUntilVisible(slotId, slot);
                        }
                    }, 2000);
                }
            }
        };

        if (isViafoura) {
            waitForElement(slotId, 5000)
                .then(() => {
                    buildSlot();
                })
                .catch(err => {
                    console.error(`[Viafoura] Ad slot ${slotId} not found:`, err.message);
                });
        } else {
            buildSlot();
        }
    });
};