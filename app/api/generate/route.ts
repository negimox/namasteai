import { NextResponse } from "next/server";
import { HOUSE_PLAN_SCHEMA, getOpenAIClient } from "@/lib/openai";
import { parseHousePlan } from "@/lib/parser";

export async function POST(request: Request) {
  try {
    const { prompt } = (await request.json()) as { prompt?: string };

    if (!prompt || prompt.trim().length < 8) {
      return NextResponse.json({ error: "Describe the house in a little more detail." }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ plan: fallbackPlan(prompt), source: "fallback" });
    }

    const completion = await getOpenAIClient().chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You create simple conceptual single-floor house layouts. Return JSON only. Use feet. Use rectangular rooms. Keep rooms inside the house boundary and avoid negative coordinates.",
        },
        { role: "user", content: prompt },
      ],
      response_format: {
        type: "json_schema",
        json_schema: HOUSE_PLAN_SCHEMA,
      },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("OpenAI returned an empty response.");
    }

    const plan = parseHousePlan(JSON.parse(content));
    return NextResponse.json({ plan, source: "openai" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not generate a valid layout.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function fallbackPlan(prompt: string) {
  const wantsGarage = /garage/i.test(prompt);
  const wantsGarden = /garden|yard|lawn/i.test(prompt);
  const bedrooms = Number(prompt.match(/(\d)\s*(?:bhk|bed|bedroom)/i)?.[1] ?? 2);
  const house = { width: 44, height: wantsGarden ? 38 : 32, floors: 1 };
  const rooms = [
    { name: "Living Room", x: 0, y: 0, width: 18, height: 14 },
    { name: "Kitchen", x: 18, y: 0, width: 12, height: 10 },
    { name: "Dining", x: 30, y: 0, width: 14, height: 10 },
    { name: "Primary Bedroom", x: 0, y: 14, width: 15, height: 12 },
    { name: "Bath", x: 15, y: 14, width: 7, height: 8 },
  ];

  for (let index = 2; index <= Math.min(bedrooms, 4); index += 1) {
    rooms.push({
      name: `Bedroom ${index}`,
      x: 22 + ((index - 2) % 2) * 11,
      y: 14 + Math.floor((index - 2) / 2) * 10,
      width: 11,
      height: 10,
    });
  }

  if (wantsGarage) {
    rooms.push({ name: "Garage", x: 0, y: wantsGarden ? 26 : 24, width: 18, height: wantsGarden ? 12 : 8 });
  }

  if (wantsGarden) {
    rooms.push({ name: "Garden", x: 18, y: 28, width: 26, height: 10 });
  }

  return parseHousePlan({ house, rooms });
}
