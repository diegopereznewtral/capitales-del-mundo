const SLOT = 30 * 60000, KEY = P("#FFFFFF", "#FFFFFF38");
const LEVELS = ["Fáciles", "Medias", "Difíciles", "Todas"], MIX = [[1, 2, 0.15], [2, 3, 0.2], [3, 2, 0.15]];
const letters = d => plain(d[4]).replace(/[^a-z]/g, "");
// Qué país toca: sale de la media hora en curso, de los ya resueltos y de los ajustes
const pick = (ctx, n, seen = []) => {
  const { level, topic } = settingsOf(ctx), [main, extra, part] = MIX[LEVELS.indexOf(level)] ?? [0, 0, 0], pool = inZones(topic);
  const seed = Math.floor(ctx.now / SLOT) * 31 + n, want = rnd(seed) < part ? [extra, main] : [main, extra];
  let set = level === "Todas" ? pool : want.map(l => pool.filter(d => d[3] === l)).find(s => s.length) ?? pool;
  const fresh = set.filter(d => !seen.includes(d[0]));
  if (fresh.length) set = fresh;
  return set[Math.floor(rnd(seed + 7777) * set.length)];
};
const sig = ctx => { const s = settingsOf(ctx); return s.level + "|" + s.topic; };
const EMPTY = { typed: 0, bad: "", tip: false, helped: false, shown: false };
// La partida en curso vale hasta el cambio de media hora (con 10 minutos de margen) o hasta que cambian los ajustes
const game = ctx => { const g = ctx.state.game; return g && ctx.now < g.until && g.sig === sig(ctx) ? g : { c: pick(ctx, ctx.state.n, ctx.state.seen)[0], sig: sig(ctx), until: 0, ...EMPTY }; };
const keep = (ctx, g) => { g.until ||= Math.ceil((ctx.now + 600000) / SLOT) * SLOT; ctx.state.game = g; };
const finish = (ctx, g, ok) => {
  const s = ctx.state;
  s.last = { c: g.c, ok }; s.run = ok ? s.run + 1 : 0; s.seen = [g.c, ...s.seen].slice(0, 15); s.past = [[g.c, ok], ...s.past].slice(0, 6); s.n = (s.n + 1) % 100000;
  const next = { c: pick(ctx, s.n, s.seen)[0], sig: sig(ctx), until: 0, ...EMPTY }; keep(ctx, next);
};
const bank = d => { const need = [...new Set(letters(d))], rest = [..."abcdefghijklmnopqrstuvwxyz"].filter(l => !need.includes(l)).sort((a, b) => rnd(a.charCodeAt(0) * 97 + d[0].charCodeAt(0) * 7 + d[0].charCodeAt(1)) - rnd(b.charCodeAt(0) * 97 + d[0].charCodeAt(0) * 7 + d[0].charCodeAt(1))); return [...need, ...rest].slice(0, 12).sort(); };
const written = (d, n) => { let out = "", k = 0; for (const ch of d[4]) { if (/[a-z]/.test(plain(ch))) { if (k >= n) break; k++; } out += ch; } return out.trimEnd(); };
const tipOf = d => d[5] ? d[5].slice(0, 60) : "";

