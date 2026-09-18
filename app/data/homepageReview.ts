export type HomepageReview = {
  id: string;
  name: string;
  imageSrc: string;
};

export type HomepageReviewConfig = {
  reviews: HomepageReview[];
};

export const maxHomepageReviews = 10;

export const defaultHomepageReview: HomepageReviewConfig = {
  reviews: [],
};
