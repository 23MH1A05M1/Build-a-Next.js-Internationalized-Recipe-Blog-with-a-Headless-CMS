// import Link from "next/link";

// export default function Recipes() {
//   const recipes = [
//     { title: "Paella", slug: "paella", image: "/paella.jpg" },
//     { title: "Pizza", slug: "pizza", image: "/pizza.jpg" },
//     { title: "Burger", slug: "burger", image: "/burger.jpg" },
//   ];

//   return (
//     <div>
//       <h1>Recipes</h1>

//       {recipes.map((recipe) => (
//         <div key={recipe.slug}>
//           <img src={recipe.image} width="200" />
//           <h3>{recipe.title}</h3>

//           <Link href={`/recipes/${recipe.slug}`}>
//             <button>View Recipe</button>
//           </Link>
//         </div>
//       ))}
//     </div>
//   );
// }


import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Recipes() {

  const recipes = [
    { title: "Paella", slug: "paella", image: "/paella.jpg", category: "Spanish" },
    { title: "Pizza", slug: "pizza", image: "/pizza.jpg", category: "Italian" },
    { title: "Burger", slug: "burger", image: "/burger.jpg", category: "Fast Food" },
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filteredRecipes = recipes.filter((recipe) => {
    return (
      recipe.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || recipe.category === category)
    );
  });

  return (
    <div>

      <h1>Recipes</h1>

      <input
        data-testid="search-input"
        type="text"
        placeholder="Search recipes"
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        data-testid="category-filter"
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All</option>
        <option value="Spanish">Spanish</option>
        <option value="Italian">Italian</option>
        <option value="Fast Food">Fast Food</option>
      </select>

      {filteredRecipes.map((recipe) => (
        <div key={recipe.slug} data-testid="recipe-card">

          <Image
            src={recipe.image}
            width={200}
            height={150}
            alt={recipe.title}
          />

          <h3>{recipe.title}</h3>

          <Link href={`/recipes/${recipe.slug}`}>
            <button>View Recipe</button>
          </Link>

        </div>
      ))}
    </div>
  );
}