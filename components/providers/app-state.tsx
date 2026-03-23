"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Review, UserAccount } from "@/types/anime";

type RegisterPayload = {
    username: string;
    email: string;
    password: string;
};

type LoginPayload = {
    email: string;
    password: string;
};

type AppStateContextType = {
    currentUser: UserAccount | null;
    isReady: boolean;
    register: (payload: RegisterPayload) => { ok: boolean; message: string };
    login: (payload: LoginPayload) => { ok: boolean; message: string };
    logout: () => void;
    favorites: string[];
    isFavorite: (animeId: string) => boolean;
    toggleFavorite: (animeId: string) => { ok: boolean; message: string };
    getAnimeReviews: (animeId: string, baseReviews: Review[]) => Review[];
    addReview: (animeId: string, rating: number, comment: string) => { ok: boolean; message: string };
};

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

const USERS_KEY = "donghua-users";
const ACTIVE_USER_KEY = "donghua-active-user";
const FAVORITES_KEY = "donghua-favorites";
const REVIEWS_KEY = "donghua-reviews";

type FavoritesMap = Record<string, string[]>;
type ReviewsMap = Record<string, Review[]>;

export function AppStateProvider({ children }: { children: React.ReactNode }) {
    const [users, setUsers] = useState<UserAccount[]>([]);
    const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
    const [favoritesByUser, setFavoritesByUser] = useState<FavoritesMap>({});
    const [reviewsByAnime, setReviewsByAnime] = useState<ReviewsMap>({});
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const storedUsers = localStorage.getItem(USERS_KEY);
        const storedUser = localStorage.getItem(ACTIVE_USER_KEY);
        const storedFavorites = localStorage.getItem(FAVORITES_KEY);
        const storedReviews = localStorage.getItem(REVIEWS_KEY);

        if (storedUsers) setUsers(JSON.parse(storedUsers));
        if (storedUser) setCurrentUser(JSON.parse(storedUser));
        if (storedFavorites) setFavoritesByUser(JSON.parse(storedFavorites));
        if (storedReviews) setReviewsByAnime(JSON.parse(storedReviews));
        setIsReady(true);
    }, []);

    useEffect(() => {
        if (isReady) localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }, [isReady, users]);

    useEffect(() => {
        if (isReady) {
            if (currentUser) {
                localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(currentUser));
            } else {
                localStorage.removeItem(ACTIVE_USER_KEY);
            }
        }
    }, [isReady, currentUser]);

    useEffect(() => {
        if (isReady) localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoritesByUser));
    }, [isReady, favoritesByUser]);

    useEffect(() => {
        if (isReady) localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviewsByAnime));
    }, [isReady, reviewsByAnime]);

    const register: AppStateContextType["register"] = ({ username, email, password }) => {
        const cleanEmail = email.trim().toLowerCase();

        if (!username.trim() || !cleanEmail || !password.trim()) {
            return { ok: false, message: "Please complete all fields." };
        }

        const exists = users.some((user) => user.email.toLowerCase() === cleanEmail);
        if (exists) {
            return { ok: false, message: "An account with this email already exists." };
        }

        const newUser: UserAccount = { username: username.trim(), email: cleanEmail, password };
        setUsers((prev) => [...prev, newUser]);
        setCurrentUser(newUser);
        return { ok: true, message: "Account created. Welcome aboard." };
    };

    const login: AppStateContextType["login"] = ({ email, password }) => {
        const cleanEmail = email.trim().toLowerCase();
        const found = users.find(
            (user) => user.email.toLowerCase() === cleanEmail && user.password === password,
        );

        if (!found) {
            return { ok: false, message: "Invalid email or password." };
        }

        setCurrentUser(found);
        return { ok: true, message: "Logged in successfully." };
    };

    const logout = () => setCurrentUser(null);

    const favorites = useMemo(() => {
        if (!currentUser) return [];
        return favoritesByUser[currentUser.email] ?? [];
    }, [currentUser, favoritesByUser]);

    const isFavorite = (animeId: string) => favorites.includes(animeId);

    const toggleFavorite: AppStateContextType["toggleFavorite"] = (animeId) => {
        if (!currentUser) return { ok: false, message: "Please log in to save favorites." };

        const ownerKey = currentUser.email;
        const userFavorites = favoritesByUser[ownerKey] ?? [];
        const nextFavorites = userFavorites.includes(animeId)
            ? userFavorites.filter((id) => id !== animeId)
            : [...userFavorites, animeId];

        setFavoritesByUser((prev) => ({ ...prev, [ownerKey]: nextFavorites }));
        const nextMessage = userFavorites.includes(animeId)
            ? "Removed from favorites."
            : "Added to favorites.";

        return { ok: true, message: nextMessage };
    };

    const getAnimeReviews: AppStateContextType["getAnimeReviews"] = (animeId, baseReviews) => {
        const customReviews = reviewsByAnime[animeId] ?? [];
        return [...baseReviews, ...customReviews].sort((a, b) =>
            a.createdAt < b.createdAt ? 1 : -1,
        );
    };

    const addReview: AppStateContextType["addReview"] = (animeId, rating, comment) => {
        if (!currentUser) return { ok: false, message: "Please log in to write a review." };
        if (!comment.trim()) return { ok: false, message: "Please add a short review message." };
        if (rating < 1 || rating > 5) return { ok: false, message: "Rating must be from 1 to 5." };

        const newReview: Review = {
            user: currentUser.username,
            rating,
            comment: comment.trim(),
            createdAt: new Date().toISOString().slice(0, 10),
        };

        setReviewsByAnime((prev) => ({
            ...prev,
            [animeId]: [...(prev[animeId] ?? []), newReview],
        }));

        return { ok: true, message: "Review submitted." };
    };

    return (
        <AppStateContext.Provider
            value={{
                currentUser,
                isReady,
                register,
                login,
                logout,
                favorites,
                isFavorite,
                toggleFavorite,
                getAnimeReviews,
                addReview,
            }}
        >
            {children}
        </AppStateContext.Provider>
    );
}

export function useAppState() {
    const context = useContext(AppStateContext);
    if (!context) {
        throw new Error("useAppState must be used inside AppStateProvider");
    }
    return context;
}
