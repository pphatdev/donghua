import { StaticImport } from "next/dist/shared/lib/get-img-props";

export type Category = {
    slug: string;
    name: string;
    description: string;
};

export type Review = {
    user: string;
    rating: number;
    comment: string;
    createdAt: string;
};

export type Anime = {
    coverImage?: string | StaticImport;
    id: string;
    title: string;
    category: string;
    genres: string[];
    releaseDate: string;
    synopsis: string;
    cast: string[];
    thumbnail: string;
    popularityScore: number;
    reviews: Review[];
};

export type UserAccount = {
    username: string;
    email: string;
    password: string;
};
