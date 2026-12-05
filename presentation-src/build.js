const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const lu = require("react-icons/lu");
const fs = require("fs");
const { applyTheme } = require(process.env.SKILL + "/scripts/apply_theme.js");

const OUT = process.argv[2] || "deck.pptx";

const COL = {
  navy: "0B1F3A", navy2: "12305A", ink: "0F172A", slate: "475569", muted: "64748B",
  line: "E2E8F0", tint: "F1F5F9", white: "FFFFFF",
  teal: "0D9488", tealL: "2DD4BF", emerald: "059669", emeraldL: "34D399", amber: "F59E0B", amberD: "B45309",
};
const THEME = {
  name: "BGFC CBT Orientation",
  headFontFace: "Segoe UI Semibold",
  bodyFontFace: "Segoe UI",
  colors: {
    dk1: COL.ink, lt1: COL.white, dk2: COL.navy, lt2: COL.tint,
    accent1: COL.teal, accent2: COL.emerald, accent3: COL.amber, accent4: COL.navy2,
    accent5: "0EA5E9", accent6: "64748B", hlink: COL.teal, folHlink: COL.emerald,
  },
};
const HF = THEME.headFontFace, BF = THEME.bodyFontFace;
const W = 13.333, H = 7.5, M = 0.6;

const iconCache = {};
async function icon(name, color = "FFFFFF") {
  const key = name + color;
  if (iconCache[key]) return iconCache[key];
  const C = lu[name];
  if (!C) throw new Error("missing icon " + name);
  const svg = RDS.renderToStaticMarkup(React.createElement(C, { size: 256, color: "#" + color }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return (iconCache[key] = "image/png;base64," + buf.toString("base64"));
}

async function bg(kind) {
  const dots = (op) => `<pattern id="d" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#ffffff" opacity="${op}"/></pattern>`;
  let svg;
  if (kind === "dark") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs>
      <radialGradient id="a" cx="85%" cy="10%" r="55%"><stop offset="0" stop-color="#14B8A6" stop-opacity=".55"/><stop offset="1" stop-color="#14B8A6" stop-opacity="0"/></radialGradient>
      <radialGradient id="b" cx="5%" cy="100%" r="55%"><stop offset="0" stop-color="#10B981" stop-opacity=".40"/><stop offset="1" stop-color="#10B981" stop-opacity="0"/></radialGradient>
      <radialGradient id="c" cx="45%" cy="55%" r="40%"><stop offset="0" stop-color="#1E3A8A" stop-opacity=".45"/><stop offset="1" stop-color="#1E3A8A" stop-opacity="0"/></radialGradient>
      ${dots(0.07)}</defs>
      <rect width="1920" height="1080" fill="#0B1F3A"/><rect width="1920" height="1080" fill="url(#c)"/>
      <rect width="1920" height="1080" fill="url(#a)"/><rect width="1920" height="1080" fill="url(#b)"/>
      <rect width="1920" height="1080" fill="url(#d)"/></svg>`;
  } else {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs>
      <radialGradient id="a" cx="100%" cy="0%" r="45%"><stop offset="0" stop-color="#5EEAD4" stop-opacity=".30"/><stop offset="1" stop-color="#5EEAD4" stop-opacity="0"/></radialGradient>
      <radialGradient id="b" cx="0%" cy="100%" r="35%"><stop offset="0" stop-color="#6EE7B7" stop-opacity=".18"/><stop offset="1" stop-color="#6EE7B7" stop-opacity="0"/></radialGradient>
      </defs><rect width="1920" height="1080" fill="#FFFFFF"/>
      <rect width="1920" height="1080" fill="url(#a)"/><rect width="1920" height="1080" fill="url(#b)"/></svg>`;
  }
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "Welcome to CSS NC II — CBT Orientation";
  pres.author = "John Micheal M. Acera";
  pres.theme = { headFontFace: HF, bodyFontFace: BF };
  const C = pres.SchemeColor;

  const darkBg = await bg("dark"), lightBg = await bg("light");

  pres.defineSlideMaster({
    title: "DARK", background: { data: darkBg },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: M, y: 0.74, w: W - 2 * M, h: 0.8, fontFace: HF, fontSize: 34, bold: true, color: C.background1, valign: "top", align: "left", margin: 0 }, text: "" } }],
  });
  pres.defineSlideMaster({
    title: "LIGHT", background: { data: lightBg },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: M, y: 0.74, w: W - 2 * M, h: 0.8, fontFace: HF, fontSize: 34, bold: true, color: C.text2, valign: "top", align: "left", margin: 0 }, text: "" } },
      { text: { text: "CSS NC II  ·  CBT Orientation  ·  Bucas Grande Foundation College", options: { x: M, y: H - 0.5, w: 8, h: 0.3, fontFace: BF, fontSize: 10, color: "94A3B8", margin: 0 } } },
    ],
    slideNumber: { x: W - M - 0.6, y: H - 0.5, w: 0.6, h: 0.3, fontFace: BF, fontSize: 10, color: "94A3B8", align: "right" },
  });

  const shadow = () => ({ type: "outer", color: "0F172A", blur: 14, offset: 3, angle: 90, opacity: 0.12 });
  const card = (s, name, x, y, w, h, fill = C.background1, extra = {}) =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: name, x, y, w, h, rectRadius: 0.14, fill: { color: fill }, line: { color: COL.line, width: 0.75 }, shadow: shadow(), ...extra });
  const txt = (s, name, text, o) => s.addText(text, { objectName: name, isTextBox: true, fontFace: BF, margin: 0, ...o });
  const badge = async (s, name, ic, x, y, d, fill, iconColor = "FFFFFF") => {
    s.addShape(pres.shapes.OVAL, { objectName: name + " circle", x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" } });
    const p = d * 0.27;
    s.addImage({ objectName: name + " icon", data: await icon(ic, iconColor), x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p });
  };
  const eyebrow = (s, name, text, color, y = 0.42) =>
    txt(s, name, text.toUpperCase(), { x: M, y, w: 9, h: 0.3, fontSize: 12, bold: true, color, charSpacing: 4 });
  const sec = (title) => pres.addSection({ title });
  let section = "";
  const slide = (master, sectionTitle) => pres.addSlide({ masterName: master, sectionTitle });

  // 1 — Title
  sec("Welcome"); section = "Welcome";
  {
    const s = slide("DARK", section);
    eyebrow(s, "g1|eyebrow", "Computer Systems Servicing", COL.tealL, 1.55);
    txt(s, "g1|title", "Welcome to CSS NC II", { x: M, y: 1.95, w: 8.0, h: 1.1, fontFace: HF, fontSize: 52, bold: true, color: COL.white });
    txt(s, "g2|subtitle", "Competency-Based Training Orientation", { x: M, y: 3.1, w: 7.6, h: 0.55, fontSize: 24, color: "CBD5E1" });
    const chips = [["LuSchool", "Bucas Grande Foundation College"], ["LuCpu", "Electronics Sector"]];
    let cx = M;
    for (const [ic, t] of chips) {
      const w = 0.62 + t.length * 0.105;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "g3|chip " + t, x: cx, y: 4.05, w, h: 0.5, rectRadius: 0.25, fill: { color: COL.white, transparency: 88 }, line: { color: COL.tealL, width: 0.75, transparency: 40 } });
      s.addImage({ objectName: "g3|chip icon " + t, data: await icon(ic, COL.tealL), x: cx + 0.17, y: 4.15, w: 0.3, h: 0.3 });
      txt(s, "g3|chip text " + t, t, { x: cx + 0.55, y: 4.05, w: w - 0.6, h: 0.5, fontSize: 14, color: COL.white, valign: "middle" });
      cx += w + 0.2;
    }
    txt(s, "g4|trainer", [
      { text: "Trainer  ", options: { color: "94A3B8" } },
      { text: "John Micheal M. Acera", options: { color: COL.white, bold: true } },
    ], { x: M, y: 5.3, w: 7, h: 0.4, fontSize: 16 });
    // right graphic: concentric rings around a server icon
    const gx = 10.55, gy = 3.75;
    [[3.6, 85], [2.7, 75], [1.9, 0]].forEach(([d, tr], i) =>
      s.addShape(pres.shapes.OVAL, { objectName: "g1|ring " + i, x: gx - d / 2, y: gy - d / 2, w: d, h: d, fill: i === 2 ? { color: COL.teal } : { color: COL.tealL, transparency: tr + 10 }, line: { color: COL.tealL, width: 1, transparency: 50 } }));
    s.addImage({ objectName: "g1|server", data: await icon("LuServer"), x: gx - 0.5, y: gy - 0.5, w: 1.0, h: 1.0 });
    const orb = [["LuNetwork", -1.55, -1.1], ["LuHardDrive", 1.45, -0.95], ["LuMonitor", 1.35, 1.25], ["LuWrench", -1.5, 1.15]];
    for (const [ic, dx, dy] of orb) await badge(s, "g2|orb " + ic, ic, gx + dx - 0.36, gy + dy - 0.36, 0.72, COL.emerald);
    s.addNotes("Welcome the trainees. Introduce yourself and the institution, then lead into the school's vision, mission and core values.");
  }

  // 2 — Vision
  sec("About BGFC"); section = "About BGFC";
  {
    const s = slide("DARK", section);
    eyebrow(s, "g1|eyebrow", "Bucas Grande Foundation College", COL.tealL);
    s.addText("Our Vision", { placeholder: "title" });
    await badge(s, "g1|eye", "LuEye", M, 2.25, 1.5, COL.teal);
    s.addImage({ objectName: "g2|quote", data: await icon("LuQuote", COL.tealL), x: 2.65, y: 1.95, w: 0.6, h: 0.6, transparency: 30 });
    txt(s, "g2|vision", [
      { text: "A ", options: {} },
      { text: "premier academic institution", options: { color: COL.tealL, bold: true } },
      { text: " responsible for ", options: {} },
      { text: "quality instruction and training", options: { color: COL.emeraldL, bold: true } },
      { text: " for sustainable socio-economic, environmental, and cultural advancement of ", options: {} },
      { text: "Bucas Grande and the global Philippines.", options: { color: COL.amber, bold: true } },
    ], { x: 2.65, y: 2.7, w: 9.9, h: 2.6, fontSize: 28, color: COL.white, lineSpacingMultiple: 1.15, valign: "top" });
    const tags = ["Sustainable", "Socio-economic", "Environmental", "Cultural"];
    let tx = 2.65;
    for (const t of tags) {
      const w = 0.5 + t.length * 0.11;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "g3|tag " + t, x: tx, y: 5.75, w, h: 0.44, rectRadius: 0.22, fill: { color: COL.white, transparency: 90 }, line: { color: COL.white, width: 0.75, transparency: 70 } });
      txt(s, "g3|tag text " + t, t, { x: tx, y: 5.75, w, h: 0.44, fontSize: 13, color: "E2E8F0", align: "center", valign: "middle" });
      tx += w + 0.2;
    }
    s.addNotes("Read the vision. Link it to today: quality instruction and training is exactly what this CSS NC II program delivers.");
  }

  // 3 — Mission
  {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "Bucas Grande Foundation College", COL.teal);
    s.addText("Our Mission", { placeholder: "title" });
    txt(s, "g1|lead", [
      { text: "To provide ", options: {} },
      { text: "academic and operational excellence", options: { bold: true, color: COL.teal } },
      { text: " vis-à-vis:", options: {} },
    ], { x: M, y: 1.5, w: 11, h: 0.45, fontSize: 18, color: COL.slate });
    const items = [
      ["LuGraduationCap", "Holistic education"], ["LuUsers", "Competent faculty and staff"],
      ["LuLightbulb", "Meaningful learning experience"], ["LuBuilding2", "Modern school facilities"],
      ["LuMicroscope", "Culture of research"], ["LuHeartHandshake", "Community services"],
      ["LuSettings", "Administrative efficiency"], ["LuPiggyBank", "Financial sustainability"],
    ];
    const cw = 2.83, ch = 2.05, gap = 0.3, y0 = 2.25;
    for (let i = 0; i < 8; i++) {
      const r = Math.floor(i / 4), c = i % 4, x = M + c * (cw + gap), y = y0 + r * (ch + gap);
      const g = "g" + (2 + i) + "|";
      card(s, g + "card", x, y, cw, ch);
      await badge(s, g + "b", items[i][0], x + 0.3, y + 0.3, 0.7, i % 2 ? COL.emerald : COL.teal);
      txt(s, g + "num", String(i + 1).padStart(2, "0"), { x: x + cw - 0.8, y: y + 0.3, w: 0.5, h: 0.4, fontSize: 14, bold: true, color: "CBD5E1", align: "right" });
      txt(s, g + "label", items[i][1], { x: x + 0.3, y: y + 1.15, w: cw - 0.6, h: 0.75, fontSize: 16, bold: true, color: C.text2, valign: "top", fontFace: HF });
    }
    s.addNotes("Mission: academic and operational excellence through eight commitments. Point to 'Modern school facilities' and 'Meaningful learning experience' — the training area you will tour shortly.");
  }

  // 4 — Core values
  {
    const s = slide("DARK", section);
    eyebrow(s, "g1|eyebrow", "Bucas Grande Foundation College", COL.tealL);
    s.addText("Our Core Values", { placeholder: "title" });
    const vals = [["LuAward", "Excellence", COL.teal], ["LuShieldCheck", "Integrity", COL.emerald], ["LuHandHeart", "Service", "0EA5E9"], ["LuSprout", "Stewardship", COL.amberD]];
    const cw = 2.8, gap = 0.31, y = 2.0, ch = 4.3;
    for (let i = 0; i < 4; i++) {
      const x = M + i * (cw + gap), g = "g" + (2 + i) + "|";
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: g + "card", x, y, w: cw, h: ch, rectRadius: 0.2, fill: { color: COL.white, transparency: 90 }, line: { color: COL.white, width: 0.75, transparency: 75 } });
      await badge(s, g + "b", vals[i][0], x + cw / 2 - 0.65, y + 0.9, 1.3, vals[i][2]);
      txt(s, g + "name", vals[i][1], { x, y: y + 2.55, w: cw, h: 0.6, fontSize: 26, bold: true, fontFace: HF, color: COL.white, align: "center" });
      txt(s, g + "idx", "0" + (i + 1), { x, y: y + 3.3, w: cw, h: 0.4, fontSize: 14, bold: true, color: COL.tealL, align: "center", charSpacing: 4 });
    }
    s.addNotes("Excellence, Integrity, Service, Stewardship. These are the values every trainee is expected to practice in the workshop.");
  }

  // 5 — Agenda
  sec("CSS NC II"); section = "CSS NC II";
  {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "Competency-Based Training Orientation", COL.teal);
    s.addText("What we will cover today", { placeholder: "title" });
    const items = [
      ["LuLayers", "Qualification Overview"], ["LuBookMarked", "Definition of CBT"], ["LuListChecks", "10 Principles of CBT"],
      ["LuShuffle", "Traditional Approach vs CBT"], ["LuPresentation", "Role of the CBT Trainer"], ["LuUser", "Role of the CBT Trainee"],
      ["LuBookOpen", "Competency-Based Learning Materials (CBLM)"],
    ];
    const colW = 5.85, rh = 0.88, gap = 0.22, y0 = 1.85;
    for (let i = 0; i < items.length; i++) {
      const c = i < 4 ? 0 : 1, r = i < 4 ? i : i - 4;
      const x = M + c * (colW + 0.43), y = y0 + r * (rh + gap), g = "g" + (2 + i) + "|";
      card(s, g + "row", x, y, colW, rh);
      txt(s, g + "num", String(i + 1).padStart(2, "0"), { x: x + 0.25, y, w: 0.7, h: rh, fontSize: 24, bold: true, fontFace: HF, color: COL.teal, valign: "middle" });
      txt(s, g + "label", items[i][1], { x: x + 1.0, y, w: colW - 1.95, h: rh, fontSize: 17, bold: true, color: C.text2, valign: "middle" });
      s.addImage({ objectName: g + "icon", data: await icon(items[i][0], COL.emerald), x: x + colW - 0.75, y: y + rh / 2 - 0.22, w: 0.44, h: 0.44 });
    }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "g9|next", x: M + colW + 0.43, y: y0 + 3 * (rh + gap), w: colW, h: rh, rectRadius: 0.14, fill: { color: COL.navy }, line: { type: "none" } });
    s.addImage({ objectName: "g9|next icon", data: await icon("LuMapPin", COL.tealL), x: M + colW + 0.68, y: y0 + 3 * (rh + gap) + rh / 2 - 0.2, w: 0.4, h: 0.4 });
    txt(s, "g9|next text", "Then: tour of the nine learning areas", { x: M + colW + 1.25, y: y0 + 3 * (rh + gap), w: colW - 1.4, h: rh, fontSize: 16, color: COL.white, bold: true, valign: "middle" });
  }

  // 6 — Qualification overview
  {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "01 · Qualification Overview", COL.teal);
    s.addText("Qualification Overview", { placeholder: "title" });
    const facts = [["LuMonitor", "Qualification", "Computer Systems Servicing NC II"], ["LuCpu", "Sector", "Electronics"], ["LuTarget", "Program goal", "Develop a Computer Systems Servicing Technician"]];
    const cw = 3.85, gap = 0.29, y = 1.8, ch = 2.0;
    for (let i = 0; i < 3; i++) {
      const x = M + i * (cw + gap), g = "g" + (2 + i) + "|";
      card(s, g + "card", x, y, cw, ch);
      await badge(s, g + "b", facts[i][0], x + 0.3, y + 0.3, 0.62, COL.teal);
      txt(s, g + "k", facts[i][1].toUpperCase(), { x: x + 1.1, y: y + 0.3, w: cw - 1.3, h: 0.62, fontSize: 12, bold: true, color: COL.muted, charSpacing: 3, valign: "middle" });
      txt(s, g + "v", facts[i][2], { x: x + 0.3, y: y + 1.05, w: cw - 0.6, h: 0.8, fontSize: 18, bold: true, fontFace: HF, color: C.text2, valign: "top" });
    }
    const by = 4.15, bh = 2.4;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "g5|panel", x: M, y: by, w: W - 2 * M, h: bh, rectRadius: 0.16, fill: { color: COL.navy }, line: { type: "none" }, shadow: shadow() });
    txt(s, "g5|k", "WHAT THE GRADUATE CAN DO", { x: M + 0.4, y: by + 0.3, w: 8, h: 0.35, fontSize: 12, bold: true, color: COL.tealL, charSpacing: 3 });
    const can = [["LuMonitor", "Install and configure computer systems"], ["LuNetwork", "Set up computer networks"], ["LuServer", "Set up computer servers"], ["LuWrench", "Maintain and repair systems and networks"]];
    const pw = 2.72, pg = 0.15;
    for (let i = 0; i < 4; i++) {
      const x = M + 0.4 + i * (pw + pg), g = "g" + (6 + i) + "|";
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: g + "pill", x, y: by + 0.85, w: pw, h: 1.25, rectRadius: 0.12, fill: { color: COL.white, transparency: 90 }, line: { color: COL.white, width: 0.5, transparency: 75 } });
      s.addImage({ objectName: g + "icon", data: await icon(can[i][0], COL.emeraldL), x: x + 0.22, y: by + 1.05, w: 0.38, h: 0.38 });
      txt(s, g + "t", can[i][1], { x: x + 0.22, y: by + 1.5, w: pw - 0.4, h: 0.55, fontSize: 13, bold: true, color: COL.white, valign: "top" });
    }
  }

  // 7 — Career roles
  {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "01 · Qualification Overview", COL.teal);
    s.addText("Who will you be after the training?", { placeholder: "title" });
    txt(s, "g1|lead", "A person who has achieved Computer Systems Servicing NC II can work in these roles:", { x: M, y: 1.5, w: 11, h: 0.4, fontSize: 17, color: COL.slate });
    const roles = [["LuCpu", "Computer Assembler", "Build and assemble computer hardware"], ["LuMonitor", "Computer Service Technician", "Install, configure, and service systems"], ["LuNetwork", "Network Technician", "Set up and support computer networks"], ["LuWrench", "Computer Maintenance Technician", "Maintain and repair systems and networks"]];
    const cw = 2.83, gap = 0.3, y = 2.3, ch = 4.0;
    for (let i = 0; i < 4; i++) {
      const x = M + i * (cw + gap), g = "g" + (2 + i) + "|";
      card(s, g + "card", x, y, cw, ch);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: g + "top", x: x + 0.2, y: y + 0.2, w: cw - 0.4, h: 1.4, rectRadius: 0.12, fill: { color: i % 2 ? "ECFDF5" : "F0FDFA" }, line: { type: "none" } });
      s.addImage({ objectName: g + "icon", data: await icon(roles[i][0], i % 2 ? COL.emerald : COL.teal), x: x + cw / 2 - 0.45, y: y + 0.45, w: 0.9, h: 0.9 });
      txt(s, g + "num", "0" + (i + 1), { x: x + 0.3, y: y + 1.8, w: 1, h: 0.35, fontSize: 13, bold: true, color: COL.teal, charSpacing: 3 });
      txt(s, g + "t", roles[i][1], { x: x + 0.3, y: y + 2.15, w: cw - 0.6, h: 0.95, fontSize: 17, bold: true, fontFace: HF, color: C.text2, valign: "top" });
      txt(s, g + "d", roles[i][2], { x: x + 0.3, y: y + 3.15, w: cw - 0.6, h: 0.75, fontSize: 14, color: COL.slate, valign: "top" });
    }
  }

  // 8 — Competencies
  {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "01 · Qualification Overview", COL.teal);
    s.addText("Competencies in CSS NC II", { placeholder: "title" });
    const cols = [
      ["Basic", "4 units", "64748B", ["Participate in Workplace Communication", "Work in a Team Environment", "Practice Career Professionalism", "Practice OHS Procedures"]],
      ["Common", "2 units", COL.teal, ["Apply Quality Standards", "Perform Computer Operations"]],
      ["Core", "4 units", COL.emerald, ["UC1  Install and configure computer systems", "UC2  Set-up Computer Networks", "UC3  Set-up Computer Servers", "UC4  Maintain and repair systems and networks"]],
    ];
    const cw = 3.85, gap = 0.29, y = 1.75;
    for (let i = 0; i < 3; i++) {
      const x = M + i * (cw + gap), g = "g" + (2 + i) + "|";
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: g + "head", x, y, w: cw, h: 0.75, rectRadius: 0.12, fill: { color: cols[i][2] }, line: { type: "none" } });
      txt(s, g + "ht", cols[i][0], { x: x + 0.3, y, w: 2, h: 0.75, fontSize: 20, bold: true, fontFace: HF, color: COL.white, valign: "middle" });
      txt(s, g + "hn", cols[i][1], { x: x + cw - 1.6, y, w: 1.3, h: 0.75, fontSize: 13, color: COL.white, align: "right", valign: "middle" });
      cols[i][3].forEach((t, j) => {
        const yy = y + 0.95 + j * 0.95, focus = t.startsWith("UC3");
        card(s, g + "it" + j, x, yy, cw, 0.8, focus ? "FEF3C7" : C.background1, focus ? { line: { color: COL.amber, width: 1.5 } } : {});
        txt(s, g + "itt" + j, t, { x: x + 0.25, y: yy, w: focus ? cw - 1.55 : cw - 0.5, h: 0.8, fontSize: 14, bold: focus, color: C.text1, valign: "middle" });
        if (focus) {
          s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: g + "focus", x: x + cw - 1.25, y: yy + 0.22, w: 1.05, h: 0.36, rectRadius: 0.18, fill: { color: COL.amber }, line: { type: "none" } });
          txt(s, g + "focus t", "FOCUS", { x: x + cw - 1.25, y: yy + 0.22, w: 1.05, h: 0.36, fontSize: 11, bold: true, color: COL.white, align: "center", valign: "middle", charSpacing: 2 });
        }
      });
    }
  }

  // 9 — UC3 focus
  {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "This training focus — UC3", COL.teal);
    s.addText("Set-up Computer Servers", { placeholder: "title" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "g2|hero", x: M, y: 1.75, w: 3.6, h: 3.05, rectRadius: 0.16, fill: { color: COL.navy }, line: { type: "none" }, shadow: shadow() });
    s.addImage({ objectName: "g2|clock", data: await icon("LuClock", COL.tealL), x: M + 0.35, y: 2.05, w: 0.5, h: 0.5 });
    txt(s, "g2|num", "33", { x: M + 0.35, y: 2.6, w: 3, h: 1.3, fontSize: 80, bold: true, fontFace: HF, color: COL.white });
    txt(s, "g2|unit", "hours  ·  ELC724333", { x: M + 0.35, y: 3.95, w: 3, h: 0.45, fontSize: 16, color: COL.tealL, bold: true });
    const lo = [["9.5", "h", "Set up user access", COL.teal], ["12", "h", "Configure network services", COL.emerald], ["11.5", "h", "Testing, documentation, and pre-deployment", COL.amberD]];
    const x0 = M + 3.9, cw = 2.62, gap = 0.22;
    for (let i = 0; i < 3; i++) {
      const x = x0 + i * (cw + gap), g = "g" + (3 + i) + "|";
      card(s, g + "card", x, 1.75, cw, 3.05);
      txt(s, g + "lo", "LO " + (i + 1), { x: x + 0.3, y: 2.0, w: 1.5, h: 0.35, fontSize: 13, bold: true, color: lo[i][3], charSpacing: 3 });
      txt(s, g + "v", [{ text: lo[i][0], options: { fontSize: 48 } }, { text: " " + lo[i][1], options: { fontSize: 22 } }], { x: x + 0.3, y: 2.4, w: cw - 0.5, h: 1.0, bold: true, fontFace: HF, color: lo[i][3] });
      txt(s, g + "d", lo[i][2], { x: x + 0.3, y: 3.5, w: cw - 0.5, h: 1.0, fontSize: 15, bold: true, color: C.text2, valign: "top" });
    }
    // proportion bar
    const bx = M, bw = W - 2 * M, byy = 5.05;
    let acc = 0;
    lo.forEach(([v, , , c], i) => {
      const w = (parseFloat(v) / 33) * bw;
      s.addShape(pres.shapes.RECTANGLE, { objectName: "g6|bar" + i, x: bx + acc, y: byy, w: w - (i < 2 ? 0.04 : 0), h: 0.16, fill: { color: c }, line: { type: "none" } });
      acc += w;
    });
    const notes = [["LuNetwork", "A competent person in this unit can work as a server administrator or a network technician."], ["LuClipboardList", "The Activity Training Matrix guides the sessions. The Progress Chart and Achievement Chart monitor learning."]];
    const nw = (bw - 0.3) / 2;
    for (let i = 0; i < 2; i++) {
      const x = M + i * (nw + 0.3), g = "g" + (7 + i) + "|";
      s.addImage({ objectName: g + "icon", data: await icon(notes[i][0], COL.teal), x, y: 5.55, w: 0.4, h: 0.4 });
      txt(s, g + "t", notes[i][1], { x: x + 0.6, y: 5.5, w: nw - 0.6, h: 0.8, fontSize: 14, color: COL.slate, valign: "top" });
    }
  }

  // 10 — Definition of CBT
  sec("Competency-Based Training"); section = "Competency-Based Training";
  {
    const s = slide("DARK", section);
    eyebrow(s, "g1|eyebrow", "02 · Definition of CBT", COL.tealL);
    s.addText("What is Competency-Based Training?", { placeholder: "title" });
    txt(s, "g2|def", [
      { text: "CBT is a training delivery approach that focuses on the ", options: {} },
      { text: "competency development of the learner", options: { color: COL.tealL, bold: true } },
      { text: " as a result of the training.", options: {} },
    ], { x: M, y: 1.75, w: 11.5, h: 1.5, fontSize: 28, color: COL.white, lineSpacingMultiple: 1.1, valign: "top" });
    const pts = [["LuTarget", "What the learner can actually do", "Emphasis is on performance, not on attendance."], ["LuFlag", "Outcomes over process", "Focus on results rather than the learning process within a specified time."], ["LuLayers", "Knowledge · Skills · Attitude", "Attained and applied to a specific level of competency."]];
    const cw = 3.85, gap = 0.29, y = 3.7, ch = 2.75;
    for (let i = 0; i < 3; i++) {
      const x = M + i * (cw + gap), g = "g" + (3 + i) + "|";
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: g + "card", x, y, w: cw, h: ch, rectRadius: 0.16, fill: { color: COL.white, transparency: 90 }, line: { color: COL.white, width: 0.75, transparency: 75 } });
      await badge(s, g + "b", pts[i][0], x + 0.3, y + 0.3, 0.7, [COL.teal, COL.emerald, COL.amberD][i]);
      txt(s, g + "t", pts[i][1], { x: x + 0.3, y: y + 1.15, w: cw - 0.6, h: 0.75, valign: "top", fontSize: 17, bold: true, fontFace: HF, color: COL.white });
      txt(s, g + "d", pts[i][2], { x: x + 0.3, y: y + 1.9, w: cw - 0.6, h: 0.85, fontSize: 14, color: "CBD5E1", valign: "top" });
    }
  }

  // 11, 12 — Principles
  const principles = [
    "The training is based on curriculum developed from the competency standards.",
    "Learning is modular in its structure.",
    "Training delivery is learner-centered and should accommodate individualized and self-paced learning strategies.",
    "Training is based on work that must be performed.",
    "Training materials are directly related to the competency standards and curriculum modules.",
    "Assessment is based in the collection of evidence of the performance of work to the industry required standard.",
    "Training is based both on and off the job components.",
    "Training program allows for recognition of prior learning (RPL) or current competencies.",
    "Training allows for multiple entry and exit.",
    "Training programs are registered with the UTPRAS.",
  ];
  const pIcons = ["LuBookMarked", "LuLayers", "LuUser", "LuHardHat", "LuBookOpen", "LuClipboardCheck", "LuBriefcase", "LuBadgeCheck", "LuRoute", "LuShieldCheck"];
  for (let part = 0; part < 2; part++) {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "03 · 10 Principles of CBT", COL.teal);
    s.addText(part ? "10 Principles of CBT  (6–10)" : "10 Principles of CBT  (1–5)", { placeholder: "title" });
    const y0 = 1.7, rh = 0.84, gap = 0.16, w = W - 2 * M;
    for (let j = 0; j < 5; j++) {
      const n = part * 5 + j, y = y0 + j * (rh + gap), g = "g" + (2 + j) + "|";
      card(s, g + "row", M, y, w, rh);
      s.addShape(pres.shapes.OVAL, { objectName: g + "nc", x: M + 0.2, y: y + 0.12, w: 0.6, h: 0.6, fill: { color: n % 2 ? COL.emerald : COL.teal }, line: { type: "none" } });
      txt(s, g + "n", String(n + 1), { x: M + 0.2, y: y + 0.12, w: 0.6, h: 0.6, fontSize: 20, bold: true, fontFace: HF, color: COL.white, align: "center", valign: "middle" });
      txt(s, g + "t", principles[n], { x: M + 1.05, y, w: w - 2.0, h: rh, fontSize: 17, color: C.text1, valign: "middle" });
      s.addImage({ objectName: g + "i", data: await icon(pIcons[n], "94A3B8"), x: M + w - 0.7, y: y + rh / 2 - 0.2, w: 0.4, h: 0.4 });
    }
  }

  // 13 — Traditional vs CBT
  {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "04 · Traditional Approach vs CBT", COL.teal);
    s.addText("From teaching to learning", { placeholder: "title" });
    const pairs = [
      ["Instructors focus on managing instruction", "Trainers focus on managing learning"],
      ["The instructor controls the learning pace", "Each trainee progresses at his or her own pace"],
      ["All students are usually tested once", "Each trainee is tested when ready to demonstrate mastery"],
      ["Very little continuous feedback is given", "Immediate feedback is given at critical points"],
      ["Retesting is discouraged or not allowed", "Retesting is encouraged for mastery"],
      ["The instructor controls the sequence of topics", "If possible, trainees determine the sequence of tasks"],
    ];
    const lw = 5.55, ax = M + lw, aw = 1.03, rx = ax + aw, y0 = 2.3, rh = 0.66, gap = 0.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "g2|lh", x: M, y: 1.65, w: lw, h: 0.55, rectRadius: 0.1, fill: { color: "E2E8F0" }, line: { type: "none" } });
    txt(s, "g2|lht", "Traditional Approach", { x: M + 0.25, y: 1.65, w: lw, h: 0.55, fontSize: 17, bold: true, fontFace: HF, color: COL.slate, valign: "middle" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "g2|rh", x: rx, y: 1.65, w: lw, h: 0.55, rectRadius: 0.1, fill: { color: COL.teal }, line: { type: "none" } });
    txt(s, "g2|rht", "CBT Approach", { x: rx + 0.25, y: 1.65, w: lw, h: 0.55, fontSize: 17, bold: true, fontFace: HF, color: COL.white, valign: "middle" });
    for (let i = 0; i < pairs.length; i++) {
      const y = y0 + i * (rh + gap), g = "g" + (3 + i) + "|";
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: g + "l", x: M, y, w: lw, h: rh, rectRadius: 0.1, fill: { color: COL.tint }, line: { type: "none" } });
      txt(s, g + "lt", pairs[i][0], { x: M + 0.25, y, w: lw - 0.4, h: rh, fontSize: 14, color: COL.muted, valign: "middle" });
      s.addImage({ objectName: g + "a", data: await icon("LuArrowRight", COL.teal), x: ax + aw / 2 - 0.2, y: y + rh / 2 - 0.2, w: 0.4, h: 0.4 });
      card(s, g + "r", rx, y, lw, rh, "F0FDFA", { line: { color: "99F6E4", width: 0.75 } });
      txt(s, g + "rt", pairs[i][1], { x: rx + 0.25, y, w: lw - 0.4, h: rh, fontSize: 14, bold: true, color: C.text2, valign: "middle" });
    }
  }

  // 14, 15 — Trainer / Trainee roles as hub-and-spoke
  const ill = await require("./illustrations.js")();
  const orbit = async (s, img, imgName, nodes, { rx, ry, nw, nh, start, accent }) => {
    const cx = W / 2, cy = 4.15, D = 2.9, n = nodes.length;
    const pts = nodes.map((_, i) => {
      const a = ((start + (360 / n) * i) * Math.PI) / 180;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
    });
    pts.forEach(([px, py], i) => {
      s.addShape(pres.shapes.LINE, { objectName: "g3|line" + i, x: Math.min(cx, px), y: Math.min(cy, py), w: Math.abs(px - cx) || 0.001, h: Math.abs(py - cy) || 0.001,
        flipH: px < cx, flipV: py < cy, line: { color: accent[0], width: 1.75, dashType: "dash", transparency: 25 } });
    });
    s.addShape(pres.shapes.OVAL, { objectName: "g2|halo", x: cx - D / 2 - 0.3, y: cy - D / 2 - 0.3, w: D + 0.6, h: D + 0.6, fill: { color: "CCFBF1" }, line: { color: accent[0], width: 1.5, dashType: "sysDot" } });
    s.addImage({ objectName: "g2|" + imgName, data: img, x: cx - D / 2, y: cy - D / 2, w: D, h: D, rounding: true, altText: imgName });
    s.addShape(pres.shapes.OVAL, { objectName: "g2|frame", x: cx - D / 2, y: cy - D / 2, w: D, h: D, fill: { type: "none" }, line: { color: COL.white, width: 4 } });
    for (let i = 0; i < n; i++) {
      const [px, py] = pts[i], x = px - nw / 2, y = py - nh / 2, g = "g" + (4 + i) + "|";
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: g + "pill", x, y, w: nw, h: nh, rectRadius: nh / 2, fill: { color: COL.white }, line: { color: COL.line, width: 0.75 }, shadow: shadow() });
      const bd = nh - 0.2;
      await badge(s, g + "b", nodes[i][0], x + 0.1, y + 0.1, bd, accent[i % 2]);
      txt(s, g + "t", nodes[i][1], { x: x + bd + 0.22, y, w: nw - bd - 0.4, h: nh, fontSize: 14, bold: true, color: C.text2, valign: "middle" });
    }
  };
  {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "05 · Role of the CBT Trainer", COL.teal);
    s.addText("Role and Responsibility of the Trainer", { placeholder: "title" });
    await orbit(s, ill.trainer, "Trainer illustration", [
      ["LuPresentation", "Teacher"], ["LuHandshake", "Negotiator"], ["LuUsers", "Facilitator"],
      ["LuWorkflow", "Coordinator"], ["LuBookMarked", "Curriculum Developer"], ["LuFilePen", "Instructional Material Developer"],
      ["LuHeartHandshake", "Counselor"], ["LuDrama", "Actor"], ["LuCalendarDays", "Session Planner"],
    ], { rx: 4.6, ry: 2.2, nw: 2.8, nh: 0.72, start: -110, accent: [COL.teal, COL.emerald] });
    s.addNotes("The CBT trainer wears many hats: teacher, negotiator, facilitator, coordinator, curriculum developer, instructional material developer, counselor, actor and session planner.");
  }
  {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "06 · Role of the CBT Trainee", COL.teal);
    s.addText("Role and Responsibility of the Trainees", { placeholder: "title" });
    await orbit(s, ill.trainees, "Trainees illustration", [
      ["LuTarget", "Decides on when ready to demonstrate"], ["LuAward", "Competes against industry standards"],
      ["LuUsers", "Works and asks help with others"], ["LuClipboardCheck", "Evaluates own performance"],
      ["LuFootprints", "Moves freely in the workshop"], ["LuListChecks", "Selects on what competency to start"],
      ["LuTimer", "Progresses at own rate"], ["LuBadgeCheck", "Requests to receive credits on what they know"],
    ], { rx: 4.5, ry: 2.2, nw: 3.2, nh: 0.85, start: -112.5, accent: [COL.emerald, COL.teal] });
    s.addNotes("In CBT the trainee is at the center: selects where to start, progresses at own rate, moves freely, works with others, evaluates own performance, decides when ready, competes against industry standards, and may request credit for what they already know (RPL).");
  }

  // 16 — CBLM
  sec("Learning Materials"); section = "Learning Materials";
  {
    const s = slide("LIGHT", section);
    eyebrow(s, "g1|eyebrow", "07 · Competency-Based Learning Materials", COL.teal);
    s.addText("Your CBLM — the primary training tool", { placeholder: "title" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "g2|call", x: M, y: 1.6, w: W - 2 * M, h: 0.75, rectRadius: 0.12, fill: { color: "FEF3C7" }, line: { color: "FCD34D", width: 0.75 } });
    s.addImage({ objectName: "g2|calli", data: await icon("LuPenLine", COL.amberD), x: M + 0.25, y: 1.775, w: 0.4, h: 0.4 });
    txt(s, "g2|callt", [{ text: "Keep it. ", options: { bold: true } }, { text: "Sign the Borrower's Slip when you receive your copy." }], { x: M + 0.85, y: 1.6, w: 10.5, h: 0.75, fontSize: 16, color: "78350F", valign: "middle" });
    const parts = [
      ["LuBookOpen", "Information Sheets", "Knowledge you need for each learning outcome"],
      ["LuCircleHelp", "Self-Checks", "Practice questions after each information sheet"],
      ["LuKeyRound", "Answer Keys", "Check your own understanding before moving on"],
      ["LuWrench", "Task Sheets", "Step-by-step skills you perform on equipment"],
      ["LuBriefcase", "Job Sheets", "Integrated workplace-like tasks"],
      ["LuClipboardCheck", "PCCs", "Performance Criteria Checklists for self and trainer assessment"],
    ];
    const cw = 3.85, gap = 0.29, ch = 1.85, y0 = 2.6;
    for (let i = 0; i < 6; i++) {
      const r = Math.floor(i / 3), c = i % 3, x = M + c * (cw + gap), y = y0 + r * (ch + 0.25), g = "g" + (3 + i) + "|";
      card(s, g + "card", x, y, cw, ch);
      await badge(s, g + "b", parts[i][0], x + 0.3, y + 0.3, 0.75, r ? COL.emerald : COL.teal);
      txt(s, g + "t", parts[i][1], { x: x + 1.25, y: y + 0.3, w: cw - 1.45, h: 0.75, fontSize: 18, bold: true, fontFace: HF, color: C.text2, valign: "middle" });
      txt(s, g + "d", parts[i][2], { x: x + 0.3, y: y + 1.15, w: cw - 0.6, h: 0.6, fontSize: 14, color: COL.slate, valign: "top" });
    }
  }

  // 17 — Closing
  {
    const s = slide("DARK", section);
    await badge(s, "g1|qb", "LuMessagesSquare", W / 2 - 0.6, 1.2, 1.2, COL.teal);
    txt(s, "g1|q", "Any questions?", { x: M, y: 2.55, w: W - 2 * M, h: 1.1, fontSize: 54, bold: true, fontFace: HF, color: COL.white, align: "center" });
    txt(s, "g2|sub", "Next we tour the nine learning areas — then you begin with your CBLM.", { x: M, y: 3.65, w: W - 2 * M, h: 0.5, fontSize: 20, color: "CBD5E1", align: "center" });
    const steps = [["LuCircleCheck", "Orientation", COL.emerald], ["LuMapPin", "Tour the 9 learning areas", COL.teal], ["LuBookOpen", "Start your CBLM", COL.amberD]];
    const sw = 3.3, sg = 0.75, sx0 = (W - (3 * sw + 2 * sg)) / 2, sy = 4.7;
    for (let i = 0; i < 3; i++) {
      const x = sx0 + i * (sw + sg), g = "g" + (3 + i) + "|";
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: g + "p", x, y: sy, w: sw, h: 0.8, rectRadius: 0.4, fill: { color: COL.white, transparency: 90 }, line: { color: steps[i][2], width: 1.25 } });
      await badge(s, g + "b", steps[i][0], x + 0.12, sy + 0.12, 0.56, steps[i][2]);
      txt(s, g + "t", steps[i][1], { x: x + 0.8, y: sy, w: sw - 0.95, h: 0.8, fontSize: 15, bold: true, color: COL.white, valign: "middle" });
      if (i < 2) s.addImage({ objectName: g + "arr", data: await icon("LuArrowRight", COL.tealL), x: x + sw + sg / 2 - 0.18, y: sy + 0.22, w: 0.36, h: 0.36 });
    }
    txt(s, "footer", "Computer Systems Servicing NC II  ·  Bucas Grande Foundation College", { x: M, y: H - 0.7, w: W - 2 * M, h: 0.3, fontSize: 11, color: "94A3B8", align: "center" });
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
