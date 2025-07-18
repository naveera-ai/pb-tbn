import PropTypes from "prop-types";
import { useContent } from "fusion:content";
import "./style.scss";

const Card = (props) => {
  const story = useContent({
    source: "story",
    query: {
      website: "tbn-weekly",
      website_url: "/2025/07/08/how-tbn-can-be-used/",
    },
  });

  console.log("Card story", story);

  return story ? (
    <article className="card">
      <div className="card-body">
        <h2 className="card-title">{story?.headlines?.basic}</h2>
        {story.content_elements?.map((element, elementIndex) => {
          if (element.type === "raw_html") {
            // Remove inline img tag if they exist, we are using featured instead
            const sanitizedContent = element.content.replace(
              /<img[^>]*>/gi,
              ""
            );
            return (
              <h5
                className="card-text"
                key={`content-element-${elementIndex}`}
                dangerouslySetInnerHTML={{
                  __html: sanitizedContent,
                }}
              />
            );
          } else if (element.type === "text") {
            return (
              <p key={`content-element-${elementIndex}`}>{element.content}</p>
            );
          }
        })}
        <h5
          className="card-text"
          dangerouslySetInnerHTML={{
            __html: story?.content_elements[0]?.content,
          }}
        />
      </div>
    </article>
  ) : null;
};

export default Card;
