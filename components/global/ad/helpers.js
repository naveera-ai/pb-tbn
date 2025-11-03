import { oneOf, shape, string } from "prop-types";
import { DOMAIN_NAME } from "fusion:environment";

export const alignmentPropType = oneOf(["center", "left", "right"]);

export const alignmentClassesPropType = shape({
  center: string,
  left: string,
  right: string,
});

export function getAlignmentClassName(classes, alignment) {
  if (!(alignment in classes)) {
    return null;
  }

  return classes[alignment];
}

// This function automatically links topic pages if topic is mentioned in the first paragraph of the article
export const linkTopicPages = (topicPages, articleBody, tags) => {
  const children = Array.from(articleBody.current.lastChild.childNodes);
  const firstParagraph = children[0];

  if (topicPages == null || tags == null) {
    return null;
  }

  // Get article tag slugs
  const articleTagSlugs = tags.map((tag) => {
    return tag.text;
  });

  Object.entries(topicPages).forEach(([key, link]) => {
    let finalKey = key;
    // There will probably be more of these but this is the one
    // that's causing problems today: Composer replaces a regular
    // apostrophe with a "Smart Quote" style one, but that doesn't
    // happen when setting up tags.
    finalKey = finalKey.replaceAll("'", "’");
    // If article tags do not include the topic page key, do nothing;
    if (articleTagSlugs.indexOf(key) === -1) {
      return null;
    } else if (firstParagraph && firstParagraph.innerHTML.includes(finalKey)) {
      firstParagraph.innerHTML = firstParagraph.innerHTML.replace(
        finalKey,
        `<a href="${DOMAIN_NAME}${link}">${finalKey}</a>`,
      );
    } // If there's no match, do nothing and check for the next topic
  });
};
