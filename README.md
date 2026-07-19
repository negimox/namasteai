# NamasteAI Home Designer

NamasteAI Home Designer is a hackathon MVP that turns a plain-English house prompt into a conceptual home layout. Users can generate a simple room plan, inspect room dimensions, view a 2D SVG floor plan, rotate an interactive 3D model, and download the floor plan as a PNG.

This is a concept-design tool, not a CAD or construction blueprint application. It supports simple single-floor rectangular rooms and focuses on fast visual exploration.

## Features

- Natural language prompt input with preset examples
- OpenAI-powered structured JSON generation
- Built-in fallback generator when no OpenAI API key is configured
- JSON validation for house and room dimensions
- SVG floor plan with room labels and dimensions
- Interactive 3D visualization using React Three Fiber and Three.js
- Room information sidebar with area calculations
- Total area estimate
- PNG floor plan download
- Responsive UI for desktop and mobile

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Three.js
- React Three Fiber
- Drei
- OpenAI API
- Zod

## Requirements

- Node.js 22.13.0 or newer is recommended
- npm
- Optional: OpenAI API key for real AI generation

The app can still run without an OpenAI API key. In that case, the API route returns a local fallback layout so the demo remains usable.

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file if you want OpenAI-backed generation:

```bash
cp .env.example .env.local
```

`OPENAI_MODEL` is optional. If it is not set, the app uses `gpt-4o-mini`.

Run the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:3000
```

Try a prompt such as:

```text
Modern 2BHK house with garage
```

## Available Scripts

```bash
npm run dev
```

Starts the local Next.js development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Runs the production build. Run `npm run build` first.

```bash
npm run lint
```

Runs ESLint across the project.

```bash
npm run smoke
```

Starts the production server on a test port, loads the home page, calls the generation API, and verifies that a plan is returned.

## Project Structure

```text
app/
  api/generate/route.ts    API route for AI/fallback plan generation
  globals.css              Global styles
  layout.tsx               Root layout and metadata
  page.tsx                 Main app screen

components/
  FloorPlan.tsx            SVG floor plan renderer and PNG export
  Footer.tsx               Footer copy
  LoadingAnimation.tsx     Loading state
  Navbar.tsx               Top navigation
  PromptInput.tsx          Prompt textarea and examples
  RoomCard.tsx             Room information card
  ThreeScene.tsx           Interactive 3D scene

lib/
  openai.ts                OpenAI client and JSON schema
  parser.ts                Zod validation helpers
  renderer.ts              Area and render utilities

types/
  house.ts                 Shared house and room types

scripts/
  smoke.mjs                Production smoke test
```

## How Generation Works

1. The user enters a house description.
2. The app posts the prompt to `/api/generate`.
3. If `OPENAI_API_KEY` is configured, OpenAI returns structured JSON.
4. If no API key is configured, a deterministic fallback plan is generated.
5. The response is validated with Zod.
6. The validated plan is rendered as a 2D floor plan, 3D scene, and room list.

Expected plan shape:

```json
{
  "house": {
    "width": 40,
    "height": 30,
    "floors": 1
  },
  "rooms": [
    {
      "name": "Living Room",
      "x": 0,
      "y": 0,
      "width": 16,
      "height": 14
    }
  ]
}
```

Coordinates and dimensions are in feet.

## Scope

Supported:

- Single-floor layouts
- Rectangular rooms
- Conceptual room dimensions
- 2D and 3D visualization

Not supported:

- CAD precision
- Structural engineering
- Construction-ready blueprints
- Plumbing or electrical planning
- Multi-floor rendering
- Furniture placement

## Deployment

The project is ready for Vercel deployment.

For OpenAI-backed generation in production, add these environment variables in Vercel:

```bash
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini
```

Then deploy with the standard Vercel flow.
