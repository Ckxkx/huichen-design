var TOKENS = {
  background: { r: 0.98, g: 0.98, b: 0.98 },
  surface: { r: 1, g: 1, b: 1 },
  textPrimary: { r: 0.1, g: 0.1, b: 0.1 },
  textSecondary: { r: 0.42, g: 0.42, b: 0.42 },
  accent: { r: 0.91, g: 0.51, b: 0.23 },
  accentSurface: { r: 1, g: 0.9, b: 0.78 },
  accentText: { r: 0.55, g: 0.35, b: 0.15 },
  searchBg: { r: 0.93, g: 0.93, b: 0.93 },
  thumbBg: { r: 0.98, g: 0.85, b: 0.68 }
};
var SPACING = { base: 16, cardPadding: 16, radiusCard: 20, radiusPill: 16, radiusThumb: 14 };
var TYPE = {
  largeTitle: { size: 34, style: "Bold", lineHeight: 41 },
  cardTitle: { size: 19, style: "Bold", lineHeight: 24 },
  body: { size: 16, style: "Regular", lineHeight: 20 },
  caption: { size: 13, style: "Regular", lineHeight: 18 },
  meta: { size: 14, style: "Regular", lineHeight: 18 }
};

async function main() {
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });

  var frame = figma.createFrame();
  frame.name = "Timeline/Today";
  frame.resize(390, 844);
  frame.fills = [{ type: "SOLID", color: TOKENS.background }];
  frame.layoutMode = "VERTICAL";
  frame.paddingTop = 24;
  frame.paddingLeft = 20;
  frame.paddingRight = 20;
  frame.paddingBottom = 24;
  frame.itemSpacing = SPACING.base;

  var header = figma.createFrame();
  header.name = "Header";
  header.fills = [];
  header.layoutMode = "VERTICAL";
  header.itemSpacing = 12;
  frame.appendChild(header);

  var title = figma.createText();
  title.name = "Header/Title";
  title.characters = "Today";
  title.fontSize = TYPE.largeTitle.size;
  title.lineHeight = { value: TYPE.largeTitle.lineHeight, unit: "PIXELS" };
  title.fontName = { family: "Inter", style: TYPE.largeTitle.style };
  title.fills = [{ type: "SOLID", color: TOKENS.textPrimary }];
  header.appendChild(title);

  var pill = figma.createFrame();
  pill.name = "Header/DatePill";
  pill.resize(180, 32);
  pill.cornerRadius = SPACING.radiusPill;
  pill.fills = [{ type: "SOLID", color: TOKENS.accentSurface }];
  pill.layoutMode = "HORIZONTAL";
  pill.paddingLeft = 12;
  pill.paddingRight = 12;
  pill.itemSpacing = 6;
  header.appendChild(pill);

  var pillText = figma.createText();
  pillText.name = "Header/DatePill/Text";
  pillText.characters = "Wed, Oct 9 - Today";
  pillText.fontSize = TYPE.caption.size;
  pillText.fontName = { family: "Inter", style: TYPE.caption.style };
  pillText.fills = [{ type: "SOLID", color: TOKENS.accentText }];
  pill.appendChild(pillText);

  var search = figma.createFrame();
  search.name = "Search/Bar";
  search.resize(350, 52);
  search.cornerRadius = SPACING.base;
  search.fills = [{ type: "SOLID", color: TOKENS.searchBg }];
  search.layoutMode = "HORIZONTAL";
  search.paddingLeft = 16;
  search.itemSpacing = 8;
  frame.appendChild(search);

  var searchText = figma.createText();
  searchText.name = "Search/Bar/Placeholder";
  searchText.characters = "Search events...";
  searchText.fontSize = TYPE.body.size;
  searchText.fontName = { family: "Inter", style: TYPE.body.style };
  searchText.fills = [{ type: "SOLID", color: TOKENS.textSecondary }];
  search.appendChild(searchText);

  var items = [
    { title: "Morning Run", meta: "7:30 AM - Central Park" },
    { title: "Coffee & Notes", meta: "10:15 AM - Blue Bottle Cafe" },
    { title: "Design Review", meta: "2:00 PM - Studio Office" }
  ];

  for (var i = 0; i < items.length; i++) {
    var card = figma.createFrame();
    card.name = "Timeline/Card";
    card.resize(350, 110);
    card.cornerRadius = SPACING.radiusCard;
    card.fills = [{ type: "SOLID", color: TOKENS.surface }];
    card.layoutMode = "HORIZONTAL";
    card.paddingTop = SPACING.cardPadding;
    card.paddingLeft = SPACING.cardPadding;
    card.paddingRight = SPACING.cardPadding;
    card.paddingBottom = SPACING.cardPadding;
    card.itemSpacing = 14;
    frame.appendChild(card);

    var thumb = figma.createRectangle();
    thumb.name = "Timeline/Card/Thumbnail";
    thumb.resize(72, 72);
    thumb.cornerRadius = SPACING.radiusThumb;
    thumb.fills = [{ type: "SOLID", color: TOKENS.thumbBg }];
    card.appendChild(thumb);

    var textCol = figma.createFrame();
    textCol.name = "Timeline/Card/Text";
    textCol.resize(230, 78);
    textCol.fills = [];
    textCol.layoutMode = "VERTICAL";
    textCol.itemSpacing = 6;
    card.appendChild(textCol);

    var cardTitle = figma.createText();
    cardTitle.name = "Timeline/Card/Title";
    cardTitle.characters = items[i].title;
    cardTitle.fontSize = TYPE.cardTitle.size;
    cardTitle.lineHeight = { value: TYPE.cardTitle.lineHeight, unit: "PIXELS" };
    cardTitle.fontName = { family: "Inter", style: TYPE.cardTitle.style };
    cardTitle.fills = [{ type: "SOLID", color: TOKENS.textPrimary }];
    textCol.appendChild(cardTitle);

    var cardMeta = figma.createText();
    cardMeta.name = "Timeline/Card/Meta";
    cardMeta.characters = items[i].meta;
    cardMeta.fontSize = TYPE.meta.size;
    cardMeta.fontName = { family: "Inter", style: TYPE.meta.style };
    cardMeta.fills = [{ type: "SOLID", color: TOKENS.textSecondary }];
    textCol.appendChild(cardMeta);
  }

  figma.currentPage.appendChild(frame);
  figma.viewport.scrollAndZoomIntoView([frame]);
  figma.closePlugin("Done - Timeline/Today, 3 cards drawn");
}

main();
