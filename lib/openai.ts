import OpenAI from "openai";

export function getOpenAIClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

export const HOUSE_PLAN_SCHEMA = {
  name: "house_plan",
  schema: {
    type: "object",
    additionalProperties: false,
    required: ["house", "rooms"],
    properties: {
      house: {
        type: "object",
        additionalProperties: false,
        required: ["width", "height", "floors"],
        properties: {
          width: { type: "number" },
          height: { type: "number" },
          floors: { type: "number" },
        },
      },
      rooms: {
        type: "array",
        minItems: 1,
        maxItems: 18,
        items: {
          type: "object",
          additionalProperties: false,
          required: ["name", "x", "y", "width", "height"],
          properties: {
            name: { type: "string" },
            x: { type: "number" },
            y: { type: "number" },
            width: { type: "number" },
            height: { type: "number" },
          },
        },
      },
    },
  },
  strict: true,
} as const;
