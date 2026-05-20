/* eslint-disable arrow-body-style */
/* eslint-disable import/extensions */
import React, { useState } from "react";
import PropTypes from "prop-types";
import ReactModal from "react-modal";
import BasicImageV2 from "../images/basic-image-v2";
import galleryElements from "../gallery-elements";
import { notLodashGet } from "../../../helpers/utils";
import "./gallery.scss";

// Inline SVG icons replacing react-icons-kit (incompatible with React 19 — defaultProps removed for function components)
const GalleryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" style={{ verticalAlign: "middle" }}>
    <path d="M416 64H96C60.7 64 32 92.7 32 128v256c0 35.3 28.7 64 64 64h320c35.3 0 64-28.7 64-64V128c0-35.3-28.7-64-64-64zM96 112h320c8.8 0 16 7.2 16 16v159.4l-86.5-86.5c-12.5-12.5-32.8-12.5-45.3 0L192 309.3l-54.6-54.6c-12.5-12.5-32.8-12.5-45.3 0L80 267V128c0-8.8 7.2-16 16-16zm0 288c-8.8 0-16-7.2-16-16v-53.4l73.4-73.4 54.6 54.6c12.5 12.5 32.8 12.5 45.3 0L368 198.6l80 80V384c0 8.8-7.2 16-16 16H96z"/>
  </svg>
);

const CaretRightIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ verticalAlign: "middle" }}>
    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ verticalAlign: "middle" }}>
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
  </svg>
);

const LinkOrModal = (props) => {
  const { modal, children } = props;
  return (
    <div onClick={modal} className="inline-gallery">
      {children}
    </div>
  );
};

LinkOrModal.propTypes = {
  link: PropTypes.string,
  modal: PropTypes.func,
  children: PropTypes.node,
};

const InlineGallery = (props) => {
  const [openModal, setOpenModal] = useState(false);
  const { element } = props;

  // START: Featured image variables
  const imageObject =
    notLodashGet(element, "promo_items.basic") ||
    notLodashGet(element, "promo_items.social");
  const title = notLodashGet(element, "headlines.basic");
  const description = notLodashGet(element, "description.basic");
  const count = notLodashGet(element, "content_elements", []).length;
  // END: Featured image variables

  // START: Gallery modal variables
  const contentElements = notLodashGet(element, "content_elements", []);
  const publishDate = notLodashGet(element, "publish_date");
  const published = notLodashGet(element, "additional_properties.published");
  const subtype = notLodashGet(element, "subtype");
  const link = notLodashGet(element, "canonical_url");
  // END: Gallery modal variables

  const imageSizes = [
    { height: 240, width: 426 },
    { height: 450, width: 800 },
    { isDefault: true, height: 640, width: 1140 },
  ];

  return (
    <>
      <LinkOrModal link={link} modal={() => setOpenModal((toggle) => !toggle)}>
        <div className="inline-gallery__image-container">
          <BasicImageV2
            classnames={"inline-gallery__image"}
            imageSizes={imageSizes}
            imageObject={imageObject}
            publishDate={publishDate}
            published={published}
          />
        </div>
        <div className="overlay" />
        <div className="inline-gallery__content">
          <div className="inline-gallery__count-and-view">
            <div className="inline-gallery__count">
              <GalleryIcon /> {count} images
            </div>
            <div className="inline-gallery__count-and-view-divider">|</div>
            <div className="inline-gallery__view">
              View gallery <CaretRightIcon />
            </div>
          </div>
        </div>
      </LinkOrModal>
      {(title || description) && (
        <div className="inline-gallery__title-and-description">
          {title && (
            <div className="inline-gallery__title">
              <a href={link}>{title}</a>
            </div>
          )}
          {description && (
            <div className="inline-gallery__description">{description}</div>
          )}
        </div>
      )}
      <ReactModal
        isOpen={openModal}
        contentLabel="Weather radar for Tampa Bay"
        shouldCloseOnOverlayClick={true}
        shouldCloseOnEsc={true}
        onRequestClose={() => setOpenModal((toggle) => !toggle)}
        closeTimeoutMS={200}
        className="react-modal radar__modal overflow__y--auto"
        overlayClassName={"react-modal__overlay"}
        ariaHideApp={false}>
        <div className="gallery-modal__header">
          <div className="gallery-modal__count-and-view">
            <span className="gallery-modal__count">
              <GalleryIcon /> {count} images
            </span>
            <span className="gallery-modal__view">
              <a href={link}>
                Go to gallery page{" "}
                <CaretRightIcon />
              </a>
            </span>
          </div>
          <div
            className="gallery-modal__close"
            onClick={() => setOpenModal((toggle) => !toggle)}>
            <CloseIcon />
          </div>
        </div>
        {galleryElements({
          contentElements,
          publishDate,
          subtype,
          adIncrements: 5,
        })}
      </ReactModal>
    </>
  );
};

InlineGallery.propTypes = {
  element: PropTypes.object,
};

export default InlineGallery;
