import React from "react";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import PropTypes from "prop-types";
import MultimediaImage from "../../../resources/images/multimedia.svg";
import CountIcon from "../../../resources/images/Camera.png";
import "./default.scss";

const data = [
  {
    image: MultimediaImage,
    count: 2,
  },
  {
    image: MultimediaImage,
    count: 2,
  },
  {
    image: MultimediaImage,
    count: 2,
  },
  {
    image: MultimediaImage,
    count: 2,
  },
  {
    image: MultimediaImage,
    count: 2,
  },
  {
    image: MultimediaImage,
    count: 2,
  },
];

const Multimedia = ({ customFields }) => {
  const { contentSource, layout, size, offset, sectionId } = customFields;

  const story = useContent({
    source: contentSource,
    query: {
      section: sectionId,
      size: size,
      offset: offset,
    },
  });

  return (
    <>
      <div className="container">
        <div className="multimedia-content">
          <div className="container">
            <h2>
              <b>Multimedia </b>{" "}
            </h2>
            <div className="divider-icon"></div>
            <div className="multi-media-items-wrapper">
              {data.map((item, index) => (
                <>
                  <div key={index} className="multi-media-items">
                    <img
                      src={item.image}
                      alt="multimedia"
                      className="multimedia-img"
                    />
                    <div className="count-list">
                      <img src={CountIcon} alt="count" className="count-icon" />
                      <p>{item.count}</p>
                    </div>
                  </div>
                </>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

Multimedia.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.select(["stories-by-section"]).tag({
      label: "Content Source",
    }),

    sectionId: PropTypes.string.tag({
      label: "Section ID",
    }).isRequired,
    size: PropTypes.string.tag({
      label: "Size",
    }).isRequired,
  }),
};

Multimedia.label = "Multimedia";

export default Consumer(Multimedia);
