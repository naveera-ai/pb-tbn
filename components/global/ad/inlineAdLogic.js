import { newsletterInline, continuousScroll1Inline } from "./inlineAdTypes";
import helper from "./inlineAdLogicHelper";
import { rectangleOneAdType } from "../../features/advertising/beacon-ad/_children/adTypes";

const insertLog = [];

const insertInline = (
  acc,
  adCount,
  maxContinuousScroll1Ads,
  globalContent,
  index
) => {
  const log = { index, adCount, type: "insertInline" };

  if (maxContinuousScroll1Ads < 0 || adCount <= maxContinuousScroll1Ads) {
    const ad = continuousScroll1Inline(adCount);
    acc.push(ad);
    log.adType = "continuousScroll1Inline";
  } else {
    log.adType = "skipped";
  }

  insertLog.push(log);
  return acc;
};

const inlineAdLogic = (
  contentElements = [],
  globalContent,
  showTopMedRect,
  maxContinuousScroll1Ads = 15
) => {
  const adFrequency = 1300;
  let adCount = 0;
  let newsletterCheck = true;
  let characterCount = adFrequency - (showTopMedRect ? 700 : 500);

  const contentElementsWithAds = contentElements.reduce(
    (acc, contentElement, index, array) => {
      const { type, content, alignment } = contentElement;
      const charLen = content
        ? content.replace(/(<([^>]+)>)/gi, "").length
        : 300;

      characterCount += charLen;

      const prevElement = index > 0 ? array[index - 1] : null;
      const nextElement = index + 1 < array.length ? array[index + 1] : null;

      const debugEntry = {
        index,
        charLen,
        characterCount,
        adCount,
        type,
        alignment,
        inserted: false,
        path: null,
      };

      if (characterCount >= adFrequency && index < array.length - 1) {
        if (helper.isValidPlacement(type, alignment)) {
          characterCount = 0;
          adCount += 1;
          acc.push(contentElement);
          acc = insertInline(
            acc,
            adCount,
            maxContinuousScroll1Ads,
            globalContent,
            index
          );
          debugEntry.inserted = true;
          debugEntry.path = "validPlacement";
          insertLog.push(debugEntry);
          return acc;
        } else if (
          nextElement &&
          helper.invalidNextElementForPlacement(nextElement.type) &&
          prevElement &&
          helper.isValidPlacement(prevElement.type, prevElement.alignment)
        ) {
          characterCount = 0;
          adCount += 1;
          acc = insertInline(
            acc,
            adCount,
            maxContinuousScroll1Ads,
            globalContent,
            index
          );
          acc.push(contentElement);
          debugEntry.inserted = true;
          debugEntry.path = "fallbackToPreviousValid";
          insertLog.push(debugEntry);
          return acc;
        }
      }

      acc.push(contentElement);

      if (
        adCount >= 2 &&
        characterCount >= adFrequency / 2 &&
        newsletterCheck &&
        index < array.length - 1 &&
        helper.isValidPlacement(type, alignment)
      ) {
        newsletterCheck = false;
        acc.push(newsletterInline(globalContent));
        insertLog.push({
          index,
          type,
          alignment,
          event: "newsletterInserted",
        });
      }

      insertLog.push(debugEntry);
      return acc;
    },
    []
  );

  if (adCount === 0 && contentElements.length >= 2) {
    contentElementsWithAds.splice(2, 0, rectangleOneAdType);
    insertLog.push({ event: "fallbackAdInsertedAtIndex2" });
  }

  // Store debug info for you to inspect in devtools
  try {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.setItem(
        "inlineAdDebug",
        JSON.stringify(insertLog, null, 2)
      );
    }
  } catch (e) {
    console.warn("Unable to store inline ad debug info in sessionStorage:", e);
  }

  return contentElementsWithAds;
};

export default inlineAdLogic;
