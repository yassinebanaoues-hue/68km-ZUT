const {useState}=React;
const {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,Cell}=Recharts;

// ─── CSV Export ──────────────────────────────────────────────────────────────
function downloadCSV(){
  const h=["Datum","Wochentag","Woche","Typ","Einheit","Dauer","Kilometer","Zone","Zweck","Notizen"];
  const rows=trainingsplan.map(t=>[t.datum,t.wt,t.woche,t.typ,'"'+t.einheit.replace(/"/g,'""')+'"',t.dauer,t.km,t.zone,'"'+t.zweck.replace(/"/g,'""')+'"','"'+t.notizen.replace(/"/g,'""')+'"']);
  const csv=[h.join(";"),...rows.map(r=>r.join(";"))].join("\n");
  const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="ZUT68_Trainingsplan_2026.csv";a.click();URL.revokeObjectURL(url);
}

// ─── Print / PDF ─────────────────────────────────────────────────────────────
function handlePrint(){
  const planRows=trainingsplan.map((t,i)=>'<tr style="background:'+(i%2===0?'#f5f7fa':'white')+'"><td>'+t.datum+'</td><td>'+t.wt+'</td><td style="text-align:center">'+t.woche+'</td><td><span style="background:'+typeColor(t.typ)+';color:'+(t.typ==='RACE'?'#333':'white')+';padding:1px 5px;border-radius:4px;font-size:8px">'+t.typ+'</span></td><td><strong>'+t.einheit+'</strong></td><td>'+t.dauer+'</td><td style="text-align:center">'+t.km+'</td><td style="color:'+(zoneColors[t.zone]||'#555')+';font-weight:600">'+t.zone+'</td><td>'+t.zweck+'</td><td style="font-size:8px;color:#555">'+t.notizen+'</td></tr>').join("");
  const woRows=wochenInfo.map((w,i)=>'<tr style="background:'+(i%2===0?'#f5f7fa':'white')+'"><td><strong>Woche '+w.woche+'</strong></td><td>'+w.fokus+'</td><td style="text-align:center;font-weight:700">'+w.km+'</td><td style="text-align:center">'+w.time+'</td><td style="text-align:center">'+w.longRun+'</td><td style="text-align:center"><span style="background:'+phaseColor[w.phase]+';color:'+(w.phase==='race'?'#333':'white')+';padding:1px 6px;border-radius:4px;font-size:8px">'+phaseLabel[w.phase]+'</span></td></tr>').join("");
  const html='<!DOCTYPE html><html><head><meta charset="UTF-8"><title>ZUT 68</title><style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;font-size:9.5px;color:#222;padding:12px}.hdr{background:#19467D;color:white;padding:12px 16px;border-radius:6px;margin-bottom:12px}.hdr h1{font-size:18px;font-weight:900}.hdr p{font-size:10px;opacity:.8;margin-top:3px}h2{color:#19467D;font-size:12px;font-weight:700;margin:10px 0 5px;border-left:3px solid #19467D;padding-left:6px}table{width:100%;border-collapse:collapse;margin-bottom:10px;font-size:8.5px}th{background:#19467D;color:white;padding:4px 5px;text-align:left;font-weight:700}td{padding:3px 5px;border-bottom:1px solid #e0e0e0;vertical-align:top}@media print{body{padding:6px}}</style></head><body><div class="hdr"><h1>ZUT 68 – Zugspitz Ultratrail 2026</h1><p>8-Wochen-Trainingsplan · 68–69 km · 3140 hm+ · 20. Juni 2026</p></div><h2>Wochensummen</h2><table><tr><th>Woche</th><th>Fokus</th><th>km</th><th>Zeit</th><th>Long Run</th><th>Phase</th></tr>'+woRows+'</table><h2>Trainingsplan</h2><table><tr><th>Datum</th><th>Tag</th><th>Wo</th><th>Typ</th><th>Einheit</th><th>Dauer</th><th>km</th><th>Zone</th><th>Zweck</th><th>Notizen</th></tr>'+planRows+'</table><script>window.onload=function(){window.print()}<\/script></body></html>';
  const w=window.open('','_blank','width=1000,height=750');if(w){w.document.write(html);w.document.close();}
}

// ─── Components ──────────────────────────────────────────────────────────────
function Countdown(){
  const race=new Date("2026-06-20T09:00:00");const now=new Date();const diff=race-now;
  const days=Math.max(0,Math.floor(diff/(1000*60*60*24)));const hours=Math.max(0,Math.floor((diff%(1000*60*60*24))/(1000*60*60)));
  return React.createElement("div",{className:"flex gap-3 justify-center flex-wrap my-3"},
    [{val:days,label:"Tage"},{val:hours,label:"Stunden"}].map(function(o){
      return React.createElement("div",{key:o.label,className:"flex flex-col items-center rounded-xl px-5 py-3 text-white",style:{background:"rgba(255,255,255,0.15)"}},
        React.createElement("span",{className:"text-3xl font-black"},o.val),
        React.createElement("span",{className:"text-xs uppercase tracking-widest opacity-80"},o.label));
    }),
    React.createElement("div",{className:"flex flex-col items-center rounded-xl px-5 py-3",style:{background:"#c8960a"}},
      React.createElement("span",{className:"text-2xl"},"🏆"),
      React.createElement("span",{className:"text-xs uppercase tracking-widest text-white"},"Race Day"))
  );
}

function VolumeChart(){
  const data=wochenInfo.map(function(w){return{name:"Wo "+w.woche,km:w.km,phase:w.phase,fokus:w.fokus};});
  return React.createElement("div",{className:"rounded-2xl p-4 bg-white"},
    React.createElement("h3",{className:"font-bold text-base mb-3",style:{color:BLUE}},"📈 Volumenprogression (Lauf-km)"),
    React.createElement(ResponsiveContainer,{width:"100%",height:200},
      React.createElement(BarChart,{data:data,margin:{top:5,right:5,left:-15,bottom:0}},
        React.createElement(XAxis,{dataKey:"name",tick:{fontSize:11}}),
        React.createElement(YAxis,{tick:{fontSize:11},unit:" km"}),
        React.createElement(Tooltip,{formatter:function(v,_,p){return[v+" km",p.payload.fokus];},contentStyle:{borderRadius:8,border:"1px solid "+BLUE,fontSize:12}}),
        React.createElement(Bar,{dataKey:"km",radius:[5,5,0,0]},data.map(function(e,i){return React.createElement(Cell,{key:i,fill:phaseColor[e.phase]});}))
      )
    ),
    React.createElement("div",{className:"flex gap-4 justify-center flex-wrap mt-2 text-xs"},
      [["Aufbau","#90CAF9"],["Peak","#EF5350"],["Taper","#FFA726"],["Race","#FFD700"]].map(function(arr){
        return React.createElement("span",{key:arr[0],className:"flex items-center gap-1"},
          React.createElement("span",{className:"inline-block w-3 h-3 rounded",style:{background:arr[1]}}),arr[0]);
      })
    )
  );
}

function WochenTabelle(){
  return React.createElement("div",{className:"rounded-2xl overflow-hidden bg-white"},
    React.createElement("table",{className:"w-full text-sm"},
      React.createElement("thead",null,
        React.createElement("tr",{style:{background:BLUE,color:"white"}},
          ["Woche","Fokus","Lauf-km","Gesamtzeit","Long Run","Phase"].map(function(h){return React.createElement("th",{key:h,className:"p-3 text-left"},h);}))),
      React.createElement("tbody",null,
        wochenInfo.map(function(w,i){return React.createElement("tr",{key:w.woche,style:{background:i%2===0?BG:"white"}},
          React.createElement("td",{className:"p-3 font-bold",style:{color:BLUE}},"Woche "+w.woche),
          React.createElement("td",{className:"p-3"},w.fokus),
          React.createElement("td",{className:"p-3 text-center font-semibold"},w.km),
          React.createElement("td",{className:"p-3 text-center"},w.time),
          React.createElement("td",{className:"p-3 text-center"},w.longRun),
          React.createElement("td",{className:"p-3 text-center"},
            React.createElement("span",{className:"px-2 py-1 rounded-full text-xs font-bold",style:{background:phaseColor[w.phase],color:w.phase==="race"?"#333":"white"}},phaseLabel[w.phase])));
        })
      )
    )
  );
}

function DayCard(props){
  var tag=props.tag,onClick=props.onClick;
  var tc=typeColor(tag.typ);var isRace=tag.typ==="RACE";
  return React.createElement("div",{className:"rounded-xl p-3 cursor-pointer hover:shadow-lg transition-all border-2",style:{background:isRace?"#FFF9C4":"white",borderColor:isRace?"#FFD700":tc},onClick:function(){onClick(tag);}},
    React.createElement("div",{className:"flex justify-between items-center mb-1"},
      React.createElement("span",{className:"font-bold text-xs",style:{color:BLUE}},tag.datum.slice(5)+" "+tag.wt),
      React.createElement("span",{className:"text-xs px-2 py-0.5 rounded-full font-semibold",style:{background:tc,color:isRace?"#333":"white"}},tag.typ)),
    React.createElement("div",{className:"font-semibold text-sm mt-1",style:{color:isRace?"#c8960a":"#222"}},tag.einheit),
    React.createElement("div",{className:"text-xs text-gray-500 mt-1"},tag.dauer+(tag.km!=="—"?" · "+tag.km:"")),
    React.createElement("div",{className:"text-xs mt-1 font-medium",style:{color:zoneColors[tag.zone]||"#888"}},tag.zone!=="—"?"⚡ "+tag.zone:"😴 Pause")
  );
}

function Modal(props){
  var tag=props.tag,onClose=props.onClose;if(!tag)return null;var tc=typeColor(tag.typ);
  return React.createElement("div",{className:"fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",onClick:onClose},
    React.createElement("div",{className:"rounded-2xl p-6 max-w-lg w-full shadow-2xl bg-white",onClick:function(e){e.stopPropagation();}},
      React.createElement("div",{className:"flex justify-between items-start mb-4"},
        React.createElement("div",null,
          React.createElement("div",{className:"text-sm font-semibold",style:{color:BLUE}},tag.datum+" – "+tag.wt+" · Woche "+tag.woche),
          React.createElement("div",{className:"text-xl font-bold mt-1"},tag.einheit)),
        React.createElement("button",{className:"text-gray-400 hover:text-gray-700 text-2xl ml-4",onClick:onClose},"×")),
      React.createElement("div",{className:"grid grid-cols-2 gap-3 text-sm mb-4"},
        [["Dauer",tag.dauer],["Volumen",tag.km],["Zone",tag.zone,"zone"],["Typ",tag.typ,"typ"]].map(function(arr){
          return React.createElement("div",{key:arr[0],className:"rounded-lg p-3",style:{background:BG}},
            React.createElement("div",{className:"text-xs text-gray-500 uppercase font-bold"},arr[0]),
            React.createElement("div",{className:"font-semibold mt-1",style:arr[2]==="zone"?{color:zoneColors[arr[1]]||"#444"}:{}},
              arr[2]==="typ"?React.createElement("span",{className:"px-2 py-0.5 rounded-full text-white text-xs",style:{background:tc,color:tag.typ==="RACE"?"#333":"white"}},arr[1]):arr[1]));
        })),
      React.createElement("div",{className:"rounded-lg p-3 mb-3",style:{background:BG}},
        React.createElement("div",{className:"text-xs text-gray-500 uppercase font-bold mb-1"},"Zweck"),
        React.createElement("div",{className:"font-semibold"},tag.zweck)),
      React.createElement("div",{className:"rounded-lg p-3",style:{background:"#FFF3E0",border:"1px solid #FF9800"}},
        React.createElement("div",{className:"text-xs font-bold mb-1",style:{color:"#E65100"}},"📝 Notizen"),
        React.createElement("div",{className:"text-sm"},tag.notizen))
    )
  );
}

function TrainingsplanView(){
  const[sel,setSel]=useState(null);const[selTag,setSelTag]=useState(null);
  const wochen=[1,2,3,4,5,6,7,8];
  const filtered=trainingsplan.filter(function(t){return sel===null||t.woche===sel;});
  const grouped={};wochen.forEach(function(w){grouped[w]=filtered.filter(function(t){return t.woche===w;});});
  return React.createElement("div",null,
    React.createElement(Modal,{tag:selTag,onClose:function(){setSelTag(null);}}),
    React.createElement("div",{className:"flex flex-wrap gap-2 mb-4"},
      React.createElement("button",{className:"px-4 py-2 rounded-full text-sm font-semibold",style:{background:sel===null?BLUE:BG,color:sel===null?"white":BLUE},onClick:function(){setSel(null);}},"Alle Wochen"),
      wochen.map(function(w){return React.createElement("button",{key:w,className:"px-4 py-2 rounded-full text-sm font-semibold",style:{background:sel===w?BLUE:BG,color:sel===w?"white":BLUE},onClick:function(){setSel(w);}},"Wo "+w);})
    ),
    wochen.map(function(w){
      var days=grouped[w];if(!days||days.length===0)return null;var wi=wochenInfo[w-1];
      return React.createElement("div",{key:w,className:"mb-6"},
        React.createElement("div",{className:"flex items-center gap-3 mb-3"},
          React.createElement("div",{className:"h-1 w-8 rounded",style:{background:phaseColor[wi.phase]}}),
          React.createElement("h3",{className:"font-bold text-base",style:{color:BLUE}},"Woche "+w+" – "+wi.fokus),
          React.createElement("span",{className:"text-xs text-gray-500"},wi.km+" km · "+wi.time)),
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(195px,1fr))",gap:"8px"}},
          days.map(function(tag){return React.createElement(DayCard,{key:tag.datum,tag:tag,onClick:setSelTag});}))
      );
    })
  );
}

function Ernaehrung(){
  return React.createElement("div",{className:"space-y-5"},
    React.createElement("div",{className:"rounded-2xl overflow-hidden bg-white"},
      React.createElement("div",{className:"p-4",style:{background:BLUE}},
        React.createElement("h3",{className:"font-bold text-white text-lg"},"🥗 Fueling-Strategie – Training")),
      React.createElement("table",{className:"w-full text-sm"},
        React.createElement("thead",null,React.createElement("tr",{style:{background:BG}},
          React.createElement("th",{className:"p-3 text-left",style:{color:BLUE}},"Zeitpunkt"),
          React.createElement("th",{className:"p-3 text-left",style:{color:BLUE}},"Empfehlung"))),
        React.createElement("tbody",null,ernaehrungData.map(function(e,i){
          return React.createElement("tr",{key:i,style:{background:i%2===0?"white":BG}},
            React.createElement("td",{className:"p-3 font-semibold w-2/5"},e.zeitpunkt),
            React.createElement("td",{className:"p-3"},e.empfehlung));
        })))),
    React.createElement("div",{className:"rounded-2xl overflow-hidden bg-white"},
      React.createElement("div",{className:"p-4",style:{background:"#c8960a"}},
        React.createElement("h3",{className:"font-bold text-white text-lg"},"🏆 Race Day – Ernährungsplan (ZUT 68 km)")),
      React.createElement("table",{className:"w-full text-sm"},
        React.createElement("thead",null,React.createElement("tr",{style:{background:BG}},
          React.createElement("th",{className:"p-3 text-left",style:{color:BLUE}},"Rennphase"),
          React.createElement("th",{className:"p-3 text-left",style:{color:BLUE}},"Empfehlung"))),
        React.createElement("tbody",null,raceDayData.map(function(r,i){
          return React.createElement("tr",{key:i,style:{background:i%2===0?"#FFF9C4":"white"}},
            React.createElement("td",{className:"p-3 font-semibold w-2/5"},r.phase),
            React.createElement("td",{className:"p-3"},r.empfehlung));
        })))),
    React.createElement("div",{className:"rounded-2xl p-5",style:{background:"#E3F2FD",border:"2px solid "+BLUE}},
      React.createElement("h4",{className:"font-bold mb-3",style:{color:BLUE}},"💡 Goldene Regeln"),
      React.createElement("div",{className:"grid gap-2 text-sm",style:{gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))"}},
        ["Nur im Training getestete Produkte am Renntag!","Darmtoleranz ab Woche 3 progressiv aufbauen","Schweißraten-Test in heißen Einheiten durchführen","Protein täglich: 1,2–2,0 g/kg/Tag auf 3–4 Mahlzeiten","Carboloading: 36–48 h vor Rennen mit 10–12 g KH/kg/Tag","Nicht übertrinken! Trinken nach Durst und Schweißrate"].map(function(r,i){
          return React.createElement("div",{key:i,className:"flex gap-2 items-start"},
            React.createElement("span",null,i<5?"✅":"⚠️"),React.createElement("span",null,r));
        })))
  );
}

function KraftPrehab(){
  return React.createElement("div",{className:"space-y-4"},
    React.createElement("div",{className:"rounded-2xl overflow-hidden bg-white"},
      React.createElement("div",{className:"p-4",style:{background:BLUE}},
        React.createElement("h3",{className:"font-bold text-white text-lg"},"💪 Kraft & Prehab Programm"),
        React.createElement("p",{className:"text-blue-200 text-xs mt-1"},"Priorität: Waden · Gluteus · Hüftstabilität · Split-Stance-Kraft · Knie-Isometrien")),
      React.createElement("table",{className:"w-full text-sm"},
        React.createElement("thead",null,React.createElement("tr",{style:{background:BG}},
          ["Block","Übung","Sätze×Wdh.","Frequenz","Progression / Hinweis"].map(function(h){return React.createElement("th",{key:h,className:"p-3 text-left",style:{color:BLUE}},h);}))),
        React.createElement("tbody",null,kraftPlan.map(function(k,i){
          return React.createElement("tr",{key:i,style:{background:i%2===0?"white":BG}},
            React.createElement("td",{className:"p-3"},React.createElement("span",{className:"px-2 py-0.5 rounded-full text-xs font-bold text-white",style:{background:k.block==="Kraft A"?BLUE:"#E91E63"}},k.block)),
            React.createElement("td",{className:"p-3 font-semibold"},k.uebung),
            React.createElement("td",{className:"p-3 text-center font-mono text-xs"},k.saetze),
            React.createElement("td",{className:"p-3 text-center text-xs"},k.frequenz),
            React.createElement("td",{className:"p-3 text-xs text-gray-600"},k.progression));
        })))),
    React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:"12px"}},
      [{wo:"Woche 1–2",inhalt:"1× Kraft A + 1× Prehab B",farbe:"#90CAF9"},{wo:"Woche 3–6",inhalt:"1× moderate Kraft/Stützkraft + 1× Prehab",farbe:"#EF5350"},{wo:"Woche 7",inhalt:"Nur 1× light – 2 Sätze, keine schwere Exzentrik",farbe:"#FFA726"},{wo:"Woche 8",inhalt:"1× sehr leichte Aktivierung, sonst Ruhe",farbe:"#FFD700"}].map(function(item){
        return React.createElement("div",{key:item.wo,className:"rounded-xl p-4 bg-white",style:{borderLeft:"5px solid "+item.farbe}},
          React.createElement("div",{className:"font-bold",style:{color:BLUE}},item.wo),
          React.createElement("div",{className:"text-sm mt-1"},item.inhalt));
      }))
  );
}

