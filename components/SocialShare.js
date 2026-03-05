export default function SocialShare({ slug, title }) {

  const url = `http://localhost:3000/recipes/${slug}`;

  const twitterUrl =
    `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;

  return (
    <div>

      <a
        data-testid="social-share-twitter"
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Share on Twitter
      </a>

    </div>
  );
}