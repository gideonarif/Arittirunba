const createdIds = [];
const jobsPage = figma.root.children.find((p) => p.name === "Jobs");
if (!jobsPage) throw new Error("Jobs page missing");
await figma.setCurrentPageAsync(jobsPage);
const desktop = jobsPage.findOne((n) => n.type === "FRAME" && n.name === "Jobs — Desktop 1440");
if (!desktop) throw new Error("Desktop frame missing");
while (desktop.children.length) desktop.children[0].remove();

await figma.loadFontAsync({ family: "Poppins", style: "Regular" });
await figma.loadFontAsync({ family: "Poppins", style: "Medium" });
await figma.loadFontAsync({ family: "Poppins", style: "SemiBold" });
await figma.loadFontAsync({ family: "Poppins", style: "Bold" });

const C_SUB = { r: 91 / 255, g: 117 / 255, b: 117 / 255, a: 1 };
const C_STROKE = { r: 231 / 255, g: 231 / 255, b: 231 / 255, a: 1 };
const C_BG2 = { r: 249 / 255, g: 249 / 255, b: 249 / 255, a: 1 };
const C_PRIMARY = { r: 80 / 255, g: 172 / 255, b: 64 / 255, a: 1 };

function shadowHero() {
  return { type: "DROP_SHADOW", color: { r: 88 / 255, g: 92 / 255, b: 95 / 255, a: 0.1 }, offset: { x: 0, y: 16 }, radius: 32, spread: -12, visible: true, blendMode: "NORMAL" };
}
function shadowChip() {
  return { type: "DROP_SHADOW", color: { r: 88 / 255, g: 92 / 255, b: 95 / 255, a: 0.1 }, offset: { x: 0, y: 16 }, radius: 32, spread: 0, visible: true, blendMode: "NORMAL" };
}

function chip(parent, label, active) {
  const f = figma.createFrame();
  f.name = "Chip / " + label;
  f.layoutMode = "HORIZONTAL";
  f.primaryAxisAlignItems = "CENTER";
  f.counterAxisAlignItems = "CENTER";
  f.layoutPaddingLeft = 16;
  f.layoutPaddingRight = 16;
  f.layoutPaddingTop = 8;
  f.layoutPaddingBottom = 8;
  f.cornerRadius = 16;
  if (active) { f.fills = [{ type: "SOLID", color: C_PRIMARY }]; f.strokes = [{ type: "SOLID", color: C_PRIMARY }]; }
  else { f.fills = [{ type: "SOLID", color: C_BG2 }]; f.strokes = [{ type: "SOLID", color: C_STROKE }]; }
  f.strokeWeight = 1;
  f.effects = [shadowChip()];
  const t = figma.createText();
  t.fontName = { family: "Poppins", style: active ? "SemiBold" : "Regular" };
  t.fontSize = 12;
  t.characters = label;
  t.fills = [{ type: "SOLID", color: active ? { r: 1, g: 1, b: 1, a: 1 } : C_SUB }];
  parent.appendChild(f);
  createdIds.push(f.id, t.id);
}

const col = figma.createFrame();
col.name = "Content / max-1320";
col.x = 60;
col.y = 0;
col.layoutMode = "VERTICAL";
col.primaryAxisSizingMode = "AUTO";
col.counterAxisSizingMode = "FIXED";
col.resize(1320, 1200);
col.itemSpacing = 0;
col.fills = [];
desktop.appendChild(col);
createdIds.push(col.id);

const hero = figma.createFrame();
hero.name = "Hero";
hero.layoutMode = "HORIZONTAL";
hero.primaryAxisSizingMode = "FIXED";
hero.counterAxisSizingMode = "FIXED";
hero.resize(1320, 200);
hero.layoutPaddingTop = 32;
hero.layoutPaddingBottom = 24;
hero.layoutPaddingLeft = 32;
hero.layoutPaddingRight = 32;
hero.itemSpacing = 24;
hero.counterAxisAlignItems = "MAX";
hero.cornerRadius = 20;
hero.effects = [shadowHero()];
hero.fills = [{ type: "GRADIENT_LINEAR", gradientStops: [{ position: 0, color: { r: 56 / 255, g: 134 / 255, b: 56 / 255, a: 1 } }, { position: 0.5, color: { r: 47 / 255, g: 131 / 255, b: 128 / 255, a: 1 } }, { position: 1, color: { r: 63 / 255, g: 168 / 255, b: 190 / 255, a: 1 } }], gradientTransform: [[0.5, 0.86, 0.08], [-0.86, 0.5, 0.92]] }];
col.appendChild(hero);
hero.layoutSizingHorizontal = "FILL";
createdIds.push(hero.id);

