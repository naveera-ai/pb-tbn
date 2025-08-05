import { CONTENT_BASE } from "fusion:environment";
import {
  sectionsIdNestedCondition,
  tagsTextSearchCondition,
  collectionsCondition,
} from "../../helpers/utils";

const resolve = (query) => {
  const {
    size,
    offset,
    excludeSections,
    includeSections,
    excludeTags,
    collectionId,
  } = query;
  const body = {
    query: {
      bool: {
        must: [],
        must_not: [],
      },
    },
  };

  // Conditionals
  if (excludeSections) {
    body.query.bool.must_not.push(
      sectionsIdNestedCondition(excludeSections, website)
    );
  }

  if (includeSections) {
    body.query.bool.must.push(
      sectionsIdNestedCondition(includeSections, website)
    );
  }

  if (excludeTags) {
    body.query.bool.must_not.push(tagsTextSearchCondition(excludeTags));
  }

  if (collectionId) {
    body.query.bool.must.push(collectionsCondition(collectionId));
  }

  const encodedBody = encodeURI(JSON.stringify(body));
  const requestUri = `${CONTENT_BASE}/content/v4/search/published?body=${encodedBody}&website=beacon-media&size=${size}&from=${offset}&sort=display_date:desc&published=true`;
  return `${requestUri}`;
};

export default {
  resolve,
  params: [
    {
      name: "size",
      displayName: "Size",
      type: "number",
    },
    {
      name: "offset",
      displayName: "Offset",
      type: "number",
    },
  ],
};
