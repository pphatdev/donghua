"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Anime } from "@/types/anime";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/components/providers/app-state";

type AnimeDetailProps = {
    anime: Anime;
};

export function AnimeDetail({ anime }: AnimeDetailProps) {
    const { currentUser, isFavorite, toggleFavorite, getAnimeReviews, addReview } = useAppState();
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [feedback, setFeedback] = useState<string | null>(null);

    const reviews = useMemo(
        () => getAnimeReviews(anime.id, anime.reviews),
        [anime.id, anime.reviews, getAnimeReviews],
    );

    const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const result = addReview(anime.id, rating, comment);
        setFeedback(result.message);
        if (result.ok) setComment("");
    };

    return (
        <div className="space-y-8">
            <section className="grid gap-6 rounded-3xl border border-black/10 bg-(--surface) p-4 shadow-lg sm:grid-cols-[1.2fr_1fr] sm:p-6">
                <div className="relative min-h-72 overflow-hidden rounded-2xl">
                    <Image src={anime.thumbnail} alt={anime.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 65vw" />
                </div>
                <div className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--ink-soft)">
                        {anime.category}
                    </p>
                    <h1 className="font-display text-4xl leading-tight text-(--ink)">{anime.title}</h1>
                    <p className="text-sm text-(--ink-soft)">Release date: {anime.releaseDate}</p>
                    <p className="text-sm text-(--ink-soft)">Genres: {anime.genres.join(", ")}</p>
                    <p className="text-sm leading-7 text-(--ink-soft)">{anime.synopsis}</p>
                    <div>
                        <h2 className="font-display text-xl text-(--ink)">Cast</h2>
                        <p className="text-sm text-(--ink-soft)">{anime.cast.join(" • ")}</p>
                    </div>
                    <Button className="px-5 py-2 text-sm" onClick={() => setFeedback(toggleFavorite(anime.id).message)}>
                        {isFavorite(anime.id) ? "Remove Favorite" : "Add to Favorites"}
                    </Button>
                    {feedback ? <p className="text-sm text-(--ink-soft)">{feedback}</p> : null}
                </div>
            </section>

            <section className="rounded-3xl border border-black/10 bg-(--surface) p-6 shadow-lg">
                <h2 className="font-display text-3xl font-bold text-(--ink)">User Reviews</h2>
                <div className="mt-5 space-y-4">
                    {reviews.length === 0 ? (
                        <p className="text-sm text-(--ink-soft)">No reviews yet. Be the first reviewer.</p>
                    ) : (
                        reviews.map((review, idx) => (
                            <article key={`${review.user}-${review.createdAt}-${idx}`} className="rounded-2xl border border-black/10 bg-white p-4">
                                <div className="flex items-center justify-between gap-3">
                                    <p className="font-semibold text-(--ink)">{review.user}</p>
                                    <p className="text-sm text-(--ink-soft)">
                                        {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                                    </p>
                                </div>
                                <p className="mt-2 text-sm text-(--ink-soft)">{review.comment}</p>
                                <p className="mt-2 text-xs text-(--ink-soft)">{review.createdAt}</p>
                            </article>
                        ))
                    )}
                </div>

                <form onSubmit={onSubmit} className="mt-8 space-y-3 rounded-2xl border border-black/10 bg-white p-4">
                    <h3 className="font-display text-2xl text-(--ink)">Leave A Review</h3>
                    {!currentUser ? (
                        <p className="text-sm text-(--ink-soft)">Log in to submit your review.</p>
                    ) : null}
                    <label className="block text-sm text-(--ink-soft)">
                        Rating
                        <select
                            className="mt-1 w-full rounded-xl border border-black/10 bg-(--surface) px-3 py-2"
                            value={rating}
                            onChange={(e) => setRating(Number(e.target.value))}
                            disabled={!currentUser}
                        >
                            <option value={5}>5 - Masterpiece</option>
                            <option value={4}>4 - Great</option>
                            <option value={3}>3 - Good</option>
                            <option value={2}>2 - Fair</option>
                            <option value={1}>1 - Weak</option>
                        </select>
                    </label>
                    <label className="block text-sm text-(--ink-soft)">
                        Comment
                        <textarea
                            className="mt-1 min-h-28 w-full rounded-xl border border-black/10 bg-(--surface) px-3 py-2"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Share what stood out for you..."
                            disabled={!currentUser}
                        />
                    </label>
                    <Button type="submit" className="px-5 py-2 text-sm" disabled={!currentUser}>
                        Submit Review
                    </Button>
                </form>
            </section>
        </div>
    );
}
