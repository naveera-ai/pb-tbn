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

  const combinedCredits = `${
    photographerNames && photographerNames.toUpperCase()
  }${credit && photographerNames ? `  |  ${credit}` : credit}`;

  return combinedCredits;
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

export const getIptcCaption = (image, publishDate, creditWrapper) => {
  if (!image) return null;

  const { caption } = image;

  const photographers = getPhotographers(image);
  const affiliations = getAffiliations(image);

  if (iptcCaptionCheck(publishDate))
    return (
      <>
        <span
          dangerouslySetInnerHTML={{
            __html: caption,
          }}
        />
      </>
    );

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

  return captionCredit ? (
    <>
      {caption}{" "}
      <span
        className="caption__credit"
        dangerouslySetInnerHTML={{ __html: finalCaptionCredit }}
      />
    </>
  ) : (
    <>{caption}</>
  );
};

const ImageCaption = (props) => {
  const {
    image,
    image: { caption },
    publishDate,
  } = props;

  const photographers = getPhotographers(image);
  const affiliations = getAffiliations(image);

  // News wants to be able to embed anchor tags in the caption, thus the dangerouslySetInnerHTML
  if (iptcCaptionCheck(publishDate))
    return <div dangerouslySetInnerHTML={{ __html: caption }} />;

  const captionCredit = getIptcCredits(photographers, affiliations);

  return (
    <React.Fragment>
      <figcaption>
        {caption && <div dangerouslySetInnerHTML={{ __html: caption }} />}
        {captionCredit && (
          <>
            {" "}
            <span className="caption__credit">[ {captionCredit} ]</span>
          </>
        )}
      </figcaption>
    </React.Fragment>
  );
};

ImageCaption.propTypes = {
  image: PropTypes.object,
  publishDate: PropTypes.string,
};

export default ImageCaption;
