import { useEffect, useRef, useState } from "react";
import { renderGptSlot } from "./renderGptSlot";

export const leaderboardOneAdType = {
  name: "LeaderboardOne",
  slotName: "/4605/tampabeacon/topleaderboard",
  adId: "div-gpt-ad-1264981-0",
  dimensions: [
    [300, 250],
    [300, 300],
    [300, 350],
    [300, 600],
    [320, 50],
    [728, 90],
    [970, 90],
    [970, 250],
  ],
  responsiveDimensions: {
    mobile: [
      [300, 250],
      [320, 50],
    ],
    iPad: [
      [300, 250],
      [300, 600],
      [728, 90],
      [320, 50],
    ],
    laptop: [
      [300, 600],
      [300, 350],
      [300, 300],
      [300, 250],
      [970, 250],
      [970, 90],
      [728, 90],
    ],
    largeDesktop: [
      [300, 600],
      [300, 350],
      [300, 300],
      [300, 250],
      [970, 250],
      [970, 90],
      [728, 90],
    ],
  },
  targeting: { pos: "leaderboard-one" },
  wrapperClasses: "",
};
export const leaderboardTwoAdType = {
  name: "LeaderboardTwo",
  slotName: "/4605/tampabeacon/bottomleaderboard",
  adId: "div-gpt-ad-1264984-0",
  dimensions: [
    [300, 250],
    [300, 600],
    [320, 50],
    [728, 90],
  ],
  responsiveDimensions: {
    mobile: [
      [300, 250],
      [320, 50],
    ],
    iPad: [
      [300, 250],
      [300, 600],
      [728, 90],
      [320, 50],
    ],
    laptop: [
      [300, 600],
      [300, 250],
      [728, 90],
    ],
    largeDesktop: [
      [300, 600],
      [300, 250],
      [728, 90],
    ],
  },
  targeting: { pos: "leaderboard-two" },
  wrapperClasses: "",
};
export const leaderboardFourAdType = {
  name: "LeaderboardFour",
  slotName: "/4605/tampabeacon/additionalleaderboard",
  adId: "div-gpt-ad-1264990-0",
  dimensions: [
    [300, 250],
    [320, 50],
  ],
  responsiveDimensions: {
    mobile: [
      [300, 250],
      [320, 50],
    ],
    iPad: [
      [300, 250],
      [320, 50],
    ],
    laptop: [
      [300, 250],
    ],
    largeDesktop: [
      [300, 250],
    ],
  },
  targeting: { pos: "leaderboard-four" },
  wrapperClasses: "",
};
export const rectangleOneAdType = {
  name: "RectangleOne",
  slotName: "/4605/tampabeacon/topmediumrectangle",
  adId: "div-gpt-ad-1264993-0",
  dimensions: [
    [300, 383],
    [400, 510],
    [600, 200],
    [834, 278],
    [300, 250],
  ],
  responsiveDimensions: {
    mobile: [
      [300, 383],
      [300, 250],
    ],
    iPad: [
      [400, 510],
      [300, 383],
      [300, 250],
    ],
    laptop: [
      [834, 278],
      [600, 200],
      [400, 510],
      [300, 383],
      [300, 250],
    ],
    largeDesktop: [
      [834, 278],
      [600, 200],
      [400, 510],
      [300, 383],
      [300, 250],
    ],
  },
  targeting: { pos: "rectangle-one" },
  wrapperClasses: "",
};
export const rectangleTwoAdType = {
  name: "RectangleTwo",
  slotName: "/4605/tampabeacon/bottommediumrectangle",
  adId: "div-gpt-ad-1264996-0",
  dimensions: [
    [300, 250],
    [320, 50],
    [300, 600],
  ],
  responsiveDimensions: {
    mobile: [
      [320, 50],
      [300, 250],
    ],
    iPad: [
      [320, 50],
      [300, 250],
    ],
    laptop: [
      [300, 600],
      [300, 250],
    ],
    largeDesktop: [
      [300, 600],
      [300, 250],
    ],
  },
  targeting: { pos: "rectangle-two" },
  wrapperClasses: "",
};
export const rectangleThreeAdType = {
  name: "RectangleThree",
  slotName: "/4605/tampabeacon/additionalmediumrectangle",
  adId: "div-gpt-ad-1265002-0",
  dimensions: [
    [320, 50],
    [728, 90],
    [300, 250],
  ],
  responsiveDimensions: {
    mobile: [
      [320, 50],
      [300, 250],
    ],
    iPad: [
      [728, 90],
      [320, 50],
      [300, 250],
    ],
    laptop: [
      [728, 90],
      [300, 250],
    ],
    largeDesktop: [
      [728, 90],
      [300, 250],
    ],
  },
  targeting: { pos: "rectangle-three" },
  wrapperClasses: "",
};
export const rectangleFourAdType = {
  name: "RectangleFour",
  slotName: "/4605/tampabeacon/bottommediumrectangle",
  adId: "div-gpt-ad-1265005-0",
  dimensions: [
    [300, 250],
    [320, 50],
    [300, 600],
  ],
  responsiveDimensions: {
    mobile: [
      [320, 50],
      [300, 250],
    ],
    iPad: [
      [320, 50],
      [300, 250],
    ],
    laptop: [
      [300, 600],
      [300, 250],
    ],
    largeDesktop: [
      [300, 600],
      [300, 250],
    ],
  },
  targeting: { pos: "rectangle-four" },
  wrapperClasses: "",
};
export const rectangleFiveAdType = {
  name: "RectangleFive",
  slotName: "/4605/tampabeacon/bottommediumrectangle",
  adId: "div-gpt-ad-1265017-0",
  dimensions: [
    [300, 250],
    [320, 50],
    [300, 600],
  ],
  responsiveDimensions: {
    mobile: [
      [320, 50],
      [300, 250],
    ],
    iPad: [
      [320, 50],
      [300, 250],
    ],
    laptop: [
      [300, 600],
      [300, 250],
    ],
    largeDesktop: [
      [300, 600],
      [300, 250],
    ],
  },
  targeting: { pos: "rectangle-five" },
  wrapperClasses: "",
};
export const continuousScroll1AdType = {
  name: "RectangleOne",
  slotName: "/4605/tampabeacon/continuousscroll-1",
  adId: "div-gpt-ad-1264993-0",
  dimensions: [
    [300, 250],
    [728, 90],
    [970, 90],
    [970, 250],
  ],
  responsiveDimensions: {
    mobile: [
      [300, 250],
    ],
    iPad: [
      [728, 90],
      [300, 250],
    ],
    laptop: [
      [970, 250],
      [970, 90],
      [728, 90],
      [300, 250],
    ],
    largeDesktop: [
      [970, 250],
      [970, 90],
      [728, 90],
      [300, 250],
    ],
  },
  targeting: { pos: "rectangle-one" },
  wrapperClasses: "",
};