function ZonenView(){
  return React.createElement("div",{className:"space-y-4"},
    React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"12px"}},
      zonesData.map(function(z){
        return React.createElement("div",{key:z.zone,className:"rounded-2xl p-5 bg-white",style:{borderLeft:"6px solid "+z.farbe}},
          React.createElement("div",{className:"flex items-center gap-3 mb-2"},
            React.createElement("span",{className:"text-2xl font-black",style:{color:z.farbe}},z.zone)),
          React.createElement("div",{className:"text-sm font-semibold mb-1"},"🫀 "+z.gefuehl),
          React.createElement("div",{className:"text-sm text-gray-600"},"📌 "+z.einsatz));
      })));
}

function Regeneration(){
  var regenItems=[{icon:"😴",t:"Schlaf",txt:"7 h als Untergrenze. In Peak-Wochen: 8–9 h anstreben"},{icon:"🍽️",t:"Nach Long Runs",txt:"Innerhalb 30–60 min Essen/Trinken beginnen (KH + Protein)"},{icon:"🚶",t:"Aktive Erholung",txt:"20–60 min Z1-Bewegung statt kompletter Starre"},{icon:"🧘",t:"Mobility",txt:"5–10 min locker für Wade, Hüfte, Fuß"},{icon:"🧊",t:"Passive Modalitäten",txt:"Eis/Kompression nur symptomorientiert"},{icon:"📊",t:"Monitoring",txt:"Müdigkeit, Stimmung, Hunger, Kniegefühl beobachten"}];
  var knieItems=[{o:"Lockerer Lauf 40–60 min",a:"45–60 min Rad Z1/Z2 oder flotter Spaziergang"},{o:"Fahrtspiel/Intervalle",a:"Radintervalle gleicher Zeitstruktur"},{o:"Long Run 30–35 km",a:"3–5 h zügiges Wandern/Lauf-Geh-Mix"},{o:"Regenerationslauf",a:"Lockeres Rad oder kompletter Ruhetag"}];
  var warnungen=["Plötzliche starke Schwellung","Hörbares Poppen mit Wegknicken","Deutliche Instabilität","Unfähigkeit, Gewicht zu tragen","Blockierte Streckung/Beugung","Sichtbare Fehlstellung","Heißes/rotes Knie oder Fieber"];
  return React.createElement("div",{className:"space-y-5"},
    React.createElement("div",{className:"rounded-2xl overflow-hidden bg-white"},
      React.createElement("div",{className:"p-4",style:{background:BLUE}},React.createElement("h3",{className:"font-bold text-white text-lg"},"♻️ Regenerationsprotokoll")),
      React.createElement("div",{className:"p-4",style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:"12px"}},
        regenItems.map(function(item){return React.createElement("div",{key:item.t,className:"rounded-xl p-4",style:{background:BG}},
          React.createElement("div",{className:"text-2xl mb-2"},item.icon),React.createElement("div",{className:"font-bold text-sm mb-1",style:{color:BLUE}},item.t),React.createElement("div",{className:"text-sm text-gray-700"},item.txt));}))),
    React.createElement("div",{className:"rounded-2xl overflow-hidden bg-white"},
      React.createElement("div",{className:"p-4",style:{background:"#E91E63"}},React.createElement("h3",{className:"font-bold text-white text-lg"},"🦵 Knie-Kontingenzplan")),
      React.createElement("div",{className:"p-4 space-y-3"},
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:"8px"}},
          knieItems.map(function(item,i){return React.createElement("div",{key:i,className:"rounded-xl p-3 text-sm",style:{background:BG}},
            React.createElement("div",{className:"font-semibold text-gray-500"},"❌ "+item.o),React.createElement("div",{className:"mt-1 font-semibold text-green-700"},"✅ "+item.a));})),
        React.createElement("div",{className:"rounded-xl p-4",style:{background:"#FFEBEE",border:"2px solid #EF5350"}},
          React.createElement("div",{className:"font-bold mb-2",style:{color:"#C62828"}},"🚨 Sofort zum Arzt – Warnsignale:"),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:"4px"},className:"text-sm text-red-800"},
            warnungen.map(function(w){return React.createElement("div",{key:w},"⚠️ "+w);})))
      ))
  );
}

