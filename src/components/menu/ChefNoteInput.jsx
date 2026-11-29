"use client";

import React, { useState } from "react";
import { StickyNote, Check } from "lucide-react";

export default function ChefNoteInput({ value = "", onChange }) {
  const [open, setOpen] = useState(Boolean(value));

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#78716C] hover:text-[#C81E25] transition cursor-pointer"
      >
        <StickyNote className="w-3.5 h-3.5" />
        Add Chef&apos;s Note
      </button>
    );
  }

  return (
    <div className="mt-2.5 flex items-center gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Cooking note for the pizza chef..."
        className="flex-1 h-8 px-3 rounded-full bg-[#FAF7F2] border border-[#E5E0D6] text-xs text-[#18181B] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#C81E25]"
      />
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Save chef note"
        className="h-8 px-2.5 rounded-full bg-[#18181B] text-white text-[11px] font-semibold inline-flex items-center gap-1 hover:bg-[#C81E25] transition cursor-pointer"
      >
        <Check className="w-3 h-3" />
        Done
      </button>
    </div>
  );
}