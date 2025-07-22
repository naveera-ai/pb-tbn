import "../../../../resources/font/font-awesome.min.css";
import "../../../../resources/font/font.css";
import "../../../../resources/css/bootstrap.min.css";
import "../../../../resources/css/style.css";
import "../../../../resources/css/jquery.bxslider.css";
import "../../../../resources/css/responsive.css";
import Img1 from "../../../../resources/images/1.jpg";
import ImgSingleFeatured from "../../../../resources/images/single_featured.png";
import { useContent } from "fusion:content";
import { useEffect, useState } from "react";
import "./styles.scss"

const MainContent = () => {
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
        <>
          <img
            src={articles[0]?.promo_items?.basic?.url || Img1}
            alt=""
            title="Slider caption text"
            className="home-banner-image"
          />
          <h2 className="home-title">
            {articles[0]?.headlines?.basic || "Default Title"}
          </h2>
          <p className="home-summary">
            {articles[0]?.subheadlines?.basic || "Default Summary"}
          </p>
          <div className="content_area">
            <div className="main_content floatleft">
              <div className="left_coloum floatleft">
                <div className="single_left_coloum_wrapper">
                  <h2 className="title">from around the world</h2>
                  <a className="more" href="#">
                    more
                  </a>
                  {articles.slice(1).map((article) => (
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
              {/* <div className="right_coloum floatright">
                <div className="single_right_coloum">
                  <h2 className="title">from the desk</h2>
                  <ul>
                    <li>
                      <div className="single_cat_right_content">
                        <h3>
                          Lorem ipsum dolor sit amet conse ctetur adipiscing
                          elit
                        </h3>
                        <p>
                          Nulla quis lorem neque, mattis venen atis lectus. In
                          interdum ull amcorper dolor eu mattis.
                        </p>
                        <p className="single_cat_right_content_meta">
                          <a href="#">
                            <span>read more</span>
                          </a>
                          3 hours ago
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="single_cat_right_content">
                        <h3>
                          Lorem ipsum dolor sit amet conse ctetur adipiscing
                          elit
                        </h3>
                        <p>
                          Nulla quis lorem neque, mattis venen atis lectus. In
                          interdum ull amcorper dolor eu mattis.
                        </p>
                        <p className="single_cat_right_content_meta">
                          <a href="#">
                            <span>read more</span>
                          </a>
                          3 hours ago
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="single_cat_right_content">
                        <h3>
                          Lorem ipsum dolor sit amet conse ctetur adipiscing
                          elit
                        </h3>
                        <p>
                          Nulla quis lorem neque, mattis venen atis lectus. In
                          interdum ull amcorper dolor eu mattis.
                        </p>
                        <p className="single_cat_right_content_meta">
                          <a href="#">
                            <span>read more</span>
                          </a>
                          3 hours ago
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div> */}
            </div>
            {/* <div className="sidebar floatright">
              <div className="single_sidebar">
                <div className="news-letter">
                  <h2>Sign Up for Newsletter</h2>
                  <p>Sign up to receive our free newsletters!</p>
                  <form action="#" method="post">
                    <input type="text" value="Name" id="name" />
                    <input type="text" value="Email Address" id="email" />
                    <input type="submit" value="SUBMIT" id="form-submit" />
                  </form>
                  <p className="news-letter-privacy">
                    We do not spam. We value your privacy!
                  </p>
                </div>
              </div>
              <div className="single_sidebar">
                <div className="popular">
                  <h2 className="title">Popular</h2>
                  <ul>
                    <li>
                      <div className="single_popular">
                        <p>Sept 24th 2045</p>
                        <h3>
                          Lorem ipsum dolor sit amet conse ctetur adipiscing
                          elit
                        </h3>
                      </div>
                    </li>
                    <li>
                      <div className="single_popular">
                        <p>Sept 24th 2045</p>
                        <h3>
                          Lorem ipsum dolor sit amet conse ctetur adipiscing
                          elit
                        </h3>
                      </div>
                    </li>
                    <li>
                      <div className="single_popular">
                        <p>Sept 24th 2045</p>
                        <h3>
                          Lorem ipsum dolor sit amet conse ctetur adipiscing
                          elit
                        </h3>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div> */}
          </div>
          <div>
            <ul>
              {(stories?.content_elements || []).map((story) => (
                <li key={story._id}>
                  <a href={story.website_url}>{story.headline}</a>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default MainContent;