"use client";

import Image from "next/image";

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
  variant?: "dark" | "light";
}

export default function Logo({
  className,
  width = 200,
  height = 24,
  variant = "dark",
}: LogoProps) {
  const src =
    variant === "light"
      ? "/images/readrink-logo-light.svg"
      : "/images/readrink-logo.svg";

  return (
    <Image
      src={src}
      alt="ReadRink"
      width={width}
      height={height}
      className={className}
      priority
    />
  );
}
