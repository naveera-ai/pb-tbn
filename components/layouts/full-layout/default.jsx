import React from "react";
import PropTypes from "prop-types";
import "./default.scss";

const FullHomeLayout = (props) => {
  const [top, main, section, bottom] = props.children;

  return (
    <div>
      <div>
        <header className="col-lg-12 common-header">{top}</header>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        ></meta>
        <div className="container">
          <div className="row">
            <div className="col-md-12">{main}</div>
          </div>
          <div className="row">
            <div className="col-md-12">{section}</div>
          </div>
        </div>
        <footer className="col-lg-12 beacon-footer-bg ">{bottom}</footer>
      </div>
    </div>
  );
};

FullHomeLayout.propTypes = {
  children: PropTypes.node,
};

FullHomeLayout.sections = ["Tops", "Main", "Section", "Bottom"];

export default FullHomeLayout;
