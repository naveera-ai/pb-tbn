import React from "react";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";
import ArrowRight from "../../../resources/icons/ArrowRightIcon";
import layouts from "../../../components/features/story/layouts.json";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  generatePath,
  getPathName,
  truncateByCharacters,
} from "../../../helpers/utils";
import { sections } from "~/config/section-data";
import "./default.scss";

const CountyPublicationsBlog = ({ customFields }) => {
  const { contentSource, size, offset, layout } = customFields;

  const { requestUri } = useFusionContext();
  const path = getPathName(requestUri);
  const sectionData = sections.find((item) => item.url === `/${path}`);
  const stories = (sectionData?.publication || []).map((pub) =>
    useContent({
      source: contentSource,
      query: {
        section: pub.url,
        size,
        offset,
      },
    })
  );

  const pageDetails =
    sectionData?.publication.map((value, idx) => ({
      name: value.name,
      seeAllLink: value.url,
      story: stories[idx],
    })) || [];

  return (
    <div className=" beacon-county-publication-blogs">
      <div className="container">
        {pageDetails.map((section, sectionIndex) => (
          <div
            className="tbn-county-section margin-bottom-lg "
            key={sectionIndex}
          >
            {section?.story?.content_elements.length > 0 && (
              <div className="row tbn-section-header d-flex align-center flex-wrap">
                <div className="col-xs-8 col-md-9 col-lg-10">
                  <h2 className="tbn-county-publication-header">
                    {section.name}
                  </h2>
                </div>
                <div className="col-xs-4 col-md-3 col-lg-2 tbn-text-end">
                  <a
                    href={generatePath(section.seeAllLink)}
                    className="tbn-county-see-all common-description d-flex align-center gap justify-end no-wrap"
                  >
                    See all <ArrowRight />
                  </a>
                </div>
                <div className="col-xs-12">
                  <div>
                    <div className="divider-icon w-100"></div>
                  </div>
                </div>
              </div>
            )}

            <div className="tbn-section-content row">
              {section.story?.content_elements?.map((item, index) => (
                <div
                  className={`${layouts[layout].classes} tbn-featured-article`}
                  key={index}
                >
                  <div className="news-section">
                    <h4>{truncateByCharacters(item?.headlines?.basic, 70)}</h4>
                    <div className="banner-news-details">
                      <p>{findParent(item)}</p>|<p>{findCategory(item)}</p>|
                      <p>
                        {formatToDayLabel(
                          item?.first_publish_date || item?.display_date
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              )) || null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

CountyPublicationsBlog.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.select([
      "county-publications-blog",
      "collections",
      "stories-by-section",
    ]).tag({
      label: "Content Source",
    }),
    layout: PropTypes.select(Object.keys(layouts)).tag({
      label: "Layout",
      defaultValue: Object.keys(layouts)[0],
    }),
    size: PropTypes.string.tag({
      label: "Size",
    }).isRequired,
    offset: PropTypes.string.tag({
      label: "Offset",
    }).isRequired,
  }),
};

CountyPublicationsBlog.label = "CountyPublicationsBlog";

export default Consumer(CountyPublicationsBlog);
