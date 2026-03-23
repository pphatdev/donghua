"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Anime } from "@/types/anime";

type HeroBannerProps = {
    featuredAnime: Anime[];
};

const autoRotateMs = 6500;

const slideThemes = [
    {
        shell: "from-orange-100/90 via-amber-50/80 to-yellow-100/70",
        aura: "bg-orange-300/30",
        ring: "from-orange-500/35 via-amber-300/15 to-transparent",
        pill: "border-amber-400/40 bg-amber-100/35 text-amber-900",
        activeDot: "border-orange-400/55 bg-orange-100/80 text-orange-950 shadow-[0_12px_30px_rgba(234,88,12,0.18)]",
    },
    {
        shell: "from-sky-100/90 via-cyan-50/80 to-blue-100/70",
        aura: "bg-sky-300/30",
        ring: "from-sky-500/35 via-cyan-300/15 to-transparent",
        pill: "border-sky-400/40 bg-sky-100/35 text-sky-900",
        activeDot: "border-sky-400/55 bg-sky-100/80 text-sky-950 shadow-[0_12px_30px_rgba(14,165,233,0.18)]",
    },
    {
        shell: "from-emerald-100/90 via-lime-50/80 to-teal-100/70",
        aura: "bg-emerald-300/30",
        ring: "from-emerald-500/35 via-lime-300/15 to-transparent",
        pill: "border-emerald-400/40 bg-emerald-100/35 text-emerald-900",
        activeDot: "border-emerald-400/55 bg-emerald-100/80 text-emerald-950 shadow-[0_12px_30px_rgba(16,185,129,0.18)]",
    },
    {
        shell: "from-fuchsia-100/90 via-rose-50/80 to-pink-100/70",
        aura: "bg-fuchsia-300/30",
        ring: "from-fuchsia-500/35 via-pink-300/15 to-transparent",
        pill: "border-fuchsia-400/40 bg-fuchsia-100/35 text-fuchsia-950",
        activeDot: "border-fuchsia-400/55 bg-fuchsia-100/80 text-fuchsia-950 shadow-[0_12px_30px_rgba(217,70,239,0.18)]",
    },
] as const;

