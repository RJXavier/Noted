// The picture library: Microsoft Fluent Emoji 3D (MIT, licence in public/pictures/LICENSE.txt).
// Ids travel inside note links, so never rename or remove one.

export type Category = "love" | "party" | "garden" | "cozy" | "sky" | "animals" | "food" | "away" | "season";
export type Sticker = { id: string; label: string; cat: Category };

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "love", label: "Love" },
  { id: "party", label: "Party" },
  { id: "garden", label: "Garden" },
  { id: "cozy", label: "Cozy" },
  { id: "animals", label: "Animals" },
  { id: "food", label: "Food" },
  { id: "sky", label: "Sky" },
  { id: "away", label: "Away" },
  { id: "season", label: "Seasons" },
];

export const STICKERS: Sticker[] = [
  { id: "heart", label: "Heart", cat: "love" },
  { id: "two-hearts", label: "Two hearts", cat: "love" },
  { id: "love-letter", label: "Love letter", cat: "love" },
  { id: "rose", label: "Rose", cat: "love" },
  { id: "ring", label: "Ring", cat: "love" },
  { id: "hug", label: "Hug", cat: "love" },

  { id: "balloon", label: "Balloon", cat: "party" },
  { id: "cake", label: "Cake", cat: "party" },
  { id: "gift", label: "Gift", cat: "party" },
  { id: "party-hat", label: "Party popper", cat: "party" },
  { id: "confetti", label: "Confetti", cat: "party" },
  { id: "sparkle", label: "Sparkles", cat: "party" },

  { id: "sunflower", label: "Sunflower", cat: "garden" },
  { id: "daisy", label: "Daisy", cat: "garden" },
  { id: "tulip", label: "Tulip", cat: "garden" },
  { id: "leaf", label: "Leafy sprig", cat: "garden" },
  { id: "strawberry", label: "Strawberry", cat: "garden" },
  { id: "bee", label: "Bee", cat: "garden" },

  { id: "coffee", label: "Coffee", cat: "cozy" },
  { id: "teapot", label: "Teapot", cat: "cozy" },
  { id: "cat", label: "Cat", cat: "cozy" },
  { id: "dog", label: "Dog", cat: "cozy" },
  { id: "cookie", label: "Cookie", cat: "cozy" },
  { id: "house", label: "Home", cat: "cozy" },

  { id: "sun", label: "Sun", cat: "sky" },
  { id: "moon", label: "Moon", cat: "sky" },
  { id: "rainbow", label: "Rainbow", cat: "sky" },
  { id: "cloud", label: "Cloud", cat: "sky" },
  { id: "star", label: "Star", cat: "sky" },
  { id: "plane", label: "Airplane", cat: "sky" },

  { id: "heart-arrow", label: "Heart and arrow", cat: "love" },
  { id: "kiss", label: "Kiss", cat: "love" },
  { id: "teddy", label: "Teddy", cat: "love" },
  { id: "bouquet", label: "Bouquet", cat: "love" },
  { id: "growing-heart", label: "Growing heart", cat: "love" },
  { id: "dove", label: "Dove", cat: "love" },

  { id: "cheers", label: "Cheers", cat: "party" },
  { id: "fizz", label: "Bubbly", cat: "party" },
  { id: "trophy", label: "Trophy", cat: "party" },
  { id: "crown", label: "Crown", cat: "party" },
  { id: "cupcake", label: "Cupcake", cat: "party" },
  { id: "guitar", label: "Guitar", cat: "party" },
  { id: "music", label: "Music notes", cat: "party" },
  { id: "fireworks", label: "Fireworks", cat: "party" },

  { id: "hibiscus", label: "Hibiscus", cat: "garden" },
  { id: "mushroom", label: "Mushroom", cat: "garden" },
  { id: "clover", label: "Lucky clover", cat: "garden" },
  { id: "cactus", label: "Cactus", cat: "garden" },
  { id: "butterfly", label: "Butterfly", cat: "garden" },
  { id: "plant", label: "Pot plant", cat: "garden" },
  { id: "maple", label: "Maple", cat: "garden" },
  { id: "ladybird", label: "Ladybird", cat: "garden" },

  { id: "books", label: "Books", cat: "cozy" },
  { id: "candle", label: "Candle", cat: "cozy" },
  { id: "mittens", label: "Mittens", cat: "cozy" },
  { id: "yarn", label: "Yarn", cat: "cozy" },

  { id: "rabbit", label: "Rabbit", cat: "animals" },
  { id: "bear", label: "Bear", cat: "animals" },
  { id: "fox", label: "Fox", cat: "animals" },
  { id: "penguin", label: "Penguin", cat: "animals" },
  { id: "hedgehog", label: "Hedgehog", cat: "animals" },
  { id: "owl", label: "Owl", cat: "animals" },
  { id: "whale", label: "Whale", cat: "animals" },
  { id: "turtle", label: "Turtle", cat: "animals" },
  { id: "panda", label: "Panda", cat: "animals" },
  { id: "unicorn", label: "Unicorn", cat: "animals" },
  { id: "octopus", label: "Octopus", cat: "animals" },
  { id: "chick", label: "Chick", cat: "animals" },

  { id: "cherries", label: "Cherries", cat: "food" },
  { id: "lemon", label: "Lemon", cat: "food" },
  { id: "avocado", label: "Avocado", cat: "food" },
  { id: "pizza", label: "Pizza", cat: "food" },
  { id: "doughnut", label: "Doughnut", cat: "food" },
  { id: "ice-cream", label: "Ice cream", cat: "food" },
  { id: "croissant", label: "Croissant", cat: "food" },
  { id: "pancakes", label: "Pancakes", cat: "food" },
  { id: "watermelon", label: "Watermelon", cat: "food" },
  { id: "bubble-tea", label: "Bubble tea", cat: "food" },
  { id: "noodles", label: "Noodle bowl", cat: "food" },
  { id: "pineapple", label: "Pineapple", cat: "food" },

  { id: "rocket", label: "Rocket", cat: "away" },
  { id: "sailboat", label: "Sailboat", cat: "away" },
  { id: "camera", label: "Camera", cat: "away" },
  { id: "globe", label: "Globe", cat: "away" },
  { id: "mountain", label: "Mountain", cat: "away" },
  { id: "shell", label: "Seashell", cat: "away" },
  { id: "tent", label: "Tent", cat: "away" },
  { id: "bicycle", label: "Bicycle", cat: "away" },
  { id: "compass", label: "Compass", cat: "away" },

  { id: "snowflake", label: "Snowflake", cat: "season" },
  { id: "snowman", label: "Snowman", cat: "season" },
  { id: "tree", label: "Festive tree", cat: "season" },
  { id: "pumpkin", label: "Pumpkin lantern", cat: "season" },
  { id: "umbrella", label: "Rainy umbrella", cat: "season" },
  { id: "egg", label: "Egg", cat: "season" },
];

const BY_ID = new Map(STICKERS.map((x) => [x.id, x]));
export const getSticker = (id: string) => BY_ID.get(id);
export const isSticker = (id: string) => BY_ID.has(id);
export const stickerUrl = (id: string) => `/pictures/${id}.webp`;
// dot plate for one ink: "a" is the bright layer, "b" the dark one
export const plateUrl = (id: string, ink: "a" | "b", dots: string) => `/print/${id}-${ink}-${dots}.webp`;
