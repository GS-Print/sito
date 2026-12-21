import React from "react";
import { BASE } from "@/lib/base";

interface IconProps { size?: number; className?: string }

export const Icon = {
  arrow: ({ size = 14, className = "" }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  ),
};

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <div
      role="img"
      aria-label="GS Print"
      style={{
        width: size,
        height: size,
        background: "currentColor",
        WebkitMaskImage: `url(${BASE}/assets/logo-mark.svg)`,
        maskImage: `url(${BASE}/assets/logo-mark.svg)`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain"
      }}
    />
  );
}
