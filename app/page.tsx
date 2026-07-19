"use client";

import dynamic from "next/dynamic";
import { AlertCircle, Home } from "lucide-react";
import { useMemo, useState } from "react";
import Footer from "@/components/Footer";
import FloorPlan from "@/components/FloorPlan";
import LoadingAnimation from "@/components/LoadingAnimation";
import Navbar from "@/components/Navbar";
import PromptInput from "@/components/PromptInput";
import RoomCard from "@/components/RoomCard";
import { getTotalArea } from "@/lib/renderer";
import type { HousePlan } from "@/types/house";

const ThreeScene = dynamic(() => import("@/components/ThreeScene"), {
  ssr: false,
  loading: () => <div className="h-[520px] rounded-lg border border-slate-200 bg-white p-5 shadow-sm">Loading 3D view...</div>,
});

const initialPlan: HousePlan = {
  house: { width: 44, height: 32, floors: 1 },
  rooms: [
    { name: "Living Room", x: 0, y: 0, width: 18, height: 14 },
    { name: "Kitchen", x: 18, y: 0, width: 12, height: 10 },
    { name: "Dining", x: 30, y: 0, width: 14, height: 10 },
    { name: "Primary Bedroom", x: 0, y: 14, width: 15, height: 12 },
    { name: "Bath", x: 15, y: 14, width: 7, height: 8 },
    { name: "Bedroom 2", x: 22, y: 14, width: 11, height: 10 },
    { name: "Garage", x: 0, y: 26, width: 18, height: 6 },
  ],
};

export default function HomePage() {
  const [prompt, setPrompt] = useState("Modern 2BHK house with garage");
  const [plan, setPlan] = useState<HousePlan>(initialPlan);
  const [source, setSource] = useState("sample");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const totalArea = useMemo(() => getTotalArea(plan), [plan]);

  async function generatePlan() {
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = (await response.json()) as { plan?: HousePlan; source?: string; error?: string };

      if (!response.ok || !data.plan) {
        throw new Error(data.error ?? "Could not generate a plan.");
      }

      setPlan(data.plan);
      setSource(data.source ?? "openai");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not generate a plan.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[390px_1fr]">
        <aside className="min-w-0 space-y-5">
          <PromptInput prompt={prompt} isLoading={isLoading} onPromptChange={setPrompt} onSubmit={generatePlan} />

          {isLoading ? <LoadingAnimation /> : null}
          {error ? (
            <div className="flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle aria-hidden className="mt-0.5 shrink-0" size={18} />
              {error}
            </div>
          ) : null}

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-950">Room information</h2>
                <p className="text-sm text-slate-500">{plan.rooms.length} rooms generated from {source}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <Home aria-hidden size={22} />
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-slate-950 p-4 text-white">
              <p className="text-sm text-slate-300">Estimated total area</p>
              <p className="mt-1 text-3xl font-semibold">{totalArea} sqft</p>
            </div>
            <div className="mt-4 space-y-3">
              {plan.rooms.map((room, index) => (
                <RoomCard key={`${room.name}-${index}`} room={room} />
              ))}
            </div>
          </section>
        </aside>

        <div className="min-w-0 space-y-6">
          <FloorPlan plan={plan} />
          <ThreeScene plan={plan} />
        </div>
      </div>
      <Footer />
    </main>
  );
}
