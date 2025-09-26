import { useEffect, useRef, useState } from "react";
import { renderGptSlot } from "./renderGptSlot";

export const additionalLeaderboardAdType = {
    name: "AdditionalLeaderboard",
    adbridgClass: "adb-additional-leaderboard",
    slotName: "/4605/TPC/AdditionalLeaderboard",
    adId: "div-gpt-ad-1749581109252-0",
    index: "0",
    dimensions: [[728, 90], [320, 50], [300, 50]],
    responsiveDimensions: {
        mobile: [[300, 250], [320, 50]],
        iPad: [[300, 250], [728, 90]],
        laptop: [[728, 90]],
        largeDesktop: [[728, 90]]
    },
    targeting: { pos: "AdditionalLeaderboard" },
    wrapperClasses: ""
};

export const additionalMediumRectangleAdType = {
    name: "AdditionalMediumRectangle",
    adbridgClass: "adb-additional-medrect",
    slotName: "/4605/TPC/AdditionalMediumRectangle",
    adId: "div-gpt-ad-1749581193985-0", 
    index:"0",
    dimensions: [[300, 250]],
    responsiveDimensions: {
        mobile: [[300, 250]],
        iPad: [[300, 250]],
        laptop: [[300, 250]],
        largeDesktop: [[300, 250]]
    },
    targeting: { pos: "AdditionalMediumRectangle" },
    wrapperClasses: ""
};

export const additionalMediumRectangle2AdType = {
    name: "AdditionalMediumRectangle2",
    adbridgClass: "adb-additional-medrect",
    slotName: "/4605/TPC/AdditionalMediumRectangle",
    adId: "div-gpt-ad-1749581193985-1",
    index:"1",
    dimensions: [[300, 250]],
    responsiveDimensions: {
        mobile: [[300, 250]],
        iPad: [[300, 250]],
        laptop: [[300, 250]],
        largeDesktop: [[300, 250]]
    },
    targeting: { pos: "AdditionalMediumRectangle2" },
    wrapperClasses: ""
};

export const anchorAdType = {
    name: "Adhesion",
    adbridgClass: "adb-adhesion-anchor-bottom",
    slotName: "/4605/TPC/Adhesion",
    adId: "div-gpt-ad-1749581251992-0",
    display: "all",
    index: "0",
    dimensions: [[728, 90]],
    responsiveDimensions: {
        mobile: [[0, 0]],
        iPad: [[0, 0]],
        laptop: [[728, 90]],
        largeDesktop: [[728, 90]]
    },
    targeting: { pos: "Adhesion" },
    wrapperClasses: "vert__adhesion",
    minViewport: 1024
};

export const bottomLeaderboardAdType = {
    name: "BottomLeaderboard",
    adbridgClass: "adb-bottom-leaderboard",
    slotName: "/4605/TPC/BottomLeaderboard",
    adId: "div-gpt-ad-1749581322166-0",
    index: "0",
    dimensions: [[728, 90], [320, 50], [300, 50]],
    responsiveDimensions: {
        mobile: [[320, 50], [300, 50]],
        iPad: [[300, 50], [320, 50]],
        laptop: [[728, 90]],
        largeDesktop: [[728, 90]]
    },
    targeting: { pos: "BottomLeaderboard" },
    wrapperClasses: "greyvert"
};

export const bottomMediumRectangleAdType = {
    name: "BottomMediumRectangle",
    adbridgClass: "adb-bottom-medrect",
    slotName: "/4605/TPC/BottomMediumRectangle",
    adId: "div-gpt-ad-1749581374365-0",
    index: "0",
    dimensions: [[300, 250]],
    responsiveDimensions: {
        mobile: [[300, 250]],
        iPad: [[300, 250]],
        laptop: [[300, 250]],
        largeDesktop: [[300, 250]]
    },
    targeting: { pos: "BottomMediumRectangle" },
    wrapperClasses: ""
};

export const continuousScroll1AdType = {
    name: "ContinuousScroll-1",
    adbridgClass: "adb-continuous-scroll",
    slotName: "/4605/TPC/ContinuousScroll-1",
    adId: "div-gpt-ad-1749581471800-0",
    index: "0",
    dimensions: [[300, 250], [728, 90], [970, 90], [970, 250]],
    responsiveDimensions: {
        mobile: [[300, 250]],
        iPad: [[728, 90]],
        laptop: [[728, 90]],
        largeDesktop: [[970, 250], [728, 90], [970, 90]]
    },
    targeting: { pos: "ContinuousScroll-1" },
    wrapperClasses: ""
};

