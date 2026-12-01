# Professional checklist

Run this list before delivery. Do not claim a full pass when a step was not driven.

## Tokens and type

- Every colour has a semantic name and a hex value, with no one off colour left in the code
- Type styles are named, with size, weight, and line height recorded
- Spacing and radius use the 4 point scale

## Contrast and touch

- Body text contrast is 4.5 to 1 or better, large text contrast is 3 to 1 or better
- Every button, tab, and icon target is 44 points or more on iOS
- Focus is visible on keyboard navigation

## HTML page

- Every colour picker, slider, preset, and layout switch was tested once
- Card expand, tab switch, like, search, copy HTML and CSS, download HTML, and download tokens were tested once
- The preview was checked at 390 pixels wide and at desktop width, with no overflow

## Figma plugin

- The code passes `node --check`
- Every font is loaded with `figma.loadFontAsync` before its text is set
- Every layer has a role based name, every card uses auto layout, and no colour is hard coded twice

## Replication output

- The prompt names the layout, the tokens, the components, and the interactions without naming the original app
- HTML with Tailwind, SwiftUI, and the Figma AI prompt all use the same tokens
- The changes from the original are listed, including replaced images and rewritten labels
