const smartnews400x400 = {
  smartnews_400x400: {
    width: 400,
    height: 400
  }
};

// Read more about JSON-LD Schema NewsArticle image aspect ratios here:
// https://developers.google.com/search/docs/advanced/structured-data/article#article-types

// For use in JSON-LD Schema NewsArticle image preview.
const image1x1ratio = {
  image1x1ratio: {
    width: 1200,
    height: 1200
  }
};

// For use in JSON-LD Schema NewsArticle image preview.
const image4x3ratio = {
  image4x3ratio: {
    width: 1200,
    height: 900
  }
};

// For use in JSON-LD Schema NewsArticle image preview.
// Facebook post preview
// Twitter post preview
const image16x9ratio = {
  image16x9ratio: {
    width: 1200,
    height: 675
  }
};

const image9x16ratio = {
  image9x16ratio: {
    width: 675,
    height: 1200
  }
};

const imageSizes = {
  smartnews400x400,
  image1x1ratio,
  image4x3ratio,
  image16x9ratio,
  image9x16ratio
};

export default imageSizes;
