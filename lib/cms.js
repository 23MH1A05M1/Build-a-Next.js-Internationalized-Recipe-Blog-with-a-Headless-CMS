// export const recipes = [
//   {
//     slug: "classic-paella",
//     title: {
//       en: "Classic Paella",
//       es: "Paella Clásica",
//       fr: "Paella Classique"
//     },
//     ingredients: ["Rice", "Seafood", "Spices"],
//     instructions: "Cook rice with seafood and spices.",
//     image: "/paella.jpg",
//     category: "Spanish",
//     featured: true
//   }
// ];

// export function getFeaturedRecipes() {
//   return recipes.filter(r => r.featured);
// }

// export function getRecipeBySlug(slug) {
//   return recipes.find(r => r.slug === slug);
// }

export const recipes = [
  {
    slug: "classic-paella",
    title: "Classic Paella",
    image: "/paella.jpg",
    ingredients: ["Rice", "Chicken", "Shrimp", "Olive Oil"],
    instructions: "Cook rice with chicken and shrimp with spices."
  },
  {
    slug: "pasta-carbonara",
    title: "Pasta Carbonara",
    image: "/pasta.jpg",
    ingredients: ["Pasta", "Eggs", "Cheese", "Pepper"],
    instructions: "Cook pasta and mix with eggs and cheese."
  },
  {
    slug: "chicken-curry",
    title: "Chicken Curry",
    image: "/curry.jpg",
    ingredients: ["Chicken", "Onion", "Spices", "Tomato"],
    instructions: "Cook chicken with spices and tomato gravy."
  }
];

export function getFeaturedRecipes() {
  return recipes;
}

export function getRecipeBySlug(slug) {
  return recipes.find(recipe => recipe.slug === slug);
}