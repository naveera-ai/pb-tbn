import React from "react";
import AddImage from "../../../resources/images/homeAdd.svg";

export default function DreamHomeAdd() {
  return (
    <div className="banner-adds">
      <img
        src={AddImage}
        alt="Advertisement"
        className="adds-image"
        style={{ width: "100%" }}
      />
    </div>
  );
}
