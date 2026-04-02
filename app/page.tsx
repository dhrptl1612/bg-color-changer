"use client";

import { useSelector } from "react-redux";
import ColorPalette from "../components/ColorPalette";

export default function Home() {
  const bgColor = useSelector((state: any) => state.bgColor.color);

  return (
    <div
      style={{ backgroundColor: bgColor }}
      className="min-h-screen p-5 transition-all duration-300"
    >
      <h1 className="text-3xl font-bold mb-5">
        Bg Color Changer with Redux
      </h1>

      <ColorPalette />
    </div>
  );
}