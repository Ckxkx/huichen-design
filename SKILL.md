# Huichen Design Skill

## Take the screenshot in

- Ask for the screenshot when the user has not sent one yet, and ask which platform it is for when the screenshot does not make that clear.

- Ask what the design is for, such as a timeline app or a beauty tracker, and what to keep and what to change.

- Ask whether the user wants the editable HTML page, the Figma version, or both, and build the HTML page first when they have not chosen.

- Read the screenshot with `muse.read` and use `muse.visual_grounding` when a component position or count is unclear.

- Keep the original screenshot as the reference and do not invent a different layout when the screenshot is readable.

## Analyse the design to a professional spec

- List the layout structure in order from top to bottom, including the header, the main content, the cards, and the bottom bar.

- Record semantic colour tokens, not one off hex values, for background, surface, primary text, secondary text, accent, accent surface, border, and success or danger where the screenshot shows them.

- Record the type scale as named styles for large title, title, headline, body, caption, and button, including size, weight, and line height where the screenshot shows it.

- Use a 4 point spacing scale for every gap, padding, and radius, and round any measured value to the nearest step on that scale.

- Record the grid or list pattern, including column count, column gap, and how the layout changes on a wider screen.

- Record each component with its name, its anatomy, and its states for default, pressed, selected, disabled, and empty, and record the interaction each state implies.

- Check the text colour against its background for contrast, and flag any pair below 4.5 to 1 for body text or below 3 to 1 for large text.

- Check every touch target against a 44 point minimum on iOS, and flag any button, tab, or icon below that size.

- Replace any brand logo, photo, or trademarked artwork with a placeholder shape or a neutral label, and keep the layout and the structure instead of copying the assets.

- Show the user this spec as a token list and a component list, and wait for a correction when a colour, a label, or a layout looks uncertain.

## Build the editable HTML page

- Build the page with `artifact.create_web_static` so the user can open it at once and change it in the browser.

- Use the semantic tokens from the analysis as CSS variables, and name each variable for its role.

- Put an editor panel beside or above the preview with controls for primary colour, background colour, text colour, card colour, corner radius, spacing, font size, and dark or light mode.

- Add a token panel that shows the current tokens as JSON, with a copy control, and show the contrast ratio for primary text on background and for accent text on its surface.

- Add three presets for warm, minimal, and dark, so the user can compare directions without rebuilding the page.

- Add layout controls for list or grid, for one or two columns on wide screens, and for showing or hiding each section.

- Make the main text editable in place, and make the interactive elements work, such as switching tabs, liking an item, expanding a card, and opening a detail view.

- Add export controls that copy the current HTML and CSS, download the current page as a single HTML file, and download the tokens as JSON.

- Keep every edit client side only, with no account and no server, and keep the page usable after a reload with the last edits kept in the browser.

- Keep touch targets at 44 points or more, keep focus visible on keyboard navigation, and keep the preview readable at 390 pixels wide and at desktop width.

- Present the finished page with its card and tell the user which control to try first.

## Build the Figma version with a plugin

- Do not promise a direct .fig file, because the .fig format is a proprietary binary format and direct generation is fragile and often fails to open.

- Generate a Figma plugin instead, with two files named manifest.json and code.js, and write them with `muse.write` under the design folder for this job.

- Follow the template in references/figma-plugin-template.md for the manifest and the plugin code.

- Name every layer for its role, such as Timeline/Card/Title, and group the design under one frame named for the screen.

- Draw the design with `figma.createFrame`, `figma.createRectangle`, `figma.createEllipse`, and `figma.createText`, and set fills, corner radius, auto layout, padding, and spacing from the same tokens used in the HTML page.

- Create paint styles and text styles for the main tokens and type styles where the plugin API supports them, and reuse those styles instead of hard coding the same colour twice.

- Use auto layout on every card and row, with padding and item spacing from the 4 point scale, so the frame resizes cleanly when text changes.

- Load every font with `figma.loadFontAsync` before setting any text, and use only plain JavaScript in code.js with no imports, no optional chaining, and no spread syntax.

- Check the plugin code with `node --check` before delivery, and fix any syntax error it reports.

- Give the install steps in plain words, namely open Figma Desktop, open Plugins then Development then Import plugin from manifest, choose manifest.json, run the plugin once, and find the new frame on the canvas.

- Tell the user the plugin draws editable native nodes, so they can select any frame, text, or shape in Figma and change it there.

## Give the replication prompt and code

- Write a replication prompt that describes the layout, the tokens, the components, and the interactions in plain words, without naming the original app or copying its text.

- Give three code versions from the same spec, namely HTML with Tailwind, SwiftUI for iOS, and a short Figma AI prompt.

- Keep the SwiftUI version close to the user's iOS work, using VStack, HStack, LazyVGrid, and matched corner radius and spacing, and define the colours once as named tokens.

- Put the prompt and the code in one markdown file under the design folder, attach it in the reply, and paste the prompt itself in chat so the user can copy it at once.

- Name what was changed from the original, such as replaced images, rewritten labels, and a different accent colour, so the result is inspiration rather than a copy.

## Test before delivery

- Test every editor control once, including each colour picker, each slider, the dark or light switch, the list or grid switch, and each preset.

- Test every interaction once, including tapping a card to expand it, tapping a tab, liking an item, searching, copying HTML and CSS, downloading HTML, and downloading tokens as JSON.

- Test the preview at 390 pixels wide and at desktop width, and check that nothing overflows and that the touch targets stay usable.

- Test the Figma plugin code with `node --check`, and test that every font in code.js is loaded before its text is set.

- Report the test result in plain words, including what passed and what still needs the user to try, instead of claiming a full pass when a step was not driven.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [Figma Plugin API](https://developers.figma.com/docs/plugins/api/figma/) for the node creation calls used in the plugin code.

- [Figma Plugin Manifest](https://developers.figma.com/docs/plugins/manifest/) for the manifest fields used in the plugin install.

- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) for iOS type, spacing, touch targets, and dark mode.

- [Mobbin](https://mobbin.com) for finding more reference screenshots by pattern or flow when the user wants another example.

## Alternatives for better results

- Offer a second variant with a different accent colour or a denser layout when the user is choosing between directions, instead of rebuilding the same page twice.

- Offer to adapt the same spec to the user's own app, such as a timeline list or a product card list, when the screenshot is only a starting point.

- Offer to export the tokens as JSON when the user wants the same colours and spacing in code or in another tool.
