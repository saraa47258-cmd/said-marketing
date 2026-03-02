"use client";

interface CTAButtonProps {
  text: string;
  href?: string;
  className?: string;
}

export default function CTAButton({ text, href = "#final-cta", className = "" }: CTAButtonProps) {
  return (
    <a href={href} className={`btn-cta ${className}`}>
      {text}
    </a>
  );
}
