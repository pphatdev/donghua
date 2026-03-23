import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimeDetail } from "@/components/anime-detail";
import { getAnimeById } from "@/lib/catalog";

type AnimePageProps = {
    params: Promise<{ id: string }>;
};

export default async function AnimePage({ params }: AnimePageProps) {
    const { id } = await params;
    const anime = getAnimeById(id);

    if (!anime) {
        notFound();
    }

    return (
        <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
            <Link href="/" className="text-sm font-semibold text-(--accent)">
                ← Back to Home
            </Link>
            <div className="mt-4">
                <AnimeDetail anime={anime} />
            </div>
        </main>
    );
}
