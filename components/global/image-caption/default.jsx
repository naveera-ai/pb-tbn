import React from "react";
import PropTypes from "prop-types";
import { iptcCaptionConversionDate } from "../../../properties/sites/beacon-media.json";
import { notLodashGet } from "../../../helpers/utils";
import "./style.scss";

const captionWrapper = {
  none: {
    start: "",
    end: "",
  },
};

const iptcCaptionCheck = (publishDate) => {
  const conversionDate = new Date(iptcCaptionConversionDate);
  if (new Date(publishDate) < conversionDate) {
    return true;
  }
  return false;
};

const getIptcCredits = (photographers, affiliations) => {
  const photographerNames = photographers
    .map((author, indx) => {
      const { name } = author;
      if (name && name.length > 0)
        return indx === photographers.length - 1
          ? author.name
          : `${author.name}, `;
      return null;
    })
    .join("");

  const credit = affiliations.length > 0 ? affiliations[0].name : "";
  const photographerPart = photographerNames
    ? photographerNames.toUpperCase()
    : "";

  if (photographerPart && credit) {
    return `Photo by ${photographerPart}/${credit}`;
  }
  if (photographerPart) {
    return `Photo by ${photographerPart}`;
  }

  return credit;
};

const getPhotographers = (image) => {
  const photographers = notLodashGet(
    image,
    "vanity_credits.by",
    notLodashGet(image, "credits.by", [])
  );

  return photographers;
};

const getAffiliations = (image) => {
  const affiliations = notLodashGet(
    image,
    "vanity_credits.affiliation",
    notLodashGet(image, "credits.affiliation", [])
  );

  return affiliations;
};

export const getImageCaptionCredit = (image, publishDate) => {
  if (!image || iptcCaptionCheck(publishDate)) return null;

  const photographers = getPhotographers(image);
  const affiliations = getAffiliations(image);

  return getIptcCredits(photographers, affiliations) || null;
};

export const getIptcCaption = (image, publishDate, creditWrapper) => {
  if (!image) return null;

  const { caption } = image;

  const photographers = getPhotographers(image);
  const affiliations = getAffiliations(image);

  if (iptcCaptionCheck(publishDate)) {
    return caption ? (
      <span dangerouslySetInnerHTML={{ __html: caption }} />
    ) : null;
  }

  const captionCredit = getIptcCredits(photographers, affiliations);
  let finalCaptionCredit = null;
  if (captionCredit) {
    finalCaptionCredit = notLodashGet(
      captionWrapper,
      `${creditWrapper}.start`,
      "["
    );
    finalCaptionCredit += "&nbsp;";
    finalCaptionCredit += captionCredit;
    finalCaptionCredit += "&nbsp;";
    finalCaptionCredit += notLodashGet(
      captionWrapper,
      `${creditWrapper}.end`,
      "]"
    );
  }

  if (caption && finalCaptionCredit) {
    return (
      <>
        <span dangerouslySetInnerHTML={{ __html: caption }} />{" "}
        <span
          className="caption__credit"
          dangerouslySetInnerHTML={{ __html: finalCaptionCredit }}
        />
      </>
    );
  }

  if (caption) {
    return <span dangerouslySetInnerHTML={{ __html: caption }} />;
  }

  if (finalCaptionCredit) {
    return (
      <span
        className="caption__credit"
        dangerouslySetInnerHTML={{ __html: finalCaptionCredit }}
      />
    );
  }

  return null;
};

const ImageCaption = (props) => {
  const { image, publishDate } = props;
  const captionContent = getIptcCaption(image, publishDate);

  if (!captionContent) return null;

  return <figcaption>{captionContent}</figcaption>;
};

ImageCaption.propTypes = {
  image: PropTypes.object,
  publishDate: PropTypes.string,
};

export default ImageCaption;
