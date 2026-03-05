// import Image from "next/image";
// import { Geist, Geist_Mono } from "next/font/google";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export default function Home() {
//   return (
//     <div
//       className={`${geistSans.className} ${geistMono.className} flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black`}
//     >
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the index.js file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=default-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=default-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=default-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs/pages/getting-started?utm_source=create-next-app&utm_medium=default-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }

// import { getFeaturedRecipes } from "../lib/cms";
// import RecipeCard from "../components/RecipeCard";

// export default function Home({ recipes }) {
//   return (
//     <div data-testid="featured-recipes">
//       <h1>Featured Recipes</h1>

//       {recipes.map(recipe => (
//         <RecipeCard key={recipe.slug} recipe={recipe} />
//       ))}
//     </div>
//   );
// }

// export async function getStaticProps() {
//   const recipes = getFeaturedRecipes();

//   return {
//     props: { recipes }
//   };
// }

// import Image from "next/image";
// import styles from "../styles/Home.module.css";

// export default function Home() {
//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>Featured Recipes</h1>

//       <div className={styles.card}>
//         <Image
//           src="/paella.jpg"
//           width={300}
//           height={200}
//           alt="recipe"
//           className={styles.image}
//         />

//         <div className={styles.content}>
//           <div className={styles.recipeName}>Classic Paella</div>

//           <a href="#" className={styles.link}>
//             View Recipe
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { getFeaturedRecipes } from "../lib/cms";
// import RecipeCard from "../components/RecipeCard";
// import styles from "../styles/Home.module.css";

// export default function Home({ recipes }) {
//   return (
//     <div className={styles.container} data-testid="featured-recipes">
//       <h1 className={styles.title}>Featured Recipes</h1>

//       <div className={styles.grid}>
//         {recipes.map((recipe) => (
//           <RecipeCard key={recipe.slug} recipe={recipe} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export async function getStaticProps() {
//   const recipes = getFeaturedRecipes();

//   return {
//     props: { recipes }
//   };
// }

// import Image from "next/image";
// import Link from "next/link";
// import styles from "../styles/Home.module.css";

// export default function Home() {
//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>Featured Recipes</h1>

//       <div className={styles.card}>
//         <Image
//           src="/paella.jpg"
//           width={300}
//           height={200}
//           alt="recipe"
//           className={styles.image}
//         />

//         <div className={styles.content}>
//           <div className={styles.recipeName}>Classic Paella</div>

//           <Link href="/recipes/classic-paella" className={styles.link}>
//             View Recipe
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { getFeaturedRecipes } from "../lib/cms";
// import Link from "next/link";
// import RecipeCard from "../components/RecipeCard";
// import styles from "../styles/Home.module.css";

// export default function Home({ recipes }) {
//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>Featured Recipes</h1>

//       <div className={styles.grid}>
//         {recipes.map(recipe => (
//           <RecipeCard key={recipe.slug} recipe={recipe} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export async function getStaticProps() {
//   const recipes = getFeaturedRecipes();

//   return {
//     props: { recipes }
//   };
// }


// import { getFeaturedRecipes } from "../lib/cms";
// import RecipeCard from "../components/RecipeCard";
// import styles from "../styles/Home.module.css";

// export default function Home({ recipes }) {
//   return (
//     <div className={styles.container}>
      
//       <h1 className={styles.title}>Featured Recipes</h1>

//       <div className={styles.grid}>
//         {recipes.map(recipe => (
//           <RecipeCard key={recipe.slug} recipe={recipe} />
//         ))}
//       </div>

//     </div>
//   );
// }

// export async function getStaticProps() {
//   const recipes = getFeaturedRecipes();

//   return {
//     props: { recipes }
//   };
// }


// import Image from "next/image";
// import Link from "next/link";
// import { getFeaturedRecipes } from "../lib/cms";
// import styles from "../styles/Home.module.css";

// export default function Home({ recipes }) {
//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>Featured Recipes</h1>

//       <div className={styles.grid}>
//         {recipes.map((recipe) => (
//           <div key={recipe.slug} className={styles.card}>
            
//             <div className={styles.imageWrapper}>
//               <Image
//                 src={recipe.image}
//                 alt={recipe.title}
//                 fill
//                 className={styles.image}
//               />
//             </div>

//             <div className={styles.content}>
//               <div className={styles.recipeName}>{recipe.title}</div>

//               <Link href={`/recipes/${recipe.slug}`} className={styles.link}>
//                 View Recipe
//               </Link>
//             </div>

//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export async function getStaticProps() {
//   const recipes = getFeaturedRecipes();

//   return {
//     props: { recipes }
//   };
// }


import Image from "next/image";
import Link from "next/link";
import { getFeaturedRecipes } from "../lib/cms";
import styles from "../styles/Home.module.css";
import NewsletterForm from "../components/NewsletterForm";

export default function Home({ recipes }) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Featured Recipes</h1>

      <div className={styles.grid} data-testid="featured-recipes">
        {recipes.map((recipe) => (
          <div
            key={recipe.slug}
            className={styles.card}
            data-testid="recipe-card"
          >
            <div className={styles.imageWrapper}>
              <Image
                src={recipe.image}
                alt={recipe.title}
                fill
                className={styles.image}
              />
            </div>

            <div className={styles.content}>
              <div className={styles.recipeName}>{recipe.title}</div>

              <Link href={`/recipes/${recipe.slug}`} className={styles.link}>
                View Recipe
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const recipes = getFeaturedRecipes();

  return {
    props: { recipes },
  };
}
<NewsletterForm />