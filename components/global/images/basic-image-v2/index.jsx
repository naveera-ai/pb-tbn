/* eslint-disable max-len */
/* eslint-disable camelcase */
/* eslint-disable import/extensions */
import React from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import {
  DOMAIN_NAME,
  RESIZER_URL,
  RESIZER_TOKEN_VERSION,
} from "fusion:environment";
import { getIptcCaption } from "../../image-caption/default";
import { notLodashGet, getFileExtension } from "../../../../helpers/utils";
import friendlyURL from "./_helpers";
import PictureElement from "../_children/picture-element";
import Caption from "../_children/caption";

const BasicImageV2 = (props) => {
  const {
    classnames = undefined,
    displayCaption = false,
    externalImage = false,
    fallbackSrc,
    imageObject = {},
    imageSizes = [],
    publishDate = undefined,
    published = false,
    style = { cursor: "pointer" },
    onClick = null,
  } = props;

  const fallbackSource =
    fallbackSrc ||
    props.deployment(
      `${DOMAIN_NAME}${props.contextPath}/resources/images/default-image.svg`
    );

  const baseH = imageObject?.height;
  const baseW = imageObject?.width;

  const findAspectRatio = (h, w) => {
    let arH;
    let arW;
    if (h > 0 && w > 0) {
      arH = h;
      arW = w;
    } else if (h > 0 && baseH > 0) {
      arH = h;
      arW = Math.floor(baseW * (h / baseH));
    } else if (w > 0 && baseW > 0) {
      arH = Math.floor(baseH * (w / baseW));
      arW = w;
    }
    if (!arH || !arW) {
      return null;
    }
    return { height: arH, width: arW };
  };

  const getDisplayDimensions = (defaultSize, lastSize) => {
    if (defaultSize) {
      const ratio = findAspectRatio(
        typeof defaultSize.height === "number" ? defaultSize.height : 0,
        typeof defaultSize.width === "number" ? defaultSize.width : 0
      );
      if (ratio) return ratio;
    }
    if (lastSize) {
      return findAspectRatio(
        typeof lastSize.height === "number" ? lastSize.height : 0,
        typeof lastSize.width === "number" ? lastSize.width : 0
      );
    }
    return findAspectRatio(baseH, baseW);
  };

  const defaultSizeEntry = imageSizes.find((s) => s.isDefault);
  const lastSizeEntry = imageSizes[imageSizes.length - 1];

  // Get the image ID
  // If it's an image external to Photo Center, the image ID will be its url.
  const imageID = externalImage ? imageObject?.url : imageObject?._id;

  // * * * START: Get authorization.
  // First, try to get it from the image object.
  let auth;
  const rtv = parseInt(RESIZER_TOKEN_VERSION, 10);
  auth = imageObject?.auth?.[rtv] || undefined;

  // If no authorization, get outta here.
  if (!auth) {
    const displayDimensions = getDisplayDimensions(
      defaultSizeEntry,
      lastSizeEntry
    );

    const imageConfig = {
      altText: imageObject?.alt_text || imageObject?.caption || null,
      fallbackSrc: fallbackSource,
      height: displayDimensions?.height ?? undefined,
      lazy: true,
      sources: null,
      src: imageObject?.url || fallbackSource,
      style,
      width: displayDimensions?.width ?? undefined,
      onClick: onClick,
    };

    return (
      <figure
        className={classnames}
        itemScope
        itemType="https://schema.org/ImageObject">
        <PictureElement {...imageConfig} />
        {imageObject?.caption && displayCaption && (
          <Caption caption={imageObject?.caption} />
        )}
      </figure>
    );
  }
  // * * * END: Get authorization

  // If there is focalPoint data, use it; else smart=true.
  // eslint-disable-next-line camelcase
  const focal_point = imageObject?.additional_properties?.focal_point || false;
  const focalPoint =
    focal_point && focal_point.min[0] && focal_point.min[1]
      ? {
        x: focal_point.min[0],
        y: focal_point.min[1],
      }
      : {};
  const hasFocalPoint = Object.keys(focalPoint).length !== 0;

  // Isolate the file extension.
  const fileExtension = getFileExtension(notLodashGet(imageObject, "url"));

  // Get caption
  const caption = displayCaption
    ? getIptcCaption(imageObject, publishDate)
    : undefined;

  // Get alt text
  const altText =
    imageObject?.alt_text ||
    imageObject?.caption ||
    imageObject?.subtitle ||
    "Tampa Bay Times";

  // Build SEO filename out of alt text.
  const seoFilename = friendlyURL(altText) ? `${friendlyURL(altText)}-` : "";

  // Build base URL to resized image.
  const baseURL = externalImage
    ? `${RESIZER_URL}/${encodeURIComponent(imageObject.url)}`
    : `${RESIZER_URL}/${seoFilename}${imageID}.${fileExtension}`;

  // Portrait or landscape?
  const orientation =
    imageObject?.height >= imageObject?.width ? "portrait" : "landscape";

  // Generate sources and default image.
  const defaultImage = {};
  const sources = imageSizes.map((s, i, a) => {
    // Build query parameters
    const qpA = [];
    qpA.push(`auth=${auth}`);
    if (s.height) {
      qpA.push(`height=${s.height}`);
    }
    if (s.width) {
      qpA.push(`width=${s.width}`);
    }

    // * * * START: DETERMINE CROP TYPE * * *
    // If there is a height, a width, and the imageObject contains a focal_point but is not portrait, then make the image "focal crop".
    // https://docs.arcxp.com/alc/en/resizer-v2-how-to-transform-images?sys_kb_id=f908b538c3a8c2101fe095ff0501319e&id=kb_article_view&spa=1#mcetoc_1gpvjf9vbaa
    if (s.height && s.width && hasFocalPoint && orientation === "landscape") {
      qpA.push(`focal=${focalPoint?.x},${focalPoint?.y}`);
    }
    // If there is a height, a width, no focal point and orientation is landscape, make the image "smart crop".
    // https://docs.arcxp.com/alc/en/resizer-v2-how-to-transform-images?sys_kb_id=6b61971547923150eee38788436d43da&id=kb_article_view&spa=1#mcetoc_1gpvjf9vbab
    if (s.height && s.width && !hasFocalPoint && orientation === "landscape") {
      qpA.push(`smart=true`);
    }
    // If there is a height, a width, and orientation is portrait (regardless of focal point), make the image "fitFill".
    // https://docs.arcxp.com/alc/en/resizer-v2-how-to-transform-images?sys_kb_id=f908b538c3a8c2101fe095ff0501319e&id=kb_article_view&spa=1#mcetoc_1gpvjf9vba8
    if (s.height && s.width && orientation === "portrait") {
      qpA.push(`fitfill=true`);
    }

    // If none of the above apply, the image will resize in its original aspect ratio without cropping.
    // * * * END: DETERMINE CROP TYPE * * *

    // Define default image.
    if (s.isDefault) {
      defaultImage.url = `${baseURL}?${qpA.join("&")}`;
      defaultImage.height = s.height;
      defaultImage.width = s.width;
    }

    let media;
    if (s?.media) {
      // eslint-disable-next-line prefer-destructuring
      media = s.media;
    } else if (i === 0) {
      // If you're on the first iteration of the map function...
      media = `(max-width: ${s.width}px)`;
    } else if (i === a.length - 1) {
      // If you're on the last iteration of the map function...
      media = `(max-width: ${a[i - 1].width + 1}px)`;
    } else {
      // Everything in between...
      media = `(min-width: ${a[i - 1].width + 1}px) and (max-width: ${s.width
        }px)`;
    }
    return {
      type: `image/${fileExtension.toLowerCase()}`,
      media,
      srcSet: `${baseURL}?${qpA.join("&")}`,
    };
  });

  // Figure aspect ratio in the event that height or width are not declared.
  // Used to make sure the lazy placeholder background is proper dimensions.
  // Also used for microdata values.
  let aspectRatio;

  if (Object.keys(defaultImage).length !== 0) {
    aspectRatio = findAspectRatio(defaultImage?.height, defaultImage?.width);
  }
  if (!aspectRatio) {
    aspectRatio = getDisplayDimensions(defaultSizeEntry, lastSizeEntry);
  }

  const lastSource =
    (sources && sources.length && sources.slice(-1)[0]?.srcSet) || null;

  const imageConfig = {
    altText,
    caption,
    fallbackSrc: fallbackSource,
    height: aspectRatio?.height || null,
    lazy: externalImage || !!published,
    sources: externalImage || published ? sources : null,
    src: defaultImage?.url || lastSource || fallbackSource,
    style,
    width: aspectRatio?.width || null,
    onClick: onClick,
  };

  return (
    <figure
      className={classnames}
      itemScope
      itemType="https://schema.org/ImageObject">
      <PictureElement {...imageConfig} />
      {caption && displayCaption && <Caption caption={caption} />}
    </figure>
  );
};

BasicImageV2.propTypes = {
  classnames: PropTypes.string,
  displayCaption: PropTypes.bool,
  externalImage: PropTypes.bool,
  fitFill: PropTypes.bool,
  imageObject: PropTypes.object,
  imageSizes: PropTypes.array,
  publishDate: PropTypes.string,
  published: PropTypes.bool,
  style: PropTypes.object,
};

export default Consumer(BasicImageV2);
