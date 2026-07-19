"use client";

import { Sparkles } from "lucide-react";

type PromptInputProps = {
  prompt: string;
  isLoading: boolean;
  onPromptChange: (value: string) => void;
  onSubmit: () => void;
};

const examples = [
  "Modern 2BHK house with garage",
  "Compact 3 bedroom home, open kitchen, garden",
  "1800 sqft family house with office and patio",
];

export default function PromptInput({ prompt, isLoading, onPromptChange, onSubmit }: PromptInputProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <label className="text-sm font-semibold text-slate-700" htmlFor="house-prompt">
        Describe your house
      </label>
      <textarea
        id="house-prompt"
        className="mt-3 min-h-36 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 p-4 text-base leading-6 text-slate-950 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        placeholder="Modern 3BHK house, 1800 sqft, garage, garden"
      />
      <div className="mt-4 flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:border-blue-300 hover:text-blue-700"
            key={example}
            onClick={() => onPromptChange(example)}
            type="button"
          >
            {example}
          </button>
        ))}
      </div>
      <button
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
        disabled={isLoading}
        onClick={onSubmit}
        type="button"
      >
        <Sparkles aria-hidden size={18} />
        {isLoading ? "Generating" : "Generate plan"}
      </button>
    </section>
  );
}
