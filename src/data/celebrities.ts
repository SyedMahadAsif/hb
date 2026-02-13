// data/celebrities.ts
export const celebrities = [
  {
    id: 1,
    name: "Rihanna",
    handle: "@badgalriri",
    date: "August 11, 2025",
    image: "https://placehold.co/600x800?text=Rihanna+Photo",
    description: "Rihanna loves bold and playful scents. She favors musky, sweet, and floral perfumes with a hint of gourmand notes.",
    stats: {
      perfumesOwned: 3,
      favoriteNotes: "Musky, Sweet, Floral",
      signatureScent: "Kilian Love, Don't Be Shy",
    },
    perfumes: [
      { name: "Kilian Love, Don't Be Shy", brand: "By Kilian", price: "$360", image: "https://placehold.co/100x100?text=Kilian" },
      { name: "Fenty EDP", brand: "Fenty Beauty", price: "$140", image: "https://placehold.co/100x100?text=Fenty" },
      { name: "Gypsy Water", brand: "Byredo", price: "$205", image: "https://placehold.co/100x100?text=Byredo" },
    ],
  },
  {
    id: 2,
    name: "David Beckham",
    handle: "@davidbeckham",
    date: "August 10, 2025",
    description: "David prefers refined and masculine scents. He leans towards woody, smoky, and aromatic perfumes.",
    stats: {
      perfumesOwned: 3,
      favoriteNotes: "Woody, Smoky, Aromatic",
      signatureScent: "Aventus",
    },
    image: "https://placehold.co/600x800?text=Beckham+Photo",
    perfumes: [
      { name: "Aventus", brand: "Creed", price: "$495", image: "https://placehold.co/100x100?text=Creed" },
      { name: "Sauvage", brand: "Dior", price: "$145", image: "https://placehold.co/100x100?text=Dior" },
      { name: "Oud Wood", brand: "Tom Ford", price: "$240", image: "https://placehold.co/100x100?text=TomFord" },
    ],
  },
];
