import React, { useState, useRef, useEffect } from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import PropTypes from "prop-types";
import "./style.scss";

// const images = [
//   { original: "https://picsum.photos/id/1018/1000/600/", thumbnail: "https://picsum.photos/id/1018/250/150/" },
//   { original: "https://picsum.photos/id/1015/1000/600/", thumbnail: "https://picsum.photos/id/1015/250/150/" },
//   { original: "https://picsum.photos/id/1019/1000/600/", thumbnail: "https://picsum.photos/id/1019/250/150/" },
//   { original: "https://picsum.photos/id/1020/1000/600/", thumbnail: "https://picsum.photos/id/1020/250/150/" },
//   { original: "https://picsum.photos/id/1021/1000/600/", thumbnail: "https://picsum.photos/id/1021/250/150/" },
//   { original: "https://picsum.photos/id/1022/1000/600/", thumbnail: "https://picsum.photos/id/1022/250/150/" },
//   { original: "https://picsum.photos/id/1023/1000/600/", thumbnail: "https://picsum.photos/id/1023/250/150/" },
//   { original: "https://picsum.photos/id/1024/1000/600/", thumbnail: "https://picsum.photos/id/1024/250/150/" },
//   { original: "https://picsum.photos/id/1025/1000/600/", thumbnail: "https://picsum.photos/id/1025/250/150/" },
//   { original: "https://picsum.photos/id/1026/1000/600/", thumbnail: "https://picsum.photos/id/1026/250/150/" }
// ];

const Carousel = ({ images }) => {
  const galleryRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onSlide = (index) => setCurrentIndex(index);

  const prevSlide = () => galleryRef.current.slideToIndex(currentIndex - 1);
  const nextSlide = () => galleryRef.current.slideToIndex(currentIndex + 1);

  if (!images || images.length === 0) return null;

  return (
    <div className="carousel-wrapper">
      <ImageGallery
        ref={galleryRef}
        items={images}
        onSlide={onSlide}
        showThumbnails={false}
        showFullscreenButton={false}
        showPlayButton={false}
        showNav={false}
        showBullets={false}
        additionalClass="custom-gallery"
        slideDuration={450}
        slideInterval={4000}
        isRTL={false}
        swipeThreshold={30}
        useBrowserFullscreen={false}
        autoPlay={true}
      />

      <div className="pill-nav">
        <button className="arrow prev" onClick={prevSlide}>
        <svg width="12" height="12" viewBox="0 0 24 24">
          <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <span className="counter">
        {currentIndex + 1} of {images.length}
      </span>
      <button className="arrow next" onClick={nextSlide}>
        <svg width="12" height="12" viewBox="0 0 24 24">
          <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      </div>
    </div>
  );
};

Carousel.propTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({
      original: PropTypes.string.isRequired,
      thumbnail: PropTypes.string,
    })
  ),
};

export default Carousel;
