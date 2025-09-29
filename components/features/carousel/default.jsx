import React, { useState, useEffect } from "react";
import "./carousel.scss";

const slides = [
  { id: 1, color: "#74C390" },
  { id: 2, color: "#51BCE8" },
  { id: 3, color: "#E46653" },
  { id: 4, color: "#D1A954" },
  { id: 5, color: "#7A4EAB" },
];

export default function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 3000);
    return () => clearInterval(interval);
  }, [activeIndex]);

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

  return (
    <div className="carousel">
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-item ${
              index === activeIndex ? "active" : ""
            }`}
            style={{ backgroundColor: slide.color }}
          />
        ))}
      </div>

      {/* Navigation bar like in your screenshot */}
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
