import Image from "next/image";
import Link from "next/link";

export const LOGO = {
  src: "/logo-chilango.png",
  width: 696,
  height: 374,
  alt: "Chilango",
};

export function Logo({
  className = "h-9 w-auto sm:h-10",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={LOGO.src}
      alt={LOGO.alt}
      width={LOGO.width}
      height={LOGO.height}
      priority={priority}
      className={`object-contain ${className}`}
    />
  );
}

export function LogoLink({
  className = "",
  logoClassName,
  priority = false,
  onClick,
}: {
  className?: string;
  logoClassName?: string;
  priority?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label="Chilango — inicio"
    >
      <Logo className={logoClassName} priority={priority} />
    </Link>
  );
}
