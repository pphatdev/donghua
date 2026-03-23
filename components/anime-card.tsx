"use client";

import Image from "next/image";
import Link from "next/link";
import { Anime } from "@/types/anime";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/components/providers/app-state";

type AnimeCardProps = {
    anime: Anime;
};

export function AnimeCard({ anime }: AnimeCardProps) {
    const { isFavorite, toggleFavorite } = useAppState();

    return (
        <article className="group overflow-hidden rounded-3xl border border-black/10 bg-(--surface) p-3 shadow-lg transition-all duration-200 hover:-translate-y-1">
            <Link href={`/anime/${anime.id}`} className="block">
                <div className="relative aspect-16/10 overflow-hidden rounded-2xl">
                    <Image
                        src={anime.thumbnail}
                        alt={`${anime.title} thumbnail`}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                </div>
            </Link>

            <div className="mt-4 space-y-3 px-1 pb-1">
                <div>
                    <h3 className="font-display text-xl font-bold leading-tight text-(--ink)">{anime.title}</h3>
                    <p className="mt-1 text-sm text-(--ink-soft)">
                        {anime.genres.join(" • ")} • {anime.releaseDate.slice(0, 4)}
                    </p>
                </div>

                <p className="line-clamp-3 text-sm leading-6 text-(--ink-soft)">{anime.synopsis}</p>

                <div className="flex gap-2 pt-1">
                    <Link href={`/anime/${anime.id}`} className="flex-1">
                        <Button className="w-full px-4 py-2 text-sm">View Details</Button>
                    </Link>
                    <Button
                        variant="ghost"
                        className="px-3 py-2 text-sm"
                        onClick={() => toggleFavorite(anime.id)}
                    >
                        {isFavorite(anime.id) ? "Saved" : "Save"}
                    </Button>
                </div>
            </div>
        </article>
    );
}
