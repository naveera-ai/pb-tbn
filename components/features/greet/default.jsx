import "../../../resources/font/font-awesome.min.css";
import "../../../resources/font/font.css";
import "../../../resources/css/bootstrap.min.css";
import "../../../resources/css/style.css";
import "../../../resources/css/jquery.bxslider.css";
import "../../../resources/css/responsive.css";
import { useContent } from "fusion:content";
import { useEffect, useState } from "react";
import "./style.scss";

const Greet = () => {
  const [articles, setArticles] = useState([]);
  const getWebsite = () => {
    const pathname = window.location.pathname;
    if (pathname.includes("tbnweekly")) return "tbn-weekly";
    if (pathname.includes("suncoast")) return "sun-coast";
    return "tbn-weekly";
  };
  const stories = useContent({
    source: "collections",
    query: {
      size: 10,
      offset: 0,
      website: getWebsite(),
    },
  });

  useEffect(() => {
    if (stories?.content_elements) {
      setArticles((prevArticles) => [
        ...prevArticles,
        ...stories.content_elements,
      ]);
    }
  }, [stories]);

  return (
    <div className="content_area home_page">
      {articles.length > 0 && (
        <div className="content_area">
          <div className="main_content">
            <div className="left_coloums">
              <div className="single_left_coloum_wrapper">
                <h2 className="title">from around the world</h2>
                <a className="more" href="#">
                  more
                </a>
                {articles.map((article) => (
                  <div className="single_left_coloum floatleft">
                    <img src={article?.promo_items?.basic?.url} alt="" />
                    <h3>{article?.headlines?.basic}</h3>
                    <p>{article?.subheadlines?.basic}</p>
                    <a className="readmore" href="#">
                      read more
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Greet;
