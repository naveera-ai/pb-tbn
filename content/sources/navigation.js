import { CONTENT_BASE } from "fusion:environment";

const resolve = (props) => {
  const arcSite = props["arc-site"];
  return `${CONTENT_BASE}/site/v3/navigation/${arcSite}`;
};

export default {
  resolve,
};
