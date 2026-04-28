// ─── DATA ────────────────────────────────────────────────────────────────────
var BLUE="#19467D",BG="#EDEFF0";
var zoneColors={"Z1":"#4CAF50","Z1–Z2":"#8BC34A","Z1–Z3":"#FFC107","Z1–Z4":"#FF9800","Z1 + 4× Z4/Z5 kurz":"#FF5722","Z1 + 4× Z4/Z5":"#FF5722","Z0–Z1":"#81C784","Kraft":"#9C27B0","Kraft light":"#CE93D8","Prehab":"#E91E63","—":"#B0BEC5","RENNEN":"#FFD700"};
function typeColor(typ){if(!typ)return"#CFD8DC";if(typ==="Frei"||typ==="Rest")return"#CFD8DC";if(typ==="Kraft"||typ==="Prehab")return"#CE93D8";if(typ==="Rad"||typ==="Rad/Frei"||typ==="Rad/Lauf")return"#4DB6AC";if(typ==="Long Run")return"#EF5350";if(typ==="RACE")return"#FFD700";if(typ==="Intervall"||typ==="Hügel")return"#FF9800";if(typ==="Fahrtspiel")return"#FF9800";return"#90CAF9";}
var phaseColor={build:"#90CAF9",peak:"#EF5350",taper:"#FFA726",race:"#FFD700"};
var phaseLabel={build:"Aufbau",peak:"Peak",taper:"Taper",race:"Race"};

