"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getCategories } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/components/providers/app-state";

export function SiteHeader() {
    const pathname = usePathname();
    const categories = getCategories();
    const { currentUser, logout } = useAppState();

    return (
        <header className="sticky top-0 z-40 border-b border-black/10 bg-(--surface)/90 backdrop-blur-sm">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-4">
                    <Link href="/" className="font-display text-2xl font-bold tracking-tight text-(--ink)">
                        Donghua Atlas
                    </Link>

                    <nav className="flex items-center gap-2 sm:gap-3">
                        <Link className="nav-link" href="/search">
                            Search
                        </Link>
                        <Link className="nav-link" href="/favorites">
                            Favorites
                        </Link>
                        {currentUser ? (
                            <div className="flex items-center gap-2">
                                <span className="hidden text-sm text-(--ink-soft) sm:inline">
                                    Hi, {currentUser.username}
                                </span>
                                <Button variant="ghost" onClick={logout} className="px-4 py-2 text-sm">
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <Link className="nav-link" href="/login">
                                Login
                            </Link>
                        )}
                    </nav>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1">
                    {categories.map((category) => {
                        const active = pathname.startsWith(`/category/${category.slug}`);
                        return (
                            <Link
                                key={category.slug}
                                href={`/category/${category.slug}`}
                                className={`chip ${active ? "chip-active" : ""}`.trim()}
                            >
                                {category.name}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </header>
    );
}
