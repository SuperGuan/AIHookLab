"use client";

import { HookResult } from "@/lib/types";
import HookCard from "./HookCard";

interface HookGridProps {
  hooks: HookResult[];
}

export default function HookGrid({ hooks }: HookGridProps) {
  if (hooks.length === 0) return null;

  return (
    <div className="mx-auto max-w-5xl px-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {hooks.map((hook, i) => (
          <HookCard key={hook.id} hook={hook} index={i} />
        ))}
      </div>
    </div>
  );
}
