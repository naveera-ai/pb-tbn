import React from "react";
import Blog from "../../../resources/images/blog.svg";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import "./default.scss";

const sectionedContent = [
  {
    featured: {
      title:
        "Music Scene: Upcoming concerts and musical performances around Tampa Bay",
      image: Blog,
      description:
        "Those who listened to Biden's addresses could feel he was having a challenging time...",
      category: "Music",
      date: "Today",
    },
    articles: [
      {
        title:
          "Music Scene: Upcoming concerts and musical performances around Tampa Bay",
        category: "Music",
        date: "Today",
      },
      {
        title: "Summer Nights returns to Busch Gardens Tampa Bay",
        category: "Entertainment",
        date: "Yesterday",
      },
      {
        title:
          "Under the influence: Morean Arts Center show uncovers artists’ sources of inspiration",
        category: "Entertainment",
        date: "Yesterday",
      },
      {
        title: "Music Scene: Upcoming concerts and other musical performances",
        category: "Arts",
        date: "Yesterday",
      },
    ],
  },
];

const Categories = ({ customFields }) => {
  const truncateByWords = (text, wordLimit) => {
    const words = text.split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : text;
  };
  return (
    <div className="beacon-article-blogs">
      {sectionedContent.map((section, i) => (
        <div key={i} className="section">
          <div className="tbn-section-content row">
            {/* Featured Article */}
            <div className="col-xs-12 col-md-6 tbn-featured-article">
              <img
                src={section.featured.image}
                alt={section.featured.title}
                className="tbn-featured-article-img"
              />
              <h3 className="tbn-featured-article-header">
                {truncateByWords(section.featured.title, 9)}
              </h3>
              <p className="tbn-featured-article-description">
                {truncateByWords(section.featured.description, 15)}
              </p>
              <span className="tbn-featured-article-meta">
                {section.featured.category} | {section.featured.date}
              </span>
            </div>
            {/* Side List */}
            <div className="col-xs-12 col-md-6 tbn-featured-article">
              <ul className="tbn-side-articles">
                {section.articles.map((article, idx) => (
                  <li key={idx}>
                    <p className="tbn-featured-article-header">
                      <b> {truncateByWords(article.title, 9)}</b>
                    </p>
                    <span className="tbn-featured-article-meta">
                      {article.category} | {article.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Categories.propTypes = {
//   customFields: PropTypes.shape({
//     contentSource: PropTypes.contentConfig(["ans-feed", "ans-feed-custom"]).tag(
//       {
//         label: "Content Source",
//       }
//     ),
//     newsHeader: PropTypes.string.tag({
//       label: "Heading Text",
//       defaultValue: "Pinellas",
//       group: "Heading",
//     }),
//     newsUrl: PropTypes.string.tag({
//       label: "News URL",
//       defaultValue: "newsUrl",
//       group: "newsUrl",
//     }),
//   }),
// };

Categories.label = "Categories";

export default Consumer(Categories);
