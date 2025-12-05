import React from "react";
import PropTypes from "prop-types";
import "../basic/default.scss";

const HomeLayout = (props) => {
  const [
    headerContent,
    topSection,
    mainContent,
    rightSidebar,
    middleSection,
    secondaryMainContent,
    secondarySidebar,
    secondarySection,
    tertiaryMainContent,
    tertiarySidebar,
    tertiarySection,
    fourthMainContent,
    fourthSidebar,
    footerContent,
  ] = props.children;

  return (
    <div className="home-layout">
      <header className="col-lg-12 common-header">{headerContent}</header>

      <meta name="viewport" content="width=device-width, initial-scale=1" />

      <div className="container">
        <div className="row">
          <div className="col-md-12" style={{ marginTop: "10px" }}>
            {topSection}
          </div>
        </div>

        {/* First Row */}
        <div className="row">
          <div className="col-md-8 col-custom-md">{mainContent}</div>
          <div className="col-md-4 col-custom-md right-side-section">
            {rightSidebar}
          </div>
        </div>

        {/* Middle Section */}
        <div
          className="row"
          style={{ background: "#FEF1D9", marginBottom: "20px" }}>
          <div className="col-md-12">{middleSection}</div>
        </div>

        {/* Second Row */}
        <div className="row">
          <div className="col-md-8 col-custom-md">{secondaryMainContent}</div>
          <div className="col-md-4 col-custom-md right-side-section">
            {secondarySidebar}
          </div>
        </div>

        {/* Second Section */}
        <div
          className="row"
          style={{ background: "#FEF1D9", margin: "20px 0" }}>
          <div className="col-md-12">{secondarySection}</div>
        </div>

        {/* Tertiary Row */}
        <div className="row">
          <div className="col-md-8 col-custom-md">{tertiaryMainContent}</div>
          <div className="col-md-4 col-custom-md right-side-section">
            {tertiarySidebar}
          </div>
        </div>

        {/* Tertiary Section */}
        <div className="row">
          <div className="col-md-6 col-custom-md">{tertiarySection}</div>
          <div className="col-md-6 col-custom-md right-side-section">
            {fourthSidebar}
          </div>
        </div>

        {/* Fourth Row */}
        <div
          className="row"
          style={{ background: "#FEF1D9", marginBottom: "20px" }}>
          <div className="col-md-12">{fourthMainContent}</div>
        </div>
      </div>

      <footer className="col-lg-12 beacon-footer-bg">{footerContent}</footer>
    </div>
  );
};

HomeLayout.propTypes = {
  children: PropTypes.node,
};

HomeLayout.sections = [
  "Header",
  "Top Section",
  "Main Content",
  "Right Sidebar",
  "Middle Section",
  "Secondary Main Content",
  "Secondary Sidebar",
  "Secondary Section",
  "Tertiary Main Content",
  "Tertiary Sidebar",
  "Tertiary Section",
  "Fourth Main Content",
  "Fourth Sidebar",
  "Footer",
];

export default HomeLayout;
