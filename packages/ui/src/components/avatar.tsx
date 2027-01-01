import * as React from "react";
import { cn } from "../lib/utils";

const tones = ["blue", "cyan", "green", "orange", "pink", "purple", "red", "yellow", "gray"] as const;
export type AvatarTone = (typeof tones)[number];

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] || "?").slice(0, 2)).toUpperCase();
}
function hashTone(name: string): AvatarTone {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return tones[h % tones.length];
}

export function Avatar({ name, src, tone, size = "md", className }: { name: string; src?: string; tone?: AvatarTone; size?: "xs" | "sm" | "md" | "lg"; className?: string }) {
  const t = tone ?? hashTone(name);
  return (
    <span className={cn("inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-sm font-medium", size === "xs" ? "size-4 text-[9px]" : size === "sm" ? "size-6 text-[10px]" : size === "lg" ? "size-10 text-subheading" : "size-8 text-caption", "border text-avatar-fg", className)} style={{ backgroundColor: `var(--oc-avatar-bg-${t})`, borderColor: `var(--oc-avatar-border-${t})` }}>
      {src ? <img src={src} alt={name} className="size-full object-cover" /> : initials(name)}
    </span>
  );
}
