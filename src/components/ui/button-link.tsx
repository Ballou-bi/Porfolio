import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  /** Ouvre dans un nouvel onglet (liens externes) */
  external?: boolean;
  className?: string;
};

const base =
  "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-transform duration-300 active:scale-[0.97]";

const variants = {
  solid: "bg-accent text-ink",
  outline: "border border-paper/25 text-paper hover:border-paper",
};

/**
 * Lien stylé en bouton, avec micro-interaction : un fond glisse au survol
 * et la flèche change de position. Aucun bouton décoratif : c'est toujours un lien réel.
 */
export function ButtonLink({
  href,
  children,
  variant = "solid",
  external = false,
  className = "",
}: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const fill =
    variant === "solid" ? "bg-paper" : "bg-paper text-ink";

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 ${fill}`}
      />
      <span
        className={`relative z-10 transition-colors duration-300 ${
          variant === "outline" ? "group-hover:text-ink" : ""
        }`}
      >
        {children}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className={`relative z-10 size-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
          variant === "outline" ? "group-hover:text-ink" : ""
        }`}
      />
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
