const fs = require("fs");

const baseUrl = "http://localhost:3000";

const recipes = ["paella", "pizza", "burger"];

const locales = ["en", "es", "fr"];

let urls = "";

locales.forEach(locale => {

  urls += `<url><loc>${baseUrl}/${locale}</loc></url>`;
  urls += `<url><loc>${baseUrl}/${locale}/recipes</loc></url>`;

  recipes.forEach(slug => {
    urls += `<url><loc>${baseUrl}/${locale}/recipes/${slug}</loc></url>`;
  });

});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

fs.writeFileSync("./public/sitemap.xml", sitemap);

console.log("Sitemap generated");