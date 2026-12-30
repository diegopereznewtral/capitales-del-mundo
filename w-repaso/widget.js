// [código, país, continente, dificultad 1 a 3, capital, pista personal]
const D = [
  ["AO", "Angola", "AF", 3, "Luanda"], ["BF", "Burkina Faso", "AF", 3, "Uagadugú", "We have to celebrate our differences"], ["BI", "Burundi", "AF", 3, "Guitega"], ["BJ", "Benín", "AF", 3, "Porto Novo"], ["BW", "Botsuana", "AF", 3, "Gaborone"],
  ["CD", "República Democrática del Congo", "AF", 3, "Kinsasa"], ["CF", "República Centroafricana", "AF", 3, "Bangui"], ["CG", "Congo", "AF", 3, "Brazzaville"], ["CI", "Costa de Marfil", "AF", 3, "Yamusukro"], ["CM", "Camerún", "AF", 3, "Yaundé"],
  ["CV", "Cabo Verde", "AF", 3, "Praia"], ["DJ", "Yibuti", "AF", 3, "Yibuti"], ["DZ", "Argelia", "AF", 2, "Argel"], ["EG", "Egipto", "AF", 1, "El Cairo"], ["ER", "Eritrea", "AF", 3, "Asmara", "Se parece a Astaná"],
  ["ET", "Etiopía", "AF", 3, "Adís Abeba"], ["GA", "Gabón", "AF", 3, "Libreville"], ["GH", "Ghana", "AF", 3, "Acra"], ["GM", "Gambia", "AF", 3, "Banjul"], ["GN", "Guinea", "AF", 3, "Conakri"],
  ["GQ", "Guinea Ecuatorial", "AF", 3, "Ciudad de la Paz"], ["GW", "Guinea-Bisáu", "AF", 3, "Bisáu"], ["KE", "Kenia", "AF", 2, "Nairobi"], ["KM", "Comoras", "AF", 3, "Moroni"], ["LR", "Liberia", "AF", 3, "Monrovia"],
  ["LS", "Lesoto", "AF", 3, "Maseru"], ["LY", "Libia", "AF", 3, "Trípoli"], ["MA", "Marruecos", "AF", 1, "Rabat"], ["MG", "Madagascar", "AF", 1, "Antananarivo"], ["ML", "Mali", "AF", 3, "Bamako"],
  ["MR", "Mauritania", "AF", 3, "Nuakchot"], ["MU", "Mauricio", "AF", 3, "Port Louis"], ["MW", "Malaui", "AF", 3, "Lilongüe"], ["MZ", "Mozambique", "AF", 3, "Maputo"], ["NA", "Namibia", "AF", 3, "Windhoek"],
  ["NE", "Níger", "AF", 3, "Niamey"], ["NG", "Nigeria", "AF", 3, "Abuya"], ["RW", "Ruanda", "AF", 3, "Kigali"], ["SC", "Seychelles", "AF", 3, "Victoria"], ["SD", "Sudán", "AF", 3, "Jartum"],
  ["SL", "Sierra Leona", "AF", 3, "Freetown"], ["SN", "Senegal", "AF", 2, "Dakar"], ["SO", "Somalia", "AF", 3, "Mogadiscio"], ["SS", "Sudán del Sur", "AF", 3, "Yuba"], ["ST", "Santo Tomé y Príncipe", "AF", 2, "Santo Tomé"],
  ["SZ", "Esuatini", "AF", 3, "Mbabane", "Como Mbappé pero con banana"], ["TD", "Chad", "AF", 3, "Yamena"], ["TG", "Togo", "AF", 3, "Lomé"], ["TN", "Túnez", "AF", 1, "Túnez"], ["TZ", "Tanzania", "AF", 3, "Dodoma"],
  ["UG", "Uganda", "AF", 3, "Kampala"], ["ZA", "Sudáfrica", "AF", 3, "Pretoria"], ["ZM", "Zambia", "AF", 3, "Lusaka"], ["ZW", "Zimbabue", "AF", 3, "Harare"], ["AG", "Antigua y Barbuda", "AM", 3, "Saint John's"],
  ["AR", "Argentina", "AM", 1, "Buenos Aires"], ["BB", "Barbados", "AM", 3, "Bridgetown", "B - B, ciudad puente"], ["BO", "Bolivia", "AM", 2, "Sucre"], ["BR", "Brasil", "AM", 1, "Brasilia"], ["BS", "Bahamas", "AM", 3, "Nasáu"],
  ["BZ", "Belice", "AM", 3, "Belmopán"], ["CA", "Canadá", "AM", 1, "Ottawa"], ["CL", "Chile", "AM", 1, "Santiago de Chile"], ["CO", "Colombia", "AM", 1, "Bogotá"], ["CR", "Costa Rica", "AM", 2, "San José"],
  ["CU", "Cuba", "AM", 1, "La Habana"], ["DM", "Dominica", "AM", 3, "Roseau"], ["DO", "República Dominicana", "AM", 1, "Santo Domingo"], ["EC", "Ecuador", "AM", 1, "Quito"], ["GD", "Granada", "AM", 3, "Saint George"],
  ["GT", "Guatemala", "AM", 1, "Ciudad de Guatemala"], ["GY", "Guyana", "AM", 3, "Georgetown"], ["HN", "Honduras", "AM", 2, "Tegucigalpa"], ["HT", "Haití", "AM", 3, "Puerto Príncipe"], ["JM", "Jamaica", "AM", 2, "Kingston"],
  ["KN", "San Cristóbal y Nieves", "AM", 3, "Basseterre"], ["LC", "Santa Lucía", "AM", 3, "Castries"], ["MX", "México", "AM", 1, "Ciudad de México"], ["NI", "Nicaragua", "AM", 1, "Managua"], ["PA", "Panamá", "AM", 1, "Panamá"],
  ["PE", "Perú", "AM", 1, "Lima"], ["PY", "Paraguay", "AM", 1, "Asunción"], ["SR", "Surinam", "AM", 3, "Paramaribo"], ["SV", "El Salvador", "AM", 1, "San Salvador"], ["TT", "Trinidad y Tobago", "AM", 3, "Puerto España"],
  ["US", "Estados Unidos", "AM", 1, "Washington D. C."], ["UY", "Uruguay", "AM", 1, "Montevideo"], ["VC", "San Vicente y las Granadinas", "AM", 3, "Kingstown"], ["VE", "Venezuela", "AM", 1, "Caracas"], ["AE", "Emiratos Árabes Unidos", "AS", 1, "Abu Dabi"],
  ["AF", "Afganistán", "AS", 2, "Kabul"], ["AM", "Armenia", "AS", 3, "Ereván", "Parece Star Wars"], ["AZ", "Azerbaiyán", "AS", 2, "Bakú"], ["BD", "Bangladés", "AS", 3, "Daca"], ["BH", "Baréin", "AS", 3, "Manama", "Terminación de Panamá"],
  ["BN", "Brunéi", "AS", 3, "Bandar Seri Begawan", "Seri Tots 88 media"], ["BT", "Bután", "AS", 3, "Timbu"], ["CN", "China", "AS", 1, "Pekín"], ["GE", "Georgia", "AS", 1, "Tiflis"], ["ID", "Indonesia", "AS", 2, "Yakarta"],
  ["IL", "Israel", "AS", 1, "Jerusalén"], ["IN", "India", "AS", 1, "Nueva Delhi"], ["IQ", "Irak", "AS", 2, "Bagdad"], ["IR", "Irán", "AS", 2, "Teherán"], ["JO", "Jordania", "AS", 3, "Amán", "Jordania… el Petra"],
  ["JP", "Japón", "AS", 1, "Tokio"], ["KG", "Kirguistán", "AS", 3, "Biskek", "Parece un bistec"], ["KH", "Camboya", "AS", 3, "Nom Pen"], ["KP", "Corea del Norte", "AS", 1, "Pionyang"], ["KR", "Corea del Sur", "AS", 1, "Seúl"],
  ["KW", "Kuwait", "AS", 2, "Kuwait"], ["KZ", "Kazajistán", "AS", 2, "Astaná"], ["LA", "Laos", "AS", 3, "Vientián"], ["LB", "Líbano", "AS", 3, "Beirut"], ["LK", "Sri Lanka", "AS", 3, "Kotte"],
  ["MM", "Myanmar", "AS", 3, "Naipyidó"], ["MN", "Mongolia", "AS", 1, "Ulán Bator"], ["MV", "Maldivas", "AS", 3, "Malé"], ["MY", "Malasia", "AS", 2, "Kuala Lumpur"], ["NP", "Nepal", "AS", 2, "Katmandú"],
  ["OM", "Omán", "AS", 3, "Mascate"], ["PH", "Filipinas", "AS", 3, "Manila"], ["PK", "Pakistán", "AS", 3, "Islamabad", "Muy parecido a Asjabad"], ["PS", "Palestina", "AS", 2, "Jerusalén Este"], ["QA", "Catar", "AS", 1, "Doha"],
  ["SA", "Arabia Saudí", "AS", 2, "Riad"], ["SG", "Singapur", "AS", 1, "Singapur"], ["SY", "Siria", "AS", 2, "Damasco"], ["TH", "Tailandia", "AS", 1, "Bangkok"], ["TJ", "Tayikistán", "AS", 3, "Dusambé"],
  ["TL", "Timor Oriental", "AS", 3, "Dili", "Dile que bailando te conocí"], ["TM", "Turkmenistán", "AS", 3, "Asjabad"], ["TR", "Turquía", "AS", 1, "Ankara"], ["UZ", "Uzbekistán", "AS", 3, "Taskent"], ["VN", "Vietnam", "AS", 3, "Hanói"],
  ["YE", "Yemen", "AS", 3, "Saná"], ["AD", "Andorra", "EU", 1, "Andorra la Vieja"], ["AL", "Albania", "EU", 1, "Tirana"], ["AT", "Austria", "EU", 1, "Viena"], ["BA", "Bosnia y Herzegovina", "EU", 1, "Sarajevo"],
  ["BE", "Bélgica", "EU", 1, "Bruselas"], ["BG", "Bulgaria", "EU", 1, "Sofía"], ["BY", "Bielorrusia", "EU", 1, "Minsk"], ["CH", "Suiza", "EU", 1, "Berna"], ["CY", "Chipre", "EU", 1, "Nicosia"],
  ["CZ", "Chequia", "EU", 1, "Praga"], ["DE", "Alemania", "EU", 1, "Berlín"], ["DK", "Dinamarca", "EU", 1, "Copenhague"], ["EE", "Estonia", "EU", 1, "Tallin"], ["ES", "España", "EU", 1, "Madrid"],
  ["FI", "Finlandia", "EU", 1, "Helsinki"], ["FR", "Francia", "EU", 1, "París"], ["GB", "Reino Unido", "EU", 1, "Londres"], ["GR", "Grecia", "EU", 1, "Atenas"], ["HR", "Croacia", "EU", 1, "Zagreb"],
  ["HU", "Hungría", "EU", 1, "Budapest"], ["IE", "Irlanda", "EU", 1, "Dublín"], ["IS", "Islandia", "EU", 1, "Reikiavik"], ["IT", "Italia", "EU", 1, "Roma"], ["LI", "Liechtenstein", "EU", 1, "Vaduz"],
  ["LT", "Lituania", "EU", 1, "Vilna"], ["LU", "Luxemburgo", "EU", 1, "Luxemburgo"], ["LV", "Letonia", "EU", 1, "Riga"], ["MC", "Mónaco", "EU", 1, "Mónaco"], ["MD", "Moldavia", "EU", 1, "Chisináu"],
  ["ME", "Montenegro", "EU", 1, "Podgorica"], ["MK", "Macedonia del Norte", "EU", 1, "Skopie"], ["MT", "Malta", "EU", 1, "La Valeta"], ["NL", "Países Bajos", "EU", 1, "Ámsterdam"], ["NO", "Noruega", "EU", 1, "Oslo"],
  ["PL", "Polonia", "EU", 1, "Varsovia"], ["PT", "Portugal", "EU", 1, "Lisboa"], ["RO", "Rumanía", "EU", 1, "Bucarest"], ["RS", "Serbia", "EU", 1, "Belgrado"], ["RU", "Rusia", "EU", 1, "Moscú"],
  ["SE", "Suecia", "EU", 1, "Estocolmo"], ["SI", "Eslovenia", "EU", 1, "Liubliana"], ["SK", "Eslovaquia", "EU", 1, "Bratislava"], ["SM", "San Marino", "EU", 1, "San Marino"], ["UA", "Ucrania", "EU", 1, "Kiev"],
  ["VA", "Ciudad del Vaticano", "EU", 1, "Ciudad del Vaticano"], ["AU", "Australia", "OC", 1, "Camberra"], ["FJ", "Fiyi", "OC", 3, "Suva"], ["FM", "Micronesia", "OC", 3, "Palikir", "Parece Paquirri"], ["KI", "Kiribati", "OC", 3, "Tarawa"],
  ["MH", "Islas Marshall", "OC", 3, "Majuro"], ["NR", "Nauru", "OC", 3, "Yaren"], ["NZ", "Nueva Zelanda", "OC", 1, "Wellington"], ["PG", "Papúa Nueva Guinea", "OC", 3, "Port Moresby"], ["PW", "Palaos", "OC", 3, "Ngerulmud"],
  ["SB", "Islas Salomón", "OC", 3, "Honiara"], ["TO", "Tonga", "OC", 3, "Nukualofa"], ["TV", "Tuvalu", "OC", 3, "Funafuti"], ["VU", "Vanuatu", "OC", 3, "Port Vila", "Se parece a Port Louis, pero es otra"], ["WS", "Samoa", "OC", 3, "Apia"],
];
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
