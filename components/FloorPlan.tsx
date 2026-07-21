"use client";

import { Download } from "lucide-react";
import type { HousePlan } from "@/types/house";
import { fitScale } from "@/lib/renderer";

type FloorPlanProps = {
  plan: HousePlan;
};

const roomColors = ["#dbeafe", "#dcfce7", "#fef3c7", "#fde2e2", "#e0e7ff", "#cffafe", "#fce7f3"];

export default function FloorPlan({ plan }: FloorPlanProps) {
  const scale = fitScale(plan);
  const width = plan.house.width * scale;
  const height = plan.house.height * scale;

  function downloadPng() {
    const svg = document.getElementById("floor-plan-svg");
    if (!(svg instanceof SVGSVGElement)) return;

    const serialized = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(width * 2);
      canvas.height = Math.ceil(height * 2);
      const context = canvas.getContext("2d");
      if (!context) return;
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.scale(2, 2);
      context.drawImage(image, 0, 0);
      URL.revokeObjectURL(url);

      const link = document.createElement("a");
      link.download = "namasteai-floor-plan.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };

    image.src = url;
  }

  return (
    <section className="min-w-0 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">2D floor plan</h2>
          <p className="text-sm text-slate-500">
            {plan.house.width} ft x {plan.house.height} ft
          </p>
        </div>
        <button
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
          onClick={downloadPng}
          title="Download floor plan PNG"
          type="button"
        >
          <Download aria-hidden size={16} />
          PNG
        </button>
      </div>
      <div className="overflow-auto rounded-lg bg-slate-50 p-4">
        <svg
          id="floor-plan-svg"
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Generated floor plan"
        >
          <rect width={width} height={height} fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          {plan.rooms.map((room, index) => {
            const x = room.x * scale;
            const y = room.y * scale;
            const roomWidth = room.width * scale;
            const roomHeight = room.height * scale;

            return (
              <g key={`${room.name}-${index}`}>
                <rect
                  x={x}
                  y={y}
                  width={roomWidth}
                  height={roomHeight}
                  fill={roomColors[index % roomColors.length]}
                  stroke="#334155"
                  strokeWidth="2"
                />
                <text x={x + roomWidth / 2} y={y + roomHeight / 2 - 4} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
                  {room.name}
                </text>
                <text x={x + roomWidth / 2} y={y + roomHeight / 2 + 14} textAnchor="middle" fontSize="11" fill="#475569">
                  {room.width} x {room.height} ft
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