var trainingsplan=[
{datum:"2026-04-27",wt:"Mo",woche:1,typ:"Rad/Frei",einheit:"Frei oder lockeres Rad",dauer:"30–45 min",km:"—",zone:"Z1",zweck:"Entlastung/Blutfluss",notizen:"Nicht nachholen – nur abhaken!"},
{datum:"2026-04-28",wt:"Di",woche:1,typ:"Lauf",einheit:"Lockerer Lauf + Steigerungen",dauer:"45 min",km:"7–8 km",zone:"Z1 + 4× Z4/Z5 kurz",zweck:"Basis + neuromuskulär",notizen:"Flach/wellig; Protein danach einplanen"},
{datum:"2026-04-29",wt:"Mi",woche:1,typ:"Kraft",einheit:"Kraft/Prehab A",dauer:"35–45 min",km:"—",zone:"Kraft",zweck:"Gewebetoleranz",notizen:"Beine + Core; kein Muskelversagen"},
{datum:"2026-04-30",wt:"Do",woche:1,typ:"Lauf",einheit:"Lockerer Traillauf",dauer:"50 min",km:"7–8 km",zone:"Z1",zweck:"Aerobe Basis/Technik",notizen:"Bergauf gehen ist okay"},
{datum:"2026-05-01",wt:"Fr",woche:1,typ:"Frei",einheit:"Frei",dauer:"—",km:"—",zone:"—",zweck:"Erholung",notizen:"Nur spazieren/Mobilität"},
{datum:"2026-05-02",wt:"Sa",woche:1,typ:"Lauf",einheit:"Traillauf locker",dauer:"75 min",km:"11–13 km",zone:"Z1–Z2",zweck:"Long-Run-Einstieg",notizen:"Ab ca. 60 min optional erste kleine CHO-Gabe"},
{datum:"2026-05-03",wt:"So",woche:1,typ:"Rad",einheit:"Lockeres Rad",dauer:"60 min",km:"—",zone:"Z1",zweck:"Aktive Regeneration",notizen:"Hohe Trittfrequenz, locker"},
{datum:"2026-05-04",wt:"Mo",woche:2,typ:"Frei",einheit:"Frei",dauer:"—",km:"—",zone:"—",zweck:"Erholung",notizen:"Schlaf priorisieren"},
{datum:"2026-05-05",wt:"Di",woche:2,typ:"Lauf",einheit:"Lockerer Lauf",dauer:"50 min",km:"8 km",zone:"Z1",zweck:"Basis",notizen:"Ruhiger Schritt, keine Pace-Jagd"},
{datum:"2026-05-06",wt:"Mi",woche:2,typ:"Kraft",einheit:"Kraft moderat",dauer:"40–45 min",km:"—",zone:"Kraft",zweck:"Grundkraft Ganzkörper",notizen:"Fokus Beine"},
{datum:"2026-05-07",wt:"Do",woche:2,typ:"Hügel",einheit:"Hügel/Fahrtspiel 6×2 min bergauf",dauer:"60 min",km:"8–9 km",zone:"Z1–Z4",zweck:"VO2/Bergkraft",notizen:"15 min ein, locker runter, 10 min aus"},
{datum:"2026-05-08",wt:"Fr",woche:2,typ:"Lauf",einheit:"Sehr lockerer Lauf oder frei",dauer:"30 min",km:"4–5 km",zone:"Z1",zweck:"Entlastung",notizen:"Nur wenn das Knie ruhig bleibt"},
{datum:"2026-05-09",wt:"Sa",woche:2,typ:"Long Run",einheit:"Traillauf",dauer:"90 min",km:"14–15 km",zone:"Z1–Z2",zweck:"Langer Lauf Basis",notizen:"Locker; ab ca. 75 min 40–50 g CHO/h testen"},
{datum:"2026-05-10",wt:"So",woche:2,typ:"Rad",einheit:"Lockeres Rad",dauer:"75 min",km:"—",zone:"Z1",zweck:"Regeneration",notizen:"Lockerer Tritt"},
{datum:"2026-05-11",wt:"Mo",woche:3,typ:"Rad",einheit:"Lockeres Rad",dauer:"40–45 min",km:"—",zone:"Z1",zweck:"Erholung",notizen:"Sanfter Wochenstart"},
{datum:"2026-05-12",wt:"Di",woche:3,typ:"Lauf",einheit:"Lockerer Lauf",dauer:"40 min",km:"6–7 km",zone:"Z1",zweck:"Basis",notizen:"Weicher Untergrund bevorzugt"},
{datum:"2026-05-13",wt:"Mi",woche:3,typ:"Prehab",einheit:"Prehab",dauer:"25–35 min",km:"—",zone:"Prehab",zweck:"Knie/Sehne/Hüfte",notizen:"Wall Sits, Spanish Squats, Glute Bridges"},
{datum:"2026-05-14",wt:"Do",woche:3,typ:"Lauf",einheit:"Lockerer Lauf",dauer:"45 min",km:"7 km",zone:"Z1",zweck:"Basis",notizen:"Flach bis wellig"},
{datum:"2026-05-15",wt:"Fr",woche:3,typ:"Frei",einheit:"Frei",dauer:"—",km:"—",zone:"—",zweck:"Erholung",notizen:"Kein Nachholen"},
{datum:"2026-05-16",wt:"Sa",woche:3,typ:"Long Run",einheit:"Long Run Trail 30 km",dauer:"4:00–4:45 h",km:"30 km",zone:"Z1–Z2",zweck:"Durability + Ernährung + Höhenmeter",notizen:"Ideal 900–1400 hm; 60–70 g CHO/h; 500–700 ml/h; Weste testen; Downhills kontrolliert"},
{datum:"2026-05-17",wt:"So",woche:3,typ:"Rad/Frei",einheit:"Frei oder lockeres Rad",dauer:"0–40 min",km:"—",zone:"Z1",zweck:"Regeneration",notizen:"Nur wenn Knie ruhig und Beine okay"},
{datum:"2026-05-18",wt:"Mo",woche:4,typ:"Frei",einheit:"Frei",dauer:"—",km:"—",zone:"—",zweck:"Erholung",notizen:"Schlaf + Essen priorisieren"},
{datum:"2026-05-19",wt:"Di",woche:4,typ:"Fahrtspiel",einheit:"Fahrtspiel im Gelände",dauer:"60 min",km:"9–10 km",zone:"Z1–Z3",zweck:"Tempo/Trailrhythmus",notizen:"20 min ein, 6×3 min zügig / 2 min locker, 10 min aus"},
{datum:"2026-05-20",wt:"Mi",woche:4,typ:"Kraft",einheit:"Kraft moderat",dauer:"35–45 min",km:"—",zone:"Kraft",zweck:"Beine + Core",notizen:"Last leicht steigern, kein Muskelkater erzwingen"},
{datum:"2026-05-21",wt:"Do",woche:4,typ:"Lauf",einheit:"Lockerer Lauf",dauer:"60 min",km:"9–10 km",zone:"Z1",zweck:"Basis",notizen:"Gleichmäßig, entspannt"},
{datum:"2026-05-22",wt:"Fr",woche:4,typ:"Rad",einheit:"Lockeres Rad",dauer:"60 min",km:"—",zone:"Z1",zweck:"Aktive Erholung",notizen:"Sehr locker"},
{datum:"2026-05-23",wt:"Sa",woche:4,typ:"Long Run",einheit:"Long Run Trail 32 km",dauer:"4:15–5:00 h",km:"32 km",zone:"Z1–Z2",zweck:"Durability + Fueling",notizen:"Ideal 1000–1500 hm; 65–75 g CHO/h; 1–2 Softflasks; Verpflegung aktiv testen"},
{datum:"2026-05-24",wt:"So",woche:4,typ:"Lauf",einheit:"Sehr lockerer Lauf",dauer:"45 min",km:"6–7 km",zone:"Z1",zweck:"Regeneration",notizen:"Weich, keine harten Downhills"},
{datum:"2026-05-25",wt:"Mo",woche:5,typ:"Frei",einheit:"Frei",dauer:"—",km:"—",zone:"—",zweck:"Erholung",notizen:"Nichts nachholen"},
{datum:"2026-05-26",wt:"Di",woche:5,typ:"Intervall",einheit:"Intervall 5×4 min zügig",dauer:"70 min",km:"10–11 km",zone:"Z1–Z4",zweck:"Schwelle/VO2",notizen:"15–20 min ein, 5×4 min zügig, 3 min locker, auslaufen"},
{datum:"2026-05-27",wt:"Mi",woche:5,typ:"Kraft",einheit:"Kraft moderat",dauer:"35–40 min",km:"—",zone:"Kraft",zweck:"Stützkraft",notizen:"Saubere Technik vor Last"},
{datum:"2026-05-28",wt:"Do",woche:5,typ:"Lauf",einheit:"Lockerer Lauf",dauer:"55 min",km:"8–9 km",zone:"Z1",zweck:"Basis",notizen:"Flach/wellig"},
{datum:"2026-05-29",wt:"Fr",woche:5,typ:"Frei",einheit:"Frei",dauer:"—",km:"—",zone:"—",zweck:"Erholung",notizen:"Beine erholen lassen"},
{datum:"2026-05-30",wt:"Sa",woche:5,typ:"Long Run",einheit:"Long Run Trail 35 km",dauer:"4:45–5:30 h",km:"35 km",zone:"Z1–Z2",zweck:"Spezifischer Long Run",notizen:"Ideal 1200–1700 hm; 70–80 g CHO/h; Downhills kontrolliert; Race-Socken/Anti-Chafe testen"},
{datum:"2026-05-31",wt:"So",woche:5,typ:"Rad",einheit:"Lockeres Rad",dauer:"90 min",km:"—",zone:"Z1",zweck:"Regeneration",notizen:"Nur locker drehen"},
{datum:"2026-06-01",wt:"Mo",woche:6,typ:"Rad",einheit:"Lockeres Rad",dauer:"60 min",km:"—",zone:"Z1",zweck:"Aktive Erholung",notizen:"Kein Druck aufs Pedal"},
{datum:"2026-06-02",wt:"Di",woche:6,typ:"Hügel",einheit:"Hügelintervalle 6×4 min",dauer:"75–80 min",km:"10–11 km",zone:"Z1–Z4",zweck:"Bergkraft/VO2",notizen:"20 min ein, 6×4 min uphill, locker zurück, 15 min aus"},
{datum:"2026-06-03",wt:"Mi",woche:6,typ:"Prehab",einheit:"Prehab",dauer:"25–35 min",km:"—",zone:"Prehab",zweck:"Knie/Glute Med/Core",notizen:"Kurze, saubere Sätze"},
{datum:"2026-06-04",wt:"Do",woche:6,typ:"Lauf",einheit:"Lockerer Lauf",dauer:"60 min",km:"9–10 km",zone:"Z1",zweck:"Basis",notizen:"Locker bleiben"},
{datum:"2026-06-05",wt:"Fr",woche:6,typ:"Frei",einheit:"Frei",dauer:"—",km:"—",zone:"—",zweck:"Erholung",notizen:"Energie aufs Wochenende"},
{datum:"2026-06-06",wt:"Sa",woche:6,typ:"Long Run",einheit:"Peak-Long-Run Trail 35 km ⭐",dauer:"5:00–5:45 h",km:"35 km",zone:"Z1–Z2",zweck:"Peak-Durability / Race Rehearsal",notizen:"Ideal 1400–2000 hm; 70–90 g CHO/h; volle Ausrüstung simulieren; Stöcke nur falls geplant"},
{datum:"2026-06-07",wt:"So",woche:6,typ:"Rad/Lauf",einheit:"Sehr lockerer Lauf oder Rad",dauer:"50/75 min",km:"—",zone:"Z1",zweck:"Entlastung",notizen:"Lauf nur bei schmerzfreiem Knie"},
{datum:"2026-06-08",wt:"Mo",woche:7,typ:"Frei",einheit:"Frei",dauer:"—",km:"—",zone:"—",zweck:"Erholung",notizen:"Beginn Taper 🏳"},
{datum:"2026-06-09",wt:"Di",woche:7,typ:"Lauf",einheit:"Lockerer Lauf",dauer:"50 min",km:"8 km",zone:"Z1",zweck:"Taper-Basis",notizen:"Leicht, frisch"},
{datum:"2026-06-10",wt:"Mi",woche:7,typ:"Kraft",einheit:"Kraft light",dauer:"25–30 min",km:"—",zone:"Kraft light",zweck:"Erhalt/Ansteuerung",notizen:"Nur 2 Sätze, keine harten Exzentrik-Reize"},
{datum:"2026-06-11",wt:"Do",woche:7,typ:"Fahrtspiel",einheit:"Kurzes Fahrtspiel",dauer:"45–55 min",km:"8–9 km",zone:"Z1–Z3",zweck:"Frische/Tempo-Gefühl",notizen:"Z.B. 8×1 min zügig mit 2 min locker"},
{datum:"2026-06-12",wt:"Fr",woche:7,typ:"Rad",einheit:"Lockeres Rad",dauer:"60–75 min",km:"—",zone:"Z1",zweck:"Regeneration",notizen:"Optional, nur wenn es gut tut"},
{datum:"2026-06-13",wt:"Sa",woche:7,typ:"Long Run",einheit:"Letzter langer Traillauf 30 km",dauer:"4:00–4:30 h",km:"30 km",zone:"Z1–Z2",zweck:"Mentale Sicherheit + letzter Fueling-Check",notizen:"Ideal 700–1200 hm; konservativ; keine aggressiven Downhills. Alt: 24–26 km falls müde"},
{datum:"2026-06-14",wt:"So",woche:7,typ:"Frei",einheit:"Frei oder sehr lockerer Lauf",dauer:"0–30 min",km:"0–5 km",zone:"Z1",zweck:"Entlastung",notizen:"Nur wenn frisch"},
{datum:"2026-06-15",wt:"Mo",woche:8,typ:"Frei",einheit:"Frei",dauer:"—",km:"—",zone:"—",zweck:"Taper/Frische",notizen:"Keine Nachhol-Einheiten"},
{datum:"2026-06-16",wt:"Di",woche:8,typ:"Lauf",einheit:"Lockerer Lauf + kurze Steigerungen",dauer:"40 min",km:"6–7 km",zone:"Z1 + 4× Z4/Z5 kurz",zweck:"Spannung halten",notizen:"Locker bleiben, nicht ermüden"},
{datum:"2026-06-17",wt:"Mi",woche:8,typ:"Prehab",einheit:"Sehr leichtes Prehab",dauer:"15–20 min",km:"—",zone:"Prehab",zweck:"Aktivierung",notizen:"Kurze Wall Sits, Core, Bandarbeit"},
{datum:"2026-06-18",wt:"Do",woche:8,typ:"Lauf",einheit:"Sehr lockerer Lauf",dauer:"30–35 min",km:"4–5 km",zone:"Z1",zweck:"Locker bleiben",notizen:"Ein paar Schritte im Rennschuh"},
{datum:"2026-06-19",wt:"Fr",woche:8,typ:"Frei",einheit:"Frei",dauer:"—",km:"—",zone:"—",zweck:"Carboloading + Anreise",notizen:"Pflichtausrüstung, Startlogistik, Verpflegung vorbereiten"},
{datum:"2026-06-20",wt:"Sa",woche:8,typ:"RACE",einheit:"🏆 RACE DAY – ZUT 68 km",dauer:"individuell",km:"68–69 km",zone:"Z1–Z2",zweck:"RENNEN",notizen:"Start 09:00 Uhr. 60–75 g CHO/h konservativ oder 70–90 g/h trainiert. Trinken nach Schweißrate!"},
{datum:"2026-06-21",wt:"So",woche:8,typ:"Frei",einheit:"Erholung & Spazieren",dauer:"20–40 min",km:"—",zone:"Z0–Z1",zweck:"Recovery",notizen:"Essen, trinken, Beine bewegen – kein Pflicht-Jog"}
];

