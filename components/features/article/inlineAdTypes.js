
import React from "react";
import { COMMENT_START_DATE } from "fusion:environment";
import InlineAd from "./inlineAd";
import {
  additionalMediumRectangleAdType,
  continuousScroll1AdType,
} from "../advertising/beacon-ad/_children/adTypes";
import { notLodashGet } from "../../../helpers/utils";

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

