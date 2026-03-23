import { animeCatalog, categories } from "@/data/catalog";
import { Anime } from "@/types/anime";

export function getCategories() {
    return categories;
}

export function getTopAnime(limit = 10) {
    return [...animeCatalog].sort((a, b) => b.popularityScore - a.popularityScore).slice(0, limit);
}

export function getAnimeByCategory(categorySlug: string) {
    return animeCatalog.filter((item) => item.category === categorySlug);
}

export function getAnimeById(id: string) {
    return animeCatalog.find((item) => item.id === id);
}

export function searchAnime(filters: { title?: string; genre?: string; releaseDate?: string }): Anime[] {
    const titleFilter = filters.title?.trim().toLowerCase() ?? "";
    const genreFilter = filters.genre?.trim().toLowerCase() ?? "";
    const releaseDateFilter = filters.releaseDate?.trim() ?? "";

    return animeCatalog.filter((anime) => {
        const titleMatch = titleFilter ? anime.title.toLowerCase().includes(titleFilter) : true;

        const genreMatch = genreFilter
            ? anime.genres.some((genre) => genre.toLowerCase().includes(genreFilter))
            : true;

        const releaseDateMatch = releaseDateFilter
            ? anime.releaseDate.startsWith(releaseDateFilter)
            : true;

        return titleMatch && genreMatch && releaseDateMatch;
    });
}