export const continuousScroll2AdType = {
    name: "ContinuousScroll-2",
    adbridgClass: "adb-continuous-scroll-wide",
    slotName: "/4605/TPC/ContinuousScroll-2",
    adId: "div-gpt-ad-1749581540601-0",
    index: "0",
    dimensions: [[970, 250], [970, 90], [728, 90], [300, 250]],
    responsiveDimensions: {
        mobile: [[300, 250]],
        iPad: [[728, 90]],
        laptop: [[728, 90]],
        largeDesktop: [[970, 250], [970, 90], [728, 90],]
    },
    targeting: { pos: "ContinuousScroll-2" },
    wrapperClasses: ""
};

// Viafoura Engagement strater widget to be fed with AdditionalMediumRectangle only 300 x 250 dimension as per requirement
export const viafouraEngagementStarterAdType = {
    name: "ViafouraAdditionalMediumRectangle",
    adbridgClass: "adb-additional-medrect",
    slotName: "/4605/TPC/AdditionalMediumRectangle",
    adId: "div-gpt-ad-1749581193985-3",
    dimensions: [[300, 250]],
    responsiveDimensions: {
        mobile: [[300, 250]],
        iPad: [[300, 250]],
        laptop: [[300, 250]],
        largeDesktop: [[300, 250]]
    },
    targeting: { pos: "ViafouraAdditionalMediumRectangle" },
    wrapperClasses: ""
};

export const photoGalleryMediumRectangle = {
    name: "PhotoGalleryMediumRectangle",
    adbridgClass: "adb-photo-medrect",
    slotName: "/4605/TPC/PhotoGalleryMediumRectangle",
    adId: "div-gpt-ad-1749582904421-0",
    index:"0",
    dimensions: [[300, 250]],
    responsiveDimensions: {
        mobile: [[300, 250]],
        iPad: [[300, 250]],
        laptop: [[300, 250]],
        largeDesktop: [[300, 250]]
    },
    targeting: { pos: "PhotoGalleryMediumRectangle" },
    wrapperClasses: ""
};

export const photoArticleGalleryMediumRectangle = {
    name: "PhotoArticleGalleryMediumRectangle",
    adbridgClass: "adb-photo-medrect",
    slotName: "/4605/TPC/PhotoGalleryMediumRectangle",
    adId: "div-gpt-ad-1749582904421-1",
    index:"1",
    dimensions: [[300, 250]],
    responsiveDimensions: {
        mobile: [[300, 250]],
        iPad: [[300, 250]],
        laptop: [[300, 250]],
        largeDesktop: [[300, 250]]
    },
    targeting: { pos: "PhotoArticleGalleryMediumRectangle" },
    wrapperClasses: ""
};
export const siteSponsorWeatherAdType = {
    name: "SiteSponsorWeather",
    adbridgClass: "adb-sponsor-weather",
    slotName: "/4605/TPC/SiteSponsorWeather",
    adId: "div-gpt-ad-1749582991370-0",
    index: "0",
    dimensions: [[175, 40]],
    responsiveDimensions: {
        mobile: [[175, 40]], // Mobile-friendly sizes
        iPad: [[175, 40]], // Tablet-friendly
        laptop: [[175, 40]], // Laptop-friendly
        largeDesktop: [[175, 40]] // Large desktop
    },
    targeting: { pos: "SiteSponsorWeather" },
    wrapperClasses: ""
};

export const siteSponsorSearchAdType = {
    name: "SiteSponsorSearch",
    adbridgClass: "adb-sponsor-search",
    slotName: "/4605/TPC/SiteSponsorSearch",
    adId: "div-gpt-ad-1749582948771-0",
    index: "0",
    dimensions: [[175, 40]],
    responsiveDimensions: {
        mobile: [[175, 40]], // Mobile-friendly sizes
        iPad: [[175, 40]], // Tablet-friendly
        laptop: [[175, 40]], // Laptop-friendly
        largeDesktop: [[175, 40]] // Large desktop
    },
    targeting: { pos: "SiteSponsorSearch" },
    wrapperClasses: ""
};

