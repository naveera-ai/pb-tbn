import React from "react";
import AddImage from "../../../resources/images/homeAdd.svg";

export default function DreamHomeAdd() {
  return (
    <div className="banner-adds-media">
      <div className="container">
        <img
          src={AddImage}
          alt="Advertisement"
          className="adds-image"
          style={{ width: "100%", margin: "30px 0" }}
        />
      </div>
    </div>
  );
}
