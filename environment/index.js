import React from "react";
import ReactDOM from "react-dom";
import BannerImage from "../components/features/media-kit/banner-image/default";

const siteConfig = {
  "beacon-media": {
    sandbox: {
      bannerImageBaseURL: "https://sandbox.tbt.arcpublishing.com",
      resizerAuthKey:
        "18ad1431054ab10300977aa2cbe30356b3f8e5e882a77dd5b5f11919fad99315",
      env: "sandbox",
    },
    prod: {
      bannerImageBaseURL: "https://tbt.arcpublishing.com",
      resizerAuthKey:
        "18ad1431054ab10300977aa2cbe30356b3f8e5e882a77dd5b5f11919fad99315",
      env: "prod",
    },
  },
};

export default siteConfig;