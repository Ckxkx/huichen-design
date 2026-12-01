# Design tokens template

Use semantic names. One token, one role. Copy this structure for every design and fill each value from the screenshot.

## Colours

- background, surface, primary text, secondary text, accent, accent surface, border, success, danger
- Record each as hex, for example background #FAFAFA and accent #E8833A
- Record the contrast ratio for primary text on background and for accent text on accent surface

## Type

- Large title, title, headline, body, caption, button
- Record size, weight, and line height for each, for example title 34 Bold with line height 41
- Use the system font on iOS and Inter on web unless the screenshot shows another font

## Spacing and radius

- Use a 4 point scale, namely 4, 8, 12, 16, 20, 24, 32
- Record base spacing, card padding, section gap, and corner radius for card, button, pill, and thumbnail
- Round every measured value to the nearest step on that scale

## Tokens as JSON

```json
{
  "color": {
    "background": "#FAFAFA",
    "surface": "#FFFFFF",
    "textPrimary": "#1A1A1A",
    "textSecondary": "#808080",
    "accent": "#E8833A",
    "accentSurface": "#FFE5CC",
    "border": "#EEEEEE"
  },
  "spacing": {
    "base": 16,
    "cardPadding": 16,
    "sectionGap": 16,
    "radiusCard": 20,
    "radiusButton": 16,
    "radiusPill": 16
  },
  "type": {
    "largeTitle": { "size": 34, "weight": 700, "lineHeight": 41 },
    "cardTitle": { "size": 19, "weight": 700, "lineHeight": 24 },
    "body": { "size": 15, "weight": 400, "lineHeight": 20 },
    "caption": { "size": 13, "weight": 400, "lineHeight": 18 }
  }
}
```

Export this JSON from the HTML page and reuse it in the Figma plugin and in SwiftUI.