const heroLeft = figma.createFrame();
heroLeft.layoutMode = "VERTICAL";
heroLeft.primaryAxisSizingMode = "AUTO";
heroLeft.counterAxisSizingMode = "AUTO";
heroLeft.itemSpacing = 8;
heroLeft.fills = [];
const ey = figma.createText();
ey.fontName = { family: "Poppins", style: "Bold" };
ey.fontSize = 12;
ey.lineHeight = { unit: "PIXELS", value: 18 };
ey.letterSpacing = { unit: "PIXELS", value: 1.2 };
ey.textCase = "UPPER";
ey.characters = "Job Board";
ey.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1, a: 0.8 } }];
const h1 = figma.createText();
h1.fontName = { family: "Poppins", style: "Bold" };
h1.fontSize = 28;
h1.lineHeight = { unit: "PIXELS", value: 38.5 };
h1.characters = "Find your next career opportunity";
h1.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1, a: 1 } }];
const sub = figma.createText();
sub.fontName = { family: "Poppins", style: "Regular" };
sub.fontSize = 15;
sub.characters = "CV Review · Interview Prep · Career Counseling";
sub.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1, a: 0.85 } }];
heroLeft.appendChild(ey);
heroLeft.appendChild(h1);
heroLeft.appendChild(sub);
hero.appendChild(heroLeft);
heroLeft.layoutSizingHorizontal = "FILL";
createdIds.push(heroLeft.id, ey.id, h1.id, sub.id);

const searchWrap = figma.createFrame();
searchWrap.name = "ShopHeroSearch (marketplace)";
searchWrap.layoutMode = "HORIZONTAL";
searchWrap.primaryAxisSizingMode = "AUTO";
searchWrap.counterAxisSizingMode = "AUTO";
searchWrap.itemSpacing = 8;
searchWrap.cornerRadius = 8;
searchWrap.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1, a: 1 } }];
searchWrap.layoutPaddingLeft = 16;
searchWrap.layoutPaddingRight = 8;
searchWrap.layoutPaddingTop = 8;
searchWrap.layoutPaddingBottom = 8;
searchWrap.counterAxisAlignItems = "CENTER";
const ph = figma.createText();
ph.fontName = { family: "Poppins", style: "Regular" };
ph.fontSize = 14;
ph.characters = "Software Engineer...";
ph.fills = [{ type: "SOLID", color: { r: 91 / 255, g: 117 / 255, b: 117 / 255, a: 0.5 } }];
const btn = figma.createFrame();
btn.layoutMode = "HORIZONTAL";
btn.primaryAxisAlignItems = "CENTER";
btn.counterAxisAlignItems = "CENTER";
btn.layoutPaddingLeft = 20;
btn.layoutPaddingRight = 20;
btn.layoutPaddingTop = 12;
btn.layoutPaddingBottom = 12;
btn.cornerRadius = 8;
btn.fills = [{ type: "SOLID", color: C_PRIMARY }];
const bt = figma.createText();
bt.fontName = { family: "Poppins", style: "SemiBold" };
bt.fontSize = 14;
bt.characters = "Find a Job";
bt.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1, a: 1 } }];
btn.appendChild(bt);
searchWrap.appendChild(ph);
searchWrap.appendChild(btn);
hero.appendChild(searchWrap);
createdIds.push(searchWrap.id, ph.id, btn.id, bt.id);

const chipStrip = figma.createFrame();
chipStrip.name = "Quick filters";
chipStrip.layoutMode = "HORIZONTAL";
chipStrip.primaryAxisSizingMode = "AUTO";
chipStrip.counterAxisSizingMode = "AUTO";
chipStrip.itemSpacing = 8;
chipStrip.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1, a: 1 } }];
chipStrip.layoutPaddingTop = 16;
chipStrip.layoutPaddingBottom = 16;
const chipLabels = ["All", "Marketing", "Design", "Sales", "Human Resources", "Finance", "Customer Support"];
for (let i = 0; i < chipLabels.length; i++) chip(chipStrip, chipLabels[i], i === 0);
col.appendChild(chipStrip);
chipStrip.layoutSizingHorizontal = "FILL";
createdIds.push(chipStrip.id);

return { ok: true, part: 1, createdNodeIds: createdIds, desktopFrameId: desktop.id, colId: col.id };
