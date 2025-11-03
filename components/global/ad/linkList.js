import React from "react";
import PropTypes from "prop-types";
import { notLodashGet } from "../../../helpers/utils";

const LinkList = props => {
  const { element } = props;
  const header = notLodashGet(element, "title", "Related links:");
  const items = notLodashGet(element, "items", []);
  const count = items.length;
  const alignment = notLodashGet(element, "alignment", []);

  const listItems = items.map((element, index) => {
    const link = notLodashGet(element, "url", null);
    const id = notLodashGet(element, "_id");
    const title = notLodashGet(element, "content");
    if (link) {
      return (
        <React.Fragment>
          <li key={id} className="article__body-linklist__item">
            <div className="article__body-linklist__title">
              <a href={link}>{title}</a>
            </div>
          </li>
        </React.Fragment>
      );
    }
    return (
      <React.Fragment>
        <li key={id} className="article__body-linklist__item">
          <div className="article__body-linklist__title">{title}</div>
        </li>
      </React.Fragment>
    );
  });
  return (
    <div className="linklist">
      <div className="article__body-linklist__header">{header}</div>
      <ul className={`article__body-linklist__list list-count-${count}`}>
        {listItems}
      </ul>
    </div>
  );
};

LinkList.propTypes = {
  element: PropTypes.object
};

export default LinkList;
