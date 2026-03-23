import { notFound } from "next/navigation";
import { AnimeCard } from "@/components/anime-card";
import { getAnimeByCategory, getCategories } from "@/lib/catalog";

type CategoryPageProps = {
    params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { slug } = await params;
    const category = getCategories().find((item) => item.slug === slug);
    if (!category) notFound();

    const animeList = getAnimeByCategory(slug);

    return (
        <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
            <header className="mb-8 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--ink-soft)">
                    Category
                </p>
                <h1 className="font-display text-5xl text-(--ink)">{category.name}</h1>
                <p className="max-w-3xl text-(--ink-soft)">{category.description}</p>
            </header>

            {animeList.length === 0 ? (
                <p className="text-(--ink-soft)">No anime found in this category yet.</p>
            ) : (
                <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {animeList.map((anime) => (
                        <AnimeCard key={anime.id} anime={anime} />
                    ))}
                </section>
            )}
        </main>
    );
}
