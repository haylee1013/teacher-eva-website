export type Product = {
  id: string;
  code: string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  price: number;
  variants?: {
    id: string;
    name: string;
    price: number;
    description?: string;
  }[];
  stockStatus: "in-stock" | "sold-out";
  featuredPosition?: number | null;
  description?: string[];
  included?: {
    title?: string;
    items: string[];
  }[];
  suitableAge?: string;
  language?: string;
  media?: {
    type: "image" | "video";
    title: string;
    description: string;
    src?: string;
  }[];
  reviews?: {
    name: string;
    option?: string;
    rating: number;
    quote: string;
    createdAt: string;
  }[];
  image?: string;
};

export const products: Product[] = [
  {
    id: "prod-chinese-literacy-sticker-cards",
    code: "C001",
    name: "Chinese Preschool Literacy Sticker Cards - 10 Themes / 100 Words",
    slug: "chinese-literacy-sticker-cards",
    category: "Chinese Literacy",
    shortDescription:
      "Interactive Chinese literacy sticker cards with 10 themes, 100 words, reusable writing practice and cute cartoon visuals.",
    price: 58,
    variants: [
      {
        id: "upper-book",
        name: "Upper Book",
        price: 32,
        description: "Numbers, body parts, family, colours and shapes",
      },
      {
        id: "lower-book",
        name: "Lower Book",
        price: 32,
        description: "Animals, food, fruits, school items and transportation",
      },
      {
        id: "full-set",
        name: "Full Set",
        price: 58,
        description: "Upper Book + Lower Book with the full learning package",
      },
    ],
    stockStatus: "in-stock",
    description: [
      "Chinese edition preschool literacy sticker cards for interactive learning of 100 words.",
      "This is not just a readable book. It combines interactive word recognition with reusable wipe-and-write practice, helping children learn through matching, sticking, reading and writing.",
      "The full set includes 10 themes and 100 words. With clear cute cartoon pictures and stickable vocabulary cards, children can build recognition, improve Chinese literacy and grow their reading and learning ability in a joyful way.",
    ],
    included: [
      {
        title: "10 essential preschool themes",
        items: [
          "Upper book: Numbers, body parts, family, colours and shapes",
          "Lower book: Animals, food, fruits, school items and transportation",
        ],
      },
      {
        title: "Package includes",
        items: [
          "A4 learning book size",
          "10 bonus fill-in practice pages",
          "A5 zip file folder",
          "Marker pen for kids",
          "Box packaging",
        ],
      },
    ],
    suitableAge: "Suitable for children aged 4-6",
    language: "Chinese",
    media: [
      {
        type: "image",
        title: "Cover Picture",
        description: "Main cover view for the Chinese literacy sticker card set.",
      },
      {
        type: "image",
        title: "Sticker Cards",
        description: "Show the vocabulary cards and cute learning pictures.",
      },
      {
        type: "image",
        title: "Inside Pages",
        description: "Show the learning themes and activity pages.",
      },
      {
        type: "image",
        title: "Full Package",
        description: "Show the books, folder, marker pen and box.",
      },
      {
        type: "video",
        title: "How It Works",
        description: "A quick look at sticking, matching and reusable writing practice.",
      },
    ],
    reviews: [
      {
        name: "Mei Ling Tan",
        option: "Full Set",
        rating: 5,
        quote:
          "The pictures are cute and clear. My child enjoys matching the word cards, and the wipe-and-write pages make practice easy to repeat.",
        createdAt: "2026-08-02",
      },
      {
        name: "Aina Rahman",
        option: "Upper Book",
        rating: 5,
        quote:
          "My daughter asks for the sticker word cards before bedtime now. The activities feel playful, but I can see her confidence growing with every page.",
        createdAt: "2026-07-18",
      },
      {
        name: "Carmen Au",
        option: "Lower Book",
        rating: 5,
        quote:
          "Good quality materials and very suitable for preschool practice at home. The themes are practical and easy for children to understand.",
        createdAt: "2026-06-29",
      },
    ],
  },
  {
    id: "prod-counting-fun-cards",
    code: "EVA-MTH-002",
    name: "Counting Fun Cards",
    slug: "counting-fun-cards",
    category: "Maths",
    shortDescription:
      "Hands-on number cards for matching, counting and playful maths routines.",
    price: 32,
    stockStatus: "in-stock",
    description: [
      "Counting Fun Cards help young children build number confidence through simple matching, counting and sorting activities.",
      "The activities are designed for short daily practice, so children can learn number order, quantity and basic maths vocabulary without feeling pressured.",
      "Use the cards at home or in class for warm-up games, small-group lessons and playful revision.",
    ],
    included: [
      {
        title: "Learning focus",
        items: [
          "Number recognition and counting practice",
          "Matching quantity to number symbols",
          "Simple sorting and comparison activities",
        ],
      },
      {
        title: "Best for",
        items: [
          "Home learning routines",
          "Preschool classroom activities",
          "Parents and teachers introducing early maths",
        ],
      },
    ],
    suitableAge: "Suitable for children aged 3-6",
    language: "Numbers / English",
    media: [
      {
        type: "image",
        title: "Card Set",
        description: "See the number cards and matching activity pieces.",
      },
      {
        type: "image",
        title: "Counting Play",
        description: "Children can match numbers, count objects and sort cards.",
      },
      {
        type: "video",
        title: "Activity Demo",
        description: "A quick demo of counting and matching practice.",
      },
    ],
    reviews: [
      {
        name: "Nur Aisyah",
        option: "Counting Fun Cards",
        rating: 5,
        quote:
          "The cards make number practice easier because my child can touch, count and match instead of only looking at worksheets.",
        createdAt: "2026-08-06",
      },
      {
        name: "Jason Lee",
        option: "Counting Fun Cards",
        rating: 5,
        quote:
          "Good for quick practice after school. The activities are simple enough to repeat without taking too much time.",
        createdAt: "2026-07-21",
      },
    ],
  },
  {
    id: "prod-creative-story-book",
    code: "EVA-STY-003",
    name: "Creative Story Book",
    slug: "creative-story-book",
    category: "Storytelling",
    shortDescription:
      "A friendly picture prompt book for storytelling, drawing and imagination.",
    price: 36,
    stockStatus: "sold-out",
    description: [
      "Creative Story Book encourages children to speak, imagine, draw and build simple stories from picture prompts.",
      "Each activity helps children practise observation, vocabulary and sequencing in a relaxed way.",
      "It is useful for parent-child reading time, classroom sharing and early writing preparation.",
    ],
    included: [
      {
        title: "Learning focus",
        items: [
          "Picture observation and oral storytelling",
          "Vocabulary building through familiar scenes",
          "Sequencing ideas from beginning to end",
        ],
      },
      {
        title: "Best for",
        items: [
          "Speaking confidence",
          "Creative thinking",
          "Pre-writing and drawing activities",
        ],
      },
    ],
    suitableAge: "Suitable for children aged 4-7",
    language: "English",
    media: [
      {
        type: "image",
        title: "Story Pages",
        description: "Preview the picture prompts and guided story activities.",
      },
      {
        type: "image",
        title: "Drawing Ideas",
        description: "Children can draw, describe and extend each story scene.",
      },
      {
        type: "video",
        title: "Story Demo",
        description: "A quick look at using the book for speaking practice.",
      },
    ],
    reviews: [
      {
        name: "Farah Lim",
        option: "Creative Story Book",
        rating: 5,
        quote:
          "The prompts are friendly and helped my child talk more during reading time. It feels less like homework.",
        createdAt: "2026-07-25",
      },
    ],
  },
  {
    id: "prod-tracing-starter-kit",
    code: "EVA-WRT-004",
    name: "Tracing Starter Kit",
    slug: "tracing-starter-kit",
    category: "Writing",
    shortDescription:
      "Simple line, shape and letter tracing pages for confident pencil control.",
    price: 24,
    stockStatus: "in-stock",
    description: [
      "Tracing Starter Kit supports early pencil control with clear line, shape and letter practice.",
      "The pages are made for steady, repeated practice so children can build hand strength and writing confidence step by step.",
      "It is suitable for quiet table time, homeschool routines and preschool preparation.",
    ],
    included: [
      {
        title: "Learning focus",
        items: [
          "Line tracing and pencil control",
          "Shape recognition and formation",
          "Early letter-writing preparation",
        ],
      },
      {
        title: "Best for",
        items: [
          "Fine motor skill practice",
          "Pre-writing confidence",
          "Short daily handwriting routines",
        ],
      },
    ],
    suitableAge: "Suitable for children aged 3-6",
    language: "English",
    media: [
      {
        type: "image",
        title: "Tracing Pages",
        description: "See the line, shape and letter tracing activities.",
      },
      {
        type: "image",
        title: "Practice Set",
        description: "Simple pages for daily pencil-control practice.",
      },
      {
        type: "video",
        title: "Writing Demo",
        description: "A quick look at tracing and writing practice.",
      },
    ],
    reviews: [
      {
        name: "Siti Hajar",
        option: "Tracing Starter Kit",
        rating: 5,
        quote:
          "The tracing steps are clear and not too crowded. My child can finish a page without getting frustrated.",
        createdAt: "2026-08-10",
      },
    ],
  },
  {
    id: "prod-colour-match-mats",
    code: "EVA-SEN-005",
    name: "Colour Match Mats",
    slug: "colour-match-mats",
    category: "Sensory Play",
    shortDescription:
      "Reusable matching mats that build colour recognition through playful sorting.",
    price: 30,
    stockStatus: "in-stock",
    description: [
      "Colour Match Mats help children recognise colours through hands-on sorting, matching and naming games.",
      "The reusable activity style keeps learning active, making it easier for children to see, touch and practise.",
      "Use the mats for independent play, guided lessons or small-group colour activities.",
    ],
    included: [
      {
        title: "Learning focus",
        items: [
          "Colour recognition and naming",
          "Matching and sorting skills",
          "Visual discrimination and attention",
        ],
      },
      {
        title: "Best for",
        items: [
          "Hands-on sensory play",
          "Home and classroom colour lessons",
          "Early thinking and classification practice",
        ],
      },
    ],
    suitableAge: "Suitable for children aged 2-5",
    language: "English / Visual Learning",
    media: [
      {
        type: "image",
        title: "Colour Mats",
        description: "See the reusable colour sorting mats.",
      },
      {
        type: "image",
        title: "Matching Pieces",
        description: "Children can match colours and sort activity pieces.",
      },
      {
        type: "video",
        title: "Sorting Demo",
        description: "A quick look at colour matching through play.",
      },
    ],
    reviews: [
      {
        name: "Elaine Wong",
        option: "Colour Match Mats",
        rating: 5,
        quote:
          "The colours are easy to explain and the matching activity keeps my child focused longer than normal flashcards.",
        createdAt: "2026-08-01",
      },
    ],
  },
  {
    id: "prod-rhyme-time-cards",
    code: "EVA-PHN-006",
    name: "Rhyme Time Cards",
    slug: "rhyme-time-cards",
    category: "Phonics",
    shortDescription:
      "Easy rhyme cards for sound awareness, vocabulary growth and speaking practice.",
    price: 26,
    stockStatus: "sold-out",
    description: [
      "Rhyme Time Cards introduce early sound awareness through simple rhyming pairs and speaking games.",
      "Children practise listening carefully, saying words aloud and noticing similar ending sounds.",
      "The cards are useful for phonics warm-ups, vocabulary revision and parent-child reading games.",
    ],
    included: [
      {
        title: "Learning focus",
        items: [
          "Rhyming words and sound awareness",
          "Vocabulary growth through picture prompts",
          "Speaking and listening confidence",
        ],
      },
      {
        title: "Best for",
        items: [
          "Early phonics preparation",
          "Small-group classroom games",
          "Home reading support",
        ],
      },
    ],
    suitableAge: "Suitable for children aged 4-6",
    language: "English",
    media: [
      {
        type: "image",
        title: "Rhyme Cards",
        description: "Preview the rhyme cards and picture prompts.",
      },
      {
        type: "image",
        title: "Sound Practice",
        description: "Children can match rhyming words and say them aloud.",
      },
      {
        type: "video",
        title: "Rhyme Demo",
        description: "A quick look at rhyme matching and speaking practice.",
      },
    ],
    reviews: [
      {
        name: "Michelle Tan",
        option: "Rhyme Time Cards",
        rating: 5,
        quote:
          "The picture prompts make it easier for my son to hear the rhyming sounds and remember new words.",
        createdAt: "2026-07-12",
      },
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-MY", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export function formatProductPrice(product: Product) {
  const prices =
    product.variants && product.variants.length > 0
      ? product.variants.map((variant) => variant.price)
      : [product.price];
  const lowestPrice = Math.min(...prices);
  const highestPrice = Math.max(...prices);

  if (lowestPrice === highestPrice) {
    return `RM ${formatPrice(lowestPrice)}`;
  }

  return `RM ${formatPrice(lowestPrice)} ~ RM ${formatPrice(highestPrice)}`;
}

export function formatLowestProductPrice(product: Product) {
  const prices =
    product.variants && product.variants.length > 0
      ? product.variants.map((variant) => variant.price)
      : [product.price];

  return `RM ${formatPrice(Math.min(...prices))}`;
}
