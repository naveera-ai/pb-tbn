/* eslint-disable no-nested-ternary */
/* eslint-disable global-require */
import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import classnames from "classnames";

const PictureElement = (props) => {
  const {
    altText,
    fallbackSrc,
    height,
    lazy,
    placeholdercolor = "#f7f7f7",
    sources,
    src,
    srcset,
    style,
    title,
    width,
    ...restProps
  } = props;

  const imgRef = useRef(null);

  const [hasLoaded, setHasLoaded] = useState(false);

  const numericWidth =
    typeof width === "number" ? width : parseInt(width, 10);
  const numericHeight =
    typeof height === "number" ? height : parseInt(height, 10);
  const hasAspectRatio = numericWidth > 0 && numericHeight > 0;

  // Generate an SVG image source as a placeholder slot for lazy loading images.
  const placeholderSrc = (w = 16, h = 9) => {
    return `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"/%3E`;
  };

  const handleSrc = () => {
    setHasLoaded(true);
  };

  const handleLazy = () => {
    if (!window.IntersectionObserver) require("intersection-observer");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            handleSrc();
            observer.unobserve(imgRef.current);
          }
        });
      },
      ([entry]) => {
        if (entry.isIntersecting) {
          handleSrc();
          observer.unobserve(imgRef.current);
        }
      },
      {
        rootMargin: "0px 0px 200px 0px",
        threshold: 1.0,
      }
    );
    observer.observe(imgRef.current);

    return () => {
      observer.unobserve(imgRef.current);
    };
  };

  useEffect(() => {
    if (lazy) {
      handleLazy();
    } else {
      handleSrc();
    }
  }, []);

  const imgProps = {
    alt: altText,
    className: classnames({
      lazy: lazy && !hasLoaded,
      "lazy-loaded": lazy && hasLoaded,
    }),
    src: lazy ? (hasLoaded ? src : placeholderSrc(width, height)) : src,
    srcSet: lazy ? (hasLoaded ? srcset : null) : null,
    style: {
      ...style,
      transition: "opacity 0.5s ease 0.5s",
      opacity: lazy ? (hasLoaded ? "1" : "0") : "1",
      width: "100%",
      ...(hasAspectRatio && { display: "block", height: "100%" }),
    },
    title: title || altText,
    onError: () => {
      imgRef.current.onError = null;
      imgRef.current.removeAttribute("srcset");
      imgRef.current.src =
        fallbackSrc ||
        placeholderSrc(
          hasAspectRatio ? numericWidth : undefined,
          hasAspectRatio ? numericHeight : undefined
        );
      for (let i = 0; i < imgRef.current.parentNode.children.length; i += 1) {
        if (imgRef.current.parentNode.children[i].tagName === "SOURCE") {
          imgRef.current.parentNode.removeChild(
            imgRef.current.parentNode.firstChild
          );
        }
      }
    },
  };

  const image = sources ? (
    <picture>
      {sources.map((source, index) => {
        const { media, srcSet, srcSetSizes, type = null } = source;
        if (!srcSet) return null;
        return (
          <source
            type={type}
            key={index}
            media={media}
            srcSet={srcSet}
            sizes={srcSetSizes}
          />
        );
      })}
      <img
        ref={imgRef}
        {...imgProps}
        {...restProps}
        itemProp="image"
        width={hasAspectRatio ? undefined : width}
        height={hasAspectRatio ? undefined : "auto"}
      />
      <meta itemProp="url" content={src} />
      <meta itemProp="width" content={width} />
      <meta itemProp="height" content={height} />
    </picture>
  ) : (
    <>
      <img
        ref={imgRef}
        width={hasAspectRatio ? undefined : width}
        height={hasAspectRatio ? undefined : "auto"}
        {...imgProps}
        {...restProps}
      />
      <meta itemProp="url" content={src} />
      <meta itemProp="width" content={width} />
      <meta itemProp="height" content={height} />
    </>
  );

  const containerStyle = {
    backgroundColor: placeholdercolor,
    borderRadius: "10px",
    ...(hasAspectRatio && {
      aspectRatio: `${numericWidth} / ${numericHeight}`,
      overflow: "hidden",
      width: "100%",
    }),
  };

  return (
    <div
      className={classnames("lazy-container", {
        "lazy-container--constrained": hasAspectRatio,
      })}
      style={containerStyle}>
      {image}
    </div>
  );
};

PictureElement.propTypes = {
  altText: PropTypes.string,
  className: PropTypes.string,
  fallbackSrc: PropTypes.string,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  lazy: PropTypes.bool,
  placeholdercolor: PropTypes.string,
  src: PropTypes.string.isRequired,
  srcset: PropTypes.string,
  style: PropTypes.object,
  title: PropTypes.string,
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  sources: PropTypes.array,
  slideNum: PropTypes.number,
  contentElements: PropTypes.array,
};

export default PictureElement;
