import Link from "next/link";
import { bs } from "@/lib/belitsoft-paths";

type LogoProps = {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
};

export function BelitsoftLogo({
  variant = "dark",
  showTagline = false,
  className = "",
}: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-belitsoft-dark";
  const taglineColor =
    variant === "light" ? "text-white/70" : "text-belitsoft-gray-500";

  return (
    <Link href={bs("/")} className={`inline-flex flex-col ${className}`}>
      <span
        className={`text-xl font-bold uppercase tracking-wide sm:text-2xl ${textColor}`}
        aria-label="Belitsoft"
      >
        Bel<span className="text-belitsoft-red">IT</span>SOFT
      </span>
      {showTagline && (
        <span className={`mt-0.5 text-[10px] font-normal tracking-wide ${taglineColor}`}>
          A NOVENTIQ Company
        </span>
      )}
    </Link>
  );
}
