import imageSizes from "./resizer-sizes";

export const fallback = {
  ...imageSizes.smartnews400x400,
  ...imageSizes.image1x1ratio,
  ...imageSizes.image4x3ratio,
  ...imageSizes.image16x9ratio
};

const resizerSets = {};

export default resizerSets;
