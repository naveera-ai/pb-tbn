/* eslint-disable import/extensions */
import React from "react";
import PropTypes from "prop-types";
import BasicImageV2 from "../../global/images/basic-image-v2/index";
import classNames from "classnames";

// Naive lazy image implementation that applies the height and width of an
// image content element as the dimensions of the placeholder to avoid causing
// the page to jump when the image is rendered.
export default function InlineImages(props) {
  const {
    alignment,
    imageClasses,
    imageObject = {},
    publishDate,
    published,
    subtype = null,
  } = props;

  const imageSizes = [];

  if (alignment === "left" || alignment === "right") {
    imageSizes.push({ isDefault: true, height: 0, width: 200 });
  } else if (alignment === "center") {
    imageSizes.push(
      { height: 0, width: 480 },
      { height: 0, width: 640 },
      { isDefault: true, height: 0, width: 900 },
    );
  } else {
    imageSizes.push(
      { height: 0, width: 480 },
      { isDefault: true, height: 0, width: 620 },
    );
  }

  let classnames = imageClasses;
  if (subtype === "bigtop-full-width-inline" && alignment === "center") {
    classnames = classNames(classnames, "subtype-full-width");
  }

  const displayCaption = imageObject?.caption && imageObject?.caption !== "";

  return (
    <BasicImageV2
      displayCaption={!!displayCaption}
      classnames={classnames}
      imageSizes={imageSizes}
      imageObject={imageObject}
      publishDate={publishDate}
      published={published}
    />
  );
}

InlineImages.propTypes = {
  alignment: PropTypes.string,
  imageClasses: PropTypes.string,
  imageObject: PropTypes.object,
  publishDate: PropTypes.string,
  published: PropTypes.bool,
  subtype: PropTypes.string,
};
