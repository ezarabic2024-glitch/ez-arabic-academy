import { Link } from "react-router-dom";

type LogoProps = {
  className?: string;
  imageClassName?: string;
};

export function Logo({
  className = "",
  imageClassName = "",
}: LogoProps) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center ${className}`.trim()}
      aria-label="EZ Arabic Academy - Home"
    >
      <img
        src="/images/logo.png"
        alt="EZ Arabic Academy"
        className={`logo-image ${imageClassName}`.trim()}
      />
    </Link>
  );
}