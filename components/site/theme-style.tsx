"use client";

import { ThemeSettings } from "@/lib/types";

function hexToHsl(hex: string) {
  const normalized = hex.replace("#", "");
  const full =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
    }
    h /= 6;
  }

  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

export function ThemeStyle({ theme }: { theme: ThemeSettings }) {
  return (
    <style jsx global>{`
      :root {
        --primary: ${hexToHsl(theme.primary)};
        --secondary: ${hexToHsl(theme.lavender)};
        --accent: ${hexToHsl(theme.blush)};
        --foreground: ${hexToHsl(theme.ink)};
        --background: ${hexToHsl(theme.background)};
        --ring: ${hexToHsl(theme.primary)};
      }
      body {
        background:
          radial-gradient(circle at 12% 4%, ${theme.blush}55, transparent 28rem),
          radial-gradient(circle at 88% 8%, ${theme.lavender}44, transparent 24rem),
          ${theme.background};
      }
    `}</style>
  );
}
