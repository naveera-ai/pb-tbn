import {
  displayBottomAnchorSlot,
  registerBottomAnchorSlot,
} from "./renderBottomAnchor";

const attachGptEventListeners = (requestedTimestamp) => {
  if (window._gptListenersAttached) return;
  window._gptListenersAttached = true;

  googletag.pubads().addEventListener("slotRequested", (event) => {
    const id = event.slot.getSlotElementId();
    requestedTimestamp[id] = Date.now();
  });

  googletag.pubads().addEventListener("slotOnload", (event) => {});

  googletag.pubads().addEventListener("slotRenderEnded", (event) => {
    const id = event.slot.getSlotElementId();
    const duration = Date.now() - (requestedTimestamp[id] || 0);
    console.log(`Ad ${id} rendered in ${duration}ms`);
  });
};

const enableGptServicesOnce = (requestedTimestamp) => {
  if (!window._gptServicesEnabled) {
    registerBottomAnchorSlot();
    googletag.pubads().disableInitialLoad();
    attachGptEventListeners(requestedTimestamp);
    googletag.pubads().enableSingleRequest();
    googletag.enableServices();
    window._gptServicesEnabled = true;
    displayBottomAnchorSlot();
  }
};

export const ensureGptServicesAndBottomAnchor = () => {
  if (typeof window === "undefined" || window._gptServicesEnabled) {
    return;
  }

  window.googletag = window.googletag || { cmd: [] };
  googletag.cmd.push(() => {
    enableGptServicesOnce({});
  });
};

export const renderGptSlot = (slotId, config) => {
  if (!slotId || !config || !config.slotName || !config.dimensions) {
    return;
  }

  const requestedTimestamp = {};

  googletag.cmd.push(() => {
    const sizeMapping = googletag
      .sizeMapping()
      .addSize(
        [1960, 0],
        config.responsiveDimensions?.largeDesktop || config.dimensions
      )
      .addSize(
        [1800, 0],
        config.responsiveDimensions?.largeDesktop || config.dimensions
      )
      .addSize(
        [1440, 0],
        config.responsiveDimensions?.largeDesktop || config.dimensions
      )
      .addSize(
        [1024, 0],
        config.responsiveDimensions?.laptop || config.dimensions
      )
      .addSize([768, 0], config.responsiveDimensions?.iPad || config.dimensions)
      .addSize(
        [480, 0],
        config.responsiveDimensions?.mobile || config.dimensions
      )
      .addSize([0, 0], config.responsiveDimensions?.mobile || config.dimensions)
      .build();

    const buildSlot = () => {
      let slot;
      requestedTimestamp[slotId] = Date.now();
      enableGptServicesOnce(requestedTimestamp);

      slot = googletag
        .defineSlot(config.slotName, config.dimensions, slotId)
        .defineSizeMapping(sizeMapping)
        .addService(googletag.pubads());

      if (config.targeting && typeof config.targeting === "object") {
        Object.entries(config.targeting).forEach(([key, value]) => {
          slot.setTargeting(key, value);
        });
      }

      googletag.display(slotId);
      if (slot) {
        setTimeout(() => {
          googletag.pubads().refresh([slot]);
        }, 2000);
      }
    };
    buildSlot();
  });
};
