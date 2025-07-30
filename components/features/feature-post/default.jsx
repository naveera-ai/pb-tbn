import React from "react";
import BannerImage from "../../../resources/images/Banner.svg";

export default function Banner() {
  return (
    <div className="banner-news">
      <img src={BannerImage} alt="Banner" className="banner-image" />
      <h1>Florida’s condo market is in crisis. Could a new law help?</h1>
      <div className="banner-news-details">
        <p>St. Petersburg Beacon - East</p> |<p>Politics</p> |<p>Today</p>
      </div>
    </div>
  );
}
