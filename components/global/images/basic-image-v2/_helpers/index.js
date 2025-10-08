const friendlyURL = (a) => {
  if (!a || a === "" || typeof a !== "string") {
    return null;
  }
  let done = false;
  return a
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .split("-")
    .reduce((b, c) => {
      if (b.length + c.length > 40) {
        done = true;
      }
      if (done) {
        return b;
      }
      const d = b.length > 0 ? `${b}-${c}` : c;
      return d;
    }, "");
};

export default friendlyURL;
