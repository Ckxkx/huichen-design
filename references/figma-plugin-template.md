# Figma plugin template

Use this template for every Figma version in this skill. It draws editable native nodes. It does not try to write a .fig file directly.

## manifest.json

```json
{
  "name": "UI Remix",
  "id": "ui-remix-local",
  "api": "1.0.0",
  "editorType": ["figma"],
  "main": "code.js",
  "documentAccess": "dynamic-page",
  "networkAccess": {
    "allowedDomains": ["none"]
  }
}
```

Replace the name with the design name when you generate a real plugin. Keep api as 1.0.0, keep documentAccess as dynamic-page, and keep main as code.js.

## Tokens in code.js

Define the tokens once at the top and reuse them everywhere. Do not hard code the same colour twice.

```js
var TOKENS = {
  background: { r: 0.98, g: 0.98, b: 0.98 },
  surface: { r: 1, g: 1, b: 1 },
  textPrimary: { r: 0.1, g: 0.1, b: 0.1 },
  textSecondary: { r: 0.5, g: 0.5, b: 0.5 },
  accent: { r: 0.91, g: 0.51, b: 0.23 },
  accentSurface: { r: 1, g: 0.9, b: 0.8 },
  border: { r: 0.93, g: 0.93, b: 0.93 }
};
var SPACING = { base: 16, cardPadding: 16, radiusCard: 20, radiusPill: 16 };
```

Colour helper. Figma uses 0 to 1 for each channel. Convert hex to that range before use. For example #E8833A becomes r 0.91, g 0.51, b 0.23.

## code.js

Rules for code.js. The plugin main thread runs in a restricted sandbox.

- Use only plain JavaScript.
- Do not use import or export.
- Do not use optional chaining.
- Do not use spread syntax.
- Do not use nullish coalescing.
- Load every font with figma.loadFontAsync before setting text.
- Name every layer for its role, such as Timeline/Card/Title.
- Use auto layout on every card and row, with padding and item spacing from the 4 point scale.
- Call figma.closePlugin at the end.
- Check the file with node --check before delivery.

Minimal working example. Adapt the sizes, colours, and text to the analysed spec.

```js
async function main() {
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });

  var frame = figma.createFrame();
  frame.name = "Remix - Home";
  frame.resize(390, 844);
  frame.fills = [{ type: "SOLID", color: TOKENS.background }];
  frame.layoutMode = "VERTICAL";
  frame.paddingTop = 24;
  frame.paddingLeft = 20;
  frame.paddingRight = 20;
  frame.itemSpacing = 16;

  var title = figma.createText();
  title.name = "Header/Title";
  title.characters = "Title here";
  title.fontSize = 34;
  title.fontName = { family: "Inter", style: "Bold" };
  title.fills = [{ type: "SOLID", color: TOKENS.textPrimary }];
  frame.appendChild(title);

  var card = figma.createFrame();
  card.name = "Timeline/Card";
  card.resize(350, 110);
  card.cornerRadius = SPACING.radiusCard;
  card.fills = [{ type: "SOLID", color: TOKENS.surface }];
  card.layoutMode = "HORIZONTAL";
  card.paddingTop = 16;
  card.paddingLeft = 16;
  card.paddingRight = 16;
  card.itemSpacing = 14;
  frame.appendChild(card);

  var body = figma.createText();
  body.name = "Timeline/Card/Title";
  body.characters = "Card text here";
  body.fontSize = 19;
  body.fontName = { family: "Inter", style: "Bold" };
  body.fills = [{ type: "SOLID", color: TOKENS.textPrimary }];
  card.appendChild(body);

  figma.currentPage.appendChild(frame);
  figma.viewport.scrollAndZoomIntoView([frame]);
  figma.closePlugin("Done");
}

main();
```

Install steps to give the user.

1. Open Figma Desktop.
2. Open Plugins, then Development, then Import plugin from manifest.
3. Choose manifest.json from the plugin folder.
4. Run the plugin once from Plugins then Development.
5. Find the new frame on the canvas and edit any node directly.
