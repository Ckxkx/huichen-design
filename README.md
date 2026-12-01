# Huichen Design Skill

Take a screenshot of a UI design and turn it into an editable HTML page and a Figma plugin, with controls for color, layout, and interaction, plus a replication prompt and code.

## What it does

1. Send a UI screenshot and say what it is for, what to keep, and what to change.
2. The skill analyses the layout, color tokens, type scale, spacing, corner radius, components, and interaction states.
3. You get an editable HTML page with an editor panel for primary color, background, text, card color, corner radius, spacing, font size, dark/light mode, and list/grid layout. Text is editable in place, cards expand, tabs switch, and you can copy or download the HTML/CSS.
4. You get a Figma plugin (`manifest.json` + `code.js`) that draws the same design as editable native nodes in Figma.
5. You get a replication prompt plus code in HTML/Tailwind, SwiftUI, and a short Figma AI prompt.

## Why a plugin, not a .fig file

The `.fig` format is a proprietary binary format, so direct generation is fragile and often fails to open. The plugin route is the reliable one: import it in Figma Desktop under Plugins > Development > Import plugin from manifest, run it once, and edit any node on the canvas.

## Files

- `SKILL.md` — the skill instructions
- `skill.yaml` — name, title, and description
- `references/figma-plugin-template.md` — manifest and `code.js` template
- `references/replication-prompt-template.md` — replication prompt template
- `examples/timeline-today-figma-plugin/` — a worked Figma plugin example
- `examples/timeline-today-replication.md` — a worked replication prompt with HTML/Tailwind and SwiftUI code

## Install as a Muse skill

Copy this folder to `~/workspace/custom-skills/huichen_design/` and keep `SKILL.md` and `skill.yaml` together.

## Note on original designs

Replace brand logos, photos, and trademarked artwork with placeholders. Keep the layout and structure, rewrite the text, and change the accent color when you reuse an idea. The skill is for inspiration and remixing, not for copying an app pixel for pixel.
