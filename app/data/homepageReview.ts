export type HomepageReview = {
  id: string;
  name: string;
  rating: number;
  quote: string;
  visible: boolean;
};

export type HomepageReviewConfig = {
  reviews: HomepageReview[];
  imageSrc: string;
  videoSrc: string;
  productName: string;
  productHref: string;
};

export const homepageReviewStorageKey = "teacher-eva-homepage-review";

export const defaultHomepageReview: HomepageReviewConfig = {
  reviews: [],
  imageSrc: "",
  videoSrc: "",
  productName: "",
  productHref: "/products",
};