export const topMediumRectangle = {
    name: "TopMediumRectangle",
    adbridgClass: "adb-top-medrect",
    slotName: "/4605/TPC/TopMediumRectangle",
    adId: "div-gpt-ad-1749583084062-0",
    index: "0",
    dimensions: [[300, 600], [300, 250]],
    responsiveDimensions: {
        mobile: [[300, 600], [300, 250]], // Mobile-friendly sizes
        iPad: [[300, 600], [300, 250]], // Tablet-friendly
        laptop: [[300, 600], [300, 250]], // Laptop-friendly
        largeDesktop: [[300, 600], [300, 250]] // Large desktop
    },
    targeting: { pos: "TopMediumRectangle" },
    wrapperClasses: ""
};
// new types
export const pencilAdType = {
    name: "Pencil",
    adbridgClass: "adb-pencil",
    slotName: "/4605/TPC/Pencil",
    adId: "div-gpt-ad-1749581422338-0",
    index: "0",
    dimensions: [[970, 250], [970, 90], [728, 90], [320, 50], [300, 50]],
    targeting: { pos: "PencilAd" },
    wrapperClasses: ""
};
export const TopLeaderboardAdType = {
    name: "TopLeaderboard",
    adbridgClass: "adb-top-leaderboard",
    slotName: "/4605/TPC/TopLeaderboard",
    adId: "div-gpt-ad-1749583038745-0",
    index: "0",
    dimensions: [[300, 50], [320, 50], [728, 90]],
    responsiveDimensions: {
        mobile: [[300, 50], [320, 50]],
        iPad: [[728, 90]],
        laptop: [[728, 90]],
        largeDesktop: [[728, 90]]
    },
    targeting: { pos: "TopLeaderboard" },
    wrapperClasses: "greyvert"
};
export const continuousScroll3AdType = {
    name: "ContinuousScroll-3",
    adbridgClass: "adb-continuous-scroll-wide",
    slotName: "/4605/TPC/ContinuousScroll-3",
    adId: "div-gpt-ad-1749581586272-0",
    index: "0",
    dimensions: [[970, 250], [970, 90], [728, 90], [300, 250]],
    dimensions: [[300, 50], [320, 50], [728, 90]],
    responsiveDimensions: {
        mobile: [[300, 250]],
        iPad: [[300, 250]],
        laptop: [[728, 90]],
        largeDesktop: [[970, 250], [970, 90]]
    },
    targeting: { pos: "ContinuousScroll-3" },
    wrapperClasses: ""
};
export const mobileRightRail1AdType = {
    name: "MobileRightRail-1",
    adbridgClass: "adb-mobile-right-rail",
    slotName: "/4605/TPC/MobileRightRail-1",
    adId: "div-gpt-ad-1749647785072-0",
    index: "0",
    dimensions: [[120, 20], [216, 36], [168, 28]],
    responsiveDimensions: {
        mobile: [[216, 36], [168, 28], [120, 20]], // Mobile-friendly sizes
        iPad: [[216, 36], [168, 28], [120, 20]], // Tablet-friendly
        laptop: [[216, 36], [168, 28], [120, 20]], // Laptop-friendly
        largeDesktop: [[216, 36], [168, 28], [120, 20]] // Large desktop
    },
    targeting: { pos: "MobileRightRail1" },
    wrapperClasses: "greyvert"
};
export const mobileRightRail2AdType = {
    name: "MobileRightRail-2",
    adbridgClass: "adb-mobile-right-rail",
    slotName: "/4605/TPC/MobileRightRail-2",
    adId: "div-gpt-ad-1749647900077-0",
    index: "0",
    dimensions: [[216, 36], [168, 28], [120, 20]],
    responsiveDimensions: {
        mobile: [[216, 36], [168, 28], [120, 20]], // Mobile-friendly sizes
        iPad: [[216, 36], [168, 28], [120, 20]], // Tablet-friendly
        laptop: [[216, 36], [168, 28], [120, 20]], // Laptop-friendly
        largeDesktop: [[216, 36], [168, 28], [120, 20]] // Large desktop
    },
    targeting: { pos: "MobileRightRail2" },
    wrapperClasses: "greyvert"
};
export const mobileRightRail3AdType = {
    name: "MobileRightRail-3",
    adbridgClass: "adb-mobile-right-rail",
    slotName: "/4605/TPC/MobileRightRail-3",
    adId: "div-gpt-ad-1749648000007-0",
    index: "0",
    dimensions: [[216, 36], [168, 28], [120, 20]],
    responsiveDimensions: {
        mobile: [[216, 36], [168, 28], [120, 20]], // Mobile-friendly sizes
        iPad: [[216, 36], [168, 28], [120, 20]], // Tablet-friendly
        laptop: [[216, 36], [168, 28], [120, 20]], // Laptop-friendly
        largeDesktop: [[216, 36], [168, 28], [120, 20]] // Large desktop
    },
    targeting: { pos: "MobileRightRail3" },
    wrapperClasses: "greyvert"
};
export const mobileRightRail4AdType = {
    name: "MobileRightRail-4",
    adbridgClass: "adb-mobile-right-rail",
    slotName: "/4605/TPC/MobileRightRail-4",
    adId: "div-gpt-ad-1749648048558-0",
    index: "0",
    dimensions: [[168, 28], [216, 36], [120, 20]],
    responsiveDimensions: {
        mobile: [[168, 28], [216, 36], [120, 20]], // Mobile-friendly sizes
        iPad: [[168, 28], [216, 36], [120, 20]], // Tablet-friendly
        laptop: [[168, 28], [216, 36], [120, 20]], // Laptop-friendly
        largeDesktop: [[168, 28], [216, 36], [120, 20]] // Large desktop
    },
    targeting: { pos: "MobileRightRail4" },
    wrapperClasses: "greyvert"
};
// Unique Units Ad Type
export const uniqueUnitsAdType = {
    name: "UniqueUnits",
    adbridgClass: "unique",
    slotName: "/4605/TPC/UniqueUnits",
    targeting: { pos: "UniqueUnits" },
    wrapperClasses: "vert__uniqueUnits"
};