var wochenInfo=[
{woche:1,fokus:"Einstieg",km:27,time:"4:30–5:15 h",longRun:"11–13 km",phase:"build"},
{woche:2,fokus:"Basis + Hügel",km:34,time:"5:20–5:50 h",longRun:"14–15 km",phase:"build"},
{woche:3,fokus:"Erster 30er",km:44,time:"6:05–7:00 h",longRun:"30 km",phase:"build"},
{woche:4,fokus:"32 km + Fahrtspiel",km:58,time:"7:00–7:50 h",longRun:"32 km",phase:"peak"},
{woche:5,fokus:"35 km + 5×4 min",km:54,time:"7:55–8:55 h",longRun:"35 km",phase:"peak"},
{woche:6,fokus:"Peak-Woche ⭐",km:59,time:"8:10–9:55 h",longRun:"35 km",phase:"peak"},
{woche:7,fokus:"Taper einleiten",km:45,time:"6:55–7:45 h",longRun:"30 km",phase:"taper"},
{woche:8,fokus:"Rennwoche 🏆",km:11,time:"1:25–1:35 h",longRun:"—",phase:"race"}
];

var zonesData=[
{zone:"Z1",gefuehl:"Sehr locker, plauderbar",einsatz:"Regeneration, Easy Runs, lockeres Rad",farbe:"#4CAF50"},
{zone:"Z2",gefuehl:"Locker bis moderat, stabil",einsatz:"Long Runs, ausgedehnte aerobe Arbeit",farbe:"#8BC34A"},
{zone:"Z3",gefuehl:"Zügig kontrolliert",einsatz:"Fahrtspiel, obere Aerobik, Schwelle light",farbe:"#FFC107"},
{zone:"Z4",gefuehl:"Hart, aber kontrolliert",einsatz:"Hügelintervalle, 4-Minuten-Intervalle",farbe:"#FF9800"},
{zone:"Z5",gefuehl:"Sehr kurz und schnell",einsatz:"Steigerungen, neuromuskuläre Reize",farbe:"#F44336"}
];

