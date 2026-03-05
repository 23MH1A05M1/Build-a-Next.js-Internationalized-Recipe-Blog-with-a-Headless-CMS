// import Image from "next/image";
// import Link from "next/link";

// export default function RecipeCard({ recipe }) {
//   return (
//     <div data-testid="recipe-card" className="border p-4">
//       <Image
//         src={recipe.image}
//         width={300}
//         height={200}
//         alt={recipe.title.en}
//       />

//       <h2>{recipe.title.en}</h2>

//       <Link href={`/recipes/${recipe.slug}`}>
//         View Recipe
//       </Link>
//     </div>
//   );
// }

import Image from "next/image";
import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function RecipeCard({ recipe }) {
  return (
    <div className={styles.card}>
      <Image
        src={recipe.image}
        width={300}
        height={200}
        alt={recipe.title}
        className={styles.image}
      />

      <div className={styles.content}>
        <div className={styles.recipeName}>{recipe.title}</div>

        <Link href={`/recipes/${recipe.slug}`} className={styles.link}>
          View Recipe
        </Link>
      </div>
    </div>
  );
}