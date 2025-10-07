/* eslint-disable max-len */
/* eslint-disable import/extensions */
import React from "react";
import BasicImageV2 from "../../global/images/basic-image-v2/";
import Advertisement from "../../features/advertising/beacon-ad/default";
import "./style.scss";

const galleryElements = (props) => {
  const { contentElements, publishDate, subtype, adIncrements, disableAds } =
    props;

  const imageSizes = [
    { height: 0, width: 426 },
    { height: 0, width: 640 },
    { height: 0, width: 960 },
    { height: 0, width: 1140 },
    { height: 0, width: 1600 },
    { height: 0, width: 2280 },
  ];

  return contentElements.map((imageObject, index) => {
    return (
      <React.Fragment key={index}>
        <div className="gallery__image-wrapper">
          <BasicImageV2
            classnames={"gallery__image"}
            displayCaption={subtype !== "no-captions"}
            imageSizes={imageSizes}
            imageObject={imageObject}
            publishDate={publishDate}
            // eslint-disable-next-line camelcase
            published={imageObject?.additional_properties?.published}
          />
        </div>
        {/* Place an ad every { adIncrements } photos (as defined in the custom field), unless there are only two photos left. If the field is empty, the default is 5. */}
        {!disableAds &&
          (index + 1) % adIncrements === 0 &&
          index < contentElements.length - 2 && (
            <>
              <div className="gallery__continues html-advertisement">
                <div className="gallery__below">
                  This gallery continues below...
                </div>
              </div>
              <div className="gallery__vert html-advertisement">
                <div className="gallery__vert-gradient--top"></div>
                <Advertisement
                  customFields={{
                    type: "ContinuousScroll-2",
                    showHeader: true,
                  }}
                  adTypeCount={index}
                />
                <div className="gallery__vert-gradient--bottom"></div>
              </div>
            </>
          )}
      </React.Fragment>
    );
  });
};

export default galleryElements;
