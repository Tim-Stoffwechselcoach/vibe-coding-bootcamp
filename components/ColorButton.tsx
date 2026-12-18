"use client";

import { useState } from "react";

// Pastellfarben, zwischen denen der Button bei jedem Klick wechselt
const COLORS = ["#ffffff", "#fde8e4", "#e4f1fd", "#e8f7e4", "#fdf6e4", "#f1e4fd"];

export default function ColorButton() {
  const [index, setIndex] = useState(0);

  const next = () => {
    const nextIndex = (index + 1) % COLORS.length;
    setIndex(nextIndex);
    // Hintergrundfarbe der ganzen Seite setzen
    document.body.style.backgroundColor = COLORS[nextIndex];
  };

  return (
    <button
      type="button"
      onClick={next}
      className="mt-8 rounded-full border border-gray-300 bg-white px-6 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:shadow-md"
    >
      🎨 Farbe wechseln
    </button>
  );
}
