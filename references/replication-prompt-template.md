# Replication prompt template

Copy this structure for every design. Fill each line from the analysed spec. Do not name the original app. Do not copy its text or its images.

## Prompt to copy

```
Recreate this UI as a clean, original design with the same structure but new text and placeholder images.

Platform: [iOS / Android / Web]
Screen size: [for example 390 by 844]
Layout, top to bottom: [header, content, cards, bottom bar]
Colours: background [#], surface [#], primary text [#], secondary text [#], accent [#], border [#]
Type: title [size and weight], body [size and weight], caption [size and weight]
Spacing: [base spacing], corner radius [value], grid [columns]
Components: [list each component and its states]
Interactions: [tab switch, like, expand, open detail]
Style: [minimal, warm, Apple-like, or as analysed]
Do not copy any logo, photo, or brand text. Use placeholder shapes and neutral labels.
```

## Code to give with the prompt

Give three versions from the same spec.

1. HTML with Tailwind, one file, with the tokens as CSS variables and the editor controls from the HTML page.
2. SwiftUI for iOS, using VStack, HStack, LazyVGrid, and the same corner radius and spacing.
3. A short Figma AI prompt, one paragraph, with the layout, the tokens, and the components only.

## What to list as changed

List each change from the original, for example replaced images, rewritten labels, and a different accent colour. This keeps the result as inspiration rather than a copy.
