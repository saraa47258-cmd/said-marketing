"use client";

import React from "react";

interface SectionDividerProps {
  color?: string;
  bgColor?: string;
  flip?: boolean;
  variant?: "wave" | "curve" | "tilt";
}

export default function SectionDivider({
  color = "#FAFAFC",
  bgColor = "transparent",
  flip = false,
  variant = "wave",
}: SectionDividerProps) {
  const shapes: Record<string, React.ReactNode> = {
    wave: (
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block", width: "100%", height: "auto" }}
      >
        <path
          d="M0,40 C360,100 720,0 1080,60 C1260,80 1380,40 1440,40 L1440,100 L0,100 Z"
          fill={color}
        />
      </svg>
    ),
    curve: (
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block", width: "100%", height: "auto" }}
      >
        <path
          d="M0,60 Q720,0 1440,60 L1440,80 L0,80 Z"
          fill={color}
        />
      </svg>
    ),
    tilt: (
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block", width: "100%", height: "auto" }}
      >
        <polygon points="0,60 1440,0 1440,60" fill={color} />
      </svg>
    ),
  };

  return (
    <div
      className={`section-divider ${flip ? "flip" : ""}`}
      style={{ background: bgColor }}
    >
      {shapes[variant]}
    </div>
  );
}
