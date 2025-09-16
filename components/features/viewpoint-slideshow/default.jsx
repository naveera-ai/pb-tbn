import React from "react";
import PropTypes from "prop-types";
import { useContent } from "fusion:content";
import "./style.scss";

export default function Slideshow({ storyId }) {
  const data = useContent({
    source: "story-by-id",
    query: { _id: storyId, included_fields: "content_elements" },
  });

  if (!data) return null;

  const galleryItems = data.content_elements?.filter(
    (el) => el.type === "image" && el.url
  ) || [];

  if (!galleryItems.length) return null;

  // Generate unique IDs per story
  const dynamicCSS = galleryItems
    .map((_, index) => {
      const slideId = `s-${storyId}-${index + 1}`;
      return `
        #${slideId}:target ~ .slider { transform: translateX(-${index * 100}%); }
        #${slideId}:target ~ .bullets a:nth-child(${index + 1}) { background: rgba(255,255,255,1); }
        #${slideId}:target ~ .prevNext > div:nth-child(${index + 1}) { visibility: visible; }
      `;
    })
    .join("\n");

  return (
    <div className="CSSgal">
      <style>{dynamicCSS}</style>

      {/* Anchors for targeting */}
      {galleryItems.map((_, index) => (
        <span key={`s-${index}`} id={`s-${storyId}-${index + 1}`} />
      ))}

      {/* Slider */}
      <div className="slider">
        {galleryItems.map((item, index) => (
          <div
            key={item._id || index}
            style={{
              backgroundImage: `url(${item.url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {item.caption && <h2>{item.caption}</h2>}
          </div>
        ))}
      </div>

      {/* Prev/Next */}
      <div className="prevNext">
        {galleryItems.map((_, index) => {
          const total = galleryItems.length;
          const prev = (index - 1 + total) % total;
          const next = (index + 1) % total;
          return (
            <div key={`nav-${index}`}>
              <a href={`#s-${storyId}-${prev + 1}`}></a>
              <a href={`#s-${storyId}-${next + 1}`}></a>
            </div>
          );
        })}
      </div>

      {/* Bullets */}
      <div className="bullets">
        {galleryItems.map((_, index) => (
          <a key={`b-${index}`} href={`#s-${storyId}-${index + 1}`}>
            {index + 1}
          </a>
        ))}
      </div>
    </div>
  );
}

Slideshow.propTypes = {
  storyId: PropTypes.string.isRequired,
};
