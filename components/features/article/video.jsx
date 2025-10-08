/* eslint-disable import/extensions */
import React from "react";
import PropTypes from "prop-types";
import ReactPlayer from "react-player";
import Static from "fusion:static";
import { useContent } from "fusion:content";
import JSONLDschemaVideo from "../../global/video";

export const getVideoDetails = (url) => {
  const video = { type: "unknown", url };
  // Supported video providers
  // The YouTube matches will match on two of the below
  // so ordering is going to important when we check on them
  const youtubeWithParams = /https:\/\/www.youtube.com\/watch\?v=(.+)&(.+)/g;
  const youtubeNoParams = /https:\/\/www.youtube.com\/watch\?v=(.+)/g;
  const youtubeShort = /https:\/\/youtu.be\/(.+)/;
  const youtubeShortParams = /https:\/\/youtu.be\/(.+)\?(.+)/;
  const vimeo = /(?:http?s?:\/\/)?(?:www\.)?(?:vimeo\.com)\/?(.+)/g;
  const hosted = /https?.*?\.(mp4|webm)/g;
  if (url.match(youtubeWithParams)) {
    video.type = "youtube";
    video.id = RegExp.$1;
    video.params = RegExp.$2;
  } else if (url.match(youtubeNoParams)) {
    video.type = "youtube";
    video.id = RegExp.$1;
  } else if (url.match(youtubeShortParams)) {
    video.type = "youtube";
    video.id = RegExp.$1;
    video.params = RegExp.$2;
  } else if (url.match(youtubeShort)) {
    video.type = "youtube";
    video.id = RegExp.$1;
  }
  if (url.match(vimeo)) {
    video.type = "vimeo";
    video.id = RegExp.$1;
  }
  if (url.match(hosted)) {
    video.type = "hosted";
  }
  return video;
};

const Video = (props) => {
  const { options, video } = props;

  const videoDetails = getVideoDetails(video);

  if (!videoDetails) return null;

  const fetchYoutubeDetails = useContent({
    source: "youtube",
    query: {
      videoDetails: videoDetails.id,
    },
  });

  return (
    <>
      <ReactPlayer
        url={video}
        {...options}
        config={{
          youtube: {
            playerVars: {
              controls: true,
              primaryThemeColor: "#2DB997",
              disableRelatedVideos: true,
              adsConfig: {
                adTagParameters: {
                  iu: "/4605/video/YTVideoPlayer",
                  ppid: "",
                  pp: null,
                },
                nonPersonalizedAd: false,
              },
            },
          },
        }}
      />
      {videoDetails.type === "youtube" && (
        <>
          <JSONLDschemaVideo videoData={fetchYoutubeDetails || null} />
        </>
      )}
    </>
  );
};

Video.propTypes = {
  options: PropTypes.object,
  video: PropTypes.string,
};

export default Video;
