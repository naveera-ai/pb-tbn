/**
 * Information about ad priority
 * The numbers are arbitray, essentially the ads will load by grouping
 * Can you as many groups as you want, but try to stick to the base 3
 * Group 1:
 * Group 2: Will load after group 1 loads
 * */

export const defaultAdPriority = {
  AdditionalLeaderboard: 3,
  AdditionalMediumRectangle: 3,
  AdditionalMediumRectangle2: 3,
  Adhesion: 3,
  BottomLeaderboard: 3,
  BottomMediumRectangle: 3,
  "ContinuousScroll-1": 3,
  "ContinuousScroll-2": 3,
  Pencil: 3,
  PhotoArticleGalleryMediumRectangle: 3,
  PhotoGalleryMediumRectangle: 3,
  SiteSponsorWeather: 1,
  SiteSponsorSearch: 1,
  TopDynamic: 1,
  TopLeaderboard: 3,
  TopMediumRectangle: 1,
  UniqueUnits: 3,
};

const article = {
  AdditionalLeaderboard: 3,
  AdditionalMediumRectangle: 3,
  AdditionalMediumRectangle2: 3,
  Adhesion: 3,
  BottomLeaderboard: 3,
  BottomMediumRectangle: 3,
  "ContinuousScroll-1": 3,
  "ContinuousScroll-2": 3,
  Pencil: 3,
  PhotoArticleGalleryMediumRectangle: 3,
  PhotoGalleryMediumRectangle: 3,
  SiteSponsorWeather: 1,
  SiteSponsorSearch: 1,
  TopDynamic: 1,
  TopLeaderboard: 3,
  TopMediumRectangle: 1,
  UniqueUnits: 3,
};

export const adPriorities = { article, defaultAdPriority };
