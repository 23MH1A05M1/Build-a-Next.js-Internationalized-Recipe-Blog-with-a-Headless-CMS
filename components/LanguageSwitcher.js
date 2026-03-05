// import { useRouter } from "next/router";

// export default function LanguageSwitcher() {

//   const router = useRouter();
//   const { pathname, asPath } = router;

//   return (
//     <div data-testid="language-switcher">
//       <a href={`/en${asPath}`}>EN</a> |
//       <a href={`/es${asPath}`}>ES</a> |
//       <a href={`/fr${asPath}`}>FR</a>
//     </div>
//   );
// }

import Link from "next/link";
import { useRouter } from "next/router";

export default function LanguageSwitcher() {
  const router = useRouter();
  const { asPath } = router;

  return (
    <div data-testid="language-switcher">
      <Link href={asPath} locale="en">EN</Link> |{" "}
      <Link href={asPath} locale="es">ES</Link> |{" "}
      <Link href={asPath} locale="fr">FR</Link>
    </div>
  );
}