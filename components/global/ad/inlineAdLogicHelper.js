module.exports = {
  isValidPlacement: (type, alignment) => {
    const restrictedElements = [
      "header",
      "oembed_response",
      "interstitial_link",
      "code",
      "numeric_rating",
      "correction",
      "raw_html"
    ];
    const centerRestrictedElements = [
      "image",
      "gallery",
      "raw_html",
      "table",
      "quote"
    ];
    const restrictedAlignments = ["left", "right"];

    return (
      restrictedElements.indexOf(type) === -1 &&
      (centerRestrictedElements.indexOf(type) === -1 ||
        (centerRestrictedElements.indexOf(type) !== -1 &&
          restrictedAlignments.indexOf(alignment || "null") === -1))
    );
  },
  invalidNextElementForPlacement: type => {
    const invalidElements = ["raw_html"]; // we may wish to add other items, such as oembed or image, to this array in the future
    return invalidElements.indexOf(type) === -1;
  }
};
