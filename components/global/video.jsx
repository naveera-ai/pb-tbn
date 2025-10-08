/* eslint-disable camelcase */
/* eslint-disable import/extensions */
/* eslint-disable max-len */
import React from "react";
import PropTypes from "prop-types";

const JSONLDschemaVideo = props => {
  const { videoData = null } = props;
  if (!videoData) {
    return null;
  }

  const { snippet, contentDetails } = videoData.items[0];

  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: snippet?.title || null,
    description: snippet?.description || null,
    uploadDate: snippet?.publishedAt || null,
    thumbnailUrl: snippet?.thumbnails?.default?.url || null,
    duration: contentDetails?.duration || null
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema)
      }}
    />
  );
};

JSONLDschemaVideo.propTypes = {
  schema: PropTypes.object,
  videoData: PropTypes.object
};

export default JSONLDschemaVideo;