var kraftPlan=[
{block:"Kraft A",uebung:"Bulgarian Split Squat / Goblet Split Squat",saetze:"3×6–8/Seite",frequenz:"1×/Wo (Wo1–6)",progression:"Last langsam steigern; Wo7: 2×5–6; Wo8 entfällt"},
{block:"Kraft A",uebung:"Romanian Deadlift",saetze:"3×6–8",frequenz:"1×/Wo (Wo1–6)",progression:"Sauber, kontrolliert, kein Grinding"},
{block:"Kraft A",uebung:"Step-up (kniehoch)",saetze:"3×8/Seite",frequenz:"1×/Wo (Wo1–6)",progression:"Langsame exzentrische Phase"},
{block:"Kraft A",uebung:"Stehende Wadenheben",saetze:"3×10–12",frequenz:"1–2×/Wo",progression:"Oben 1 s halten"},
{block:"Kraft A",uebung:"Gebeugtes Wadenheben/Soleus",saetze:"3×12–15",frequenz:"1–2×/Wo",progression:"Wichtig für Downhills und Hiking"},
{block:"Prehab B",uebung:"Spanish Squat",saetze:"4×30–45 s",frequenz:"1–2×/Wo",progression:"Isometrisch, schmerzarm"},
{block:"Prehab B",uebung:"Wall Sit",saetze:"3×30–45 s",frequenz:"1×/Wo",progression:"Nur bis moderates Brennen"},
{block:"Prehab B",uebung:"Glute Bridge / Hip Thrust",saetze:"3×10–12",frequenz:"1×/Wo",progression:"Kurze Pause oben"},
{block:"Prehab B",uebung:"Lateral Band Walk",saetze:"2–3×12–15 Schritte",frequenz:"1×/Wo",progression:"Kontrolliert"},
{block:"Prehab B",uebung:"Side Plank / Pallof Press",saetze:"2–3×30–45 s",frequenz:"1×/Wo",progression:"Rumpfspannung"},
{block:"Prehab B",uebung:"Step-down klein",saetze:"2–3×6–8/Seite",frequenz:"1×/Wo",progression:"Saubere Knieachse, nicht tief erzwingen"}
];

