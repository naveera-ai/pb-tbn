
import React from "react";
import { COMMENT_START_DATE } from "fusion:environment";
import InlineAd from "./inlineAd";
import {
  additionalMediumRectangleAdType,
  continuousScroll1AdType,
} from "../../../helpers/advertising/adTypes";
import { notLodashGet } from "../../../helpers/utils";
import EngagementStarterBasic from "../advertising/vf-engagement-starter/default";

export const additionalMediumRectangleInline = {
  type: "inline_element",
  element: (
    <InlineAd
      customFields={{
        type: additionalMediumRectangleAdType.name,
        wrapperClasses: "inline-vert__additionalMedRect",
      }}
    />
  ),
};

export const newsletterInline = (globalContent) => {
  const thisSection = globalContent?.taxonomy?.primary_section?._id || null;

  return {
    type: "inline_element",
    element: thisSection ? (
      // <NewslettersInline
      //   additionalClasses={"my-32"}
      //   thisSection={thisSection}
      //   containerSize={"article"}
      //   pageType={"article"}
      // />
      <></>
    ) : null,
  };
};

export const vfEngagementStarter = (globalContent) => {
  const contentId = globalContent?._id;
  const firstPublishDate =
    globalContent?.publish_date || new Date("1900-01-01").toISOString();
  console.log("COMMENT_START_DATE", COMMENT_START_DATE);
  const minDate = new Date(COMMENT_START_DATE).toISOString();
  const commentsDisabled = notLodashGet(globalContent?.taxonomy || {}, "tags", []).some((tag) => {
    return tag.slug === "no-comment";
  });
  const section =
    globalContent?.taxonomy?.primary_section?._id ||
    globalContent?.taxonomy?.primary_site?._id ||
    null;

  const showEngagementStarter =
    !commentsDisabled && section !== "/news/crime" && firstPublishDate >= minDate;
  const debugLogVfEngagementStarter = {
    contentId,
    taxonomy: globalContent.taxonomy,
    commentsDisabled,
    section,
    firstPublishDate,
    minDate,
    showEngagementStarter,
  };
  if (typeof window !== "undefined" && window.sessionStorage) {
    window.sessionStorage.setItem("TBTDebugVFEngagementWidget", JSON.stringify(debugLogVfEngagementStarter));
  }

  if (!contentId) return additionalMediumRectangleInline;

  if (!showEngagementStarter) {
    return additionalMediumRectangleInline;
  }
  return {
    type: "inline_element",
    element: <EngagementStarterBasic contentId={contentId} />,
  };
};


export const continuousScroll1Inline = (count) => {
  return {
    type: "inline_element",
    element: (
      <InlineAd
        customFields={{
          type: continuousScroll1AdType.name,
          wrapperClasses: "inline-vert",
        }}
        adTypeCount={count}
      />
    ),
  };
};