export function HeroBanner({ featuredAnime }: HeroBannerProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    const sectionRef = useRef<HTMLElement | null>(null);

    const goToSlide = (index: number) => {
        setActiveIndex(index);
    };

    const showPrevious = () => {
        setActiveIndex((currentIndex) =>
            currentIndex === 0 ? featuredAnime.length - 1 : currentIndex - 1,
        );
    };

    const showNext = useCallback(() => {
        setActiveIndex((currentIndex) => (currentIndex + 1) % featuredAnime.length);
    }, [featuredAnime.length]);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

        const applyPreference = () => {
            setPrefersReducedMotion(mediaQuery.matches);
        };

        applyPreference();
        mediaQuery.addEventListener("change", applyPreference);

        return () => mediaQuery.removeEventListener("change", applyPreference);
    }, []);

    useEffect(() => {
        if (featuredAnime.length <= 1 || isPaused || prefersReducedMotion) {
            return;
        }

        const timer = window.setInterval(() => {
            showNext();
        }, autoRotateMs);

        return () => window.clearInterval(timer);
    }, [featuredAnime.length, isPaused, prefersReducedMotion, showNext]);

    if (featuredAnime.length === 0) {
        return null;
    }

    const activeAnime = featuredAnime[activeIndex];
    const activeTheme = slideThemes[activeIndex % slideThemes.length];

    return (
        <section
            ref={sectionRef}
            className={`group relative mb-10 overflow-hidden rounded-4xl border border-black/10 bg-linear-to-br ${activeTheme.shell} shadow-[0_20px_60px_rgba(15,23,42,0.12)]`}
            aria-label="Featured donghua carousel"
            aria-roledescription="carousel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={(event) => {
                const nextFocus = event.relatedTarget;

                if (nextFocus instanceof Node && sectionRef.current?.contains(nextFocus)) {
                    return;
                }

                setIsPaused(false);
            }}
            onKeyDown={(event) => {
                if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    showPrevious();
                }

                if (event.key === "ArrowRight") {
                    event.preventDefault();
                    showNext();
                }
            }}
        >
            <div className={`hero-glow absolute -left-12 top-10 h-40 w-40 rounded-full ${activeTheme.aura} blur-3xl`} aria-hidden="true" />
            <div className={`hero-glow absolute bottom-10 right-0 h-56 w-56 rounded-full ${activeTheme.aura} blur-3xl`} aria-hidden="true" />
            <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(255,255,255,0.32),transparent_30%,transparent_70%,rgba(255,255,255,0.18))]" aria-hidden="true" />
            <div className="hero-grid absolute inset-0 opacity-45" aria-hidden="true" />
            <div className="hero-noise absolute inset-0 opacity-35 mix-blend-soft-light" aria-hidden="true" />

            <div className="relative h-screen md:max-h-130">
                {featuredAnime.map((anime, index) => {
                    const theme = slideThemes[index % slideThemes.length];
                    const isActive = index === activeIndex;
                    const primaryImage = typeof anime.coverImage === "string" ? anime.coverImage.trim() : anime.coverImage;
                    const thumbnailImage = anime.thumbnail.trim();
                    const imageSrc = primaryImage || thumbnailImage || null;
                    const averageRating = anime.reviews.length
                        ? (anime.reviews.reduce((sum, review) => sum + review.rating, 0) / anime.reviews.length).toFixed(1)
                        : null;
                    const leadGenre = anime.genres[0] ?? anime.category;

                    return (
                        <article
                            key={anime.id}
                            className={`absolute inset-0 flex flex-col gap-6 p-4 sm:p-6 md:flex-row md:items-center md:gap-5 md:p-7 duration-700 ${
                                isActive ? "hero-slide-enter translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
                            }`}
                            aria-hidden={!isActive}
                            aria-roledescription="slide"
                            aria-label={`${index + 1} of ${featuredAnime.length}`}
                        >
                            <div className="relative z-10 w-full self-center">
                                <span className={`inline-flex rounded-xl border-2 px-3 py-1 text-sm shadow-sm backdrop-blur-sm transition-all duration-500 ${theme.pill} ${isActive ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
                                    {leadGenre}
                                </span>

                                <h1 className={`font-display mt-4 text-3xl font-bold leading-tight text-(--ink) transition-all duration-700 sm:text-5xl lg:mt-5 lg:text-7xl ${isActive ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
                                    {anime.title}
                                </h1>
                                <p className={`mt-3 max-w-xl text-base leading-7 text-(--ink-soft) line-clamp-3 transition-all duration-700 sm:text-lg lg:mt-4 ${isActive ? "translate-y-0 opacity-100 delay-100" : "translate-y-3 opacity-0"}`}>
                                    {anime.synopsis}
                                </p>
                                <div className={`mt-4 flex flex-wrap gap-2 transition-all duration-700 ${isActive ? "translate-y-0 opacity-100 delay-150" : "translate-y-3 opacity-0"}`}>
                                    {anime.genres.slice(0, 3).map((genre) => (
                                        <span key={genre} className="rounded-full border border-white/60 bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-(--ink-soft) backdrop-blur-sm">
                                            {genre}
                                        </span>
                                    ))}
                                </div>
                                <div>
                                    {averageRating && (
                                        <div className={`mt-3 flex items-center gap-2 transition-all duration-700 lg:mt-4 ${isActive ? "translate-y-0 opacity-100 delay-150" : "translate-y-3 opacity-0"}`}>
                                            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-(--accent) shadow-[0_0_16px_rgba(220,95,43,0.45)]" aria-hidden="true" />
                                            <span className="text-sm font-bold text-(--ink)">{averageRating} / 5</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="relative order-first mx-auto w-full max-w-xs shrink-0 py-5 sm:max-w-sm md:order-0 md:max-w-90">
                                {imageSrc ? (
                                    <div className={`relative aspect-3/4 overflow-hidden rounded-3xl shadow-[0_18px_40px_rgba(15,23,42,0.16)] transition-all duration-700 ${isActive ? "scale-100 rotate-0 opacity-100" : "scale-95 rotate-1 opacity-0"}`}>
                                        <div className={`hero-poster-ring absolute -inset-4 rounded-[2rem] bg-linear-to-br ${theme.ring}`} aria-hidden="true" />
                                        <div className="hero-poster-shadow absolute inset-6 rounded-[2rem] bg-black/12 blur-2xl" aria-hidden="true" />
                                        <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.15),transparent_20%,transparent_75%,rgba(0,0,0,0.22))]" aria-hidden="true" />
                                        <div className="hero-shimmer absolute inset-y-0 left-[-35%] z-20 w-1/3 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.34),transparent)]" aria-hidden="true" />
                                        <Image
                                            src={imageSrc}
                                            alt={`Cover image for ${anime.title}`}
                                            fill
                                            className={`h-full w-full object-cover transition-transform duration-[1600ms] ${isActive ? "scale-100 group-hover:scale-105" : "scale-110"}`}
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                        <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white">
                                            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/75">Featured Now</p>
                                            <p className="mt-1 text-lg font-semibold drop-shadow-sm">{anime.title}</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid aspect-3/4 place-items-center rounded-3xl bg-black/5 text-sm font-semibold text-(--ink-soft)">Image unavailable</div>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>

            <div className="relative z-10 border-t border-black/10 bg-white/60 px-6 py-4 backdrop-blur-md sm:px-8">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm text-(--ink-soft)">
                    <p aria-live="polite" aria-atomic="true">
                        Now showing: <span className="font-semibold text-(--ink)">{activeAnime.title}</span>
                    </p>
                    <p>
                        {prefersReducedMotion
                            ? "Autoplay disabled for reduced motion"
                            : isPaused
                                ? "Autoplay paused while interacting"
                                : `Autoplay every ${autoRotateMs / 1000}s`}
                    </p>
                </div>

                <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-black/8" aria-hidden="true">
                    <div
                        className={`hero-progress h-full rounded-full bg-(--accent) ${prefersReducedMotion ? "w-0" : "w-full"}`}
                        style={{
                            animationDuration: `${autoRotateMs}ms`,
                            animationPlayState: isPaused ? "paused" : "running",
                        }}
                        key={activeIndex}
                    />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center mb-5 gap-3">
                        <button type="button" onClick={showPrevious} className="pphat-btn border-black/10 bg-white/85 px-4 py-2 text-sm text-(--ink) hover:-translate-y-0.5" aria-label="Show previous featured anime" >
                            Prev
                        </button>
                        <button type="button" onClick={showNext} className="pphat-btn bg-(--accent) px-4 py-2 text-sm text-(--surface) hover:-translate-y-0.5" aria-label="Show next featured anime" >
                            Next
                        </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        {featuredAnime.map((anime, index) => {
                            const isActive = index === activeIndex;

                            return (
                                <button
                                    key={anime.id}
                                    type="button"
                                    onClick={() => goToSlide(index)}
                                    className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${isActive
                                        ? activeTheme.activeDot
                                        : "border-black/10 bg-white/60 text-(--ink-soft) hover:bg-white"
                                        }`}
                                    aria-label={`Show slide ${index + 1}: ${anime.title}`}
                                    aria-pressed={isActive}
                                >
                                    {index + 1}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
