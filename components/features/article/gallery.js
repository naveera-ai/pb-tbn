/* eslint-disable arrow-body-style */
/* eslint-disable import/extensions */
import React, { useState } from "react";
import PropTypes from "prop-types";
import ReactModal from "react-modal";
import { Icon } from "react-icons-kit";
import { ic_close as iconClose } from "react-icons-kit/md/ic_close";
import { androidArrowDropright as iconCaretRight } from "react-icons-kit/ionicons/androidArrowDropright";
import { images as iconGallery } from "react-icons-kit/ionicons/images";
import BasicImageV2 from "../../global/images/basic-image-v2/";
import galleryElements from "../../global/gallery-elements/";
import { notLodashGet } from "../../../helpers/utils";
import "./gallery.scss";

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
              <Icon icon={iconGallery} fill={null} size="24" /> {count} images
            </div>
            <div className="inline-gallery__count-and-view-divider">|</div>
            <div className="inline-gallery__view">
              View gallery <Icon icon={iconCaretRight} fill={null} size="24" />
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
        ariaHideApp={false}
      >
        <div className="gallery-modal__header">
          <div className="gallery-modal__count-and-view">
            <span className="gallery-modal__count">
              <Icon icon={iconGallery} fill={null} size="24" /> {count} images
            </span>
            <span className="gallery-modal__view">
              <a href={link}>
                Go to gallery page{" "}
                <Icon icon={iconCaretRight} fill={null} size="24" />
              </a>
            </span>
          </div>
          <div
            className="gallery-modal__close"
            onClick={() => setOpenModal((toggle) => !toggle)}
          >
            <Icon icon={iconClose} />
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