var ernaehrungData=[
{zeitpunkt:"4 h vor Belastung",empfehlung:"5–7 mL Flüssigkeit/kg; bei dunklem Urin 2 h vorher 3–5 mL/kg zusätzlich"},
{zeitpunkt:"2–3 h vor Long Run (>60 min)",empfehlung:"1–4 g KH/kg – z.B. Toast/Reis/Porridge/Banane; nach Verträglichkeit"},
{zeitpunkt:"Belastung 1–2,5 h",empfehlung:"30–60 g KH/h – für kürzere Long Runs in Wo 1–2"},
{zeitpunkt:"Belastung ab 2,5–3 h / Ultra",empfehlung:"Bis 90 g KH/h mit kombinierten KH (Glucose + Fructose)"},
{zeitpunkt:"Long Runs Wo 3–6",empfehlung:"Progressiv Richtung 60–90 g KH/h je nach Darmtoleranz"},
{zeitpunkt:"Flüssigkeit während langer Belastung",empfehlung:"Startpunkt 0,4–0,8 L/h; bei 3–6 h oft 300–600 mL/h nach Durst"},
{zeitpunkt:"Sportgetränk bei >1,5 h",empfehlung:"4–8 % KH und 400–1100 mg Natrium/L"},
{zeitpunkt:"Schnelle Regeneration (erste 2–4 h)",empfehlung:"1–1,2 g KH/kg/h + Protein"},
{zeitpunkt:"36–48 h vor Rennen",empfehlung:"10–12 g KH/kg/Tag Carboloading – ballaststoffarme KH; Umfang stark reduzieren"},
{zeitpunkt:"Protein täglich",empfehlung:"1,2–2,0 g/kg/Tag – auf 3–4 Mahlzeiten verteilt; besonders an Long-Run + Kraft-Tagen"}
];

var raceDayData=[
{phase:"Vor dem Shuttle / Frühstück",empfehlung:"1–3 g KH/kg, wenig Ballaststoffe/Fett, 400–600 mL trinken"},
{phase:"30–60 min vor Start",empfehlung:"Kleiner KH-Top-up, falls gut verträglich"},
{phase:"Erste 2 Rennstunden",empfehlung:"Konservativ: 60–70 g KH/h, kleine Portionen alle 10–20 min"},
{phase:"Ab Stunde 3 bis Ziel",empfehlung:"Stabile Energie: 70–90 g KH/h (wenn geübt), sonst 60–75 g/h"},
{phase:"Flüssigkeit",empfehlung:"450–750 mL/h je nach Wetter und Schweißrate – nicht übertrinken!"},
{phase:"Natrium",empfehlung:"300–600 mg/h; bei salzigem Schweiß/Hitze höher ansetzen"},
{phase:"Produktmix",empfehlung:"Mischung aus Drink, Gel, festen Portionen – nur getestete Produkte!"}
];

var TABS=["📊 Übersicht","📅 Trainingsplan","🥗 Ernährung","💪 Kraft & Prehab","🎯 Zonen","♻️ Regeneration","🧮 Fueling-Rechner"];
