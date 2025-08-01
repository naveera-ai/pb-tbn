export const formatToDayLabel = (isoDate) => {
  const date = new Date(isoDate);
  const today = new Date();

  // Normalize time (ignore hours/minutes/seconds)
  date.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  // Calculate difference in days
  const msInOneDay = 1000 * 60 * 60 * 24;
  const diffInDays = Math.round((today - date) / msInOneDay);

  if (diffInDays === 0) return "Today";
  if (diffInDays === 1) return "Yesterday";
  if (diffInDays === 7) return "One week ago";
  if (diffInDays > 1 && diffInDays < 7) return `${diffInDays} days ago`;

  return date.toLocaleDateString("en-US", { weekday: "long" });
};

export const author = (data) => {
  return data?.content_elements[0]?.credits?.by
    ?.map((author) => author?.additional_properties?.original?.byline)
    .filter(Boolean);
};

export const truncateByWords = (text, wordLimit) => {
  const words = text.split(" ");
  return words.length > wordLimit
    ? words.slice(0, wordLimit).join(" ") + "..."
    : text;
};
