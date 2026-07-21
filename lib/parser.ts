import { z } from "zod";
import type { HousePlan } from "@/types/house";

export const housePlanSchema = z.object({
  house: z.object({
    width: z.number().positive().max(240),
    height: z.number().positive().max(240),
    floors: z.number().int().min(1).max(1),
  }),
  rooms: z
    .array(
      z.object({
        name: z.string().min(1).max(48),
        x: z.number().min(0),
        y: z.number().min(0),
        width: z.number().positive(),
        height: z.number().positive(),
      }),
    )
    .min(1)
    .max(18),
});

export function parseHousePlan(input: unknown): HousePlan {
  const plan = housePlanSchema.parse(input);

  for (const room of plan.rooms) {
    if (room.x + room.width > plan.house.width || room.y + room.height > plan.house.height) {
      throw new Error(`${room.name} extends outside the house boundary.`);
    }
  }

  return plan;
}

export function parseJsonHousePlan(content: string): HousePlan {
  const cleaned = content
    .trim()
    .replace(/^```json/i, "")
    .replace(/^```/, "")
    .replace(/```$/, "")
    .trim();

  return parseHousePlan(JSON.parse(cleaned));
}
