"use client";

import { useDispatch } from "react-redux";
import { setColor } from "../redux/features/bgColorSlice";

const colors = [
  "#f87171",
  "#60a5fa",
  "#34d399",
  "#fbbf24",
  "#a78bfa",
  "#ffffff",
];

export default function ColorPalette() {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-4 mt-5">
      {colors.map((color) => (
        <div
          key={color}
          onClick={() => dispatch(setColor(color))}
          className="w-12 h-12 rounded-full cursor-pointer shadow-md"
          style={{
            backgroundColor: color,
            border: color === "#ffffff" ? "2px solid black" : "none",
          }}
        />
      ))}
    </div>
  );
}