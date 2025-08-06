import React from "react";
import AddImage from "../../../resources/images/adds.svg";
import "./default.scss";

export default function HomeAdd() {
  return (
    <div className="banner-adds-media">
      <div className="container">
        <img src={AddImage} alt="Advertisement" className="ads-image" />
      </div>
    </div>
  );
}
