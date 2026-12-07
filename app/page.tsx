import HomeGradient from "./_components/home-gradient";

const FARM_REPO = "farming-labs/farm.js";

// The star count is decoration, so a failed GitHub request hides it instead of failing the page.
async function getStars(repo: string): Promise<number | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data: { stargazers_count?: unknown } = await res.json();
    return typeof data.stargazers_count === "number"
      ? data.stargazers_count
      : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const farmStars = await getStars(FARM_REPO);
  return <HomeGradient farmStars={farmStars} />;
}
