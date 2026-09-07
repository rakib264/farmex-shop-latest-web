import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const LOGO_SRC = "/images/pitch/farmex-logo.png";
const LOGO_WIDTH = 334;
const LOGO_HEIGHT = 109;

type FarmexLogoVariant = "nav" | "footer";

type FarmexLogoProps = {
  variant?: FarmexLogoVariant;
  className?: string;
  priority?: boolean;
  asLink?: boolean;
};

const variantClasses: Record<FarmexLogoVariant, string> = {
  nav: "h-10 w-auto sm:h-11 md:h-12",
  footer: "h-12 w-auto sm:h-14 md:h-16",
};

export default function FarmexLogo({
  variant = "nav",
  className,
  priority = false,
  asLink = false,
}: FarmexLogoProps) {
  const image = (
    <span className="inline-flex items-center">
      <Image
        src={LOGO_SRC}
        alt="Farmex Shop - Everyone can be a little green"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority={priority}
        sizes={
          variant === "nav"
            ? "(max-width: 768px) 200px, 250px"
            : "(max-width: 768px) 240px, 300px"
        }
        className={cn(
          "block h-auto max-w-none object-contain object-left",
          variantClasses[variant],
          className,
        )}
      />
    </span>
  );

  if (asLink) {
    return (
      <Link
        href="#home"
        className="inline-flex shrink-0 items-center transition-opacity hover:opacity-90"
        aria-label="Farmex Shop home"
      >
        {image}
      </Link>
    );
  }

  return image;
}
