import { CONTENT_BASE } from "fusion:environment";
import {
  sectionsIdNestedCondition,
  tagsTextSearchCondition,
  collectionsCondition,
  getFieldsDetails,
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
      sectionsIdNestedCondition(excludeSections, "beacon-media")
    );
  }

  if (includeSections) {
    body.query.bool.must.push(
      sectionsIdNestedCondition(includeSections, "beacon-media")
    );
  }

  if (excludeTags) {
    body.query.bool.must_not.push(tagsTextSearchCondition(excludeTags));
  }

  if (collectionId) {
    body.query.bool.must.push(collectionsCondition(collectionId));
  }

  const fields = getFieldsDetails();

  const encodedBody = encodeURI(JSON.stringify(body));
  const requestUri = `${CONTENT_BASE}/content/v4/search/published?body=${encodedBody}&website=beacon-media&size=${size}&from=${offset}&sort=publish_date:desc&published=true&_sourceInclude=${fields}`;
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
    {
      name: "excludeSections",
      displayName: "excludeSections",
      type: "text",
    },
    {
      name: "includeSections",
      displayName: "includeSections",
      type: "text",
    },
    {
      name: "excludeTags",
      displayName: "excludeTags",
      type: "text",
    },
    {
      name: "includeTags",
      displayName: "includeTags",
      type: "text",
    },
  ],
};
