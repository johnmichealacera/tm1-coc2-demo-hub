const sharp = require("sharp");

const bg = `<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ECFEFF"/><stop offset="1" stop-color="#CCFBF1"/></linearGradient>
</defs><rect width="800" height="800" fill="url(#bg)"/>`;

const screen = (x, y, w, h) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#0B1F3A"/>
  <rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="${h - 28}" rx="8" fill="#12305A"/>
  ${[0, 1, 2].map((i) => `<rect x="${x + 34}" y="${y + 34 + i * ((h - 68) / 3)}" width="${w * 0.36}" height="${(h - 68) / 3 - 10}" rx="5" fill="#14B8A6"/>
  <circle cx="${x + 50}" cy="${y + 34 + i * ((h - 68) / 3) + ((h - 68) / 3 - 10) / 2}" r="5" fill="#ECFEFF"/>`).join("")}
  <path d="M${x + 34 + w * 0.36} ${y + h / 2} H${x + w * 0.62}" stroke="#34D399" stroke-width="6"/>
  <circle cx="${x + w * 0.72}" cy="${y + h / 2}" r="${h * 0.16}" fill="none" stroke="#34D399" stroke-width="8"/>
  <path d="M${x + w * 0.72} ${y + h / 2 - h * 0.16} V${y + 30} M${x + w * 0.72} ${y + h / 2 + h * 0.16} V${y + h - 30}" stroke="#34D399" stroke-width="6"/>
  <rect x="${x + w / 2 - 8}" y="${y + h}" width="16" height="40" fill="#475569"/>`;

const person = ({ x, y, s = 1, shirt, skin, hair, pointTo }) => {
  const hx = x, hy = y;
  const arm = pointTo
    ? `<path d="M${hx + 55 * s} ${hy + 110 * s} L${pointTo[0]} ${pointTo[1]}" stroke="${shirt}" stroke-width="${30 * s}" stroke-linecap="round"/>
       <circle cx="${pointTo[0]}" cy="${pointTo[1]}" r="${16 * s}" fill="${skin}"/>`
    : "";
  return `
  <rect x="${hx - 42 * s}" y="${hy + 230 * s}" width="${36 * s}" height="${170 * s}" rx="${14 * s}" fill="#1E293B"/>
  <rect x="${hx + 6 * s}" y="${hy + 230 * s}" width="${36 * s}" height="${170 * s}" rx="${14 * s}" fill="#1E293B"/>
  <ellipse cx="${hx - 26 * s}" cy="${hy + 402 * s}" rx="${30 * s}" ry="${12 * s}" fill="#0F172A"/>
  <ellipse cx="${hx + 26 * s}" cy="${hy + 402 * s}" rx="${30 * s}" ry="${12 * s}" fill="#0F172A"/>
  <rect x="${hx - 70 * s}" y="${hy + 70 * s}" width="${140 * s}" height="${200 * s}" rx="${55 * s}" fill="${shirt}"/>
  <path d="M${hx - 22 * s} ${hy + 72 * s} L${hx} ${hy + 110 * s} L${hx + 22 * s} ${hy + 72 * s} Z" fill="${skin}"/>
  <rect x="${hx - 14 * s}" y="${hy + 40 * s}" width="${28 * s}" height="${36 * s}" fill="${skin}"/>
  <circle cx="${hx}" cy="${hy}" r="${52 * s}" fill="${skin}"/>
  <path d="M${hx - 54 * s} ${hy - 4 * s} C${hx - 56 * s} ${hy - 70 * s} ${hx + 56 * s} ${hy - 74 * s} ${hx + 54 * s} ${hy - 6 * s} C${hx + 30 * s} ${hy - 30 * s} ${hx - 20 * s} ${hy - 36 * s} ${hx - 54 * s} ${hy - 4 * s} Z" fill="${hair}"/>
  <circle cx="${hx + 16 * s}" cy="${hy + 2 * s}" r="${5 * s}" fill="#1E293B"/>
  <path d="M${hx + 6 * s} ${hy + 24 * s} Q${hx + 20 * s} ${hy + 34 * s} ${hx + 32 * s} ${hy + 22 * s}" stroke="#7C2D12" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>
  <path d="M${hx - 55 * s} ${hy + 110 * s} Q${hx - 80 * s} ${hy + 190 * s} ${hx - 50 * s} ${hy + 230 * s}" stroke="${shirt}" stroke-width="${30 * s}" stroke-linecap="round" fill="none"/>
  <circle cx="${hx - 48 * s}" cy="${hy + 234 * s}" r="${15 * s}" fill="${skin}"/>
  <rect x="${hx + 18 * s}" y="${hy + 120 * s}" width="${30 * s}" height="${38 * s}" rx="${5 * s}" fill="#F8FAFC"/>
  <rect x="${hx + 24 * s}" y="${hy + 128 * s}" width="${18 * s}" height="${4 * s}" fill="#0D9488"/>
  ${arm}`;
};

const back = ({ x, y, shirt, hair, skin }) => `
  <path d="M${x - 125} 820 C${x - 125} ${y + 90} ${x - 85} ${y + 62} ${x} ${y + 62} C${x + 85} ${y + 62} ${x + 125} ${y + 90} ${x + 125} 820 Z" fill="${shirt}"/>
  <rect x="${x - 22}" y="${y + 30}" width="44" height="40" fill="${skin}"/>
  <ellipse cx="${x - 60}" cy="${y - 4}" rx="12" ry="18" fill="${skin}"/>
  <ellipse cx="${x + 60}" cy="${y - 4}" rx="12" ry="18" fill="${skin}"/>
  <circle cx="${x}" cy="${y - 10}" r="64" fill="${hair}"/>`;

const trainer = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800">${bg}
  <rect y="640" width="800" height="160" fill="#99F6E4" opacity=".55"/>
  ${screen(400, 190, 300, 210)}
  ${person({ x: 270, y: 255, s: 1, shirt: "#0D9488", skin: "#C68B5E", hair: "#1C1917", pointTo: [415, 250] })}
</svg>`;

const trainees = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800">${bg}
  <rect y="430" width="800" height="370" fill="#99F6E4" opacity=".45"/>
  ${screen(400, 130, 250, 165)}
  ${person({ x: 300, y: 205, s: 0.62, shirt: "#0D9488", skin: "#C68B5E", hair: "#1C1917", pointTo: [405, 200] })}
  ${back({ x: 175, y: 560, shirt: "#1E3A8A", hair: "#2B2118", skin: "#D9A47A" })}
  ${back({ x: 625, y: 560, shirt: "#B45309", hair: "#1C1917", skin: "#C68B5E" })}
  ${back({ x: 400, y: 590, shirt: "#059669", hair: "#3F2A1D", skin: "#E0B48A" })}
</svg>`;

module.exports = async () => ({
  trainer: "image/png;base64," + (await sharp(Buffer.from(trainer)).png().toBuffer()).toString("base64"),
  trainees: "image/png;base64," + (await sharp(Buffer.from(trainees)).png().toBuffer()).toString("base64"),
  raw: { trainer, trainees },
});

if (require.main === module) {
  (async () => {
    const r = await module.exports();
    const mask = Buffer.from(`<svg width="800" height="800"><circle cx="400" cy="400" r="400"/></svg>`);
    for (const k of ["trainer", "trainees"])
      await sharp(Buffer.from(r.raw[k])).composite([{ input: mask, blend: "dest-in" }]).png().toFile(`render/ill-${k}.png`);
  })();
}
