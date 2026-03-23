"use client";

import Link from "next/link";
import { AnimeCard } from "@/components/anime-card";
import { useAppState } from "@/components/providers/app-state";
import { animeCatalog } from "@/data/catalog";

export default function FavoritesPage() {
    const { currentUser, favorites, isReady } = useAppState();

    if (!isReady) {
        return <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">Loading...</main>;
    }

    if (!currentUser) {
        return (
            <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
                <h1 className="font-display text-5xl text-(--ink)">Favorites</h1>
                <p className="mt-3 text-(--ink-soft)">Please log in to view your saved titles.</p>
                <Link href="/login" className="mt-4 inline-block text-sm font-semibold text-(--accent)">
                    Go to login
                </Link>
            </main>
        );
    }

    const favoriteAnime = animeCatalog.filter((item) => favorites.includes(item.id));

    return (
        <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
            <h1 className="font-display text-5xl text-(--ink)">Your Favorites</h1>
            <p className="mt-3 text-(--ink-soft)">
                {favoriteAnime.length} saved title(s) for {currentUser.username}
            </p>

            {favoriteAnime.length === 0 ? (
                <p className="mt-6 text-(--ink-soft)">No favorites yet. Explore and save a few.</p>
            ) : (
                <section className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {favoriteAnime.map((anime) => (
                        <AnimeCard key={anime.id} anime={anime} />
                    ))}
                </section>
            )}
        </main>
    );
}