export const continuousScroll2AdType = {
  name: "LeaderboardTwo",
  slotName: "/4605/tampabeacon/continuousscroll-2",
  adId: "div-gpt-ad-1264984-0",
  dimensions: [
    [300, 250],
    [728, 90],
    [970, 90],
    [970, 250],
  ],
  responsiveDimensions: {
    mobile: [
      [300, 250],
    ],
    iPad: [
      [728, 90],
      [300, 250],
    ],
    laptop: [
      [970, 250],
      [970, 90],
      [728, 90],
      [300, 250],
    ],
    largeDesktop: [
      [970, 250],
      [970, 90],
      [728, 90],
      [300, 250],
    ],
  },
  targeting: { pos: "leaderboard-two" },
  wrapperClasses: "",
};

export const adTypes = [
  leaderboardOneAdType,
  leaderboardTwoAdType,
  leaderboardFourAdType,
  rectangleOneAdType,
  rectangleTwoAdType,
  rectangleThreeAdType,
  rectangleFourAdType,
  rectangleFiveAdType,
  continuousScroll1AdType,
  continuousScroll2AdType,
];

// Track used IDs per slotName
const slotCounters = {};

const AdComponent = ({ adType, index }) => {
  const adConfig =
    typeof adType === "string" ? getAdTypeByName(adType) : adType;

  // Guard: Don't render slot if minViewport is defined and current width is too small
  const minViewport = adConfig?.minViewport || 0;
  const isClient = typeof window !== "undefined";
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (isClient && window.innerWidth >= minViewport) {
      setShouldRender(true);
    }
  }, [minViewport, isClient]);

  // Generate slotId with lowest available index for slotName
  const [slotId] = useState(() => {
    if (!adConfig?.slotName) return null;

    const baseName = `div-gpt-ad-${adConfig.slotName}`;
    if (!slotCounters[adConfig.slotName]) {
      slotCounters[adConfig.slotName] = new Set();
    }
    const used = slotCounters[adConfig.slotName];
    let candidateIndex = 0;
    let candidateId = `${baseName}-${candidateIndex}`;
    while (
      (typeof document !== "undefined" && document.getElementById(candidateId)) ||
      used.has(candidateId)
    ) {
      candidateIndex++;
      candidateId = `${baseName}-${candidateIndex}`;
    }
    used.add(candidateId);
    return candidateId;
  });

  useEffect(() => {
    if (!shouldRender || !adConfig || !slotId) return;

    const interval = setInterval(() => {
      if (window?._AdReady) {
        renderGptSlot(slotId, adConfig);
        clearInterval(interval);
      }
    }, 200);
    return () => clearInterval(interval);
  }, [slotId, adConfig, shouldRender]);

  useEffect(() => {
    return () => {
      if (adConfig?.slotName && slotId) {
        slotCounters[adConfig.slotName]?.delete(slotId);
      }
    };
  }, [adConfig?.slotName, slotId]);

  if (!adConfig || !shouldRender) {
    return null;
  }

  return (
    <div
      id={slotId}
      style={{
        textAlign: "center",
        marginBottom: "20px",
        minHeight: "20px",
      }}
    />
  );
};

export const adTypeOptions = (types) => types.map((t) => t.name);

export const adConfigurations = adTypes.reduce((acc, type) => {
  acc[type.name] = type;
  return acc;
}, {});

export const getAdTypes = () => Object.keys(adConfigurations);
export const getAdTypeByName = (name) => adConfigurations[name] || null;

export default AdComponent;
