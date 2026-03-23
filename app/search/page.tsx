import { AnimeCard } from "@/components/anime-card";
import { searchAnime } from "@/lib/catalog";

type SearchPageProps = {
    searchParams: Promise<{ title?: string; genre?: string; releaseDate?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const { title = "", genre = "", releaseDate = "" } = await searchParams;
    const results = searchAnime({ title, genre, releaseDate });

    return (
        <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
            <header className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--ink-soft)">
                    Search
                </p>
                <h1 className="font-display text-5xl text-(--ink)">Find Donghua</h1>
            </header>

            <form className="mt-6 grid gap-3 rounded-3xl border border-black/10 bg-(--surface) p-4 shadow-lg sm:grid-cols-3">
                <input
                    name="title"
                    defaultValue={title}
                    placeholder="Title"
                    className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm"
                />
                <input
                    name="genre"
                    defaultValue={genre}
                    placeholder="Genre"
                    className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm"
                />
                <div className="flex gap-2">
                    <input
                        name="releaseDate"
                        defaultValue={releaseDate}
                        placeholder="Release Year or Date"
                        className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm"
                    />
                    <button type="submit" className="pphat-btn bg-(--accent) px-4 py-2 text-(--surface)">
                        Go
                    </button>
                </div>
            </form>

            <p className="mt-6 text-sm text-(--ink-soft)">{results.length} result(s)</p>

            <section className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((anime) => (
                    <AnimeCard key={anime.id} anime={anime} />
                ))}
            </section>
        </main>
    );
}
