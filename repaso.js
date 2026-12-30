const SLOT = 15 * 60000, LEVELS = ["Medias y difíciles", "Solo medias", "Solo difíciles"];
// Una baraja fija: recorre todos los países del filtro antes de repetir ninguno
const deck = ctx => { const { level, topic } = settingsOf(ctx), keep = level === LEVELS[1] ? [2] : level === LEVELS[2] ? [3] : [2, 3], z = inZones(topic), set = z.filter(d => keep.includes(d[3])), all = set.length ? set : z.filter(d => d[3] > 1); return (all.length ? all : z).map((d, i) => [rnd(D.indexOf(d) * 131 + 17), d]).sort((a, b) => a[0] - b[0]).map(x => x[1]); };
const at = (ctx, back = 0) => { const k = deck(ctx), i = Math.floor(ctx.now / SLOT) + ctx.state.skip - back; return k[((i % k.length) + k.length) % k.length]; };

widget = {
  layout: 2,
  settings: {
    level: { title: "Dificultad", type: "list", choices: LEVELS, default: "Medias y difíciles" },
    topic: { title: "Continentes", type: "text", default: "Mundo entero" },
  },
  initialState: { skip: 0 },
  refreshMinutes: 240,
  timeline(ctx) { const first = (Math.floor(ctx.now / SLOT) + 1) * SLOT; return Array.from({ length: 40 }, (_, i) => ({ at: first + i * SLOT, state: {} })); },
  actions: { next(ctx) { ctx.state.skip = (ctx.state.skip + 1) % 100000; } },
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, Text(flag(at(ctx)[0]), { font: 20 }), Text(at(ctx)[4], { font: 13, weight: "semibold", lineLimit: 2, minScale: 0.5, textAlign: "center" })),
    rectangular: ctx => VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text(flag(at(ctx)[0]) + " " + brief(at(ctx)), { font: 15, lineLimit: 1, minScale: 0.7 }), Text(at(ctx)[4], { font: 17, weight: "semibold", lineLimit: 1, minScale: 0.6 })),
    inline: ctx => { const d = at(ctx), long = d[4] + ", " + brief(d); return Text(long.length <= 24 ? long : d[4] + " " + flag(d[0]), { lineLimit: 1 }); },
  },
  extraWide: ctx => widget.render(ctx),
  render(ctx) {
    const f = ctx.family, d = at(ctx), R = root(d[2]), next = Button({ action: "next", args: {} }, Icon("arrow-right", { label: "Otro país", font: 17, weight: "bold", width: 36, height: 36, background: P("#FFFFFF", "#FFFFFF38"), clip: "circle" }));
    if (f === "small") return VStack({ ...R, align: "leading", spacing: 0 },
      HStack({ height: 44, align: "top" }, pole(d[0], 34, 44), Spacer({ minLength: 0 }), VStack({ margin: { top: -4, trailing: -4 } }, next)), Spacer({ minLength: 0 }),
      second(brief(d), 15, { minScale: 0.7, ...LEFT }), t(d[4], 20, "bold", { lineLimit: 2, minScale: 0.7, accentable: true, ...LEFT }));
    const hero = (h, big) => HStack({ spacing: 16, height: h, maxWidth: "infinity" }, plate(d[0], 88, 72, 48),
      VStack({ align: "leading", spacing: 4, ...LEFT }, second(brief(d), 15, { minScale: 0.7, ...LEFT }), t(d[4], big, "bold", { lineLimit: 2, minScale: 0.7, accentable: true, ...LEFT })), next);
    if (f === "medium") return VStack({ ...R, spacing: 0 }, hero(86, 28), Spacer({ minLength: 0 }), HStack({ spacing: 12, height: 22 }, second(d[5] ?? "Antes: " + at(ctx, 1)[4] + ", " + brief(at(ctx, 1)), 15, { minScale: 0.7, ...LEFT }), steps(d[3])));
    const n = f === "large" ? 5 : f === "extraWide" ? 6 : 9, h = f === "extraWide" ? 47 : 38;
    const rows = VStack({ align: "leading", spacing: 0, maxWidth: "infinity" }, t("Las anteriores", 17, "semibold", { height: 30, ...LEFT }),
      Array.from({ length: n }, (_, i) => at(ctx, i + 1)).map(x => HStack({ spacing: 12, height: h, maxWidth: "infinity" }, t(flag(x[0]), 20, "regular", { height: 26, label: "Bandera" }), t(brief(x), 15, "semibold", { minScale: 0.7, ...LEFT }), second(x[4], 15, { minScale: 0.7 }))));
    if (f === "extraWide") return HStack({ ...R, spacing: 32 }, VStack({ spacing: 0, ...FULL }, hero(96, 34), Spacer({ minLength: 0 }), HStack({ spacing: 12, height: 22 }, second(d[5] ?? ZONES[d[2]], 15, LEFT), steps(d[3]))), rows);
    return VStack({ ...R, spacing: 0 }, hero(86, 28), Spacer({ minLength: 8 }), rows);
  },
};
