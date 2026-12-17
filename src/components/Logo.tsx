import Image from "next/image";
import Link from "next/link";

/** The Ortho Neuro emblem (spine + neural network shield), cut from public/images/logo.png. */
export function LogoMark({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <span className={`relative inline-block ${className}`} aria-hidden="true">
      <Image src="/images/logo-mark.png" alt="" fill sizes="96px" className="object-contain" />
    </span>
  );
}

interface LogoProps {
  title: string;
  subtitle: string;
  variant?: "light" | "dark";
  onClick?: () => void;
}

/** Emblem + clinic name, linking home. `dark` is for dark backgrounds (footer). */
export default function Logo({ title, subtitle, variant = "light", onClick }: LogoProps) {
  const isDark = variant === "dark";
  return (
    <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0" onClick={onClick} aria-label={`${title} – ${subtitle}`}>
      <LogoMark className="w-11 h-10 sm:w-12 sm:h-11 md:w-14 md:h-13 shrink-0 transition-transform group-hover:scale-105" />
      <span className="flex flex-col leading-tight">
        <span className={`whitespace-nowrap text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight ${isDark ? "text-accent-300" : "text-primary-800"}`}>
          {title}
        </span>
        <span className={`${isDark ? "max-w-[13rem]" : "max-w-[10.5rem] sm:max-w-none sm:whitespace-nowrap"} text-[0.58rem] sm:text-[0.65rem] md:text-[0.7rem] leading-snug font-bold uppercase tracking-[0.1em] ${isDark ? "text-primary-100/80" : "text-accent-600"}`}>
          {subtitle}
        </span>
      </span>
    </Link>
  );
}
