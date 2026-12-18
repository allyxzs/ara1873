// ARA 1873 Desert Road Planner — core scoring (TypeScript, zero dependencies).
export interface Field { key: string; unit: string; min: number; max: number; default: number;
  weight: number; mode: string; lo: number; hi: number; }
export const FIELDS: Field[] = [{"key": "waterLiters", "unit": "L", "min": 0, "max": 60, "default": 12, "weight": 30, "mode": "high", "lo": 2, "hi": 12}, {"key": "fuelRangeKm", "unit": "km", "min": 0, "max": 1500, "default": 620, "weight": 25, "mode": "high", "lo": 150, "hi": 600}, {"key": "routeKm", "unit": "km", "min": 10, "max": 2000, "default": 380, "weight": 15, "mode": "low", "lo": 200, "hi": 800}, {"key": "tempC", "unit": "\u00b0C", "min": 0, "max": 60, "default": 38, "weight": 20, "mode": "low", "lo": 32, "hi": 48}, {"key": "checkIns", "unit": "calls", "min": 0, "max": 12, "default": 3, "weight": 10, "mode": "high", "lo": 0, "hi": 4}];
export const DEMO: { name: string; values: Record<string, number> }[] = [{"name": "Dune Sea Crossing", "values": {"waterLiters": 16, "fuelRangeKm": 700, "routeKm": 420, "tempC": 39, "checkIns": 4}}, {"name": "Salt Flat Run", "values": {"waterLiters": 10, "fuelRangeKm": 550, "routeKm": 300, "tempC": 36, "checkIns": 3}}, {"name": "Red Canyon Road", "values": {"waterLiters": 8, "fuelRangeKm": 480, "routeKm": 520, "tempC": 42, "checkIns": 2}}, {"name": "Mirage Highway", "values": {"waterLiters": 4, "fuelRangeKm": 380, "routeKm": 650, "tempC": 46, "checkIns": 1}}, {"name": "Oasis Link", "values": {"waterLiters": 20, "fuelRangeKm": 800, "routeKm": 350, "tempC": 34, "checkIns": 4}}, {"name": "Stone Desert Track", "values": {"waterLiters": 12, "fuelRangeKm": 620, "routeKm": 580, "tempC": 41, "checkIns": 3}}];
export function round2(x: number): number { return Math.round(x * 100) / 100; }
export function bandOf(score: number): string {
  return score >= 85 ? "excellent" : score >= 70 ? "good" : score >= 50 ? "watch" : "risky";
}
function component(f: Field, v: number): number {
  let t: number;
  if (f.mode === "high") t = (v - f.lo) / (f.hi - f.lo);
  else if (f.mode === "low") t = (f.hi - v) / (f.hi - f.lo);
  else if (v >= f.lo && v <= f.hi) t = 1;
  else if (v < f.lo) t = 1 - (f.lo - v) / (Math.abs(f.lo) * 0.8 + 10);
  else t = 1 - (v - f.hi) / (Math.abs(f.hi) * 0.8 + 10);
  return round2(Math.max(0, Math.min(1, t)) * f.weight);
}
export function analyze(input: Record<string, unknown>) {
  const values: Record<string, number> = {};
  for (const f of FIELDS) {
    const v = input[f.key];
    if (typeof v !== "number" || !Number.isFinite(v)) throw new Error("missing_or_invalid:" + f.key);
    if (v < f.min || v > f.max) throw new Error("out_of_range:" + f.key);
    values[f.key] = v;
  }
  const components = FIELDS.map((f) => ({ key: f.key, points: component(f, values[f.key]), max: f.weight }));
  const score = round2(components.reduce((s, c) => s + c.points, 0));
  const recommendations = components.filter((c) => c.points < c.max * 0.6).map((c) => c.key);
  const { waterLiters, fuelRangeKm, routeKm, tempC, checkIns } = values;
  const derived = [round2(fuelRangeKm - routeKm), round2(waterLiters / routeKm * 100)];
  return { score, band: bandOf(score), components, recommendations, derived, input: values };
}
export function demo() {
  const items = DEMO.map((d) => { const r = analyze(d.values);
    return { name: d.name, score: r.score, band: r.band, recommendations: r.recommendations, derived: r.derived }; });
  const sorted = [...items].sort((x, y) => y.score - x.score);
  const bands: Record<string, number> = { excellent: 0, good: 0, watch: 0, risky: 0 };
  for (const it of items) bands[it.band]++;
  return { items, summary: { count: items.length,
    average: round2(items.reduce((s, i) => s + i.score, 0) / items.length),
    best: sorted[0].name, bestScore: sorted[0].score,
    worst: sorted[sorted.length - 1].name, worstScore: sorted[sorted.length - 1].score, bands } };
}
export function demoText(): string {
  const d = demo(); const s = d.summary;
  const lines = [
    "ARA 1873 Desert Road Planner — demo (fictional data, 2026-12-18)",
    "Items: " + s.count + " · Average: " + s.average + "/100 · Best: " + s.best + " (" + s.bestScore + ") · Worst: " + s.worst + " (" + s.worstScore + ")",
    "Bands: excellent " + s.bands.excellent + " · good " + s.bands.good + " · watch " + s.bands.watch + " · risky " + s.bands.risky,
  ];
  for (const it of d.items) lines.push("  " + it.name + " — " + it.score + " " + it.band);
  const worst = d.items.find((i) => i.name === s.worst);
  lines.push("Recommendations for worst: " + (worst && worst.recommendations.length ? worst.recommendations.join(", ") : "none"));
  return lines.join("\n");
}
export function graficoSvg(): string {
  const d = demo(); let bars = "";
  d.items.forEach((it, i) => { const y = 90 + i * 64; const w = Math.round(it.score * 6.2);
    bars += '<text x="40" y="' + (y + 24) + '" font-family="sans-serif" font-size="19" fill="#e2e8f0">' + it.name + "</text>"
      + '<rect x="40" y="' + (y + 34) + '" width="620" height="16" rx="8" fill="#ffffff22"/>'
      + '<rect x="40" y="' + (y + 34) + '" width="' + w + '" height="16" rx="8" fill="#fbbf24"/>'
      + '<text x="' + (52 + w) + '" y="' + (y + 48) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#fb7185">' + it.score.toFixed(2) + "</text>"; });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 520"><rect width="900" height="520" fill="#140e07"/>'
    + '<text x="40" y="52" font-family="sans-serif" font-size="27" font-weight="bold" fill="#f8fafc">ARA 1873 · Desert Road Planner</text>' + bars + "</svg>\n";
}
