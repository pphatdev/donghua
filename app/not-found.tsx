import Link from "next/link";

export default function NotFound() {
    return (
        <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--ink-soft)">404</p>
            <h1 className="mt-4 font-display text-6xl text-(--ink)">Page Not Found</h1>
            <p className="mt-4 max-w-xl text-(--ink-soft)">
                This route does not exist in the current Donghua Atlas map.
            </p>
            <Link href="/" className="mt-6 text-sm font-semibold text-(--accent)">
                Return home
            </Link>
        </main>
    );
}
