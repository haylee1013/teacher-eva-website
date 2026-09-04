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
  reviews: [
    {
      id: "aina-rahman",
      name: "Aina Rahman",
      rating: 5,
      quote:
        "My daughter enjoys matching the word cards before bedtime now. The activities feel playful, but I can see her confidence growing with every page.",
      visible: true,
    },
    {
      id: "mei-ling-tan",
      name: "Mei Ling Tan",
      rating: 5,
      quote:
        "The pictures, sticker cards and writing practice make learning feel calm and doable. We keep coming back to this set after school.",
      visible: true,
    },
    {
      id: "nur-sofia",
      name: "Nur Sofia",
      rating: 5,
      quote:
        "I use this set with small groups in class. The children recognise new Chinese words faster because the pages feel like play.",
      visible: true,
    },
  ],
  imageSrc: "",
  videoSrc: "",
  productName: "Chinese Preschool Literacy Sticker Cards",
  productHref: "/products/chinese-literacy-sticker-cards",
};