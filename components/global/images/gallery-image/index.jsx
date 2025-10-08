/* eslint-disable import/extensions */
import React from "react";
import PropTypes from "prop-types";
import Caption from "../_children/caption";
import BasicImageV2 from "../basic-image-v2";

const GalleryImage = (props) => {
  const {
    className = null,
    imageObject = {},
    imageSizes = [],
    slideNumber = null,
    slideTotal = null,
  } = props;

  const {} = imageObject;
  return (
    <figure
      className={className}
      itemProp="associatedMedia"
      itemScope
      itemType="http://schema.org/ImageObject">
      <BasicImageV2
        displayCaption={false}
        imageSizes={imageSizes}
        imageObject={imageObject}
      />
      <div className="gallery__count-and-caption">
        {slideNumber && (
          <div className="gallery__count">
            {slideNumber} of {slideTotal}
          </div>
        )}
        {imageObject?.caption && <Caption caption={imageObject.caption} />}
      </div>
    </figure>
  );
};

GalleryImage.propTypes = {
  caption: PropTypes.string,
  className: PropTypes.string,
  displayCaption: PropTypes.bool,
  slideNumber: PropTypes.number,
  slideTotal: PropTypes.number,
};

export default GalleryImage;
