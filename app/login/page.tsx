"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/components/providers/app-state";

export default function LoginPage() {
    const [mode, setMode] = useState<"login" | "register">("login");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState<string | null>(null);

    const { login, register } = useAppState();
    const router = useRouter();

    const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const result =
            mode === "login"
                ? login({ email, password })
                : register({ username, email, password });

        setMessage(result.message);

        if (result.ok) {
            router.push("/favorites");
        }
    };

    return (
        <main className="mx-auto w-full max-w-xl px-4 py-10 sm:px-6">
            <div className="rounded-3xl border border-black/10 bg-(--surface) p-6 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--ink-soft)">
                    Account
                </p>
                <h1 className="mt-2 font-display text-5xl text-(--ink)">
                    {mode === "login" ? "Welcome Back" : "Create Account"}
                </h1>

                <div className="mt-6 flex gap-2">
                    <Button
                        className="px-4 py-2 text-sm"
                        variant={mode === "login" ? "primary" : "ghost"}
                        onClick={() => setMode("login")}
                        type="button"
                    >
                        Login
                    </Button>
                    <Button
                        className="px-4 py-2 text-sm"
                        variant={mode === "register" ? "primary" : "ghost"}
                        onClick={() => setMode("register")}
                        type="button"
                    >
                        Register
                    </Button>
                </div>

                <form className="mt-6 space-y-3" onSubmit={onSubmit}>
                    {mode === "register" ? (
<label className="block text-sm text-(--ink-soft)">
                Username
                <input
                  className="mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Your display name"
                />
              </label>
            ) : null}

            <label className="block text-sm text-(--ink-soft)">
              Email
              <input
                className="mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                type="email"
              />
            </label>

            <label className="block text-sm text-(--ink-soft)">
                        Password
                        <input
                            className="mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="••••••••"
                            type="password"
                        />
                    </label>

                    <Button className="mt-2 px-4 py-2 text-sm" type="submit">
                        {mode === "login" ? "Log In" : "Create Account"}
                    </Button>

                    {message ? <p className="text-sm text-(--ink-soft)">{message}</p> : null}
                </form>
            </div>
        </main>
    );
}