widget = {
  layout: 2,
  settings: {
    level: { title: "Dificultad", type: "list", choices: LEVELS, default: "Medias" },
    topic: { title: "Continentes", type: "text", default: "Mundo entero" },
  },
  initialState: { n: 0, game: null, last: null, run: 0, seen: [], past: [] },
  refreshMinutes: 240,
  timeline(ctx) { const first = (Math.floor(ctx.now / SLOT) + 1) * SLOT; return Array.from({ length: ctx.family === "extraWide" ? 14 : 24 }, (_, i) => ({ at: first + i * SLOT, state: {} })); },
  actions: {
    letter(ctx, { l }) {
      const g = { ...game(ctx) }, word = letters(by(g.c));
      if (word[g.typed] === l) { g.typed++; g.bad = ""; g.tip = false; if (g.typed >= word.length) return finish(ctx, g, true); }
      else if (!g.bad.includes(l)) g.bad += l;
      keep(ctx, g);
    },
    // Primer toque: primera letra. Segundo: tu pista, si la hay. Después, letra a letra.
    hint(ctx) {
      const g = { ...game(ctx) }, d = by(g.c); if (g.hints >= 3) return; g.hints = (g.hints || 0) + 1; g.helped = true;
      if (tipOf(d) && g.typed > 0 && !g.told) { g.tip = true; g.told = true; }
      else { g.typed++; g.bad = ""; g.tip = false; if (g.typed >= letters(d).length) return finish(ctx, g, false); }
      keep(ctx, g);
    },
    skip(ctx) { finish(ctx, game(ctx), false); },
    reveal(ctx) { keep(ctx, { ...game(ctx), shown: true }); },
  },
  leftOut: { small: ["letter", "hint"], medium: ["reveal"], large: ["reveal"], extraLarge: ["reveal"] },
  extraWide: ctx => widget.render(ctx),
  render(ctx) {
    const f = ctx.family, g = game(ctx), d = by(g.c), last = ctx.state.last, R = root(d[2]);
    if (f === "small") return VStack({ ...R, align: "leading", spacing: 0 },
      pole(d[0], 34, 44),
      t(brief(d), 15, "semibold", { lineLimit: 2, minScale: 0.85, height: 38, frameAlign: "topLeading", maxWidth: "infinity" }), Spacer({ minLength: 0 }),
      VStack({ margin: { horizontal: -4, bottom: -4 } }, Button({ action: g.shown ? "skip" : "reveal", args: {} },
        t(g.shown ? d[4] : "Ver capital", 15, "bold", { height: 36, maxWidth: "infinity", background: KEY, clip: "capsule", minScale: 0.7, padding: { horizontal: 8 }, privacy: false }))));
    const med = f === "medium", kh = med ? 32 : 36, cols = 7, keyW = (302 - 6 * 8 + 8) / 7;
    const cell = { height: kh, maxWidth: "infinity", background: KEY, cornerRadius: 10 };
    const key = l => Button({ action: "letter", args: { l }, hidden: g.bad.includes(l) }, t(l.toUpperCase(), 17, "bold", cell));
    const eye = Button({ action: "hint", args: {}, hidden: g.hints >= 3 }, Icon("lightbulb", { label: "Pista", font: 17, weight: "bold", color: P("#FFFFFF", "#12303D"), ...cell, background: INK }));
    const skip = Button({ action: "skip", args: {} }, Icon("arrow-right", { label: "Pasar al siguiente", font: 17, weight: "bold", ...cell, background: P("#12303D2E", "#FFFFFF1C") }));
    const all = [...(med ? bank(d) : [..."abcdefghijklmnopqrstuvwxyz"]).map(key), eye, skip], lines = [];
    for (let i = 0; i < all.length; i += cols) lines.push(HStack({ spacing: 8 }, all.slice(i, i + cols)));
    const pad = VStack({ spacing: 8, maxWidth: "infinity", margin: { horizontal: -4, bottom: -4 } }, lines);
    const answer = (font, height) => t(g.typed ? written(d, g.typed) + "…" : "Escribe la capital", font, "bold", { accentable: true, minScale: 0.6, height, ...LEFT, color: g.typed ? INK : GRAY });
    const lb = last && by(last.c), news = lb ? (last.ok ? "¡Bien! " : "") + (brief(lb) === lb[4] ? lb[4] : brief(lb) + ": " + lb[4]) : ZONES[d[2]];
    const tip = (font, o) => second(tipOf(d), font, { ...LEFT, ...o });
    if (med) return VStack({ ...R, spacing: 0 }, HStack({ spacing: 12, height: 44 }, plate(d[0], 56, 44, 34),
      VStack({ align: "leading", spacing: 2, ...LEFT }, t(brief(d), 15, "semibold", { minScale: 0.7, ...LEFT }), g.tip ? tip(15, { height: 22, minScale: 0.7 }) : answer(17, 22)), steps(d[3])), Spacer({ minLength: 8 }), pad);
    const head = (font) => HStack({ spacing: 12, height: 64 }, plate(d[0], 80, 64, 48), VStack({ align: "leading", spacing: 8, ...LEFT }, t(brief(d), font, "bold", { minScale: 0.65, ...LEFT }), HStack({ spacing: 8 }, second(news, 15, { minScale: 0.7, ...LEFT }), steps(d[3]))));
    const board = [head(20), Spacer({ minLength: 8 }), answer(28, 36), tip(15, { lineLimit: 2, height: 38, frameAlign: "topLeading", hidden: !g.tip }), Spacer({ minLength: 8 }), pad];
    if (f === "large") return VStack({ ...R, spacing: 0 }, board);
    const past = ctx.state.past, n = f === "extraWide" ? 6 : 4;
    const rows = [...past, ...D.filter(x => x[3] === 3 && x[5] && x[0] !== d[0] && !past.some(p => p[0] === x[0])).map(x => [x[0], null])].slice(0, n);
    const review = VStack({ align: "leading", spacing: 0, maxWidth: "infinity" }, t("Para repasar", 17, "semibold", { height: 30, ...LEFT }),
      rows.map(([c, ok]) => { const x = by(c); return HStack({ spacing: 12, height: f === "extraWide" ? 47 : 36, maxWidth: "infinity" }, t(flag(c), 20, "regular", { height: 26, label: "Bandera" }), t(brief(x), 15, "semibold", { minScale: 0.7, ...LEFT }), second(x[4], 15, { minScale: 0.7 }), Icon(ok ? "check" : "arrow-counter-clockwise", { font: 17, label: ok ? "Acertada" : "Para repasar", hidden: ok === null })); }));
    if (f === "extraWide") return HStack({ ...R, spacing: 32 }, VStack({ spacing: 0, ...FULL }, board), VStack({ align: "leading", spacing: 0, ...FULL, frameAlign: "topLeading" }, review));
    return VStack({ ...R, spacing: 0 }, board.slice(0, -2), Spacer({ minLength: 8 }), pad, Spacer({ minLength: 16 }), review);
  },
};
