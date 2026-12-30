// [código, país, continente, dificultad 1 a 3, capital, pista personal]
const D = __DATA__;
const ZONES = { AF: "África", AM: "América", AS: "Asia", EU: "Europa", OC: "Oceanía" };
const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const P = (light, dark) => ({ light, dark }), INK = P("#12303D", "#F4FAFC"), GRAY = P("#12303DD0", "#F4FAFCC8");
const GROUND = { AF: P("#FFD23F", "#4A3A08"), AM: P("#8FD16F", "#1F4418"), AS: P("#FF9E5E", "#572A0E"), EU: P("#F58FB0", "#57203A"), OC: P("#B79BEA", "#382763") };
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const flag = c => String.fromCodePoint(...[...c].map(x => 127397 + x.charCodeAt(0)));
const by = c => D.find(d => d[0] === c);
const rnd = n => { let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
// "Europa y Asia" deja solo esos continentes. Vacío o sin continente reconocido: mundo entero.
const inZones = text => { const t = plain(text ?? ""), z = Object.keys(ZONES).filter(k => t.includes(plain(ZONES[k]))); return z.length ? D.filter(d => z.includes(d[2])) : D; };
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 13, o = {}) => t(s, font, "regular", { color: GRAY, ...o });
const root = z => ({ containerBackground: { linear: [GROUND[z], GROUND[z]] }, tint: INK, color: INK, design: "rounded", padding: 4, ...FULL });
// Bandera izada en su mástil, el motivo del widget
const MAST = [["M", 0.36, 0.05], ["Q", 0.36, 0, 0.5, 0], ["Q", 0.64, 0, 0.64, 0.05], ["L", 0.64, 0.9], ["Q", 1, 0.91, 1, 1], ["L", 0, 1], ["Q", 0, 0.91, 0.36, 0.9], ["Z"]];
const pole = (c, font, h) => HStack({ align: "top", spacing: -3, height: h }, Path({ d: MAST, fill: INK, width: 15, height: h }), t(flag(c), font, "regular", { height: font * 1.25, label: "Bandera" }));
// En los tamaños grandes la bandera va en una ficha blanca, como las teclas y los botones
const TILE = P("#FFFFFF", "#FFFFFF38");
const plate = (c, w, h, font) => VStack({ width: w, height: h, background: TILE, cornerRadius: 14 }, t(flag(c), font, "regular", { height: Math.round(font * 1.2), label: "Bandera" }));
// Dificultad del país: de 1 a 3 barras llenas
const steps = n => HStack({ align: "bottom", spacing: 3, height: 15, label: "Dificultad " + ["fácil", "media", "difícil"][n - 1] }, [1, 2, 3].map(i => Capsule({ fill: i <= n ? INK : { color: INK, opacity: 0.2 }, width: 5, height: 3 + i * 4 })));
const SHORT = { VA: "Vaticano", VC: "San Vicente", KN: "San Cristóbal", CD: "R. D. del Congo", CF: "Rep. Centroafricana", AE: "Emiratos Árabes", AG: "Antigua y B.", ST: "Santo Tomé y P.", PG: "Papúa N. Guinea", TT: "Trinidad y T.", DO: "Rep. Dominicana" };
const brief = d => SHORT[d[0]] ?? d[1];