function FuelingRechner(){
  const[gewicht,setGewicht]=useState(70);const[dauer,setDauer]=useState(5);const[temp,setTemp]=useState(18);const[modus,setModus]=useState("race");
  var kh_min,kh_max;if(dauer<=1.5){kh_min=30;kh_max=45;}else if(dauer<=2.5){kh_min=45;kh_max=60;}else if(dauer<=4){kh_min=60;kh_max=75;}else{kh_min=70;kh_max=90;}
  var fluid;if(temp<10)fluid=400;else if(temp<15)fluid=450;else if(temp<20)fluid=550;else if(temp<25)fluid=650;else if(temp<30)fluid=750;else fluid=800;
  var na_min=300;var na_max=temp>25?600:500;
  var vor_fluid=Math.round(gewicht*6);var vor_kh=modus==="race"?Math.round(gewicht*2.5):Math.round(gewicht*2);
  var kh_ges_min=Math.round(kh_min*dauer);var kh_ges_max=Math.round(kh_max*dauer);
  var fluid_ges=(fluid*dauer/1000).toFixed(1);var na_ges_min=Math.round(na_min*dauer);var na_ges_max=Math.round(na_max*dauer);
  var regen_kh=Math.round(gewicht*1.1);var protein_tag=Math.round(gewicht*1.6);var carbo=Math.round(gewicht*11);

  function mkSlider(label,extra,min,max,step,val,setVal){
    return React.createElement("div",null,
      React.createElement("label",{className:"block text-sm font-bold mb-1",style:{color:BLUE}},label," ",React.createElement("span",{className:"text-xl"},val+(extra||""))),
      React.createElement("input",{type:"range",min:min,max:max,step:step||1,value:val,onChange:function(e){setVal(Number(e.target.value));},className:"w-full"}),
      React.createElement("div",{className:"flex justify-between text-xs text-gray-400 mt-1"},React.createElement("span",null,min+(extra||"")),React.createElement("span",null,max+(extra||""))));
  }

  var kpiCards=[
    {icon:"🍞",t:"KH/Stunde",sub:"Während Belastung",val:kh_min+"–"+kh_max+" g",c:"#4CAF50"},
    {icon:"💧",t:"Flüssigkeit/h",sub:"Bei "+temp+"°C",val:fluid+" mL",c:"#2196F3"},
    {icon:"🧂",t:"Natrium/h",sub:"Elektrolyte",val:na_min+"–"+na_max+" mg",c:"#9C27B0"},
    {icon:"🍽️",t:"Vorladen KH",sub:"2–3 h vorher",val:vor_kh+" g",c:"#FF9800"},
    {icon:"💧",t:"Vorladen Fluid",sub:"4 h vorher",val:vor_fluid+" mL",c:"#03A9F4"},
    {icon:"🥩",t:"Protein/Tag",sub:"Täglich",val:protein_tag+" g",c:"#F44336"}
  ];

  var gesamtItems=[
    {l:"KH gesamt",v:kh_ges_min+"–"+kh_ges_max+" g",c:"#4CAF50"},
    {l:"Flüssigkeit gesamt",v:fluid_ges+" L",c:"#2196F3"},
    {l:"Natrium gesamt",v:na_ges_min+"–"+na_ges_max+" mg",c:"#9C27B0"},
    {l:"Regen KH (Stunde 1–2)",v:regen_kh+" g/h",c:"#FF9800"}
  ];
  if(modus==="race") gesamtItems.splice(3,0,{l:"Carboloading (36–48h)",v:carbo+" g KH/Tag",c:"#c8960a"});

  return React.createElement("div",{className:"space-y-5"},
    React.createElement("div",{className:"rounded-2xl p-5 bg-white"},
      React.createElement("h3",{className:"font-bold text-lg mb-4",style:{color:BLUE}},"⚙️ Deine Parameter eingeben"),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:"20px"}},
        mkSlider("Körpergewicht:"," kg",45,110,1,gewicht,setGewicht),
        mkSlider("Belastungsdauer:"," h",1,12,0.5,dauer,setDauer),
        React.createElement("div",null,
          React.createElement("label",{className:"block text-sm font-bold mb-1",style:{color:BLUE}},"Außentemperatur: ",React.createElement("span",{className:"text-xl"},temp+" °C")," ",
            React.createElement("span",{className:"ml-2 text-xs font-normal",style:{color:temp>25?"#E53935":temp>18?"#FF9800":"#43A047"}},temp>25?"🔥 Heiß":temp>18?"☀️ Warm":"🌤️ Mild")),
          React.createElement("input",{type:"range",min:0,max:40,value:temp,onChange:function(e){setTemp(Number(e.target.value));},className:"w-full"}),
          React.createElement("div",{className:"flex justify-between text-xs text-gray-400 mt-1"},React.createElement("span",null,"0 °C"),React.createElement("span",null,"40 °C"))),
        React.createElement("div",null,
          React.createElement("label",{className:"block text-sm font-bold mb-2",style:{color:BLUE}},"Modus"),
          React.createElement("div",{className:"flex gap-2"},
            [["training","🏃 Training"],["race","🏆 Renntag"]].map(function(arr){
              return React.createElement("button",{key:arr[0],className:"flex-1 py-2 rounded-xl font-semibold text-sm",style:{background:modus===arr[0]?BLUE:BG,color:modus===arr[0]?"white":BLUE},onClick:function(){setModus(arr[0]);}},arr[1]);
            })))
      )),
    React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:"10px"}},
      kpiCards.map(function(item){
        return React.createElement("div",{key:item.t+item.sub,className:"rounded-2xl p-4 text-center bg-white",style:{borderTop:"4px solid "+item.c}},
          React.createElement("div",{className:"text-2xl"},item.icon),
          React.createElement("div",{className:"font-bold text-xs mt-2",style:{color:BLUE}},item.t),
          React.createElement("div",{className:"text-xs text-gray-400"},item.sub),
          React.createElement("div",{className:"text-xl font-black mt-2",style:{color:item.c}},item.val));
      })),
    React.createElement("div",{className:"rounded-2xl p-5 bg-white",style:{border:"2px solid "+BLUE}},
      React.createElement("h3",{className:"font-bold text-base mb-3",style:{color:BLUE}},"📊 Gesamtbedarf für "+dauer+" h · "+gewicht+" kg · "+temp+"°C"),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:"10px"}},
        gesamtItems.map(function(item){return React.createElement("div",{key:item.l,className:"rounded-xl p-3",style:{background:BG}},
          React.createElement("div",{className:"text-xs text-gray-500 font-bold uppercase leading-tight"},item.l),
          React.createElement("div",{className:"text-2xl font-black mt-1",style:{color:item.c}},item.v));}))),
    React.createElement("div",{className:"rounded-xl p-4 text-xs text-gray-500",style:{background:BG}},"⚠️ ",React.createElement("strong",null,"Hinweis:")," Alle Werte sind Schätzwerte basierend auf Leitlinien von DGE, ACSM und GSSI.")
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
function App(){
  const[activeTab,setActiveTab]=useState(0);const[exportMsg,setExportMsg]=useState("");
  function handleCSV(){downloadCSV();setExportMsg("✅ CSV exportiert!");setTimeout(function(){setExportMsg("");},2500);}
  function handlePDF(){handlePrint();setExportMsg("🖨️ PDF-Druck geöffnet...");setTimeout(function(){setExportMsg("");},3000);}

  var tabContent;
  if(activeTab===0) tabContent=React.createElement("div",{className:"space-y-5"},
    React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:"10px"}},
      [{icon:"🏔️",l:"Distanz",v:"68–69 km"},{icon:"⛰️",l:"Höhenmeter",v:"3.140 m+"},{icon:"📅",l:"Renntag",v:"20.06.2026"},{icon:"🕘",l:"Start",v:"09:00 Uhr"},{icon:"📆",l:"Wochen",v:"8 Wochen"},{icon:"🏃",l:"Peak-km",v:"59 km (Wo 6)"}].map(function(item){
        return React.createElement("div",{key:item.l,className:"rounded-2xl p-4 text-center bg-white"},
          React.createElement("div",{className:"text-2xl"},item.icon),
          React.createElement("div",{className:"text-xs text-gray-500 mt-2 uppercase font-bold"},item.l),
          React.createElement("div",{className:"font-black text-lg mt-1",style:{color:BLUE}},item.v));
      })),
    React.createElement(VolumeChart,null),React.createElement(WochenTabelle,null));
  else if(activeTab===1) tabContent=React.createElement(TrainingsplanView,null);
  else if(activeTab===2) tabContent=React.createElement(Ernaehrung,null);
  else if(activeTab===3) tabContent=React.createElement(KraftPrehab,null);
  else if(activeTab===4) tabContent=React.createElement(ZonenView,null);
  else if(activeTab===5) tabContent=React.createElement(Regeneration,null);
  else tabContent=React.createElement(FuelingRechner,null);

  return React.createElement("div",{style:{fontFamily:"'Barlow',sans-serif",background:BG,minHeight:"100vh"}},
    React.createElement("div",{style:{background:BLUE},className:"px-5 py-5"},
      React.createElement("div",{className:"max-w-5xl mx-auto"},
        React.createElement("div",{className:"flex items-center justify-between flex-wrap gap-3"},
          React.createElement("div",null,
            React.createElement("div",{className:"flex items-center gap-2 mb-1"},
              React.createElement("div",{className:"w-7 h-7 rounded-full bg-white flex items-center justify-center text-xs font-black",style:{color:BLUE}},"S"),
              React.createElement("span",{className:"text-white text-xs opacity-70 uppercase tracking-widest"},"Stabilus Assistant")),
            React.createElement("h1",{className:"text-white text-2xl font-black"},"ZUT 68 – Zugspitz Ultratrail 2026"),
            React.createElement("p",{className:"text-blue-200 text-xs mt-1"},"Quellenbasierter 8-Wochen-Plan · 69 km · 3140 hm · 20. Juni 2026")),
          React.createElement("div",{className:"flex gap-2 flex-wrap"},
            React.createElement("button",{onClick:handleCSV,className:"flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold",style:{background:"rgba(255,255,255,0.15)",color:"white",border:"1px solid rgba(255,255,255,0.3)"}},"📥 CSV Export"),
            React.createElement("button",{onClick:handlePDF,className:"flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold",style:{background:"white",color:BLUE}},"🖨️ PDF / Drucken"))),
        exportMsg?React.createElement("div",{className:"mt-2 text-xs font-semibold text-white bg-green-600 rounded-lg px-3 py-1 inline-block"},exportMsg):null,
        React.createElement(Countdown,null))),
    React.createElement("div",{style:{background:"white",borderBottom:"3px solid "+BG}},
      React.createElement("div",{className:"max-w-5xl mx-auto flex overflow-x-auto"},
        TABS.map(function(tab,i){
          return React.createElement("button",{key:i,className:"px-4 py-3 text-xs font-semibold whitespace-nowrap transition-all",style:{color:activeTab===i?BLUE:"#888",borderBottom:activeTab===i?"3px solid "+BLUE:"3px solid transparent",background:"none"},onClick:function(){setActiveTab(i);}},tab);
        }))),
    React.createElement("div",{className:"max-w-5xl mx-auto px-4 py-6"},tabContent),
    React.createElement("div",{className:"text-center text-xs text-gray-400 py-4"},"ZUT 68 · Quellenbasierter Plan · Stabilus Assistant 2026")
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
