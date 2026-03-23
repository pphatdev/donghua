import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "ghost";
};

export function Button({ className = "", variant = "primary", ...props }: ButtonProps) {
    const variantClass =
        variant === "primary"
            ? "pphat-btn bg-(--accent) text-(--surface)"
            : "pphat-btn bg-[var(--surface)] text-(--ink)";

    return <button className={`${variantClass} ${className}`.trim()} {...props} />;
}
