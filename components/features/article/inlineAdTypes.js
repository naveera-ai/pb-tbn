
import React from "react";
import InlineAd from "./inlineAd";
import {
  rectangleOneAdType,
  continuousScroll1AdType,
} from "../advertising/beacon-ad/_children/adTypes";

export const rectangleOneAdInline = {
  type: "inline_element",
  element: (
    <InlineAd
      customFields={{
        type: rectangleOneAdType.name,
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

