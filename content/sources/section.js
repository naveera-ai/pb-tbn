/* /content/sources/section.js */

const resolve = ({ website, id }) => {
  return `/site/v3/website/beacon-media/section`;
};

export default {
  resolve,
  params: [
    {
      name: "website",
      displayName: "Website",
      type: "text",
    },
  ],
};
