import React from "react";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import PropTypes from "prop-types";
import ArrowRight from "../../../resources/icons/ArrowRightIcon";
import layouts from "../../../components/features/story/layouts.json";
import { truncateByCharacters } from "../../../helpers/utils";
import "./default.scss";

const sections = [
  {
    title: "Belleair & Largo",
    seeAllLink: "#",
    items: [
      {
        headline:
          "Ranchero Village, Bay Ranch residents assess damage after tornado",
        category: "Business",
        time: "Today",
      },
      {
        headline:
          "Wednesday night tornado confirmed, damaged up to 65 homes in Largo",
        category: "Business",
        time: "Yesterday",
      },
      {
        headline:
          "Largo High sprinter Laiana McClinton on the fast track to success",
        category: "Health",
        time: "Yesterday",
      },
      {
        headline: "Largo to celebrate Southwest Rec Complex pool reopening",
        category: "Technology",
        time: "One week ago",
      },
    ],
  },
  {
    title: "St. Petersburg",
    seeAllLink: "#",
    items: [
      {
        headline: "Franco avoids prison but is sentenced to a life of infamy",
        category: "Business",
        time: "Today",
      },
      {
        headline:
          "St. Petersburg’s tallest tower will be the new HQ for this local business",
        category: "Business",
        time: "Yesterday",
      },
      {
        headline:
          "$4.8 million renovation planned for St. Petersburg’s Manhattan Casino",
        category: "Health",
        time: "Yesterday",
      },
      {
        headline: "Rare guitars find home at St. Petersburg vintage shop",
        category: "Technology",
        time: "One week ago",
      },
    ],
  },
];

const CountyPublicationsBlog = ({ customFields }) => {
  const { contentSource, size, offset, sectionId, layout } = customFields;

  const story = useContent({
    source: contentSource,
    query: {
      // section: sectionId,
      size: size,
      offset: offset,
      layout: layout,
    },
  });

  const currentUrl = window.location.href;
  const match = currentUrl.match(/\/pf\/([^/]+)/);
  console.log("CurrentUrl", match ? match[1] : null);

  return (
    <div className="beacon-article-blogs beacon-county-publication-blogs">
      <div className="container">
        {sections.map((section, sectionIndex) => (
          <div className="tbn-county-section" key={sectionIndex}>
            {/* Section Header */}
            <div className="row tbn-section-header d-flex align-center flex-wrap">
              <div className="col-xs-8 col-md-9 col-lg-10">
                <h2 className="tbn-county-publication-header">
                  {section.title}
                </h2>
              </div>
              <div className="col-xs-4 col-md-3 col-lg-2 tbn-text-end">
                <a
                  href={section.seeAllLink}
                  className="tbn-county-see-all common-description d-flex align-center gap justify-end "
                >
                  See all <ArrowRight />
                </a>
              </div>
              <div className="col-xs-12 col-md-12 col-lg-12 ">
                <div>
                  <div className="divider-icon w-100"></div>
                </div>
              </div>
            </div>

            {/* Section Items */}
            <div className="tbn-section-content row">
              {section.items.map((item, index) => (
                <div
                  className={`${layouts[layout].classes} tbn-featured-article`}
                  key={index}
                >
                  <div className="tbn-county-card">
                    <p className="tbn-featured-article-header">
                      {truncateByCharacters(item.headline, 60)}
                    </p>
                    <span className="tbn-featured-article-meta flex-wrap margin-top ">
                      <p>{item.category}</p>|<p>{item.time}</p>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

CountyPublicationsBlog.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.select(["county-publications-blog"]).tag({
      label: "Content Source",
    }),
    layout: PropTypes.select(Object.keys(layouts)).tag({
      label: "Layout",
      defaultValue: Object.keys(layouts)[0],
    }),
    // sectionId: PropTypes.string.tag({
    //   label: "Section ID",
    // }).isRequired,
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
