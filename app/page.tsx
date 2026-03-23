import Link from "next/link";
import { AnimeCard } from "@/components/anime-card";
import { HeroBanner } from "@/components/hero-banner";
import { getCategories, getTopAnime } from "@/lib/catalog";

export default function Home() {
  const categories = getCategories();
  const topAnime = getTopAnime(10);
  const featuredAnime = topAnime.slice(0, 4);

  return (
    <main className="mx-auto w-full max-w-6xl my-10">
      <HeroBanner featuredAnime={featuredAnime} />

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl text-(--ink)">Browse Categories</h2>
          <Link href="/search" className="text-sm font-semibold text-(--accent)">
            Advanced search
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="rounded-2xl border border-black/10 bg-white p-4 transition-all duration-200 hover:-translate-y-1"
            >
              <h3 className="font-display text-2xl font-bold text-(--ink)">{category.name}</h3>
              <p className="mt-2 text-sm leading-6 text-(--ink-soft)">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-3xl text-(--ink)">Top 10 Most Popular</h2>
          <p className="text-sm text-(--ink-soft)">Curated by community traction</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topAnime.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      </section>
    </main>
  );
}
