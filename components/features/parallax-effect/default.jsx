import React, { useEffect, useRef, useState } from "react";
import image1 from "../../../resources/images/4.jpg";
import image2 from "../../../resources/images/5.jpg";
import image3 from "../../../resources/images/6.jpg";
import image4 from "../../../resources/images/7.jpg";
import image5 from "../../../resources/images/8.jpg";
import image6 from "../../../resources/images/9.jpg";
import image7 from "../../../resources/images/10.jpg";
import image8 from "../../../resources/images/11.jpg";
import image9 from "../../../resources/images/12.jpg";

const parallaxData = [
  {
    image: image1,
    text: "Development across Florida generates tens of millions of pounds of chemicals that contaminate already polluted waterways each year.",
  },
  {
    image: image2,
    text: "In 2007, Florida learned its decades-old method for controlling urban runoff allowed far more chemicals to enter waterways than originally believed.",
  },
  {
    image: image3,
    text: "But for nearly two decades, the state allowed developers to continue building at a stunning rate.",
  },
  {
    image: image4,
    text: "They transformed more than 550,000 acres of land into roadways, subdivisions and shopping plazas — equivalent to developing an area the size of Miami two dozen times.",
  },
  {
    image: image5,
    text: "Some of the most dramatic changes occurred around the state’s most struggling waters.",
  },
  {
    image: image6,
    text: "Lake Kissimmee",
  },
  {
    image: image7,
    text: "Canals draining into Biscayne Bay",
  },
  {
    image: image8,
    text: "The Cocohatchee River in Naples",
  },
  {
    image: image9,
    text: "It wasn’t the first time that Florida failed to address pollution in fragile waterways — at the benefit of the industries that caused it. And it wouldn’t be the last.",
  },
];

const ParallaxEffect = ({ children }) => {
  const sectionRefs = useRef([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [showImages, setShowImages] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      let foundIdx = 0;
      let inRange = false;
      sectionRefs.current.forEach((section, idx) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const bottom = top + rect.height;
          if (scrollPos >= top && scrollPos < bottom) {
            foundIdx = idx;
            inRange = true;
          }
        }
      });
      setActiveIdx(foundIdx);
      // Hide images if scrolled past last section
      const lastSection = sectionRefs.current[parallaxData.length - 1];
      if (lastSection) {
        const lastBottom =
          lastSection.getBoundingClientRect().top +
          window.scrollY +
          lastSection.getBoundingClientRect().height;
        setShowImages(scrollPos < lastBottom);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ position: "relative" }}>
      {/* Fixed stacked images with fade effect, only visible within parallax sections */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 1,
          opacity: showImages ? 1 : 0,
          transition: "opacity 0.5s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {parallaxData.map((item, idx) => (
          <img
            key={idx}
            src={item.image}
            alt={item.text}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100vh",
              objectFit: "cover",
              filter: "brightness(0.7)",
              opacity: activeIdx === idx && showImages ? 1 : 0,
              transition: "opacity 0.8s cubic-bezier(0.4,0,0.2,1)",
            }}
          />
        ))}
      </div>
      {/* Scrollable content sections */}
      <div style={{ position: "relative", zIndex: 2 }}>
        {parallaxData.map((item, idx) => (
          <section
            key={idx}
            ref={(el) => (sectionRefs.current[idx] = el)}
            style={{
              minHeight: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <h2
              style={{
                color: "#fff",
                fontSize: "15px",
                textShadow: "0 2px 8px rgba(0,0,0,0.7)",
                maxWidth: 700,
                textAlign: "center",
                padding: "9px 10px 11px",
                background: "black",
              }}
            >
              {item.text}
            </h2>
          </section>
        ))}
      </div>
    </div>
  );
};

export default ParallaxEffect;
