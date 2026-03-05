// import { recipes, getRecipeBySlug } from "../../lib/cms";
// import Image from "next/image";

// export default function RecipePage({ recipe }) {

//   if (!recipe) return <p>Recipe not found</p>;

//   return (
//     <div>

//       <h1 data-testid="recipe-title">
//         {recipe.title.en}
//       </h1>

//       <Image
//         src={recipe.image}
//         width={500}
//         height={300}
//         alt={recipe.title.en}
//       />

//       <h2>Ingredients</h2>

//       <ul data-testid="recipe-ingredients">
//         {recipe.ingredients.map((i, index) => (
//           <li key={index}>{i}</li>
//         ))}
//       </ul>

//       <div data-testid="recipe-instructions">
//         {recipe.instructions}
//       </div>

//     </div>
//   );
// }

// export async function getStaticPaths() {
//   const paths = recipes.map(r => ({
//     params: { slug: r.slug }
//   }));

//   return { paths, fallback: false };
// }

// export async function getStaticProps({ params }) {
//   const recipe = getRecipeBySlug(params.slug);

//   return { props: { recipe } };
// }

// import Image from "next/image";
// import styles from "../../styles/Recipe.module.css";

// export default function RecipePage() {
//   return (
//     <div className={styles.container}>
      
//       <h1 className={styles.title}>Classic Paella</h1>

//       <Image
//         src="/paella.jpg"
//         width={600}
//         height={400}
//         alt="recipe"
//         className={styles.image}
//       />

//       <div className={styles.section}>
//         <h2>Ingredients</h2>
//         <ul>
//           <li>Rice</li>
//           <li>Chicken</li>
//           <li>Shrimp</li>
//           <li>Olive Oil</li>
//           <li>Spices</li>
//         </ul>
//       </div>

//       <div className={styles.section}>
//         <h2>Instructions</h2>
//         <p>
//           Heat oil in a pan. Add chicken and cook until golden. Add rice,
//           spices and broth. Cook for 20 minutes. Add shrimp and cook for
//           another 5 minutes.
//         </p>
//       </div>

//     </div>
//   );
// }

// import { getRecipeBySlug, recipes } from "../../lib/cms";
// import Image from "next/image";
// import styles from "../../styles/Recipe.module.css";

// export default function RecipePage({ recipe }) {
//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>{recipe.title}</h1>

//       <Image
//         src={recipe.image}
//         width={600}
//         height={400}
//         alt={recipe.title}
//       />

//       <h2>Ingredients</h2>
//       <ul>
//         {recipe.ingredients.map((item, index) => (
//           <li key={index}>{item}</li>
//         ))}
//       </ul>

//       <h2>Instructions</h2>
//       <p>{recipe.instructions}</p>
//     </div>
//   );
// }

// export async function getStaticPaths() {
//   const paths = recipes.map(recipe => ({
//     params: { slug: recipe.slug }
//   }));

//   return { paths, fallback: false };
// }

// export async function getStaticProps({ params }) {
//   const recipe = getRecipeBySlug(params.slug);

//   return {
//     props: { recipe }
//   };
// }

import { getRecipeBySlug, recipes } from "../../lib/cms";
import Image from "next/image";
import styles from "../../styles/Recipe.module.css";
import SocialShare from "../../components/SocialShare";

export default function RecipePage({ recipe }) {
  return (
    <div className={styles.container}>

      <h1 className={styles.title} data-testid="recipe-title">
        {recipe.title}
      </h1>

      <Image
        src={recipe.image}
        width={600}
        height={400}
        alt={recipe.title}
      />

      <h2>Ingredients</h2>

      <ul data-testid="recipe-ingredients">
        {recipe.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h2>Instructions</h2>

      <p data-testid="recipe-instructions">
        {recipe.instructions}
      </p>

      <SocialShare slug={recipe.slug} title={recipe.title} />

    </div>
  );
}

// export async function getStaticPaths() {
//   const paths = recipes.map((recipe) => ({
//     params: { slug: recipe.slug },
//   }));

//   return { paths, fallback: false };
// }
export async function getStaticPaths({ locales }) {
  const paths = [];

  recipes.forEach((recipe) => {
    locales.forEach((locale) => {
      paths.push({
        params: { slug: recipe.slug },
        locale: locale,
      });
    });
  });

  return {
    paths,
    fallback: false,
  };
}
export async function getStaticProps({ params }) {
  const recipe = getRecipeBySlug(params.slug);

  return {
    props: { recipe },
  };
}