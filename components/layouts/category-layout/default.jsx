import React from "react";
import PropTypes from "prop-types";
import "./default.scss";

const CategoryLayout = (props) => {
  const [top, main, rail, section, bottom] = props.children;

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
            <div className="col-md-8 right-side-section ">{main}</div>
            <div className="col-md-4">{rail}</div>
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

CategoryLayout.propTypes = {
  children: PropTypes.node,
};

CategoryLayout.sections = ["Tops", "Main", "Rail", "Section", "Bottom"];

export default CategoryLayout;
