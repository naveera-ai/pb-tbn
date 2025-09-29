import React, { useState, useEffect } from "react";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";
import "./carousel.scss";

export default function Carousel({ galleryId }) {
  const { arcSite } = useFusionContext();
  const [activeIndex, setActiveIndex] = useState(0);

  const { content_elements: slides = [] } =
    useContent({
      source: "gallery-by-id",
      query: { id: galleryId, website: arcSite },
    }) || {};

  useEffect(() => {
    if (slides.length > 0) {
      const interval = setInterval(() => {
        goToNext();
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [slides, activeIndex]);

  const goToPrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  if (!slides || slides.length === 0) {
    return <div className="carousel">Loading gallery...</div>;
  }

  return (
    <div className="carousel">
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          <div
            key={slide._id || index}
            className={`carousel-item ${
              index === activeIndex ? "active" : ""
            }`}
            style={{
              backgroundImage: `url(${slide.url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ))}
      </div>

      <div className="carousel-nav">
        <button className="nav-btn prev" onClick={goToPrev}>
          ←
        </button>
        <span className="counter">
          {activeIndex + 1} of {slides.length}
        </span>
        <button className="nav-btn next" onClick={goToNext}>
          →
        </button>
      </div>
    </div>
  );
}

Carousel.propTypes = {
  galleryId: PropTypes.string.isRequired,
};

// 👇 This part makes "galleryId" appear in PageBuilder
Carousel.label = "Gallery Carousel";

Carousel.icon = "image"; // optional, picks a PB icon

Carousel.customFields = {
  galleryId: {
    label: "Gallery ID",
    type: "text",
    description: "Paste the ArcXP gallery ID (from Photo Center URL).",
  },
};