export const topDynamicAdType = {
    name: "TopDynamic",
    adbridgClass: "adb-top-dynamic",
    slotName: "/4605/TPC/Pencil",
    adId: "div-gpt-ad-1749581422338-0",
    index: "0",
    dimensions: [[970, 250], [970, 90], [728, 90], [320, 50], [300, 50]],
    responsiveDimensions: {
        mobile: [[320, 50], [300, 50]], // Mobile-friendly sizes
        iPad: [[320, 50], [300, 50]], // Tablet-friendly
        laptop: [[970, 250], [970, 90], [728, 90]], // Laptop-friendly
        largeDesktop: [[970, 250], [970, 90], [728, 90]] // Large desktop
    },
    targeting: { pos: "TopDynamic" },
    wrapperClasses: "greyvert"
};


export const adTypes = [
    additionalLeaderboardAdType,
    additionalMediumRectangleAdType,
    additionalMediumRectangle2AdType,
    anchorAdType,
    bottomLeaderboardAdType,
    bottomMediumRectangleAdType,
    continuousScroll1AdType,
    continuousScroll2AdType,
    photoArticleGalleryMediumRectangle,
    photoGalleryMediumRectangle,
    siteSponsorWeatherAdType,
    siteSponsorSearchAdType,
    topDynamicAdType,
    topMediumRectangle,
    uniqueUnitsAdType,
    viafouraEngagementStarterAdType
];

const AdComponent = ({ adType, index }) => {
    console.log(`AdComponentTriggered with adType: ${JSON.stringify(adType)} index:${index}`);
    const adConfig = typeof adType === "string" ? getAdTypeByName(adType) : adType;
    console.log(`AdComponent adConfig detials: ${JSON.stringify(adConfig)}`);

    // Guard: Don't render slot if minViewport is defined and current width is too small
    const minViewport = adConfig?.minViewport || 0;
    const isClient = typeof window !== "undefined";
    const [shouldRender, setShouldRender] = useState(false);

    useEffect(() => {
        if (isClient && window.innerWidth >= minViewport) {
            setShouldRender(true);
        }
    }, [minViewport]);

    const [slotId] = useState(() => `div-gpt-ad-${adConfig?.slotName}-${Date.now()}-${adConfig?.index}-${index}`);
    useEffect(() => {
        if (!shouldRender || !adConfig) return;
        const interval = setInterval(() => {
            if (window?._AdReady) {
            renderGptSlot(slotId, adConfig);
            clearInterval(interval);
            }
        }, 200);
        return () => clearInterval(interval);
    }, [slotId, adConfig, shouldRender]);

    if (!adConfig || !shouldRender) {
        console.warn(`AdComponent not rendered due to missing config or viewport condition.`);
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
