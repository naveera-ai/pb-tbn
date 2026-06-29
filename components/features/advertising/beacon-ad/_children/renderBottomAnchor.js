const BOTTOM_ANCHOR_SLOT_NAME = "/4605/tampabeacon/Beacon_Bottom_Anchor";

export const registerBottomAnchorSlot = () => {
  if (window._bottomAnchorSkipped || window._bottomAnchorSlot) {
    return;
  }

  const anchorSlot = googletag.defineOutOfPageSlot(
    BOTTOM_ANCHOR_SLOT_NAME,
    googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR,
  );

  if (anchorSlot) {
    anchorSlot.addService(googletag.pubads());
    window._bottomAnchorSlot = anchorSlot;
  }
};

export const displayBottomAnchorSlot = () => {
  if (
    window._bottomAnchorSkipped ||
    window._bottomAnchorDisplayed ||
    !window._bottomAnchorSlot
  ) {
    return;
  }

  googletag.display(window._bottomAnchorSlot);
  window._bottomAnchorDisplayed = true;

  setTimeout(() => {
    googletag.pubads().refresh([window._bottomAnchorSlot]);
  }, 2000);
};

export const skipBottomAnchor = () => {
  window._bottomAnchorSkipped = true;
};
