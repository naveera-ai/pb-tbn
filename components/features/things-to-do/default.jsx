import React from "react";
import PropTypes from "prop-types";
import { useFusionContext } from "fusion:context";
import { useContent } from "fusion:content";
import { sections } from "~/config/section-data";
import {
  getImageValues,
  handleRedirect,
  imageSizes,
} from "../../../helpers/utils";
import BasicImageV2 from "../../global/images/basic-image-v2";

const ThingsToDo = ({ customFields = {} }) => {
  const { articles = {} } = customFields;
  const { requestUri, request_path } = useFusionContext();
  const currentPath = (requestUri || request_path || "/").split("?")[0];
  const lastSegment =
    currentPath.replace(/^\/+/, "").split("/").filter(Boolean).pop() || "";

  const isVisible = sections.some(({ url, publication }) =>
    [url, ...(publication?.map((p) => p.url) || [])].some((path) =>
      currentPath.startsWith(path)
    )
  );

  const articleId = articles[lastSegment];

  if (!isVisible || !articleId) return null;

  const query = {
    website_url: articleId,
  };

  const story = useContent({
    source: "content-api",
    query,
  });

  const image = getImageValues(story) || "";

  return (
    <div className="container">
      <div className="row">
        <div className="banner-container col-md-12">
          <BasicImageV2
            displayCaption={false}
            imageSizes={imageSizes}
            imageObject={{ ...image }}
            published={image?.additional_properties?.published}
            publishDate={image?.created_date || image?.last_updated_date}
            onClick={() => handleRedirect(requestUri, story?.canonical_url)}
          />
          <h4>
            <span
              style={{
                fontFamily: '"Owners Black", sans-serif',
                fontWeight: 900,
                fontSize: "20px",
                cursor: "pointer",
              }}
              onClick={() => handleRedirect(requestUri, story?.canonical_url)}>
              {story?.headlines.basic}
            </span>
          </h4>
        </div>
      </div>
    </div>
  );
};

ThingsToDo.label = "Things to Do";

ThingsToDo.propTypes = {
  customFields: PropTypes.shape({
    articles: PropTypes.kvp.tag({
      label: "Things to Do",
      newItemText: "Add Things to Do",
    }),
  }),
};

export default ThingsToDo;
