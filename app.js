// OneExchange app. Loaded by index.html; kept out of the page so the Content-Security-Policy can block inline scripts.
(function(){
"use strict";
/* ---------- icons ----------
   Lucide (ISC licence), one set at one stroke. svg(name) gives an inline icon that takes the text colour. */
const ICON_PATHS = {"plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","file":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","idcard":"<path d=\"M16 10h2\"/><path d=\"M16 14h2\"/><path d=\"M6.17 15a3 3 0 0 1 5.66 0\"/><circle cx=\"9\" cy=\"11\" r=\"2\"/><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/>","flag":"<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","grip":"<path d=\"M4 7h16\"/><path d=\"M4 12h16\"/><path d=\"M4 17h16\"/>","share":"<path d=\"M12 2v13\"/><path d=\"m16 6-4-4-4 4\"/><path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"/>","back":"<path d=\"m15 18-6-6 6-6\"/>","next":"<path d=\"m9 18 6-6-6-6\"/>","home":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","money":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>","travel":"<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"/>","school":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/>","more":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>","wallet":"<path d=\"M16 10h2\"/><path d=\"M16 14h2\"/><path d=\"M6.17 15a3 3 0 0 1 5.66 0\"/><circle cx=\"9\" cy=\"11\" r=\"2\"/><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/>","pack":"<path d=\"M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2\"/><path d=\"M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14\"/><path d=\"M10 20h4\"/><circle cx=\"16\" cy=\"20\" r=\"2\"/><circle cx=\"8\" cy=\"20\" r=\"2\"/>","sos":"<path d=\"M7 18v-6a5 5 0 1 1 10 0v6\"/><path d=\"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z\"/><path d=\"M21 12h1\"/><path d=\"M18.5 4.5 18 5\"/><path d=\"M2 12h1\"/><path d=\"M12 2v1\"/><path d=\"m4.929 4.929.707.707\"/><path d=\"M12 12v6\"/>","pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","map":"<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\"/><path d=\"M15 5.764v15\"/><path d=\"M9 3.236v15\"/>","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>","book":"<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\"/><path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"/>","gear":"<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","camera":"<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/>","bed":"<path d=\"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8\"/><path d=\"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4\"/><path d=\"M12 4v6\"/><path d=\"M2 18h20\"/>","plane":"<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"/>","train":"<path d=\"M8 3.1V7a4 4 0 0 0 8 0V3.1\"/><path d=\"m9 15-1-1\"/><path d=\"m15 15 1-1\"/><path d=\"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z\"/><path d=\"m8 19-2 3\"/><path d=\"m16 19 2 3\"/>","bus":"<path d=\"M8 6v6\"/><path d=\"M15 6v6\"/><path d=\"M2 12h19.6\"/><path d=\"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/><path d=\"M9 18h5\"/><circle cx=\"16\" cy=\"18\" r=\"2\"/>","car":"<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/><path d=\"M9 17h6\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/>","ferry":"<path d=\"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/><path d=\"M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76\"/><path d=\"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6\"/><path d=\"M12 10v4\"/><path d=\"M12 2v3\"/>","bike":"<circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"15\" cy=\"5\" r=\"1\"/><path d=\"M12 17.5V14l-3-3 4-3 2 3h2\"/>","taxi":"<path d=\"M10 2h4\"/><path d=\"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8\"/><path d=\"M7 14h.01\"/><path d=\"M17 14h.01\"/><rect width=\"18\" height=\"8\" x=\"3\" y=\"10\" rx=\"2\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>","motorbike":"<circle cx=\"5\" cy=\"17\" r=\"3\"/><circle cx=\"19\" cy=\"17\" r=\"3\"/><path d=\"M5 17h5l3-5h4l2 5\"/><path d=\"M14 7h3l2 5\"/><path d=\"M8 12h4\"/>","hike":"<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\"/>","walk":"<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>","sight":"<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\"/><line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\"/><line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\"/><line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\"/><line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\"/><polygon points=\"12 2 20 7 4 7\"/>","food":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>","cafe":"<path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/>","night":"<path d=\"M8 22h8\"/><path d=\"M7 10h10\"/><path d=\"M12 15v7\"/><path d=\"M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z\"/>","shop":"<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"/><path d=\"M3 6h18\"/><path d=\"M16 10a4 4 0 0 1-8 0\"/>","nature":"<path d=\"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z\"/><path d=\"M7 16v6\"/><path d=\"M13 19v3\"/><path d=\"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5\"/>","museum":"<line x1=\"22\" x2=\"2\" y1=\"6\" y2=\"6\"/><line x1=\"22\" x2=\"2\" y1=\"18\" y2=\"18\"/><line x1=\"6\" x2=\"6\" y1=\"2\" y2=\"22\"/><line x1=\"18\" x2=\"18\" y1=\"2\" y2=\"22\"/>","study":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","campus":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>","download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>","cart":"<circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"19\" cy=\"21\" r=\"1\"/><path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/>","phone":"<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>"};
Object.assign(ICON_PATHS, {layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>', locate:'<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/>', chevdown:'<path d="m6 9 6 6 6-6"/>', chevup:'<path d="m18 15-6-6-6 6"/>', x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'});
Object.assign(ICON_PATHS, {copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>', call:'<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>'});
const svg = (name, cls) => `<svg class="ic${cls?" "+cls:""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]||""}</svg>`;
const I = new Proxy({}, {get:(_, k)=>svg(k)});
// An icon tile says what kind of thing a row is; the kind is its accessible name. Colours: blue, teal, sand, rose.
const ITILE = {Assignment:["file","rose"], Exam:["study","sand"], Admin:["file","teal"], "Visa / permit":["idcard","teal"], Flight:["plane","blue"], Stay:["bed","sand"], Trip:["map","teal"],
  Holiday:["flag","rose"], Break:["sun","sand"], Retakes:["study","sand"], Classes:["book","blue"]};
const itile = (kind, label) => { const [ic, c] = ITILE[kind] || ["pin","sand"]; return `<span class="itile ${c}" role="img" aria-label="${esc(label||kind)}">${svg(ic)}</span>`; };
// The + button for the current tab; null where it has no job
const fab = (act, label, data, icon) => `<button class="fab" data-act="${esc(act)}"${Object.entries(data||{}).map(([k,v])=>` data-${k}="${esc(v)}"`).join("")} aria-label="${esc(label)}">${svg(icon||"plus")}</button>`;
function fabFor(){
  if (ui.tab==="money" || ui.tab==="home") return fab("qlog", "Log an expense");
  if (ui.tab==="travel" && ui.travelSeg==="trips" && !ui.openStay){
    if (!ui.openTrip) return fab("add", "Plan a trip", {sec:"trips"});
    return S.trips.some(x=>x.id===ui.openTrip) ? fab("tripAdd", "Add to this trip", {trip:ui.openTrip}) : "";
  }
  if (ui.tab==="school") return fab("schoolAdd", "Add to School");
  if (ui.tab==="more" && ui.more){
    const f = {wallet:["Add a document"], addresses:["Add an address"], contacts:["Add a contact"], journal:["Write an entry"]}[ui.more];
    if (f) return fab("add", f[0], {sec:ui.more});
    if (ui.more==="packing" && !ui.packList) return fab("add", "Create a packing list", {sec:"packlists"});
    return "";
  }
  if (ui.tab==="travel" && ui.travelSeg==="world") return fab("posterMenu", "Share map", null, "share");
  if (ui.tab==="travel" && ui.travelSeg==="friends" && SH.open && shTrip(SH.open)) return fab("tripAdd", "Add to this trip", {shared:SH.open});
  return "";
}

/* ---------- constants ---------- */
const BUILD = 58;   // bump with CACHE in sw.js
const CURRENCIES = ["SGD","EUR","GBP","USD","CHF","CZK","HUF","PLN","SEK","NOK","DKK","ISK","TRY","RON","BGN","MAD","AUD","NZD","CAD","JPY","KRW","CNY","HKD","TWD","THB","MYR","IDR","INR","PHP","MXN","BRL","ZAR","ILS"];
// Approximate value of 1 unit in SGD. Editable in Settings.
const DEFAULT_RATES_SGD = {CZK:0.057,HUF:0.0036,PLN:0.33,ISK:0.0095,TRY:0.033,RON:0.29,BGN:0.74,MAD:0.13,SGD:1,EUR:1.50,GBP:1.73,USD:1.30,AUD:0.86,NZD:0.78,CAD:0.95,CHF:1.62,SEK:0.135,NOK:0.125,DKK:0.20,JPY:0.0088,KRW:0.00095,CNY:0.18,HKD:0.167,TWD:0.041,THB:0.039,MYR:0.30,IDR:0.00008,INR:0.0155};
const CATS = ["Accommodation","Food","Groceries","Transport","Travel","School","Fun","Shopping","Phone & bills","Other"];
const CAT_COLORS = {"Accommodation":"#9A5A1C","Rent":"#9A5A1C","Food":"#E6C89F","Groceries":"#2E8B87","Transport":"#4A7BD0","Travel":"#E08A4F","School":"#6B8E3E","Fun":"#C4577A","Shopping":"#B9856B","Phone & bills":"#5E7681","Other":"#8C7B6B","Shared trips":"#D9A441"};
const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const SECTIONS = ["settings","expenses","trips","plans","flights","stays","classes","deadlines","wallet","packing","contacts","places","journal","housing","bucket","stops","recurring","income","owed","modules","addresses","packlists"];
// Lists that mirror the WooHoo Google Sheets (see sheets-sync/Code.gs).
const SHEET_GROUPS = ["Daily","Monthly","Pre-Trip","Travel"];
const SUB2CAT = {"Accoms":"Travel","Activity":"Fun","Baggage":"Travel","Food":"Food","Gym":"Fun","Haircut":"Other","Housing - Application":"Accommodation","Housing - Rent":"Accommodation","Housing - Security Deposit":"Accommodation","Laundry":"Other","Mobile Data":"Phone & bills","NIL":"Other","Others":"Other","Shopping":"Shopping","Shopping/Health":"Shopping","Transport - Car Hire":"Transport","Transport - Car Rental":"Transport","Transport - Flight":"Travel","Transport - Train/Bus":"Transport","Visa":"School"};
const CAT2SUB = {"Accommodation":"Housing - Rent","Rent":"Housing - Rent","Food":"Food","Groceries":"Food","Transport":"Transport - Train/Bus","Travel":"Transport - Flight","School":"Others","Fun":"Activity","Shopping":"Shopping","Phone & bills":"Mobile Data","Other":"Others"};
const ADDR_KINDS = ["Residence","University","Friend","Work","Health","Other"];
const DECISIONS = ["hell yeah","uh think harder first","noh"];
const TIERS = ["Must go","Not must but like to go","Okay if convenient","If got time","Meh"];

const DEFAULT_SETTINGS = {homeCity:"", homeCountry:"", city:"", country:"", school:"", start:"", end:"", home:"", local:"", myName:"", budget:0, rates:Object.assign({},DEFAULT_RATES_SGD)};
const LEGACY_SETTINGS = {city:"Madrid", country:"Spain", school:"IE University", start:"2027-01-11", end:"2027-05-28", home:"SGD", local:"EUR", budget:1500};
// Stored settings saved before the old defaults were removed may lack some keys entirely; fill only those (empty strings are kept).
function withLegacy(stored){ const out = Object.assign({}, stored); Object.keys(LEGACY_SETTINGS).forEach(k=>{ if (out[k] === undefined) out[k] = LEGACY_SETTINGS[k]; }); return out; }

/* ---------- state ---------- */
let S = {};
function blank(){ const s={settings:JSON.parse(JSON.stringify(DEFAULT_SETTINGS))}; SECTIONS.slice(1).forEach(k=>s[k]=[]); return s; }
S = blank();
const ui = {tab:"home", travelSeg:"trips", schoolDate:null, schoolSeg:"timetable", mod:null, calMonth:null, calDay:null, calSetOn:null, month:null, more:null, openTrip:null, saveMode:"local", toast:null};
try { const t = localStorage.getItem("xc.tab"); if (t) ui.tab = t; } catch(e){}

/* ---------- storage: account (db) with device cache ---------- */
let db = null, uid = null; const pending = {}; let flushTimer = null;
// Demo: example data in memory only. While it is on (and not briefly swapped to the real data), nothing is saved, synced or cached.
const DEMO = {on:false, real:null, swap:false};
const frozen = () => DEMO.on && !DEMO.swap;
// Run fn against the real data while a demo is showing (a late sign-in snapshot must not touch the demo)
function realS(fn){ if (!DEMO.on) return fn(); const d = S; S = DEMO.real; DEMO.swap = true; try { return fn(); } finally { DEMO.real = S; S = d; DEMO.swap = false; render(); } }
function cacheLocal(){ if (frozen()) return; try { localStorage.setItem("xc.data", JSON.stringify(S)); } catch(e){} }
function loadLocal(){ try { const raw = localStorage.getItem("xc.data"); if (raw){ const d = JSON.parse(raw); merge(d); return true; } } catch(e){} return false; }
function merge(d){ SECTIONS.forEach(k=>{ if (d && d[k] !== undefined) S[k] = k==="settings" ? Object.assign(JSON.parse(JSON.stringify(DEFAULT_SETTINGS)), withLegacy(d[k])) : d[k]; }); if (!S.settings.rates) S.settings.rates = Object.assign({},DEFAULT_RATES_SGD); }
function save(...secs){ if (frozen()){ render(); return; } cacheLocal(); render(); cloudPush(secs.length?secs:SECTIONS); if (secs.some(k=>GS_SECS.includes(k))) gsSoon(); if (!secs.length || secs.some(k=>["trips","stops","deadlines","settings"].includes(k))) shSoon(); }
// One-time repair: exams could be ticked off before; they never should be. Idempotent.
function repairExamDone(){ let n = 0; S.deadlines.forEach(d=>{ if (d.kind==="Exam" && d.done){ d.done = false; n++; } }); return n>0; }
async function initStore(){
  // Android can hold the screen upright; iPhone refuses, and index.html shows a note when it is turned
  try { screen.orientation.lock("portrait").catch(()=>{}); } catch(e){}
  loadLocal();
  if (repairExamDone()) save("deadlines");
  render();
  initFirebase();
  gsSync(false);
  refreshRates(false); setTimeout(runChecks, 4000);
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) watchUpdates();
}
// A new service worker waits until you tap Refresh; nothing swaps under you
function watchUpdates(){
  const sw = navigator.serviceWorker;
  sw.register("sw.js").then(reg=>{
    const waiting = () => { if (reg.waiting && sw.controller) updateReady(); };
    waiting(); reg.addEventListener("updatefound", ()=>{ const w = reg.installing; if (w) w.addEventListener("statechange", ()=>{ if (w.state==="installed") waiting(); }); });
  }).catch(()=>{});
  sw.addEventListener("message", e=>{ if (e.data && e.data.type==="update-ready" && sw.controller) updateReady(); });
  let reloading = false; sw.addEventListener("controllerchange", ()=>{ if (reloading || !UPDATING) return; reloading = true; location.reload(); });
}
let UPDATING = false;
function applyUpdate(){ UPDATING = true; navigator.serviceWorker.getRegistration().then(reg=>{ if (reg && reg.waiting) reg.waiting.postMessage({type:"skip-waiting"}); else location.reload(); }); }
function loadScript(src){ return new Promise((ok,bad)=>{ const el = document.createElement("script"); el.src = src; el.onload = ok; el.onerror = bad; document.head.appendChild(el); }); }
/* ---------- accounts: Google sign-in, data per user in Firestore ----------
   users/{uid}            profile (name, email, lastSeen) + settings
   users/{uid}/{section}  one collection per data type (expenses, trips, flights, ...)
   The phone keeps a cached copy (xc.data) so the app opens instantly and works offline. */
const AUTH = {state:"loading", user:null, err:""};
const CLOUD = {uid:null, ref:null, remote:{}, first:{}, mode:"remote", unsub:[]};
async function initFirebase(){
  const cfg = window.FIREBASE_CONFIG;
  if (!cfg || !cfg.apiKey){ SH.status = "unconfigured"; AUTH.state = "local"; render(); return; }
  SH.status = "loading";
  try {
    const v = "10.12.2", base = "https://www.gstatic.com/firebasejs/"+v+"/";
    await loadScript(base+"firebase-app-compat.js");
    await Promise.all([loadScript(base+"firebase-auth-compat.js"), loadScript(base+"firebase-firestore-compat.js")]);
    firebase.initializeApp(cfg);
    const fs = firebase.firestore();
    try { await fs.enablePersistence({synchronizeTabs:true}); } catch(e){}
    db = fs;
    firebase.auth().getRedirectResult().catch(e=>authError(e));
    firebase.auth().onAuthStateChanged(user=>onUser(user));
  } catch(e){
    SH.status = "offline";
    // Can't reach the sign-in service. Let someone who already signed in on this phone keep using the cached copy.
    AUTH.state = localOwner() ? "offline" : "noconn"; render();
  }
}
function localOwner(){ try { return localStorage.getItem("xc.owner"); } catch(e){ return null; } }
async function onUser(user){
  if (!user || user.isAnonymous){ AUTH.user = user; AUTH.state = "out"; SH.status = "off"; render(); return; }
  if (CLOUD.uid === user.uid) return;
  AUTH.user = user; AUTH.state = "in"; uid = user.uid;
  if (!S.settings.myName && user.displayName) S.settings.myName = user.displayName.split(" ")[0];
  render();
  await startCloud(user);
  await joinFromLink();
  startShared();
}
async function signIn(){
  const auth = firebase.auth(), p = new firebase.auth.GoogleAuthProvider(), cur = auth.currentUser;
  p.setCustomParameters({prompt:"select_account"});
  AUTH.err = ""; render();
  try {
    // An anonymous phone that already joined shared trips keeps its ID (and its trips) by linking.
    if (cur && cur.isAnonymous) { const r = await cur.linkWithPopup(p); onUser(r.user); }
    else await auth.signInWithPopup(p);
  } catch(e){
    if ((e.code==="auth/credential-already-in-use" || e.code==="auth/email-already-in-use") && e.credential){ try { await auth.signInWithCredential(e.credential); } catch(e2){ authError(e2); } }
    else if (e.code==="auth/popup-blocked" || e.code==="auth/operation-not-supported-in-this-environment" || e.code==="auth/cancelled-popup-request"){
      try { if (cur && cur.isAnonymous) await cur.linkWithRedirect(p); else await auth.signInWithRedirect(p); } catch(e2){ authError(e2); } }
    else authError(e);
  }
}
function authError(e){
  if (!e || e.code==="auth/popup-closed-by-user" || e.code==="auth/user-cancelled") return;
  AUTH.err = e.code==="auth/unauthorized-domain" ? "Sign-in isn't allowed on this web address yet\nAdd it under Firebase › Authentication › Settings › Authorized domains"
    : e.code==="auth/operation-not-allowed" ? "Google sign-in isn't switched on yet\nTurn it on under Firebase › Authentication › Sign-in method"
    : e.code==="auth/network-request-failed" ? "No connection\nTry again when you're online"
    : "Sign-in didn't work ("+(e.code||e.message||e)+")";
  render();
}
// Signing out removes this phone's copy, so first make sure every change has reached the account.
async function unsyncedChanges(){
  let dirty = false; try { dirty = !!localStorage.getItem("xc.dirty"); } catch(e){}
  if (dirty || !db) return dirty;
  const done = await Promise.race([db.waitForPendingWrites().then(()=>true, ()=>false), new Promise(ok=>setTimeout(()=>ok(false), 4000))]);
  return !done;
}
async function signOut(force){
  if (!force && await unsyncedChanges()){ ui.signOutArm = true; render(); toast("Some changes haven't uploaded yet\nGo online, or tap again to sign out and lose them"); return; }
  ui.signOutArm = false;
  CLOUD.unsub.forEach(u=>{ try{u();}catch(e){} }); CLOUD.unsub = []; CLOUD.uid = null; CLOUD.ref = null; CLOUD.remote = {}; CLOUD.first = {}; CLOUD.ready = false;
  Object.values(SH.subs).forEach(a=>a.forEach(u=>u())); SH.subs = {}; SH.trips = []; SH.exp = {}; SH.plans = {}; SH.ideas = {}; SH.routes = {}; SH.busy = {}; if (SH.unsub){ SH.unsub(); SH.unsub = null; }
  S = blank(); try { ["xc.data","xc.owner","xc.sync","xc.dirty"].forEach(k=>localStorage.removeItem(k)); } catch(e){}
  GS.st = {base:{}, tomb:{}, last:null, issues:{}};
  AUTH.username = ""; AUTH.unameLoaded = false; UNAME.draft = null; UNAME.editing = false;
  ui.tab = "home"; ui.more = null;
  try { await firebase.auth().signOut(); } catch(e){}
  render();
}
const clean = o => JSON.parse(JSON.stringify(o));
/* ---------- delete account ----------
   Removes everything under users/{uid}, the username, this person's own docs in shared trips (a trip with nobody else in it goes entirely;
   otherwise they just leave it), the phone's copy, then the sign-in itself. If Google wants a recent sign-in, ask once more and retry. */
async function wipeCloud(u){
  const ref = db.collection("users").doc(u);
  const delAll = async col => { const snap = await col.get(); await Promise.all(snap.docs.map(d=>d.ref.delete().catch(()=>{}))); };
  // shared trips first, while the rules still see this person as a member
  try {
    const mine = await db.collection("shared").where("memberUids","array-contains",u).get();
    for (const t of mine.docs){
      const tr = t.ref, d = t.data(), owner = (d.ownerUid || (d.memberUids||[])[0])===u, alone = (d.memberUids||[]).every(x=>x===u);
      await tr.collection("routes").doc(u).delete().catch(()=>{}); await tr.collection("busy").doc(u).delete().catch(()=>{});
      for (const sub of ["expenses","plans","ideas"]){
        try { const sn = await tr.collection(sub).get(); await Promise.all(sn.docs.filter(x=>alone&&owner || x.data().createdBy===u).map(x=>x.ref.delete().catch(()=>{}))); } catch(e){}
      }
      if (alone && owner){ try { await delAll(tr.collection("invites")); await delAll(tr.collection("routes")); await delAll(tr.collection("busy")); } catch(e){} await tr.delete().catch(()=>{}); }
      else await tr.update({memberUids: firebase.firestore.FieldValue.arrayRemove(u)}).catch(()=>{});
    }
  } catch(e){}
  try { if (AUTH.username) await db.collection("usernames").doc(AUTH.username).delete(); } catch(e){}
  for (const sec of SECTIONS.slice(1)) { try { await delAll(ref.collection(sec)); } catch(e){} }
  await ref.delete();
}
let DELETING = false;
async function deleteAccount(){
  const auth = firebase.auth(), user = auth.currentUser; if (!user || DELETING) return;
  DELETING = true; toast("Deleting your account…");
  try {
    // stop listening first, so the deletes aren't answered with permission errors
    CLOUD.unsub.forEach(u=>{ try{u();}catch(e){} }); CLOUD.unsub = []; CLOUD.ref = null; if (SH.unsub){ SH.unsub(); SH.unsub = null; } Object.values(SH.subs).forEach(a=>a.forEach(u=>u())); SH.subs = {};
    await wipeCloud(user.uid);
    try { await user.delete(); }
    catch(e){
      if (e.code!=="auth/requires-recent-login") throw e;
      const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({prompt:"select_account"});
      await user.reauthenticateWithPopup(p); await auth.currentUser.delete();
    }
    S = blank(); CLOUD.uid = null; CLOUD.ref = null; CLOUD.ready = false; CLOUD.remote = {}; CLOUD.first = {};
    try { Object.keys(localStorage).filter(k=>k.startsWith("xc.")).forEach(k=>localStorage.removeItem(k)); } catch(e){}
    AUTH.user = null; AUTH.state = "out"; AUTH.username = ""; AUTH.unameLoaded = false; ui.tab = "home"; ui.more = null; SH.status = "off"; SH.trips = [];
    DELETING = false; render(); toast("Your account is deleted");
  } catch(e){
    DELETING = false;
    const m = e && e.code==="auth/popup-closed-by-user" || e && e.code==="auth/cancelled-popup-request" ? "Not deleted\nSign in again to confirm" : "Couldn't delete your account\nCheck your connection and try again";
    toast(m); if (CLOUD.uid && auth.currentUser) { CLOUD.uid = null; try { await onUser(auth.currentUser); } catch(x){} }
  }
}
async function startCloud(user){
  const owner = localOwner(); let dirty = false; try { dirty = !!localStorage.getItem("xc.dirty"); } catch(e){}
  // First sign-in on this phone: upload what's here. Someone else's data on this phone: drop it. Otherwise the account is the truth.
  CLOUD.mode = !owner ? "merge" : owner!==user.uid ? "replace" : dirty ? "merge" : "remote";
  if (S.settings.hasExamples){ S = blank(); if (CLOUD.mode==="merge") CLOUD.mode = "replace"; }
  if (CLOUD.mode==="replace"){ S = blank(); GS.st = {base:{}, tomb:{}, last:null, issues:{}}; try { localStorage.removeItem("xc.sync"); } catch(e){} }
  CLOUD.uid = user.uid; CLOUD.ref = db.collection("users").doc(user.uid); CLOUD.remote = {}; CLOUD.first = {}; CLOUD.ready = false;
  const profile = {name:user.displayName||"", email:user.email||"", photo:user.photoURL||"", lastSeen:firebase.firestore.FieldValue.serverTimestamp(), app:"mantou"};
  try { const d = await CLOUD.ref.get(); if (!d.exists) profile.createdAt = firebase.firestore.FieldValue.serverTimestamp(); } catch(e){}
  CLOUD.ref.set(profile, {merge:true}).catch(()=>{});
  CLOUD.unsub.push(CLOUD.ref.onSnapshot(d=>realS(()=>{
    const rs = d.exists && d.data().settings;
    AUTH.username = d.exists && d.data().username || ""; AUTH.unameLoaded = true;
    if (!CLOUD.first.settings){ CLOUD.first.settings = true;
      if (!rs || CLOUD.mode==="merge" && !rs.savedAt) { cloudPush(["settings"]); return gotFirst(); } }
    if (rs){ CLOUD.remote.settings = JSON.stringify(rs); S.settings = Object.assign(JSON.parse(JSON.stringify(DEFAULT_SETTINGS)), withLegacy(rs)); if (!S.settings.rates) S.settings.rates = Object.assign({},DEFAULT_RATES_SGD); cacheLocal(); render(); }
    gotFirst();
  }), ()=>{}));
  SECTIONS.slice(1).forEach(sec=>{
    CLOUD.unsub.push(CLOUD.ref.collection(sec).onSnapshot(snap=>realS(()=>{
      const items = snap.docs.map(d=>Object.assign({}, d.data(), {id:d.id}));
      const map = new Map(items.map(it=>[it.id, JSON.stringify(clean(it))]));
      let next = items;
      if (!CLOUD.first[sec]){ CLOUD.first[sec] = true;
        if (CLOUD.mode==="merge"){ const extra = (S[sec]||[]).filter(it=>!map.has(it.id)); next = items.concat(extra); CLOUD.remote[sec] = map; S[sec] = keepOrder(S[sec], next); cloudPush([sec]); cacheLocal(); render(); gotFirst(); return; } }
      CLOUD.remote[sec] = map; S[sec] = keepOrder(S[sec], next); cacheLocal(); render(); gotFirst();
    }), e=>syncFail(e, sec)));
  });
}
/* ---------- save status ----------
   Saving used to fail without a word. Now a write or a load that's refused shows in the Money header,
   and changes that didn't reach the account are sent again. */
const SYNC = {busy:0, err:null, retry:null};
const SEC_NAME = {expenses:"expenses", recurring:"bills", income:"money in", owed:"money owed back", settings:"settings"};
function syncFail(e, sec){
  const code = (e && (e.code||e.message)) || "unknown";
  SYNC.err = code==="permission-denied" ? "Your account refused the change\nThe security rules in Firebase need updating" : code==="unavailable" ? "" : "Couldn't save "+(SEC_NAME[sec]||sec||"changes")+" ("+code+")";
  if (!SYNC.err) return;
  renderSync(); toastRetry();
  clearTimeout(SYNC.retry); SYNC.retry = setTimeout(()=>{ SYNC.retry = null; SYNC.err = null; cloudPush(SECTIONS); renderSync(); }, 20000);
}
function syncState(){
  if (AUTH.state==="local" || AUTH.state==="offline" && !CLOUD.ref) return navigator.onLine===false ? "offline" : "";
  if (SYNC.err) return "error";
  if (navigator.onLine===false) return "offline";
  return SYNC.busy ? "saving" : "";
}
function syncBadge(){
  const s = syncState(); if (!s) return "";
  const label = {saving:"Saving…", offline:"Offline, saved on this phone", error:"Not saving"}[s];
  return `<button class="sync ${s}" data-act="syncInfo" id="syncBadge"><i></i>${label}</button>`;
}
function renderSync(){ const el = document.getElementById("syncBadge"), html = syncBadge(), top = document.querySelector("#topbar .top-r");
  if (el){ if (html) el.outerHTML = html; else el.remove(); } else if (html && top && ui.tab==="money") top.insertAdjacentHTML("afterbegin", html); }
addEventListener("online", ()=>{ renderSync(); cloudPush(SECTIONS); }); addEventListener("offline", renderSync);
// Keep the phone's order for items it already has; new ones go at the end.
function keepOrder(old, next){ const pos = new Map((old||[]).map((x,i)=>[x.id,i])); return next.slice().sort((a,b)=>(pos.has(a.id)?pos.get(a.id):1e9)-(pos.has(b.id)?pos.get(b.id):1e9)); }
function gotFirst(){
  if (!CLOUD.uid || CLOUD.ready || !CLOUD.first.settings || SECTIONS.slice(1).some(k=>!CLOUD.first[k])) return;
  try { localStorage.setItem("xc.owner", CLOUD.uid); localStorage.removeItem("xc.dirty"); } catch(e){}
  CLOUD.mode = "remote"; CLOUD.ready = true; gsSoon(); moneyTick(); shSoon(); if (repairExamDone()) save("deadlines");
}
function cloudPush(secs){
  if (frozen()) return;
  if (!CLOUD.ref){ if (AUTH.state==="offline") try { localStorage.setItem("xc.dirty","1"); } catch(e){} return; }
  const writes = [];
  secs.forEach(sec=>{
    if (sec==="settings"){ if (!CLOUD.first.settings && CLOUD.mode!=="merge") return; const st = clean(Object.assign({}, S.settings, {savedAt:Date.now()})); const j = JSON.stringify(st);
      if (j!==CLOUD.remote.settings){ const was = CLOUD.remote.settings; CLOUD.remote.settings = j; writes.push({sec, fn:b=>b.set(CLOUD.ref, {settings:st}, {mergeFields:["settings"]}), undo:()=>{ if (CLOUD.remote.settings===j) CLOUD.remote.settings = was; }}); } return; }
    if (!CLOUD.first[sec] && CLOUD.mode!=="merge") return;   // not loaded yet: don't overwrite the account with a stale copy
    const remote = CLOUD.remote[sec] = CLOUD.remote[sec] || new Map(); const col = CLOUD.ref.collection(sec); const seen = new Set();
    (S[sec]||[]).forEach(it=>{ if (!it || !it.id) return; seen.add(it.id); const c = clean(it); const j = JSON.stringify(c);
      if (remote.get(it.id)!==j){ const was = remote.get(it.id); remote.set(it.id, j); writes.push({sec, fn:b=>b.set(col.doc(it.id), c), undo:()=>{ if (remote.get(it.id)===j){ if (was===undefined) remote.delete(it.id); else remote.set(it.id, was); } }}); } });
    [...remote.keys()].forEach(id=>{ if (!seen.has(id)){ const was = remote.get(id); remote.delete(id); writes.push({sec, fn:b=>b.delete(col.doc(id)), undo:()=>{ if (!remote.has(id)) remote.set(id, was); }}); } });
  });
  // A refused write forgets what it sent, so the next push sends it again
  for (let i=0; i<writes.length; i+=400){ const b = db.batch(), part = writes.slice(i,i+400); part.forEach(w=>w.fn(b)); SYNC.busy++; renderSync();
    b.commit().then(()=>{ SYNC.busy--; if (SYNC.err && !SYNC.retry){ SYNC.err = null; if (ui.toastBtn && ui.toastBtn.act==="syncRetry"){ ui.toast = null; ui.toastBtn = null; renderToast(); } } renderSync(); }, e=>{ SYNC.busy--; part.forEach(w=>w.undo()); syncFail(e, part[0].sec); }); }
}
/* ---------- usernames ----------
   usernames/{name} = {uid} reserves a name (one owner each, enforced by firestore.rules);
   users/{uid}.username is the current one. Lowercase letters, numbers, dot and underscore. */
const UNAME = {draft:null, state:"", msg:"", timer:null, busy:false};
const normName = s => String(s||"").toLowerCase().replace(/^@/,"").replace(/[^a-z0-9_.]/g,"");
const nameOk = n => /^[a-z0-9_.]{3,20}$/.test(n) && !/^[._]|[._]$|\.\./.test(n);
function suggestName(){ const u = AUTH.user||{}; const base = normName((u.displayName||"").replace(/\s+/g,".")) || normName((u.email||"").split("@")[0]); return base.slice(0,20); }
function checkName(n){
  clearTimeout(UNAME.timer); UNAME.draft = n;
  if (!n){ UNAME.state = ""; UNAME.msg = ""; return paintName(); }
  if (!nameOk(n)){ UNAME.state = "bad"; UNAME.msg = "3 to 20 characters: letters, numbers, dot or underscore\nIt can't start or end with a dot or underscore"; return paintName(); }
  if (n===AUTH.username){ UNAME.state = "mine"; UNAME.msg = "That's your current username"; return paintName(); }
  UNAME.state = "checking"; UNAME.msg = "Checking…"; paintName();
  UNAME.timer = setTimeout(async ()=>{
    try { const d = await db.collection("usernames").doc(n).get(); if (UNAME.draft!==n) return;
      const free = !d.exists || d.data().uid===uid; UNAME.state = free?"ok":"taken"; UNAME.msg = free?"@"+n+" is available":"@"+n+" is taken\nTry another";
    } catch(e){ UNAME.state = "bad"; UNAME.msg = "Couldn't check right now\nAre you online?"; }
    paintName();
  }, 350);
}
function paintName(){ const m = document.getElementById("unameMsg"), b = document.getElementById("unameSave");
  if (m){ m.textContent = UNAME.msg; m.style.color = UNAME.state==="ok"?"var(--good)":UNAME.state==="bad"||UNAME.state==="taken"?"var(--bad)":"var(--muted)"; }
  if (b) b.disabled = UNAME.busy || UNAME.state!=="ok"; }
async function claimName(){
  const n = UNAME.draft; if (!n || UNAME.state!=="ok" || UNAME.busy) return;
  UNAME.busy = true; paintName();
  const old = AUTH.username, users = db.collection("usernames");
  try {
    await db.runTransaction(async tx=>{
      const d = await tx.get(users.doc(n));
      if (d.exists && d.data().uid!==uid) throw {code:"taken"};
      tx.set(users.doc(n), {uid, at:firebase.firestore.FieldValue.serverTimestamp()});
      if (old && old!==n) tx.delete(users.doc(old));
      tx.set(CLOUD.ref, {username:n}, {merge:true});
    });
    AUTH.username = n; UNAME.draft = null; UNAME.state = ""; UNAME.msg = ""; UNAME.editing = false;
    if (!myName() || myName()===old) { S.settings.myName = n; save("settings"); }
    toast("You're @"+n); render();
  } catch(e){ UNAME.state = e.code==="taken"?"taken":"bad"; UNAME.msg = e.code==="taken"?"@"+n+" was just taken\nTry another":"Couldn't save that username ("+(e.code||e.message||e)+")"; }
  UNAME.busy = false; paintName();
}
function nameForm(first){
  const v = UNAME.draft!=null ? UNAME.draft : (AUTH.username || suggestName());
  if (UNAME.draft==null){ setTimeout(()=>checkName(v), 0); }
  return `<form class="stack" id="unameForm" style="width:100%"><div class="field full" style="text-align:left"><label for="uname">Username</label>
    <div class="row" style="gap:0;align-items:stretch"><span class="uname-at">@</span><input id="uname" value="${esc(v)}" autocapitalize="none" autocomplete="off" spellcheck="false" maxlength="20" style="border-top-left-radius:0;border-bottom-left-radius:0;flex:1"></div>
    <span class="hint" id="unameMsg"></span></div>
    <div class="row" style="justify-content:${first?"center":"flex-end"}">${first?"":`<button type="button" class="btn ghost sm" data-act="unameCancel">Cancel</button>`}<button type="button" class="btn primary${first?"":" sm"}" id="unameSave" data-act="unameSave" disabled>${first?"Continue":"Save"}</button></div></form>`;
}
function viewPickName(){
  return `<div class="gate stack"><img class="w-mark small" src="icons/mark-gradient.svg" alt="" width="72" height="72"><h1 style="font-size:1.5rem;line-height:2rem">Pick a username</h1>
    <p class="muted">Your unique name in OneExchange<br>You can change it later in Settings</p>${nameForm(true)}</div>`;
}
document.addEventListener("input", ev=>{ if (ev.target.id==="uname"){ const n = normName(ev.target.value); if (n!==ev.target.value) ev.target.value = n; checkName(n); } });
document.addEventListener("keydown", ev=>{ if (ev.target.id==="uname" && ev.key==="Enter"){ ev.preventDefault(); claimName(); } });
function viewGate(){
  const busy = AUTH.state==="loading";
  const line = AUTH.state==="noconn" ? "You're offline, connect to sign in" : AUTH.err ? AUTH.err.split("\n")[0] : "";
  return `<div class="welcome"><div class="w-main"><img class="w-mark" src="icons/mark-gradient.svg" alt="" width="96" height="96"><h1>OneExchange</h1><p>Your exchange, in one place</p></div>
    <div class="w-actions">
      ${busy?`<div class="muted small">Loading…</div>`:AUTH.state==="noconn"?"":`<button class="w-google" data-act="signIn"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.4 7.4 24 12 24z"/><path fill="#FBBC05" d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.5z"/><path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.5l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"/></svg><span>Continue with Google</span></button>`}
      <button class="w-text" data-act="demo">Look around first</button>
      ${line?`<div class="small w-msg${AUTH.err?" err":""}" role="status">${esc(line)}</div>`:""}
    </div>
    <a class="w-priv" href="privacy.html">Privacy</a></div>`;
}
/* ---------- demo: example data that is never saved ---------- */
function startDemo(){
  if (DEMO.on) return;
  DEMO.real = S; DEMO.on = true; S = blank(); buildExamples(S);
  ui.tab = "home"; ui.more = null; ui.openTrip = null; ui.openStay = null; freshScreen(); render();
}
function exitDemo(){
  if (!DEMO.on) return;
  S = DEMO.real; DEMO.real = null; DEMO.on = false; DEMO.swap = false;
  ui.tab = "home"; ui.more = null; ui.openTrip = null; ui.openStay = null; closeSheet(); freshScreen(); render();
}
function paintDemo(){
  document.body.classList.toggle("demo", DEMO.on);
  let el = document.getElementById("demoPill");
  if (!DEMO.on){ if (el) el.remove(); return; }
  if (!el){ el = document.createElement("div"); el.id = "demoPill"; el.className = "demo-pill"; el.innerHTML = `<span>Demo</span><button data-act="demoExit" aria-label="Exit the demo">Exit</button>`; document.body.appendChild(el); }
}
/* ---------- first-run setup: three questions, one per screen ---------- */
const SETUP = {step:0, city:"", cc:"", ccManual:false, school:"", start:"", end:"", hcity:"", hcc:"", home:"", init:false};
const curForCC = cc => { const c = CC_CURRENCY[cc]; return CURRENCIES.includes(c) ? c : ""; };
function needsSetup(){
  const st = S.settings;
  if (DEMO.on || st.setupDone || st.city || st.start || st.end) return false;
  return AUTH.state==="in" ? !!CLOUD.first.settings : true;
}
function setupDefaults(){
  if (SETUP.init) return; SETUP.init = true;
  let region = "", tz = "";
  try { region = ((navigator.language||"").split("-")[1]||"").toUpperCase(); } catch(e){}
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone||""; } catch(e){}
  if (!WORLD_A2.includes(region)) region = Object.keys(CC_TZ).find(c=>CC_TZ[c]===tz) || "";
  SETUP.hcc = WORLD_A2.includes(region) ? region : "";
  SETUP.hcity = tz.includes("/") && !/^(Etc|UTC)/.test(tz) ? tz.split("/").pop().replace(/_/g," ") : "";
  SETUP.home = curForCC(SETUP.hcc);
}
function setupOk(){
  const n = SETUP.step;
  if (n===0) return !!(SETUP.city.trim() || SETUP.cc);
  if (n===1) return !!(SETUP.start && SETUP.end && SETUP.end>=SETUP.start);
  return !!SETUP.home;
}
function viewSetup(){
  setupDefaults();
  const n = SETUP.step, last = n===2;
  const countries = (id, v) => `<div class="field"><label for="${id}">Country</label><select id="${id}">${COUNTRY_OPTS().map(([c,nm])=>`<option value="${esc(c)}"${c===v?" selected":""}>${esc(nm)}</option>`).join("")}</select></div>`;
  const body = n===0 ? `<h1>Where are you going</h1>
      <div class="field"><label for="su_city">City</label><input id="su_city" value="${esc(SETUP.city)}" autocomplete="off" autocapitalize="words" enterkeyhint="next"></div>
      ${countries("su_cc", SETUP.cc)}
      <div class="field"><label for="su_school">School, optional</label><input id="su_school" value="${esc(SETUP.school)}" autocomplete="off" autocapitalize="words"></div>`
    : n===1 ? `<h1>When</h1>
      <div class="field"><label for="su_start">You arrive</label><input id="su_start" type="date" value="${esc(SETUP.start)}"></div>
      <div class="field"><label for="su_end">You leave</label><input id="su_end" type="date" value="${esc(SETUP.end)}" min="${esc(SETUP.start)}"></div>`
    : `<h1>Where's home</h1>
      <div class="field"><label for="su_hcity">City</label><input id="su_hcity" value="${esc(SETUP.hcity)}" autocomplete="off" autocapitalize="words"></div>
      ${countries("su_hcc", SETUP.hcc)}
      <div class="field"><label for="su_home">Home currency</label><select id="su_home" data-q="1"><option value="">Choose a currency</option>${CURRENCIES.map(c=>`<option${c===SETUP.home?" selected":""}>${c}</option>`).join("")}</select></div>`;
  return `<div class="onboard"><div class="su-top"><button class="w-text sm" data-act="setupLater">Later</button></div>
    <form class="su-body" id="setupForm">${body}</form>
    <div class="su-foot"><div class="dots" role="img" aria-label="Step ${n+1} of 3">${[0,1,2].map(i=>`<i${i===n?' class="on"':""}></i>`).join("")}</div>
      <div class="su-btns">${n>0?`<button class="btn" data-act="setupBack">Back</button>`:`<span></span>`}<button class="btn primary" id="suNext" data-act="setupNext"${setupOk()?"":" disabled"}>${last?"Done":"Next"}</button></div></div></div>`;
}
function setupFinish(){
  const st = S.settings;
  Object.assign(st, {city:SETUP.city.trim(), country:ccName(SETUP.cc), school:SETUP.school.trim(), start:SETUP.start, end:SETUP.end,
    homeCity:SETUP.hcity.trim(), homeCountry:ccName(SETUP.hcc), home:SETUP.home, local:curForCC(SETUP.cc)||SETUP.home, setupDone:true});
  ui.tab = "home"; save("settings");
}
document.addEventListener("input", e=>{
  const id = e.target.id; if (!id || !id.startsWith("su_")) return;
  const v = e.target.value, map = {su_city:"city", su_school:"school", su_start:"start", su_end:"end", su_hcity:"hcity", su_home:"home"};
  if (map[id]) SETUP[map[id]] = v;
  if (id==="su_start" && SETUP.end && SETUP.end<v){ SETUP.end = ""; const en = document.getElementById("su_end"); if (en) en.value = ""; }
  const nx = document.getElementById("suNext"); if (nx) nx.disabled = !setupOk();
});
document.addEventListener("change", async e=>{
  const id = e.target.id; if (!id || !id.startsWith("su_")) return;
  if (id==="su_cc"){ SETUP.cc = e.target.value; SETUP.ccManual = true; const nx = document.getElementById("suNext"); if (nx) nx.disabled = !setupOk(); return; }
  if (id==="su_hcc"){ SETUP.hcc = e.target.value; const c = curForCC(SETUP.hcc); if (c){ SETUP.home = c; const h = document.getElementById("su_home"); if (h) h.value = c; } const nx = document.getElementById("suNext"); if (nx) nx.disabled = !setupOk(); return; }
  if (id==="su_start"){ const en = document.getElementById("su_end"); if (en) en.min = e.target.value; }
  // typing a city fills in its country: a known country name, a place looked up before, or OpenStreetMap (same lookup as a trip's stop)
  if (id==="su_city"){
    const city = e.target.value.trim(); if (!city || SETUP.ccManual) return;
    const set = cc => { if (!cc || SETUP.ccManual) return; SETUP.cc = cc; render(); };
    const known = ccFromName(city.split(",").pop()) || GEO["cc:"+city]; if (known) return set(known);
    try { const j = await (await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&addressdetails=1&accept-language=en&q="+encodeURIComponent(city))).json();
      const cc = j && j[0] && j[0].address && (j[0].address.country_code||"").toUpperCase(); if (cc){ GEO["cc:"+city] = cc; try { localStorage.setItem("xc.geo", JSON.stringify(GEO)); } catch(x){} set(cc); } } catch(x){}
  }
});
document.addEventListener("submit", e=>{ if (e.target.id==="setupForm"){ e.preventDefault(); const nx = document.getElementById("suNext"); if (nx && !nx.disabled) nx.click(); } });
async function joinFromLink(){
  const m = location.hash.match(/^#join=([A-Za-z0-9_-]{6,40})(?:\.([A-Za-z0-9_-]{20,64}))?$/); if (!m) return;
  history.replaceState(null, "", location.pathname + location.search);
  const ref = db.collection("shared").doc(m[1]);
  const open = msg => { ui.tab = "travel"; ui.travelSeg = "trips"; ui.openStay = null; ui.openTrip = (mirrorOf(m[1])||{}).id || "sh-"+m[1]; ui.tripSeg = "plan"; SH.open = m[1]; SH.seg = "plan"; SH.waitUntil = Date.now()+8000;
    if ((S.settings.unlinked||[]).includes(m[1])){ S.settings.unlinked = S.settings.unlinked.filter(x=>x!==m[1]); save("settings"); } toast(msg); };
  // Already in the trip? Then the link just opens it.
  try { const d = await ref.get(); if (d.exists) return open("Opened the trip"); } catch(e){}
  if (!m[2]) return toast("That's an old invite link\nAsk for a new one");
  try { await ref.update({memberUids: firebase.firestore.FieldValue.arrayUnion(uid), joinCode: m[2]}); open("You've joined the trip"); }
  catch(e){ toast("That invite link has expired or was turned off\nAsk for a new one"); }
}

/* ---------- helpers ---------- */
const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uidGen = () => Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
const pad = n => String(n).padStart(2,"0");
const iso = d => d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today = () => iso(new Date());
const parseD = s => { if(!s) return null; const [y,m,d] = s.slice(0,10).split("-").map(Number); return new Date(y,m-1,d); };
const addDays = (s,n) => { const d = parseD(s); d.setDate(d.getDate()+n); return iso(d); };
const daysBetween = (a,b) => Math.round((parseD(b)-parseD(a))/864e5);
const fmtD = (s,opts) => s ? parseD(s).toLocaleDateString(undefined, opts||{day:"numeric",month:"short"}) : "";
const fmtDW = s => fmtD(s,{weekday:"short",day:"numeric",month:"short"});
const fmtTime = s => s && s.length>10 ? s.slice(11,16) : "";
const dowIdx = s => (parseD(s).getDay()+6)%7;
function rate(cur){ const r = S.settings.rates||{}; const home = H(); if (cur===home) return 1; const a = r[cur], b = r[home]; if (a==null) return 1; return b ? a/b : a; }
// rates are stored as "1 unit = x SGD"; convert via SGD so the home currency can change.
const toHome = (amt,cur) => (Number(amt)||0) * rate(cur||H());
function money(v,cur,dp){ cur = cur||H(); const n = Number(v)||0; const d = dp!=null?dp:(["JPY","KRW","IDR"].includes(cur)?0:(Math.abs(n)>=1000?0:2));
  return esc(cur)+" "+n.toLocaleString(undefined,{minimumFractionDigits:d,maximumFractionDigits:d}); }
function splitNames(s){ return String(s||"").split(",").map(x=>x.trim()).filter(Boolean).filter(x=>x.toLowerCase()!=="me"); }
const isMe = p => !p || p.trim().toLowerCase()==="me";
// A toast can carry Undo for an expense that was just logged
// A toast can carry Undo for an expense that was just logged, or a button of its own: toast(msg, null, {label, act, sticky})
function toast(msg, undoId, btn){ ui.toast = msg; ui.toastUndo = undoId||null; ui.toastBtn = btn||null; renderToast(); clearTimeout(toast.t);
  if (!(btn && btn.sticky)) toast.t = setTimeout(()=>{ui.toast=null;ui.toastUndo=null;ui.toastBtn=null;renderToast();}, undoId?5000:2200); }
function renderToast(){ let el = document.getElementById("toast"); if (!ui.toast){ if (el) el.remove(); return; } if(!el){ el=document.createElement("div"); el.id="toast"; el.className="toast"; el.setAttribute("role","status"); document.body.appendChild(el);}
  el.textContent = ui.toast; el.classList.toggle("undo", !!(ui.toastUndo || ui.toastBtn)); el.classList.toggle("top", !!sheet);
  if (ui.toastUndo){ const b = document.createElement("button"); b.className = "btn ghost sm"; b.dataset.act = "undoAdd"; b.dataset.id = ui.toastUndo; b.textContent = "Undo"; el.appendChild(b); }
  if (ui.toastBtn){ const b = document.createElement("button"); b.className = "btn ghost sm"; b.dataset.act = ui.toastBtn.act; b.textContent = ui.toastBtn.label; el.appendChild(b); el.dataset.act = ui.toastBtn.act; } else delete el.dataset.act; }
// One pattern for things that need a tap: a write that did not save, and a new version waiting
function toastRetry(){ if (ui.toast && ui.toastBtn && ui.toastBtn.act==="syncRetry") return; toast("Not saving, tap to retry", null, {label:"Retry", act:"syncRetry", sticky:true}); }
function updateReady(){ toast("New version ready", null, {label:"Refresh", act:"swRefresh", sticky:true}); }

/* ---------- form schemas ---------- */
const curOpts = () => CURRENCIES.map(c=>[c,c]);
const packFromOpts = () => [["","An empty list"]].concat(PACK_NAMES.map(([k,l])=>["tpl:"+k,l]), [["tpl:exchange","Exchange semester starter"]], S.packlists.map(l=>["list:"+l.id,"Copy of "+l.name]));
const tripOpts = () => [["","(none)"]].concat(S.trips.map(t=>[t.id,t.name]));
const GROUP_KINDS = [["trip","Trip"],["flat","Flatmates"],["friends","Friends"]];
const SPLIT_MODES = [["equal","Equally"],["exact","Exact amounts"],["shares","Shares"],["percent","Percentages"]];
const SCHEMA = {
  recurring:{title:"Recurring bill", fields:[{k:"note",label:"What is it?",type:"text",req:true,full:true},{k:"amount",label:"Amount",type:"number",req:true},{k:"cur",label:"Currency",type:"select",opts:curOpts,def:()=>L()},
    {k:"cat",label:"Category",type:"select",opts:()=>CATS.map(c=>[c,c]),def:"Phone & bills"},{k:"next",label:"Next payment",type:"date",req:true,def:()=>addMonth(today(), 1),hint:"Then the same day every month"},
    {k:"paidWith",label:"Paid with",type:"select",opts:()=>[["","Not saying"]].concat(METHODS().map(m=>[m,m])),full:true}]},
  income:{title:"Money in", fields:[{k:"note",label:"Where it comes from",type:"text",req:true,full:true,hint:"Savings, allowance from home, scholarship, part-time pay"},{k:"amount",label:"Amount",type:"number",req:true},{k:"cur",label:"Currency",type:"select",opts:curOpts,def:()=>H()},
    {k:"monthly",label:"Every month",type:"checkbox"}]},
  owed:{title:"Money owed back", fields:[{k:"note",label:"What is it?",type:"text",req:true,full:true,hint:"Flat deposit, refund, reimbursement"},{k:"amount",label:"Amount",type:"number",req:true},{k:"cur",label:"Currency",type:"select",opts:curOpts,def:()=>L()},
    {k:"due",label:"Expected by",type:"date"},{k:"received",label:"Received",type:"checkbox"}]},
  expenses:{title:"Expense", fields:[
    {k:"amount",label:"Amount",type:"number",req:true},{k:"cur",label:"Currency",type:"select",opts:curOpts,def:()=>L()},
    {k:"cat",label:"Category",type:"select",opts:()=>CATS.map(c=>[c,c]),def:"Food"},{k:"date",label:"Date",type:"date",def:today},
    {k:"note",label:"What was it?",type:"text",full:true},
    {k:"paidBy",label:"Paid by",type:"text",def:"me",hint:"\"me\" or a friend's name"},{k:"splitWith",label:"Split with",type:"text",hint:"Friends' names, comma separated"},
    {k:"tripId",label:"Trip",type:"select",opts:tripOpts,full:true},
    {k:"kind",label:"Counts as",type:"select",opts:()=>[["","Pick for me"],["living","Living costs"],["travel","Travel"],["pre","Before you left"]]},
    {k:"paidWith",label:"Paid with",type:"select",opts:()=>[["","Not saying"]].concat(METHODS().map(m=>[m,m]))},
    {k:"group",label:"Sheet type",type:"select",opts:()=>[["","Auto"]].concat(SHEET_GROUPS.map(x=>[x,x])),hint:"Daily, Monthly, Pre-Trip or Travel in your budget sheet"},{k:"city",label:"City / country",type:"text"}]},
  trips:{title:"Trip", fields:[{k:"name",label:"Trip name",type:"text",full:true,hint:"Leave it empty to name the trip after its stops"},{k:"start",label:"Start date",type:"range",req:true,full:true},{k:"end",label:"End date",type:"rangeEnd",req:true},
    {k:"route",label:"Stops",type:"route",full:true,onlyNew:true},
    {k:"budget",label:"Trip budget (home currency)",type:"number"},{k:"wanderlog",label:"Wanderlog trip link",type:"text",full:true,hint:"In Wanderlog, tap Share › Copy link and paste it here"},{k:"note",label:"Notes",type:"textarea",full:true}]},
  plans:{title:"Plan", fields:[{k:"title",label:"What",type:"text",req:true,full:true},{k:"date",label:"Date",type:"date",req:true},{k:"time",label:"Time",type:"time"},{k:"place",label:"Where",type:"text",full:true},{k:"note",label:"Notes",type:"textarea",full:true}]},
  flights:{title:"Flight", fields:[{k:"from",label:"From (airport code)",type:"text",req:true,upper:true},{k:"to",label:"To (airport code)",type:"text",req:true,upper:true},
    {k:"dep",label:"Departs",type:"datetime-local",req:true},{k:"arr",label:"Arrives",type:"datetime-local"},{k:"airline",label:"Airline",type:"text"},{k:"num",label:"Flight no.",type:"text",upper:true},
    {k:"ref",label:"Booking ref",type:"text",upper:true},{k:"status",label:"Status",type:"select",opts:()=>[["idea","Just an idea"],["watching","Watching price"],["booked","Booked"]],def:"booked"},
    {k:"price",label:"Price",type:"number"},{k:"cur",label:"Currency",type:"select",opts:curOpts,def:()=>H()},{k:"note",label:"Notes (baggage, seat, terminal)",type:"text",full:true}]},
  stays:{title:"Accommodation", fields:[{k:"name",label:"Name",type:"text",req:true,full:true},{k:"kind",label:"Type",type:"select",opts:()=>["Student housing","Hostel","Hotel","Airbnb","Friend's place","Other"].map(x=>[x,x]),def:"Hostel"},
    {k:"status",label:"Status",type:"select",opts:()=>[["idea","Shortlisted"],["booked","Booked"]],def:"booked"},
    {k:"checkin",label:"Check-in",type:"date",req:true},{k:"checkout",label:"Check-out",type:"date",req:true},{k:"address",label:"Address",type:"text",full:true},
    {k:"ref",label:"Booking ref",type:"text"},{k:"paid",label:"Already paid",type:"checkbox"},{k:"price",label:"Total price",type:"number"},{k:"cur",label:"Currency",type:"select",opts:curOpts,def:()=>L()},{k:"note",label:"Notes",type:"text",full:true}]},
  classes:{title:"Class", fields:[{k:"code",label:"Course code",type:"text",upper:true},{k:"name",label:"Course name",type:"text",req:true},{k:"day",label:"Day",type:"select",opts:()=>DAYS.map((d,i)=>[String(i),d]),def:"0"},{k:"date",label:"Date",type:"date",hint:"Only for a one-off class"},{k:"kind",label:"Type",type:"select",opts:()=>["Lecture","Tutorial","Lab","Seminar"].map(x=>[x,x]),def:"Lecture"},
    {k:"start",label:"Starts",type:"time",req:true},{k:"end",label:"Ends",type:"time",req:true},{k:"room",label:"Room",type:"text"},{k:"prof",label:"Lecturer",type:"text"},{k:"ects",label:"Credits (ECTS)",type:"number"}]},
  deadlines:{title:"Deadline", fields:[{k:"title",label:"What's due",type:"text",req:true,full:true},{k:"kind",label:"Type",type:"select",opts:()=>["Assignment","Exam","Admin","Visa / permit"].map(x=>[x,x]),def:"Assignment"},{k:"course",label:"Course code",type:"text",upper:true},{k:"due",label:"Date",type:"date",req:true},
    {k:"time",label:"Time",type:"time"},{k:"room",label:"Room",type:"text"},{k:"weight",label:"Weight",type:"text",hint:"Share of the grade, like 40%"},{k:"done",label:"Done",type:"checkbox"},{k:"note",label:"Notes",type:"text",full:true}]},
  modules:{title:"Module", fields:[{k:"code",label:"Course code",type:"text",upper:true},{k:"name",label:"Course name",type:"text",req:true},{k:"prof",label:"Professor",type:"text"},{k:"ects",label:"Credits (ECTS)",type:"number"},
    {k:"room",label:"Room",type:"text"},{k:"building",label:"Building",type:"text"},{k:"note",label:"Notes",type:"textarea",full:true}]},
  wallet:{title:"Document", fields:[{k:"name",label:"Document",type:"text",req:true,full:true,hint:"Passport, visa, insurance, student ID, residence permit…"},{k:"number",label:"Number / policy no.",type:"text"},{k:"expiry",label:"Expires",type:"date"},{k:"note",label:"Where the original is, hotline, etc.",type:"textarea",full:true}]},
  packing:{title:"Packing item", fields:[{k:"text",label:"Item",type:"text",req:true,full:true},{k:"done",label:"Packed",type:"checkbox"}]},
  packlists:{title:"Packing list", fields:[{k:"name",label:"Name",type:"text",req:true,full:true,hint:"For example, Barcelona weekend or Ski trip"},{k:"tripId",label:"For trip",type:"select",opts:tripOpts,full:true,hint:"Optional, so you know what to bring on each trip"},{k:"from",label:"Start from",type:"select",opts:()=>packFromOpts(),def:"",full:true,onlyNew:true}]},
  addresses:{title:"Address", fields:[{k:"name",label:"Name",type:"text",req:true,full:true,hint:"For example, My flat or Ana's place"},{k:"kind",label:"Type",type:"select",opts:()=>ADDR_KINDS.map(x=>[x,x]),def:"Residence",full:true},{k:"address",label:"Address",type:"text",req:true,full:true,hint:"Street, number, postcode and city"},{k:"note",label:"Notes",type:"text",full:true,hint:"Door code, floor, landlord's number"}]},
  contacts:{title:"Emergency contact", fields:[{k:"label",label:"Who",type:"text",req:true,full:true},{k:"value",label:"Phone / email",type:"text",req:true,full:true},{k:"note",label:"Notes",type:"text",full:true}]},
  places:{title:"Place", fields:[{k:"name",label:"Name",type:"text",req:true,full:true},{k:"kind",label:"Type",type:"select",opts:()=>PLACE_KINDS.map(([k])=>k).map(x=>[x,x]),def:"Food"},{k:"city",label:"City",type:"text"},{k:"tripId",label:"For trip",type:"select",opts:tripOpts,full:true},{k:"address",label:"Address",type:"text",full:true},{k:"link",label:"Link",type:"text",full:true,hint:"Google Maps, Wanderlog or a website"},{k:"visited",label:"Been there",type:"checkbox"},{k:"note",label:"Notes",type:"text",full:true}]},
  sharedTrips:{title:"Group", fields:[{k:"name",label:"Name",type:"text",req:true,full:true},{k:"kind",label:"Kind",type:"select",opts:()=>GROUP_KINDS,def:"trip",full:true},{k:"dest",label:"Destination (trips)",type:"text",full:true},{k:"start",label:"Start (trips)",type:"date"},{k:"end",label:"End (trips)",type:"date"},
    {k:"members",label:"Who's in it",type:"text",req:true,full:true,hint:"Names, comma separated\nInclude yourself",def:()=>myName()},{k:"cur",label:"Split bills in",type:"select",opts:curOpts,def:()=>L()}]},
  sharedPlans:{title:"Plan", fields:[{k:"title",label:"What",type:"text",req:true,full:true},{k:"date",label:"Date",type:"date",req:true},{k:"time",label:"Time",type:"time"},{k:"place",label:"Where",type:"text",full:true},{k:"note",label:"Notes",type:"text",full:true}]},
  sharedIdeas:{title:"Idea", fields:[{k:"title",label:"What",type:"text",req:true,full:true},{k:"place",label:"Where",type:"text",full:true},{k:"note",label:"Notes",type:"text",full:true}]},
  sharedExp:{title:"Shared expense", fields:[{k:"note",label:"What was it?",type:"text",req:true,full:true},{k:"amount",label:"Amount",type:"number",req:true},{k:"cur",label:"Currency",type:"select",opts:curOpts,def:()=>{ const t = shTrip(SH.open); return t&&t.cur||"EUR"; }},
    {k:"paidBy",label:"Paid by",type:"select",opts:()=>((shTrip(SH.open)||{}).members||[]).map(m=>[m,m]),def:()=>{ const t = shTrip(SH.open)||{}; return (t.members||[]).find(m=>sameName(m,myName()))||(t.members||[])[0]||""; }},{k:"date",label:"Date",type:"date",def:today},
    {k:"cat",label:"Category",type:"select",opts:()=>CATS.map(c=>[c,c]),def:"Food"},{k:"splitMode",label:"How to split",type:"select",full:true,opts:()=>SPLIT_MODES,def:"equal"},
    {k:"split",label:"Split between",type:"multi",full:true,opts:()=>((shTrip(SH.open)||{}).members||[]),def:()=>((shTrip(SH.open)||{}).members||[]).slice()},
    {k:"shares",label:"Each person's part",type:"weights",full:true,opts:()=>((shTrip(SH.open)||{}).members||[])}]},
  housing:{title:"Flat", fields:[{k:"location",label:"Location",type:"text",req:true,full:true},{k:"link",label:"Listing link",type:"text",full:true},
    {k:"decision",label:"Decision",type:"select",opts:()=>[["","Not decided"]].concat(DECISIONS.map(x=>[x,x]))},{k:"eur",label:"Price per month (EUR)",type:"number"},
    {k:"metro",label:"Metro to IE (min)",type:"number"},{k:"size",label:"Size (m²)",type:"number"},{k:"beds",label:"Bedrooms",type:"number"},{k:"baths",label:"Toilets",type:"number"},{k:"floor",label:"Floor (ground = 0)",type:"number"},
    {k:"notes",label:"Other notes",type:"textarea",full:true},{k:"nearby",label:"Nearby stuff",type:"textarea",full:true}]},
  bucket:{title:"Place to visit", fields:[{k:"country",label:"Country",type:"text",req:true},{k:"city",label:"City",type:"text"},
    {k:"tierG",label:"My tier",type:"select",opts:()=>[["","No tier"]].concat(TIERS.map(x=>[x,x])),full:true},{k:"start",label:"From",type:"date"},{k:"end",label:"To",type:"date"},{k:"todo",label:"Stuff to do",type:"text",full:true}]},
  stops:{title:"Place", fields:[{k:"cc",label:"Country",type:"select",opts:()=>COUNTRY_OPTS(),req:true,full:true},{k:"city",label:"City",type:"text",full:true,hint:"Leave empty to just mark the country"},
    {k:"date",label:"Arrived",type:"date",hint:"Leave empty for places you went before"},{k:"transport",label:"How you got there",type:"select",opts:()=>[["","—"]].concat(TRANSPORT.map(([k,i,l])=>[k,l]))},
    {k:"tripId",label:"Part of trip",type:"select",opts:tripOpts,full:true},{k:"note",label:"Notes",type:"text",full:true}]},
  journal:{title:"Journal entry", fields:[{k:"date",label:"Date",type:"date",def:today},{k:"title",label:"Title",type:"text",req:true},{k:"tripId",label:"Trip",type:"select",opts:()=>[["","Picked from the date"]].concat(S.trips.map(t=>[t.id,t.name])),full:true},{k:"text",label:"What happened",type:"textarea",full:true}]}
};

/* ---------- sheet (add / edit) ---------- */
let sheet = null; // {sec, id, preset, confirmDelete, from}
// A sheet grows out of whatever was tapped and shrinks back into it, while the page behind steps back.
function openSheet(sec, id, preset, from){
  if (ui.toast && !ui.toastBtn){ clearTimeout(toast.t); ui.toast = null; ui.toastUndo = null; renderToast(); }
  const fromRect = from && from.getBoundingClientRect && from.closest("#app,.leaflet-popup") ? from.getBoundingClientRect() : null;
  const already = !!sheet;
  sheet = {sec, id:id||null, preset:preset||{}, confirmDelete:false};
  renderSheet(); histSync();
  if (!already) stage(true);
  const el = document.querySelector("#sheetRoot .sheet");
  if (el && !already) growFrom(el, fromRect);
}
function closeSheet(){
  const root = document.getElementById("sheetRoot"), el = root.querySelector(".sheet"), scrim = root.querySelector(".scrim");
  const id = sheet && sheet.id; sheet = null; stage(false); histSync();
  if (!el || !MOTION()){ renderSheet(); return; }
  // shrink back into the row it came from when it's still on screen, otherwise slide away
  const row = id ? document.querySelector(`#app [data-id="${CSS.escape(id)}"]`) : null;
  const r = row && row.getBoundingClientRect(), vis = r && r.bottom > 0 && r.top < innerHeight;
  scrim && scrim.animate([{opacity:1},{opacity:0}], {duration:260, easing:EASE, fill:"forwards"});
  const anim = vis ? el.animate([{transform:"none", opacity:1}, {transformOrigin:"0 0", transform:flipTo(el.getBoundingClientRect(), r), opacity:0, borderRadius:"12px"}], {duration:280, easing:EASE, fill:"forwards"})
    : el.animate([{transform:"none"}, {transform:"translateY(40px)", opacity:0}], {duration:240, easing:EASE, fill:"forwards"});
  root.style.pointerEvents = "none";
  anim.finished.then(()=>{ root.style.pointerEvents = ""; if (!sheet) renderSheet(); });
}
// Every sheet: long lists (countries, currencies) get a search box that narrows the list as you type
function renderSheet(){ drawSheet(); if (sheet) searchSelects(document.getElementById("sheetRoot")); }
/* Sliding pill for every .seg. render() swaps the DOM, so remember where each pill was, redraw it there
   without a transition, then let it glide to the new option (FLIP). Same-pass content fades in. */
const SEGPOS = {page:new Map(), sheet:new Map()};
function slideSegs(root, scope, instant){
  if (!root) return;
  const mem = SEGPOS[scope], seen = new Set(), todo = [], reduce = !MOTION();
  root.querySelectorAll(".seg").forEach((seg, i)=>{
    const on = seg.querySelector('button[aria-pressed="true"]');
    if (!on || !seg.offsetWidth) return;
    const key = ui.tab+"|"+(seg.getAttribute("aria-label")||seg.className)+"|"+i; seen.add(key);
    const x = on.offsetLeft, w = on.offsetWidth, old = mem.get(key);
    mem.set(key, {x, w, k:on.dataset.k||on.textContent});
    todo.push({seg, x, w, old: instant ? null : old});
  });
  for (const k of [...mem.keys()]) if (!seen.has(k)) mem.delete(k);
  todo.forEach(t=>{ t.seg.classList.add("seg-ni"); const o = t.old || t; t.seg.style.setProperty("--sx", o.x+"px"); t.seg.style.setProperty("--sw", o.w+"px"); });
  void root.offsetWidth;
  todo.forEach(t=>t.seg.classList.remove("seg-ni"));
  void root.offsetWidth;
  todo.forEach(t=>{
    t.seg.style.setProperty("--sx", t.x+"px"); t.seg.style.setProperty("--sw", t.w+"px");
    if (t.old && (t.old.x!==t.x || t.old.w!==t.w) && !reduce){
      // the content under a swapped segment fades in instead of hard-swapping
      for (let n = t.seg.nextElementSibling; n; n = n.nextElementSibling) n.animate([{opacity:0, transform:"translateY(4px)"}, {opacity:1, transform:"none"}], {duration:160, easing:EASE});
    }
  });
}
window.addEventListener("resize", ()=>{ slideSegs(document.getElementById("app"), "page", true); slideSegs(document.getElementById("sheetRoot"), "sheet", true); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(()=>{ slideSegs(document.getElementById("app"), "page", true); slideSegs(document.getElementById("sheetRoot"), "sheet", true); });
new MutationObserver(()=>{ if (!sheet) SEGPOS.sheet.clear(); else slideSegs(document.getElementById("sheetRoot"), "sheet"); }).observe(document.getElementById("sheetRoot"), {childList:true});
function searchSelects(root){
  root.querySelectorAll(".field select, .stop-in select").forEach(sel=>{
    if (sel.options.length <= 12 || sel.dataset.q) return; sel.dataset.q = "1";
    const q = document.createElement("input"); q.type = "search"; q.className = "sel-q"; q.placeholder = "Search"; q.autocomplete = "off";
    q.setAttribute("aria-label", "Search the list"); q.setAttribute("aria-controls", sel.id||"");
    const wrap = document.createElement("div"); wrap.className = "sel-wrap"; sel.before(wrap); wrap.append(sel, q); q._sel = sel;
    sel._all = [...sel.options].map(o=>o.cloneNode(true));
  });
}
// iOS ignores hidden options, so the list is rebuilt with only the matches
document.addEventListener("input", e=>{
  const q = e.target; if (!q.classList || !q.classList.contains("sel-q")) return;
  const sel = q._sel, cur = sel.value, t = q.value.trim().toLowerCase();
  const hits = sel._all.filter(o=>!t || !o.value || o.textContent.toLowerCase().includes(t) || o.value.toLowerCase()===t);
  sel.replaceChildren(...hits.map(o=>o.cloneNode(true)));
  const real = hits.filter(o=>o.value); sel.value = real.length===1 && t ? real[0].value : hits.some(o=>o.value===cur) ? cur : (real[0]||{}).value||"";
  sel.dispatchEvent(new Event("change", {bubbles:true}));
});
function drawSheet(){
  const root = document.getElementById("sheetRoot");
  if (!sheet){ root.innerHTML = ""; return; }
  if (sheet.sec === "settings") return renderSettingsSheet(root);
  if (sheet.sec === "paste") return renderPasteSheet(root);
  if (sheet.sec === "pasteBooking") return renderPasteBooking(root);
  if (sheet.sec === "tripAdd") return renderTripAdd(root);
  if (sheet.sec === "tripMenu") return renderTripMenu(root);
  if (sheet.sec === "schoolAdd") return renderSchoolAdd(root);
  if (sheet.sec === "outline") return renderOutlineSheet(root);
  if (sheet.sec === "icsImport") return renderIcsSheet(root);
  if (sheet.sec === "packPaste") return renderPackPaste(root);
  if (sheet.sec === "mapFilter") return renderMapFilter(root);
  if (sheet.sec === "mapShare") return renderMapShare(root);
  if (sheet.sec === "qlog") return renderQuickLog(root);
  if (sheet.sec === "budget") return renderBudgetSheet(root);
  if (sheet.sec === "safeWhy") return renderSafeWhy(root);
  if (sheet.sec === "settleP") return renderSettleSheet(root);
  const sc = SCHEMA[sheet.sec]; const shared = sheet.sec.startsWith("shared");
  const pool = !shared ? S[sheet.sec] : sheet.sec==="sharedTrips" ? SH.trips : sheet.sec==="sharedExp" ? (SH.exp[SH.open]||[]) : sheet.sec==="sharedIdeas" ? (SH.ideas[SH.open]||[]) : (SH.plans[SH.open]||[]);
  const rec = sheet.id ? pool.find(x=>x.id===sheet.id) : null;
  const val = f => { if (rec && rec[f.k]!==undefined) return Array.isArray(rec[f.k]) && f.type!=="multi" ? rec[f.k].join(", ") : rec[f.k]; if (sheet.preset[f.k]!==undefined) return sheet.preset[f.k]; return typeof f.def==="function"?f.def():(f.def!=null?f.def:""); };
  const shown = f => !(rec ? f.onlyNew : f.onlyEdit);
  const fh = sc.fields.filter(shown).map(f=>{
    const id = "f_"+f.k, v = val(f), cls = "field"+(f.full||f.type==="textarea"?" full":"")+(f.type==="checkbox"?" cb":"");
    let input;
    if (f.type==="select") input = `<select id="${esc(id)}">${f.opts().map(([k,l])=>`<option value="${esc(k)}"${String(v)===String(k)?" selected":""}>${esc(l)}</option>`).join("")}</select>`;
    else if (f.type==="textarea") input = `<textarea id="${esc(id)}">${esc(v)}</textarea>`;
    else if (f.type==="multi") input = `<div class="row" id="${esc(id)}">${f.opts().map((m,i)=>`<label class="chip" style="display:flex;gap:8px;align-items:center"><input type="checkbox" value="${esc(m)}"${(v||[]).includes(m)?" checked":""}>${esc(m)}</label>`).join("")}</div>`;
    else if (f.type==="weights"){ const w = (v && typeof v==="object") ? v : {}, mode = (rec && rec.splitMode) || "equal";
      return `<div class="${esc(cls)}" id="${esc(id)}" data-weights${mode==="equal"?" hidden":""}><span class="small" style="font-weight:500;color:var(--fg2)">${esc(f.label)}</span><div class="fields">${f.opts().map(m=>`<div class="field"><label for="${esc(id+"_"+m)}">${esc(m)}</label><input id="${esc(id+"_"+m)}" data-n="${esc(m)}" type="number" step="any" inputmode="decimal" placeholder="0" value="${esc(w[m]!=null?w[m]:"")}"></div>`).join("")}</div><span class="hint" id="wHint"></span></div>`; }
    else if (f.type==="route") return routeField();
    else if (f.type==="range") return rangeField(v, val(sc.fields.find(x=>x.k==="end")));
    else if (f.type==="rangeEnd") return "";
    else if (f.type==="checkbox") return `<div class="${esc(cls)}"><input type="checkbox" id="${esc(id)}"${v?" checked":""}><label for="${esc(id)}" style="color:var(--fg)">${esc(f.label)}</label></div>`;
    else input = `<input id="${esc(id)}" type="${esc(f.type)}"${f.type==="number"?' step="any" inputmode="decimal"':""} value="${esc(v)}"${f.req?" required":""}${f.upper?' style="text-transform:uppercase"':""}>`;
    return `<div class="${esc(cls)}"><label for="${esc(id)}">${esc(f.label)}${f.req?"":' <span style="font-weight:400">(optional)</span>'}</label>${input}${f.hint?`<span class="hint">${esc(f.hint)}</span>`:""}</div>`;
  }).join("");
  root.innerHTML = `<div class="scrim" data-act="scrim"><form class="sheet" id="sheetForm" role="dialog" aria-modal="true" aria-label="${esc(sc.title)}">
    <div class="row between sheet-head"><button type="button" class="btn ghost" data-act="close">Cancel</button><h2>${rec?"Edit":"Add"} ${esc(sc.title.toLowerCase())}</h2><button class="btn primary sm" type="submit">Save</button></div>
    <div class="fields">${fh}</div>
    <div id="formErr" class="small" style="color:var(--bad)"></div>
    <div class="row between">${(()=>{ if (!rec) return "<span></span>";
      const tr = shared ? shTrip(sheet.sec==="sharedTrips" ? rec.id : SH.open) : null;
      if (shared && sheet.sec!=="sharedTrips" && !canChange(rec, tr)) return "<span></span>";
      const leave = sheet.sec==="sharedTrips" && !amOwner(tr);
      return `<button type="button" class="btn danger" data-act="del">${sheet.confirmDelete?(leave?"Tap again to leave":"Tap again to delete"):(leave?"Leave trip":"Delete")}</button>`; })()}</div>
  </form></div>`;
  const first = root.querySelector("input,select,textarea"); if (first && !rec) setTimeout(()=>first.focus(),30);
  const freeG = rec && (sheet.sec==="trips" ? sharedOf(rec) : sheet.sec==="sharedTrips" && groupKind(rec)==="trip" ? rec : null);
  if (freeG && (freeG.memberUids||[]).length>1){ const box = document.createElement("div"), endF = root.querySelector("#f_end"); box.className = "field full stack who-free"; if (endF) endF.closest(".field").after(box); else root.querySelector("#formErr").before(box);
    const paint = () => { const a = (root.querySelector("#f_start")||{}).value, b = (root.querySelector("#f_end")||{}).value; box.innerHTML = a && b ? `<div class="small" style="font-weight:500">Who's free then</div>${whoFreeHtml(freeG.id, a, b)}` : ""; };
    ["#f_start","#f_end"].forEach(q=>{ const el = root.querySelector(q); if (el) el.addEventListener("input", paint); }); paint(); }
  const modeEl = root.querySelector("#f_splitMode");
  if (modeEl){ const paint = ()=>{ const m = modeEl.value, w = root.querySelector("[data-weights]"), sp = root.querySelector("#f_split");
      if (w) w.hidden = m==="equal"; if (sp) sp.closest(".field").hidden = m!=="equal";
      const h = root.querySelector("#wHint"); if (h) h.textContent = m==="exact" ? "The amounts need to add up to the bill" : m==="percent" ? "The percentages need to add up to 100" : m==="shares" ? "2 and 1 means one person pays twice as much" : ""; };
    modeEl.addEventListener("change", paint); paint(); }
  root.querySelector("#sheetForm").addEventListener("submit", ev=>{
    ev.preventDefault();
    const out = rec ? Object.assign({},rec) : Object.assign({id:uidGen()}, sheet.preset);
    for (const f of sc.fields.filter(shown)){
      const el = document.getElementById("f_"+f.k);
      if (f.type==="route"){ out.route = readRoute(); continue; }
      let v = f.type==="checkbox" ? el.checked : f.type==="weights" ? Object.fromEntries([...el.querySelectorAll("input[data-n]")].map(x=>[x.dataset.n, Number(x.value)||0]).filter(([,n])=>n>0)) : f.type==="multi" ? [...el.querySelectorAll("input:checked")].map(x=>x.value) : el.value.trim();
      if (f.upper && typeof v==="string") v = v.toUpperCase();
      if (f.type==="number" && v!=="") v = Number(v);
      if (f.type==="multi" && !v.length && (document.getElementById("f_splitMode")||{}).value!=="equal" && document.getElementById("f_splitMode")) v = [];
      else if (f.type==="multi" && !v.length){ document.getElementById("formErr").textContent = "Pick at least one person to split with"; return; }
      if (f.req && (v===""||v==null)){ document.getElementById("formErr").textContent = f.label+" is needed"; el.focus(); return; }
      out[f.k] = v;
    }
    if (sheet.sec==="sharedTrips" && (out.kind||"trip")==="trip" && (!out.start || !out.end)){ document.getElementById("formErr").textContent = "A trip needs a start and an end date"; return; }
    if (sheet.sec==="sharedExp"){
      const m = out.splitMode || "equal", w = out.shares || {}, names = Object.keys(w), sum = names.reduce((a,n)=>a+w[n],0), amt = Number(out.amount)||0;
      if (m==="equal"){ delete out.shares; out.splitMode = "equal"; }
      else {
        const err = !names.length ? "Give at least one person a part" : m==="exact" && Math.abs(sum-amt)>0.011 ? `The amounts add up to ${r2(sum)}, not ${r2(amt)}` : m==="percent" && Math.abs(sum-100)>0.011 ? `The percentages add up to ${r2(sum)}, not 100` : "";
        if (err){ document.getElementById("formErr").textContent = err; return; }
        out.split = names;
      }
    }
    if ((sheet.sec==="trips"||sheet.sec==="sharedTrips") && out.end && out.start && out.end < out.start){ document.getElementById("formErr").textContent = "The trip ends before it starts\nCheck the dates"; return; }
    if (sheet.sec==="stays" && out.checkout < out.checkin){ document.getElementById("formErr").textContent = "Check-out is before check-in\nCheck the dates"; return; }
    if (shared){
      const sec = sheet.sec;
      if (sec==="sharedTrips"){ out.members = [...new Set(String(out.members).split(",").map(x=>x.trim()).filter(Boolean))]; if (!rec){ out.createdAt = Date.now(); out.memberUids = [uid]; out.ownerUid = uid; out.id = db.collection("shared").doc().id; } }
      const tid = sec==="sharedTrips" ? out.id : SH.open;
      if (sec==="sharedExp"){ const tr = shTrip(tid); out.tripAmt = Math.round(Number(out.amount)*rate(out.cur)/rate(tr.cur||"EUR")*100)/100; }
      if ((sec==="sharedPlans" || sec==="sharedExp" || sec==="sharedIdeas") && !rec){ out.by = myName(); out.createdAt = Date.now(); out.createdBy = uid; }
      if (sec==="sharedIdeas" && !rec) out.votes = {[uid]:true};
      closeSheet(); shWrite(sec, tid, out).then(ok=>{ if (ok){ pulse(out.id); toast(rec?"Saved":"Added"); if (sec==="sharedTrips" && !rec){ ui.tab = "travel"; SH.waitUntil = Date.now()+5000;
            if ((out.kind||"trip")==="trip"){ addMirror(out); save("trips"); ui.travelSeg = "trips"; ui.openTrip = "sh-"+out.id; ui.tripSeg = "plan"; SH.open = out.id; }
            else { ui.travelSeg = "friends"; ui.openTrip = null; SH.open = out.id; SH.seg = "plan"; }
            render(); } } });
      return;
    }
    if (!rec && sheet.sec==='expenses') out.createdAt = Date.now();
    if (sheet.sec==='expenses' && (!rec || rec.cur!==out.cur || !(Number(out.fx)>0))) out.fx = liveFx(out.cur);
    if (sheet.sec==='recurring') out.day = Number(String(out.next).slice(8,10));
    if (sheet.sec==='journal' && !out.tripId){ const tr = S.trips.find(t=>t.start<=out.date && out.date<=t.end); if (tr) out.tripId = tr.id; }
    let packFrom = null, fromTripPage = false; if (sheet.sec==="packlists" && !rec){ packFrom = out.from || ""; delete out.from; fromTripPage = !!(sheet.preset && sheet.preset.tripId); }
    const packTrip = sheet.preset && sheet.preset.tripId;
    if (sheet.sec==="classes"){ if (out.date) out.day = String(dowIdx(out.date)); else delete out.date; }
    const list = S[sheet.sec]; const i = list.findIndex(x=>x.id===out.id);
    if (i>=0) list[i] = out; else list.push(out);
    if (packFrom!==null){ packFill(out.id, packFrom); closeSheet(); save("packlists","packing"); pulse(out.id); toast("List created"); if (!fromTripPage){ ui.tab = "more"; ui.more = "packing"; ui.packList = out.id; render(); } else if (ui.openTrip===packTrip){ ui.tripSeg = "pack"; render(); } return; }
    if (sheet.sec==="modules"){ const old = rec ? modKey(rec) : null; S.classes.forEach(c=>{ if (old && modKey(c)===old){ c.code = out.code; c.name = out.name; if (out.prof) c.prof = out.prof; if (out.ects!=="" && out.ects!=null) c.ects = out.ects; } }); S.deadlines.forEach(d=>{ if (old && rec.code && d.course===rec.code) d.course = out.code; else if (old && !rec.code && d.course && d.course.toLowerCase()===String(rec.name).toLowerCase()) d.course = out.code||out.name; }); if (ui.mod===old) ui.mod = modKey(out); closeSheet(); save("modules","classes","deadlines"); toast(rec?"Saved":"Added"); return; }
    if (sheet.sec==="trips" && !sheet.clashOk){ const c = examClash(out.start, out.end); if (c){ sheet.clashOk = true; document.getElementById("formErr").textContent = `${c.title} is on ${fmtDW(c.due)}\nTap Save again to keep these dates`; return; } }
    let more = [];
    if (sheet.sec==="trips" && !rec){ const rows = out.route || []; delete out.route;
      if (!rows.length){ document.getElementById("formErr").textContent = "Add at least one stop with a city or country"; return; }
      if (out.end < out.start){ document.getElementById("formErr").textContent = "The trip ends before it starts"; return; }
      Object.assign(out, {dest: rows[0].city, cc: rows[0].cc, transport: rows[0].by});
      if (!out.name) out.name = rows.map(r=>r.city||ccName(r.cc)).join(", ");
      more = rows.slice(1).map(r=>({id:uidGen(), tripId:out.id, city:r.city, cc:r.cc, transport:r.by, date: r.date && r.date>=out.start && r.date<=out.end ? r.date : out.end})); }
    if (sheet.sec==="trips"){ tripSaved(out, rec); if (more.length) S.stops.push(...more); closeSheet(); save("trips","stops"); if (rec && out.sharedId && shTrip(out.sharedId) && ["name","start","end"].some(k=>rec[k]!==out[k])) db.collection("shared").doc(out.sharedId).update({name:out.name, start:out.start, end:out.end}).catch(()=>toast("Saved for you only\nYour friends' copy didn't update")); pulse(out.id); toast(rec?"Saved":"Added"); if (!rec){ ui.tab = "travel"; ui.travelSeg = "trips"; ui.openTrip = out.id; ui.tripSeg = "plan"; render(); } return; }
    const sec = sheet.sec; closeSheet(); if (sec==='recurring' && runRecurring()) save(sec,'expenses'); else save(sec); pulse(out.id); toast(rec?"Saved":"Added");
  });
}
function renderSettingsSheet(root){
  const st = S.settings;
  const rateRows = CURRENCIES.filter(c=>c!=="SGD").map(c=>`<div class="field"><label for="r_${c}">1 ${c} in SGD</label><input id="r_${c}" type="number" step="any" value="${esc(st.rates[c]!=null?st.rates[c]:"")}"></div>`).join("");
  root.innerHTML = `<div class="scrim" data-act="scrim"><form class="sheet" id="setForm" role="dialog" aria-modal="true" aria-label="Exchange details">
    <div class="row between"><h2>Exchange details</h2><button type="button" class="btn ghost" data-act="close">Cancel</button></div>
    <div class="fields">
      <div class="field"><label for="s_hcity">Home city</label><input id="s_hcity" value="${esc(st.homeCity||"")}" placeholder="${esc(placeName(homePlace())||"")}"></div>
      <div class="field"><label for="s_hcountry">Home country</label><select id="s_hcountry">${COUNTRY_OPTS().map(([c,n])=>`<option value="${c}"${c===(ccFromName(st.homeCountry)||(homePlace()||{}).cc||"")?" selected":""}>${esc(n)}</option>`).join("")}</select></div>
      <div class="field"><label for="s_city">Exchange city</label><input id="s_city" value="${esc(st.city)}"></div>
      <div class="field"><label for="s_country">Exchange country</label><select id="s_country">${COUNTRY_OPTS().map(([c,n])=>`<option value="${c}"${c===ccFromName(st.country)?" selected":""}>${esc(n)}</option>`).join("")}</select></div>
      <div class="field full"><label for="s_school">Exchange school</label><input id="s_school" value="${esc(st.school)}"></div>
      <div class="field full"><label for="s_name">Your name (for shared trips)</label><input id="s_name" value="${esc(st.myName||"")}"></div>
      <div class="field full"><span class="small" style="font-weight:400;color:var(--muted)">IE 2026–27 semester</span><div class="row">${SEMESTERS.map((x,i)=>`<button type="button" class="chip" data-act="semester" data-i="${esc(i)}">${x[0]}, ${fmtD(x[1])} – ${fmtD(x[2])}</button>`).join("")}</div></div>
      <div class="field"><label for="s_start">You arrive</label><input id="s_start" type="date" value="${esc(st.start)}"></div>
      <div class="field"><label for="s_end">You leave</label><input id="s_end" type="date" value="${esc(st.end)}"></div>
      <div class="field full small muted">Your money pot, daily budget and before-you-left spending run between these dates, so use when you land and when you fly home</div>
      <div class="field"><label for="s_home">Home currency</label><select id="s_home">${CURRENCIES.map(c=>`<option${c===st.home?" selected":""}>${c}</option>`).join("")}</select></div>
      <div class="field"><label for="s_local">Local currency</label><select id="s_local">${CURRENCIES.map(c=>`<option${c===st.local?" selected":""}>${c}</option>`).join("")}</select></div>
      <div class="field full"><label for="s_budget">Monthly budget (home currency)</label><input id="s_budget" type="number" step="any" value="${esc(st.budget)}"></div>
      ${SH.status==="ready"?`<div class="field full cb"><input type="checkbox" id="s_busy"${st.shareBusy!==false?" checked":""}><label for="s_busy" style="color:var(--fg)">Friends on a shared trip see when I'm busy</label></div><div class="field full small muted">Only dates, never what or where</div>`:""}
    </div>
    <details><summary class="small" style="cursor:pointer;font-weight:500">Exchange rates</summary>
      <div class="fields">${rateRows}</div></details>
    <div class="row" style="justify-content:flex-end"><button class="btn primary" type="submit">Save</button></div>
  </form></div>`;
  root.querySelector("#setForm").addEventListener("submit", ev=>{
    ev.preventDefault();
    const g = id => document.getElementById(id).value.trim();
    Object.assign(st,{myName:g("s_name"),homeCity:g("s_hcity"),homeCountry:ccName(g("s_hcountry")),city:g("s_city"),country:ccName(g("s_country")),school:g("s_school"),start:g("s_start"),end:g("s_end"),home:g("s_home"),local:g("s_local"),budget:Number(g("s_budget"))||0});
    const busyEl = document.getElementById("s_busy"); if (busyEl) st.shareBusy = busyEl.checked;
    CURRENCIES.filter(c=>c!=="SGD").forEach(c=>{ const v = Number(g("r_"+c)); if (v>0) st.rates[c]=v; });
    st.rates.SGD = 1;
    closeSheet(); save("settings"); toast("Saved");
  });
}

/* ---------- views ---------- */
const TABS = [["home","Today",I.home],["money","Money",I.money],["travel","Travel",I.travel],["school","School",I.school],["more","More",I.more]];
// The white pill in the tab bar glides to the new tab and the icons slide into their new places
function renderTabs(){
  const row = document.getElementById("tabs"), was = new Map(), wasOn = row.querySelector('[aria-current="page"]');
  row.querySelectorAll("button").forEach(b=>was.set(b.dataset.k, b.getBoundingClientRect()));
  const pill = wasOn ? {k:wasOn.dataset.k, x:wasOn.offsetLeft, w:wasOn.offsetWidth} : null;
  row.innerHTML = TABS.map(([k,l,ic])=>ui.tab===k ? `<button data-act="tab" data-k="${esc(k)}" aria-current="page">${ic}<span>${l}</span></button>` : `<button data-act="tab" data-k="${esc(k)}" aria-label="${esc(l)}">${ic}</button>`).join("");
  document.getElementById("fabSlot").innerHTML = fabFor();
  const on = row.querySelector('[aria-current="page"]'); if (!on) return;
  const x = on.offsetLeft, w = on.offsetWidth, anim = MOTION() && pill && pill.k!==on.dataset.k;
  row.classList.add("tab-ni"); row.style.setProperty("--tx", (anim ? pill.x : x)+"px"); row.style.setProperty("--tw", (anim ? pill.w : w)+"px");
  void row.offsetWidth; row.classList.remove("tab-ni"); void row.offsetWidth;
  if (!anim) return;
  row.style.setProperty("--tx", x+"px"); row.style.setProperty("--tw", w+"px");
  row.querySelectorAll("button").forEach(b=>{ const o = was.get(b.dataset.k); if (!o) return; const n = b.getBoundingClientRect(), dx = (o.left+o.width/2) - (n.left+n.width/2);
    if (Math.abs(dx) > .5) b.animate([{transform:`translateX(${dx}px)`}, {transform:"none"}], {duration:320, easing:"cubic-bezier(.3,.7,.2,1)"}); });
}
// The + button can come and go after the tabs are drawn (the map hides it), which resizes the bar: move the pill with it
function placePill(){
  const row = document.getElementById("tabs"), on = row && row.querySelector('[aria-current="page"]'); if (!on || !on.offsetWidth) return;
  row.style.setProperty("--tx", on.offsetLeft+"px"); row.style.setProperty("--tw", on.offsetWidth+"px");
}
if (window.ResizeObserver) new ResizeObserver(placePill).observe(document.getElementById("tabs"));
if (document.fonts) document.fonts.ready.then(placePill);
// The app scrolls inside #app, between a header and tab bar that never move, like a native app.
// The browser page itself never scrolls, so on iPhone the address bar and tab bar stay put.
const SC = () => document.getElementById("app");
function topBar(title, back){
  // Same header on every page: title on the left, Back on sub-pages
  return `<header class="top${SC().scrollTop>4?" stuck":""}" id="topbar"><h1>${title==="OneExchange"?'<img class="top-mark" src="icons/mark-gradient.svg" alt="" width="24" height="24">':""}${esc(title)}</h1><div class="top-r">${ui.tab==="money"?syncBadge():""}${back||""}</div></header>`;
}
function renderTop(){}
// Belt and braces for iPhone: if anything ever scrolls sideways (page or sheet), put it straight back
document.addEventListener("scroll", e=>{ const t = e.target;
  if (t && t.scrollLeft) t.scrollLeft = 0;
  if (window.scrollX) window.scrollTo(0, window.scrollY); }, {capture:true, passive:true});   // the header no longer shows save state
document.addEventListener("scroll", e=>{ if (e.target.id!=="app") return; const el = document.getElementById("topbar"); if (el) el.classList.toggle("stuck", e.target.scrollTop>4); }, {capture:true, passive:true});

function examplesBanner(){
  if (ui.tab!=="home") return "";
  const nothing = SECTIONS.slice(1).every(k=>!S[k].length);
  if (nothing && !DEMO.on) return `<div class="expill"><span>Nothing here yet</span><span class="row"><button class="btn sm" data-act="settings">Set details</button><button class="btn sm primary" data-act="demo">Look around</button></span></div>`;
  return "";
}

// One muted line: the time where you are and at home, and today's rate
function clockLine(){
  const cl = clockList(), parts = [];
  if (cl.length > 1) [cl[0], cl[cl.length-1]].forEach(k=>parts.push(`<span class="num" data-tz="${esc(k.tz)}">${clockTime(k.tz)}</span> ${esc(placeName(k.p))}`));
  const c = fxCur(), st = S.settings, h = H(), r = st.rates||{};
  if (c && r[c]!=null && r[h]!=null){ const one = rate(c); parts.push(`<span class="num">${cash(1, c, 0)} ${cash(one, h, one<0.1?4:2)}</span>`); }
  return parts.length ? `<div class="hero-line">${parts.join(" · ")}</div>` : "";
}
/* ---------- hero photos ----------
   A free-licensed photo of the place from Wikipedia, with its credit. The hero keeps its size and shows a warm sky
   until (or unless) the photo arrives. Found photos, and places with none, are remembered for 30 days. */
const HERO = {key:"ox.heroPhoto.v1", map:null, nodes:new Map(), busy:new Set(), failed:new Map()};
const HERO_TTL = 30*864e5, HERO_SKIP = /montage|collage|collag|mosaic|map|flag|coat|logo|locator|\.svg$/i;
const HERO_API = "https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*";
function heroMap(){ if (!HERO.map){ try { HERO.map = JSON.parse(localStorage.getItem(HERO.key))||{}; } catch(e){ HERO.map = {}; } } return HERO.map; }
const heroShell = (cls, place, inner, attrs) => `<section class="${cls} photo-hero"${attrs||""}><div class="hero-bg" data-place="${esc(place||"")}"></div><div class="hero-float"><div class="hero-credit"></div><div class="hero-glass glass">${inner}</div></div></section>`;
function tripPlace(tr){
  const s = tripStops(tr)[0];
  return (s && placeName(s)) || String(tr.dest||"").split(",")[0].trim() || ccName(tripCC(tr)) || tr.name || "";
}
// Runs right after a redraw: the same <img> moves into the new hero, so a redraw never blinks or fades again
function paintHeroes(){
  document.querySelectorAll("#app .hero-bg").forEach(el=>{
    const place = el.dataset.place.trim(), id = place.toLowerCase(); if (!id) return;
    const hit = heroMap()[id];
    if (hit && hit.src) mountHero(el, id, hit);
    if (!hit || Date.now()-hit.ts > HERO_TTL) fetchHero(place, id);
  });
}
function mountHero(el, id, hit){
  let n = HERO.nodes.get(id);
  if (!n || n.src!==hit.src){
    const img = new Image(), link = document.createElement("a");
    n = {src:hit.src, img, link};
    img.alt = ""; img.decoding = "async";
    link.target = "_blank"; link.rel = "noopener"; link.hidden = true; if (/^https:/.test(hit.href)) link.href = hit.href;
    const who = document.createElement("span"), lic = document.createElement("span");
    who.textContent = "Photo: " + (hit.artist || "Wikimedia Commons"); lic.textContent = hit.license ? ", "+hit.license : "";
    link.append(who, lic);
    img.onload = ()=>{ img.classList.add("on"); link.hidden = false; };
    img.onerror = ()=>{ img.remove(); link.remove(); HERO.nodes.delete(id); };
    img.src = hit.src;
    HERO.nodes.set(id, n);
  }
  if (n.img.parentNode!==el) el.replaceChildren(n.img);
  const slot = el.parentElement.querySelector(".hero-credit");
  if (slot && n.link.parentNode!==slot) slot.replaceChildren(n.link);
}
async function fetchHero(place, id){
  if (HERO.busy.has(id) || navigator.onLine===false || Date.now()-(HERO.failed.get(id)||0) < 60000) return;
  HERO.busy.add(id);
  const page = async q => { const r = await fetch(HERO_API+q); if (!r.ok) throw new Error("photo "+r.status); const j = await r.json(); if (!j.query) throw new Error("photo reply"); return Object.values(j.query.pages||{})[0] || {}; };
  try {
    const name = (await page("&redirects=1&prop=pageimages&piprop=name&pilicense=free&titles="+encodeURIComponent(place))).pageimage;
    let entry = {src:""};
    if (name && !HERO_SKIP.test(name)){
      const info = ((await page("&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=1280&titles="+encodeURIComponent("File:"+name))).imageinfo||[])[0];
      if (info && info.thumburl){
        const meta = info.extmetadata||{}, plain = v => new DOMParser().parseFromString(String(v||""), "text/html").body.textContent.replace(/\s+/g," ").trim();
        entry = {src:info.thumburl, artist:plain((meta.Artist||{}).value), license:plain((meta.LicenseShortName||{}).value), href:info.descriptionurl||""};
      }
    }
    entry.ts = Date.now(); heroMap()[id] = entry;
    try { localStorage.setItem(HERO.key, JSON.stringify(HERO.map)); } catch(e){}
    paintHeroes();
  } catch(e){ HERO.failed.set(id, Date.now()); }
  finally { HERO.busy.delete(id); }
}
window.addEventListener("online", ()=>{ HERO.failed.clear(); paintHeroes(); });
function todayHero(){
  const st = S.settings, t = today();
  if (!st.start || !st.end) return heroShell("today-hero", st.city, `<button class="btn primary" data-act="settings">Set your dates</button>`);
  const total = Math.max(1, daysBetween(st.start, st.end)), into = daysBetween(st.start, t), city = st.city || "your exchange";
  let top = "", num, sub;
  if (into < 0){ num = -into; sub = `${num===1?"day":"days"} until ${esc(city)}`; }
  else if (into > total){ num = total + 1; sub = "days abroad"; }
  else { top = `<div class="hero-day">Day</div>`; num = into + 1; const left = daysBetween(t, st.end); sub = `${left} day${left===1?"":"s"} to go`; }
  return heroShell("today-hero", st.city, `${top}<div class="hero-num">${num}</div><div class="hero-sub">${sub}</div>${clockLine()}`);
}
// The one thing that matters most on a day: trip or flight, then exam or deadline, then class
function dayMark(d){
  if (S.flights.some(f=>(f.dep||"").slice(0,10)===d)) return ["flight", "plane", "blue"];
  if (S.trips.some(tr=>tr.start<=d && d<=tr.end)) return ["trip", "map", "teal"];
  const dl = S.deadlines.filter(x=>x.due===d && (x.kind==="Exam" || !x.done)).sort((a,b)=>(b.kind==="Exam")-(a.kind==="Exam"))[0];
  if (dl){ const [ic, c] = ITILE[dl.kind] || ["file","rose"]; return [dl.kind==="Exam" ? "exam" : "deadline", ic, c]; }
  if (classesOn(d).length) return ["class", "book", "blue"];
  return null;
}
function weekCard(){
  const cur = L(), t = today(), ws = weekStart(t), days = [...Array(7)].map((_,i)=>addDays(ws,i));
  const per = days.map(x=>S.expenses.filter(e=>e.date===x).reduce((s,e)=>s+myShareIn(e,cur),0));
  const B = monthBudget(cur), left = B ? days.reduce((s,x)=>s+B/dim(x.slice(0,7)),0) - per.reduce((a,b)=>a+b,0) : null;
  const max = Math.max(...per, 1), BH = 76;
  const cols = days.map((x,i)=>{
    const isT = x===t, fut = x>t, mk = dayMark(x), v = per[i], label = isT ? "Today" : DAYS[i];
    const h = fut ? 8 : v>0 ? Math.max(8, Math.round(v/max*BH)) : 6;
    return `<button class="wk-d${isT?" now":""}${fut?" fut":""}" data-act="mScreen" data-k="expenses" data-view="day" data-date="${x}" aria-label="${esc(fmtDW(x))}, ${fut?"nothing spent yet":cash(v,cur,0)+" spent"}${mk?", "+mk[0]:""}">
      <span class="wk-l">${label}</span><span class="wk-ic${mk?" "+mk[2]:""}">${mk?svg(mk[1]):""}</span>
      <span class="wk-bar"><b class="num">${!fut && v>0 ? cash(v,cur,0) : ""}</b><i style="height:${h}px"></i></span></button>`; }).join("");
  const total = per.reduce((a,b)=>a+b,0);
  const aria = `Spending this week, ${cash(total,cur,0)} so far: ` + days.map((x,i)=>`${DAYS[i]} ${x>t?"none yet":cash(per[i],cur,0)}`).join(", ");
  const leftH = left==null ? "" : left >= 0 ? `<span class="wk-left num">${cash(left,cur,0)} left</span>` : `<span class="wk-left over num">${cash(-left,cur,0)} over</span>`;
  return `<section class="stack"><div class="sect-head"><h2>This week</h2>${leftH}</div><div class="card wk" role="group" aria-label="${esc(aria)}">${cols}</div></section>`;
}
function upRow(kind, title, right, act, label){
  const inner = `${itile(kind, label)}<span class="up-t">${esc(title)}</span><span class="up-r num">${esc(right)}</span>`;
  return act ? `<button class="up-row" ${act}>${inner}</button>` : `<div class="up-row static">${inner}</div>`;
}
function viewHome(){
  const t = today(), now = pad(new Date().getHours())+":"+pad(new Date().getMinutes()), nowStr = t+"T"+now;
  const horizon = addDays(t, 30), next = [];
  const add = (d, tm, h) => next.push({d, tm: tm||"99:99", h});
  // today's remaining classes
  classesOn(t).filter(c=>!c.end || c.end>=now).forEach(c=>add(t, c.start, upRow("Classes", c.name, c.start, `data-act="module" data-k="${esc(modKey(c))}"`)));
  // documents expiring
  S.wallet.filter(w=>w.expiry && daysBetween(t,w.expiry)<=60).forEach(w=>{ const gone = daysBetween(t,w.expiry)<0; add(gone?t:w.expiry, "", upRow("Visa / permit", w.name, gone?"expired":rel(w.expiry), `data-act="more" data-k="wallet"`)); });
  S.flights.filter(f=>f.dep>=nowStr).sort((a,b)=>a.dep.localeCompare(b.dep)).slice(0,2).forEach(f=>add(f.dep.slice(0,10), fmtTime(f.dep), upRow("Flight", `${f.from} to ${f.to}`, f.dep.slice(0,10)===t ? fmtTime(f.dep) : rel(f.dep), `data-act="edit" data-sec="flights" data-id="${esc(f.id)}"`)));
  S.stays.filter(s=>s.checkin>=t).sort((a,b)=>a.checkin.localeCompare(b.checkin)).slice(0,1).forEach(s=>add(s.checkin, "", upRow("Stay", s.name, rel(s.checkin), `data-act="edit" data-sec="stays" data-id="${esc(s.id)}"`)));
  S.deadlines.filter(d=>(d.kind==="Exam"||!d.done) && d.due>=t && d.due<=horizon).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,3).forEach(d=>add(d.due, d.time, upRow(d.kind, d.title, d.due===t && d.time ? d.time : rel(d.due), `data-act="edit" data-sec="deadlines" data-id="${esc(d.id)}"`)));
  S.trips.filter(tr=>tr.start>=t).sort((a,b)=>a.start.localeCompare(b.start)).slice(0,1).forEach(tr=>add(tr.start, "", upRow("Trip", tr.name, rel(tr.start), `data-act="trip" data-id="${esc(tr.id)}"`)));
  // holidays where you'll be that day, and school breaks during your exchange
  holidaysAhead(60).slice(0,2).forEach(c=>add(c.d, "", upRow(c.brk?"Break":"Holiday", c.t, rel(c.d))));
  const rows = next.filter(n=>n.d<=horizon).sort((a,b)=>a.d.localeCompare(b.d) || a.tm.localeCompare(b.tm)).slice(0,5);
  const nextH = rows.length ? `<div class="stack up-list">${rows.map(n=>n.h).join("")}</div>` : `<div class="empty">Nothing in the next 30 days</div>`;
  return `<div class="today">` + todayHero() + examplesBanner() + travelDayCard() + recapCard() + weekCard() +
    `<section class="stack"><div class="sect-head"><h2>Coming up</h2></div>${nextH}</section></div>`;
}
// The part of a stay's price that falls inside a trip. Your student flat isn't a trip cost.
function stayCost(x, tr){
  if (x.kind==="Student housing" || !x.price) return 0;
  const nights = Math.max(1, daysBetween(x.checkin, x.checkout));
  const a = x.checkin > tr.start ? x.checkin : tr.start, endNight = addDays(tr.end, 1), b = x.checkout < endNight ? x.checkout : endNight;
  return toHome(x.price, x.cur) * Math.max(0, Math.min(nights, daysBetween(a, b))) / nights;
}
function rel(s){ const n = daysBetween(today(), s.slice(0,10)); if (n===0) return "today"; if (n===1) return "tomorrow"; if (n===-1) return "yesterday"; return n>0 ? `in ${n} days` : `${-n} days ago`; }

function monthExpenses(m){ return S.expenses.filter(e=>(e.date||"").slice(0,7)===m); }

/* ---------- money model ----------
   Every expense keeps the rate it was logged at (fx = 1 unit in SGD), so past totals never move
   when the euro does. Expenses are living costs, travel, or "before you left" (pre); living costs
   count against the monthly budget, trips against their own budget, and the semester pot covers both. */
const SYM = {EUR:"€",GBP:"£",SGD:"S$",USD:"US$"};
const NO_CENTS = ["JPY","KRW","IDR","HUF","ISK"];
function cash(v, cur, dp){
  cur = cur || L(); const n = Number(v)||0, a = Math.abs(n);
  const d = dp!=null ? dp : NO_CENTS.includes(cur) || a>=100 || Math.abs(a-Math.round(a))<0.005 ? 0 : 2;
  return (n<0?"−":"")+esc(SYM[cur]||cur+" ")+a.toLocaleString("en-GB",{minimumFractionDigits:d,maximumFractionDigits:d});
}
const H = () => S.settings.home || "USD";
const L = () => S.settings.local || H();
// 1 unit of cur in SGD today; an unknown currency counts as the home currency, like rate() does
function liveFx(cur){ const r = S.settings.rates||{}; if (cur==="SGD") return 1; if (r[cur]!=null) return r[cur]; return r[H()]||1; }
const fxOf = e => Number(e.fx)>0 ? Number(e.fx) : liveFx(e.cur||H());
function inCur(e, cur){ const amt = Number(e.amount)||0; if ((e.cur||H())===cur) return amt; return amt*fxOf(e)/liveFx(cur); }
const conv = (amt, from, to) => from===to ? (Number(amt)||0) : (Number(amt)||0)*liveFx(from)/liveFx(to);
// Each person's part of a personal expense, in its own currency ("me" is you): equal, or by the amounts or shares saved on it
function partsOf(e){
  const amt = Number(e.amount)||0, w = e.splitMode && e.splitMode!=="equal" && e.shares && typeof e.shares==="object" ? Object.entries(e.shares).filter(([,x])=>Number(x)>0) : [];
  if (w.length){ const tot = w.reduce((s,[,x])=>s+Number(x),0); return Object.fromEntries(w.map(([n,x])=>[n, amt*Number(x)/tot])); }
  const who = ["me"].concat(splitNames(e.splitWith)).filter((n,i,a)=>a.findIndex(x=>sameName(x,n))===i); return Object.fromEntries(who.map(n=>[n, amt/who.length]));
}
const myFrac = e => { const amt = Number(e.amount)||0; return amt ? (partsOf(e).me||0)/amt : 1; };
const isSplit = e => Object.keys(partsOf(e)).some(n=>n!=="me");
function myShareIn(e, cur){ if (e.settle) return 0; return inCur(e, cur)*myFrac(e); }
// Who owes who from personal expenses, in the home currency: positive = they owe you
function balancesOf(list){
  const bal = {}, spell = new Map(knownPeople().map(n=>[n.toLowerCase(), n])), add = (n, v) => { n = spell.get(cleanName(n).toLowerCase()) || cleanName(n); bal[n] = (bal[n]||0)+v; };
  list.forEach(e=>{
    if (e.settle){ add(e.person, -Number(e.delta||0)); return; }
    if (!isSplit(e)) return;
    const parts = partsOf(e), amt = Number(e.amount)||0, f = amt ? inCur(e, H())/amt : 0;
    if (isMe(e.paidBy)) Object.entries(parts).forEach(([n,v])=>{ if (n!=="me") add(n, v*f); });
    else add(e.paidBy, -(parts.me||0)*f);
  });
  return bal;
}
function myShare(e){ return myShareIn(e, H()); }
function kindOf(e){
  if (e.kind) return e.kind;
  if (S.settings.start && e.date && e.date < S.settings.start) return "pre";
  return e.tripId || e.cat==="Travel" ? "travel" : "living";
}
const KIND_LABEL = {living:"Living", travel:"Travel", pre:"Before you left"};
const CC_CUR = {CZ:"CZK",GB:"GBP",CH:"CHF",HU:"HUF",PL:"PLN",SE:"SEK",NO:"NOK",DK:"DKK",IS:"ISK",TR:"TRY",RO:"RON",BG:"BGN",MA:"MAD",US:"USD",JP:"JPY",SG:"SGD"};
const tripOn = d => S.trips.find(t=>t.start<=d && d<=t.end);
const tripCur = tr => (tr && CC_CUR[tripCC(tr)]) || L();
const dim = m => { const [y,mo] = m.split("-").map(Number); return new Date(y,mo,0).getDate(); };
function addMonth(d, day){ const [y,m] = d.split("-").map(Number); const nx = new Date(y, m, 1); const ym = nx.getFullYear()+"-"+pad(nx.getMonth()+1); return ym+"-"+pad(Math.min(day||Number(d.slice(8,10)), dim(ym))); }
const weekStart = d => addDays(d, -dowIdx(d));
const catColor = c => CAT_COLORS[c] || "#8C7B6B";
const CAT_ICON = {"Accommodation":"house","Food":"food","Groceries":"cart","Transport":"train","Travel":"plane","School":"campus","Fun":"star","Shopping":"shop","Phone & bills":"phone","Other":"wallet","Shared trips":"travel"};
// A category's icon in a circle of its colour
const catIc = c => `<span class="cat-ic" style="--c:${esc(catColor(c))}" aria-hidden="true">${svg(CAT_ICON[c]||"wallet")}</span>`;
const catName = c => c==="Rent" ? "Accommodation" : (c||"Other");

// One-off tidy-ups: lock a rate on expenses from before rates were saved, and Rent becomes Accommodation.
function moneyMigrate(){
  let ch = false;
  S.expenses.forEach(e=>{ if (!(Number(e.fx)>0) && !e.settle){ e.fx = liveFx(e.cur||H()); ch = true; } if (e.cat==="Rent"){ e.cat = "Accommodation"; ch = true; } });
  (S.recurring||[]).forEach(r=>{ if (r.cat==="Rent"){ r.cat = "Accommodation"; ch = true; } });
  return ch;
}
// Recurring costs log themselves on their day. The id is fixed per payment, so two phones never log one twice.
function runRecurring(){
  const t = today(); let ch = false;
  (S.recurring||[]).forEach(r=>{
    let guard = 0;
    while (r.next && r.next <= t && guard++ < 24){
      const id = "r_"+r.id+"_"+r.next;
      if (!S.expenses.some(e=>e.id===id)) S.expenses.push({id, date:r.next, cat:r.cat||"Other", note:r.note||"", amount:Number(r.amount)||0, cur:r.cur||L(), paidBy:"me", splitWith:"", tripId:"", paidWith:r.paidWith||"", kind:"living", recurId:r.id, fx:liveFx(r.cur||L()), createdAt:Date.now()});
      r.next = addMonth(r.next, r.day); ch = true;
    }
  });
  return ch;
}
function moneyTick(){
  if (CLOUD.uid && !CLOUD.ready) return;   // wait until the account has loaded, so nothing is logged from a stale copy
  const a = moneyMigrate(), b = runRecurring();
  if (a || b) save("expenses","recurring");
}

// Living costs for a month, in cur, split by before today / today
function livingSpend(m, cur){
  const t = today(); let before = 0, todayAmt = 0, total = 0;
  S.expenses.forEach(e=>{ if ((e.date||"").slice(0,7)!==m || kindOf(e)!=="living") return; const v = myShareIn(e, cur); total += v; if (e.date===t) todayAmt += v; else if (e.date < t) before += v; });
  return {before, today:todayAmt, total};
}
// Recurring payments still to come this month (living costs not logged yet)
function dueThisMonth(cur){
  const t = today(), end = t.slice(0,7)+"-"+pad(dim(t.slice(0,7)));
  return (S.recurring||[]).filter(r=>r.next && r.next>t && r.next<=end).map(r=>({r, amt:conv(r.amount, r.cur||L(), cur)}));
}
function monthBudget(cur){ return (Number(S.settings.budget)||0)/liveFx(cur)*liveFx(H()); }
function safeToday(){
  const t = today(), tr = tripOn(t);
  if (tr && Number(tr.budget)>0){
    const cur = tripCur(tr), budget = conv(tr.budget, H(), cur);
    let before = 0, now = 0;
    S.expenses.filter(e=>e.tripId===tr.id).forEach(e=>{ const v = myShareIn(e, cur); if (e.date===t) now += v; else before += v; });
    const left = Math.max(1, daysBetween(t, tr.end)+1), allow = (budget-before)/left;
    return {cur, safe:allow-now, allow, trip:tr};
  }
  const cur = L(), B = monthBudget(cur); if (!B) return null;
  const m = t.slice(0,7), sp = livingSpend(m, cur), due = dueThisMonth(cur).reduce((s,x)=>s+x.amt,0);
  const left = dim(m) - Number(t.slice(8,10)) + 1, allow = (B - sp.before - due)/left;
  return {cur, safe:allow - sp.today, allow, B, spent:sp.total, due};
}
function potInfo(){
  const st = S.settings, h = H();
  if (!st.start || !st.end) return null;
  const [sy,sm] = st.start.split("-").map(Number), [ey,em] = st.end.split("-").map(Number), months = Math.max(1,(ey-sy)*12+(em-sm)+1);
  let pot = 0;
  (S.income||[]).forEach(i=>{ pot += conv(i.amount, i.cur||h, h) * (i.monthly ? months : 1); });
  (S.owed||[]).forEach(o=>{ if (o.received) pot += conv(o.amount, o.cur||L(), h); });
  let pre = 0, used = 0;
  S.expenses.forEach(e=>{ const v = myShare(e); if (kindOf(e)==="pre") pre += v; else used += v; });
  used += sharedMine().reduce((s,x)=>s+x.share,0);
  const avail = pot - pre, total = Math.max(1, daysBetween(st.start, st.end)+1), into = Math.min(total, Math.max(0, daysBetween(st.start, today())+1));
  const expected = avail * into/total;
  return {pot, pre, used, avail, months, into, total, ahead: expected-used, started: today() >= st.start};
}
// Where the money went, in cur: by category, for this month or the whole semester (trips included, before-you-left kept out)
function whereItWent(period, cur){
  const m = today().slice(0,7), st = S.settings, by = {};
  const inP = d => period==="month" ? (d||"").slice(0,7)===m : true;
  S.expenses.forEach(e=>{ if (e.settle || !inP(e.date)) return; const c = catName(e.cat); by[c] = (by[c]||0) + myShareIn(e, cur); });
  sharedMine().forEach(x=>{ if (!inP(x.date)) return; const c = catName(x.cat||"Travel"); by[c] = (by[c]||0) + conv(x.share, H(), cur); });
  return Object.entries(by).filter(([,v])=>v>0.005).sort((a,b)=>b[1]-a[1]);
}
function personalBalances(){ return balancesOf(S.expenses); }
function owedSummary(cur){
  let owed = 0, owe = 0;
  Object.values(personalBalances()).forEach(v=>{ const x = conv(v, H(), cur); if (x>0.005) owed += x; else if (x<-0.005) owe -= x; });
  const me = myName();
  if (me) SH.trips.forEach(tr=>{ const b = shBalances(tr.id), v = Object.entries(b).find(([n])=>sameName(n,me)); if (!v) return; const x = conv(v[1], tr.cur||"EUR", cur); if (x>0.005) owed += x; else if (x<-0.005) owe -= x; });
  return {owed, owe};
}
const CAT_LIMITS = () => S.settings.limits || {};
function limitRows(m, cur){
  const lim = CAT_LIMITS(), by = {};
  S.expenses.forEach(e=>{ if ((e.date||"").slice(0,7)!==m || kindOf(e)!=="living") return; const c = catName(e.cat); by[c] = (by[c]||0)+myShareIn(e, cur); });
  return Object.entries(lim).filter(([,v])=>Number(v)>0).map(([c,v])=>{ const cap = conv(v, S.settings.limitsCur||L(), cur), sp = by[c]||0; return {c, cap, sp, p: sp/cap}; }).sort((a,b)=>b.p-a.p);
}

/* ---------- Money: dashboard ---------- */
const meter = (p, col, extra) => `<div class="meter"${extra||""}><i style="width:${Math.max(0,Math.min(100,p*100)).toFixed(1)}%${col?";background:"+esc(col):""}"></i></div>`;
function backBtn(k){ return `<button class="btn sm back" data-act="mScreen" data-k="${esc(k||"dash")}">${I.back}Back</button>`; }
// Before the money tab is set up: one card with what's left to do, instead of several empty ones
function setupLeft(){
  const st = S.settings, out = [];
  if (!(Number(st.budget)>0)) out.push(["mBudgetSet", "", "Set a monthly budget", "Rent, food and everyday costs"]);
  if (!(S.income||[]).length) out.push(["add", "income", "Add your semester money", "Savings, allowance or scholarship"]);
  if (!(S.recurring||[]).length) out.push(["add", "recurring", "Add regular bills", "Rent, phone plan, gym"]);
  return st.setupSkip ? [] : out;
}
function setupCard(){
  const [a, sec, t] = setupLeft()[0] || []; if (!a) return "";
  return `<div class="card row between setup"><button class="btn primary" data-act="${a}"${sec?` data-sec="${sec}"`:""}>${esc(t)}</button><button class="btn ghost sm" data-act="setupSkip">Later</button></div>`;
}
const MINUS = "−";
// The big number: what is left today, in calm words. Tapping it shows how it is worked out
function safeCard(){
  const st = S.settings, t = today(), cur = L(), mname = new Date().toLocaleDateString("en-GB",{month:"long"});
  const hero = (amt, label, extra, why, cls) => { const body = `<span class="hero-num num${cls||""}">${amt}</span><span class="hero-label">${esc(label)}</span>${extra||""}`;
    return why ? `<button class="card money-hero" data-act="safeWhy" aria-label="${esc(amt.replace(/<[^>]*>/g,"")+" "+label+", how it is worked out")}">${body}</button>` : `<div class="card money-hero">${body}</div>`; };
  if (st.start && t < st.start){
    const pre = S.expenses.filter(e=>kindOf(e)==="pre").reduce((s,e)=>s+myShare(e),0), n = daysBetween(t, st.start);
    return hero(cash(pre, H(), 0), "spent before you leave", `<span class="hero-sub">You arrive in ${n} day${n===1?"":"s"}</span>`);
  }
  const s = safeToday();
  if (!s){ const m = t.slice(0,7), spent = S.expenses.filter(e=>(e.date||"").slice(0,7)===m && !e.settle && kindOf(e)==="living").reduce((a,e)=>a+myShareIn(e, cur),0);
    return hero(cash(spent, cur, 0), "spent in "+mname); }
  const over = s.safe < -0.005, v = Math.abs(s.safe);
  const home = s.cur!==H() ? `<span class="hero-sub num">${cash(conv(v, s.cur, H()), H(), 0)}</span>` : "";
  return hero(cash(over ? v : Math.max(0,s.safe), s.cur, 0), over ? "over today" : "left today", home, true, over ? " over" : "");
}
function renderSafeWhy(root){
  const s = safeToday(), cur = s ? s.cur : L(), row = (a, b, strong) => `<div class="item static"><div class="main t">${strong?`<b>${a}</b>`:a}</div><div class="r num">${strong?`<b>${b}</b>`:b}</div></div>`;
  let rows = "";
  if (s){ const spentToday = s.allow - s.safe;
    rows = row("Budget per day", cash(s.allow, cur, 0)) + row("Spent today", MINUS+cash(spentToday, cur, 0)) + row(s.safe<-0.005 ? "Over today" : "Left today", cash(Math.abs(s.safe), cur, 0), true);
    if (s.trip) rows += row("Trip", esc(s.trip.name));
    else { rows += row("Spent this month", cash(s.spent, cur, 0)) + row("Bills to come", cash(s.due, cur, 0)); }
  }
  root.innerHTML = sheetShell("How it is worked out", `<div class="list">${rows}</div>`);
}
// A ring chart: one arc per category, a small gap between them, the total in the middle
function donut(rows, cur, label){
  const tot = rows.reduce((s,[,v])=>s+v,0), R = 52, C = 2*Math.PI*R, gap = rows.length>1 ? 2.5 : 0; let at = 0;
  const arcs = rows.map(([c,v])=>{ const len = Math.max(0.5, v/tot*C - gap), o = at; at += v/tot*C;
    return `<circle cx="64" cy="64" r="${R}" fill="none" stroke="${esc(catColor(c))}" stroke-width="16" stroke-dasharray="${len.toFixed(2)} ${(C-len).toFixed(2)}" stroke-dashoffset="${(-o).toFixed(2)}"/>`; }).join("");
  const aria = label+" "+cash(tot, cur, 0)+": "+rows.map(([c,v])=>c+" "+cash(v, cur, 0)).join(", ");
  return `<div class="donut"><svg viewBox="0 0 128 128" role="img" aria-label="${esc(aria)}"><g transform="rotate(-90 64 64)"><circle cx="64" cy="64" r="${R}" fill="none" stroke="var(--sunk)" stroke-width="16"/>${arcs}</g></svg>
    <div class="donut-c"><span class="num">${cash(tot, cur, 0)}</span><span class="small muted">${esc(label)}</span></div></div>`;
}
// One card: how much you've spent (this month or the whole exchange), against your budget or pot, and where it went
function spendCard(){
  const cur = L(), h = H(), t = today(), p = ui.mCatP || "month", rows = whereItWent(p, cur), mname = new Date().toLocaleDateString("en-GB",{month:"long"});
  const seg = `<div class="seg mini" role="group" aria-label="Period">${[["month",mname],["sem","Exchange"]].map(([k,l])=>`<button data-act="mCatP" data-k="${k}" aria-pressed="${p===k}">${esc(l)}</button>`).join("")}</div>`;
  let gauge = "", extra = "";
  if (p==="month"){
    const m = t.slice(0,7), B = monthBudget(cur);
    if (B){ const sp = livingSpend(m, cur).total, over = sp > B, dueSum = dueThisMonth(cur).reduce((s,x)=>s+x.amt,0);
      gauge = `<div class="stackbar"><i style="width:${(Math.min(1,sp/B)*100).toFixed(1)}%;background:${over?"var(--accent-hover)":"var(--accent)"}"></i><i class="soft" style="width:${(Math.max(0,Math.min(1-sp/B, dueSum/B))*100).toFixed(1)}%"></i></div>
      <div class="small muted num">${cash(sp, cur, 0)} of ${cash(B, cur, 0)}</div>`; }
  } else {
    const q = potInfo();
    if (q && q.pot){ const used = q.avail>0 ? q.used/q.avail : 1, mark = q.into/q.total;
      const pace = !q.started ? `Starts ${fmtD(S.settings.start)}` : Math.abs(q.ahead) < q.avail*0.01 ? "On track" : q.ahead>0 ? `${cash(q.ahead, h, 0)} ahead` : `${cash(-q.ahead, h, 0)} behind`;
      gauge = `<div class="pace"><i style="width:${(Math.min(1,used)*100).toFixed(1)}%"></i>${q.started?`<b style="left:${(mark*100).toFixed(1)}%"></b>`:""}</div>
      <div class="row between small muted num"><span>${cash(q.used, h, 0)} of ${cash(q.avail, h, 0)}</span><span>${pace}</span></div>`; }
    else if (q && !setupLeft().length) extra = `<button class="btn sm" data-act="mScreen" data-k="budgets" style="align-self:flex-start">Add your pot to see your pace</button>`;
  }
  const label = p==="month" ? mname : "Exchange";
  const top = rows.slice(0,3), rest = rows.slice(3).reduce((s,[,v])=>s+v,0);
  const wr = (c, v, ic) => `<div class="where-row">${ic}<span class="n">${esc(c)}</span><span class="num">${cash(v, cur, 0)}</span></div>`;
  const otherIc = `<span class="cat-ic" style="--c:${esc(catColor("Other"))}" aria-hidden="true">${svg("more")}</span>`;
  const list = top.map(([c,v])=>wr(c, v, catIc(c))).join("") + (rest>0.005 ? wr("Other", rest, otherIc) : "");
  const groups = rest>0.005 ? top.concat([["Other", rest]]) : top;
  const body = rows.length ? `<div class="where-body">${donut(groups, cur, label)}<div class="stack where-list">${list}</div></div>${gauge}` : `<div class="small muted">Nothing logged ${p==="month"?"this month":"yet"}</div>${gauge}`;
  return `<div class="card stack where-card"><div class="row between"><h3>Spending</h3>${seg}</div>
    <button class="where-btn stack" data-act="mScreen" data-k="expenses" data-view="${p==="month"?"month":"overall"}" aria-label="Spending in ${esc(label)}, open expenses">${body}</button>${extra}</div>`;
}
function netBalance(o){ return o.owed - o.owe; }
function viewMoneyDash(){
  const cur = L(), t = today(), o = owedSummary(cur);
  const wk = weekStart(t), weekSpend = S.expenses.filter(e=>e.date>=wk && e.date<=addDays(wk,6) && !e.settle).reduce((s,e)=>s+myShareIn(e,cur),0);
  const net = netBalance(o), B = monthBudget(cur), leftM = B ? B - livingSpend(t.slice(0,7), cur).total : 0;
  const sq = (act, name, num, label, cls) => `<button class="sqt" data-act="mScreen" data-k="${act}" aria-label="${esc(name+", "+num+" "+label)}"><span class="sqt-n">${esc(name)}</span><span class="sqt-v num${cls?" "+cls:""}">${num}</span><span class="sqt-l">${esc(label)}</span></button>`;
  const netTxt = Math.abs(net)<0.005 ? cash(0, cur, 0) : (net>0 ? "+" : MINUS)+cash(Math.abs(net), cur, 0);
  return topBar("Money") + examplesBanner() + setupCard() + safeCard() + spendCard() +
    `<div class="sq3">
      ${sq("expenses", "Expenses", cash(weekSpend, cur, 0), "This week")}
      ${sq("groups", "Split", netTxt, Math.abs(net)<0.005 ? "all square" : net>0 ? "owed to you" : "you owe", Math.abs(net)<0.005 ? "" : net>0 ? "good" : "bad")}
      ${sq("budgets", "Budgets", B ? (leftM<0 ? MINUS : "")+cash(Math.abs(leftM), cur, 0) : "Set", B ? (leftM<0 ? "over" : "left") : "monthly budget")}
    </div>`;
}
// Small version for the Home tab
function moneyMini(){
  const s = (!S.settings.start || today() >= S.settings.start) ? safeToday() : null;
  return s ? `<button class="card row between plain-card" data-act="tab" data-k="money"><span><span class="label">Safe to spend today</span><br><b class="num" style="font-size:1.5rem;line-height:2rem;font-weight:600">${cash(Math.max(0,s.safe), s.cur, 0)}</b></span><span class="btn primary sm" data-act="qlog">Log expense</span></button>`
    : `<button class="card row between plain-card" data-act="tab" data-k="money"><span>Money</span><span class="btn primary sm" data-act="qlog">Log expense</span></button>`;
}

/* ---------- Money: expenses (day, week, month, calendar) ---------- */
function expFilter(){
  const f = ui.mf || "all", q = (ui.mq||"").trim().toLowerCase();
  return e => {
    if (e.settle) return false;
    if (f==="living"||f==="travel"||f==="pre"){ if (kindOf(e)!==f) return false; }
    else if (f.startsWith("cat:")){ if (catName(e.cat)!==f.slice(4)) return false; }
    else if (f.startsWith("pw:")){ if ((e.paidWith||"")!==f.slice(3)) return false; }
    if (q && !`${e.note||""} ${e.cat||""} ${e.city||""} ${e.paidWith||""} ${e.splitWith||""}`.toLowerCase().includes(q)) return false;
    return true;
  };
}
// How a split reads in a list: "split 3 ways", "by receipt"
function splitText(e){ const n = Object.keys(partsOf(e)).length; return e.splitMode==="receipt" ? "by receipt" : e.splitMode==="exact" ? "by amount" : e.splitMode==="shares" ? "by shares" : `split ${n} way${n===1?"":"s"}`; }
// A row shows your share, with the whole bill under it when it was split
function expRow(e){
  const split = isSplit(e), trip = e.tripId && S.trips.find(x=>x.id===e.tripId), cur = e.cur||H();
  const sub = [catName(e.cat), trip?trip.name:"", split?splitText(e):"", !isMe(e.paidBy)?`${e.paidBy} paid`:"", e.paidWith||"", e.recurId?"recurring":"", cur!==H()?cash(myShareIn(e,H()),H()):""].filter(Boolean).join(", ");
  return `<button class="item" data-act="edit" data-sec="expenses" data-id="${esc(e.id)}">${catIc(catName(e.cat))}<div class="main"><div class="t">${esc(e.note||catName(e.cat))}</div><div class="s">${esc(sub)}</div></div><div class="r num"><div style="font-weight:500">${cash(myShareIn(e, cur), cur)}</div>${split?`<div class="small muted">of ${cash(e.amount, cur)}</div>`:""}</div></button>`;
}
function listByDay(ex){
  if (!ex.length) return "";
  let last = null, rows = "";
  ex.slice().sort((a,b)=>(b.date||"").localeCompare(a.date||"") || (b.createdAt||0)-(a.createdAt||0)).forEach(e=>{ if (e.date!==last){ rows += `<div class="daygroup">${fmtDW(e.date)}</div>`; last = e.date; } rows += expRow(e); });
  return `<div class="list">${rows}</div>`;
}
// The title opens a picker to jump to any month, week or day; Today shows when you're somewhere else
function stepper(label, aria){
  const v = ui.mView || "day", d = ui.mDate || today(), t = today();
  const here = v==="day" ? d===t : v==="week" ? weekStart(d)===weekStart(t) : d.slice(0,7)===t.slice(0,7);
  return `<div class="row between stepper"><button class="btn ghost sm" data-act="mStep" data-d="-1" aria-label="Previous ${aria}">${I.back}</button>
    <button class="step-title" data-act="mPick" aria-expanded="${!!ui.mPick}"><h2>${esc(label)}</h2><svg class="ic sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
    <span class="row" style="gap:4px">${here ? "" : `<button class="chip" data-act="mToday">Today</button>`}<button class="btn ghost sm" data-act="mStep" data-d="1" aria-label="Next ${aria}">${I.next}</button></span></div>${ui.mPick ? periodPicker() : ""}`;
}
// Months of the exchange (and any month with spending) to tap, or a calendar to pick a day or week
function periodPicker(){
  const v = ui.mView || "day", d = ui.mDate || today(), t = today(), st = S.settings;
  if (v==="month" || v==="cal"){
    const set = new Set(S.expenses.map(e=>(e.date||"").slice(0,7)).filter(Boolean)); set.add(t.slice(0,7));
    if (st.start && st.end){ let m = st.start.slice(0,7); while (m <= st.end.slice(0,7)){ set.add(m); m = addMonth(m+"-01", 1).slice(0,7); } }
    const months = [...set].sort(), years = [...new Set(months.map(m=>m.slice(0,4)))];
    return `<div class="card picker stack">${years.map(y=>`<div class="stack" style="gap:8px"><div class="small muted">${y}</div><div class="pick-grid">${months.filter(m=>m.startsWith(y)).map(m=>{ const n = monthExpenses(m).length;
      return `<button class="pick${m===d.slice(0,7)?" on":""}${m===t.slice(0,7)?" now":""}" data-act="mPickTo" data-d="${m}-01"><b>${new Date(m+"-01T00:00").toLocaleDateString("en-GB",{month:"short"})}</b><span class="small muted">${n ? n+" logged" : ""}</span></button>`; }).join("")}</div></div>`).join("")}</div>`;
  }
  const pm = ui.mPickM || d.slice(0,7), first = dowIdx(pm+"-01"), n = dim(pm), ws = v==="week" ? weekStart(d) : null;
  let cells = ""; for (let i=0;i<first;i++) cells += `<span></span>`;
  for (let i=1;i<=n;i++){ const ds = pm+"-"+pad(i), on = v==="week" ? ds>=ws && ds<=addDays(ws,6) : ds===d, has = S.expenses.some(e=>e.date===ds && !e.settle);
    cells += `<button class="pday${on?" on":""}${ds===t?" now":""}" data-act="mPickTo" data-d="${ds}">${i}${has?"<i></i>":""}</button>`; }
  return `<div class="card picker stack"><div class="row between"><button class="btn ghost sm" data-act="mPickM" data-d="-1" aria-label="Previous month">${I.back}</button><b>${new Date(pm+"-01T00:00").toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</b><button class="btn ghost sm" data-act="mPickM" data-d="1" aria-label="Next month">${I.next}</button></div>
    <div class="pcal">${DAYS.map(x=>`<span class="dh">${x.slice(0,1)}</span>`).join("")}${cells}</div></div>`;
}
function expBody(){
  const cur = L(), v = ui.mView || "day", d = ui.mDate || today(), ok = expFilter(), t = today();
  const sum = list => list.reduce((s,e)=>s+myShareIn(e,cur),0);
  const B = monthBudget(cur);
  if (v==="overall") return overallBody(cur);
  if (v==="day"){
    const ex = S.expenses.filter(e=>e.date===d && ok(e)), tot = sum(ex), s = d===t ? safeToday() : null;
    const allow = s ? s.allow : B ? B/dim(d.slice(0,7)) : 0;
    return stepper(d===t ? "Today" : fmtDW(d), "day") + `<div class="card stack"><div class="row between" style="align-items:baseline"><span class="big num">${cash(tot, cur)}</span>${allow>0&&(ui.mf||"all")==="all"?`<span class="small muted num">${d===t ? cash(allow, cur, 0)+" safe to spend today" : "of "+cash(allow, cur, 0)+" daily budget"}</span>`:""}</div>${allow>0&&(ui.mf||"all")==="all"?meter(tot/allow, tot>allow?"var(--bad)":null):""}</div>` +
      (ex.length ? listByDay(ex) : `<div class="empty">Nothing logged</div>`) + (d!==t ? `<button class="btn" data-act="qlog" data-d="${d}">Log for ${esc(fmtDW(d))}</button>` : "");
  }
  if (v==="week"){
    const ws = weekStart(d), days = [...Array(7)].map((_,i)=>addDays(ws,i)), per = days.map(x=>sum(S.expenses.filter(e=>e.date===x && ok(e)))), tot = per.reduce((a,b)=>a+b,0);
    // each day's budget comes from its own month, so a week across two months is right
    const allows = days.map(x=>B ? B/dim(x.slice(0,7)) : 0), allow = allows.reduce((a,b)=>a+b,0)/7, max = Math.max(allow*1.4, ...per, 1);
    const bars = days.map((x,i)=>`<button class="wbar" data-act="mDay" data-d="${x}" aria-label="${fmtDW(x)}, ${cash(per[i],cur,0)}"><span class="small muted num">${per[i]?cash(per[i],cur,0):""}</span><i style="height:${Math.max(2,per[i]/max*120).toFixed(0)}px;${per[i]>allows[i]&&allows[i]?"":"opacity:.5;"}${x===t?"box-shadow:0 0 0 1.5px var(--fg);":""}"></i></button>`).join("");
    const ex = S.expenses.filter(e=>e.date>=ws && e.date<=days[6] && ok(e));
    return stepper(`${fmtD(ws)} to ${fmtD(days[6])}`, "week") + `<div class="card stack"><div class="row between" style="align-items:baseline"><span class="big num">${cash(tot, cur, 0)}</span><span class="small muted num">${cash(tot/7, cur, 0)} a day</span></div>
      <div class="wchart">${allow?`<span class="wline" style="bottom:${(allow/max*120).toFixed(0)}px"></span>`:""}${bars}</div>
      <div class="wdays">${days.map(x=>`<span>${DAYS[dowIdx(x)].slice(0,1)}</span>`).join("")}</div></div>` + listByDay(ex);
  }
  const m = d.slice(0,7), label = new Date(m+"-01T00:00").toLocaleDateString("en-GB",{month:"long",year:"numeric"});
  const mex = S.expenses.filter(e=>(e.date||"").slice(0,7)===m && ok(e));
  if (v==="month"){
    const tot = sum(mex), living = sum(mex.filter(e=>kindOf(e)==="living")), trav = sum(mex.filter(e=>kindOf(e)==="travel"));
    return stepper(label, "month") + `<div class="card stack"><div class="row between" style="align-items:baseline"><span class="big num">${cash(tot, cur, 0)}</span><span class="small muted num">${cash(living,cur,0)} living${trav?`, ${cash(trav,cur,0)} travel`:""}</span></div>
      ${B&&(ui.mf||"all")==="all"?meter(living/B, living>B?"var(--bad)":null):""}
      </div>` +
      monthBreakdown(m, cur) + (mex.length ? `<h2>Every expense</h2>` + listByDay(mex) : `<div class="empty">Nothing logged in ${esc(label)}</div>`);
  }
  // calendar
  const n = dim(m), first = dowIdx(m+"-01"), per = {}; mex.forEach(e=>{ per[e.date] = (per[e.date]||0)+myShareIn(e,cur); });
  const vals = Object.values(per).filter(x=>x>0).sort((a,b)=>a-b), q = p => vals.length ? vals[Math.min(vals.length-1, Math.floor(p*vals.length))] : 0;
  const cuts = [q(.25), q(.5), q(.8)], lvl = x => !x ? 0 : x<=cuts[0] ? .18 : x<=cuts[1] ? .42 : x<=cuts[2] ? .7 : 1;
  const sel = ui.mSel && ui.mSel.slice(0,7)===m ? ui.mSel : (t.slice(0,7)===m ? t : m+"-01");
  let cells = ""; for (let i=0;i<first;i++) cells += `<span></span>`;
  for (let i=1;i<=n;i++){ const ds = m+"-"+pad(i), a = per[ds]||0, l = lvl(a), trip = tripOn(ds);
    cells += `<button class="cday${trip?" trip":""}${ds===sel?" sel":""}${ds>t?" future":""}" data-act="mSel" data-d="${ds}" style="background:${l?`color-mix(in srgb,var(--accent) ${Math.round(l*100)}%,transparent)`:"var(--surface2)"}" aria-label="${fmtD(ds)}${a?", "+cash(a,cur,0):""}${trip?", "+esc(trip.name):""}"><b>${i}</b><span class="num">${a?cash(a,cur,0):""}</span></button>`; }
  const dayEx = mex.filter(e=>e.date===sel);
  return stepper(label, "month") + `<div class="card stack" style="gap:8px"><div class="cal">${DAYS.map(x=>`<span class="dh">${x.slice(0,1)}</span>`).join("")}${cells}</div>
    <div class="row small muted cal-key"><span class="row" style="gap:4px">Less <i style="background:color-mix(in srgb,var(--accent) 18%,transparent)"></i><i style="background:color-mix(in srgb,var(--accent) 42%,transparent)"></i><i style="background:color-mix(in srgb,var(--accent) 70%,transparent)"></i><i style="background:var(--accent)"></i> More</span><span class="row" style="gap:4px"><i class="tripkey"></i> Trip</span></div></div>` +
    `<section class="stack"><div class="sect-head"><h2>${fmtDW(sel)}</h2><span class="num">${cash(sum(dayEx), cur)}</span></div>${dayEx.length ? `<div class="list">${dayEx.map(expRow).join("")}</div>` : `<div class="empty">Nothing logged on this day</div>`}${sel<=t ? `<button class="btn" data-act="qlog" data-d="${sel}">Log for ${esc(fmtDW(sel))}</button>` : ""}</section>`;
}
function viewMoneyExpenses(){
  const v = ui.mView || "day", f = ui.mf || "all";
  // no filter row: tapping a category in Where it went narrows the list, and this chip clears it
  const fLabel = f==="all" ? "" : f.startsWith("cat:") ? f.slice(4) : f.startsWith("pw:") ? f.slice(3) : KIND_LABEL[f] || f;
  return topBar("Expenses", backBtn()) +
    `<div class="seg" role="group" aria-label="View">${[["day","Day"],["week","Week"],["month","Month"],["overall","Overall"]].map(([k,l])=>`<button data-act="mView" data-k="${k}" aria-pressed="${v===k || k==="month" && v==="cal"}">${l}</button>`).join("")}</div>
    <div class="row" style="flex-wrap:nowrap"><label class="sr" for="mq">Search expenses</label><input id="mq" class="search" type="search" placeholder="Search" value="${esc(ui.mq||"")}" autocomplete="off"><button class="btn sq" data-act="mExport" aria-label="Export as CSV">${svg("download")}</button></div>
    ${fLabel ? `<div class="row"><button class="chip" data-act="mFilter" data-k="all" aria-pressed="true" aria-label="Show everything, not just ${esc(fLabel)}">${esc(fLabel)} <span aria-hidden="true">✕</span></button></div>` : ""}
    ${v==="month"||v==="cal" ? `<div class="seg mini month-as" role="group" aria-label="Show the month as"><button data-act="mView" data-k="month" aria-pressed="${v==="month"}">List</button><button data-act="mView" data-k="cal" aria-pressed="${v==="cal"}">Calendar</button></div>` : ""}
    <div id="mRes" class="stack"${v==="overall" ? "" : ` data-swipe="period"`}>${expBody()}</div>`;
}
function exportCsv(){
  const v = ui.mView || "day", d = ui.mDate || today(), ok = expFilter();
  let from = d, to = d;
  if (v==="week"){ from = weekStart(d); to = addDays(from,6); } else if (v!=="day"){ from = d.slice(0,7)+"-01"; to = d.slice(0,7)+"-"+pad(dim(d.slice(0,7))); }
  const rows = S.expenses.filter(e=>e.date>=from && e.date<=to && ok(e)).sort((a,b)=>a.date.localeCompare(b.date));
  const q = x => { const s = String(x==null?"":x); return /[",\n]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s; };
  const head = ["Date","What","Category","Kind","Amount","Currency",H()+" at the time","Your share "+H(),"Paid by","Split with","Paid with","Trip"];
  const lines = [head].concat(rows.map(e=>[e.date, e.note||"", catName(e.cat), KIND_LABEL[kindOf(e)], e.amount, e.cur, r2(inCur(e,H())), r2(myShare(e)), e.paidBy||"me", e.splitWith||"", e.paidWith||"", (S.trips.find(x=>x.id===e.tripId)||{}).name||""]));
  const csv = lines.map(r=>r.map(q).join(",")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download = `expenses-${from}${to!==from?"-to-"+to:""}.csv`; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 4000); toast(rows.length+" expense"+(rows.length===1?"":"s")+" exported");
}

/* ---------- Money: groups (who you split with) ----------
   A group is a shared doc: a trip (with dates and plans), flatmates or friends. Each has one currency,
   so balances stay in what people actually paid. Splits typed by name before groups existed show under
   "Split by name" until they're settled. */
const KIND_NAME = {trip:"Trip", flat:"Flatmates", friends:"Friends"};
function myBal(tr){ const me = myName(); if (!me) return 0; const v = Object.entries(shBalances(tr.id)).find(([n])=>sameName(n,me)); return v ? v[1] : 0; }
function groupRow(tr){
  const v = myBal(tr), k = groupKind(tr), n = (tr.members||[]).length;
  const sub = [KIND_NAME[k], k==="trip" && tr.start ? fmtD(tr.start)+" – "+fmtD(tr.end) : "", n+" "+(n===1?"person":"people")].filter(Boolean).join(", ");
  return `<button class="item" data-act="mGroup" data-id="${esc(tr.id)}"><span class="avatar">${esc((tr.name||"G").slice(0,1).toUpperCase())}</span><div class="main"><div class="t">${esc(tr.name)}</div><div class="s">${esc(sub)}</div></div><div class="r small num">${Math.abs(v)>0.005?`<span style="color:${v>0?"var(--good-ink)":"var(--bad)"}">${v>0?"+":MINUS}${cash(Math.abs(v), tr.cur||"EUR")} ${v>0?"owed":"you owe"}</span>`:`<span class="muted">square</span>`}</div>${svg("next","sm chev")}</button>`;
}
function renderSettleSheet(root){
  const {n, v} = sheet.preset, cur = L(), amt = cash(Math.abs(conv(v, H(), cur)), cur);
  root.innerHTML = sheetShell("Settle up", `<div class="stack"><div class="hero-sub-row"><span class="avatar">${esc(n.slice(0,1).toUpperCase())}</span><div class="main"><div class="t">${esc(n)}</div><div class="s">${v>0?"owes you":"you owe"} ${amt}</div></div></div>
    <button class="btn primary" data-act="settle" data-n="${esc(n)}" data-v="${esc(v)}">${v>0 ? "They paid me" : "I paid them"} ${amt}</button></div>`);
}
function viewMoneyGroups(){
  const cur = L(), o = owedSummary(cur), bal = personalBalances();
  const balRows = Object.entries(bal).filter(([,v])=>Math.abs(v)>0.005).sort((a,b)=>b[1]-a[1]);
  const tidy = alikeNames(peopleNames()).length > 0;
  const people = balRows.length ? `<section class="stack"><div class="sect-head"><h2>Split by name</h2>${tidy ? `<button class="btn ghost sm" data-act="mScreen" data-k="people">Tidy names</button>` : ""}</div><div class="list">${balRows.map(([n,v])=>`<button class="item" data-act="settleP" data-n="${esc(n)}" data-v="${esc(v)}" aria-label="${esc(n+", "+(v>0?"owes you ":"you owe ")+cash(Math.abs(conv(v,H(),cur)), cur)+", settle up")}"><span class="avatar">${esc(n.slice(0,1).toUpperCase())}</span><div class="main"><div class="t">${esc(n)}</div><div class="s">${v>0?"owes you":"you owe"}</div></div><div class="r num ${v>0?"good":"bad"}" style="font-weight:500">${v>0?"+":MINUS}${cash(Math.abs(conv(v,H(),cur)), cur)}</div>${svg("next","sm chev")}</button>`).join("")}</div></section>` : "";
  let groups;
  if (SH.status==="unconfigured" || AUTH.state==="local") groups = `<div class="empty">Sign in from More to split with friends</div>`;
  else if (SH.status!=="ready" && SH.status!=="offline") groups = `<div class="empty">Loading groups…</div>`;
  else {
    const t = today(), live = SH.trips.filter(g=>groupKind(g)!=="trip" || (g.end||"9999")>=t || Math.abs(myBal(g))>0.005), past = SH.trips.filter(g=>!live.includes(g));
    const order = {flat:0, friends:1, trip:2}; live.sort((a,b)=>order[groupKind(a)]-order[groupKind(b)] || (a.start||"").localeCompare(b.start||""));
    groups = (live.length ? `<div class="list">${live.map(groupRow).join("")}</div>` : `<div class="empty">No groups yet</div>`) +
      (past.length ? `<details class="card"><summary style="cursor:pointer;font-weight:500">Past trips, all square</summary><div class="list" style="margin-top:8px">${past.map(groupRow).join("")}</div></details>` : "");
  }
  return topBar("Split", backBtn()) + (SH.status==="offline" ? `<div class="row"><span class="chip-note">Offline</span></div>` : "") +
    `<div class="grid-2"><div class="card"><div class="label">Owed to you</div><div class="big num good">${cash(o.owed, cur)}</div></div><div class="card"><div class="label">You owe</div><div class="big num bad">${cash(o.owe, cur)}</div></div></div>` +
    `<section class="stack"><div class="sect-head"><h2>Your groups</h2>${SH.status==="ready"?`<button class="btn ghost sm" data-act="add" data-sec="sharedTrips" data-kind="flat">New group</button>`:""}</div>${groups}</section>` + people;
}
function viewMoneyGroup(){
  const id = ui.mGroup, tr = id && shTrip(id);
  if (!tr){ ui.mScreen = "groups"; return viewMoneyGroups(); }
  SH.open = id;
  const me = myName(), members = tr.members||[], k = groupKind(tr);
  const whoami = me && members.some(m=>sameName(m,me)) ? "" : `<div class="banner"><span>Which one is you?</span><span class="row">${members.map(m=>`<button class="chip" data-act="iam" data-n="${esc(m)}">${esc(m)}</button>`).join("")}<button class="chip" data-act="addMe">I'm not listed</button></span></div>`;
  const sub = [KIND_NAME[k], k==="trip" && tr.start ? fmtDW(tr.start)+" – "+fmtDW(tr.end) : "", "Bills in "+(tr.cur||"EUR")].filter(Boolean).join(", ");
  return topBar(tr.name, backBtn("groups")) +
    `<div class="card stack" data-vt="detail"><div class="muted small">${esc(sub)}</div><div class="row">${members.map(m=>`<span class="tag${me&&sameName(m,me)?" accent":""}">${esc(m)}</span>`).join("")}</div>
      <div class="row"><button class="btn sm primary" data-act="invite">Invite friends</button><button class="btn sm" data-act="shEdit" data-sec="sharedTrips" data-id="${esc(id)}">Edit</button>${k==="trip"?`<button class="btn sm" data-act="mShared" data-id="${esc(id)}">Trip plan</button>`:""}</div>
      ${amOwner(tr)?`<div><button class="btn ghost sm" data-act="stopInvites" style="padding-inline:0">${ui.stopArm===id?"Tap again to turn off invite links":"Turn off invite links"}</button></div>`:""}</div>${whoami}` + shMoney(id);
}

/* ---------- Money: budgets ---------- */
function viewMoneyBudgets(){
  const cur = L(), h = H(), p = potInfo(), m = today().slice(0,7), B = Number(S.settings.budget)||0;
  const row = (name, val, extra, act, ic) => `<${act?"button":"div"} class="item${act?"":" static"}"${act||""}>${ic||""}<div class="main"><div class="t">${name}</div>${extra||""}</div><div class="r num">${val}</div></${act?"button":"div"}>`;
  const add = (sec, label) => `<button class="btn ghost sm" data-act="add" data-sec="${sec}">${label}</button>`;
  const inc = (S.income||[]).map(i=>row(esc(i.note||"Money in"), cash(i.amount, i.cur||h, 0)+(i.monthly?" a month":""), "", ` data-act="edit" data-sec="income" data-id="${esc(i.id)}"`, tile("wallet","teal","Money in"))).join("");
  const potH = `<section class="stack"><div class="sect-head"><h2>Exchange pot</h2>${add("income","Add money in")}</div>
    ${inc || p && p.pre ? `<div class="list">${inc}
      ${p && p.pre ? row("Before you left", MINUS+cash(p.pre, h, 0), "", "", tile("plane","sand","Before you left")) : ""}
      ${p && p.pot ? row("<b>For the semester</b>", `<b>${cash(p.avail, h, 0)}</b>`, `<div style="margin-top:8px">${meter(p.avail>0?p.used/p.avail:1)}</div><div class="s num">${cash(p.used, h, 0)} used so far</div>`, "", tile("campus","blue","Semester")) : ""}</div>` : `<div class="empty">No money in yet</div>`}</section>`;
  const due = (S.recurring||[]).slice().sort((a,b)=>(a.next||"").localeCompare(b.next||""));
  const recH = `<section class="stack"><div class="sect-head"><h2>Recurring</h2>${add("recurring","Add a bill")}</div>${due.length ? `<div class="list">${due.map(r=>row(esc(r.note||catName(r.cat)), cash(r.amount, r.cur||cur), `<div class="s">${esc(catName(r.cat))}, next ${fmtD(r.next)}</div>`, ` data-act="edit" data-sec="recurring" data-id="${esc(r.id)}"`, catIc(catName(r.cat)))).join("")}</div>` : `<div class="empty">No regular bills yet</div>`}</section>`;
  const lims = limitRows(m, cur);
  const monthH = `<section class="stack"><div class="sect-head"><h2>Monthly living</h2><button class="btn ghost sm" data-act="mBudgetSet">Edit</button></div><div class="list">
    ${row("Budget", B ? `${cash(monthBudget(cur), cur, 0)}${cur!==h?` <span class="muted small">${cash(B, h, 0)}</span>`:""}` : `<span class="muted">Not set</span>`, "", "", tile("wallet","sand","Budget"))}
    ${lims.map(x=>row(esc(x.c), `${cash(x.sp,cur,0)} <span class="muted">of ${cash(x.cap,cur,0)}</span>`, `<div style="margin-top:8px">${meter(x.p, x.p>=1?"var(--accent-hover)":x.p>=0.8?"var(--warn)":catColor(x.c))}</div>`, "", catIc(x.c))).join("")}
    ${!lims.length ? row(`<span class="muted">No category limits</span>`, "", "", "", tile("star","rose","Limits")) : ""}</div></section>`;
  const ow = (S.owed||[]).slice().sort((a,b)=>(a.received?1:0)-(b.received?1:0) || (a.due||"").localeCompare(b.due||""));
  const owedH = !ow.length ? "" : `<section class="stack"><div class="sect-head"><h2>Owed back to you</h2></div>${ow.length ? `<div class="list">${ow.map(o=>row(esc(o.note||"Money owed"), cash(o.amount, o.cur||cur, 0), `<div class="s">${o.received?"Received, counts towards your pot":o.due?"Expected by "+fmtD(o.due):"Not received yet"}</div>`, ` data-act="edit" data-sec="owed" data-id="${esc(o.id)}"`, tile("shop","rose","Owed"))).join("")}</div>` : ""}</section>`;
  return topBar("Budgets", backBtn()) + potH + monthH + recH + owedH;
}
function renderBudgetSheet(root){
  const st = S.settings, cur = L(), lim = CAT_LIMITS();
  root.innerHTML = `<div class="scrim" data-act="scrim"><form class="sheet" id="budForm" role="dialog" aria-modal="true" aria-label="Monthly budget">
    <div class="row between"><h2>Monthly budget</h2><button type="button" class="btn ghost" data-act="close">Cancel</button></div>
    <div class="fields">
      <div class="field full"><label for="b_budget">Living costs a month (${esc(H())})</label><input id="b_budget" type="number" step="any" inputmode="decimal" value="${esc(st.budget||"")}"><span class="hint">Rent, food and everyday costs<br>Trips have their own budgets</span></div>
      ${CATS.filter(c=>c!=="Travel").map(c=>`<div class="field"><label for="bl_${esc(c)}">${esc(c)} (${esc(cur)})</label><input id="bl_${esc(c)}" data-cat="${esc(c)}" type="number" step="any" inputmode="decimal" placeholder="No limit" value="${esc(lim[c]||"")}"></div>`).join("")}
    </div>
    <div class="row" style="justify-content:flex-end"><button class="btn primary" type="submit">Save</button></div></form></div>`;
  root.querySelector("#budForm").addEventListener("submit", ev=>{
    ev.preventDefault();
    st.budget = Number(document.getElementById("b_budget").value)||0;
    const out = {}; root.querySelectorAll("[data-cat]").forEach(el=>{ const v = Number(el.value); if (v>0) out[el.dataset.cat] = v; });
    st.limits = out; st.limitsCur = cur;
    closeSheet(); save("settings"); toast("Budget saved");
  });
}

/* ---------- log an expense: one screen, a Save button, any date, split any way ----------
   The same screen adds and edits personal expenses. A split keeps "me" for you and the names of the others.
   Uneven splits are saved as each person's amount (or shares), and a receipt keeps its items so it can be edited. */
const Q = {};
function catOrder(){
  const since = addDays(today(), -60), n = {};
  S.expenses.forEach(e=>{ if (e.date>=since && !e.settle) n[catName(e.cat)] = (n[catName(e.cat)]||0)+1; });
  return CATS.slice().sort((a,b)=>(n[b]||0)-(n[a]||0) || CATS.indexOf(a)-CATS.indexOf(b));
}
const METHODS = () => S.settings.methods || ["Card","Cash","Revolut","Wise","YouTrip"];
// Add your own card or account; names match ignoring case and spaces, so "revolut " picks the existing Revolut
function addMethod(raw){
  const n = String(raw||"").replace(/\s+/g," ").trim().slice(0,30); if (!n) return "";
  const ms = METHODS(), hit = ms.find(m=>m.toLowerCase()===n.toLowerCase());
  if (hit) return hit;
  S.settings.methods = ms.concat(n); return n;
}
function removeMethod(m){ S.settings.methods = METHODS().filter(x=>x!==m); if (S.settings.lastMethod===m) delete S.settings.lastMethod; }
// Everyone you've split with or are in a group with, one spelling each (the one used most)
function knownPeople(){
  const count = new Map(), add = (n, w) => { n = cleanName(n); if (!n || isMe(n) || sameName(n, myName())) return; const k = n.toLowerCase(), c = count.get(k) || {}; c[n] = (c[n]||0)+w; count.set(k, c); };
  SH.trips.forEach(g=>(g.members||[]).forEach(m=>add(m, 3)));
  S.expenses.forEach(e=>{ splitNames(e.splitWith).forEach(n=>add(n, 1)); if (!isMe(e.paidBy)) add(e.paidBy, 1); if (e.person) add(e.person, 1); });
  return [...count.values()].map(c=>Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0]).sort((a,b)=>a.localeCompare(b));
}
const cleanName = n => String(n||"").replace(/\s+/g," ").trim().slice(0,40);
// A typed name becomes the spelling you already use, so "wei " and "Wei" are one person
const canonName = n => { n = cleanName(n); return knownPeople().find(p=>sameName(p,n)) || (n===n.toLowerCase() ? n.replace(/(^|\s)\S/g, c=>c.toUpperCase()) : n); };
const QMODES = [["equal","Equal"],["exact","Amounts"],["shares","Shares"],["receipt","Receipt"]];
// Groups you're in, for splitting from the log screen
const qGroups = () => { const me = myName(); return SH.status==="ready" && me ? SH.trips.filter(g=>(g.members||[]).some(m=>sameName(m,me))) : []; };

// The same expense again, dated today: same amount, category, note, card and split
const copyPreset = e => ({amount:e.amount, cur:e.cur, cat:catName(e.cat), note:e.note||"", paidWith:e.paidWith||"", splitWith:e.splitWith||"", paidBy:e.paidBy||"me", splitMode:e.splitMode, shares:e.shares, items:e.items, extra:e.extra, date:today(), tripId:"auto"});
// The category you logged last, so the next one is a tap away
function lastCat(){
  const c = S.settings.lastCat; if (c && CATS.includes(c)) return c;
  const e = S.expenses.filter(x=>!x.settle).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0))[0];
  return e ? catName(e.cat) : "";
}
function qStart(){
  const rec = sheet.id ? S.expenses.find(e=>e.id===sheet.id) : null, p = sheet.preset || {}, t = today();
  const base = rec || p, date = base.date || t, tr = tripOn(date);
  Object.keys(Q).forEach(k=>delete Q[k]);
  Object.assign(Q, {
    rec, amt: base.amount ? String(r2(Number(base.amount))) : "", cur: base.cur || (tr ? tripCur(tr) : L()), cat: rec ? catName(rec.cat) : (p.cat || lastCat()),
    date, note: base.note || "", pw: rec ? (rec.paidWith||"") : (p.paidWith!=null ? p.paidWith : (S.settings.lastMethod || "")), trip: rec ? (rec.tripId||"") : (p.tripId!=null ? p.tripId : "auto"),
    group: p.group || "", people: [...new Set(splitNames(base.splitWith).map(canonName))], payer: base.paidBy && !isMe(base.paidBy) ? cleanName(base.paidBy) : "me",
    mode: base.splitMode || "equal", shares: Object.assign({}, base.shares || {}),
    items: (base.items || []).map(x=>({n:x.n||"", a:x.a!=null?String(x.a):"", who:(x.who||[]).slice()})), extra: base.extra ? String(base.extra) : "",
    adding: false, armDel: false, msg: ""
  });
  if (Q.group){ const g = shTrip(Q.group); if (g) Q.people = (g.members||[]).filter(m=>!sameName(m,myName())); }
}
// The amount can be a sum, like 12.50+4
// the typed amount, or for a receipt with no amount typed, its items plus tax and tip
const qTotal = () => { const typed = r2(String(Q.amt||"").split("+").reduce((s,x)=>s+(Number(x)||0), 0));
  return !typed && Q.mode==="receipt" ? r2(Q.items.reduce((s,it)=>s+(Number(it.a)||0), 0) + (Number(Q.extra)||0)) : typed; };
const qWho = () => ["me"].concat(Q.people);
const whoLabel = n => n==="me" ? "Me" : n;
// Each person's part in the bill's currency, from what's on screen
// a blank share counts as 1, which is what the box shows
const qShare = n => { const v = Q.shares[n]; return v==null || String(v).trim()==="" ? 1 : Number(v)||0; };
function qParts(){
  const amt = qTotal(), who = qWho();
  if (Q.mode==="receipt"){
    const sub = {}; let subTot = 0;
    Q.items.forEach(it=>{ const a = Number(it.a)||0; if (!a) return; const w = it.who.filter(n=>who.includes(n)), on = w.length ? w : who; on.forEach(n=>sub[n]=(sub[n]||0)+a/on.length); subTot += a; });
    const extra = Number(Q.extra)||0;
    const out = Object.fromEntries(Object.entries(sub).map(([n,v])=>[n, r2(v + (subTot ? extra*v/subTot : 0))]));
    // rounding to cents can leave a cent over or under: the biggest part takes it, so the parts add up exactly
    const keys = Object.keys(out), diff = r2(subTot + extra - keys.reduce((s,n)=>s+out[n],0));
    if (keys.length && diff && Math.abs(diff) < 0.05){ const big = keys.sort((a,b)=>out[b]-out[a])[0]; out[big] = r2(out[big]+diff); }
    return out;
  }
  if (Q.mode==="exact") return Object.fromEntries(who.map(n=>[n, Number(Q.shares[n])||0]).filter(([,v])=>v>0));
  if (Q.mode==="shares"){ const w = who.map(n=>[n, qShare(n)]).filter(([,v])=>v>0), tot = w.reduce((s,[,v])=>s+v,0); return Object.fromEntries(w.map(([n,v])=>[n, tot ? amt*v/tot : 0])); }
  return Object.fromEntries(who.map(n=>[n, amt/who.length]));
}
// What's still wrong, or "" when it can be saved
function qProblem(){
  if (!(qTotal()>0)) return "Type the amount";
  if (!Q.cat) return "Pick a category";
  if (Q.people.length){
    const parts = qParts(), sum = Object.values(parts).reduce((s,v)=>s+v,0), amt = qTotal();
    if (!Object.keys(parts).length) return Q.mode==="receipt" ? "Add the items on the receipt" : "Give someone a part";
    if ((Q.mode==="exact" || Q.mode==="receipt") && Math.abs(sum-amt)>0.011) return `The parts add up to ${cash(sum, Q.cur)}, not ${cash(amt, Q.cur)}`;
  }
  return "";
}

function renderQuickLog(root){
  if (Q._for!==sheet){ qStart(); Q._for = sheet; }
  const t = today(), y = addDays(t, -1), rec = Q.rec, cur = Q.cur, tot = qTotal(), groups = qGroups(), grp = Q.group && shTrip(Q.group);
  const people = grp ? (grp.members||[]).filter(m=>!sameName(m,myName())) : [...new Set(knownPeople().concat(Q.people))];
  const chip = (act, k, label, on, extra) => `<button type="button" class="chip" data-act="${act}" data-k="${esc(k)}" aria-pressed="${!!on}"${extra||""}>${label}</button>`;
  const amtShow = String(Q.amt||"").includes("+") ? `<span class="q-expr num">${esc(Q.amt)}</span>` : "";
  const dateOther = Q.date!==t && Q.date!==y;
  const split = Q.people.length ? qSplitBox(people) : "";
  const prob = qProblem();
  const inner = `
    <div class="row between q-head"><button type="button" class="btn ghost" data-act="close">Cancel</button><h2>${rec?"Edit expense":"New expense"}</h2>
      <span class="row q-head-r">${rec ? "" : `<button type="button" class="btn ghost sq" data-act="scan" aria-label="Scan receipt">${I.camera}</button>`}<label class="sr" for="q_cur">Currency</label><select id="q_cur" class="pill">${CURRENCIES.map(c=>`<option${c===cur?" selected":""}>${c}</option>`).join("")}</select></span></div>
    <div class="q-amt">${amtShow}<output id="q_show" class="num">${esc(SYM[cur]||cur+" ")}${esc(amtShow ? String(tot) : (Q.amt || (tot ? String(tot) : "0")))}</output><span id="q_home" class="muted small num">${cur!==H() && tot ? "≈ "+cash(conv(tot, cur, H()), H()) : ""}</span></div>
    <div class="keypad">${["1","2","3","del","4","5","6","+","7","8","9","C","0",".","="].map(k=>`<button type="button" data-act="qk" data-k="${k}"${k==="del"?' aria-label="Delete"':k==="C"?' aria-label="Clear"':k==="+"?' aria-label="Add another amount"':""}${k==="0"?' class="wide"':""}>${k==="del"?svg("back"):k}</button>`).join("")}</div>
    <div class="q-sec"><div class="chips q-cats" role="group" aria-label="Category">${catOrder().map(c=>chip("qcat", c, `${svg(CAT_ICON[c]||"wallet")}<span class="qc-l">${esc(c)}</span>`, Q.cat===c, ` aria-label="${esc(c)}" title="${esc(c)}"`)).join("")}</div></div>
    <div class="q-sec"><div class="chips q-dates" role="group" aria-label="Date">${chip("qdate", t, "Today", Q.date===t)}${chip("qdate", y, "Yesterday", Q.date===y)}
      <label class="chip q-pick" aria-pressed="${dateOther}">${dateOther ? esc(fmtDW(Q.date)) : "Pick a date"}<input id="q_date" type="date" value="${esc(Q.date)}" max="${addDays(t, 366)}"></label></div></div>
    <div class="field full"><label for="q_note">What was it?</label><input id="q_note" value="${esc(Q.note)}" autocomplete="off" maxlength="120" placeholder="Optional"></div>
    <div class="q-sec"><div class="q-lab">Paid with</div><div class="chips q-pws" role="group" aria-label="Paid with">${(Q.pw && !METHODS().includes(Q.pw) ? METHODS().concat(Q.pw) : METHODS()).map(m=>chip("qpw", m, esc(m), Q.pw===m)).join("")}${Q.addingPw
        ? `<span class="q-add"><label class="sr" for="q_newpw">Card or account</label><input id="q_newpw" placeholder="e.g. DBS card" autocomplete="off" maxlength="30" enterkeyhint="done"><button type="button" class="btn sm" data-act="qaddpw">Add</button></span>`
        : chip("qaddingpw", "", svg("plus"), false, ` aria-label="Add card or account" title="Add card or account"`)}</div></div>
    <div class="q-sec"><div class="q-lab">Split with</div>
      ${groups.length ? `<div class="chips" role="group" aria-label="Group">${chip("qgroup", "", "No group", !Q.group)}${groups.map(g=>chip("qgroup", g.id, esc(g.name), Q.group===g.id)).join("")}</div>` : ""}
      <div class="chips q-people" role="group" aria-label="People">${people.map(n=>chip("qperson", n, esc(n), Q.people.includes(n))).join("")}${grp ? "" : Q.adding
        ? `<span class="q-add"><label class="sr" for="q_newp">Name</label><input id="q_newp" placeholder="Name" autocomplete="off" maxlength="40" enterkeyhint="done"><button type="button" class="btn sm" data-act="qaddp">Add</button></span>`
        : chip("qadding", "", svg("plus"), false, ` aria-label="Add person" title="Add person"`)}</div>
      ${grp ? `<div class="hint">Goes into ${esc(grp.name)}, so everyone in it sees the bill</div>` : ""}</div>
    ${split}
    ${S.trips.length && !grp ? `<div class="field full"><label for="q_trip">Trip</label><select id="q_trip"><option value="auto"${Q.trip==="auto"?" selected":""}>Pick from the date</option><option value=""${Q.trip===""?" selected":""}>None</option>${S.trips.map(x=>`<option value="${esc(x.id)}"${Q.trip===x.id?" selected":""}>${esc(x.name)}</option>`).join("")}</select></div>` : ""}
    ${rec ? `<button type="button" class="btn ghost sm q-again-btn" data-act="qcopy">Log this again today</button>` : ""}
    <div class="q-foot">
      <div id="q_msg" class="small q-msg">${Q.msg ? esc(Q.msg) : ""}</div>
      <div class="row q-actions">${rec ? `<button type="button" class="btn danger" data-act="qdel">${Q.armDel ? "Tap again to delete" : "Delete"}</button>` : ""}
        <button type="button" class="btn primary lg q-save" data-act="qsave"${prob?' aria-disabled="true"':""}>Save${tot ? " "+cash(tot, cur) : ""}</button></div></div>`;
  const open = root.querySelector(".sheet.qlog");
  if (open) open.innerHTML = inner;
  else root.innerHTML = `<div class="scrim" data-act="scrim"><div class="sheet qlog" role="dialog" aria-modal="true" aria-label="${rec?"Edit expense":"Log expense"}">${inner}</div></div>`;
  root.querySelector("#q_cur").addEventListener("change", ev=>{ Q.cur = ev.target.value; qDraw(); });
  root.querySelector("#q_date").addEventListener("change", ev=>{ if (ev.target.value){ Q.date = ev.target.value; qDraw(); } });
  root.querySelector("#q_note").addEventListener("input", ev=>{ Q.note = ev.target.value; });
  const tsel = root.querySelector("#q_trip"); if (tsel) tsel.addEventListener("change", ev=>{ Q.trip = ev.target.value; });
  const on = root.querySelector('.q-cats [aria-pressed="true"]'); if (on){ const bar = on.parentElement; if (on.offsetLeft < bar.scrollLeft || on.offsetLeft+on.offsetWidth > bar.scrollLeft+bar.clientWidth) bar.scrollLeft = on.offsetLeft - 16; }
  const npw = root.querySelector("#q_newpw"); if (npw){ npw.focus(); npw.addEventListener("keydown", ev=>{ if (ev.key==="Enter"){ ev.preventDefault(); qAddMethod(); } }); }
  const np = root.querySelector("#q_newp"); if (np){ np.focus(); np.addEventListener("keydown", ev=>{ if (ev.key==="Enter"){ ev.preventDefault(); qAddPerson(); } }); }
  root.querySelectorAll("[data-qs]").forEach(el=>el.addEventListener("input", ()=>{ Q.shares[el.dataset.qs] = el.value; qLive(); }));
  root.querySelectorAll("[data-qi]").forEach(el=>el.addEventListener("input", ()=>{ const it = Q.items[Number(el.dataset.qi)]; if (it) it[el.dataset.f] = el.value; if (el.dataset.f==="a") qLive(); }));
  const ex = root.querySelector("#q_extra"); if (ex) ex.addEventListener("input", ()=>{ Q.extra = ex.value; qLive(); });
}
// The split box: how to split, who paid, and each person's part
function qSplitBox(people){
  const who = qWho(), cur = Q.cur, parts = qParts();
  const seg = `<div class="seg q-modes" role="group" aria-label="How to split">${QMODES.map(([k,l])=>`<button type="button" data-act="qmode" data-k="${k}" aria-pressed="${Q.mode===k}">${l}</button>`).join("")}</div>`;
  const payer = `<div class="q-sec"><div class="q-lab">Paid by</div><div class="chips" role="group" aria-label="Paid by">${who.map(n=>`<button type="button" class="chip" data-act="qpayer" data-k="${esc(n)}" aria-pressed="${Q.payer===n || (n==="me" && !who.includes(Q.payer))}">${esc(whoLabel(n))}</button>`).join("")}</div></div>`;
  let body = "";
  if (Q.mode==="equal") body = `<div class="small muted num">${cash(qTotal()/who.length, cur)} each, ${who.length} people</div>`;
  else if (Q.mode==="exact" || Q.mode==="shares") body = `<div class="q-parts">${who.map(n=>`<label class="q-part"><span>${esc(whoLabel(n))}</span><input data-qs="${esc(n)}" type="text" inputmode="decimal" placeholder="${Q.mode==="shares"?"1":"0"}" value="${esc(Q.shares[n]!=null?Q.shares[n]:"")}">${Q.mode==="shares"?`<span class="small muted num" data-qp="${esc(n)}">${cash(parts[n]||0, cur)}</span>`:""}</label>`).join("")}</div>`;
  else body = `<div class="q-items">${Q.items.map((it,i)=>`<div class="q-item"><div class="row" style="flex-wrap:nowrap;gap:8px"><label class="sr" for="qi_n${i}">Item</label><input id="qi_n${i}" data-qi="${i}" data-f="n" placeholder="Item" value="${esc(it.n)}" autocomplete="off"><label class="sr" for="qi_a${i}">Price</label><input id="qi_a${i}" data-qi="${i}" data-f="a" class="q-price" type="text" inputmode="decimal" placeholder="0.00" value="${esc(it.a)}"><button type="button" class="btn ghost sm sq" data-act="qitemdel" data-k="${i}" aria-label="Remove item">×</button></div>
      <div class="chips" role="group" aria-label="Who had it">${who.map(n=>`<button type="button" class="chip sm" data-act="qitemwho" data-k="${i}" data-n="${esc(n)}" aria-pressed="${it.who.includes(n)}">${esc(whoLabel(n))}</button>`).join("")}</div></div>`).join("")}
      <button type="button" class="btn sm" data-act="qitemadd">Add item</button>
      <label class="q-part"><span>Tax and tip</span><input id="q_extra" type="text" inputmode="decimal" placeholder="0" value="${esc(Q.extra)}"></label>
      <div class="hint">Nobody picked means everyone shares it<br>Tax and tip are shared in proportion</div></div>`;
  return `<div class="card q-split stack">${seg}${payer}${body}<div class="q-sum" id="q_sum">${qSumLine()}</div></div>`;
}
function qSumLine(){
  const parts = qParts(), cur = Q.cur, sum = Object.values(parts).reduce((s,v)=>s+v,0), amt = qTotal();
  const mine = parts.me || 0;
  const left = (Q.mode==="exact" || Q.mode==="receipt") && Math.abs(amt-sum)>0.011 ? `<span style="color:var(--warn)">${amt ? cash(amt-sum, cur)+" left to split" : cash(sum, cur)+" so far"}</span>` : "";
  return `<span>Your share <b class="num">${cash(mine, cur)}</b></span>${left}`;
}
// Update the bits that change while typing, without redrawing the inputs
function qLive(){
  const s = document.getElementById("q_sum"); if (s) s.innerHTML = qSumLine();
  const parts = qParts(); document.querySelectorAll("[data-qp]").forEach(el=>{ el.innerHTML = cash(parts[el.dataset.qp]||0, Q.cur); });
  const tot = qTotal(), b = document.querySelector(".q-save"); if (b){ const p = qProblem(); if (p) b.setAttribute("aria-disabled","true"); else b.removeAttribute("aria-disabled"); b.textContent = "Save"+(tot ? " "+cash(tot, Q.cur) : ""); }
  // a receipt with no amount typed shows its running total as the amount
  if (Q.mode==="receipt" && !String(Q.amt||"").trim()){ const o = document.getElementById("q_show"); if (o) o.textContent = (SYM[Q.cur]||Q.cur+" ")+(tot ? String(tot) : "0");
    const hm = document.getElementById("q_home"); if (hm) hm.textContent = Q.cur!==H() && tot ? "≈ "+cash(conv(tot, Q.cur, H()), H()) : ""; }
  const m = document.getElementById("q_msg"); if (m && Q.msg){ Q.msg = ""; m.textContent = ""; }
}
// Redraw the screen in place, keeping where it was scrolled to
function qDraw(){ const root = document.getElementById("sheetRoot"), sh = root.querySelector(".sheet"), top = sh ? sh.scrollTop : 0; renderQuickLog(root); if (sh) sh.scrollTop = top; }
function qKey(k){
  let a = String(Q.amt||""); const last = a.split("+").pop();
  if (k==="del") a = a.slice(0,-1);
  else if (k==="C") a = "";
  else if (k==="=") a = qTotal() ? String(qTotal()) : "";
  else if (k==="+"){ if (last && !a.endsWith(".")) a += "+"; }
  else if (k==="."){ if (!last.includes(".")) a += (last ? "" : "0") + "."; }
  else if (!(last.includes(".") && last.split(".")[1].length>=2) && last.replace(".","").length<7) a = (last==="0" ? a.slice(0,-1) : a) + k;
  Q.amt = a; Q.msg = ""; qDraw();
}
function qAddPerson(){
  const el = document.getElementById("q_newp"), n = canonName(el ? el.value : "");
  if (n && !isMe(n) && !sameName(n, myName()) && !Q.people.includes(n)) Q.people.push(n);
  Q.adding = false; qDraw();
}
function qAddMethod(){
  const el = document.getElementById("q_newpw"), m = addMethod(el ? el.value : "");
  Q.addingPw = false;
  if (m){ Q.pw = m; save("settings"); }
  qDraw();
}
function qAct(a, ds){
  switch(a){
    case "qk": qKey(ds.k); break;
    case "qcat": Q.cat = ds.k; Q.msg = ""; qDraw(); break;
    case "qdate": Q.date = ds.k; qDraw(); break;
    case "qpw": Q.pw = Q.pw===ds.k ? "" : ds.k; qDraw(); break;
    case "qgroup": { Q.group = ds.k; const g = ds.k && shTrip(ds.k); Q.people = g ? (g.members||[]).filter(m=>!sameName(m,myName())) : []; Q.payer = "me"; if (Q.mode==="receipt" && g) Q.items.forEach(it=>it.who = it.who.filter(n=>n==="me" || Q.people.includes(n))); qDraw(); break; }
    case "qperson": { const n = ds.k, i = Q.people.indexOf(n); if (i>=0){ Q.people.splice(i,1); if (Q.payer===n) Q.payer = "me"; } else Q.people.push(n); qDraw(); break; }
    case "qadding": Q.adding = true; qDraw(); break;
    case "qaddp": qAddPerson(); break;
    case "qaddingpw": Q.addingPw = true; qDraw(); break;
    case "qaddpw": qAddMethod(); break;
    case "qmode": Q.mode = ds.k; if (ds.k==="receipt" && !Q.items.length) Q.items.push({n:"", a:"", who:[]}); qDraw(); break;
    case "qpayer": Q.payer = ds.k; qDraw(); break;
    case "qitemadd": Q.items.push({n:"", a:"", who:[]}); qDraw(); { const ins = document.querySelectorAll('[data-f="n"]'); if (ins.length) ins[ins.length-1].focus(); } break;
    case "qitemdel": Q.items.splice(Number(ds.k),1); qDraw(); break;
    case "qitemwho": { const it = Q.items[Number(ds.k)]; if (!it) break; const i = it.who.indexOf(ds.n); if (i>=0) it.who.splice(i,1); else it.who.push(ds.n); qDraw(); break; }
    case "qsave": qSave(); break;
    case "qcopy": { const r = Q.rec; if (r) openSheet("qlog", null, copyPreset(r)); break; }
    case "qdel": if (!Q.armDel){ Q.armDel = true; qDraw(); break; } qDelete(); break;
  }
}
function qSave(){
  const prob = qProblem();
  if (prob){ Q.msg = prob; const m = document.getElementById("q_msg"); if (m) m.textContent = prob; return; }
  const amt = qTotal(), cur = Q.cur, cat = Q.cat, date = Q.date || today(), rec = Q.rec;
  const split = Q.people.length > 0, parts = split ? qParts() : null;
  if (Q.pw) S.settings.lastMethod = Q.pw;
  S.settings.lastCat = cat;
  const grp = !rec && Q.group && shTrip(Q.group);
  if (grp){
    // A group bill lives in the group, so everyone sees it; your share still counts in your own budget.
    const meN = (grp.members||[]).find(m=>sameName(m,myName())), gcur = grp.cur||"EUR", key = n => n==="me" ? meN : n;
    const out = {id:db.collection("shared").doc().id, note:Q.note.trim()||cat, amount:amt, cur, paidBy:key(Q.payer), date, cat, split:[meN].concat(Q.people), splitMode:"equal",
      tripAmt:Math.round(amt*rate(cur)/rate(gcur)*100)/100, by:myName(), createdAt:Date.now(), createdBy:uid};
    if (Q.mode!=="equal"){ out.splitMode = Q.mode==="shares" ? "shares" : "exact"; const w = Q.mode==="shares" ? Object.fromEntries(qWho().map(n=>[key(n), qShare(n)]).filter(([,v])=>v>0)) : Object.fromEntries(Object.entries(parts).map(([n,v])=>[key(n), r2(v)])); out.shares = w; out.split = Object.keys(w); }
    qDone(); shWrite("sharedExp", grp.id, out).then(ok=>{ if (ok) toast(cash(amt, cur)+" "+cat+" in "+grp.name, "g:"+grp.id+":"+out.id, AGAIN); });
    return;
  }
  const tr = Q.trip==="auto" ? tripOn(date) : S.trips.find(x=>x.id===Q.trip);
  const e = Object.assign(rec ? Object.assign({}, rec) : {id:uidGen(), createdAt:Date.now()}, {date, cat, note:Q.note.trim(), amount:amt, cur, tripId:tr?tr.id:"", paidWith:Q.pw,
    paidBy: split && Q.payer!=="me" ? Q.payer : "me", splitWith: split ? Q.people.join(", ") : ""});
  if (!rec || rec.cur!==cur || !(Number(rec.fx)>0)) e.fx = liveFx(cur);
  delete e.shares; delete e.items; delete e.extra; e.splitMode = "equal";
  if (split && Q.mode!=="equal"){
    e.splitMode = Q.mode;
    e.shares = Q.mode==="shares" ? Object.fromEntries(qWho().map(n=>[n, qShare(n)]).filter(([,v])=>v>0)) : Object.fromEntries(Object.entries(parts).map(([n,v])=>[n, r2(v)]));
    if (Q.mode==="receipt"){ e.items = Q.items.filter(it=>Number(it.a)>0).map(it=>({n:it.n.trim(), a:r2(Number(it.a)), who:it.who.slice()})); if (Number(Q.extra)>0) e.extra = r2(Number(Q.extra)); }
  }
  if (rec) S.expenses = S.expenses.map(x=>x.id===rec.id ? e : x); else S.expenses.push(e);
  qDone(); save("expenses","settings"); pulse(e.id);
  toast(rec ? "Saved" : cash(amt, cur)+" "+cat, rec ? null : e.id, rec ? null : AGAIN);
}
// After Save the sheet closes; the toast offers "Add another" on the same day, card and trip
const AGAIN = {label:"Add another", act:"qagain"};
function qDone(){
  if (!Q.rec) ui.qKeep = {date:Q.date, cur:Q.cur, paidWith:Q.pw, tripId:Q.trip, cat:Q.cat};
  closeSheet();
}
function qDelete(){
  const rec = Q.rec; if (!rec) return;
  gsTomb("expenses", rec.id); S.expenses = S.expenses.filter(e=>e.id!==rec.id);
  closeSheet(); save("expenses");
  ui.lastDeleted = rec; toast("Expense deleted", "del:"+rec.id);
}

/* ---------- Money: names you split with ----------
   Every spelling used in your own splits, with how often. Merging one into another rewrites
   it everywhere (split, paid by, settle-ups, uneven parts and receipt items). */
function peopleNames(){
  const n = new Map(), add = x => { x = cleanName(x); if (!x || isMe(x) || sameName(x, myName())) return; n.set(x, (n.get(x)||0)+1); };
  S.expenses.forEach(e=>{ splitNames(e.splitWith).forEach(add); if (!isMe(e.paidBy)) add(e.paidBy); if (e.person) add(e.person); });
  return [...n.entries()].sort((a,b)=>a[0].localeCompare(b[0], undefined, {sensitivity:"base"}));
}
// Names that look like the same person: "Wei" and "wei", or "Wei" and "Wei Chen"
function alikeNames(names){
  const look = (a, b) => a.toLowerCase().replace(/\s+/g,"")===b.toLowerCase().replace(/\s+/g,"") || a.toLowerCase().startsWith(b.toLowerCase()+" ") || b.toLowerCase().startsWith(a.toLowerCase()+" ");
  return names.filter(([a])=>names.some(([b])=>a!==b && look(a,b))).map(([a])=>a);
}
function viewMoneyPeople(){
  const names = peopleNames(), from = ui.mergeFrom && names.some(([n])=>n===ui.mergeFrom) ? ui.mergeFrom : null;
  const alike = alikeNames(names);
  const row = ([n, c]) => from
    ? (n===from ? `<div class="item static"><span class="avatar">${esc(n.slice(0,1).toUpperCase())}</span><div class="main"><div class="t">${esc(n)}</div><div class="s">Pick who this is the same as</div></div><button class="btn sm" data-act="mergePick" data-n="">Cancel</button></div>`
      : `<button class="item" data-act="mergeInto" data-n="${esc(n)}"><span class="avatar">${esc(n.slice(0,1).toUpperCase())}</span><div class="main"><div class="t">${esc(n)}</div><div class="s">Merge ${esc(from)} into ${esc(n)}</div></div></button>`)
    : `<div class="item static"><span class="avatar">${esc(n.slice(0,1).toUpperCase())}</span><div class="main"><div class="t">${esc(n)}</div><div class="s">${c} expense${c===1?"":"s"}${alike.includes(n)?", looks like a duplicate":""}</div></div><button class="btn sm" data-act="mergePick" data-n="${esc(n)}">Merge</button></div>`;
  return topBar("Names", backBtn("groups")) +
    (alike.length && !from ? `<div class="banner"><span>Some names look like the same person<br>Tap Merge on one, then pick who it really is</span></div>` : "") +
    (names.length ? `<div class="list">${names.map(row).join("")}</div>` : `<div class="empty">No names yet<br>People you split with by name show up here</div>`);
}
function mergeName(from, to){
  const sw = n => sameName(n, from) ? to : n;
  let ch = 0;
  S.expenses.forEach(e=>{
    const before = JSON.stringify(e);
    if (e.splitWith) e.splitWith = [...new Set(splitNames(e.splitWith).map(sw))].join(", ");
    if (e.paidBy && !isMe(e.paidBy)) e.paidBy = sw(cleanName(e.paidBy));
    if (e.person) e.person = sw(cleanName(e.person));
    if (e.shares && typeof e.shares==="object"){ const o = {}; Object.entries(e.shares).forEach(([k,v])=>{ const k2 = k==="me" ? k : sw(k); o[k2] = (Number(o[k2])||0) + Number(v); }); e.shares = o; }
    if (Array.isArray(e.items)) e.items.forEach(it=>{ it.who = [...new Set((it.who||[]).map(n=>n==="me"?n:sw(n)))]; });
    if (JSON.stringify(e)!==before) ch++;
  });
  return ch;
}

/* ---------- Money: insights (month by month, by category) ---------- */
function insightMonths(by){
  const st = S.settings, t = today().slice(0,7), have = Object.keys(by).sort(), s0 = st.start ? st.start.slice(0,7) : t;
  let a = have.length ? have[0] : t, z = have.length && have[have.length-1] > t ? have[have.length-1] : t;
  if (s0 < a && s0 <= t) a = s0;
  if (a > z) a = z;
  const out = []; let m = a; while (m <= z && out.length < 36){ out.push(m); m = addMonth(m+"-01", 1).slice(0,7); }
  return out;
}
const mShort = m => new Date(m+"-01T00:00").toLocaleDateString("en-GB",{month:"short"});
const mLong = m => new Date(m+"-01T00:00").toLocaleDateString("en-GB",{month:"long",year:"numeric"});
// Month view: what the month went on, against the month before (same filter as the list)
function catTotals(list, cur, month){
  const ok = expFilter(), f = ui.mf || "all", by = {};
  list.forEach(e=>{ if (!ok(e)) return; const c = catName(e.cat); by[c] = (by[c]||0) + myShareIn(e, cur); });
  if (!(ui.mq||"").trim() && (f==="all" || f==="travel" || f.startsWith("cat:"))) sharedMine(month).forEach(x=>{ const c = catName(x.cat||"Travel"); if (f.startsWith("cat:") && c!==f.slice(4)) return; by[c] = (by[c]||0) + conv(x.share, H(), cur); });
  return by;
}
function monthBreakdown(m, cur){
  if ((ui.mf||"all").startsWith("cat:")) return "";
  const pd = new Date(Number(m.slice(0,4)), Number(m.slice(5,7))-2, 1), prev = pd.getFullYear()+"-"+pad(pd.getMonth()+1), inM = mm => S.expenses.filter(e=>(e.date||"").slice(0,7)===mm);
  const o = catTotals(inM(m), cur, m), po = catTotals(inM(prev), cur, prev);
  const rows = Object.entries(o).filter(([,v])=>v>0.005).sort((a,b)=>b[1]-a[1]), tot = rows.reduce((s,[,v])=>s+v,0);
  if (!rows.length) return "";
  return `<section class="stack"><h2>Where it went</h2>${rows.length>1 ? `<div class="card where-body">${donut(rows, cur, mShort(m))}</div>` : ""}
    <div class="list">${rows.map(([c,v])=>`<button class="item" data-act="mFilter" data-k="cat:${esc(c)}">${catIc(c)}<div class="main"><div class="t">${esc(c)}</div><div class="s">${Math.round(v/tot*100)}% of the month${po[c] ? ", "+cash(po[c], cur, 0)+" in "+mShort(prev) : ""}</div></div><div class="r num"><div>${cash(v, cur, 0)}</div>${delta(v, po[c]||0)}</div></button>`).join("")}</div></section>`;
}
const delta = (a, b) => { if (!b) return ""; const d = (a-b)/b; if (Math.abs(d) < 0.005) return `<span class="small muted">same</span>`; return `<span class="small num" style="color:${d>0?"var(--bad)":"var(--good-ink)"}">${d>0?"+":"−"}${Math.round(Math.abs(d)*100)}%</span>`; };
// Overall: every month side by side, then everything added up by category
function overallBody(cur){
  const ok = expFilter(), byM = {}, f = ui.mf || "all", cat = f.startsWith("cat:") ? f.slice(4) : null;
  S.expenses.forEach(e=>{ if (!e.date || !ok(e)) return; const m = e.date.slice(0,7); byM[m] = byM[m] || null; });
  Object.keys(byM).forEach(m=>{ byM[m] = catTotals(S.expenses.filter(e=>(e.date||"").slice(0,7)===m), cur, m); });
  if (!(ui.mq||"").trim() && (f==="all" || f==="travel" || cat)) sharedMine().forEach(x=>{ if (x.date && !byM[x.date.slice(0,7)]) byM[x.date.slice(0,7)] = catTotals([], cur, x.date.slice(0,7)); });
  const months = insightMonths(byM), t = today().slice(0,7), val = m => Object.values(byM[m]||{}).reduce((s,v)=>s+v,0);
  const sum = {}; months.forEach(m=>Object.entries(byM[m]||{}).forEach(([c,v])=>{ sum[c] = (sum[c]||0) + v; }));
  const rows = Object.entries(sum).filter(([,v])=>v>0.005).sort((a,b)=>b[1]-a[1]), tot = rows.reduce((s,[,v])=>s+v,0);
  if (!rows.length) return `<div class="empty">Nothing logged yet</div>`;
  const lim = cat && CAT_LIMITS()[cat] ? conv(CAT_LIMITS()[cat], S.settings.limitsCur||L(), cur) : 0;
  const max = Math.max(1, lim*1.15, ...months.map(val)), order = rows.map(([c])=>c).reverse();
  const cols = months.map(m=>{ const o = byM[m]||{}, v = val(m);
    const segs = order.filter(c=>o[c]>0).map(c=>`<i style="height:${(o[c]/max*100).toFixed(2)}%;background:${esc(catColor(c))}"></i>`).join("");
    return `<button class="mcol${m===t?" on":""}${m>t?" future":""}" data-act="mGoMonth" data-d="${m}-01" aria-label="${esc(mLong(m))}, ${cash(v, cur, 0)}"><span class="v num">${v ? cash(v, cur, 0) : ""}</span><span class="bar">${segs}</span><span class="m">${mShort(m)}</span></button>`; }).join("");
  const past = months.filter(m=>m<=t && val(m)>0), avg = past.length ? past.reduce((s,m)=>s+val(m),0)/past.length : 0;
  return `<div class="card stack"><div class="row between" style="align-items:baseline"><span class="big num">${cash(tot, cur, 0)}</span><span class="small muted num">${cash(avg, cur, 0)} a month on average</span></div>
    <div class="mchart" style="--n:${months.length}">${lim ? `<span class="wline" style="bottom:${(20 + lim/max*180).toFixed(1)}px"></span>` : ""}${cols}</div>
    <div class="small muted">${lim ? `The line is your ${cash(lim, cur, 0)} limit, ` : ""}Tap a month to open it</div></div>
    ${cat ? "" : `<section class="stack"><h2>Where it went</h2>${rows.length>1 ? `<div class="card where-body">${donut(rows, cur, "Since "+mShort(months[0]))}</div>` : ""}
    <div class="list">${rows.map(([c,v])=>`<button class="item" data-act="mFilter" data-k="cat:${esc(c)}">${catIc(c)}<div class="main"><div class="t">${esc(c)}</div><div class="s">${Math.round(v/tot*100)}% of everything</div></div><div class="r num">${cash(v, cur, 0)}</div></button>`).join("")}</div></section>`}`;
}

function viewMoney(){
  if (ui.mScreen!=="group" && ui.tab==="money" && SH.open && ui.mGroup===SH.open) SH.open = null;
  const v = {people:viewMoneyPeople, expenses:viewMoneyExpenses, groups:viewMoneyGroups, group:viewMoneyGroup, budgets:viewMoneyBudgets}[ui.mScreen];
  return v ? v() : viewMoneyDash();
}

function viewTravel(){
  if (ensureTripStops()){ cacheLocal(); cloudPush(["trips","stops"]); }
  if (!["trips","world","friends"].includes(ui.travelSeg)) ui.travelSeg = "trips";
  if (ui.travelSeg==="friends" && !SH.open) ui.travelSeg = "trips";
  const seg = ui.travelSeg;
  const segH = `<div class="seg" role="group" aria-label="Travel view">${[["trips","Trips"],["world","Map"]].map(([k,l])=>`<button data-act="tseg" data-k="${esc(k)}" aria-pressed="${esc(seg===k || (k==="trips" && seg==="friends"))}">${l}</button>`).join("")}</div>`;
  let body = "";
  if (seg==="trips") body = ui.openStay ? stayView(ui.openStay) : ui.openTrip ? tripDetail(ui.openTrip) : tripList();
  if (seg==="friends") body = friendsView();
  if (seg==="world") return viewWorld(segH);
  // inside a trip the trip has its own header, so no Travel title or Trips/Map switch
  const inside = (ui.travelSeg==="trips" && ui.openTrip && !ui.openStay) || (ui.travelSeg==="friends" && SH.open && SH.status==="ready" && shTrip(SH.open));
  return (inside ? "" : topBar("Travel") + examplesBanner() + segH) + body;
}
const flightLine = f => `${esc(f.from)} → ${esc(f.to)}`;
const tile = (ic, c, label) => `<span class="itile ${c}" role="img" aria-label="${esc(label)}">${svg(ic)}</span>`;
// "Wed 23 to Fri 25 Dec"; the short form drops the weekdays
const fdb = (s, o) => parseD(s).toLocaleDateString("en-GB", o);
const rangeText = (a, b, short) => {
  if (!a) return ""; const D = {day:"numeric", month:"short"}, W = {weekday:"short", day:"numeric", month:"short"};
  if (!b || b===a) return fdb(a, short ? D : W);
  const wd = s => fdb(s, short ? {day:"numeric"} : {weekday:"short", day:"numeric"}), full = s => fdb(s, short ? D : W);
  return a.slice(0,7)===b.slice(0,7) ? `${wd(a)} to ${full(b)}` : `${full(a)} to ${full(b)}`;
};
const tripRow = (name, a, b, extra, act) => {
  const t = today(), live = a<=t && b>=t, past = b<t;
  return `<button class="up-row" ${act}>${tile("plane", live?"teal":past?"sand":"blue", live?"Trip now":past?"Past trip":"Upcoming trip")}<span class="up-t">${esc(name)}<span class="up-s">${esc([rangeText(a,b,true), extra].filter(Boolean).join(", "))}</span></span><span class="up-r num">${live?"Now":past?"":esc(rel(a))}</span></button>`;
};
function tripList(){
  const t = today(); const trips = S.trips.slice().sort((a,b)=>a.start.localeCompare(b.start));
  const shared = SH.status==="ready" ? SH.trips.filter(g=>groupKind(g)==="trip" && !mirrorOf(g.id)) : [];
  const all = trips.map(tr=>({tr, d:tr.start, e:tr.end})).concat(shared.map(g=>({g, d:g.start||"", e:g.end||g.start||""})));
  all.sort((a,b)=>a.d.localeCompare(b.d));
  const row = ({tr, g}) => {
    if (g){ const others = (g.members||[]).filter(m=>!sameName(m, myName()));
      return tripRow(g.name, g.start||"9999", g.end||g.start||"9999", others.length ? "with "+others.join(", ") : "", `data-act="mShared" data-id="${esc(g.id)}"`); }
    const sg = sharedOf(tr), others = sg ? (sg.members||[]).filter(m=>!sameName(m, myName())) : [];
    return tripRow(tr.name, tr.start, tr.end, others.length ? "with "+others.join(", ") : "", `data-act="trip" data-id="${esc(tr.id)}"`); };
  const up = all.filter(x=>x.e>=t), past = all.filter(x=>x.e<t).reverse();
  return `${SH.status==="ready"?`<button class="btn" data-act="add" data-sec="sharedTrips">Trip with friends</button>`:""}
    ${shared.length && !myName()?`<div class="banner"><span>Add the name your friends know you by</span><button class="btn sm" data-act="settings">Set my name</button></div>`:""}
    <section class="stack"><h2>Upcoming</h2>${up.length?`<div class="stack up-list">${up.map(row).join("")}</div>`:`<div class="empty">No trips yet, tap + to plan one</div>`}</section>
    ${past.length?`<section class="stack"><h2>Past</h2><div class="stack up-list">${past.map(row).join("")}</div></section>`:""}`;
}
// Sub-page header: round back button, title, spacer
function subTop(title, backAttrs, label){
  return `<header class="top trip-top${SC().scrollTop>4?" stuck":""}" id="topbar"><button class="rbtn" ${backAttrs} aria-label="${esc(label)}">${svg("back")}</button><h1>${esc(title)}</h1><span class="rbtn-gap"></span></header>`;
}
// Round back button, trip name, round "..." button
function tripTop(name, back, menu, bare){
  return `<header class="top trip-top${bare?"":" hero-top"}${SC().scrollTop>4?" stuck":""}" id="topbar"><button class="rbtn" data-act="${back}" data-id="" aria-label="Back to trips">${svg("back")}</button><h1>${esc(name)}</h1>${menu?`<button class="rbtn" data-act="tripMenu" aria-label="Trip options">${svg("more")}</button>`:`<span class="rbtn-gap"></span>`}</header>`;
}
// The big countdown: days to go, which day you're on, or how long ago it was
function tripHero(tr, extra){
  const t = today(), total = daysBetween(tr.start, tr.end)+1; let num, cls = "";
  if (t<tr.start){ const n = daysBetween(t, tr.start); num = n+(n===1?" day":" days"); }
  else if (t<=tr.end){ num = `Day ${daysBetween(tr.start, t)+1}<small> of ${total}</small>`; }
  else { const n = daysBetween(tr.end, t); num = n+(n===1?" day":" days")+" ago"; cls = " past"; }
  if (!cls && num.replace(/<[^>]+>/g,"").length>6) cls = " long";
  return heroShell("trip-hero", tripPlace(tr), `<div class="hero-num${cls}">${num}</div><div class="trip-dates">${esc(rangeText(tr.start, tr.end))}</div>${extra||""}`, ' data-vt="detail"');
}
// One row of the plan: time, icon tile, title and one muted line
const tlRow = o => `<button class="item tl-row" ${o.act}><span class="time">${esc(o.time||"")}</span>${o.tile}<div class="main"><div class="t">${esc(o.t)}</div>${o.s?`<div class="s">${esc(o.s)}</div>`:""}</div></button>`;
// All rows in one card, grouped by day; "in <city>" shows where a multi-city trip changes city
function tlCard(items, empty, cityOf, multi, wxOf){
  if (!items.length) return `<div class="card tl-empty">${esc(empty)}</div>`;
  const days = [...new Set(items.map(x=>x.d))].sort(); let last = "";
  return `<div class="card tlcard">${days.map(d=>{
    const city = cityOf ? cityOf(d) : "", show = multi && city && city!==last; if (city) last = city;
    const wx = wxOf ? wxOf(d) : "";
    return `<div class="tl-day"><span>${esc(fdb(d,{weekday:"short",day:"numeric"}))}${show?` <span class="tl-city">in ${esc(city)}</span>`:""}</span>${wx?`<span class="tl-wx">${esc(wx)}</span>`:""}</div>`+
      items.filter(x=>x.d===d).sort((a,b)=>a.k.localeCompare(b.k)).map(x=>x.h).join(""); }).join("")}</div>`;
}
function tripDetail(id){
  const tr = S.trips.find(x=>x.id===id);
  if (!tr && String(id).startsWith("sh-")){ const g0 = shTrip(String(id).slice(3));
    if (g0 && groupKind(g0)!=="trip"){ ui.openTrip = null; ui.travelSeg = "friends"; SH.open = g0.id; return friendsView(); }
    if (SH.waitUntil > Date.now()) return tripTop("Trip", "trip", false, true) + `<div class="empty">Opening the trip…</div>`; }
  if (!tr){ ui.openTrip=null; return tripList(); }
  ensurePackLists();
  const g = sharedOf(tr); if (g) SH.open = g.id;
  const plans = S.plans.filter(p=>p.tripId===id);
  const fl = S.flights.filter(f=>f.dep.slice(0,10)>=tr.start && f.dep.slice(0,10)<=tr.end).sort((a,b)=>a.dep.localeCompare(b.dep));
  const st = S.stays.filter(s=>s.kind!=="Student housing" && s.checkin<=tr.end && s.checkout>=tr.start).sort((a,b)=>a.checkin.localeCompare(b.checkin));
  const costs = fl.reduce((s,f)=>s+toHome(f.price,f.cur),0) + st.reduce((s,x)=>s+stayCost(x,tr),0);
  const legs = tripLegs(tr), stops = tripStops(tr), stopLegs = legs.filter(l=>l.p.src==="stop");
  const stopOn = d => stops.filter(x=>(x.date||tr.start)<=d).pop();
  const cityOn = d => { const s = stopOn(d); return s ? placeName(s) : ""; };
  const multi = new Set(stops.map(placeName).filter(Boolean)).size>1;
  const byText = k => k==="walk" ? "on foot" : k==="car" ? "by car" : k==="ferry" ? "by boat" : k==="cycle" ? "by bike" : k==="hike" ? "hiking" : k ? "by "+tName(k).toLowerCase() : "";
  const items = [], add = (d, k, h) => items.push({d, k, h});
  const edit = (sec, rid) => `data-act="edit" data-sec="${sec}" data-id="${esc(rid)}"`;
  stopLegs.forEach(l=>{ const p = l.p, n = daysBetween(l.arrive, l.leave), tp = TRANSPORT.find(x=>x[0]===p.transport);
    add(l.arrive, "00", tlRow({act:edit("stops",p.id), tile:tile(tp?tp[1]:"pin","teal",tp?tp[2]:"Stop"), t:placeName(p)||"Somewhere", s:[`${n} night${n===1?"":"s"}`, byText(p.transport)].filter(Boolean).join(", ")})); });
  fl.forEach(f=>add(f.dep.slice(0,10), fmtTime(f.dep)||"00:30", tlRow({act:edit("flights",f.id), time:fmtTime(f.dep), tile:tile("plane","blue","Flight"), t:`${f.from} to ${f.to}`, s:[f.airline,f.num].filter(Boolean).join(" ")})));
  st.forEach(s=>{ const n = daysBetween(s.checkin, s.checkout);
    add(s.checkin, "14:00", tlRow({act:edit("stays",s.id), tile:tile("bed","sand","Stay"), t:s.name, s:[s.status==="idea"?"Shortlisted":"", `${n} night${n===1?"":"s"}`, s.price?(s.paid?"paid":"to pay"):""].filter(Boolean).join(", ")}));
    if (s.checkout!==s.checkin) add(s.checkout, "10:00", tlRow({act:edit("stays",s.id), tile:tile("bed","sand","Stay"), t:s.name, s:"Check out"})); });
  if (g) (SH.plans[g.id]||[]).forEach(p=>add(p.date, p.time||"99", tlRow({act:`data-act="shEdit" data-sec="sharedPlans" data-id="${esc(p.id)}"`, time:p.time, tile:tile("pin","teal","Plan"), t:p.title, s:[p.place,p.note,p.by&&!sameName(p.by,myName())?"from "+p.by:""].filter(Boolean).join(", ")})));
  S.journal.filter(j=>j.date>=tr.start && j.date<=tr.end && (j.tripId===id || !j.tripId)).forEach(j=>add(j.date, "98", tlRow({act:edit("journal",j.id), tile:tile("book","rose","Journal"), t:j.title, s:String(j.text||"").slice(0,90)})));
  plans.forEach(p=>{ const pl = p.placeId && S.places.find(x=>x.id===p.placeId), eat = pl && ["Food","Café","Nightlife"].includes(pl.kind);
    add(p.date, p.time||"99", tlRow({act:edit("plans",p.id), time:p.time, tile:tile(eat?"food":"pin", eat?"rose":"teal", eat?"Food":"Place"), t:p.title, s:[p.place,p.note].filter(Boolean).join(", ")})); });
  const seg = ["plan","places","pack","money"].includes(ui.tripSeg) ? ui.tripSeg : "plan";
  if (ui.tripSeg==="ideas") ui.tripSeg = "plan";
  const segH = `<div class="seg" role="group" aria-label="Trip view">${[["plan","Plan"],["places","Places"],["money","Money"]].map(([k,l])=>`<button data-act="tripSeg" data-k="${esc(k)}" aria-pressed="${esc(seg===k)}">${l}</button>`).join("")}</div>`;
  const lists = S.packlists.filter(l=>l.tripId===id), pk = lists.reduce((a,l)=>{ const c = packCount(l.id); return {n:a.n+c.n, d:a.d+c.d}; }, {n:0, d:0});
  const freeS = g && tr.end>=today() && (g.memberUids||[]).length>1 ? `<section class="stack"><h2>Who's free</h2>${whoFreeHtml(g.id, tr.start, tr.end)}</section>` : "";
  let body;
  if (seg==="money") body = g ? shMoney(g.id) : tripMoney(id);
  else if (seg==="places") body = tripPlaces(id);
  else if (seg==="pack") body = tripPack(tr);
  else body = tlCard(items, "Nothing planned yet, tap + to add a flight, stay or place", cityOn, multi, d=>weatherOn(stopOn(d), d)) + (g ? othersRoutes(g, tr) + freeS : "") + entryHtml(tr);
  const me = myName(), members = g ? g.members||[] : [];
  const whoami = g && !(me && members.some(m=>sameName(m,me))) ? `<div class="banner"><span>Which one is you?</span><span class="row">${members.map(m=>`<button class="chip" data-act="iam" data-n="${esc(m)}">${esc(m)}</button>`).join("")}<button class="chip" data-act="addMe">I'm not listed</button></span></div>` : "";
  const tiles = `<div class="ttiles"><button class="ttile blue" data-act="tripSeg" data-k="money"><span>Booked</span><b class="num">${money(costs,null,0)}${tr.budget?` of ${Math.round(Number(tr.budget)).toLocaleString("en-GB")}`:""}</b></button>
    ${lists.length ? `<button class="ttile sand" data-act="tripSeg" data-k="pack" aria-pressed="${esc(seg==="pack")}"><span>Packed</span><b class="num">${pk.d} of ${pk.n}</b></button>`
      : `<button class="ttile sand" data-act="add" data-sec="packlists" data-trip="${esc(id)}"><span>Packed</span><b>Start a list</b></button>`}</div>`;
  return tripTop(tr.name, "trip", true) + tripHero(tr, g ? `<div class="trip-with">${esc(members.join(", "))}</div>` : "") + tiles +
    (tr.note ? `<div class="trip-note">${esc(tr.note)}</div>` : "") + whoami + segH + body;
}

/* ---------- school: modules, sessions, exams ----------
   A module is every weekly slot with the same course code. Class dates run from your exchange
   start to end, skipping school breaks and public holidays where you'll be, and session N of the
   course outline goes on the Nth class date. */
const modKey = c => String(c.code||c.name||"").trim().toUpperCase();
const modRec = k => S.modules.find(m=>modKey(m)===k);
function modList(){
  const keys = [...new Set(S.classes.map(modKey).concat(S.modules.map(modKey)).filter(Boolean))];
  return keys.map(k=>{ const m = modRec(k), all = S.classes.filter(c=>modKey(c)===k), slots = all.filter(c=>!c.date).sort((a,b)=>Number(a.day)-Number(b.day) || a.start.localeCompare(b.start)),
      dated = all.filter(c=>c.date).sort((a,b)=>a.date.localeCompare(b.date) || a.start.localeCompare(b.start)), f = slots[0]||dated[0]||{};
    return {k, m, slots, dated, code:(m&&m.code)||f.code||"", name:(m&&m.name)||f.name||k, prof:(m&&m.prof)||f.prof||"", ects:Number((m&&m.ects)||f.ects)||0, room:(m&&m.room)||f.room||"", building:(m&&m.building)||""}; })
    .sort((a,b)=>a.name.localeCompare(b.name));
}
function dayOff(d){
  if (isIE() && IE_CAL.some(c=>(c.k==="break" && c.d<=d && d<=c.e) || (c.k==="hol" && c.d===d))) return true;
  const w = whereOn(d); if (!w || !w.cc) return false;
  const region = CITY_REGION[(w.city||"").toLowerCase()];
  return holidaysFor(w.cc, d.slice(0,4)).some(h=>h.d===d && (!h.regions || (region && h.regions.includes(region))));
}
const CLS = {key:"", dates:{}};
// Every class date for a module, in order: [{d, c}]
function classDates(k){
  const st = S.settings, sig = JSON.stringify([st.start, st.end, S.classes.length, S.classes.map(c=>c.day+c.start+modKey(c)+(c.date||"")).join(), Object.keys(HOL.mem).length]);
  if (CLS.key!==sig){ CLS.key = sig; CLS.dates = {}; }
  if (CLS.dates[k]) return CLS.dates[k];
  const out = [], all = S.classes.filter(c=>modKey(c)===k), slots = all.filter(c=>!c.date);
  if (st.start && st.end && slots.length) for (let d = st.start; d <= st.end; d = addDays(d,1)){ const dw = dowIdx(d);
    slots.filter(c=>Number(c.day)===dw).sort((a,b)=>a.start.localeCompare(b.start)).forEach(c=>{ if (!dayOff(d)) out.push({d, c}); }); }
  // one-off classes keep their own date, even outside the term or on a school break
  all.filter(c=>c.date).forEach(c=>out.push({d:c.date, c}));
  out.sort((a,b)=>a.d.localeCompare(b.d) || String(a.c.start).localeCompare(String(b.c.start)));
  return (CLS.dates[k] = out);
}
function sessionOn(c, d){
  if (c.date) return c.ses || c.topic ? {n:c.ses||"", t:c.topic||"", r:""} : null;
  const k = modKey(c), m = modRec(k); if (!m || !m.sessions || !m.sessions.length) return null;
  const i = classDates(k).filter(x=>!x.c.date).findIndex(x=>x.d===d && x.c.id===c.id); return i>=0 ? m.sessions[i] || null : null;
}
const inTerm = d => { const st = S.settings; return !st.start || !st.end || (st.start<=d && d<=st.end); };
// Weekly classes follow the term and school breaks; a dated class is on its date whatever the term says
const classesOn = d => (inTerm(d) && !dayOff(d) ? S.classes.filter(c=>!c.date && Number(c.day)===dowIdx(d)) : []).concat(S.classes.filter(c=>c.date===d)).sort((a,b)=>String(a.start).localeCompare(String(b.start)));
const sesTitle = s => (s.n ? "Session "+s.n+(s.t?": ":"") : "")+(s.t||"");
function classRow(c, d){
  const ses = d || c.date ? sessionOn(c, d || c.date) : null, mode = c.mode==="Async" || c.mode==="Online" ? c.mode : "";
  return `<button class="class" data-act="module" data-k="${esc(modKey(c))}"><div class="time">${c.date && c.start==="00:00" && /^23:5/.test(c.end) ? "All day" : `${esc(c.start)}<br><span class="muted">${esc(c.end)}</span>`}</div><div><div style="font-weight:500">${esc(c.name)}</div>${ses?`<div class="small ses-line">${esc(sesTitle(ses))}</div>`:""}<div class="small muted">${esc([c.kind,c.room,c.prof,mode].filter(Boolean).join(", "))}</div></div></button>`;
}
function deadlineRow(d){
  const isExam = d.kind==="Exam", done = !isExam && !!d.done; const n = daysBetween(today(), d.due); const urgent = !done && n<=3;
  const check = isExam ? "" : `<button class="check${done?" on":""}" data-act="toggle" data-sec="deadlines" data-id="${esc(d.id)}" aria-label="Mark ${esc(d.title)} ${done?"not done":"done"}">${done?TICK():""}</button>`;
  return `<div class="item dl${done?" done":""}" style="cursor:default">${check||`<span class="check-gap" aria-hidden="true"></span>`}${itile(d.kind)}
    <button class="main plain" data-act="edit" data-sec="deadlines" data-id="${esc(d.id)}"><div class="t">${esc(d.title)}${d.weight?` <span class="muted small">${esc(d.weight)}</span>`:""}</div><div class="s">${esc([d.course, fmtDW(d.due)+(d.time?" "+d.time:""), d.room].filter(Boolean).join(", "))}</div></button>
    <div class="r small due${urgent?" urgent":""}">${done?"done":rel(d.due)}</div></div>`;
}
function deadlineHomeRow(d){
  const n = daysBetween(today(), d.due); const urgent = (d.kind==="Exam" || !d.done) && n<=3;
  return `<button class="item" data-act="edit" data-sec="deadlines" data-id="${esc(d.id)}">${itile(d.kind)}<div class="main"><div class="t">${esc(d.title)}</div><div class="s">${esc([d.course, fmtDW(d.due)+(d.time?" "+d.time:""), d.room].filter(Boolean).join(", "))}</div></div><div class="r small" style="color:${urgent?"var(--bad)":"var(--muted)"};font-weight:${urgent?600:400}">${rel(d.due)}</div></button>`;
}
const exams = () => S.deadlines.filter(d=>d.kind==="Exam" && d.due>=today());
// An exam during a trip, or the day after it ends
const examClash = (a, b) => a && b ? exams().filter(x=>x.due>=a && x.due<=addDays(b,1)).sort((x,y)=>x.due.localeCompare(y.due))[0] || null : null;
function examCountdown(){
  const t = today(), x = exams().filter(e=>e.due>=t && daysBetween(t, e.due)<=14).sort((a,b)=>a.due.localeCompare(b.due));
  if (!x.length) return "";
  const n = daysBetween(t, x[0].due);
  return `<button class="card exam-count" data-act="edit" data-sec="deadlines" data-id="${esc(x[0].id)}"><div class="row between"><div><div class="big num">${n===0?"Today":n===1?"Tomorrow":n+" days"}</div><div class="small">${esc(x[0].title)}${x[0].course?", "+esc(x[0].course):""}</div></div><div class="small muted r">${esc([fmtDW(x[0].due), x[0].time, x[0].room].filter(Boolean).join(", "))}${x.length>1?`<div>${x.length-1} more exam${x.length>2?"s":""} soon</div>`:""}</div></div></button>`;
}
// When a class happens, short: "today 10:00", "tomorrow 10:00", "Mon 10:00"
function whenLbl(d, time){
  const n = daysBetween(today(), d), day = n===0 ? "today" : n===1 ? "tomorrow" : n>1 && n<7 ? DAYS[dowIdx(d)] : fmtDW(d);
  return day+(time?" "+time:"");
}
function moduleCard(m){
  const t = today(), dates = classDates(m.k), next = dates.find(x=>x.d>=t);
  const sub = next ? "Next "+whenLbl(next.d, next.c.start==="00:00" ? "" : next.c.start) : dates.length ? "Finished" : m.slots.map(c=>DAYS[Number(c.day)]+" "+c.start).join(", ");
  return `<button class="item" data-act="module" data-k="${esc(m.k)}"><div class="main"><div class="t">${esc(m.name)}</div><div class="s">${esc(sub)}</div></div></button>`;
}
// The next class in the coming week, as a hero card
function nextClassCard(){
  const t = today(), now = new Date(), hm = pad(now.getHours())+":"+pad(now.getMinutes());
  for (let i=0;i<=7;i++){ const d = addDays(t, i);
    const c = classesOn(d).find(x=>x.start!=="00:00" && (i>0 || String(x.end||x.start) > hm)); if (!c) continue;
    let when;
    if (i===0){ if (c.start<=hm) when = "now"; else { const mins = (Number(c.start.slice(0,2))*60+Number(c.start.slice(3,5))) - (now.getHours()*60+now.getMinutes()); when = mins<60 ? `in ${mins} min` : `in ${Math.round(mins/60)} h`; } }
    else when = whenLbl(d, c.start);
    return `<button class="card next-class" data-act="module" data-k="${esc(modKey(c))}"><span class="itile big blue" aria-hidden="true">${svg("book")}</span><span class="main"><span class="nc-name">${esc(c.name)}</span><span class="nc-when">${esc(when)}</span><span class="small muted">${esc([c.room,c.prof].filter(Boolean).join(", "))}</span></span></button>`; }
  return "";
}
function moduleView(k){
  const m = modList().find(x=>x.k===k); if (!m){ ui.mod = null; return viewSchool(); }
  const t = today(), rec = m.m, dates = classDates(k), ses = (rec && rec.sessions) || [];
  const dl = S.deadlines.filter(d=>d.course && (d.course===m.code || (!m.code && d.course.toLowerCase()===m.name.toLowerCase()))).sort((a,b)=>a.due.localeCompare(b.due));
  const slotH = m.slots.map(c=>`<button class="item" data-act="edit" data-sec="classes" data-id="${esc(c.id)}"><div class="main"><div class="t">${esc(DAYS[Number(c.day)])} ${esc(c.start)}–${esc(c.end)}</div><div class="s">${esc([c.kind, c.room].filter(Boolean).join(", "))}</div></div></button>`).join("");
  // dated classes carry their own session; the outline's Nth session goes on the Nth weekly date
  let wi = 0; const list = dates.map(x=>({x, s1: x.c.date ? sessionOn(x.c, x.d) : ses[wi++]}));
  if (!m.dated.length) for (let i=wi;i<ses.length;i++) list.push({x:null, s1:ses[i]});
  const firstUp = list.findIndex(r=>r.x && r.x.d>=t);
  const sesH = list.length ? list.map(({x, s1}, i)=>{ const past = x && x.d<t, mode = x && (x.c.mode==="Async" || x.c.mode==="Online") ? x.c.mode : "", title = s1 && (s1.n || s1.t) ? sesTitle(s1) : `Class ${i+1}`;
    return `<div class="item static${past?" done":""}${i===firstUp?" next":""}"><span class="time">${x?esc(fmtD(x.d)):"–"}</span><div class="main"><div class="t">${esc(title)}</div>${s1&&s1.r?`<div class="s">${esc(s1.r)}</div>`:""}${mode?`<div class="s">${esc(mode)}</div>`:""}${!x?`<div class="s">No class date left for this session</div>`:""}</div></div>`; }).join("") : "";
  const nextD = m.dated.find(c=>c.date>=t), datedH = m.dated.length ? `<div class="item static"><div class="main"><div class="t">Dated classes</div><div class="s">${esc(m.dated.length+" class"+(m.dated.length===1?"":"es")+(nextD?", next "+fmtDW(nextD.date):""))}</div></div></div>` : "";
  return subTop(m.name, `data-act="module" data-k=""`, "Back to School") +
    `<div class="card stack"><div class="row between"><b class="num">${m.ects?esc(m.ects+" ECTS"):""}</b><span class="small muted">${esc(m.code)}</span></div><div>${esc([m.prof, [m.room, m.building].filter(Boolean).join(", ")].filter(Boolean).join(", "))||'<span class="muted">Add the professor and room</span>'}</div>
      <div class="row" style="gap:8px"><button class="btn sm" data-act="${rec?"edit":"add"}" data-sec="modules"${rec?` data-id="${esc(rec.id)}"`:` data-code="${esc(m.code)}" data-name="${esc(m.name)}"`}>Edit module</button></div></div>
    <section class="stack"><div class="sect-head"><h2>Classes</h2></div>${slotH||datedH?`<div class="list">${slotH}${datedH}</div>`:`<div class="empty">No classes yet</div>`}</section>
    <section class="stack"><div class="sect-head"><h2>Exams and deadlines</h2></div>${dl.length?`<div class="list">${dl.map(deadlineRow).join("")}</div>`:`<div class="empty">No exams or deadlines for this module</div>`}</section>
    <section class="stack"><h2>Sessions</h2>${sesH?`<div class="list ses">${sesH}</div>`:`<div class="empty">Add your exchange dates and weekly classes to see every class date</div>`}</section>`;
}
function renderSchoolAdd(root){
  const m = ui.mod && modList().find(x=>x.k===ui.mod), mod = m ? ` data-code="${esc(m.code)}" data-name="${esc(m.name)}"` : "";
  const picks = [["book","blue","Add class",`data-act="add" data-sec="classes"${mod}`], ["download","teal","Import timetable (.ics)",`data-act="icsImport"`], ["study","rose","Add exam or deadline",`data-act="add" data-sec="deadlines"${m&&m.code?` data-code="${esc(m.code)}"`:""}`]];
  if (m){ const has = ((modRec(m.k)||{}).sessions||[]).length; picks.push(["file","sand",has?"Update course outline":"Add course outline",`data-act="outline" data-k="${esc(m.k)}"`]); }
  root.innerHTML = sheetShell("Add to School", `<div class="pick-grid">${picks.map(([ic,c,l,a])=>`<button class="pick" ${a}><span class="itile big ${c}" aria-hidden="true">${svg(ic)}</span><span>${esc(l)}</span></button>`).join("")}</div>`);
}
function viewSchool(){
  if (ui.mod) return moduleView(ui.mod);
  const seg = ui.schoolSeg==="calendar" ? "calendar" : "timetable";
  const segH = `<div class="seg" role="group" aria-label="School view">${[["timetable","Timetable"],["calendar","Calendar"]].map(([k,l])=>`<button data-act="sSeg" data-k="${k}" aria-pressed="${esc(seg===k)}">${l}</button>`).join("")}</div>`;
  if (seg==="calendar") return topBar("School") + segH + calendarView();
  if (!ui.schoolDate) ui.schoolDate = today();
  const sel = ui.schoolDate, mon = addDays(sel, -dowIdx(sel)), week = Array.from({length:7}, (_,i)=>addDays(mon, i)), t = today();
  const chips = week.map((d,i)=>{ const n = classesOn(d).length; return `<button class="chip wk${d===t?" is-today":""}" data-act="day" data-d="${d}" aria-pressed="${esc(d===sel)}" aria-label="${esc(fmtDW(d))}${n?", "+n+" class"+(n===1?"":"es"):""}"><span class="wk-d">${DAYS[i]}</span><b class="wk-n">${+d.slice(8)}</b><span class="wk-c">${n||""}</span></button>`; }).join("");
  const cls = classesOn(sel), weekLabel = fmtD(mon)+" – "+fmtD(week[6]);
  const mods = modList();
  const isOpen = d => d.kind==="Exam" ? d.due>=t : !d.done;
  const open = S.deadlines.filter(isOpen).sort((a,b)=>a.due.localeCompare(b.due));
  const done = S.deadlines.filter(d=>!isOpen(d)).sort((a,b)=>b.due.localeCompare(a.due));
  const spain = ccFromName(S.settings.country)==="ES" && !S.deadlines.some(x=>x.spain || x.kind==="Admin");
  return topBar("School") + segH + nextClassCard() + examCountdown() +
    `<div class="stack" id="wkRes" data-swipe="week"><div class="row between wk-nav"><button class="rbtn" data-act="schoolWeek" data-d="-7" aria-label="Previous week">${svg("back")}</button><h3 class="wk-label">${esc(weekLabel)}</h3><button class="rbtn" data-act="schoolWeek" data-d="7" aria-label="Next week">${svg("next")}</button></div>` +
    `<div class="chips" role="group" aria-label="Day, swipe for another week">${chips}</div>` +
    `<section class="stack"><h2>${esc(fmtDW(sel))}</h2>${cls.length?`<div class="list">${cls.map(c=>classRow(c, sel)).join("")}</div>`:`<div class="empty">No classes on this day</div>`}</section></div>` +
    `<section class="stack"><h2>Modules</h2>${mods.length?`<div class="list">${mods.map(moduleCard).join("")}</div>`:`<div class="empty">Add a class and its module appears here</div>`}</section>` +
    `<section class="stack"><h2>Exams and deadlines</h2>
${spain?`<div class="list"><button class="item sm-row" data-act="spainAdmin"><span class="itile teal" aria-hidden="true">${svg("file")}</span><span class="main t">Add Spain arrival checklist</span></button></div>`:""}
      ${open.length?`<div class="list">${open.map(deadlineRow).join("")}</div>`:`<div class="empty">Nothing due</div>`}
      ${done.length?`<details><summary class="small muted" style="cursor:pointer">${done.length} done</summary><div class="list" style="margin-top:8px">${done.map(deadlineRow).join("")}</div></details>`:""}</section>`;
}

/* ---------- calendar ----------
   Classes, exams, deadlines and trips, plus the holidays for wherever you'll be that day.
   The IE academic dates only show during your exchange. */
function dayEvents(d){
  const ev = [], w = whereOn(d);
  classesOn(d).forEach(c=>ev.push({k:"class", t:c.code||c.name||"Class", h:classRow(c, d)}));
  S.deadlines.filter(x=>x.due===d).forEach(x=>ev.push({k:x.kind==="Exam"?"exam":"due", t:x.title||x.name||"Due", h:deadlineRow(x)}));
  S.trips.filter(tr=>tr.start<=d && d<=tr.end).forEach(tr=>ev.push({k:"trip", t:tr.name, h:`<button class="item" data-act="trip" data-id="${esc(tr.id)}">${itile("Trip")}<div class="main"><div class="t">${esc(tr.name)}</div><div class="s">${esc(w&&w.kind==="trip"?placeName(w):"")}</div></div></button>`}));
  if (w && w.cc){ const region = CITY_REGION[(w.city||"").toLowerCase()];
    holidaysFor(w.cc, d.slice(0,4)).filter(h=>h.d===d && (!h.regions || (region && h.regions.includes(region)))).forEach(h=>ev.push({k:"hol", t:h.t, h:`<div class="item static">${itile("Holiday")}<div class="main"><div class="t">${esc(h.t)}</div><div class="s">${esc(ccName(w.cc))}${w.kind==="trip"?", shops may be shut":""}</div></div></div>`})); }
  if (isIE() && inTerm(d)) IE_CAL.filter(c=>c.k!=="hol" && (c.d===d || (c.e && c.d<=d && d<=c.e))).forEach(c=>ev.push({k:c.k==="break"?"brk":"term", t:c.t||c.name||"", h:calRow(c)}));
  return ev;
}
function calGoto(ym){ ui.calMonth = ym; ui.calDay = ym===today().slice(0,7) ? today() : ym+"-01"; ui.calSetOn = today(); }
function calMonthList(cur){
  const t = today(), ym = d => d.slice(0,7), next = x => { let [y,m] = x.split("-").map(Number); m++; if (m>12){ m = 1; y++; } return y+"-"+pad(m); };
  let a = S.settings.start ? ym(S.settings.start) : ym(t), z = S.settings.end ? ym(S.settings.end) : ym(addDays(t, 190));
  { let [y,m] = a.split("-").map(Number); m--; if (m<1){ m = 12; y--; } a = y+"-"+pad(m); }
  if (!S.settings.start || ym(t) < a) a = ym(t);
  if (cur < a) a = cur; if (cur > z) z = cur;
  const out = []; for (let x=a; x<=z && out.length<120; x=next(x)) out.push(x); return out;
}
function calendarView(){
  const t = today();
  if (!ui.calMonth) ui.calMonth = t.slice(0,7);
  if (!ui.calDay) ui.calDay = t;
  // left open overnight: the selected day follows today unless another month was picked
  if (ui.calSetOn && ui.calSetOn!==t && ui.calMonth===ui.calSetOn.slice(0,7)){ ui.calMonth = t.slice(0,7); ui.calDay = t; }
  ui.calSetOn = t;
  const [y, m] = ui.calMonth.split("-").map(Number), first = ui.calMonth+"-01", lead = dowIdx(first), days = new Date(y, m, 0).getDate(), rows = Math.ceil((lead+days)/7);
  const cells = [];
  for (let i=0;i<rows*7;i++){
    const d = addDays(first, i-lead), out = d.slice(0,7)!==ui.calMonth, ev = dayEvents(d), n = +d.slice(8);
    const chips = ev.slice(0,3).map(e=>`<span class="scal-e k-${e.k}">${esc(e.t||"")}</span>`).join("");
    cells.push(`<button class="scal-d${d===t?" is-today":""}${d===ui.calDay&&d!==t?" on":""}${out?" out":""}" data-act="calDay" data-d="${d}" aria-label="${esc(fmtDW(d))}${ev.length?", "+ev.length+" things":""}"><span class="scal-n">${n}</span>${chips}${ev.length>3?`<span class="scal-more">+${ev.length-3}</span>`:""}</button>`); }
  const label = new Date(y, m-1, 1).toLocaleDateString("en-GB", {month:"long", year:"numeric"});
  const mons = calMonthList(ui.calMonth).map((x,i,arr)=>{ const yr = x.slice(0,4), yl = x.slice(5)==="01" && i>0 ? `<span class="scal-yr">${yr}</span>` : "";
    return yl + `<button class="scal-m${x===ui.calMonth?" on":""}" data-act="calMonth" data-m="${x}" aria-pressed="${x===ui.calMonth}">${new Date(+yr, +x.slice(5)-1, 1).toLocaleDateString("en-GB", {month:"short"})}</button>`; }).join("");
  const sel = ui.calDay, ev = dayEvents(sel), w = whereOn(sel);
  return `<h2>${esc(label)}</h2><div class="scal-months">${mons}</div>
    <div class="card scal"><div class="scal-wk">${DAYS.map(d=>`<span class="scal-h">${d.slice(0,1)}</span>`).join("")}</div><div class="scal-grid" data-swipe="cal">${cells.join("")}</div></div>
    <section class="stack"><div class="sect-head"><h2>${esc(fmtDW(sel))}</h2><span class="small muted">${esc(placeName(w))}</span></div>${ev.length?`<div class="list">${ev.map(e=>e.h).join("")}</div>`:`<div class="empty">Nothing on</div>`}</section>
    <button class="btn" data-act="ics">Add to phone calendar</button>`;
}

/* ---------- course outline ----------
   The PDF is read on the phone (pdf.js), never uploaded. Lines like "Session 3: Cost of capital"
   become sessions, which you check and fix before saving. */
async function pdfText(file){
  const V = "3.11.174", base = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${V}/`;
  if (!window.pdfjsLib) await loadScript(base+"pdf.min.js");
  if (!pdfText.worker){ const src = await (await fetch(base+"pdf.worker.min.js")).text(); pdfText.worker = URL.createObjectURL(new Blob([src], {type:"text/javascript"})); }
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = pdfText.worker;
  const doc = await window.pdfjsLib.getDocument({data: await file.arrayBuffer()}).promise, lines = [];
  for (let i=1;i<=doc.numPages;i++){ const tc = await (await doc.getPage(i)).getTextContent(); let row = [], y = null;
    tc.items.forEach(it=>{ const yy = Math.round(it.transform[5]); if (y!==null && Math.abs(yy-y)>2){ lines.push(row.join(" ")); row = []; } y = yy; if (it.str.trim()) row.push(it.str.trim()); if (it.hasEOL){ lines.push(row.join(" ")); row = []; y = null; } });
    if (row.length) lines.push(row.join(" ")); }
  return lines.join("\n");
}
function parseSessions(text){
  const lines = String(text||"").split(/\r?\n/).map(x=>x.replace(/\s+/g," ").trim()).filter(Boolean), out = new Map();
  lines.forEach((ln,i)=>{ const m = ln.match(/^(?:session|sesión|sesion|class|lecture|week)\s*#?\s*(\d{1,2})\b\s*[:.\-–—)]*\s*(.*)$/i); if (!m) return;
    const n = Number(m[1]); if (out.has(n) || n<1 || n>60) return;
    let t = m[2].replace(/^\(?(?:live in-person|live online|asynchronous|in-person|online)\)?\s*[:.\-–—]?\s*/i,"").trim();
    if (!t && lines[i+1] && !/^(?:session|class|lecture|week)\s*\d/i.test(lines[i+1])) t = lines[i+1];
    out.set(n, t.slice(0,140)); });
  return [...out.entries()].sort((a,b)=>a[0]-b[0]).map(([n,t])=>({n, t:t||"Topic to add"}));
}
const sessionsText = list => list.map(x=>`${x.n}. ${x.t}`).join("\n");
function readSessionsText(text){ return String(text||"").split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map((ln,i)=>{ const m = ln.match(/^(\d{1,2})\s*[.):\-–]\s*(.*)$/); return m ? {n:Number(m[1]), t:m[2].trim()||"Topic to add"} : {n:i+1, t:ln}; }); }
function renderOutlineSheet(root){
  const k = sheet.preset.k, m = modList().find(x=>x.k===k), rec = modRec(k), cur = sheet.preset.text!=null ? sheet.preset.text : sessionsText((rec && rec.sessions)||[]);
  const n = classDates(k).length;
  root.innerHTML = `<div class="scrim" data-act="scrim"><form class="sheet" id="outlineForm" role="dialog" aria-modal="true" aria-label="Course outline">
    <div class="row between"><h2>Course outline</h2><button type="button" class="btn ghost" data-act="close">Cancel</button></div>
    <div class="small muted">${esc(m?m.name:"")}${n?`, ${n} class dates this semester`:""}</div>
    <div class="row" style="gap:8px"><button type="button" class="btn" data-act="outlinePdf" style="flex:1">Read a PDF</button></div>
    <div id="olMsg" class="small muted"></div>
    <div class="fields"><div class="field full"><label for="ol_txt">Sessions, one per line</label><textarea id="ol_txt" rows="12" placeholder="1. Introduction&#10;2. Cost of capital&#10;…">${esc(cur)}</textarea><span class="hint">Or paste the outline's text here and tap Find sessions</span></div></div>
    <div id="formErr" class="small" style="color:var(--bad)"></div>
    <div class="row between"><button type="button" class="btn" data-act="outlineFind">Find sessions</button><button class="btn primary" type="submit">Save</button></div></form></div>`;
  root.querySelector("#outlineForm").addEventListener("submit", ev=>{
    ev.preventDefault(); const list = readSessionsText(document.getElementById("ol_txt").value);
    let r = modRec(k); if (!r){ r = {id:uidGen(), code:m?m.code:"", name:m?m.name:k}; S.modules.push(r); }
    r.sessions = list; closeSheet(); CLS.key = ""; save("modules"); toast(list.length ? `${list.length} session${list.length>1?"s":""} saved` : "Sessions cleared");
  });
}
/* ---------- calendar import ----------
   A timetable exported from the school's calendar (.ics): every event becomes a dated class, grouped
   into modules by course name. Times stay as written in the file. Importing again updates by event id. */
function icsGroup(text){
  const evs = window.OXLIB.parseIcs(text).filter(e=>e.startTime), by = new Map();
  evs.forEach(e=>{ const c = window.OXLIB.icsClass(e); if (!c.course) return;
    const uid = e.uid || `ics-${c.course}-${e.start}-${e.startTime}`.toLowerCase().replace(/\s+/g,"-");
    if (!by.has(c.course.toLowerCase())) by.set(c.course.toLowerCase(), {course:c.course, prof:"", items:new Map(), on:true});
    const g = by.get(c.course.toLowerCase()); if (!g.prof && c.prof) g.prof = c.prof; g.items.set(uid, {uid, e, c}); });
  return [...by.values()].map(g=>{ const items = [...g.items.values()].sort((a,b)=>(a.e.start+a.e.startTime).localeCompare(b.e.start+b.e.startTime));
    return {course:g.course, prof:g.prof, items, on:true, n:items.length, exams:items.filter(x=>x.c.exam).length, from:items[0].e.start}; })
    .sort((a,b)=>a.course.localeCompare(b.course));
}
function icsLoaded(text){
  if (!sheet || sheet.sec!=="icsImport") return;
  const courses = /BEGIN:VCALENDAR/i.test(text||"") ? icsGroup(text) : [];
  sheet.ics = courses.length ? courses : null; sheet.msg = courses.length ? "" : "No classes found in that file\nChoose a calendar file (.ics) from your school";
  renderSheet();
}
async function icsFetch(){
  const el = document.getElementById("ic_url"); let u = el ? el.value.trim() : ""; if (!u) return;
  u = u.replace(/^webcal:\/\//i, "https://"); const msg = document.getElementById("icMsg"); if (msg) msg.textContent = "Fetching…";
  try { const r = await fetch(u); if (!r.ok) throw 0; icsLoaded(await r.text()); }
  catch(e){ if (sheet && sheet.sec==="icsImport"){ sheet.msg = "That link can't be opened from the app\nDownload the file and choose it instead"; sheet.url = u; renderSheet(); } }
}
function renderIcsSheet(root){
  const cs = sheet.ics || [], pick = cs.filter(c=>c.on), total = pick.reduce((a,c)=>a+c.n, 0);
  const rowH = cs.map((c,i)=>`<label class="ics-row"><input type="checkbox" data-ci="${i}"${c.on?" checked":""}><span class="main"><span class="t">${esc(c.course)}</span><span class="s">${esc(`${c.n} class${c.n===1?"":"es"}${c.exams?`, ${c.exams} exam${c.exams===1?"":"s"}`:""}, from ${fmtD(c.from)}`)}</span></span></label>`).join("");
  root.innerHTML = `<div class="scrim" data-act="scrim"><form class="sheet" id="icsForm" role="dialog" aria-modal="true" aria-label="Import calendar">
    <div class="row between"><h2>Import calendar</h2><button type="button" class="btn ghost" data-act="close">Cancel</button></div>
    <div class="row" style="gap:8px"><button type="button" class="btn" data-act="icsPick" style="flex:1">Choose .ics file</button></div>
    <div class="fields"><div class="field full"><label for="ic_url">Or paste a calendar link <span style="font-weight:400">(optional)</span></label><div class="row" style="gap:8px"><input id="ic_url" type="url" inputmode="url" autocomplete="off" style="flex:1;min-width:0" value="${esc(sheet.url||"")}"><button type="button" class="btn" data-act="icsFetch">Fetch</button></div></div></div>
    <div id="icMsg" class="small muted">${esc(sheet.msg||"")}</div>
    ${cs.length?`<div class="list ics-list">${rowH}</div>`:""}
    <div class="row between"><span></span><button class="btn primary" type="submit" id="icGo"${total?"":" disabled"}>${total?`Import ${total} class${total===1?"":"es"}`:"Import"}</button></div></form></div>`;
  root.querySelectorAll("input[data-ci]").forEach(cb=>cb.addEventListener("change", ()=>{ cs[Number(cb.dataset.ci)].on = cb.checked;
    const n = cs.filter(c=>c.on).reduce((a,c)=>a+c.n, 0), b = document.getElementById("icGo"); b.disabled = !n; b.textContent = n ? `Import ${n} class${n===1?"":"es"}` : "Import"; }));
  root.querySelector("#icsForm").addEventListener("submit", ev=>{ ev.preventDefault(); if (pick.length) icsApply(pick); });
}
function icsApply(courses){
  let nClass = 0;
  courses.forEach(g=>{
    const known = modList().find(m=>m.name.toLowerCase()===g.course.toLowerCase());
    let rec = known ? modRec(known.k) : null;
    if (!rec){ rec = {id:uidGen(), code:known?known.code:"", name:known?known.name:g.course}; S.modules.push(rec); }
    if (!rec.prof && g.prof) rec.prof = g.prof;
    const key = modKey(rec), ids = new Set(g.items.map(x=>x.uid));
    S.classes = S.classes.filter(c=>!(c.src==="ics" && modKey(c)===key && !ids.has(c.uid)));
    S.deadlines = S.deadlines.filter(d=>!(d.src==="ics" && d.course && (d.course===rec.code || d.course.toLowerCase()===rec.name.toLowerCase()) && !ids.has(d.uid)));
    g.items.forEach(({uid, e, c})=>{
      const f = {code:rec.code||"", name:rec.name, day:String(dowIdx(e.start)), date:e.start, start:e.startTime, end:e.endTime||e.startTime, room:c.room, prof:c.prof||g.prof, ses:c.ses, topic:c.topic, mode:c.mode, uid, src:"ics"};
      const old = S.classes.find(x=>x.src==="ics" && x.uid===uid);
      if (old) Object.assign(old, f); else S.classes.push(Object.assign({id:uidGen(), kind:""}, f));
      nClass++;
      if (c.exam){
        const txt = e.summary+" "+e.description, title = /mid-?term/i.test(txt) ? "Midterm exam" : /\bfinal\b/i.test(txt) ? "Final exam" : /\bquiz\b/i.test(txt) ? "Quiz" : rec.name+" exam";
        const dl = S.deadlines.find(x=>x.src==="ics" && x.uid===uid), fd = {kind:"Exam", course:rec.code||rec.name, due:e.start, time:e.startTime, room:c.room};
        if (dl) Object.assign(dl, fd); else S.deadlines.push(Object.assign({id:uidGen(), title, uid, src:"ics"}, fd));
      }
    });
  });
  CLS.key = ""; closeSheet(); save("classes","modules","deadlines");
  toast(`Imported ${nClass} class${nClass===1?"":"es"} from ${courses.length} course${courses.length===1?"":"s"}`);
}
async function onOutlineFile(f){
  if (!f || !sheet || sheet.sec!=="outline") return; const msg = document.getElementById("olMsg"); if (msg) msg.textContent = "Reading the PDF…";
  try { const text = await pdfText(f), list = parseSessions(text);
    if (!sheet || sheet.sec!=="outline") return;
    sheet.preset.text = list.length ? sessionsText(list) : text.slice(0, 6000); renderSheet();
    const m2 = document.getElementById("olMsg"); if (m2) m2.textContent = list.length ? `Found ${list.length} sessions\nCheck them before saving` : "No session list found\nThe outline's text is below, so you can tidy it up";
  } catch(e){ if (msg) msg.textContent = "Couldn't read that PDF\nPaste the outline's text instead"; }
}

const MORE = [
  ["contacts","Emergency",I.sos,"rose"],
  ["wallet","Wallet",I.wallet,"blue"],
  ["addresses","Addresses",I.pin,"teal"],
  ["packing","Packing",I.pack,"sand"],
  ["journal","Journal",I.book,"sand"],
  ["settings","Settings",I.gear,"grey"]
];
const hasNum = v => /[0-9@]/.test(String(v||""));
const callHref = v => /@/.test(v) ? "mailto:"+v.trim() : "tel:"+String(v).replace(/[^\d+]/g,"");
function viewMore(){
  if (!ui.more) return topBar("More") + examplesBanner() + `<div class="more-grid">${MORE.map(([k,l,ic,c])=>`<button class="mtile" data-act="more" data-k="${esc(k)}"><span class="itile big ${c}" aria-hidden="true">${ic}</span><span class="mt-n">${l}</span></button>`).join("")}</div>`;
  const back = `data-act="more" data-k=""`;
  const k = ui.more, meta = MORE.find(x=>x[0]===k);
  if (!meta){ ui.more = null; return viewMore(); }
  if (k==="settings") return subTop("Settings", back, "Back to More") + settingsView();
  let body = "";
  if (k==="wallet"){
    const t = today();
    body = S.wallet.length ? `<div class="list">${S.wallet.slice().sort((a,b)=>(a.expiry||"9").localeCompare(b.expiry||"9")).map(w=>{ const n = w.expiry?daysBetween(t,w.expiry):null;
      const tag = n==null?"":n<0?'<span class="small due urgent">Expired</span>':n<=60?`<span class="small due urgent">Expires ${rel(w.expiry)}</span>`:`<span class="small muted">Valid to ${fmtD(w.expiry,{month:"short",year:"numeric"})}</span>`;
      return `<button class="item" data-act="edit" data-sec="wallet" data-id="${esc(w.id)}"><span class="itile blue" aria-hidden="true">${svg("idcard")}</span><div class="main"><div class="t">${esc(w.name)}</div>${w.number?`<div class="s num">${esc(w.number)}</div>`:""}${w.note?`<div class="s">${esc(w.note)}</div>`:""}</div><div class="r">${tag}</div></button>`; }).join("")}</div>` : `<div class="empty">No documents yet</div>`;
  }
  if (k==="packing"){
    ensurePackLists();
    const l = ui.packList && S.packlists.find(x=>x.id===ui.packList);
    if (l) return subTop(l.name, `data-act="packBack"`, "Back to Packing") + packListSection(l, {page:true});
    return subTop("Packing", back, "Back to More") + packIndex();
  }
  if (k==="addresses"){
    const order = a => ADDR_KINDS.indexOf(a.kind), list = S.addresses.slice().sort((a,b)=>order(a)-order(b) || String(a.name).localeCompare(b.name));
    const ic = a => ({Residence:["house","sand"], University:["campus","blue"], Friend:["pin","teal"], Work:["shop","blue"], Health:["sos","rose"]})[a.kind] || ["pin","sand"];
    body = list.length ? `<div class="list">${list.map(a=>{ const [i,c] = ic(a);
      return `<div class="item static addr"><span class="itile ${c}" role="img" aria-label="${esc(a.kind||"Other")}">${svg(i)}</span><button class="main plain" data-act="edit" data-sec="addresses" data-id="${esc(a.id)}"><div class="t">${esc(a.name)}</div><div class="s">${esc(a.address)}</div>${a.note?`<div class="s">${esc(a.note)}</div>`:""}</button><button class="rbtn sand" data-act="copy" data-v="${esc(a.address)}" aria-label="Copy address of ${esc(a.name)}">${svg("copy")}</button><a class="rbtn sand" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(a.address)}" target="_blank" rel="noopener" aria-label="Directions to ${esc(a.name)}">${svg("map")}</a></div>`; }).join("")}</div>`
      : `<div class="list"><button class="item" data-act="add" data-sec="addresses" data-kind="Residence"><span class="itile sand" aria-hidden="true">${svg("house")}</span><span class="main t">Add my residence</span></button><button class="item" data-act="add" data-sec="addresses" data-kind="University"><span class="itile blue" aria-hidden="true">${svg("campus")}</span><span class="main t">Add my school</span></button></div>`;
  }
  if (k==="contacts"){
    const have = S.contacts.filter(c=>hasNum(c.value)), none = S.contacts.filter(c=>!hasNum(c.value));
    const rows = have.map(c=>`<div class="item static"><span class="itile rose" aria-hidden="true">${svg(/@/.test(c.value)?"file":"call")}</span><button class="main plain" data-act="edit" data-sec="contacts" data-id="${esc(c.id)}"><div class="t">${esc(c.label)}</div><div class="s num">${esc(c.value)}</div>${c.note?`<div class="s">${esc(c.note)}</div>`:""}</button><button class="rbtn sand" data-act="copy" data-v="${esc(c.value)}" aria-label="Copy ${esc(c.label)}">${svg("copy")}</button><a class="rbtn sand" href="${esc(callHref(c.value))}" aria-label="${/@/.test(c.value)?"Email":"Call"} ${esc(c.label)}">${svg(/@/.test(c.value)?"file":"call")}</a></div>`).join("");
    const addRow = none.length ? `<button class="item" data-act="edit" data-sec="contacts" data-id="${esc(none[0].id)}"><span class="itile sand" aria-hidden="true">${svg("plus")}</span><div class="main"><div class="t">Add numbers</div><div class="s">${esc(none.map(c=>c.label).join(", "))}</div></div></button>` : "";
    const starter = !S.contacts.length && ccFromName(S.settings.country)==="ES" ? `<div class="list"><button class="item" data-act="sosStarter"><span class="itile rose" aria-hidden="true">${svg("sos")}</span><span class="main t">Add Spain emergency numbers</span></button></div>` : "";
    body = sosCards() + (rows||addRow ? `<div class="list">${rows}${addRow}</div>` : starter);
  }
  if (k==="places"){
    body = S.places.length?`<div class="list">${S.places.map(p=>`<div class="item static"><button class="main plain" data-act="edit" data-sec="places" data-id="${esc(p.id)}"><div class="t">${esc(p.name)} ${p.visited?'<span class="tag good">Been</span>':""}</div><div class="s">${esc([p.kind,p.city,p.note].filter(Boolean).join(", "))}</div></button><a class="btn sm" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([p.name,p.city].filter(Boolean).join(" "))}" target="_blank" rel="noopener">Map</a></div>`).join("")}</div>`:`<div class="empty">Save places people recommend so you don't lose them in a group chat</div>`;
  }
  if (k==="bucket"){
    const tierRank = t => { const i = TIERS.indexOf(t); return i<0?9:i; };
    const best = b => Math.min(...[b.tierG,b.tierC,b.yawhong,b.xinhui].map(tierRank));
    const rows = S.bucket.slice().sort((a,b)=>best(a)-best(b) || (a.country||"").localeCompare(b.country||"") || (a.city||"").localeCompare(b.city||""));
    const who = b => [["You",b.tierG],["C",b.tierC],["Yawhong",b.yawhong],["Xinhui",b.xinhui]].filter(x=>x[1]).map(x=>`<span class="tag${x[1]==="Must go"?" stamp":""}">${esc(x[0])}: ${esc(x[1])}</span>`).join(" ");
    body = gsHint() + (rows.length?`<div class="list">${rows.map(b=>`<div class="item static"><button class="main plain" data-act="edit" data-sec="bucket" data-id="${esc(b.id)}"><div class="t">${esc([b.city,b.country].filter(Boolean).join(", "))}</div><div class="s">${esc([b.start&&b.end?fmtD(b.start)+" – "+fmtD(b.end):b.start?fmtD(b.start):"",b.todo].filter(Boolean).join(", "))}</div>${who(b)?`<div class="row" style="gap:4px;margin-top:4px">${who(b)}</div>`:""}</button><a class="btn sm" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([b.city,b.country].filter(Boolean).join(" "))}" target="_blank" rel="noopener">Map</a></div>`).join("")}</div>`:`<div class="empty">Countries and cities you want to see<br>Link your Places to Visit sheet in Settings to pull them in</div>`);
  }
  if (k==="journal"){
    body = S.journal.length?`<div class="stack">${S.journal.slice().sort((a,b)=>(b.date||"").localeCompare(a.date||"")).map(j=>{ const tr = j.tripId ? S.trips.find(t=>t.id===j.tripId) : S.trips.find(t=>t.start<=j.date && j.date<=t.end);
      return `<button class="card jcard" data-act="edit" data-sec="journal" data-id="${esc(j.id)}"><span class="itile rose" aria-hidden="true">${svg("book")}</span><span class="main"><span class="t">${esc(j.title)}</span><span class="s small muted">${esc(fmtDW(j.date)+(tr?", "+tr.name:""))}</span>${j.text?`<span class="jtext small">${esc(j.text)}</span>`:""}</span></button>`; }).join("")}</div>`:`<div class="empty">No entries yet</div>`;
  }
  return subTop(meta[1], back, "Back to More") + body;
}
const setRow = (act, label, val, o) => `<button class="item srow${o&&o.danger?" danger":""}${o&&o.noChev?" noarrow":""}" data-act="${act}"${o&&o.extra||""}><span class="main t">${label}</span>${val?`<span class="r small muted">${val}</span>`:""}</button>`;
const setSwitch = (act, label, on) => `<label class="item srow"><span class="main t">${label}</span><input type="checkbox" class="sw" role="switch" data-act="${act}"${on?" checked":""}></label>`;
function settingsView(){
  const st = S.settings, dfmt = x => fmtD(x,{day:"numeric",month:"short"});
  const stale = st.autoRates!==false && (!st.ratesAt || Date.now()-new Date(st.ratesAt).getTime() > 2*864e5);
  const exch = `<button class="item srow" data-act="settings"><span class="main"><span class="t">Your exchange</span><span class="s">${esc([st.city, st.school].filter(Boolean).join(", ")||"Not set")}</span><span class="s">${esc([st.start&&st.end?dfmt(st.start)+" – "+dfmt(st.end):"", st.home&&st.local?st.home+" to "+st.local:""].filter(Boolean).join(", "))}</span></span></button>`;
  const acct = AUTH.state==="in" ? `<button class="item srow" data-act="signOut"><span class="main"><span class="t">${esc(AUTH.user.displayName||"Account")}${AUTH.username?` @${esc(AUTH.username)}`:""}</span><span class="s">${esc(AUTH.user.email||"")}</span></span><span class="r small muted">${ui.signOutArm?"Tap again to sign out":"Sign out"}</span></button>
    ${UNAME.editing?`<div class="item static">${nameForm(false)}</div>`:setRow("unameEdit","Change username")}` : "";
  return `<div class="sgroup list">${exch}${setRow("settings","Your name",esc(st.myName||"Not set"))}${acct}</div>
    <div class="sgroup list">${setSwitch(S.settings.notify&&notifyOn()?"notifyOff":"notifyOn","Notifications",S.settings.notify&&notifyOn())}${setSwitch("autoRates","Exchange rates update daily",st.autoRates!==false)}${stale?setRow("ratesNow","Rates are out of date","Update now",{noChev:true}):""}</div>
    <div class="sgroup list"><div class="item static pw-set"><span class="main"><span class="t">Cards and accounts</span>
      <span class="chips" role="group" aria-label="Cards and accounts">${METHODS().map(m=>`<button type="button" class="chip" data-act="pwDel" data-k="${esc(m)}" aria-label="${ui.pwArm===m?"Tap again to remove "+esc(m):"Remove "+esc(m)}">${ui.pwArm===m?"Remove "+esc(m):esc(m)+svg("x","sm")}</button>`).join("")}${ui.pwAdding
        ? `<span class="q-add"><label class="sr" for="s_newpw">Card or account</label><input id="s_newpw" placeholder="e.g. DBS card" autocomplete="off" maxlength="30" enterkeyhint="done"><button type="button" class="btn sm" data-act="pwAdd">Add</button></span>`
        : `<button type="button" class="chip" data-act="pwAdding" aria-label="Add card or account" title="Add card or account">${svg("plus")}</button>`}</span></span></div></div>
    <div class="sgroup list">${setRow("export","Export backup")}${setRow("import","Import backup")}<div class="hint" id="ioMsg"></div></div>
    <div class="sgroup list"><button class="item srow noarrow" data-act="setAdv" aria-expanded="${esc(!!ui.advOpen)}"><span class="main t">Advanced</span>${svg(ui.advOpen?"chevup":"chevdown","sm chev")}</button>${ui.advOpen?`<div class="adv">${gsCard()}</div>`:""}</div>
    ${st.hasExamples&&!DEMO.on?`<div class="sgroup list">${setRow("clearEx", ui.exArm?"Tap again to remove example data":"Remove example data", "", {noChev:true})}</div>`:""}
    <div class="sgroup list"><a class="item srow" href="privacy.html" target="_blank" rel="noopener"><span class="main t">Privacy</span></a></div>
    <div class="sgroup list">${setRow("wipe", ui.wipeArm?"Tap again to erase everything":"Erase all data", "", {danger:true, noChev:true})}${AUTH.state==="in"&&!DEMO.on?setRow("delAcct", ui.delArm?"Tap again to delete your account":"Delete account", "", {danger:true, noChev:true}):""}</div>
    <div class="set-foot small muted"><span>Version ${BUILD}</span><button class="btn ghost sm" data-act="refreshApp">Refresh app</button></div>`;
}

/* ---------- Google Sheets two-way sync ----------
   Talks to the Apps Script web app in sheets-sync/Code.gs. Each sync pulls every linked
   tab, compares each row with the app and with the last synced copy (GS.st.base), and
   sends back only what changed in the app. If both sides changed the same row, the sheet wins.
   Rows are only deleted from a sheet when they were deleted in the app (tombstones), so
   erasing the app or importing a backup never empties a sheet. */
// Flat hunt is no longer in the app: its rows stay in the sheet and in backups, they just stop syncing
const GS_SECS = ["expenses","bucket"];
const GS_FIELDS = {
  expenses:{date:"date",group:"text",sub:"text",city:"text",item:"text",eur:"num",sgd:"num",remarks:"text"},
  housing:{decision:"text",link:"text",eur:"num",location:"text",metro:"num",size:"num",beds:"num",baths:"num",floor:"num",notes:"text",nearby:"text"},
  bucket:{tierG:"text",country:"text",city:"text",start:"date",end:"date",todo:"text"}
};
const GS = {busy:false, again:false, timer:null, err:"", st:{base:{}, tomb:{}, last:null, issues:{}}};
try { const raw = localStorage.getItem("xc.sync"); if (raw) Object.assign(GS.st, JSON.parse(raw)); } catch(e){}
function gsStore(){ try { localStorage.setItem("xc.sync", JSON.stringify(GS.st)); } catch(e){} }
const r2 = x => Math.round(x*100)/100;
function gsNorm(type, x){
  if (type==="num"){ if (x===""||x==null) return ""; const n = Number(x); return isNaN(n) ? "" : r2(n); }
  return String(x==null?"":x).replace(/\r\n?/g,"\n");
}
function gsHash(sec, v){ const f = GS_FIELDS[sec]; return JSON.stringify(Object.keys(f).map(k=>gsNorm(f[k], v[k]))); }
function gsAutoGroup(e){
  const k = kindOf(e);
  if (k==="pre") return "Pre-Trip";
  if (k==="travel") return "Travel";
  if (e.recurId || e.cat==="Accommodation" || e.cat==="Rent" || e.cat==="Phone & bills") return "Monthly";
  return "Daily";
}
// app item -> the sheet's columns
function gsToV(sec, it){
  if (sec!=="expenses"){ const v = {}; Object.keys(GS_FIELDS[sec]).forEach(k=>v[k]=it[k]==null?"":it[k]); return v; }
  const amt = Number(it.amount)||0; let eur = 0, sgd = 0;
  if (it.cur==="EUR") eur = amt;
  else if (it.cur==="SGD"){ sgd = amt; eur = Number(it.eurRef)||0; }
  else eur = r2(amt*rate(it.cur)/rate("EUR"));
  const sub = it.sub!==undefined && (SUB2CAT[it.sub]||"Other")===it.cat ? it.sub : (CAT2SUB[it.cat]||"Others");
  return {date:it.date||"", group:it.group||gsAutoGroup(it), sub, city:it.city||"", item:it.note||"", eur, sgd, remarks:it.remarks||""};
}
// sheet row -> app item (keeps app-only fields like trip, split and paid by)
function gsFromV(sec, row, old){
  const it = Object.assign({}, old||{id:row.id}, row.ro||{});
  if (sec!=="expenses"){ Object.assign(it, row.v); return it; }
  const v = row.v, eur = Number(v.eur)||0, sgd = Number(v.sgd)||0;
  if (sgd){ it.amount = sgd; it.cur = "SGD"; it.eurRef = eur||undefined; }
  else { it.amount = eur; it.cur = "EUR"; delete it.eurRef; }
  Object.assign(it, {date:v.date, group:v.group, sub:v.sub, cat:SUB2CAT[v.sub]||"Other", city:v.city, note:v.item, remarks:v.remarks});
  if (!old){ it.paidBy = "me"; it.splitWith = ""; it.tripId = ""; }
  return it;
}
const gsSyncable = (sec, it) => !(sec==="expenses" && it.settle);
function gsTomb(sec, id){ if (!GS_SECS.includes(sec) || GS.st.base[id]===undefined) return; (GS.st.tomb[sec] = GS.st.tomb[sec]||[]).push(id); gsStore(); }
function gsSoon(){ if (frozen() || !S.settings.gsync || GS.applying) return; clearTimeout(GS.timer); GS.timer = setTimeout(()=>gsSync(false), 2500); }

async function gsSync(manual){
  if (frozen()) return;
  // With accounts on, only sync once the account's copy has loaded, or stale phone data could overwrite the sheet.
  const cfg = S.settings.gsync; if (!cfg || AUTH.state!=="local" && !(AUTH.state==="in" && CLOUD.ready)) return;
  if (S.settings.hasExamples){ GS.err = "Clear the example data first, so it doesn't end up in your sheets"; render(); return; }
  if (GS.busy){ GS.again = true; return; }
  GS.busy = true; GS.err = ""; if (manual) render();
  try {
    const res = await fetch(cfg.url + (cfg.url.includes("?")?"&":"?") + "t=" + encodeURIComponent(cfg.token) + "&_=" + Date.now(), {redirect:"follow"});
    const pull = await res.json();
    if (!pull.ok) throw new Error(pull.error||"The sheet script refused the request");
    const base = GS.st.base, ops = [], issues = {};
    let changed = 0;
    for (const sec of GS_SECS){
      const tab = pull.tabs && pull.tabs[sec];
      if (!tab || tab.error){ issues[sec] = tab ? tab.error : "Not returned"; continue; }
      const tomb = new Set(GS.st.tomb[sec]||[]);
      const inSheet = new Set(tab.rows.map(r=>r.id));
      const list = S[sec] = S[sec]||[];
      for (const row of tab.rows){
        const s = gsHash(sec, row.v), b = base[row.id];
        const i = list.findIndex(x=>x.id===row.id);
        if (i>=0){
          const a = gsHash(sec, gsToV(sec, list[i]));
          if (a===s){ base[row.id] = s; Object.assign(list[i], row.ro||{}); }
          else if (s!==b){ list[i] = gsFromV(sec, row, list[i]); base[row.id] = s; changed++; } // sheet changed (or both did: sheet wins)
          else ops.push({sec, op:"upsert", id:row.id, v:gsToV(sec, list[i])});                                       // only the app changed
        } else if (tomb.has(row.id)) ops.push({sec, op:"delete", id:row.id});
        else { list.push(gsFromV(sec, row, null)); base[row.id] = s; changed++; }
      }
      for (const it of list.slice()){
        if (inSheet.has(it.id) || !gsSyncable(sec, it)) continue;
        const b = base[it.id];
        if (b!==undefined && gsHash(sec, gsToV(sec, it))===b){ S[sec] = S[sec].filter(x=>x.id!==it.id); delete base[it.id]; changed++; } // deleted in the sheet
        else ops.push({sec, op:"upsert", id:it.id, v:gsToV(sec, it)});                                                                   // new in the app (or edited after the sheet row went)
      }
      GS.st.tomb[sec] = [...tomb].filter(id=>inSheet.has(id));
    }
    let failed = 0;
    if (ops.length){
      const pr = await fetch(cfg.url, {method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify({t:cfg.token, ops}), redirect:"follow"});
      const out = await pr.json();
      if (!out.ok) throw new Error(out.error||"The sheet script refused the changes");
      const okIds = new Set((out.results||[]).filter(r=>r.ok).map(r=>r.id));
      for (const o of ops){
        if (!okIds.has(o.id)){ failed++; const e = (out.results||[]).find(r=>r.id===o.id); if (e && e.error) issues[o.sec] = e.error; continue; }
        if (o.op==="upsert") base[o.id] = gsHash(o.sec, o.v);
        else { delete base[o.id]; GS.st.tomb[o.sec] = (GS.st.tomb[o.sec]||[]).filter(x=>x!==o.id); }
      }
    }
    GS.st.last = new Date().toISOString(); GS.st.issues = issues; gsStore();
    GS.applying = true; cacheLocal(); render(); cloudPush(["settings"].concat(GS_SECS)); GS.applying = false;
    if (manual) toast(failed ? failed+" change"+(failed>1?"s":"")+" didn't save to the sheet" : "Synced"+(changed||ops.length?`, ${changed} in, ${ops.length-failed} out`:""));
  } catch(e){
    GS.err = navigator.onLine===false ? "You're offline\nChanges will sync when you're back online" : "Couldn't sync: " + (e && e.message || e);
    render();
  } finally {
    GS.busy = false;
    if (GS.again){ GS.again = false; gsSoon(); }
  }
}
function gsHint(){
  if (!S.settings.gsync) return "";
  return `<div class="row between small muted"><span>${GS.busy?"Syncing with Google Sheets…":GS.st.last?"Synced with Google Sheets "+relTime(GS.st.last):"Linked to Google Sheets"}</span><button class="btn ghost sm" data-act="gsNow">Sync now</button></div>`;
}
function relTime(iso){ const m = Math.round((Date.now()-new Date(iso))/60000); return m<1?"just now":m<60?m+" min ago":m<1440?Math.round(m/60)+" h ago":fmtD(iso.slice(0,10)); }
function gsCard(){
  const c = S.settings.gsync; const names = {expenses:"Budget",housing:"Flat hunt",bucket:"Bucket list"};
  const issues = Object.entries(GS.st.issues||{}).map(([k,v])=>`<div class="small" style="color:var(--warn)">${esc(names[k])}: ${esc(v)}</div>`).join("");
  if (!c) return `<div class="card stack"><h3>Google Sheets</h3><div class="small muted">Keeps expenses and the bucket list in step with your sheets<br>Set up the sheet script from the README first</div>
    <div class="fields"><div class="field full"><label for="gs_url">Web app link</label><input id="gs_url" type="url" placeholder="https://script.google.com/macros/s/…/exec"></div><div class="field full"><label for="gs_tok">Secret</label><input id="gs_tok" type="text" autocomplete="off"></div></div>
    ${GS.err?`<div class="small msg" style="color:var(--bad)">${esc(GS.err)}</div>`:""}<div><button class="btn sm primary" data-act="gsSave">Link and sync</button></div></div>`;
  return `<div class="card stack"><div class="row between"><h3>Google Sheets</h3><span class="save-pill"><i></i>Linked</span></div>
    <div class="small muted">${GS.busy?"Syncing…":GS.st.last?"Last synced "+relTime(GS.st.last):"Not synced yet"}</div>${issues}
    ${GS.err?`<div class="small msg" style="color:var(--bad)">${esc(GS.err)}</div>`:""}
    <div class="row"><button class="btn sm" data-act="gsNow">Sync now</button><button class="btn sm ghost" data-act="gsOff">Unlink</button></div></div>`;
}
document.addEventListener("visibilitychange", ()=>{ if (document.visibilityState==="visible") gsSync(false); });
window.addEventListener("online", ()=>gsSync(false));
setInterval(()=>{ if (document.visibilityState==="visible") gsSync(false); }, 120000);

/* ---------- live exchange rates ----------
   Daily ECB reference rates from frankfurter.app (free, no key). Stored as "1 unit in SGD"
   like the hand-typed ones, so the rest of the app doesn't change. Currencies the ECB doesn't
   publish (TWD, MAD) keep their typed-in rate. */
async function refreshRates(force){
  const st = S.settings; if (st.autoRates===false) return;
  if (!force && st.ratesAt && st.ratesAt.slice(0,10)===today()) return;
  try {
    let r = await fetch("https://api.frankfurter.dev/v1/latest?base=SGD").catch(()=>null);
    if (!r || !r.ok) r = await fetch("https://api.frankfurter.app/latest?from=SGD"); if (!r.ok) throw 0;
    const j = await r.json(); if (!j || !j.rates) throw 0;
    if (st.ratesDate && st.ratesDate!==j.date) st.ratesPrev = Object.assign({}, st.rates);
    Object.entries(j.rates).forEach(([c,v])=>{ if (v>0){ st.rates[c] = Math.round(1/v*1e6)/1e6; if (st.manualRates) delete st.manualRates[c]; } });
    st.rates.SGD = 1; st.ratesAt = new Date().toISOString(); st.ratesDate = j.date;
    save("settings"); if (force) toast("Rates updated ("+j.date+")");
  } catch(e){ if (force) toast("Couldn't fetch rates\nAre you online?"); }
}

/* ---------- receipt scanning ----------
   Runs Tesseract OCR in the browser (nothing is uploaded), then guesses the total, date,
   shop and category, and opens a prefilled expense for the person to check. */
const OCR = {busy:false, pct:0, msg:"", trip:""};
function scanReceipt(){ const inp = document.getElementById("receiptFile"); inp.value = ""; inp.click(); }
async function shrinkImage(file){
  const img = await new Promise((ok,bad)=>{ const i = new Image(); i.onload = ()=>ok(i); i.onerror = bad; i.src = URL.createObjectURL(file); });
  const k = Math.min(1, 1600/Math.max(img.width, img.height)); const c = document.createElement("canvas");
  c.width = Math.round(img.width*k); c.height = Math.round(img.height*k);
  const x = c.getContext("2d"); x.filter = "grayscale(1) contrast(1.4)"; x.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src);
  return c;
}
async function onReceipt(file){
  if (!file || OCR.busy) return;
  OCR.busy = true; OCR.pct = 0; OCR.msg = "Reading the receipt…"; render();
  try {
    if (!window.Tesseract) await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js");
    const canvas = await shrinkImage(file);
    const res = await Tesseract.recognize(canvas, "spa+eng", {logger:m=>{ if (m.status==="recognizing text"){ OCR.pct = Math.round(m.progress*100); OCR.msg = "Reading the receipt… "+OCR.pct+"%"; const el = document.getElementById("ocrMsg"); if (el) el.textContent = OCR.msg; } else if (/loading/.test(m.status)){ OCR.msg = "Getting the scanner ready (first time only)…"; const el = document.getElementById("ocrMsg"); if (el) el.textContent = OCR.msg; } }});
    const g = parseReceipt(res.data.text||"");
    OCR.busy = false; render();
    if (!g.amount) toast("Couldn't find the total\nFill it in yourself");
    openSheet("qlog", null, Object.assign({cur:L()}, OCR.trip?{tripId:OCR.trip, cat:"Travel"}:{}, g));
  } catch(e){ OCR.busy = false; render(); toast("Couldn't read that photo\nTry again in better light"); }
}
const toNum = s => { s = s.replace(/\s/g,""); if (/,\d{2}$/.test(s)) s = s.replace(/\./g,"").replace(",","."); else s = s.replace(/,/g,""); return Number(s); };
function parseReceipt(text){
  const lines = text.split(/\n/).map(l=>l.trim()).filter(Boolean), out = {};
  const amt = /(\d{1,3}(?:[.,\s]\d{3})*[.,]\d{2})(?!\d)/g;
  const totalRe = /total|importe|a pagar|tarjeta|efectivo|amount due|summe|totale|montant/i, skipRe = /sub ?total|base imp|i\.?v\.?a|iva\b|vat|tax|cambio|change|descuento/i;
  let best = null;
  for (const l of lines){ if (totalRe.test(l) && !skipRe.test(l)){ const m = l.match(amt); if (m){ const v = toNum(m[m.length-1]); if (v>0 && (best==null || v>=best)) best = v; } } }
  if (best==null){ const all = (text.match(amt)||[]).map(toNum).filter(v=>v>0 && v<5000); if (all.length) best = Math.max(...all); }
  if (best!=null) out.amount = Math.round(best*100)/100;
  const d = text.match(/\b(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})\b/);
  if (d){ let [_, dd, mm, yy] = d; yy = yy.length===2 ? "20"+yy : yy; const iso = yy+"-"+pad(+mm)+"-"+pad(+dd); if (+mm>=1 && +mm<=12 && +dd>=1 && +dd<=31 && iso<=addDays(today(),1)) out.date = iso; }
  const shop = lines.find(l=>(l.match(/[A-Za-zÀ-ÿ]/g)||[]).length>=4 && !/^(factura|ticket|fecha|nif|cif|tel|c\/|calle)/i.test(l));
  if (shop) out.note = shop.replace(/[^\wÀ-ÿ&' .\-]/g,"").replace(/\s+/g," ").trim().slice(0,40).replace(/\b\w/g,c=>c.toUpperCase()).replace(/\B\w+/g,w=>w.toLowerCase());
  const t = text.toLowerCase();
  out.cat = /mercadona|carrefour|lidl|\bdia\b|aldi|supermercado|alcampo|eroski|hipercor/.test(t) ? "Groceries"
    : /renfe|metro|\bemt\b|uber|cabify|bolt|taxi|alsa|ouigo|iryo|gasolin/.test(t) ? "Transport"
    : /restaurante|\bbar\b|caf[eé]|cafeter|burger|pizza|tapas|cerveza|men[uú] del d/.test(t) ? "Food"
    : /farmacia|zara|primark|h&m|decathlon|fnac|el corte/.test(t) ? "Shopping" : "Other";
  if (/£/.test(text)) out.cur = "GBP"; else if (/€|\beur\b/i.test(text)) out.cur = "EUR";
  return out;
}

/* ---------- notifications ----------
   Phone notifications while the app is open or in the background: budget at 80% / 100%,
   deadlines due within a day, trips and flights tomorrow, and bills friends add to shared trips.
   Each one fires once (keys kept in xc.notified). Closed-app push would need a server. */
const NOTE = {seen:null};
function notifyOn(){ return S.settings.notify && "Notification" in window && Notification.permission==="granted"; }
async function enableNotify(){
  if (!("Notification" in window)){ toast(/iPhone|iPad/.test(navigator.userAgent) ? "On iPhone, add OneExchange to your home screen first, then turn this on from there" : "This browser can't show notifications"); return; }
  const p = await Notification.requestPermission();
  if (p==="granted"){ S.settings.notify = true; save("settings"); toast("Notifications on"); runChecks(); notify("OneExchange notifications are on", "You'll hear about budgets, deadlines, trips and shared bills", "hello"); }
  else { S.settings.notify = false; save("settings"); toast("Notifications are blocked\nAllow them in your phone's settings for this site"); }
}
function sent(){ try { return JSON.parse(localStorage.getItem("xc.notified")||"{}"); } catch(e){ return {}; } }
async function notify(title, body, key){
  const s = sent(); if (key && s[key]) return; if (key){ s[key] = Date.now(); try { localStorage.setItem("xc.notified", JSON.stringify(s)); } catch(e){} }
  if (!notifyOn()) return;
  const opts = {body, icon:"icons/icon-192.png", badge:"icons/icon-192.png", tag:key||undefined};
  try { const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (reg) return reg.showNotification(title, opts); } catch(e){}
  try { new Notification(title, opts); } catch(e){}
}
function runChecks(){
  if (frozen()) return;
  moneyTick();
  if (!S.settings.notify || S.settings.hasExamples) return;
  const t = today(), tm = addDays(t,1), m = t.slice(0,7), st = S.settings;
  if (st.budget>0){ const cur = L(), B = monthBudget(cur), spent = livingSpend(m, cur).total, pct = spent/B;
    if (pct>=1) notify("Over budget this month", `You've spent ${cash(spent,cur,0)} of your ${cash(B,cur,0)} living budget`, "b100-"+m);
    else if (pct>=0.8) notify("80% of this month's budget used", `${cash(B-spent,cur,0)} left for the rest of the month`, "b80-"+m);
    limitRows(m, cur).filter(x=>x.p>=1).forEach(x=>notify(x.c+" limit reached", `${cash(x.sp,cur,0)} of ${cash(x.cap,cur,0)} this month`, "lim-"+x.c+"-"+m)); }
  S.deadlines.filter(d=>!d.done && d.due>=t && d.due<=tm).forEach(d=>notify(d.due===t?"Due today":"Due tomorrow", [d.title,d.course].filter(Boolean).join(", "), "dl-"+d.id+"-"+d.due));
  S.trips.filter(x=>x.start===tm).forEach(x=>notify("Trip tomorrow: "+x.name, x.dest||"Have a good one!", "tr-"+x.id+"-"+x.start));
  // shortcut: dep is read in the phone's time zone; off by the gap if you fly from another zone
  S.flights.filter(f=>f.dep && f.status!=="idea").forEach(f=>{ const h = (new Date(f.dep).getTime()-Date.now())/3600e3; if (h<=0) return;
    if (h<=3) notify("Time to head to the airport", flightLine(f)+" leaves at "+fmtTime(f.dep), "go-"+f.id+"-"+f.dep);
    else if (h<=24) notify("Check-in should be open", [flightLine(f), f.airline, f.ref&&"Ref "+f.ref].filter(Boolean).join(", "), "ci-"+f.id+"-"+f.dep); });
  S.flights.filter(f=>(f.dep||"").slice(0,10)===tm).forEach(f=>notify("Flight tomorrow: "+f.from+" → "+f.to, [fmtTime(f.dep), f.airline, f.num].filter(Boolean).join(", "), "fl-"+f.id+"-"+f.dep));
  // bills friends added to shared trips
  let seen; try { seen = JSON.parse(localStorage.getItem("xc.seenExp")||"null"); } catch(e){ seen = null; }
  const first = !seen; seen = seen || {};
  SH.trips.forEach(tr=>(SH.exp[tr.id]||[]).forEach(e=>{
    if (seen[e.id]) return; seen[e.id] = 1;
    if (first || e.transfer || !e.by || sameName(e.by, myName())) return;
    notify(e.by+" added a bill to "+tr.name, `${e.note||"Expense"}: ${money(e.amount,e.cur)}`, "sx-"+e.id);
  }));
  try { localStorage.setItem("xc.seenExp", JSON.stringify(seen)); } catch(e){}
}
document.addEventListener("visibilitychange", ()=>{ if (document.visibilityState==="visible"){ refreshRates(false); runChecks(); } });
setInterval(runChecks, 5*60*1000);

/* ---------- map ----------
   Leaflet + OpenStreetMap. Places are looked up with OpenStreetMap's Nominatim, one per second
   as its usage policy asks, and cached on the phone (xc.geo) so each address is looked up once. */
const MAP = {map:null, layer:null, show:{bucket:true, places:true, housing:false, trips:true}, queue:[], timer:null, view:null};
let GEO = {}; try { GEO = JSON.parse(localStorage.getItem("xc.geo")||"{}"); } catch(e){}
const MAP_KINDS = {bucket:["Bucket list","#FFC75F"], places:["Saved places","#2F7DB8"], housing:["Flats","#B3392F"], trips:["Trips","#FF6B4A"]};
function mapItems(){
  const out = [];
  if (MAP.show.bucket) S.bucket.forEach(b=>out.push({k:"bucket", q:[b.city,b.country].filter(Boolean).join(", "), t:[b.city,b.country].filter(Boolean).join(", "), s:[b.tierG,b.todo].filter(Boolean).join(", "), sec:"bucket", id:b.id}));
  if (MAP.show.places) S.places.forEach(p=>out.push({k:"places", q:[p.name,p.city||S.settings.city].filter(Boolean).join(", "), t:p.name, s:[p.kind,p.city].filter(Boolean).join(", "), sec:"places", id:p.id}));
  if (MAP.show.housing) S.housing.forEach(h=>out.push({k:"housing", q:[h.location||"", S.settings.city, S.settings.country].filter(Boolean).join(", "), t:h.location||"Flat", s:[h.eur?"€"+h.eur+"/mo":"",h.decision].filter(Boolean).join(", "), sec:"housing", id:h.id}));
  if (MAP.show.trips) S.trips.filter(t=>t.dest).forEach(t=>out.push({k:"trips", q:t.dest, t:t.name, s:fmtD(t.start)+" – "+fmtD(t.end), sec:"trips", id:t.id}));
  return out.filter(x=>x.q && x.q.replace(/[, ]/g,"").replace(S.settings.city||"\u0000","").replace(S.settings.country||"\u0000","").length>1);
}
function geoNext(){
  if (MAP.timer) return;
  const q = MAP.queue.shift(); if (!q){ paintMapMsg(); if (ui.tab==="travel" && ui.travelSeg==="world" && MAP.fresh && !document.querySelector(".sheet")){ MAP.fresh = false; render(); } return; }
  if (GEO[q]!==undefined) return geoNext();
  MAP.timer = setTimeout(async ()=>{
    try { const r = await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&addressdetails=1&accept-language=en&q="+encodeURIComponent(q)); const j = await r.json();
      GEO[q] = j && j[0] ? [Number(j[0].lat), Number(j[0].lon)] : null; MAP.fresh = true;
      if (j && j[0] && j[0].address && j[0].address.country_code) GEO["cc:"+q] = j[0].address.country_code.toUpperCase(); try { localStorage.setItem("xc.geo", JSON.stringify(GEO)); } catch(e){} } catch(e){ MAP.queue.push(q); }
    MAP.timer = null; drawMarkers(); drawWorld(); if (document.querySelector(`[data-geo="${CSS.escape(q)}"]`) && !document.querySelector(".sheet")) render(); geoNext();
  }, 1100);
  paintMapMsg();
}
function paintMapMsg(){ const el = document.getElementById("mapSpin"); if (el) el.hidden = !(MAP.queue.length || MAP.timer); }
function drawMarkers(){
  if (!MAP.map) return; MAP.layer.clearLayers(); const pts = [];
  mapItems().forEach(it=>{ const g = GEO[it.q]; if (!g) return; pts.push(g);
    window.L.circleMarker(g, {radius:8, color:"#fff", weight:2, fillColor:MAP_KINDS[it.k][1], fillOpacity:.95}).addTo(MAP.layer)
      .bindPopup(`<b>${esc(it.t)}</b>${it.s?`<br><span style="color:#a1a1a6">${esc(it.s)}</span>`:""}<br><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(it.q)}" target="_blank" rel="noopener">Google Maps</a>&emsp;<a href="#" data-act="edit" data-sec="${esc(it.sec)}" data-id="${esc(it.id)}">Edit</a>`); });
  if (!MAP.userMoved && pts.length) MAP.map.fitBounds(pts, {padding:[32,32], maxZoom:12});
}
async function mountMap(){
  const el = document.getElementById("map"); if (!el || el.dataset.ready) return; el.dataset.ready = "1";
  if (!window.L){
    const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"; document.head.appendChild(css);
    try { await loadScript("https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"); } catch(e){ el.innerHTML = `<div class="empty">The map needs an internet connection</div>`; return; }
  }
  if (!document.body.contains(el)) return;
  if (MAP.map){ MAP.view = {c:MAP.map.getCenter(), z:MAP.map.getZoom()}; MAP.map.remove(); }
  MAP.map = window.L.map(el, {zoomControl:true}).setView(MAP.userMoved&&MAP.view?MAP.view.c:[48,8], MAP.userMoved&&MAP.view?MAP.view.z:4);
  MAP.map.on("dragstart", ()=>{ MAP.userMoved = true; });
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom:18, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(MAP.map);
  MAP.layer = window.L.layerGroup().addTo(MAP.map);
  MAP.map.on("moveend", ()=>{ MAP.view = {c:MAP.map.getCenter(), z:MAP.map.getZoom()}; });
  // Leaflet stops clicks inside popups from bubbling, so wire the Edit links here.
  MAP.map.on("popupopen", e=>e.popup.getElement().querySelectorAll("[data-act=edit]").forEach(a=>a.addEventListener("click", ev=>{ ev.preventDefault(); ev.stopPropagation(); openSheet(a.dataset.sec, a.dataset.id); })));
  drawMarkers();
  mapItems().forEach(it=>{ if (GEO[it.q]===undefined && !MAP.queue.includes(it.q)) MAP.queue.push(it.q); }); geoNext();
}
function viewMap(){
  const chips = Object.entries(MAP_KINDS).map(([k,[l,c]])=>`<button class="chip" data-act="mapKind" data-k="${esc(k)}" aria-pressed="${esc(MAP.show[k])}" style="background:var(--surface);${MAP.show[k]?`border-color:${c};color:${c}`:"opacity:.55"}"><span class="dot" style="background:${c};display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:8px"></span>${l}</button>`).join("");
  const n = mapItems().length;
  return `<div class="row" style="flex-wrap:wrap;gap:8px">${chips}</div><div id="map" class="mapbox"></div><div class="small muted" id="mapMsg"></div>${n?"":`<div class="empty">Add places to your bucket list, saved places, flats or trips and they'll show up here.</div>`}`;
}

/* ---------- world travel map ----------
   Countries light up as you travel: planned = faint accent, visited (date passed) = solid accent.
   Places come from Travel › World "stops" plus your trips (a trip with no stops of its own
   counts as one stop at its destination). The route joins dated stops in order, returning to
   your exchange city after each trip, with the way you travelled on each leg.
   Country shapes: world-atlas 50m (Natural Earth), vendored in data/ so it works offline. */
const WORLD_A2 = "ADAEAFAGAIALAMAOAQARASATAUAWAXAZBABBBDBEBFBGBHBIBJBLBMBNBOBRBSBTBWBYBZCACDCFCGCHCICKCLCMCNCOCRCUCVCWCYCZDEDJDKDMDODZECEEEGEHERESETFIFJFKFMFOFRGAGBGDGEGGGHGLGMGNGQGRGSGTGUGWGYHKHMHNHRHTHUIDIEILIMINIOIQIRISITJEJMJOJPKEKGKHKIKMKNKPKRKWKYKZLALBLCLILKLRLSLTLULVLYMAMCMDMEMFMGMHMKMLMMMNMOMPMRMSMTMUMVMWMXMYMZNANCNENFNGNINLNONPNRNUNZOMPAPEPFPGPHPKPLPMPNPRPSPTPWPYQARORSRURWSASBSCSDSESGSHSISKSLSMSNSOSRSSSTSVSXSYSZTCTDTFTGTHTJTLTMTNTOTRTTTWTZUAUGUSUYUZVAVCVEVGVIVNVUWFWSXKYEZAZMZW".match(/../g);
const TRANSPORT = [["flight","plane","Flight"],["train","train","Train"],["bus","bus","Bus"],["car","car","Drive"],["taxi","taxi","Taxi"],["motorbike","motorbike","Motorbike"],["cycle","bike","Cycle"],["ferry","ferry","Boat"],["walk","walk","Walk"],["hike","hike","Hike"]];
const tIcon = k => { const t = TRANSPORT.find(x=>x[0]===k); return t ? svg(t[1]) : ""; };
const tName = k => (TRANSPORT.find(x=>x[0]===k)||[])[2]||"";
let regionNames = null; try { regionNames = new Intl.DisplayNames(["en"], {type:"region"}); } catch(e){}
const ccName = cc => { if (!cc) return ""; try { return regionNames ? regionNames.of(cc) : cc; } catch(e){ return cc; } };
const COUNTRY_OPTS = () => [["","Choose a country"]].concat(WORLD_A2.map(c=>[c, ccName(c)]).sort((a,b)=>a[1].localeCompare(b[1])));
const flag = cc => cc && cc.length===2 ? String.fromCodePoint(...[...cc.toUpperCase()].map(c=>127397+c.charCodeAt(0))) : "";
function ccFromName(name){ const n = String(name||"").trim().toLowerCase(); if (!n) return ""; return WORLD_A2.find(c=>ccName(c).toLowerCase()===n) || ({"uk":"GB","england":"GB","scotland":"GB","usa":"US","czechia":"CZ","czech republic":"CZ","holland":"NL","korea":"KR"})[n] || ""; }

/* ---------- where you are ----------
   One answer used everywhere: on a trip that day, the trip's latest stop by then; during your
   exchange dates, your home base (Settings city and country); otherwise your home. All from each
   person's own Settings, so it works the same for everyone. */
const EURO_CC = "AT BE HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES AD MC SM VA ME XK".split(" ");
const CC_CURRENCY = Object.assign({SG:"SGD",GB:"GBP",CH:"CHF",LI:"CHF",CZ:"CZK",HU:"HUF",PL:"PLN",SE:"SEK",NO:"NOK",DK:"DKK",IS:"ISK",TR:"TRY",RO:"RON",BG:"BGN",MA:"MAD",US:"USD",AU:"AUD",NZ:"NZD",CA:"CAD",JP:"JPY",KR:"KRW",CN:"CNY",HK:"HKD",TW:"TWD",TH:"THB",MY:"MYR",ID:"IDR",IN:"INR",PH:"PHP",VN:"VND",MX:"MXN",BR:"BRL",ZA:"ZAR",IL:"ILS",AE:"AED",RS:"RSD",BA:"BAM",AL:"ALL",MK:"MKD",GE:"GEL",AM:"AMD",UA:"UAH",EG:"EGP",JO:"JOD",MO:"MOP",BN:"BND",KH:"KHR",LK:"LKR",NP:"NPR"}, Object.fromEntries(EURO_CC.map(c=>[c,"EUR"])));
// One time zone per country (the capital's), so clocks work offline
const CC_TZ = {SG:"Asia/Singapore",ES:"Europe/Madrid",PT:"Europe/Lisbon",FR:"Europe/Paris",DE:"Europe/Berlin",IT:"Europe/Rome",NL:"Europe/Amsterdam",BE:"Europe/Brussels",LU:"Europe/Luxembourg",AT:"Europe/Vienna",CH:"Europe/Zurich",LI:"Europe/Vaduz",GB:"Europe/London",IE:"Europe/Dublin",IS:"Atlantic/Reykjavik",DK:"Europe/Copenhagen",NO:"Europe/Oslo",SE:"Europe/Stockholm",FI:"Europe/Helsinki",EE:"Europe/Tallinn",LV:"Europe/Riga",LT:"Europe/Vilnius",PL:"Europe/Warsaw",CZ:"Europe/Prague",SK:"Europe/Bratislava",HU:"Europe/Budapest",SI:"Europe/Ljubljana",HR:"Europe/Zagreb",BA:"Europe/Sarajevo",RS:"Europe/Belgrade",ME:"Europe/Podgorica",XK:"Europe/Belgrade",AL:"Europe/Tirane",MK:"Europe/Skopje",GR:"Europe/Athens",BG:"Europe/Sofia",RO:"Europe/Bucharest",MD:"Europe/Chisinau",UA:"Europe/Kyiv",TR:"Europe/Istanbul",CY:"Asia/Nicosia",MT:"Europe/Malta",MC:"Europe/Monaco",AD:"Europe/Andorra",SM:"Europe/San_Marino",VA:"Europe/Vatican",GE:"Asia/Tbilisi",AM:"Asia/Yerevan",MA:"Africa/Casablanca",EG:"Africa/Cairo",TN:"Africa/Tunis",IL:"Asia/Jerusalem",JO:"Asia/Amman",AE:"Asia/Dubai",QA:"Asia/Qatar",US:"America/New_York",CA:"America/Toronto",MX:"America/Mexico_City",BR:"America/Sao_Paulo",AU:"Australia/Sydney",NZ:"Pacific/Auckland",JP:"Asia/Tokyo",KR:"Asia/Seoul",CN:"Asia/Shanghai",HK:"Asia/Hong_Kong",MO:"Asia/Macau",TW:"Asia/Taipei",TH:"Asia/Bangkok",MY:"Asia/Kuala_Lumpur",ID:"Asia/Jakarta",PH:"Asia/Manila",VN:"Asia/Ho_Chi_Minh",KH:"Asia/Phnom_Penh",BN:"Asia/Brunei",IN:"Asia/Kolkata",LK:"Asia/Colombo",NP:"Asia/Kathmandu",ZA:"Africa/Johannesburg"};
const placeOf = (city, cc) => cc || city ? {city:String(city||"").trim(), cc:cc||""} : null;
const placeName = p => p ? (p.city || ccName(p.cc)) : "";
const basePlace = () => placeOf(S.settings.city, ccFromName(S.settings.country));
// Home, from Settings; if it isn't set, the one country that uses your home currency (SGD → Singapore)
function homePlace(){
  const st = S.settings, cc = ccFromName(st.homeCountry);
  if (cc || st.homeCity) return placeOf(st.homeCity, cc);
  const only = Object.keys(CC_CURRENCY).filter(c=>CC_CURRENCY[c]===st.home);
  return only.length===1 ? placeOf(ccName(only[0]), only[0]) : null;
}
function whereOn(d, skipId){
  const trip = S.trips.filter(t=>t.id!==skipId && t.start && t.end && t.start<=d && d<=t.end).sort((a,b)=>b.start.localeCompare(a.start))[0];
  if (trip){
    const s = S.stops.filter(x=>x.tripId===trip.id && x.date && x.date<=d && (x.cc||x.city)).sort((a,b)=>b.date.localeCompare(a.date))[0];
    if (s) return {city:s.city||"", cc:s.cc||tripCC(trip), kind:"trip", trip};
    const cc = tripCC(trip); if (cc || trip.dest) return {city:String(trip.dest||"").split(",")[0].trim(), cc, kind:"trip", trip};
  }
  // a shared trip you have no copy of yet (your own copy, with your own legs, is one of your trips)
  const g = (SH.trips||[]).find(t=>groupKind(t)==="trip" && t.start && t.end && t.start<=d && d<=t.end && t.dest && !mirrorOf(t.id) && !(S.settings.unlinked||[]).includes(t.id));
  if (g){ const parts = String(g.dest).split(",").map(x=>x.trim()); const cc = parts.map(ccFromName).filter(Boolean).pop() || ""; return {city:parts[0], cc, kind:"trip", trip:g}; }
  const st = S.settings, base = basePlace(), home = homePlace();
  if (base && st.start && st.end && st.start<=d && d<=st.end) return Object.assign(base, {kind:"base"});
  // after a trip that ends somewhere you chose, you're there until your exchange starts or ends
  const since = [st.start, st.end].filter(x=>x && x<=d).sort().pop() || "";
  const last = S.trips.filter(t=>t.id!==skipId && (t.toCC||t.toCity) && t.end && t.end<d && t.end>=since).sort((a,b)=>b.end.localeCompare(a.end))[0];
  if (last){ const p = placeOf(last.toCity, last.toCC); return Object.assign(p, {kind: samePlace(p, base) ? "base" : samePlace(p, home) ? "home" : "trip"}); }
  if (home) return Object.assign(home, {kind:"home"});
  return base ? Object.assign(base, {kind:"base"}) : null;
}
const curOfCC = cc => CC_CURRENCY[cc] || "";

/* ---------- clocks ---------- */
function tzOffset(tz, at){
  try { const p = new Intl.DateTimeFormat("en-US",{timeZone:tz, hourCycle:"h23", year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit"}).formatToParts(at||new Date());
    const g = k => Number(p.find(x=>x.type===k).value); const asUTC = Date.UTC(g("year"), g("month")-1, g("day"), g("hour")%24, g("minute"));
    return Math.round((asUTC - Math.floor((at||new Date()).getTime()/60000)*60000)/60000); } catch(e){ return null; }
}
const clockTime = tz => { try { return new Intl.DateTimeFormat("en-GB",{timeZone:tz, hour:"2-digit", minute:"2-digit"}).format(new Date()); } catch(e){ return ""; } };
// Clocks for where you are, your home base and home: a compact list for the glance card
function clockList(){
  const now = whereOn(today()); if (!now) return [];
  const list = [], seen = new Set();
  [[now,"now"],[basePlace(),"base"],[homePlace(),"home"]].forEach(([p,k])=>{ if (!p || !CC_TZ[p.cc]) return; const key = CC_TZ[p.cc]+"|"+placeName(p).toLowerCase(); if (seen.has(key)) return; seen.add(key); list.push({p, k, tz:CC_TZ[p.cc]}); });
  if (list.length < 2) return [];
  const o0 = tzOffset(list[0].tz);
  return list.map((c,i)=>{ const o = tzOffset(c.tz), gap = i && o!=null && o0!=null ? (o-o0)/60 : null;
    return Object.assign(c, {gap: gap==null ? "" : gap===0 ? "same time" : `${gap>0?"+":"−"}${Math.abs(gap)%1 ? Math.abs(gap).toFixed(1) : Math.abs(gap)}h`}); });
}
setInterval(()=>{ document.querySelectorAll("[data-tz]").forEach(el=>{ const v = clockTime(el.dataset.tz); if (el.textContent!==v) el.textContent = v; }); }, 20000);

/* ---------- exchange rate card ----------
   Today's rate for where you are, against your home currency. In your home country it shows your
   home base's currency instead, so it's useful before you leave. */
function fxCur(){
  const h = H(), now = whereOn(today()), base = basePlace();
  const a = now && curOfCC(now.cc); if (a && a!==h) return a;
  const b = base && curOfCC(base.cc); return b && b!==h ? b : "";
}
// Home's glance: the time where you and home are, and today's rate, in one quiet card. The converter opens on tap.
function glanceCard(){
  const clocks = clockList(), c = fxCur(), st = S.settings, h = H(), r = st.rates||{}, have = c && r[c]!=null && r[h]!=null;
  if (!clocks.length && !c) return "";
  const one = have ? rate(c) : 0, prev = have && st.ratesPrev && st.ratesPrev[c]!=null && st.ratesPrev[h]!=null ? st.ratesPrev[c]/st.ratesPrev[h] : null;
  const d = prev ? (one-prev)/prev : null;
  const chg = d==null || Math.abs(d) < 0.0005 ? "" : `<span class="small num" style="color:${d>0?"var(--good-ink)":"var(--bad)"}">${d>0?"+":"−"}${Math.abs(d*100).toFixed(1)}%</span>`;
  const clocksH = clocks.map((k,i)=>`<div class="g-clock"><span class="num g-t" data-tz="${esc(k.tz)}">${clockTime(k.tz)}</span><span class="small${i?" muted":""}">${esc(placeName(k.p))}${i&&k.gap?` <span class="muted">${esc(k.gap)}</span>`:""}</span></div>`).join("");
  const fxH = !c ? "" : `<button class="g-fx" data-act="fxOpen" aria-expanded="${esc(!!ui.fxOpen)}"><span class="small muted">1 ${esc(c)}</span><span class="num g-t">${have?cash(one, h, one<0.1?4:2):"Add rate"}</span>${chg}</button>`;
  const open = !c || !ui.fxOpen ? "" : have
    ? `<div class="row fx-conv g-wide"><label class="sr" for="fx_amt">Amount in ${esc(c)}</label><input id="fx_amt" type="text" inputmode="decimal" placeholder="${esc(c)}" autocomplete="off"><span class="num muted" id="fx_out">${esc(h)}</span></div>${st.manualRates && st.manualRates[c] ? `<div class="small muted g-wide">Rate typed in by you</div>` : ""}`
    : `<div class="row g-wide"><label class="sr" for="fx_manual">1 ${esc(c)} in ${esc(h)}</label><input id="fx_manual" type="text" inputmode="decimal" placeholder="1 ${esc(c)} in ${esc(h)}"><button class="btn sm" data-act="fxManual" data-c="${esc(c)}">Save</button></div>`;
  return `<div class="card glance"><div class="g-clocks">${clocksH}</div>${fxH}${open}</div>`;
}
document.addEventListener("input", e=>{ if (e.target.id!=="fx_amt") return; const c = fxCur(), v = Number(String(e.target.value).replace(",",".")), out = document.getElementById("fx_out"); if (out) out.textContent = v ? cash(conv(v, c, H()), H()) : H(); });

/* ---------- public holidays ----------
   From Nager.Date (free, no key), cached on the phone per country and year for a month. */
const HOL = {mem:{}, busy:{}};
// Regions inside a country whose own holidays apply, for common exchange cities
const CITY_REGION = {madrid:"ES-MD", barcelona:"ES-CT", valencia:"ES-VC", seville:"ES-AN", sevilla:"ES-AN", granada:"ES-AN", malaga:"ES-AN", bilbao:"ES-PV", "san sebastian":"ES-PV", salamanca:"ES-CL", munich:"DE-BY", "münchen":"DE-BY", berlin:"DE-BE", hamburg:"DE-HH", cologne:"DE-NW", frankfurt:"DE-HE", vienna:"AT-9", zurich:"CH-ZH", geneva:"CH-GE", milan:"IT-25"};
function holidaysFor(cc, year){
  const k = cc+"."+year; if (HOL.mem[k]) return HOL.mem[k].list;
  try { const c = JSON.parse(localStorage.getItem("xc.hol."+k)||"null"); if (c){ HOL.mem[k] = c; if (Date.now()-c.at < 30*864e5) return c.list; } } catch(e){}
  if (!HOL.busy[k] && navigator.onLine!==false){ HOL.busy[k] = true;
    fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${cc}`).then(r=>r.ok ? r.json() : []).then(j=>{
      const list = (Array.isArray(j)?j:[]).map(h=>({d:h.date, t:h.name, local:h.localName, regions:h.counties||null}));
      HOL.mem[k] = {at:Date.now(), list}; try { localStorage.setItem("xc.hol."+k, JSON.stringify(HOL.mem[k])); } catch(e){}
      if (ui.tab==="home") render();
    }).catch(()=>{}).finally(()=>{ HOL.busy[k] = false; }); }
  return HOL.mem[k] ? HOL.mem[k].list : [];
}
const isIE = () => /\bIE\b|IE University/i.test(S.settings.school||"");
// Holidays and school breaks over the next n days, for wherever you'll be on each day
function holidaysAhead(n){
  const t = today(), out = [], seen = new Set(), st = S.settings;
  for (let i=0;i<n;i++){ const d = addDays(t, i), w = whereOn(d); if (!w || !w.cc) continue;
    const region = CITY_REGION[(w.city||"").toLowerCase()];
    holidaysFor(w.cc, d.slice(0,4)).filter(h=>h.d===d && (!h.regions || (region && h.regions.includes(region)))).forEach(h=>{ const key = d+w.cc; if (seen.has(key)) return; seen.add(key); out.push({d, t:h.t, cc:w.cc, where:w}); }); }
  if (isIE() && st.start && st.end) IE_CAL.filter(c=>c.k==="break" && c.d>=t && c.d<=addDays(t, n) && c.d<=st.end && (c.e||c.d)>=st.start).forEach(c=>out.push({d:c.d, e:c.e, t:c.t, brk:true}));
  return out.sort((a,b)=>a.d.localeCompare(b.d));
}
// Trip countries: the trip's own Country field, else its stops, else a guess from the destination text.
function tripCC(t){ if (t.cc) return t.cc; const parts = String(t.dest||"").split(",").map(x=>x.trim()); for (let i=parts.length-1;i>=0;i--){ const c = ccFromName(parts[i]); if (c) return c; } return GEO["cc:"+t.dest]||""; }
/* ---------- trips as journeys ----------
   A trip is a route: where you leave from, its stops in date order, and where you end up.
   Leaving from and ending in default to wherever you'd be that day otherwise (home or your
   exchange city), so a trip from Singapore that ends in Madrid needs no return leg. */
const samePlace = (a,b) => !!a && !!b && (a.cc||"")===(b.cc||"") && (a.city||"").trim().toLowerCase()===(b.city||"").trim().toLowerCase();
const tripStops = tr => S.stops.filter(s=>s.tripId===tr.id && (s.cc||s.city)).sort((a,b)=>(a.date||tr.start||"").localeCompare(b.date||tr.start||""));
function tripRoute(tr){
  const own = tripStops(tr), t = today(), st = S.settings;
  const end = (p, fallbackDay) => { const w = p || whereOn(fallbackDay, tr.id); if (!w) return null; return {city:w.city||"", cc:w.cc||"", home: !p ? w.kind!=="trip" : samePlace(w, homePlace()) || samePlace(w, basePlace())}; };
  const from = end(tr.fromCC||tr.fromCity ? placeOf(tr.fromCity, tr.fromCC) : null, tr.start);
  const to = end(tr.toCC||tr.toCity ? placeOf(tr.toCity, tr.toCC) : null, addDays(tr.end, 1));
  const pts = [];
  if (from) pts.push(Object.assign(from, {id:"from-"+tr.id, src:"from", tripId:tr.id, date:tr.start}));
  own.forEach(s=>pts.push(Object.assign({}, s, {src:"stop", date:s.date||tr.start})));
  if (to) pts.push(Object.assign(to, {id:"to-"+tr.id, src:"to", tripId:tr.id, date:tr.end, transport:tr.transportBack || (own.length ? own[own.length-1].transport : "") || ""}));
  const out = pts.filter((p,i)=>!(i>0 && samePlace(p, pts[i-1])));
  out.forEach(p=>{ p.status = p.date && p.date<=t ? "visited" : "planned"; });
  return out;
}
// Where each stop starts and ends, and the leg into it
function tripLegs(tr){
  const r = tripRoute(tr);
  return r.map((p,i)=>({p, prev:r[i-1]||null, arrive:p.date, leave: r[i+1] ? r[i+1].date : tr.end}));
}
const routeLine = tr => tripRoute(tr).map(p=>placeName(p)).filter(Boolean);
// What you type when making a trip becomes its first stop
function tripSaved(out, rec){
  if (!rec){
    const city = String(out.dest||"").trim(), cc = out.cc || ccFromName(city.split(",").pop());
    if (city || cc) S.stops.push({id:uidGen(), tripId:out.id, cc, city:city.split(",")[0].trim(), date:out.start, transport:out.transport||""});
    out.dest = [city.split(",")[0].trim(), cc && ccName(cc)].filter(Boolean).join(", ");
    out.stopsMigrated = true; return;
  }
  if (rec.start !== out.start) S.stops.forEach(s=>{ if (s.tripId===out.id && s.date===rec.start) s.date = out.start; });
  const first = tripStops(out)[0]; if (first) out.dest = [first.city, first.cc && ccName(first.cc)].filter(Boolean).join(", ");
}
// Older trips kept their place on the trip itself; turn it into the first stop, once
function ensureTripStops(){
  const todo = S.trips.filter(tr=>!tr.stopsMigrated && !S.stops.some(s=>s.tripId===tr.id) && (tr.dest||tr.cc));
  if (!todo.length) return false;
  try { localStorage.setItem("xc.backup.trips", JSON.stringify({at:Date.now(), trips:S.trips, stops:S.stops})); } catch(e){}
  todo.forEach(tr=>{ S.stops.push({id:"mig-"+tr.id, tripId:tr.id, cc:tripCC(tr), city:String(tr.dest||"").split(",")[0].trim(), date:tr.start, transport:tr.transport||""}); tr.stopsMigrated = true; });
  return true;
}
function allStops(){
  const t = today(), out = [];
  S.stops.filter(s=>!s.tripId || !S.trips.some(tr=>tr.id===s.tripId)).forEach(s=>out.push(Object.assign({}, s, {src:"stop", status: !s.date || s.date<=t ? "visited" : "planned"})));
  S.trips.forEach(tr=>tripRoute(tr).forEach(p=>out.push(p)));
  return out;
}
// Every place in date order; brk marks a point you didn't travel to (the start of a trip)
function routeStops(){
  const t = today(), st = S.settings, segs = [];
  S.trips.filter(tr=>tr.start && tr.end).forEach(tr=>{ const r = tripRoute(tr); if (r.length) segs.push({d:tr.start, pts:r}); });
  S.stops.filter(s=>s.date && (!s.tripId || !S.trips.some(tr=>tr.id===s.tripId))).forEach(s=>segs.push({d:s.date, loose:true, pts:[Object.assign({}, s, {src:"stop", status:s.date<=t?"visited":"planned"})]}));
  // moving to your exchange city and back, unless a trip already takes you there
  const home = homePlace(), base = basePlace();
  if (home && base && !samePlace(home, base) && home.cc!==base.cc){
    const stat = d => d<=t ? "visited" : "planned";
    const into = S.trips.some(tr=>tr.end<=st.start && tr.end>=addDays(st.start,-30) && samePlace(tripRoute(tr).slice(-1)[0], base));
    if (st.start && !into) segs.push({d:st.start, pts:[Object.assign({}, home, {id:"move-in-a", src:"move", home:true, date:st.start, status:stat(st.start)}), Object.assign({}, base, {id:"move-in", src:"move", home:true, date:st.start, transport:"flight", status:stat(st.start)})]});
    const out = S.trips.some(tr=>tr.start>=st.end && tr.start<=addDays(st.end,30) && samePlace(tripRoute(tr)[0], base));
    if (st.end && !out) segs.push({d:st.end, pts:[Object.assign({}, base, {id:"move-out-a", src:"move", home:true, date:st.end, status:stat(st.end)}), Object.assign({}, home, {id:"move-out", src:"move", home:true, date:st.end, transport:"flight", status:stat(st.end)})]});
  }
  segs.sort((a,b)=>a.d.localeCompare(b.d) || (a.loose?1:0)-(b.loose?1:0));
  const r = [];
  segs.forEach(sg=>sg.pts.forEach((p,i)=>{ const q = Object.assign({}, p, {brk: i===0 && !sg.loose}); if (q.brk && samePlace(q, r[r.length-1])) return; r.push(q); }));
  if (r[0]) r[0].brk = true;
  return r;
}
const MODES = [["flight","Flight"],["train","Train"],["cycle","Cycle"],["ferry","Boat"],["taxi","Taxi"],["car","Drive"],["bus","Bus"],["motorbike","Motorbike"],["walk","Walk"],["hike","Hike"]];
// How each way of travelling is drawn on the map, the poster and the legend (w = width, d = dash pattern).
// c is the colour on the dark poster, l the deeper colour used on the app's light map
const MODE_LINE = {flight:{c:"#79a6f2", l:"#3b74d6", w:2.5, d:[8,7]}, train:{c:"#e2b86a", l:"#b98a2e", w:2.5, rail:true}, cycle:{c:"#b1a8f7", l:"#7a6ee0", w:2.5, d:[5,5]}, ferry:{c:"#6cc3d5", l:"#2b98b0", w:2.2, wave:true},
  taxi:{c:"#ead36b", l:"#c9a514", w:4}, car:{c:"#8fd19e", l:"#3f9e58", w:4}, bus:{c:"#eda679", l:"#d27a42", w:2.5}, motorbike:{c:"#e79bcb", l:"#c4579b", w:2.5, d:[12,5,3,5]},
  walk:{c:"#e8e8ea", l:"#3d3a38", w:2.5, d:[0,8], dot:true}, hike:{c:"#a3cf72", l:"#5e9a2b", w:4.5, d:[0,13], dot:true}, other:{c:"#6b6e75", l:"#9b958d", w:1.4}};
const modeOf = k => MODES.some(m=>m[0]===k) ? k : "other";
// The route the map shows, after the mode chips, the Planned chip and the trip filter
function mapRoute(){
  let r = routeStops();
  if (WORLD.trip) r = r.filter(p=>p.tripId===WORLD.trip).map((p,i)=>Object.assign({}, p, {brk: i===0 || p.brk}));
  if (!WORLD.planned) r = r.filter(p=>p.status==="visited");
  return r;
}
const legOn = p => !p.brk && !WORLD.off[modeOf(p.transport)];
// Km is a straight-line estimate per leg: city to city when the city is known, else the country's centre
function legKm(a, b){
  const x = stopLL(a), y = stopLL(b); return x && y ? haversine(x, y) : 0;
}
// Nights at each place on your trips, so far
function cityNights(){
  const t = today(), out = {};
  S.trips.forEach(tr=>{ if (WORLD.trip && tr.id!==WORLD.trip) return; tripLegs(tr).forEach(l=>{ if (l.p.src!=="stop") return; const end = l.leave < t ? l.leave : t; const n = end > l.arrive ? daysBetween(l.arrive, end) : 0;
    const k = (l.p.city||ccName(l.p.cc)).toLowerCase()+"|"+l.p.cc; out[k] = out[k] || {name:placeName(l.p), cc:l.p.cc, n:0, planned:0}; out[k].n += n; out[k].planned += daysBetween(l.arrive, l.leave) - n; }); });
  return out;
}
function worldStats(){
  const r = mapRoute(), stops = WORLD.trip ? r : allStops().concat(r);
  const visited = new Set(), planned = new Set(), cities = new Set();
  stops.forEach(s=>{ if (!s.cc) return; if (WORLD.trip && s.home) return; if (s.status==="visited"){ visited.add(s.cc); if (s.city) cities.add(s.city.toLowerCase()+"|"+s.cc); } else if (!s.home) planned.add(s.cc); });
  visited.forEach(c=>planned.delete(c));
  const plannedCities = new Set();
  stops.forEach(s=>{ if (!s.cc || !s.city || s.home || s.status==="visited") return; const k = s.city.toLowerCase()+"|"+s.cc; if (!cities.has(k)) plannedCities.add(k); });
  let km = 0, plannedKm = 0; const byT = {};
  for (let i=1;i<r.length;i++){ if (!legOn(r[i])) continue; const d = legKm(r[i-1], r[i]);
    if (r[i].status==="visited"){ km += d; const k = modeOf(r[i].transport); byT[k] = (byT[k]||0)+d; } else plannedKm += d; }
  const cn = Object.values(cityNights()), nights = cn.reduce((a,c)=>a+c.n,0), plannedNights = cn.reduce((a,c)=>a+c.planned,0), top = cn.filter(c=>c.n>0).sort((a,b)=>b.n-a.n)[0];
  return {visited, planned, cities, km, byT, nights, top, plannedCities, plannedKm, plannedNights};
}
const kmText = km => km>=10000 ? Math.round(km/1000)+"k" : km>=1000 ? (km/1000).toFixed(1)+"k" : String(Math.round(km));
function worldStatsHtml(){
  const s = worldStats();
  const byT = MODES.concat([["other","Other"]]).filter(([k])=>s.byT[k]>1).map(([k,l])=>`<span class="tag">${esc(l)} ${Math.round(s.byT[k]).toLocaleString()} km</span>`).join("");
  return `<div class="stat-row">
    <div class="wstat"><div class="n">${s.visited.size}</div><div class="l">countries</div></div>
    <div class="wstat"><div class="n">${s.cities.size}</div><div class="l">cities</div></div>
    <div class="wstat"><div class="n">${kmText(s.km)}</div><div class="l">km</div></div>
    <div class="wstat"><div class="n">${s.nights}</div><div class="l">nights away</div></div></div>
    ${byT||s.top?`<div class="row" style="flex-wrap:wrap;gap:8px">${byT}${s.top?`<span class="tag accent">Most nights: ${esc(s.top.name)}</span>`:""}</div>`:""}`;
}
function haversine(a,b){ const R=6371, toR=x=>x*Math.PI/180, dLa=toR(b[0]-a[0]), dLo=toR(b[1]-a[1]); const h = Math.sin(dLa/2)**2 + Math.cos(toR(a[0]))*Math.cos(toR(b[0]))*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }
const WORLD = {topo:null, geo:null, centers:{}, map:null, layer:null, loading:null, off:{}, planned:true, trip:"", frame:"europe", fmt:"story", open:false};
function stopQuery(s){ return s.q || (s.city ? s.city+(s.cc?", "+ccName(s.cc):"") : ""); }
function stopLL(s){ const q = stopQuery(s); if (q && Array.isArray(GEO[q])) return GEO[q]; return s.cc && WORLD.centers[s.cc] || null; }
async function loadWorld(){
  if (WORLD.geo) return; if (WORLD.loading) return WORLD.loading;
  WORLD.loading = (async ()=>{
    if (!window.topojson) await loadScript("vendor/topojson-client.min.js");
    const topo = await (await fetch("data/world-50m.json")).json();
    WORLD.geo = topojson.feature(topo, topo.objects.countries);
    // label point per country: centre of its largest polygon (so France isn't placed in the Atlantic)
    WORLD.geo.features.forEach(f=>{ const cc = f.properties.a2; if (!cc || WORLD.centers[cc]) return;
      const polys = f.geometry.type==="Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates; let best = null, area = -1;
      polys.forEach(p=>{ const ring = p[0]; let x0=180,x1=-180,y0=90,y1=-90; ring.forEach(([x,y])=>{ x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); }); const a=(x1-x0)*(y1-y0); if (a>area){ area=a; best=[(y0+y1)/2,(x0+x1)/2]; } });
      WORLD.centers[cc] = best; });
  })();
  return WORLD.loading;
}
function arc(a, b, n=24){ // gentle curve between two points, bowed sideways
  const pts = [], mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2, dx=b[1]-a[1], dy=b[0]-a[0], k=0.18;
  const c = [mx + dx*k, my - dy*k];
  for (let i=0;i<=n;i++){ const t=i/n, u=1-t; pts.push([u*u*a[0]+2*u*t*c[0]+t*t*b[0], u*u*a[1]+2*u*t*c[1]+t*t*b[1]]); }
  return pts;
}
// A wavy line between two map points, for boats; drawn in screen pixels so the waves keep their size at any zoom
function wavyLL(a, b){
  const m = WORLD.map, z = m.getZoom(), A = m.project(a, z), B = m.project(b, z), dx = B.x-A.x, dy = B.y-A.y, len = Math.hypot(dx, dy) || 1, n = Math.max(2, Math.round(len/3));
  const out = []; for (let i=0;i<=n;i++){ const t = i/n, off = Math.sin(t*len/14*Math.PI*2)*3; out.push(m.unproject([A.x+dx*t - dy/len*off, A.y+dy*t + dx/len*off], z)); }
  return out;
}
function legLines(line, m, planned){
  const st = MODE_LINE[m] || MODE_LINE.other, op = planned ? .5 : .95, base = {color:st.l, opacity:op, weight:st.w, lineCap:st.dot?"round":"butt", interactive:false};
  if (st.d) base.dashArray = st.d.join(" ");
  if (st.rail) return [Object.assign({}, base, {weight:5}), {color:"#ffffff", opacity:op, weight:2.4, interactive:false}, {color:st.l, opacity:op, weight:2.4, dashArray:"4 4", interactive:false}].map(o=>window.L.polyline(line, o));
  return [window.L.polyline(line, base)];
}
// The little line drawn beside each mode in the legend
function modeSwatch(m){
  const st0 = MODE_LINE[m] || MODE_LINE.other, st = Object.assign({}, st0, {c:st0.l}), cap = st.dot ? ' stroke-linecap="round"' : '', dash = st.d ? ` stroke-dasharray="${st.d.join(" ")}"` : "";
  const body = st.rail ? `<path d="M2 6h32" stroke="${st.c}" stroke-width="5"/><path d="M2 6h32" stroke="#fff" stroke-width="2.4"/><path d="M2 6h32" stroke="${st.c}" stroke-width="2.4" stroke-dasharray="4 4"/>`
    : st.wave ? `<path d="M2 6q4-6 8 0t8 0 8 0 8 0" fill="none" stroke="${st.c}" stroke-width="${st.w}"/>`
    : `<path d="M${st.dot?4:2} 6h32" stroke="${st.c}" stroke-width="${st.w}"${dash}${cap}/>`;
  return `<svg class="mode-sw" viewBox="0 0 36 12" width="36" height="12" aria-hidden="true">${body}</svg>`;
}
// The card at the top of the map: what the map is showing, and the totals for it
function worldHead(){
  const s = worldStats(), t = today(), tr = WORLD.trip && S.trips.find(x=>x.id===WORLD.trip);
  const trips = S.trips.filter(x=>x.start).sort((a,b)=>a.start.localeCompare(b.start)), next = trips.find(x=>x.start>=t);
  const sub = tr ? rangeText(tr.start, tr.end, true) : !trips.length ? "No trips yet" : `${trips.length} trip${trips.length===1?"":"s"}${next ? ", "+next.name+" next" : ""}`;
  const tile = (c, l, n) => `<div class="wtile ${c}"><span>${l}</span><b>${n}</b></div>`;
  const ahead = !s.visited.size && s.km<1 && !s.nights && (s.planned.size || s.plannedCities.size || s.plannedKm>=1 || s.plannedNights);
  const [nC, nT, nKm, nN] = ahead ? [s.planned.size, s.plannedCities.size, s.plannedKm, s.plannedNights] : [s.visited.size, s.cities.size, s.km, s.nights];
  return `<div class="wc-head"><div class="wc-t"><h2>${esc(tr ? tr.name : ahead ? "Your year ahead" : "Your year so far")}<span class="wspin" id="mapSpin" role="status" aria-label="Finding places on the map" hidden></span></h2><span class="small muted">${esc(sub)}</span></div>
    <div class="wc-km"><b>${kmText(nKm)}</b><span>km</span></div></div>
    <div class="wtiles">${tile("blue","Countries",nC)}${tile("teal","Cities",nT)}${tile("sand","Nights away",nN)}</div>`;
}
function worldRouteHtml(){
  const cy = today().slice(0,4);
  // drop a stop whose place and date are already listed, keeping the one that belongs to a trip
  const all = routeStops().filter(x=>x.src==="stop");
  const list = [];
  all.forEach(x=>{ const k = list.findIndex(y=>samePlace(x,y) && x.date===y.date);
    if (k<0) list.push(x); else if (!list[k].tripId && x.tripId) list[k] = x; });
  const undated = allStops().filter(x=>!x.date);
  const row = x=>{
    const act = x.src==="stop" ? `data-act="edit" data-sec="stops" data-id="${esc(x.id)}"` : `data-act="trip" data-id="${esc(x.tripId)}"`;
    const d = x.date ? fmtD(x.date, x.date.slice(0,4)===cy ? {day:"numeric",month:"short"} : {day:"numeric",month:"short",year:"numeric"}) : "";
    return `<button class="item" ${act}><span class="flag">${flag(x.cc)||svg("globe")}</span><div class="main"><div class="t">${esc(x.city||ccName(x.cc)||"Somewhere")}${x.city&&x.cc?` <span class="muted small">${esc(ccName(x.cc))}</span>`:""}</div><div class="s">${esc([d, x.transport?tName(x.transport):""].filter(Boolean).join(", "))}</div></div>${x.status==="visited"?`<span class="tag good">Been</span>`:""}</button>`; };
  let body = "", last = null;
  list.forEach(x=>{
    if (x.tripId !== last){ const tr = x.tripId && S.trips.find(t=>t.id===x.tripId);
      if (tr) body += `</div><button class="wr-trip" data-act="trip" data-id="${esc(tr.id)}"><span>${esc(tr.name)}</span><span class="muted small">${esc(rangeText(tr.start, tr.end, true))}</span></button><div class="list">`;
      else if (last) body += `</div><div class="list">`;
      last = x.tripId || null; }
    body += row(x); });
  return `<div class="row between wr-head"><h3>Your route</h3><button class="rbtn sand" data-act="add" data-sec="stops" aria-label="Add a place">${svg("plus")}</button></div>
    ${list.length?`<div class="list">${body}</div>`.replace('<div class="list"></div>',""):`<div class="small muted wr-empty">No places yet</div>`}
    ${undated.length?`<h3 class="wr-sub">Been before</h3><div class="list">${undated.map(row).join("")}</div>`:""}`;
}
// Room the floating card and the tab bar take, so fitting the map keeps places clear of them
function wPad(){ const c = document.getElementById("wcard"), top = c && !WORLD.open ? Math.min(c.getBoundingClientRect().bottom, 300) + 16 : 248; return {paddingTopLeft:[24, top], paddingBottomRight:[24, 120]}; }
function wFit(pts, maxZoom){ if (!WORLD.map) return; const b = pts && pts.length ? window.L.latLngBounds(pts) : null; if (b) WORLD.map.fitBounds(b, Object.assign({maxZoom: maxZoom||5}, wPad())); else WORLD.map.setView([45,10], 3); }
function wLocate(){
  if (!WORLD.map) return;
  const w = whereOn(today()), ll = w && (w.city||w.cc) ? stopLL({city:w.city, cc:w.cc}) : null;
  if (ll) wFit([ll], 6); else wFit(mapRoute().map(stopLL).filter(Boolean));
}
function wCardSync(){
  const sc = document.getElementById("wscreen"), r = document.getElementById("wroute"), h = document.querySelector(".wc-handle"); if (!sc) return;
  sc.classList.toggle("open", WORLD.open); if (r) r.hidden = !WORLD.open;
  if (h){ h.setAttribute("aria-expanded", String(WORLD.open)); h.setAttribute("aria-label", WORLD.open ? "Hide your route" : "Show your route"); h.firstElementChild.innerHTML = svg(WORLD.open ? "chevup" : "chevdown"); }
}
function wCardToggle(){ WORLD.open = !WORLD.open; wCardSync(); }
const wLabel = st => st.city || ccName(st.cc) || "";
function drawWorld(){
  if (!WORLD.map || !WORLD.geo) return;
  const s = worldStats(), hEl = document.getElementById("wcHead"); if (hEl){ hEl.innerHTML = worldHead(); paintMapMsg(); }
  WORLD.layer.clearLayers();
  window.L.geoJSON(WORLD.geo, {style:f=>{ const cc = f.properties.a2, v = s.visited.has(cc), p = s.planned.has(cc);
    return v ? {color:"#9A5A1C", weight:1, fillColor:"#D9A768", fillOpacity:.55} : p ? {color:"#9A5A1C", weight:1, dashArray:"3 3", fillColor:"#E9CFA6", fillOpacity:.6} : {color:"#D9CBB3", weight:.6, fillColor:"#F3ECE0", fillOpacity:1}; },
    onEachFeature:(f,l)=>{ const cc = f.properties.a2; l.bindTooltip(flag(cc)+" "+(ccName(cc)||f.properties.name)+(s.visited.has(cc)?", visited":s.planned.has(cc)?", planned":""), {sticky:true}); }
  }).addTo(WORLD.layer);
  const r = mapRoute(); const pts = [];
  r.forEach((st,i)=>{ const ll = stopLL(st); if (!ll) return; pts.push(ll);
    if (i>0 && legOn(st)){ const a = stopLL(r[i-1]);
      if (a && (a[0]!==ll[0] || a[1]!==ll[1])){ const m = modeOf(st.transport), line = m==="flight" ? arc(a, ll) : MODE_LINE[m] && MODE_LINE[m].wave ? wavyLL(a, ll) : [a, ll], planned = st.status!=="visited";
        legLines(line, m, planned).forEach(l=>l.addTo(WORLD.layer)); } }
  });
  // one label per place: home is the exchange city, blue plane for trips still to come, teal pin for places you've been
  const nights = cityNights(), seen = new Map();
  r.forEach(st=>{ const ll = stopLL(st); if (!ll) return; const key = ll.join(","); if (!seen.has(key)) seen.set(key, {ll, st, list:[]}); seen.get(key).list.push(st); });
  if (!WORLD.trip) allStops().filter(x=>!x.date).forEach(st=>{ const ll = stopLL(st); if (!ll) return; const key = ll.join(","); if (!seen.has(key)) seen.set(key, {ll, st, list:[st]}); });
  seen.forEach(({ll,st,list})=>{ const planned = list.every(x=>x.status!=="visited") && !st.home, kind = st.home ? "home" : planned ? "planned" : "visited";
    const n = (nights[(st.city||ccName(st.cc)).toLowerCase()+"|"+st.cc]||{}).n||0;
    window.L.marker(ll, {icon:window.L.divIcon({className:"wm-wrap", html:`<span class="wm ${kind}">${svg(kind==="home"?"home":kind==="planned"?"plane":"pin")}<b>${esc(wLabel(st))}</b></span>`, iconSize:[0,0]}), keyboard:true, title:wLabel(st)}).addTo(WORLD.layer)
      .bindPopup(`<b>${flag(st.cc)} ${esc(st.city||ccName(st.cc))}</b>${n?`<br>${n} night${n===1?"":"s"}`:""}<br>${list.filter(x=>x.date).map(x=>`${fmtD(x.date,{day:"numeric",month:"short",year:"numeric"})}${x.transport?", "+tName(x.transport):""}`).join("<br>")||"Visited"}`); });
  if (!WORLD.fitted){ WORLD.fitted = true; if (WORLD.frame==="europe" && !WORLD.trip) wFit([[36,-10],[60,30]]); else wFit(pts); }
}
async function mountWorld(){
  const el = document.getElementById("world"); if (!el || el.dataset.ready) return; el.dataset.ready = "1";
  try {
    if (!window.L){ const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"; document.head.appendChild(css); await loadScript("https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"); }
    await loadWorld();
  } catch(e){
    // no map without a connection: the card and the route list stay, with a note
    const sc = document.getElementById("wscreen"), chip = document.getElementById("wchip"); if (sc) sc.classList.add("nomap"); if (chip) chip.hidden = false;
    WORLD.open = true; wCardSync(); return; }
  if (!document.body.contains(el)) return;
  const view = WORLD.map ? {c:WORLD.map.getCenter(), z:WORLD.map.getZoom()} : null; if (WORLD.map) WORLD.map.remove();
  WORLD.map = window.L.map(el, {zoomControl:false, attributionControl:false, worldCopyJump:true, minZoom:1, maxZoom:8});
  if (view){ WORLD.map.setView(view.c, view.z); WORLD.fitted = true; } else WORLD.fitted = false;
  WORLD.layer = window.L.layerGroup().addTo(WORLD.map);
  WORLD.map.on("zoomend", ()=>{ if (mapRoute().some(p=>modeOf(p.transport)==="ferry")) drawWorld(); });
  drawWorld();
  // look up city coordinates we don't have yet (OpenStreetMap, cached on the phone)
  allStops().concat(routeStops()).forEach(s=>{ const q = stopQuery(s); if (q && GEO[q]===undefined && !MAP.queue.includes(q)) MAP.queue.push(q); }); geoNext();
}
function viewWorld(segH){
  const o = WORLD.open;
  return `<div class="wscreen${o?" open":""}" id="wscreen">
    <div id="world" class="wmap" role="region" aria-label="Map of your trips"></div>
    <div class="wtop">${segH}
      <div class="wcard" id="wcard"><div id="wcHead">${worldHead()}</div>
        <div class="wroute" id="wroute"${o?"":" hidden"}>${worldRouteHtml()}</div>
        <button class="wc-handle" data-act="wCard" aria-expanded="${o}" aria-label="${o?"Hide your route":"Show your route"}"><span>${svg(o?"chevup":"chevdown")}</span></button></div>
      <span class="wchip" id="wchip" hidden>Map needs a connection</span></div>
    <div class="wtools"><button class="wtool" data-act="wFilter" aria-label="Filter the map">${svg("layers")}</button><button class="wtool wlocate" data-act="wLocate" aria-label="Centre the map on where you are">${svg("locate")}</button></div></div>`;
}
function renderMapFilter(root){
  const rt = routeStops(), usedM = MODES.concat([["other","Stop or note"]]).filter(([k])=>rt.some((p,i)=>i && !p.brk && modeOf(p.transport)===k));
  const legend = usedM.length ? `<div class="stack"><h3>Lines on the map</h3><div class="mode-legend" role="group" aria-label="Lines on the map">${usedM.map(([k,l])=>`<button type="button" data-act="wMode" data-k="${esc(k)}" aria-pressed="${esc(!WORLD.off[k])}">${modeSwatch(k)}<span>${esc(l)}</span></button>`).join("")}</div></div>` : "";
  const trips = S.trips.filter(tr=>tr.start).sort((a,b)=>a.start.localeCompare(b.start));
  const tripSel = trips.length ? `<div class="stack"><label for="w_trip"><h3>Trip</h3></label><select id="w_trip" class="w-trip"><option value="">All trips</option>${trips.map(tr=>`<option value="${esc(tr.id)}"${WORLD.trip===tr.id?" selected":""}>${esc(tr.name)}</option>`).join("")}</select></div>` : "";
  root.innerHTML = sheetShell("Filter the map", `<div class="stack wf">
    <div class="seg" role="group" aria-label="Map framing">${[["europe","Europe"],["world","World"]].map(([k,l])=>`<button data-act="wFrame" data-k="${k}" aria-pressed="${esc(WORLD.frame===k)}">${l}</button>`).join("")}</div>
    <div class="row between"><span>Planned trips</span><button class="chip" data-act="wPlanned" aria-pressed="${esc(WORLD.planned)}">${WORLD.planned?svg("check","sm"):""}${WORLD.planned?"Shown":"Hidden"}</button></div>
    ${tripSel}${legend}</div>`);
}
function renderMapShare(root){
  const can = typeof navigator.share==="function";
  root.innerHTML = sheetShell("Share map", `<div class="stack wf"><div class="seg" role="group" aria-label="Format">${[["story","Story 9:16"],["post","Post 4:5"]].map(([k,l])=>`<button data-act="wFmt" data-k="${k}" aria-pressed="${esc(WORLD.fmt===k)}">${l}</button>`).join("")}</div>
    <button class="btn primary" data-act="poster">${svg("share","sm")}${can?"Share":"Save image"}</button></div>`);
}
document.addEventListener("change", e=>{ if (e.target.id!=="w_trip") return; WORLD.trip = e.target.value; WORLD.fitted = false; drawWorld(); });


/* ---------- map poster ----------
   Drawn on a canvas, so it needs no map tiles and looks the same on every phone. Europe framing
   puts home as a small inset when home is far away (Singapore), with its line running in. */
const POSTER = {post:[1080,1350], story:[1080,1920]};
const merc = ([lat, lon]) => [(lon+180)/360, (1 - Math.log(Math.tan(Math.PI/4 + Math.max(-85, Math.min(85, lat))*Math.PI/360))/Math.PI)/2];
function posterFrame(pts, frame){
  if (frame==="europe") return {lat0:31, lat1:62, lon0:-12, lon1:32};
  if (!pts.length) return {lat0:-50, lat1:70, lon0:-170, lon1:180};
  let lat0=90, lat1=-90, lon0=180, lon1=-180; pts.forEach(([a,o])=>{ lat0=Math.min(lat0,a); lat1=Math.max(lat1,a); lon0=Math.min(lon0,o); lon1=Math.max(lon1,o); });
  const pa = Math.max(6, (lat1-lat0)*.15), po = Math.max(8, (lon1-lon0)*.15);
  return {lat0:lat0-pa, lat1:lat1+pa, lon0:lon0-po, lon1:lon1+po};
}
// projection that fits a lat/lon box into a pixel box, keeping proportions
function fitProj(f, x, y, w, h){
  const a = merc([f.lat1, f.lon0]), b = merc([f.lat0, f.lon1]), sw = b[0]-a[0], sh = b[1]-a[1], k = Math.max(w/sw, h/sh);
  const ox = x + (w - sw*k)/2, oy = y + (h - sh*k)/2;
  return ll => { const m = merc(ll); return [ox + (m[0]-a[0])*k, oy + (m[1]-a[1])*k]; };
}
function drawCountries(ctx, P, s, acc){
  WORLD.geo.features.forEach(f=>{ const cc = f.properties.a2, v = s.visited.has(cc), pl = s.planned.has(cc);
    const polys = f.geometry.type==="Polygon" ? [f.geometry.coordinates] : f.geometry.type==="MultiPolygon" ? f.geometry.coordinates : [];
    ctx.beginPath();
    polys.forEach(poly=>poly.forEach(ring=>{ let last = null; ring.forEach(([lon,lat],i)=>{ const [px,py] = P([lat,lon]);
      if (i===0 || (last && Math.abs(lon-last)>180)) ctx.moveTo(px,py); else ctx.lineTo(px,py); last = lon; }); ctx.closePath(); }));
    ctx.fillStyle = v ? acc : pl ? "rgba(255,107,74,.22)" : "#1a1613"; ctx.fill();
    ctx.setLineDash(pl && !v ? [5,4] : []); ctx.lineWidth = v||pl ? 1.4 : .8; ctx.strokeStyle = v||pl ? "#ffb27a" : "#2e2824"; ctx.stroke(); ctx.setLineDash([]); });
}
// One leg on the poster, in the same style as the map (k scales widths and dashes up for the big canvas)
function drawLeg(ctx, a, b, m, planned, k=1.6, curve=true){
  const st = MODE_LINE[m] || MODE_LINE.other, dx = b[0]-a[0], dy = b[1]-a[1], len = Math.hypot(dx, dy) || 1;
  const path = () => { ctx.beginPath(); ctx.moveTo(a[0],a[1]);
    if (st.wave){ const n = Math.max(2, Math.round(len/3)); for (let i=1;i<=n;i++){ const t = i/n, off = Math.sin(t*len/(14*k)*Math.PI*2)*3*k; ctx.lineTo(a[0]+dx*t - dy/len*off, a[1]+dy*t + dx/len*off); } }
    else if (m==="flight" && curve){ const mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2; ctx.quadraticCurveTo(mx - dy*.2, my + dx*.2, b[0], b[1]); }
    else ctx.lineTo(b[0],b[1]); };
  ctx.save(); ctx.globalAlpha = planned ? .5 : 1; ctx.lineCap = st.dot ? "round" : "butt"; ctx.lineJoin = "round";
  if (st.rail){ [[st.c,5,[]],["#141416",2.4,[]],[st.c,2.4,[4,4]]].forEach(([c,w,d])=>{ ctx.strokeStyle = c; ctx.lineWidth = w*k; ctx.setLineDash(d.map(x=>x*k)); path(); ctx.stroke(); }); }
  else { ctx.strokeStyle = st.c; ctx.lineWidth = st.w*k; ctx.setLineDash((st.d||[]).map(x=>x*k)); path(); ctx.stroke(); }
  ctx.restore();
}
function posterCanvas(kind){
  const [W,H] = POSTER[kind], c = document.createElement("canvas"); c.width = W; c.height = H; const ctx = c.getContext("2d");
  const acc = "#8b7cf6", font = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
  const g = ctx.createLinearGradient(0,0,W,H); g.addColorStop(0,"#1f0f08"); g.addColorStop(.55,"#0b0a09"); g.addColorStop(1,"#24160a"); ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  const s = worldStats(), r = mapRoute(), M = 60, mapH = kind==="story" ? 1240 : 900, mapY = kind==="story" ? 260 : 80;
  const lls = r.map(stopLL).filter(Boolean), f = posterFrame(lls, WORLD.frame);
  const inF = ll => ll && ll[0]>=f.lat0 && ll[0]<=f.lat1 && ll[1]>=f.lon0 && ll[1]<=f.lon1;
  ctx.save(); ctx.beginPath(); ctx.roundRect(M, mapY, W-2*M, mapH, 36); ctx.clip(); ctx.fillStyle = "#0d0b09"; ctx.fillRect(M, mapY, W-2*M, mapH);
  const P = fitProj(f, M, mapY, W-2*M, mapH); drawCountries(ctx, P, s, acc);
  // inset for home when it's off the map (Europe framing)
  const out = WORLD.frame==="europe" ? r.find(p=>p.home && !inF(stopLL(p))) : null; let insetPt = null;
  if (out){ const ll = stopLL(out), iw = 240, ih = 170, inner = r.map(stopLL).filter(inF).map(P);
    // the corner with the fewest of your places under it, top right first
    const corners = [[W-M-iw-24, mapY+24],[M+24, mapY+24],[W-M-iw-24, mapY+mapH-ih-24],[M+24, mapY+mapH-ih-24]];
    const hits = ([cx,cy]) => inner.filter(([px,py])=>px>cx-30 && px<cx+iw+30 && py>cy-30 && py<cy+ih+30).length;
    const [ix, iy] = corners.slice().sort((a,b)=>hits(a)-hits(b))[0];
    ctx.save(); ctx.beginPath(); ctx.roundRect(ix, iy, iw, ih, 20); ctx.fillStyle = "#0d0b09"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#4a3a30"; ctx.stroke(); ctx.clip();
    const IP = fitProj({lat0:ll[0]-7, lat1:ll[0]+7, lon0:ll[1]-10, lon1:ll[1]+10}, ix, iy, iw, ih); drawCountries(ctx, IP, s, acc); insetPt = IP(ll); ctx.restore();
    ctx.fillStyle = "#fff1e8"; ctx.font = `500 22px ${font}`; ctx.fillText(placeName(out), ix+16, iy+34); }
  const pos = p => { const ll = stopLL(p); if (!ll) return null; if (out && samePlace(p, out) && !inF(ll)) return insetPt; return P(ll); };
  for (let i=1;i<r.length;i++){ if (!legOn(r[i])) continue; const a = pos(r[i-1]), b = pos(r[i]); if (a && b && (a[0]!==b[0] || a[1]!==b[1])) drawLeg(ctx, a, b, modeOf(r[i].transport), r[i].status!=="visited"); }
  const nights = cityNights(), done = new Set();
  r.forEach(p=>{ const q = pos(p); if (!q) return; const k = q.join(","); if (done.has(k)) return; done.add(k);
    const n = (nights[(p.city||ccName(p.cc)).toLowerCase()+"|"+p.cc]||{}).n||0, rad = p.home ? 11 : Math.min(16, 6 + Math.sqrt(n)*2.2);
    ctx.beginPath(); ctx.arc(q[0], q[1], rad, 0, Math.PI*2); ctx.fillStyle = p.home ? "#ffffff" : p.status==="visited" ? "#ffd6bd" : "#0d0b09"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = p.home ? acc : "#ffb27a"; ctx.stroke(); });
  ctx.restore();
  // stats and legend
  let y = mapY + mapH + (kind==="story" ? 110 : 90);
  ctx.fillStyle = "#fff6ef"; ctx.font = `600 56px ${font}`;
  ctx.fillText(`${s.visited.size} countr${s.visited.size===1?"y":"ies"}, ${s.cities.size} cit${s.cities.size===1?"y":"ies"}, ${Math.round(s.km).toLocaleString()} km`, M, y);
  y += 64; ctx.font = `400 30px ${font}`; ctx.fillStyle = "#c9b4a5";
  const tr = WORLD.trip && S.trips.find(t=>t.id===WORLD.trip); ctx.fillText([tr ? tr.name : "", s.nights ? s.nights+" nights away" : "", s.top ? "Most nights in "+s.top.name : ""].filter(Boolean).join(", "), M, y);
  y += 62; let x = M; const used = MODES.filter(([k])=>!WORLD.off[k] && r.some((p,i)=>i && !p.brk && modeOf(p.transport)===k));
  ctx.font = `400 28px ${font}`;
  used.forEach(([k,l])=>{ const w = 68 + ctx.measureText(l).width + 40; if (x + w - 40 > W - M){ x = M; y += 48; }
    drawLeg(ctx, [x, y-10], [x+54, y-10], k, false, 1.6, false); ctx.fillStyle = "#f0d9c9"; ctx.fillText(l, x+68, y); x += w; });
  ctx.fillStyle = "#6f6a8f"; ctx.font = `500 26px ${font}`; ctx.fillText("OneExchange", M, H-50);
  return c;
}
function savePoster(kind){
  if (!WORLD.geo){ toast("The map is still loading"); return; }
  const c = posterCanvas(kind), url = c.toDataURL("image/png"), bin = atob(url.split(",")[1]), u8 = new Uint8Array(bin.length);
  for (let i=0;i<bin.length;i++) u8[i] = bin.charCodeAt(i);
  const name = `oneexchange-${WORLD.frame}-${kind}.png`, file = new File([u8], name, {type:"image/png"});
  if (navigator.canShare && navigator.canShare({files:[file]})) navigator.share({files:[file]}).catch(()=>{});
  else { const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
}

/* ---------- nearby and suggestions ----------
   Everyday places come from OpenStreetMap (Overpass), sights from Wikipedia's nearby articles
   ranked by how often they're read. Both are free and need no key. Results are cached on the
   phone for two weeks. */
const NEAR = {mem:{}, busy:{}};
const NEAR_CATS = [["supermarket","Supermarket"],["pharmacy","Pharmacy"],["transit","Metro or train"],["atm","ATM"],["laundry","Laundrette"],["food","Food"]];
function nearCat(t){
  if (/^(supermarket|convenience|greengrocer)$/.test(t.shop||"")) return "supermarket";
  if (t.amenity==="pharmacy" || t.healthcare==="pharmacy") return "pharmacy";
  if (t.railway==="station" || t.railway==="subway_entrance" || t.station==="subway" || (t.public_transport==="station" && t.railway)) return "transit";
  if (t.amenity==="atm" || (t.amenity==="bank" && t.atm==="yes")) return "atm";
  if (/^(laundry|dry_cleaning)$/.test(t.shop||"")) return "laundry";
  if (/^(restaurant|cafe|fast_food|bar|pub)$/.test(t.amenity||"")) return "food";
  if (t.tourism && /^(attraction|museum|viewpoint|gallery)$/.test(t.tourism)) return "sight";
  return "";
}
const llKey = ll => ll[0].toFixed(3)+","+ll[1].toFixed(3);
function cached(kind, ll, fetcher){
  const k = kind+":"+llKey(ll);
  if (NEAR.mem[k]) return NEAR.mem[k];
  try { const c = JSON.parse(localStorage.getItem("xc.near."+k)||"null"); if (c && Date.now()-c.at < 14*864e5){ NEAR.mem[k] = c; return c; } } catch(e){}
  if (!NEAR.busy[k] && navigator.onLine!==false){ NEAR.busy[k] = true;
    fetcher().then(list=>{ NEAR.mem[k] = {at:Date.now(), list}; try { localStorage.setItem("xc.near."+k, JSON.stringify(NEAR.mem[k])); } catch(e){} })
      .catch(()=>{ NEAR.mem[k] = {at:Date.now(), list:null, err:true}; }).finally(()=>{ NEAR.busy[k] = false; if (document.querySelector(`[data-near="${CSS.escape(k)}"]`)) render(); }); }
  return {loading:true, key:k};
}
async function overpass(ll, r){
  const a = `(around:${r},${ll[0]},${ll[1]})`;
  const q = `[out:json][timeout:20];(nwr["shop"~"^(supermarket|convenience|laundry|dry_cleaning)$"]${a};nwr["amenity"~"^(pharmacy|atm|bank|restaurant|cafe|fast_food|bar)$"]${a};nwr["railway"~"^(station|subway_entrance)$"]${a};nwr["tourism"~"^(attraction|museum|viewpoint|gallery)$"]${a};);out center 400;`;
  const j = await (await fetch("https://overpass-api.de/api/interpreter", {method:"POST", body:"data="+encodeURIComponent(q), headers:{"Content-Type":"application/x-www-form-urlencoded"}})).json();
  return (j.elements||[]).map(e=>{ const t = e.tags||{}, lat = e.lat!=null ? e.lat : e.center && e.center.lat, lon = e.lon!=null ? e.lon : e.center && e.center.lon, cat = nearCat(t);
    const name = t.name || (cat==="atm" ? (t.operator||t.brand||"ATM") : "");
    return cat && name && lat!=null ? {id:e.type[0]+e.id, name, cat, ll:[lat,lon], m:Math.round(haversine(ll,[lat,lon])*1000), sub:t.cuisine?String(t.cuisine).split(";")[0].replace(/_/g," "):t.brand&&t.brand!==name?t.brand:""} : null; })
    .filter(Boolean).sort((x,y)=>x.m-y.m);
}
async function wikiSights(ll){
  const u = `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=geosearch&ggscoord=${ll[0]}|${ll[1]}&ggsradius=10000&ggslimit=50&prop=pageviews|description|coordinates&pvipdays=30`;
  const j = await (await fetch(u)).json(), pages = Object.values((j.query||{}).pages||{});
  return pages.map(p=>{ const v = Object.values(p.pageviews||{}).reduce((a,b)=>a+(b||0),0), c = (p.coordinates||[])[0];
    return {id:"w"+p.pageid, name:p.title, sub:p.description||"", views:v, ll:c?[c.lat,c.lon]:ll, m:c?Math.round(haversine(ll,[c.lat,c.lon])*1000):0, link:"https://en.wikipedia.org/?curid="+p.pageid}; })
    .filter(p=>!/^(List of|.*\(disambiguation\))/.test(p.name) && !/municipality|district|neighbourhood|neighborhood|metro station|railway station|street in/i.test(p.sub))
    .sort((a,b)=>b.views-a.views).slice(0,15);
}
const walk = m => m < 1000 ? `${Math.max(1, Math.round(m/80))} min walk` : `${(m/1000).toFixed(1)} km`;
const reviewsUrl = (name, city) => "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent([name, city].filter(Boolean).join(", "));
const nearWait = r => `<div class="empty" data-near="${esc(r.key||"")}">${r.loading?"Looking around…":"Couldn't load nearby places<br>Check your connection"}</div>`;
// Everyday basics around a stay, with pins you keep
function nearbyBlock(st, ll, city){
  const r = cached("osm", ll, ()=>overpass(ll, 900));
  if (!r.list) return nearWait(r);
  const pins = st.pins||[], pinned = new Set(pins.map(p=>p.id));
  const row = x => `<div class="item static"><div class="main"><div class="t">${esc(x.name)}</div><div class="s">${esc([NEAR_CATS.find(c=>c[0]===x.cat)?.[1], x.sub, walk(x.m)].filter(Boolean).join(", "))}</div></div><span class="row" style="gap:4px;flex-wrap:nowrap"><button class="btn ghost sm" data-act="pin" data-id="${esc(st.id)}" data-p="${esc(x.id)}" aria-pressed="${esc(pinned.has(x.id))}" aria-label="${pinned.has(x.id)?"Unpin":"Pin"} ${esc(x.name)}">${pinned.has(x.id)?"★":"☆"}</button><a class="btn ghost sm" href="${esc(reviewsUrl(x.name, city))}" target="_blank" rel="noopener">Map</a></span></div>`;
  const groups = NEAR_CATS.map(([c,l])=>{ const xs = r.list.filter(x=>x.cat===c && !pinned.has(x.id)).slice(0, c==="food"?4:2); return xs.length ? `<h3>${esc(l)}</h3><div class="list">${xs.map(row).join("")}</div>` : ""; }).join("");
  return (pins.length ? `<h3>Yours</h3><div class="list">${pins.map(row).join("")}</div>` : "") + (groups || `<div class="empty">Nothing found within 900 m</div>`);
}
function placeLL(q){ if (!q) return null; if (Array.isArray(GEO[q])) return GEO[q]; if (GEO[q]===undefined && !MAP.queue.includes(q)){ MAP.queue.push(q); geoNext(); } return null; }
const geoWait = q => `<div class="empty" data-geo="${esc(q)}">${GEO[q]===null ? "Couldn't find this address on the map" : "Finding it on the map…"}</div>`;
function stayCity(st){ const tr = S.trips.find(t=>st.checkin>=t.start && st.checkin<=t.end); const w = whereOn(st.checkin); return {city: w ? w.city : "", cc: w ? w.cc : "", tr}; }
function stayView(id){
  const st = S.stays.find(x=>x.id===id); if (!st){ ui.openStay = null; return ui.openTrip ? tripDetail(ui.openTrip) : tripList(); }
  const {city, cc, tr} = stayCity(st), n = daysBetween(st.checkin, st.checkout);
  const q = st.address ? [st.address, city && !st.address.toLowerCase().includes(city.toLowerCase()) ? city : "", cc && ccName(cc)].filter(Boolean).join(", ") : [st.name, city, cc && ccName(cc)].filter(Boolean).join(", ");
  const ll = placeLL(q);
  return `<div class="row between"><button class="btn ghost sm" data-act="stay" data-id="">‹ ${tr && ui.openTrip ? esc(tr.name) : "All trips"}</button><button class="btn sm" data-act="edit" data-sec="stays" data-id="${esc(id)}">Edit</button></div>
    <div class="card stack"><div><h2 style="font-size:var(--fs-title);line-height:var(--lh-title)">${esc(st.name)}</h2><div class="muted small">${esc([st.kind, city].filter(Boolean).join(", "))}</div></div>
      <div class="grid2"><div><div class="label">Check-in</div><div>${esc(fmtDW(st.checkin))}</div></div><div><div class="label">Check-out</div><div>${esc(fmtDW(st.checkout))}, ${n} night${n===1?"":"s"}</div></div>
      ${st.ref?`<div><div class="label">Booking ref</div><div class="mono">${esc(st.ref)}</div></div>`:""}${st.price?`<div><div class="label">Price</div><div class="num">${money(st.price, st.cur, 0)} ${st.paid?'<span class="tag good">Paid</span>':'<span class="tag bad">To pay</span>'}</div></div>`:""}</div>
      ${st.address?`<div class="small">${esc(st.address)}</div>`:""}${st.note?`<div class="small muted">${esc(st.note)}</div>`:""}
      <a class="btn sm" href="${esc(reviewsUrl(st.address ? st.address : st.name, st.address ? "" : city))}" target="_blank" rel="noopener" style="align-self:flex-start">${svg("pin","sm")} Open in Maps</a></div>
    <section class="stack"><h2>Nearby</h2>${ll ? nearbyBlock(st, ll, city) : st.address||st.name ? geoWait(q) : `<div class="empty">Add the address to see what's nearby</div>`}</section>`;
}

/* ---------- packing: lists, then the items on each list ---------- */
const PACK_TPL = {
  city:["Phone charger","Power bank","Plug adapter","ID or passport","Comfortable shoes","Toothbrush","Toiletries","Change of clothes","Rain jacket","Headphones"],
  beach:["Swimsuit","Sunscreen","Sunglasses","Flip-flops","Beach towel","Hat","After-sun","Power bank","ID or passport"],
  ski:["Ski jacket","Ski pants","Thermals","Gloves","Beanie","Neck warmer","Goggles","Ski socks","Lip balm","Sunscreen","Power bank","Passport"],
  home:["Passport","Return ticket","Deregister your address","Close or update your bank account","Collect the flat deposit","Souvenirs","Laundry bag"]};
const PACK_NAMES = [["city","City weekend"],["beach","Beach"],["ski","Ski"],["home","Going home"]];
const TICK = () => svg("check");
function packRow(p){ return `<div class="item${p.done?" done":""}" style="cursor:default"><button class="check${p.done?" on":""}" data-act="toggle" data-sec="packing" data-id="${esc(p.id)}" aria-label="Mark ${esc(p.text)} ${p.done?"not packed":"packed"}">${p.done?TICK():""}</button><button class="main plain" data-act="edit" data-sec="packing" data-id="${esc(p.id)}"><div class="t">${esc(p.text)}</div></button></div>`; }
// Older items belonged to one of three list names or to a trip. Each of those groups gets a list of its own, once.
// The ids are fixed, so two phones doing this at the same time agree.
function ensurePackLists(){
  const orphans = S.packing.filter(p=>!p.listId); if (!orphans.length) return false;
  const slug = x => String(x).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  orphans.forEach(p=>{ const tr = p.tripId && S.trips.find(t=>t.id===p.tripId), name = tr ? tr.name : (p.list || "Before departure"), id = tr ? "pl-trip-"+tr.id : "pl-"+slug(name);
    if (!S.packlists.some(l=>l.id===id)) S.packlists.push({id, name, tripId: tr ? tr.id : ""}); p.listId = id; });
  cacheLocal(); cloudPush(["packing","packlists"]); return true;
}
// Put the starting items on a new list: a template, or a copy of another list with everything unpacked
function packFill(listId, from){
  if (from.startsWith("tpl:")){ const k = from.slice(4); addPackItems(k==="exchange" ? STARTER.filter(x=>x[1]==="Before departure").map(x=>x[0]) : PACK_TPL[k]||[], listId); }
  else if (from.startsWith("list:")) S.packing.filter(p=>p.listId===from.slice(5)).forEach(p=>S.packing.push({id:uidGen(), text:p.text, listId, done:false}));
}
const packCount = id => { const its = S.packing.filter(p=>p.listId===id); return {n:its.length, d:its.filter(p=>p.done).length}; };
const packItemsHtml = id => { const its = S.packing.filter(p=>p.listId===id); return its.length ? `<div class="list">${its.map(packRow).join("")}</div>` : `<div class="empty">Nothing on this list yet</div>`; };
// One list: its items, a field to add more, and what you can do with the list
function packListSection(l, o){
  const {n, d} = packCount(l.id), tr = l.tripId && S.trips.find(t=>t.id===l.tripId), count = `<span class="small muted num pk-count">${d}/${n} packed</span>`;
  const head = o && o.page ? `<div class="row between"><span class="small muted">${tr ? esc(tr.name+", "+fmtD(tr.start)) : "Not linked to a trip"}</span>${count}</div>` : `<div class="sect-head"><h3>${esc(l.name)}</h3>${count}</div>`;
  return `<section class="stack pk" data-list="${esc(l.id)}">${head}<div class="pk-items">${packItemsHtml(l.id)}</div>
    <form class="pk-add" data-list="${esc(l.id)}"><label class="sr" for="pka-${esc(l.id)}">Add an item</label><input id="pka-${esc(l.id)}" type="text" placeholder="Add an item" autocomplete="off" enterkeyhint="done"><button class="btn sm" type="submit">Add</button></form>
    <div class="row" style="gap:8px"><button class="btn sm" data-act="packPaste" data-list="${esc(l.id)}">Paste or photo</button>${d?`<button class="btn sm" data-act="unpack" data-list="${esc(l.id)}">Uncheck all</button>`:""}<button class="btn sm" data-act="packDup" data-list="${esc(l.id)}">Duplicate</button><button class="btn sm" data-act="edit" data-sec="packlists" data-id="${esc(l.id)}">Edit list</button></div></section>`;
}
// More › Packing lists: every list, then open one
function packIndex(){
  ensurePackLists();
  const when = l => { const t = S.trips.find(x=>x.id===l.tripId); return t ? t.start : "9999"; };
  const lists = S.packlists.slice().sort((a,b)=>when(a).localeCompare(when(b)) || String(a.name).localeCompare(b.name));
  return lists.length ? `<div class="list">${lists.map(l=>{ const {n,d} = packCount(l.id), t = S.trips.find(x=>x.id===l.tripId);
    return `<button class="item" data-act="packOpen" data-id="${esc(l.id)}"><span class="itile sand" aria-hidden="true">${svg("pack")}</span><div class="main"><div class="t">${esc(l.name)}</div><div class="s">${esc([n ? `${d}/${n} packed` : "Empty", t ? t.name+", "+fmtD(t.start) : ""].filter(Boolean).join(", "))}</div></div>${n && d===n?`<span class="itile good" role="img" aria-label="All packed">${svg("check")}</span>`:""}</button>`; }).join("")}</div>`
    : `<div class="empty">No lists yet</div>`;
}
// A trip's Pack tab: the lists for this trip
function tripPack(tr){
  ensurePackLists();
  const lists = S.packlists.filter(l=>l.tripId===tr.id);
  return (lists.length ? lists.map(l=>packListSection(l)).join("") : `<div class="empty">Make a list so you know what to bring on this trip</div>`) +
    `<div class="row"><button class="btn${lists.length?"":" primary"}" data-act="add" data-sec="packlists" data-trip="${esc(tr.id)}">${lists.length?"Create another list":"Create a packing list"}</button></div>`;
}
function addPackItems(lines, listId){
  const have = new Set(S.packing.filter(p=>p.listId===listId).map(p=>p.text.toLowerCase()));
  let n = 0; lines.map(x=>String(x).replace(/^[\s\-–•*·☐□\[\]\d.)]+/,"").trim()).filter(x=>x && x.length<=80).forEach(text=>{ if (have.has(text.toLowerCase())) return; have.add(text.toLowerCase()); S.packing.push({id:uidGen(), text, listId, done:false}); n++; });
  return n;
}
// Typing an item and pressing Return adds it and keeps the keyboard up, so a list takes seconds to write
document.addEventListener("submit", e=>{
  const f = e.target.closest && e.target.closest(".pk-add"); if (!f) return; e.preventDefault();
  const inp = f.querySelector("input"), text = inp.value.trim(); if (!text) return;
  if (!addPackItems([text], f.dataset.list)){ toast("Already on the list"); return; }
  inp.value = ""; cacheLocal(); cloudPush(["packing"]);
  const box = f.closest(".pk"), c = packCount(f.dataset.list); box.querySelector(".pk-items").innerHTML = packItemsHtml(f.dataset.list); box.querySelector(".pk-count").textContent = `${c.d}/${c.n} packed`;
});
function renderPackPaste(root){
  root.innerHTML = `<div class="scrim" data-act="scrim"><form class="sheet" id="packForm" role="dialog" aria-modal="true" aria-label="Add items">
    <div class="row between sheet-head"><button type="button" class="btn ghost" data-act="close">Cancel</button><h2>Add items</h2><button class="btn primary sm" type="submit">Add</button></div>
    <button type="button" class="btn" data-act="packPhoto">Read a photo or screenshot</button><div id="pkMsg" class="small muted"></div>
    <div class="fields"><div class="field full"><label for="pk_txt">One item per line</label><textarea id="pk_txt" rows="10">${esc(sheet.preset.text||"")}</textarea></div></div>
    <div id="formErr" class="small" style="color:var(--bad)"></div></form></div>`;
  root.querySelector("#packForm").addEventListener("submit", ev=>{ ev.preventDefault(); const n = addPackItems(document.getElementById("pk_txt").value.split(/\r?\n/), sheet.preset.listId); closeSheet(); save("packing"); toast(n ? `Added ${n} item${n>1?"s":""}` : "Those are already on the list"); });
}
async function onPackPhoto(f){
  if (!f || !sheet || sheet.sec!=="packPaste") return; const msg = document.getElementById("pkMsg"); if (msg) msg.textContent = "Reading the photo…";
  try { if (!window.Tesseract) await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js");
    const res = await Tesseract.recognize(f, "eng"); if (!sheet || sheet.sec!=="packPaste") return;
    const lines = res.data.text.split(/\r?\n/).map(x=>x.trim()).filter(x=>x.length>1);
    const ta = document.getElementById("pk_txt"); ta.value = (ta.value ? ta.value+"\n" : "") + lines.join("\n"); if (msg) msg.textContent = `Found ${lines.length} lines\nRemove any that aren't items`;
  } catch(e){ if (msg) msg.textContent = "Couldn't read that photo\nType or paste the list instead"; }
}

/* ---------- emergency numbers by country ----------
   112 works across the EU. Where a country has its own numbers they're listed too. */
const EU112 = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH".split(" ");
const SOS = {ES:[["All emergencies","112"],["Police (Policía Nacional)","091"],["Ambulance","061"]], FR:[["All emergencies","112"],["Police","17"],["Ambulance","15"],["Fire","18"]], DE:[["Police","110"],["Ambulance and fire","112"]],
  AT:[["All emergencies","112"],["Police","133"],["Ambulance","144"],["Fire","122"]], CH:[["All emergencies","112"],["Police","117"],["Ambulance","144"],["Fire","118"]], IT:[["All emergencies","112"]], PT:[["All emergencies","112"]], NL:[["All emergencies","112"]],
  BE:[["All emergencies","112"],["Police","101"]], GB:[["All emergencies","999"],["Also works","112"]], IE:[["All emergencies","112"],["Also works","999"]], GR:[["All emergencies","112"],["Police","100"],["Ambulance","166"]],
  CZ:[["All emergencies","112"],["Police","158"],["Ambulance","155"]], NO:[["Police","112"],["Ambulance","113"],["Fire","110"]], SG:[["Police","999"],["Ambulance and fire","995"]], MA:[["Police","19"],["Ambulance and fire","15"],["Gendarmerie","177"]],
  TR:[["All emergencies","112"]], US:[["All emergencies","911"]], CA:[["All emergencies","911"]], AU:[["All emergencies","000"]], JP:[["Police","110"],["Ambulance and fire","119"]]};
const sosFor = cc => SOS[cc] || (EU112.includes(cc) ? [["All emergencies","112"]] : null);
function sosCards(){
  const t = today(), list = [], seen = new Set();
  [[whereOn(t),"You're here"],[basePlace(),"Exchange"],[homePlace(),"Home"]].forEach(([p,l])=>{ if (!p || !p.cc || seen.has(p.cc)) return; seen.add(p.cc); list.push([p,l]); });
  return list.map(([p,l])=>{ const nums = sosFor(p.cc);
    return `<div class="card stack sos"><div class="row between"><h3>${flag(p.cc)} ${esc(ccName(p.cc))}</h3>${list.length>1?`<span class="small muted">${esc(l)}</span>`:""}</div>${nums ? `<div class="sos-grid">${nums.map(([w,n])=>`<div class="sos-btn"><a class="sos-call" href="tel:${esc(n)}" aria-label="Call ${esc(n)}, ${esc(w)}"><span class="itile rose" aria-hidden="true">${svg("call")}</span><span class="main"><b class="num">Call ${esc(n)}</b><span class="small muted">${esc(w)}</span></span></a><button class="sos-copy" data-act="copy" data-v="${esc(n)}" aria-label="Copy ${esc(n)}">${svg("copy")}</button></div>`).join("")}</div>` : `<div class="small muted">No numbers saved for ${esc(ccName(p.cc))}</div>`}</div>`; }).join("");
}

/* ---------- examples ---------- */
function buildExamples(s){
  const t = today(), d = n => addDays(t,n), mon = addDays(t, -dowIdx(t));
  const id = uidGen;
  Object.assign(s.settings,{city:"Madrid",country:"Spain",school:"IE University",start:addDays(t,-40),end:addDays(t,110),home:"SGD",local:"EUR",homeCity:"Singapore",homeCountry:"Singapore",myName:"Alex",budget:1900,setupDone:true});
  const tripA = id(), tripB = id(), tripC = id();
  s.trips = [{id:tripA,name:"Barcelona weekend",dest:"Barcelona",start:d(9),end:d(11),budget:350,note:"AVE train is about 2.5 h; compare with flights"},{id:tripB,name:"Toledo day trip",dest:"Toledo",start:d(-12),end:d(-12),budget:90},{id:tripC,name:"Lisbon over the long weekend",dest:"Lisbon, Portugal",start:d(30),end:d(33),budget:450}];
  s.plans = [{id:id(),tripId:tripA,date:d(9),time:"18:00",title:"Check in, walk the Gothic Quarter",place:"Barri Gòtic"},{id:id(),tripId:tripA,date:d(10),time:"10:00",title:"Sagrada Família",place:"Book tickets ahead"},{id:id(),tripId:tripA,date:d(10),time:"20:30",title:"Tapas with the exchange group",place:"El Born"},{id:id(),tripId:tripC,date:d(31),time:"11:00",title:"Belém and pastéis",place:"Belém"}];
  s.flights = [{id:id(),from:"MAD",to:"BCN",dep:d(9)+"T15:10",arr:d(9)+"T16:25",airline:"Vueling",num:"VY 1003",ref:"XK7P2M",status:"booked",price:39,cur:"EUR",note:"Cabin bag only"},{id:id(),from:"BCN",to:"MAD",dep:d(11)+"T20:40",arr:d(11)+"T21:55",airline:"Iberia Express",num:"I2 3725",ref:"IB4QT9",status:"booked",price:52,cur:"EUR"},{id:id(),from:"MAD",to:"LIS",dep:d(30)+"T08:05",arr:d(30)+"T08:25",airline:"TAP",num:"",status:"watching",price:70,cur:"EUR",note:"Fares change often, check again"},{id:id(),from:"MAD",to:"SIN",dep:addDays(t,111)+"T12:00",arr:addDays(t,112)+"T09:00",airline:"",num:"",status:"idea",price:900,cur:"SGD",note:"Going home"}];
  s.stays = [{id:id(),name:"Student flat in Chamberí",kind:"Student housing",status:"booked",checkin:addDays(t,-41),checkout:addDays(t,110),address:"Example address, Madrid",price:3250,cur:"EUR",paid:false,note:"Rent paid monthly"},{id:id(),name:"Hostel near Plaça Catalunya",kind:"Hostel",status:"booked",checkin:d(9),checkout:d(11),address:"Barcelona",ref:"HW-55120",price:64,cur:"EUR",paid:true},{id:id(),name:"Alfama guesthouse",kind:"Airbnb",status:"idea",checkin:d(30),checkout:d(33),address:"Lisbon",price:180,cur:"EUR",paid:false}];
  s.classes = [{id:id(),code:"BUS2201",name:"Strategic Management",day:"0",kind:"Lecture",start:"10:00",end:"11:20",room:"IE Tower 12.03",ects:6},{id:id(),code:"BUS2201",name:"Strategic Management",day:"2",kind:"Lecture",start:"10:00",end:"11:20",room:"IE Tower 12.03",ects:6},{id:id(),code:"SPA101",name:"Spanish for beginners",day:"1",kind:"Seminar",start:"16:30",end:"18:00",room:"María de Molina",ects:3},{id:id(),code:"MKT3300",name:"Digital Marketing",day:"3",kind:"Lecture",start:"11:40",end:"13:00",room:"IE Tower 18.01",ects:6},{id:id(),code:"FIN2100",name:"Corporate Finance",day:"4",kind:"Lecture",start:"13:20",end:"14:40",room:"IE Tower 9.05",ects:6}];
  s.deadlines = [{id:id(),title:"Case study write-up",kind:"Assignment",course:"BUS2201",due:d(2),done:false},{id:id(),title:"Group presentation",kind:"Assignment",course:"MKT3300",due:d(16),done:false},{id:id(),title:"TIE fingerprint appointment",kind:"Visa / permit",due:d(5),done:false},{id:id(),title:"Corporate Finance final",kind:"Exam",course:"FIN2100",due:d(70),done:false},{id:id(),title:"Register address (empadronamiento)",kind:"Admin",due:d(-30),done:true}];
  const cats = [["Groceries","Mercadona",38,"EUR",""],["Food","Menú del día",13.5,"EUR",""],["Transport","Monthly transport pass",20,"EUR",""],["Fun","Real Madrid tickets",180,"EUR","Ana, Lucas"],["Food","Churros at San Ginés",6,"EUR",""],["Phone & bills","SIM top-up",15,"EUR",""],["Groceries","Lidl",42,"EUR",""],["School","Textbook",35,"EUR",""],["Food","Tapas night",96,"EUR","Ana, Lucas, Mei"]];
  s.expenses = cats.map((c,i)=>({id:id(),date:d(-(i*2)),cat:c[0],note:c[1],amount:c[2],cur:c[3],splitWith:c[4],paidBy:i===3?"Ana":"me",tripId:""}));
  const pw = ["Revolut","Cash","Revolut","Card","Cash","Revolut","Wise","Card","Revolut"];
  s.expenses.forEach((e,i)=>{ e.paidWith = pw[i]; e.fx = s.settings.rates[e.cur]||1; e.createdAt = Date.now()-i; });
  const rentDay = addDays(t, -(Number(t.slice(8,10))-1));
  s.expenses.push({id:id(),date:rentDay,cat:"Accommodation",note:"Rent",amount:650,cur:"EUR",paidBy:"me",splitWith:"",tripId:"",paidWith:"Wise",recurId:"ex-rent",fx:s.settings.rates.EUR,kind:"living"});
  s.expenses.push({id:id(),date:addDays(s.settings.start,-20),cat:"Travel",note:"Flight to Madrid",amount:1180,cur:"SGD",paidBy:"me",splitWith:"",tripId:"",fx:1});
  s.expenses.push({id:id(),date:addDays(s.settings.start,-30),cat:"School",note:"Visa and insurance",amount:510,cur:"SGD",paidBy:"me",splitWith:"",tripId:"",fx:1});
  const nextOn = day => { const x = rentDay.slice(0,8)+pad(day); return x > t ? x : addMonth(x, day); };
  s.recurring = [{id:"ex-rent",note:"Rent",amount:650,cur:"EUR",cat:"Accommodation",next:nextOn(1),day:1,paidWith:"Wise"},{id:id(),note:"Phone",amount:15,cur:"EUR",cat:"Phone & bills",next:nextOn(5),day:5,paidWith:"Card"},{id:id(),note:"Gym",amount:30,cur:"EUR",cat:"Fun",next:nextOn(20),day:20,paidWith:"Revolut"}];
  s.income = [{id:id(),note:"Savings",amount:9000,cur:"SGD",monthly:false},{id:id(),note:"From home",amount:500,cur:"SGD",monthly:true}];
  s.owed = [{id:id(),note:"Flat deposit",amount:650,cur:"EUR",due:addDays(s.settings.end,14),received:false}];
  s.settings.limits = {Food:250,Fun:120,Shopping:80}; s.settings.limitsCur = "EUR";
  s.expenses.push({id:id(),date:d(-12),cat:"Travel",note:"Train + cathedral",amount:28,cur:"EUR",paidBy:"me",splitWith:"",tripId:tripB});
  s.wallet = [{id:id(),name:"Passport",number:"K1234567X",expiry:addDays(t,900),note:"Original in the flat"},{id:id(),name:"Student visa",number:"Example only",expiry:addDays(t,140)},{id:id(),name:"NIE / TIE card",number:"Y0000000X",expiry:addDays(t,120)},{id:id(),name:"Travel insurance",number:"POL-000123",expiry:addDays(t,45),note:"24h hotline in Emergency info"},{id:id(),name:"IE student ID",number:"S-998877",expiry:addDays(t,120)}];
  const plA = id(), plB = id(), plC = id();
  s.packlists = [{id:plA,name:"Before departure",tripId:""},{id:plB,name:"Going home",tripId:""},{id:plC,name:"Barcelona weekend",tripId:tripA}];
  s.packing = [["Passport + visa",plA,true],["Plug adapter (Type C/F)",plA,true],["Light jacket",plA,false],["Insurance details",plA,true],["Toothbrush",plC,false],["Power bank",plC,false],["Deregister address",plB,false]].map(([text,listId,done])=>({id:id(),text,listId,done}));
  s.contacts = EMERGENCY_STARTER.map(([label,value,note])=>({id:id(),label,value,note}));
  s.places = [{id:id(),name:"Mercado de San Miguel",kind:"Food",city:"Madrid",visited:true,note:"Pricey but fun"},{id:id(),name:"Biblioteca Nacional",kind:"Study spot",city:"Madrid",visited:false},{id:id(),name:"Templo de Debod at sunset",kind:"Sight",city:"Madrid",visited:false},{id:id(),name:"Retiro Park",kind:"Sight",city:"Madrid",visited:true}];
  s.addresses = [{id:id(),name:"My flat",kind:"Residence",address:"Calle Ejemplo 12, 28004 Madrid",note:"Example only, door code 0000"},{id:id(),name:"School",kind:"University",address:"Avenida de Prueba 5, 28006 Madrid",note:""}];
  s.journal = [{id:id(),date:d(-12),title:"Toledo in a day",text:"Early train, got lost in the old town, best marzipan of my life"}];
}
// Old versions wrote examples into the real account; this removes them (Settings shows the row only while that flag is set)
function clearOldExamples(){ S = blank(); ui.openTrip=null; ui.more=null; save(...SECTIONS); }
const SPAIN_ADMIN = [["Get your NIE and book the TIE fingerprint appointment (cita previa)","Visa / permit",14],["Register your address (empadronamiento)","Admin",21],["Get the youth transport pass (Abono Joven)","Admin",10],["Get a Spanish SIM","Admin",3],["Confirm course registration with IE","Admin",7],["Check visa / TIE expiry before travelling outside Schengen","Visa / permit",30]];
const EMERGENCY_STARTER = [["Emergency (EU-wide)","112","Ambulance, fire, police"],["Policía Nacional","091","Report theft or lost passport"],["Your embassy","Add number","Your country's embassy or consulate where you study"],["Travel insurance 24h hotline","Add number",""],["IE University international office","Add contact",""]];
const STARTER = [["Passport","Before departure"],["Visa / residence permit papers","Before departure"],["Admission letter","Before departure"],["Travel insurance details","Before departure"],["Plug adapter (Type C/F)","Before departure"],["Prescriptions + meds","Before departure"],["Bank card + backup card","Before departure"],["Phone charger + power bank","Weekend trip"],["ID","Weekend trip"],["Toiletries","Weekend trip"],["Deregister address","Going home"],["Close local bank account","Going home"],["Transcript request","Going home"]];

/* ---------- export / import ---------- */
// Importing adds what's missing and never removes anything, so an old backup can't erase newer
// changes on this phone or in the account. Items already here keep their current version.
function importBackup(d){
  if (S.settings.hasExamples){ S = blank(); }
  let n = 0;
  SECTIONS.slice(1).forEach(k=>{ if (!Array.isArray(d[k])) return; const have = new Set((S[k]||[]).map(x=>x.id));
    d[k].forEach(it=>{ if (it && it.id && !have.has(it.id)){ S[k].push(it); have.add(it.id); n++; } }); });
  const keep = S.settings; S.settings = Object.assign(JSON.parse(JSON.stringify(DEFAULT_SETTINGS)), withLegacy(d.settings||{}), keep.hasExamples?{}:keep, {hasExamples:false});
  if (!S.settings.rates) S.settings.rates = Object.assign({},DEFAULT_RATES_SGD);
  return n;
}
async function exportData(){
  // The Sheets secret opens the linked sheets, so it never goes into a file that might be shared.
  const data = Object.assign({}, S, {settings:Object.assign({}, S.settings)}); delete data.settings.gsync;
  const json = JSON.stringify({app:"exchange-companion",version:1,exportedAt:new Date().toISOString(),data},null,2);
  const name = "oneexchange-backup-"+today()+".json", msg = document.getElementById("ioMsg");
  try {
    const file = new File([json], name, {type:"application/json"});
    if (navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:"OneExchange backup"}); if (msg) msg.textContent = "Backup shared"; return; }
  } catch(e){ if (e && e.name==="AbortError") return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([json],{type:"application/json"})); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 4000); if (msg) msg.textContent = "Backup downloaded";
}
document.getElementById("receiptFile").addEventListener("change", ev=>onReceipt(ev.target.files[0]));
document.getElementById("packFile").addEventListener("change", ev=>{ onPackPhoto(ev.target.files[0]); ev.target.value = ""; });
document.getElementById("outlineFile").addEventListener("change", ev=>{ onOutlineFile(ev.target.files[0]); ev.target.value = ""; });
document.getElementById("icsFile").addEventListener("change", ev=>{ const f = ev.target.files[0]; ev.target.value = ""; if (f) f.text().then(icsLoaded, ()=>icsLoaded("")); });
document.getElementById("importFile").addEventListener("change", ev=>{
  const f = ev.target.files[0]; if (!f) return; const r = new FileReader();
  r.onload = () => { try { const j = JSON.parse(r.result); if (!j || !j.data || !j.data.settings) throw 0; const n = importBackup(j.data); save(...SECTIONS); toast(n ? `Added ${n} item${n>1?"s":""} from the backup` : "Everything in that backup is already here"); } catch(e){ const m = document.getElementById("ioMsg"); if (m) m.textContent = "That file isn't a OneExchange backup"; } ev.target.value = ""; };
  r.readAsText(f);
});

/* ---------- IE University 2026–27 academic calendar (Madrid campus) ---------- */
const IE_CAL = [
  {d:"2026-08-31",t:"Start of classes",k:"term"},
  {d:"2026-10-12",t:"Spanish holiday",k:"hol"},
  {d:"2026-11-02",t:"Spanish holiday",k:"hol"},
  {d:"2026-11-09",t:"Madrid holiday",k:"hol"},
  {d:"2026-12-07",t:"Spanish holiday",k:"hol"},
  {d:"2026-12-08",t:"Spanish holiday",k:"hol"},
  {d:"2026-12-18",t:"End of classes",k:"term"},
  {d:"2026-12-19",e:"2027-01-10",t:"Winter break",k:"break"},
  {d:"2026-12-25",t:"Spanish holiday",k:"hol"},
  {d:"2027-01-01",t:"Spanish holiday",k:"hol"},
  {d:"2027-01-06",t:"Spanish holiday",k:"hol"},
  {d:"2027-01-11",t:"Start of classes",k:"term"},
  {d:"2027-03-19",t:"End of classes",k:"term"},
  {d:"2027-03-20",e:"2027-03-29",t:"Spring break",k:"break"},
  {d:"2027-03-25",t:"Spanish holiday",k:"hol"},
  {d:"2027-03-26",t:"Spanish holiday",k:"hol"},
  {d:"2027-03-30",t:"Start of classes",k:"term"},
  {d:"2027-05-01",t:"Spanish holiday",k:"hol"},
  {d:"2027-05-03",t:"Madrid holiday",k:"hol"},
  {d:"2027-05-07",t:"End of classes (3rd to 5th year)",k:"term"},
  {d:"2027-05-15",t:"Madrid holiday",k:"hol"},
  {d:"2027-05-21",t:"End of classes (1st and 2nd year)",k:"term"},
  {d:"2027-05-28",t:"End of classes (BAS)",k:"term"},
  {d:"2027-05-31",e:"2027-06-30",t:"Retake period",k:"exam"}
];
const SEMESTERS = [["Fall","2026-08-31","2026-12-18"],["Spring","2027-01-11","2027-05-28"],["Full year","2026-08-31","2027-05-28"]];
// Free stretches for travel: breaks, and holidays joined to weekends (3+ days off in a row).
function freeBlocks(){
  const off = new Set(); const inBreak = new Set();
  IE_CAL.filter(c=>c.k==="break").forEach(c=>{ for (let x=c.d; x<=c.e; x=addDays(x,1)){ off.add(x); inBreak.add(x); } });
  IE_CAL.filter(c=>c.k==="hol").forEach(c=>off.add(c.d));
  const isOff = x => off.has(x) || dowIdx(x)>=5;
  const seen = new Set(), out = [];
  const seeds = IE_CAL.filter(c=>c.k==="hol"||c.k==="break").map(c=>c.d);
  seeds.forEach(s=>{ if (seen.has(s)) return; let a = s, b = s;
    while (isOff(addDays(a,-1))) a = addDays(a,-1);
    while (isOff(addDays(b,1))) b = addDays(b,1);
    for (let x=a; x<=b; x=addDays(x,1)) seen.add(x);
    const n = daysBetween(a,b)+1; if (n<3) return;
    const brk = IE_CAL.find(c=>c.k==="break" && c.d<=b && c.e>=a);
    const hols = IE_CAL.filter(c=>c.k==="hol" && c.d>=a && c.d<=b);
    out.push({a,b,n,label: brk ? brk.t : (n>=4?"Long weekend (bridge)":"Long weekend"), why: brk?"":hols.map(h=>h.t+" "+fmtD(h.d)).join(", ")});
  });
  return out.sort((x,y)=>x.a.localeCompare(y.a));
}
function calRow(c){
  const kind = c.k==="hol"?"Holiday":c.k==="break"?"Break":c.k==="exam"?"Retakes":"Classes";
  return `<div class="item static">${itile(kind)}<div class="main"><div class="t">${esc(c.t)}</div><div class="s">${fmtDW(c.d)}${c.e?" – "+fmtDW(c.e):""}</div></div><div class="r small muted">${c.d>=today()?rel(c.d):""}</div></div>`;
}
function freeList(limit){
  const t = today(), st = S.settings; const bl = freeBlocks().filter(b=>b.b>=t && (!st.start || b.b>=st.start) && (!st.end || b.a<=st.end) && !examClash(b.a, addDays(b.b,-1))).slice(0,limit||99);
  if (!bl.length) return `<div class="empty">No more holidays or breaks in the IE calendar</div>`;
  return `<div class="list">${bl.map(b=>`<div class="item static"><div class="main"><div class="t">${esc(b.label)} <span class="tag good">${b.n} days off</span></div><div class="s">${fmtDW(b.a)} – ${fmtDW(b.b)}${b.why?", "+esc(b.why):""}</div></div><button class="btn sm" data-act="add" data-sec="trips" data-date="${esc(b.a)}" data-end="${esc(b.b)}">Plan trip</button></div>`).join("")}</div>`;
}

/* ---------- shared trips (visible to everyone the page is shared with) ---------- */
const SH = {status:"off", trips:[], exp:{}, plans:{}, ideas:{}, routes:{}, busy:{}, subs:{}, open:null, seg:"plan", canWrite:true};
function startShared(){
  SH.status = "loading";
  try {
    if (SH.unsub) SH.unsub();
    SH.unsub = db.collection("shared").where("memberUids","array-contains",uid).onSnapshot(snap=>{
      SH.trips = snap.docs.filter(d=>d.exists).map(d=>Object.assign({}, d.data(), {id:d.id}));
      const ids = new Set(SH.trips.map(t=>t.id));
      SH.trips.forEach(t=>{ if (SH.subs[t.id]) return; const ref = db.collection("shared").doc(t.id);
        SH.subs[t.id] = [
          ref.collection("expenses").onSnapshot(s=>{ SH.exp[t.id] = s.docs.filter(d=>d.exists).map(d=>Object.assign({}, d.data(), {id:d.id})); render(); runChecks(); }, ()=>{}),
          ref.collection("plans").onSnapshot(s=>{ SH.plans[t.id] = s.docs.filter(d=>d.exists).map(d=>Object.assign({}, d.data(), {id:d.id})); render(); }, ()=>{}),
          ref.collection("ideas").onSnapshot(s=>{ SH.ideas[t.id] = s.docs.filter(d=>d.exists).map(d=>Object.assign({}, d.data(), {id:d.id})); render(); }, ()=>{}),
          ref.collection("routes").onSnapshot(s=>{ SH.routes[t.id] = Object.fromEntries(s.docs.filter(d=>d.exists).map(d=>[d.id, d.data()])); render(); }, ()=>{}),
          ref.collection("busy").onSnapshot(s=>{ SH.busy[t.id] = Object.fromEntries(s.docs.filter(d=>d.exists).map(d=>[d.id, d.data()])); render(); shSoon(); }, ()=>{})
        ]; });
      Object.keys(SH.subs).forEach(id=>{ if (!ids.has(id)){ SH.subs[id].forEach(u=>u()); delete SH.subs[id]; delete SH.exp[id]; delete SH.plans[id]; delete SH.ideas[id]; delete SH.routes[id]; delete SH.busy[id]; } });
      SH.status = "ready"; render(); shSoon();
    }, e=>{ SH.status = "error"; SH.err = e && e.code; render(); });
  } catch(e){ SH.status = "error"; render(); }
}
const myName = () => (S.settings.myName||"").trim();
const sameName = (a,b) => String(a||"").trim().toLowerCase() === String(b||"").trim().toLowerCase();
function shTrip(id){ return SH.trips.find(t=>t.id===id); }
// Net balance per member in the trip's currency: positive = is owed money.
// Each person's part of a shared bill in the group's currency: equal, or by the weights on the bill
// (exact amounts, shares and percentages are all stored as weights).
function shParts(e, members){
  const a = Number(e.tripAmt)||0, w = e.shares && typeof e.shares==="object" ? Object.entries(e.shares).filter(([,x])=>Number(x)>0) : [];
  if (w.length){ const tot = w.reduce((s,[,x])=>s+Number(x),0); return Object.fromEntries(w.map(([n,x])=>[n, a*Number(x)/tot])); }
  const sp = (e.split&&e.split.length) ? e.split : members; return Object.fromEntries(sp.map(n=>[n, sp.length ? a/sp.length : 0]));
}
const splitLabel = (e, members) => { const n = Object.keys(shParts(e, members)).length; return e.splitMode==="exact" ? "exact amounts" : e.splitMode==="shares" ? "by shares" : e.splitMode==="percent" ? "by percentage" : `split ${n} way${n===1?"":"s"}`; };
const groupKind = g => (g && g.kind) || "trip";
function shBalances(tid){
  const bal = {}; const tr = shTrip(tid); (tr.members||[]).forEach(m=>bal[m]=0);
  (SH.exp[tid]||[]).forEach(e=>{
    const amt = Number(e.tripAmt)||0;
    if (e.transfer){ bal[e.from]=(bal[e.from]||0)+amt; bal[e.to]=(bal[e.to]||0)-amt; return; }
    bal[e.paidBy]=(bal[e.paidBy]||0)+amt; Object.entries(shParts(e, tr.members||[])).forEach(([m,v])=>bal[m]=(bal[m]||0)-v);
  });
  return bal;
}
function shSettle(bal){
  const cr = Object.entries(bal).filter(([,v])=>v>0.005).map(([n,v])=>({n,v})).sort((a,b)=>b.v-a.v);
  const db_ = Object.entries(bal).filter(([,v])=>v<-0.005).map(([n,v])=>({n,v:-v})).sort((a,b)=>b.v-a.v);
  const out = []; let i=0,j=0;
  while (i<db_.length && j<cr.length){ const x = Math.min(db_[i].v, cr[j].v); out.push({from:db_[i].n,to:cr[j].n,amt:x}); db_[i].v-=x; cr[j].v-=x; if (db_[i].v<0.005) i++; if (cr[j].v<0.005) j++; }
  return out;
}
// My share of shared-trip spending, in home currency, for the personal budget.
function sharedMine(month){
  const me = myName(); if (!me) return [];
  const out = [];
  SH.trips.forEach(tr=>{ (SH.exp[tr.id]||[]).forEach(e=>{ if (e.transfer || (month && (e.date||"").slice(0,7)!==month)) return;
    const parts = shParts(e, tr.members||[]), mine = Object.keys(parts).find(m=>sameName(m,me)); if (!mine) return;
    out.push({date:e.date, cat:e.cat, share:parts[mine]*rate(tr.cur||"EUR")}); }); });
  return out;
}
function friendsView(){
  if (SH.status==="unconfigured") return `<div class="card stack"><h3>Sharing isn't switched on yet</h3><div class="small">Shared trips need a free online database<br>The setup steps are in the README that comes with the app</div></div>`;
  if (SH.status==="offline") return `<div class="empty">You're offline, so shared trips can't load<br>Everything else still works</div>`;
  if (SH.status!=="ready") return SH.status==="error" ? `<div class="empty">Shared trips couldn't load<br>Reload the page to try again</div>` : `<div class="empty">Loading shared trips…</div>`;
  if (SH.open && shTrip(SH.open)) return sharedDetail(SH.open);
  if (SH.open && SH.waitUntil > Date.now()) return `<div class="empty">Creating the trip…</div>`;
  SH.open = null;
  const t = today(); const trips = SH.trips.filter(g=>groupKind(g)==="trip").slice().sort((a,b)=>(a.start||"").localeCompare(b.start||""));
  const row = tr => { const me = myName(); const bal = me ? shBalances(tr.id)[(tr.members||[]).find(m=>sameName(m,me))] : null; const n = (SH.exp[tr.id]||[]).filter(e=>!e.transfer).length;
    return `<button class="item" data-act="shOpen" data-id="${esc(tr.id)}"><div class="main"><div class="t">${esc(tr.name)}</div><div class="s">${esc(tr.dest||"")}, ${fmtD(tr.start)} – ${fmtD(tr.end)}, ${(tr.members||[]).map(esc).join(", ")}</div></div><div class="r small num">${bal!=null&&Math.abs(bal)>0.005?`<span style="color:${bal>0?"var(--good)":"var(--bad)"}">${bal>0?"owed ":"you owe "}${money(Math.abs(bal),tr.cur)}</span>`:`<span class="muted">${n} expense${n===1?"":"s"}</span>`}</div></button>`; };
  const up = trips.filter(x=>(x.end||"")>=t), past = trips.filter(x=>(x.end||"")<t);
  return `${myName()?"":`<div class="banner"><span>Add the name your friends know you by, so the app can tell which share is yours</span><button class="btn sm" data-act="settings">Set my name</button></div>`}
    <button class="btn primary" data-act="add" data-sec="sharedTrips">Start a shared trip</button>
    <section class="stack"><h2>Shared trips</h2>${up.length?`<div class="list">${up.map(row).join("")}</div>`:`<div class="empty">No shared trips yet. Start one, add your friends' names, and everyone can add plans and expenses.</div>`}</section>
    ${past.length?`<section class="stack"><h2>Past</h2><div class="list">${past.reverse().map(row).join("")}</div></section>`:""}
    <details class="card"><summary style="cursor:pointer;font-weight:500">How to add friends</summary><div class="small stack" style="margin-top:8px">
      <div>Open a trip and tap <b>Invite friends</b>, then send the link<br>Friends sign in with Google on any phone and join the trip</div>
      <div>Friends see only the trips they're in<br>Your own budget, documents, timetable and notes stay private to your account</div>
      <div class="muted">Invite links work for 14 days<br>The trip owner can turn them off at any time</div></div></details>`;
}
/* ---------- trip money: summary, balances, settlements, line items ---------- */
const CAT_TILE = {Accommodation:["bed","sand"], Rent:["bed","sand"], Food:["food","rose"], Groceries:["cart","teal"], Transport:["bus","blue"], Travel:["plane","blue"], School:["book","sand"], Fun:["star","rose"], Shopping:["shop","sand"], "Phone & bills":["phone","teal"], Other:["wallet","sand"]};
const catTile = c => { const [ic, col] = CAT_TILE[c] || CAT_TILE.Other; return tile(ic, col, c||"Other"); };
const byRecent = (a,b) => (b.date||"").localeCompare(a.date||"") || (b.createdAt||0)-(a.createdAt||0);
function catBars(by, cur){
  const rows = Object.entries(by).filter(([,v])=>v>0.005).sort((a,b)=>b[1]-a[1]); const max = rows.length ? rows[0][1] : 1;
  return rows.length ? `<div class="stack" style="gap:8px">${rows.map(([c,v])=>`<div class="cat-row"><span>${esc(c)}</span><div class="meter"><i style="width:${v/max*100}%;background:${CAT_COLORS[c]||"var(--accent)"}"></i></div><span class="num">${cash(v,cur,0)}</span></div>`).join("")}</div>` : "";
}
function balHero(v, cur){
  return `<div class="bal-hero"><div class="label">${Math.abs(v)<0.005?"Your balance":v>0?"You get back":"You owe"}</div><div class="v num">${Math.abs(v)<0.005?"All square":cash(Math.abs(v),cur)}</div></div>`;
}
// line items, grouped by day, newest day first and newest entry first within a day
function dayLines(list, line){
  let last = null, out = "";
  list.forEach(e=>{ if (e.date!==last){ out += `<div class="daygroup">${fmtDW(e.date)}</div>`; last = e.date; } out += line(e); });
  return out;
}
function shMoney(id){
  const tr = shTrip(id), cur = tr.cur||"EUR", members = tr.members||[], meN = members.find(m=>sameName(m,myName()));
  const all = SH.exp[id]||[], exp = all.filter(e=>!e.transfer).sort(byRecent), tx = all.filter(e=>e.transfer).sort(byRecent);
  const cats = {}; let total = 0, myShare = 0, myPaid = 0;
  exp.forEach(e=>{ const a = Number(e.tripAmt)||0, parts = shParts(e, members); total += a; cats[e.cat||"Other"] = (cats[e.cat||"Other"]||0)+a;
    if (meN){ myShare += parts[meN]||0; if (e.paidBy===meN) myPaid += a; } });
  const bal = shBalances(id), plan = shSettle(bal);
  const payRow = p => `<div class="item static"><div class="main"><div class="t">${meN&&p.from===meN?"You pay "+esc(p.to):meN&&p.to===meN?esc(p.from)+" pays you":esc(p.from)+" pays "+esc(p.to)}</div></div><div class="r num" style="font-weight:500">${cash(p.amt,cur)}</div><button class="btn sm" data-act="shPaid" data-from="${esc(p.from)}" data-to="${esc(p.to)}" data-amt="${esc(p.amt)}">Mark paid</button></div>`;
  const mine = plan.filter(p=>meN && p.from===meN), theirs = plan.filter(p=>meN && p.to===meN), rest = plan.filter(p=>!mine.includes(p) && !theirs.includes(p));
  const summary = `<section class="stack"><h2>Expenses</h2><div class="card stack">
    <div class="sum-grid"><div><div class="label">${groupKind(tr)==="trip"?"Trip total":"Total"}</div><div class="v">${cash(total,cur)}</div></div><div><div class="label">Per person</div><div class="v">${cash(members.length?total/members.length:0,cur)}</div></div>
    ${meN?`<div><div class="label">Your share</div><div class="v">${cash(myShare,cur)}</div></div><div><div class="label">You paid</div><div class="v">${cash(myPaid,cur)}</div></div>`:""}</div>
    ${catBars(cats,cur)}</div></section>`;
  const balances = `<section class="stack"><h2>Balances</h2>${meN?balHero(bal[meN]||0,cur):""}
    ${mine.length?`<div class="subhead">You need to pay</div><div class="list">${mine.map(payRow).join("")}</div>`:""}
    ${theirs.length?`<div class="subhead">Paying you back</div><div class="list">${theirs.map(payRow).join("")}</div>`:""}
    ${rest.length?`<div class="subhead">${meN?"Between the others":"Fewest payments to settle up"}</div><div class="list">${rest.map(payRow).join("")}</div>`:""}
    ${plan.length?"":`<div class="empty">Everyone is square</div>`}
    <details class="card"><summary style="cursor:pointer;font-weight:500">Everyone's balance</summary><div class="list" style="margin-top:8px">${Object.entries(bal).map(([n,v])=>`<div class="item static"><div class="main"><div class="t">${esc(n)}${meN===n?' <span class="tag accent">You</span>':""}</div></div><div class="r num" style="font-weight:500;color:${v>0.005?"var(--good)":v<-0.005?"var(--bad)":"var(--muted)"}">${Math.abs(v)<0.005?"square":(v>0?"gets back ":"owes ")+cash(Math.abs(v),cur)}</div></div>`).join("")}</div></details></section>`;
  const settles = `<section class="stack"><h2>Settlements</h2>${tx.length?`<div class="list">${tx.map(e=>`<div class="item static">${tile("check","teal","Paid")}<div class="main"><div class="t">${esc(e.from)} paid ${esc(e.to)}</div><div class="s">${fmtDW(e.date)}${e.by?", marked by "+esc(e.by):""}</div></div><div class="r num">${cash(e.tripAmt,cur)}</div><button class="btn ghost sm" data-act="shUndo" data-id="${esc(e.id)}">${ui.undoArm===e.id?"Tap to undo":"Undo"}</button></div>`).join("")}</div>`:`<div class="empty">No paybacks yet</div>`}</section>`;
  const lines = `<section class="stack"><h2>All expenses</h2>
    ${exp.length?`<div class="list">${dayLines(exp, e=>{ const share = meN ? (shParts(e, members)[meN]||0) : 0;
      return `<button class="item" data-act="shEdit" data-sec="sharedExp" data-id="${esc(e.id)}">${catTile(e.cat)}<div class="main"><div class="t">${esc(e.note||e.cat)}</div><div class="s">${esc(meN===e.paidBy?"You":e.paidBy)} paid, ${esc(splitLabel(e, members))}${share?", your share "+cash(share,cur):""}</div></div><div class="r num" style="font-weight:500">${cash(e.amount,e.cur)}${e.cur!==cur?`<div class="small muted">${cash(e.tripAmt,cur)}</div>`:""}</div></button>`; })}</div>`
    :`<div class="empty">No shared expenses yet</div>`}</section>`;
  return summary + balances + settles + lines;
}
// Money for a personal trip: expenses tagged with the trip, split with friends by name.
function tripMoney(id){
  const tr = S.trips.find(x=>x.id===id), home = H();
  const ex = S.expenses.filter(e=>e.tripId===id), items = ex.filter(e=>!e.settle).sort(byRecent), settles = ex.filter(e=>e.settle).sort(byRecent);
  const fl = S.flights.filter(f=>f.dep.slice(0,10)>=tr.start && f.dep.slice(0,10)<=tr.end), st = S.stays.filter(s=>s.checkin<=tr.end && s.checkout>=tr.start);
  const cats = {}; let mine = 0, paid = 0, booked = 0;
  items.forEach(e=>{ const sh = myShare(e); mine += sh; cats[e.cat||"Other"] = (cats[e.cat||"Other"]||0)+sh; if (isMe(e.paidBy)) paid += toHome(e.amount,e.cur); });
  fl.forEach(f=>{ const v = toHome(f.price,f.cur); booked += v; cats["Flights (booked)"] = (cats["Flights (booked)"]||0)+v; });
  st.forEach(x=>{ const v = stayCost(x,tr); if (!v) return; booked += v; cats["Stays (booked)"] = (cats["Stays (booked)"]||0)+v; });
  const bal = balancesOf(ex);
  const rows = Object.entries(bal).filter(([,v])=>Math.abs(v)>0.005), net = rows.reduce((s,[,v])=>s+v,0);
  const bRow = ([n,v]) => `<div class="item static"><div class="main"><div class="t">${v>0?esc(n)+" owes you":"You owe "+esc(n)}</div></div><div class="r num" style="font-weight:500;color:${v>0?"var(--good)":"var(--bad)"}">${money(Math.abs(v))}</div><button class="btn sm" data-act="settle" data-n="${esc(n)}" data-v="${esc(v)}" data-trip="${esc(id)}">Settle</button></div>`;
  const toMe = rows.filter(([,v])=>v>0), fromMe = rows.filter(([,v])=>v<0);
  return `<section class="stack"><h2>Expenses</h2><div class="card stack">
      <div class="sum-grid"><div><div class="label">Your cost so far</div><div class="v">${money(mine+booked,null,0)}</div>${tr.budget?`<div class="small muted num">of ${money(tr.budget,null,0)} budget</div>`:""}</div><div><div class="label">Booked ahead</div><div class="v">${money(booked,null,0)}</div></div>
      <div><div class="label">Spent there</div><div class="v">${money(mine,null,0)}</div></div><div><div class="label">You paid out</div><div class="v">${money(paid,null,0)}</div></div></div>
      ${tr.budget?`<div class="meter${mine+booked>tr.budget?" over":""}"><i style="width:${Math.min(100,(mine+booked)/tr.budget*100)}%"></i></div>`:""}
      ${catBars(cats)}</div></section>
    <section class="stack"><h2>Balances</h2>${rows.length?balHero(net):""}
      ${fromMe.length?`<div class="subhead">You need to pay</div><div class="list">${fromMe.map(bRow).join("")}</div>`:""}
      ${toMe.length?`<div class="subhead">Owed to you</div><div class="list">${toMe.map(bRow).join("")}</div>`:""}
      ${rows.length?"":`<div class="empty">All square</div>`}</section>
    ${settles.length?`<section class="stack"><h2>Settlements</h2><div class="list">${settles.map(e=>`<div class="item static">${tile("check","teal","Paid")}<div class="main"><div class="t">${e.delta>0?esc(e.person)+" paid you":"You paid "+esc(e.person)}</div><div class="s">${fmtDW(e.date)}</div></div><div class="r num">${money(e.amount,e.cur)}</div><button class="btn ghost sm" data-act="undoSettle" data-id="${esc(e.id)}">${ui.undoArm===e.id?"Tap to undo":"Undo"}</button></div>`).join("")}</div></section>`:""}
    <section class="stack"><h2>All expenses</h2>
      ${items.length?`<div class="list">${dayLines(items, e=>{ const others = Object.keys(partsOf(e)).filter(n=>n!=="me");
        const sub = [e.cat, others.length?splitText(e):"", !isMe(e.paidBy)?`${e.paidBy} paid`:"", others.length?"your share "+money(myShare(e)):e.cur!==home?money(toHome(e.amount,e.cur)):""].filter(Boolean).join(", ");
        return `<button class="item" data-act="edit" data-sec="expenses" data-id="${esc(e.id)}">${catTile(e.cat)}<div class="main"><div class="t">${esc(e.note||e.cat)}</div><div class="s">${esc(sub)}</div></div><div class="r num" style="font-weight:500">${money(e.amount,e.cur)}</div></button>`; })}</div>`
      :`<div class="empty">Nothing spent yet</div>`}</section>`;
}

/* ---------- trip places (and pasting a list from Wanderlog) ---------- */
const PLACE_KINDS = [["Sight","sight"],["Food","food"],["Café","cafe"],["Nightlife","night"],["Shop","shop"],["Nature","nature"],["Museum","museum"],["Study spot","study"],["Campus","campus"],["Other","pin"]];
const kindName = k => (PLACE_KINDS.find(x=>x[0]===k)||PLACE_KINDS[PLACE_KINDS.length-1])[1];
const mapsQ = p => "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent([p.name,p.address||p.city].filter(Boolean).join(", "));
function tripPlaces(id){
  const ps = S.places.filter(p=>p.tripId===id);
  const sched = new Set(S.plans.filter(p=>p.tripId===id && p.placeId).map(p=>p.placeId));
  const row = p => `<div class="item${p.visited?" done":""}" style="cursor:default">${tile(kindName(p.kind), "teal", p.kind||"Place")}
    <button class="main plain" data-act="edit" data-sec="places" data-id="${esc(p.id)}"><div class="t">${esc(p.name)}</div><div class="s">${esc([p.visited?"Been":sched.has(p.id)?"In the plan":"", p.address, p.note].filter(Boolean).join(", "))}</div></button>
    <span class="row" style="gap:4px;flex-wrap:nowrap">${sched.has(p.id)||p.visited?"":`<button class="btn sm" data-act="schedPlace" data-id="${esc(p.id)}">Add to a day</button>`}<a class="btn ghost sm" href="${esc(/^https?:\/\//.test(p.link||"")?p.link:mapsQ(p))}" target="_blank" rel="noopener" aria-label="Open ${esc(p.name)} in maps">Map</a></span></div>`;
  const kinds = PLACE_KINDS.map(([k])=>k).filter(k=>ps.some(p=>(p.kind||"Other")===k));
  return ps.length ? kinds.map(k=>`<section class="stack"><h3>${esc(k)}</h3><div class="list">${ps.filter(p=>(p.kind||"Other")===k).sort((a,b)=>(a.visited?1:0)-(b.visited?1:0)).map(row).join("")}</div></section>`).join("")
    : `<div class="card tl-empty">No places saved yet, tap + to add one</div>`;
}
function renderPasteSheet(root){
  const tr = S.trips.find(x=>x.id===sheet.preset.tripId);
  root.innerHTML = `<div class="scrim" data-act="scrim"><form class="sheet" id="pasteForm" role="dialog" aria-modal="true" aria-label="Paste places">
    <div class="row between"><h2>Paste places</h2><button type="button" class="btn ghost" data-act="close">Cancel</button></div>
    <div class="small muted">Copy place names from Wanderlog or Google Maps, one per line</div>
    <div class="fields"><div class="field full"><label for="pp_txt">Places</label><textarea id="pp_txt" rows="8" placeholder="Sagrada Família&#10;Bar Calders&#10;https://maps.app.goo.gl/…"></textarea></div>
    <div class="field"><label for="pp_kind">Type</label><select id="pp_kind">${PLACE_KINDS.map(([k,i])=>`<option value="${esc(k)}">${esc(k)}</option>`).join("")}</select></div></div>
    <div id="formErr" class="small" style="color:var(--bad)"></div>
    <div class="row between"><span></span><button class="btn primary" type="submit">Add places</button></div></form></div>`;
  setTimeout(()=>document.getElementById("pp_txt").focus(),30);
  root.querySelector("#pasteForm").addEventListener("submit", ev=>{
    ev.preventDefault();
    const found = parsePlaces(document.getElementById("pp_txt").value);
    if (!found.length){ document.getElementById("formErr").textContent = "Paste at least one place"; return; }
    const kind = document.getElementById("pp_kind").value, have = new Set(S.places.filter(p=>p.tripId===tr.id).map(p=>p.name.toLowerCase()));
    let n = 0; found.forEach(f=>{ if (have.has(f.name.toLowerCase())) return; have.add(f.name.toLowerCase()); S.places.push({id:uidGen(), name:f.name, link:f.link||"", kind, city:tr.dest||"", tripId:tr.id, visited:false}); n++; });
    closeSheet(); save("places"); toast(n ? `Added ${n} place${n>1?"s":""}` : "Those places are already saved");
  });
}
function parsePlaces(txt){
  const out = [];
  String(txt||"").split(/\r?\n/).forEach(line=>{
    let l = line.trim(); if (!l) return;
    const m = l.match(/https?:\/\/\S+/); const link = m ? m[0] : "";
    l = l.replace(/https?:\/\/\S+/g,"").replace(/^\s*(?:[-*•·]|\d+[.)])\s*/,"").replace(/\s*[-–|:]\s*$/,"").trim();
    if (!l && link){ const pm = link.match(/\/place\/([^/@?]+)/); if (pm) l = decodeURIComponent(pm[1].replace(/\+/g," ")); }
    if (!l && link) l = "Saved link";
    if (l) out.push({name:l.slice(0,120), link});
  });
  return out;
}
function sharedDetail(id){
  const tr = shTrip(id), me = myName(), members = tr.members||[];
  const seg = SH.seg;
  const segH = `<div class="seg" role="group" aria-label="Shared trip view">${[["plan","Plan"],["money","Money"]].map(([k,l])=>`<button data-act="shSeg" data-k="${esc(k)}" aria-pressed="${esc((seg==="plan")===(k==="plan"))}">${l}</button>`).join("")}</div>`;
  let body = "";
  if (seg==="plan"){
    const items = (SH.plans[id]||[]).map(p=>({d:p.date, k:p.time||"99", h:tlRow({act:`data-act="shEdit" data-sec="sharedPlans" data-id="${esc(p.id)}"`, time:p.time, tile:tile("pin","teal","Plan"), t:p.title, s:[p.place,p.note,p.by?"added by "+p.by:""].filter(Boolean).join(", ")})}));
    body = tlCard(items, "Nothing planned yet, tap + to add something");
  }
  if (seg!=="plan") body = shMoney(id);
  const whoami = me && members.some(m=>sameName(m,me)) ? "" : `<div class="banner"><span>Which one is you?</span><span class="row">${members.map(m=>`<button class="chip" data-act="iam" data-n="${esc(m)}">${esc(m)}</button>`).join("")}<button class="chip" data-act="addMe">I'm not listed</button></span></div>`;
  const withH = `<div class="trip-with">${esc([tr.dest, members.join(", ")].filter(Boolean).join(", "))}</div>`;
  const hero = tr.start && tr.end ? tripHero(tr, withH) : heroShell("trip-hero", tripPlace(tr), withH, ' data-vt="detail"');
  return tripTop(tr.name, "shOpen", true) + hero + whoami + segH + body;
}
function shRef(sec, tid, id){
  if (sec==="sharedTrips") return db.collection("shared").doc(id);
  return db.collection("shared").doc(tid).collection({sharedExp:"expenses", sharedPlans:"plans", sharedIdeas:"ideas"}[sec]).doc(id);
}
// The trip owner manages members. Trips from before owners existed belong to their first member.
const tripOwner = tr => tr && (tr.ownerUid || (tr.memberUids||[])[0]);
const amOwner = tr => !!uid && tripOwner(tr)===uid;
// Bills and plans can be changed by whoever added them, or by the owner.
const canChange = (rec, tr) => !rec.createdBy || rec.createdBy===uid || amOwner(tr);
const randomCode = () => { const b = new Uint8Array(18); crypto.getRandomValues(b); return btoa(String.fromCharCode(...b)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); };
async function makeInvite(tid){
  const code = randomCode(), now = Date.now();
  await db.collection("shared").doc(tid).collection("invites").doc(code).set({createdBy:uid, createdAt:now, expiresAt:firebase.firestore.Timestamp.fromMillis(now + 14*864e5)});
  return location.origin + location.pathname + "#join=" + tid + "." + code;
}
async function stopInvites(tid){
  const snap = await db.collection("shared").doc(tid).collection("invites").get();
  await Promise.all(snap.docs.map(d=>d.ref.delete()));
  return snap.size;
}
async function shWrite(sec, tid, rec, del){
  try { const ref = shRef(sec, tid, rec.id); if (del) await ref.delete(); else { const body = Object.assign({}, rec); delete body.id;
      // Editing a trip leaves who's in it alone, so a friend who joins meanwhile isn't dropped.
      if (sec==="sharedTrips" && shTrip(rec.id)){ ["memberUids","ownerUid","joinCode"].forEach(k=>delete body[k]); await ref.update(body); }
      else await ref.set(body); }
    return true; }
  catch(e){ toast(e && e.code==="permission-denied" ? (sec==="sharedTrips" ? "Only the trip owner can do that" : "Only the person who added this, or the trip owner, can change it") : "Couldn't save\nCheck your connection"); return false; }
}

/* ---------- trips with friends: one trip, everyone's own legs ----------
   A shared trip lives in shared/{id}. Everyone in it keeps their own copy in their trips (sharedId points
   at the shared one) with their own stops, so where you are, the map, holidays and packing use your legs only.
   Each person publishes just this trip's route (routes/{uid}) and, unless they turn it off, the dates
   they're busy (busy/{uid}): date ranges only, never what or where. */
const mirrorOf = gid => S.trips.find(t=>t.sharedId===gid);
const sharedOf = tr => tr && tr.sharedId && SH.status==="ready" ? shTrip(tr.sharedId) || null : null;
function addMirror(g){
  if (!g || !g.id || mirrorOf(g.id)) return false;
  S.trips.push({id:"sh-"+g.id, name:g.name, start:g.start, end:g.end, sharedId:g.id, stopsMigrated:true}); return true;
}
// New shared trips appear in your trips, and name or date changes a friend makes reach your copy
function syncMirrors(){
  if (SH.status!=="ready" || !uid || !CLOUD.ready) return;
  const skip = S.settings.unlinked||[]; let ch = false;
  SH.trips.filter(g=>groupKind(g)==="trip" && g.start && g.end && !skip.includes(g.id)).forEach(g=>{
    const m = mirrorOf(g.id); if (!m){ ch = addMirror(g) || ch; return; }
    if (g.start!==m.start) S.stops.forEach(s=>{ if (s.tripId===m.id && s.date===m.start) s.date = g.start; });
    ["name","start","end"].forEach(k=>{ if (g[k] && m[k]!==g[k]){ m[k] = g[k]; ch = true; } });
  });
  if (ch){ cacheLocal(); cloudPush(["trips","stops"]); render(); }
}
const SHP = {t:0};
function shSoon(){ if (frozen()) return; clearTimeout(SHP.t); SHP.t = setTimeout(()=>{ try { syncMirrors(); pushRoutes(); pushBusy(); } catch(e){} }, 1200); }
const sameJSON = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function routeDoc(tr){
  const pt = p => ({city:String(p.city||"").slice(0,80), cc:p.cc||"", date:p.date||"", transport:p.transport||"", src:p.src||"stop"});
  return {name:myName().slice(0,60), stops:tripRoute(tr).slice(0,40).map(pt)};
}
function pushRoutes(){
  if (SH.status!=="ready" || !uid || !CLOUD.ready) return;
  S.trips.forEach(tr=>{ const g = sharedOf(tr); if (!g) return;
    const doc = routeDoc(tr), old = (SH.routes[g.id]||{})[uid];
    if (old && sameJSON({name:old.name, stops:old.stops}, doc)) return;
    SH.routes[g.id] = Object.assign({}, SH.routes[g.id], {[uid]:doc});
    db.collection("shared").doc(g.id).collection("routes").doc(uid).set(Object.assign({at:Date.now()}, doc)).catch(()=>{}); });
}
// Your busy dates as ranges: your other trips and your exams. Never what or where.
function busyRanges(gid){
  const t = addDays(today(), -1);
  const r = S.trips.filter(x=>x.start && x.end && x.end>=t && x.sharedId!==gid).map(x=>[x.start, x.end]).concat(exams().filter(x=>x.due>=t).map(x=>[x.due, x.due])).sort((a,b)=>a[0].localeCompare(b[0]));
  const out = []; r.forEach(([a,b])=>{ const l = out[out.length-1]; if (l && a<=addDays(l.b,1)){ if (b>l.b) l.b = b; } else out.push({a,b}); });
  return out.slice(0,60);
}
function pushBusy(){
  if (SH.status!=="ready" || !uid || !CLOUD.ready) return;
  const share = S.settings.shareBusy!==false;
  SH.trips.forEach(g=>{ const ref = db.collection("shared").doc(g.id).collection("busy").doc(uid), old = (SH.busy[g.id]||{})[uid];
    if (!share){ if (old){ delete SH.busy[g.id][uid]; ref.delete().catch(()=>{}); } return; }
    const doc = {name:myName().slice(0,60), ranges:busyRanges(g.id)};
    if (old && sameJSON({name:old.name, ranges:old.ranges}, doc)) return;
    SH.busy[g.id] = Object.assign({}, SH.busy[g.id], {[uid]:doc});
    ref.set(Object.assign({at:Date.now()}, doc)).catch(()=>{}); });
}
// Each friend in the trip: free, busy, or hasn't shared
function whoFree(gid, a, b){
  const g = shTrip(gid); if (!g || !a || !b) return [];
  const busy = SH.busy[gid]||{}, routes = SH.routes[gid]||{};
  return (g.memberUids||[]).filter(u=>u!==uid).map(u=>{ const d = busy[u], name = (d && d.name) || (routes[u] && routes[u].name) || "";
    return {u, name, st: !d ? "unknown" : (d.ranges||[]).some(r=>r.a<=b && r.b>=a) ? "busy" : "free"}; });
}
function whoFreeHtml(gid, a, b){
  const xs = whoFree(gid, a, b); if (!xs.length) return "";
  const known = xs.filter(x=>x.st!=="unknown"), rest = xs.length - known.length;
  return `<div class="list">${known.map(x=>`<div class="item static"><div class="main"><div class="t">${esc(x.name||"A friend")}</div></div><div class="r">${x.st==="free"?'<span class="tag good">Free</span>':'<span class="tag bad">Busy</span>'}</div></div>`).join("")}${rest?`<div class="item static small muted">${rest===1?"1 friend hasn't":rest+" friends haven't"} shared their dates</div>`:""}</div>`;
}
async function leaveShared(id){
  const ref = db.collection("shared").doc(id);
  await Promise.all(["routes","busy"].map(c=>ref.collection(c).doc(uid).delete().catch(()=>{})));
  ref.update({memberUids: firebase.firestore.FieldValue.arrayRemove(uid)}).then(()=>toast("You've left the trip"),()=>toast("Couldn't leave\nCheck your connection"));
}
function shareTrip(id){
  const tr = S.trips.find(x=>x.id===id); if (!tr || !db || !uid || SH.status!=="ready") return;
  if (!myName()){ toast("Set your name first\nFriends see it on the trip"); openSheet("settings"); return; }
  const gid = db.collection("shared").doc().id, first = tripStops(tr)[0], cur = L();
  tr.sharedId = gid; save("trips");
  shWrite("sharedTrips", gid, {id:gid, name:tr.name, kind:"trip", dest:first?placeName(first):"", start:tr.start, end:tr.end, members:[myName()], cur, createdAt:Date.now(), memberUids:[uid], ownerUid:uid})
    .then(ok=>{ if (!ok){ delete tr.sharedId; save("trips"); return; } SH.open = gid; SH.waitUntil = Date.now()+5000; toast("Shared\nNow invite your friends"); render(); });
}
function vote(id){
  const gid = SH.open, i = (SH.ideas[gid]||[]).find(x=>x.id===id); if (!i || !uid) return;
  const on = !!(i.votes||{})[uid], v = Object.assign({}, i.votes); if (on) delete v[uid]; else v[uid] = true; i.votes = v; render();
  db.collection("shared").doc(gid).collection("ideas").doc(id).update({["votes."+uid]: on ? firebase.firestore.FieldValue.delete() : true}).catch(()=>toast("Couldn't vote\nCheck your connection"));
}
// Travelling with someone? Take their route as yours, then change your own legs
function copyRoute(tripId, u){
  const tr = S.trips.find(x=>x.id===tripId), g = sharedOf(tr), r = g && (SH.routes[g.id]||{})[u]; if (!r) return;
  (r.stops||[]).filter(p=>p.src==="stop" && (p.cc||p.city) && (!p.date || (p.date>=tr.start && p.date<=tr.end))).forEach(p=>S.stops.push({id:uidGen(), tripId:tr.id, cc:p.cc, city:p.city, date:p.date, transport:p.transport}));
  save("stops"); toast("Copied "+(r.name||"their")+"'s route\nChange your own legs any time");
}
const nVotes = i => Object.keys(i.votes||{}).length;
function othersRoutes(g, tr){
  const rs = Object.entries(SH.routes[g.id]||{}).filter(([u,r])=>u!==uid && r && (r.stops||[]).length); if (!rs.length) return "";
  const mineEmpty = !tripStops(tr).length;
  const line = r => (r.stops||[]).map((p,i)=>(i ? `<span class="leg-mode">${tIcon(p.transport)||"→"}</span>` : "") + `<span>${esc(placeName(p))}</span>`).join("");
  return `<section class="stack"><h2>Everyone's route</h2><div class="list">${rs.map(([u,r])=>`<div class="item static"><div class="main"><div class="t">${esc(r.name||"A friend")}</div><div class="s route-s">${line(r)}</div></div>${mineEmpty && (r.stops||[]).some(p=>p.src==="stop")?`<button class="btn sm" data-act="copyRoute" data-id="${esc(tr.id)}" data-u="${esc(u)}">Same as mine</button>`:""}</div>`).join("")}</div></section>`;
}

/* ---------- dates: one calendar, tap the first day then the last ----------
   The two hidden inputs keep the form's start and end fields, so saving and everything that listens to them is unchanged. */
const RC = {m:null, next:"start"};
function rangeField(a, b){
  RC.m = (a||today()).slice(0,7); RC.next = "start";
  return `<div class="field full"><span class="small" style="font-weight:500;color:var(--fg2)">Dates</span>
    <input type="hidden" id="f_start" value="${esc(a||"")}"><input type="hidden" id="f_end" value="${esc(b||"")}">
    <div class="rcal" id="rcal">${rangeCal(a||"", b||"")}</div></div>`;
}
function rangeCal(a0, b0){
  const a = a0!=null ? a0 : (document.getElementById("f_start")||{}).value || "", b = b0!=null ? b0 : (document.getElementById("f_end")||{}).value || "";
  const [y, m] = RC.m.split("-").map(Number), first = RC.m+"-01", lead = dowIdx(first), n = new Date(y, m, 0).getDate(), t = today();
  const cells = []; for (let i=0;i<lead;i++) cells.push(`<span></span>`);
  for (let i=1;i<=n;i++){ const d = RC.m+"-"+pad(i), end = d===a || d===b, inR = a && b && d>a && d<b;
    cells.push(`<button type="button" class="rc-d${end?" on":""}${inR?" in":""}${d===t?" is-today":""}${a&&b&&d===a&&a!==b?" first":""}${a&&b&&d===b&&a!==b?" last":""}" data-act="rcPick" data-d="${d}" aria-label="${esc(fmtDW(d))}" aria-pressed="${esc(end||!!inR)}">${i}</button>`); }
  const nDays = a && b ? daysBetween(a, b)+1 : 0;
  const head = !a ? "Tap the first day" : !b || RC.next==="end" ? `${fmtDW(a)}, now tap the last day` : `${fmtDW(a)} to ${fmtDW(b)}, ${nDays} day${nDays===1?"":"s"}`;
  const label = new Date(y, m-1, 1).toLocaleDateString("en-GB", {month:"long", year:"numeric"});
  return `<div class="rc-sum">${esc(head)}</div>
    <div class="row between"><button type="button" class="btn ghost sm" data-act="rcStep" data-d="-1" aria-label="Previous month">${svg("back","sm")}</button><b>${esc(label)}</b><button type="button" class="btn ghost sm" data-act="rcStep" data-d="1" aria-label="Next month">${svg("next","sm")}</button></div>
    <div class="rc-grid">${DAYS.map(x=>`<span class="rc-h">${x.slice(0,1)}</span>`).join("")}${cells.join("")}</div>`;
}
function rcSet(id, v){ const el = document.getElementById(id); if (!el) return; el.value = v; el.dispatchEvent(new Event("input", {bubbles:true})); el.dispatchEvent(new Event("change", {bubbles:true})); }
function rcPick(d){
  const a = document.getElementById("f_start").value;
  if (RC.next==="start" || !a || d < a){ rcSet("f_start", d); rcSet("f_end", ""); RC.next = "end"; }
  else { rcSet("f_end", d); RC.next = "start"; }
  document.getElementById("rcal").innerHTML = rangeCal();
}

/* ---------- the route builder in the new-trip form ----------
   One row per stop: the city, its country (filled in from the city), the day you arrive and how you get there.
   The trip leaves from wherever you are on its start date and ends wherever you'll be after it. */
function routeRow(n){
  return `<div class="stop-in" data-n="${n}"><div class="row between"><span class="small" style="font-weight:500">Stop ${n}</span>${n>1?`<button type="button" class="btn ghost sm" data-act="routeDel">Remove</button>`:""}</div>
    <input class="r-city" type="text" placeholder="City" aria-label="Stop ${n} city" autocomplete="off">
    <select class="r-cc" aria-label="Stop ${n} country">${COUNTRY_OPTS().map(([k,l])=>`<option value="${esc(k)}">${esc(l)}</option>`).join("")}</select>
    <div class="r-two"><label class="small muted">Arrive<input class="r-date" type="date" aria-label="Stop ${n} arrival"></label>
    <label class="small muted">Getting there<select class="r-by" aria-label="Stop ${n} getting there"><option value="">Not sure yet</option>${TRANSPORT.map(([k,i,l])=>`<option value="${esc(k)}">${esc(l)}</option>`).join("")}</select></label></div></div>`;
}
function routeField(){
  return `<div class="field full route-f" id="f_route"><span class="small" style="font-weight:500;color:var(--fg2)">Where you're going</span><div class="stops-in">${routeRow(1)}</div>
    <button type="button" class="btn sm" data-act="routeAdd" style="align-self:flex-start">Add another stop</button>
    <span class="hint">You leave from wherever you are on the start date, and end up wherever you'll be after the trip</span></div>`;
}
function readRoute(){
  return [...document.querySelectorAll("#f_route .stop-in")].map(r=>{ let city = r.querySelector(".r-city").value.trim(); const parts = city.split(",");
    if (parts.length>1 && ccFromName(parts[parts.length-1])) city = parts.slice(0,-1).join(",").trim();   // "Amsterdam, Netherlands" keeps the city
    return {city, cc:r.querySelector(".r-cc").value, date:r.querySelector(".r-date").value, by:r.querySelector(".r-by").value}; }).filter(r=>r.city||r.cc);
}
function routeAdd(){
  const box = document.querySelector("#f_route .stops-in"); if (!box) return;
  const rows = box.querySelectorAll(".stop-in"), last = rows[rows.length-1], end = (document.getElementById("f_end")||{}).value;
  box.insertAdjacentHTML("beforeend", routeRow(rows.length+1));
  const row = box.lastElementChild, prev = last && last.querySelector(".r-date").value;
  if (prev) row.querySelector(".r-date").value = end && addDays(prev,2) > end ? end : addDays(prev,2);
  searchSelects(box); row.querySelector(".r-city").focus();
}
function routeRenumber(){ document.querySelectorAll("#f_route .stop-in").forEach((r,i)=>{ r.dataset.n = i+1; r.querySelector(".small").textContent = "Stop "+(i+1); }); }
// the first stop arrives on the start date unless you change it
document.addEventListener("change", e=>{ if (e.target.id!=="f_start") return; const d = document.querySelector("#f_route .stop-in .r-date"); if (d && !d.dataset.set) d.value = e.target.value; });
document.addEventListener("input", e=>{ if (e.target.classList && e.target.classList.contains("r-date")) e.target.dataset.set = "1"; });
// typing a city fills in its country: a known country name, a place looked up before, or OpenStreetMap
document.addEventListener("change", async e=>{
  const c = e.target; if (!c.classList || !c.classList.contains("r-city")) return;
  const row = c.closest(".stop-in"), sel = row.querySelector(".r-cc"), city = c.value.trim(); if (!city || sel.value) return;
  const set = cc => { if (!cc || sel.value) return; if (sel._all && ![...sel.options].some(o=>o.value===cc)) sel.replaceChildren(...sel._all.map(o=>o.cloneNode(true))); sel.value = cc; const q = row.querySelector(".sel-q"); if (q) q.value = ""; };
  const known = ccFromName(city.split(",").pop()) || GEO["cc:"+city];
  if (known) return set(known);
  try { const j = await (await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&addressdetails=1&accept-language=en&q="+encodeURIComponent(city))).json();
    const cc = j && j[0] && j[0].address && (j[0].address.country_code||"").toUpperCase(); if (cc){ GEO["cc:"+city] = cc; try { localStorage.setItem("xc.geo", JSON.stringify(GEO)); } catch(e){} set(cc); } } catch(e){}
});

/* ---------- reordering a trip's stops ----------
   The order comes from the arrival dates, so moving a stop deals the dates again: every stop keeps its number of nights
   and the first stop keeps its arrival day, so the trip is exactly as long as before. */
function reorderStops(tripId, from, to){
  const tr = S.trips.find(x=>x.id===tripId); if (!tr || from===to) return false;
  const stops = tripStops(tr); if (from<0 || to<0 || from>=stops.length || to>=stops.length) return false;
  const arrive = x => x.date || tr.start;
  const nights = stops.map((x,i)=>Math.max(0, daysBetween(arrive(x), i+1<stops.length ? arrive(stops[i+1]) : tr.end)));
  const order = stops.slice(), nl = nights.slice();
  order.splice(to, 0, ...order.splice(from, 1)); nl.splice(to, 0, ...nl.splice(from, 1));
  let d = arrive(stops[0]); order.forEach((x,i)=>{ x.date = d; d = addDays(d, nl[i]); });
  S.stops = S.stops.filter(x=>x.tripId!==tripId || !(x.cc||x.city)).concat(order);   // the array order settles stops that share a day
  const f = order[0]; tr.dest = [f.city, f.cc && ccName(f.cc)].filter(Boolean).join(", "); if (f.cc) tr.cc = f.cc;
  save("trips","stops"); return true;
}
const DRAG = {on:null};
function dragFrame(){
  const d = DRAG.on; if (!d) return;
  const sc = SC(); if (d.y < 110) sc.scrollTop -= 10; else if (d.y > innerHeight-140) sc.scrollTop += 10;
  const dy = d.y - d.y0 + (sc.scrollTop - d.s0), h = d.rects[d.from].height, mid = d.rects[d.from].top + h/2 + dy;
  d.row.style.transform = `translateY(${dy}px)`;
  let to = 0; d.rects.forEach((r,i)=>{ if (i!==d.from && r.top + r.height/2 < mid) to++; }); d.to = to;
  d.rows.forEach((r,i)=>{ if (i===d.from) return; r.style.transform = d.from<to && i>d.from && i<=to ? `translateY(${-h}px)` : d.from>to && i<d.from && i>=to ? `translateY(${h}px)` : ""; });
  requestAnimationFrame(dragFrame);
}
function dragEnd(commit){
  const d = DRAG.on; if (!d) return; DRAG.on = null;
  try { d.g.releasePointerCapture(d.id); } catch(e){}
  d.rows.forEach(r=>{ r.classList.remove("dragging","shift"); r.style.transform = ""; });
  if (commit && d.to!==d.from && d.row.isConnected && reorderStops(d.trip, d.from, d.to)) toast("Stops reordered\nArrival dates follow the new order");
}
document.addEventListener("pointerdown", e=>{
  const g = e.target.closest && e.target.closest(".grip"); if (!g || DRAG.on || (e.pointerType==="mouse" && e.button!==0)) return;
  const row = g.closest(".stop-row"), list = row && row.parentElement; if (!list) return;
  e.preventDefault();
  const rows = [...list.querySelectorAll(":scope > .stop-row")];
  DRAG.on = {g, row, rows, rects:rows.map(r=>r.getBoundingClientRect()), from:rows.indexOf(row), to:rows.indexOf(row), y0:e.clientY, y:e.clientY, s0:SC().scrollTop, id:e.pointerId, trip:list.dataset.trip};
  try { g.setPointerCapture(e.pointerId); } catch(err){}
  row.classList.add("dragging"); rows.forEach(r=>{ if (r!==row) r.classList.add("shift"); });
  requestAnimationFrame(dragFrame);
});
document.addEventListener("pointermove", e=>{ if (DRAG.on && e.pointerId===DRAG.on.id) DRAG.on.y = e.clientY; });
document.addEventListener("pointerup", e=>{ if (DRAG.on && e.pointerId===DRAG.on.id) dragEnd(true); });
document.addEventListener("pointercancel", e=>{ if (DRAG.on && e.pointerId===DRAG.on.id) dragEnd(false); });
document.addEventListener("keydown", e=>{
  const g = e.target.closest && e.target.closest(".grip"); if (!g || (e.key!=="ArrowUp" && e.key!=="ArrowDown")) return;
  e.preventDefault();
  const list = g.closest(".list"), rows = [...list.querySelectorAll(":scope > .stop-row")], i = rows.indexOf(g.closest(".stop-row")), id = g.dataset.grip;
  if (reorderStops(list.dataset.trip, i, i + (e.key==="ArrowUp" ? -1 : 1))) setTimeout(()=>{ const n = document.querySelector(`.grip[data-grip="${CSS.escape(id)}"]`); if (n) n.focus(); }, 60);
});

// Forget the offline copy of the app and load the newest one. Your data is not touched.
async function refreshApp(){
  toast("Refreshing…");
  try { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r=>r.unregister())); const ks = await caches.keys(); await Promise.all(ks.map(k=>caches.delete(k))); } catch(e){}
  location.reload();
}

/* ---------- travel days, bookings, entry, weather, calendar file, recap ---------- */
// Home on a day you travel: what leaves today and where you sleep tonight
function travelDayCard(){
  const t = today(), fl = S.flights.filter(f=>(f.dep||"").slice(0,10)===t).sort((a,b)=>a.dep.localeCompare(b.dep));
  const legs = S.trips.filter(tr=>tr.start<=t && t<=tr.end).flatMap(tr=>tripLegs(tr)).filter(l=>l.prev && l.arrive===t && l.p.src!=="from");
  if (!fl.length && !legs.length) return "";
  const night = S.stays.find(s=>s.checkin<=t && s.checkout>t);
  const go = f => { const ms = new Date(f.dep).getTime() - 3*3600e3; return ms > Date.now() ? "Leave for the airport by "+new Date(ms).toTimeString().slice(0,5) : ""; };
  return `<div class="card stack"><h3>Travel day</h3>
    ${fl.map(f=>`<button class="item" data-act="edit" data-sec="flights" data-id="${esc(f.id)}"><span class="time">${fmtTime(f.dep)}</span><div class="main"><div class="t mono">${flightLine(f)}</div><div class="s">${esc([[f.airline,f.num].filter(Boolean).join(" "), f.ref&&"Ref "+f.ref, go(f), f.note].filter(Boolean).join(", "))}</div></div></button>`).join("")}
    ${legs.filter(l=>l.p.transport!=="flight").map(l=>`<div class="item static small">${tIcon(l.p.transport)||svg("next","sm")}<span>To ${esc(placeName(l.p))}${l.p.transport?" by "+esc(tName(l.p.transport).toLowerCase()):""}</span></div>`).join("")}
    ${night?`<div class="stack" style="gap:4px"><div class="small muted">Tonight</div><div class="big">${esc(night.name)}</div>${night.address?`<div>${esc(night.address)}</div><a class="btn sm" href="${esc(mapsQ(night))}" target="_blank" rel="noopener" style="align-self:flex-start">Directions</a>`:""}</div>`:`<div class="small muted">Nowhere booked for tonight</div>`}</div>`;
}
// Paste a confirmation email; it opens the flight or stay form filled in, to check and save
function renderPasteBooking(root){
  root.innerHTML = `<div class="scrim" data-act="scrim"><form class="sheet" id="pasteBook" role="dialog" aria-modal="true" aria-label="Paste a booking">
    <div class="row between sheet-head"><button type="button" class="btn ghost" data-act="close">Cancel</button><h2>Paste a booking</h2><button class="btn primary sm" type="submit">Fill in</button></div>
    <div class="field full"><label for="paste_txt">Confirmation email</label><textarea id="paste_txt" rows="7" placeholder="From Ryanair, Iberia, Booking.com, Airbnb…"></textarea></div></form></div>`;
  setTimeout(()=>{ const el = document.getElementById("paste_txt"); if (el) el.focus(); }, 30);
  root.querySelector("#pasteBook").addEventListener("submit", ev=>{ ev.preventDefault(); pasteGo(); });
}
// Small sheets for a trip: the "..." menu and the + choices
const sheetShell = (label, inner) => `<div class="scrim" data-act="scrim"><div class="sheet pick-sheet" role="dialog" aria-modal="true" aria-label="${esc(label)}"><div class="row between sheet-head"><span class="sheet-gap"></span><h2>${esc(label)}</h2><button type="button" class="btn ghost" data-act="close">Close</button></div>${inner}</div></div>`;
const clampDay = (d, a, b) => d<a ? a : d>b ? b : d;
function renderTripAdd(root){
  const p = sheet.preset, tr = p.tripId && S.trips.find(x=>x.id===p.tripId);
  let picks;
  if (tr){ const id = esc(tr.id), d0 = esc(clampDay(today(), tr.start, tr.end)), lastD = tripStops(tr).length ? (tripStops(tr).slice(-1)[0].date||tr.start) : tr.start;
    picks = [["plane","blue","Flight",`data-act="add" data-sec="flights" data-date="${esc(tr.start)}"`], ["bed","sand","Stay",`data-act="add" data-sec="stays" data-date="${esc(tr.start)}" data-end="${esc(tr.end)}"`],
      ["map","teal","City stop",`data-act="add" data-sec="stops" data-trip="${id}" data-date="${esc(lastD<tr.end?addDays(lastD,1):tr.end)}"`],
      ["pin","teal","Activity",`data-act="add" data-sec="plans" data-trip="${id}" data-date="${d0}"`], ["star","sand","Place",`data-act="add" data-sec="places" data-trip="${id}"`], ["money","blue","Expense",`data-act="add" data-sec="expenses" data-trip="${id}"`],
      ["camera","sand","Scan receipt",`data-act="scan" data-trip="${id}"`], ["file","blue","Paste a booking",`data-act="paste"`], ["file","rose","Paste places",`data-act="pastePlaces" data-trip="${id}"`],
      ["pack","teal","Packing item",`data-act="tripPack" data-trip="${id}"`]];
  } else { const g = shTrip(p.shared); if (!g) return closeSheet();
    picks = [["pin","teal","Activity",`data-act="add" data-sec="sharedPlans" data-date="${esc(g.start ? clampDay(today(), g.start, g.end||g.start) : today())}"`], ["money","blue","Expense",`data-act="add" data-sec="sharedExp"`]]; }
  root.innerHTML = sheetShell("Add to this trip", `<div class="pick-grid">${picks.map(([ic,c,l,a])=>`<button class="pick" ${a}><span class="itile big ${c}" aria-hidden="true">${svg(ic)}</span><span>${esc(l)}</span></button>`).join("")}</div>`);
}
function renderTripMenu(root){
  const p = sheet.preset, tr = p.tripId && S.trips.find(x=>x.id===p.tripId), g = tr ? sharedOf(tr) : shTrip(p.shared);
  if (!tr && !g) return closeSheet();
  const rows = [];
  const mk = (ic, c, label, a, danger) => rows.push(`<button class="menu-row${danger?" danger":""}" ${a}><span class="itile ${c}" aria-hidden="true">${svg(ic)}</span><span>${esc(label)}</span></button>`);
  if (tr) mk("book","sand","Edit trip",`data-act="edit" data-sec="trips" data-id="${esc(tr.id)}"`);
  else mk("book","sand","Edit trip",`data-act="shEdit" data-sec="sharedTrips" data-id="${esc(g.id)}"`);
  if (g) mk("share","blue","Share or invite",`data-act="tripInvite"`);
  else if (SH.status==="ready") mk("share","blue","Share or invite",`data-act="shareTrip" data-id="${esc(tr.id)}"`);
  if (g && amOwner(g)) mk("globe","teal",ui.stopArm===g.id?"Tap again to turn off invite links":"Turn off invite links",`data-act="stopInvites"`);
  if (tr && /^https:\/\/(www\.)?wanderlog\.com\//.test(tr.wanderlog||"")) rows.push(`<a class="menu-row" href="${esc(tr.wanderlog)}" target="_blank" rel="noopener"><span class="itile teal" aria-hidden="true">${svg("map")}</span><span>Open in Wanderlog</span></a>`);
  if (tr) mk("flag","rose","Delete trip",`data-act="tripDel" data-sec="trips" data-id="${esc(tr.id)}"`, true);
  if (g && !amOwner(g)) mk("flag","rose","Leave shared trip",`data-act="tripDel" data-sec="sharedTrips" data-id="${esc(g.id)}"`, true);
  if (!tr && g && amOwner(g)) mk("flag","rose","Delete trip",`data-act="tripDel" data-sec="sharedTrips" data-id="${esc(g.id)}"`, true);
  root.innerHTML = sheetShell("Trip options", `<div class="menu-list">${rows.join("")}</div>`);
}
function pasteGo(){
  const el = document.getElementById("paste_txt"), r = window.OXLIB.parseBooking(el ? el.value : "");
  if (!r){ toast("Couldn't find a flight or stay in that\nAdd it by hand instead"); return; }
  const rec = Object.assign({}, r.rec); Object.keys(rec).forEach(k=>{ if (!rec[k]) delete rec[k]; });
  openSheet(r.sec, null, rec);
}
// shortcut: official links for a few non-Schengen places only; add more as trips need them
const SCHENGEN = "AT BE BG CH CZ DE DK EE ES FI FR GR HR HU IS IT LI LT LU LV MT NL NO PL PT RO SE SI SK".split(" ");
const ENTRY_LINKS = {GB:"https://www.gov.uk/check-uk-visa", IE:"https://www.irishimmigration.ie/coming-to-visit-ireland/", TR:"https://www.evisa.gov.tr/", US:"https://esta.cbp.dhs.gov/", CY:"https://www.mfa.gov.cy/"};
function entryHtml(tr){
  const home = homePlace(), ccs = [...new Set(tripRoute(tr).filter(p=>p.src==="stop").map(p=>p.cc).filter(c=>c && c!==(home&&home.cc)))];
  if (!ccs.length) return "";
  return `<section class="stack"><h2>Entry</h2><div class="list">${ccs.map(cc=>{ const sch = SCHENGEN.includes(cc), url = ENTRY_LINKS[cc];
    return `<div class="item static"><span class="flag">${flag(cc)}</span><div class="main"><div class="t">${esc(ccName(cc))}</div><div class="s">${sch?"Schengen area":"Outside Schengen, check what you need"}</div></div>${url?`<a class="btn ghost sm" href="${esc(url)}" target="_blank" rel="noopener">Official page</a>`:""}</div>`; }).join("")}</div><div class="small muted">Not advice: rules depend on your passport and permit</div></section>`;
}
// Forecast per stop from Open-Meteo (free, no key), cached on the phone for 3 hours
const WX = {mem:{}, busy:{}};
const WX_TEXT = c => c===0?"Clear":c<=3?"Cloudy":c<=48?"Fog":c<=67?"Rain":c<=77?"Snow":c<=82?"Showers":"Storms";
function weatherOn(stop, d){
  if (!stop || d < today() || d > addDays(today(), 15)) return "";
  const ll = stopLL(stop); if (!ll){ const q = stopQuery(stop); if (q && GEO[q]===undefined && !MAP.queue.includes(q)){ MAP.queue.push(q); geoNext(); } return ""; }
  const k = ll.map(x=>x.toFixed(2)).join(",");
  if (!WX.mem[k]) try { WX.mem[k] = JSON.parse(localStorage.getItem("xc.wx."+k)||"null"); } catch(e){}
  const c = WX.mem[k];
  if ((!c || Date.now()-c.at > 3*3600e3) && !WX.busy[k] && navigator.onLine!==false){ WX.busy[k] = true;
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${ll[0]}&longitude=${ll[1]}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=16`).then(r=>r.ok?r.json():null).then(j=>{
      if (!j || !j.daily) return; WX.mem[k] = {at:Date.now(), d:j.daily}; try { localStorage.setItem("xc.wx."+k, JSON.stringify(WX.mem[k])); } catch(e){}
      if (ui.tab==="travel" && !document.querySelector(".sheet")) render();
    }).catch(()=>{}).finally(()=>{ WX.busy[k] = false; }); }
  const i = c ? c.d.time.indexOf(d) : -1; if (i<0) return "";
  return `${Math.round(c.d.temperature_2m_max[i])}°/${Math.round(c.d.temperature_2m_min[i])}° ${WX_TEXT(c.d.weather_code[i])}`;
}
// One .ics file of classes, exams, deadlines and trips. shortcut: a file, not a live feed (that needs a server); download again after changes.
function downloadIcs(){
  const st = S.settings, ev = [], hhmm = s => String(s||"").slice(0,5);
  S.classes.filter(c=>c.date && c.start).forEach(c=>ev.push({uid:"c-"+c.id, title:[c.code,c.name,c.kind].filter(Boolean).join(", "), start:c.date+"T"+hhmm(c.start), end:c.date+"T"+hhmm(c.end||c.start), location:c.room}));
  if (st.start && st.end) S.classes.filter(c=>!c.date).forEach(c=>{ let d = st.start; while (dowIdx(d)!==Number(c.day)) d = addDays(d,1);
    if (c.start && d<=st.end) ev.push({uid:"c-"+c.id, title:[c.code,c.name,c.kind].filter(Boolean).join(", "), start:d+"T"+hhmm(c.start), end:d+"T"+hhmm(c.end||c.start), location:c.room, rrule:"FREQ=WEEKLY;UNTIL="+st.end.replace(/-/g,"")+"T235959"}); });
  S.deadlines.filter(x=>x.due).forEach(x=>ev.push({uid:"d-"+x.id, title:(x.kind==="Exam"?"Exam: ":"Due: ")+[x.title,x.course].filter(Boolean).join(", "), start:x.due, end:addDays(x.due,1)}));
  S.trips.filter(x=>x.start&&x.end).forEach(x=>ev.push({uid:"t-"+x.id, title:x.name, start:x.start, end:addDays(x.end,1), location:routeLine(x).join(" → ")}));
  S.flights.filter(f=>f.dep).forEach(f=>ev.push({uid:"f-"+f.id, title:"Flight "+f.from+" → "+f.to+(f.num?" "+f.num:""), start:f.dep.slice(0,16), end:(f.arr||f.dep).slice(0,16)}));
  if (!ev.length){ toast("Nothing to add yet"); return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([window.OXLIB.icsCalendar("OneExchange", ev, new Date().toISOString().replace(/[-:]|\.\d+/g,""))],{type:"text/calendar"})); a.download = "oneexchange.ics"; document.body.appendChild(a); a.click(); a.remove();
}
// After the exchange ends: the semester in one card
function recapCard(){
  const st = S.settings, t = today(); if (!st.end || t <= st.end || !S.trips.length) return "";
  const s = worldStats(), spent = S.expenses.reduce((a,e)=>a+myShare(e),0);
  const top = S.trips.map(tr=>({tr, n:S.expenses.filter(e=>e.tripId===tr.id).reduce((a,e)=>a+myShare(e),0)})).sort((a,b)=>b.n-a.n)[0];
  return `<div class="card stack"><h3>Your semester</h3><div class="stat-row">
    <div class="wstat"><div class="n">${s.visited.size}</div><div class="l">countries</div></div><div class="wstat"><div class="n">${s.cities.size}</div><div class="l">cities</div></div>
    ${s.km?`<div class="wstat"><div class="n">${kmText(s.km)}</div><div class="l">km</div></div>`:""}<div class="wstat"><div class="n">${s.nights}</div><div class="l">nights away</div></div></div>
    <div class="small">${esc(money(spent,null,0))} spent in all${top&&top.n?`, priciest trip ${esc(top.tr.name)} (${esc(money(top.n,null,0))})`:""}</div>
    <button class="btn sm" data-act="recapMap" style="align-self:flex-start">Make the map poster</button></div>`;
}

/* ---------- motion ----------
   One easing curve everywhere. Everything here is skipped when the phone asks for reduced motion. */
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const MOTION = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
const flipTo = (from, to) => `translate(${to.left-from.left}px,${to.top-from.top}px) scale(${Math.max(.05,to.width/from.width)},${Math.max(.05,to.height/from.height)})`;
function growFrom(el, rect){
  if (!MOTION()) return;
  const parts = [...el.children];
  if (rect){
    el.animate([{transformOrigin:"0 0", transform:flipTo(el.getBoundingClientRect(), rect), opacity:.6, borderRadius:"12px"}, {transformOrigin:"0 0", transform:"none", opacity:1}], {duration:420, easing:EASE});
    parts.forEach(p=>p.animate([{opacity:0}, {opacity:0, offset:.35}, {opacity:1}], {duration:420, easing:EASE}));
  } else el.animate([{transform:"translateY(24px)", opacity:0}, {transform:"none", opacity:1}], {duration:360, easing:EASE});
  const scrim = el.closest(".scrim"); if (scrim) scrim.animate([{opacity:0}, {opacity:1}], {duration:300, easing:EASE});
}
// Stage the focus: the page behind a sheet shrinks a little and dims, like a card set down behind it.
function stage(on){
  const app = document.getElementById("app");
  if (on) app.style.transformOrigin = "50% 50%";
  document.body.classList.toggle("staged", on);
}
// Page changes. "fade" crossfades with a blur (tabs and switches); "expand" grows the tapped
// item into the view it opens, and "collapse" shrinks the view back into its item.
function transition(kind, from, update, findTarget){
  if (!document.startViewTransition || !MOTION() || document.hidden){ update(); return; }
  const html = document.documentElement; html.dataset.vt = kind;
  if (from) from.style.viewTransitionName = "expand";
  const t = document.startViewTransition(()=>{
    if (from) from.style.viewTransitionName = "";
    update();
    const to = findTarget && findTarget(); if (to) to.style.viewTransitionName = "expand";
  });
  t.finished.finally(()=>{ delete html.dataset.vt; document.querySelectorAll("#app, #app [style*=view-transition-name]").forEach(x=>x.style.viewTransitionName = ""); }).catch(()=>{}); t.ready.catch(()=>{}); t.updateCallbackDone.catch(()=>{});
}
const FADE_ACTS = new Set(["tab","tseg","tripSeg","shSeg","day","month","mView","mStep"]);
function navigate(a, ds, el, run){
  const app = document.getElementById("app"), q = s => app.querySelector(s);
  if (FADE_ACTS.has(a)) return transition("fade", null, run);
  const opening = (a==="trip" || a==="shOpen") ? !!ds.id : a==="more" ? !!ds.k : null;
  if (opening===null) return run();
  if (opening){
    const tile = a==="more" && el.classList.contains("tile");
    return transition("expand", el.closest(".item,.tile,.pass") || el, run, ()=>tile ? app : q("[data-vt=detail]"));
  }
  // going back: the detail view shrinks into its row (or tile) again
  const prev = a==="trip" ? ui.openTrip : a==="shOpen" ? SH.open : ui.more;
  const from = a==="more" ? app : q("[data-vt=detail]");
  return transition("collapse", from, run, ()=>prev && (a==="more" ? q(`.tile[data-k="${CSS.escape(prev)}"]`) : q(`[data-act="${a}"][data-id="${CSS.escape(prev)}"]`)));
}
// Feel like an app, not a web page: no pinch or double-tap zoom. Maps keep their own pinch.
["gesturestart","gesturechange"].forEach(t=>document.addEventListener(t, e=>{ if (!e.target.closest || !e.target.closest(".leaflet-container")) e.preventDefault(); }, {passive:false}));
document.addEventListener("touchmove", e=>{ if (e.touches.length > 1 && !e.target.closest(".leaflet-container")) e.preventDefault(); }, {passive:false});

// Rubber band: pulling past the top or bottom stretches the page (or an open sheet) with growing
// resistance, then it springs back on release. Pulling a sheet well down from its top closes it.
const RB = {el:null, y0:0, x0:0, dir:0, off:0, on:false};
const resist = (d, size) => (1 - 1/(Math.abs(d)*0.55/size + 1)) * size * Math.sign(d);
function rbScroller(t){
  const sh = t.closest(".sheet"); if (sh) return {el:sh, top:sh.scrollTop<=0, bottom:sh.scrollTop+sh.clientHeight>=sh.scrollHeight-1};
  if (t.closest(".scrim,.leaflet-container,nav.tabs")) return null;
  const app = SC();
  return {el:app, top:app.scrollTop<=0, bottom:app.scrollTop+app.clientHeight>=app.scrollHeight-1};
}
document.addEventListener("touchstart", e=>{
  RB.on = false; RB.el = null; if (e.touches.length!==1 || !MOTION() || document.body.classList.contains("staged") && !e.target.closest(".sheet")) return;
  const sc = rbScroller(e.target); if (!sc) return;
  Object.assign(RB, sc, {y0:e.touches[0].clientY, x0:e.touches[0].clientX, off:0});
  RB.el.getAnimations().forEach(a=>a.cancel()); RB.el.style.transition = "none";
}, {passive:true});
document.addEventListener("touchmove", e=>{
  if (!RB.el || e.touches.length!==1) return;
  const dy = e.touches[0].clientY - RB.y0, dx = e.touches[0].clientX - RB.x0;
  if (!RB.on){ if (Math.abs(dx) > Math.abs(dy)) { RB.el.style.transition = ""; RB.el = null; return; } if (!(dy>0 && RB.top || dy<0 && RB.bottom)) return; RB.on = true; RB.y0 = e.touches[0].clientY; if (e.cancelable) e.preventDefault(); return; }
  const d = e.touches[0].clientY - RB.y0;
  if (d>0 && !RB.top || d<0 && !RB.bottom){ RB.off = 0; RB.el.style.transform = ""; return; }
  if (e.cancelable) e.preventDefault();
  RB.off = resist(d, innerHeight); RB.el.style.transform = `translateY(${RB.off}px)`;
}, {passive:false});
function rbRelease(){
  if (!RB.el || !RB.on){ if (RB.el) RB.el.style.transition = ""; RB.el = null; return; }
  const el = RB.el, off = RB.off; RB.el = null; RB.on = false; el.style.transform = ""; el.style.transition = "";
  if (el.classList.contains("sheet") && off > 110){ closeSheet(); return; }
  if (off) el.animate([{transform:`translateY(${off}px)`}, {transform:"translateY(0)"}], {duration:520, easing:"cubic-bezier(0.25, 1.25, 0.5, 1)"});
}
document.addEventListener("touchend", rbRelease); document.addEventListener("touchcancel", rbRelease);

// Press and hold an expense to log it again today (opens the log screen filled in; you still press Save)
const LP = {t:null, el:null, fired:false, x:0, y:0};
document.addEventListener("pointerdown", e=>{
  const el = e.target.closest && e.target.closest('#app [data-act="edit"][data-sec="expenses"]'); LP.fired = false; clearTimeout(LP.t); if (!el) return;
  Object.assign(LP, {el, x:e.clientX, y:e.clientY});
  LP.t = setTimeout(()=>{ const ex = S.expenses.find(x=>x.id===LP.el.dataset.id); if (!ex || ex.settle) return; LP.fired = true; if (navigator.vibrate) navigator.vibrate(10); openSheet("qlog", null, copyPreset(ex), LP.el); }, 520);
});
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t, ()=>clearTimeout(LP.t)));
document.addEventListener("pointermove", e=>{ if (LP.t && Math.hypot(e.clientX-LP.x, e.clientY-LP.y) > 10) clearTimeout(LP.t); });
// the tap that ends a long press doesn't also open the expense
document.addEventListener("click", e=>{ if (LP.fired){ LP.fired = false; e.stopPropagation(); e.preventDefault(); } }, true);
document.addEventListener("contextmenu", e=>{ if (e.target.closest && e.target.closest('#app [data-sec="expenses"]')) e.preventDefault(); });

// Swipe left or right on the expenses list to go to the next or previous day, week or month
const PS = {on:false, x0:0, y0:0};
document.addEventListener("touchstart", e=>{ PS.on = false; const t = e.touches[0]; if (e.touches.length!==1 || sheet || !e.target.closest('[data-swipe]') || t.clientX < 30) return; Object.assign(PS, {on:true, x0:t.clientX, y0:t.clientY, k:e.target.closest('[data-swipe]').dataset.swipe}); }, {passive:true});
document.addEventListener("touchend", e=>{
  if (!PS.on) return; PS.on = false; const t = e.changedTouches[0], dx = t.clientX - PS.x0, dy = t.clientY - PS.y0;
  if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx)*0.6) return;
  if (PS.k==="week") act("schoolWeek", {d: dx < 0 ? "7" : "-7"}); else if (PS.k==="cal") act("calStep", {d: dx < 0 ? "1" : "-1"}); else act("mStep", {d: dx < 0 ? "1" : "-1"});
  const r = document.getElementById(PS.k==="week" ? "wkRes" : "mRes"); if (r && MOTION()) r.animate([{transform:`translateX(${dx<0?24:-24}px)`, opacity:.3}, {transform:"none", opacity:1}], {duration:260, easing:EASE});
});

// Swipe back: on a Money sub-screen, drag from the left edge to go back, like iOS
const SW = {on:false, x0:0, y0:0, dx:0, go:false};
const swipeBackTo = () => ui.tab==="money" && ui.mScreen ? (ui.mScreen==="group" ? "groups" : "dash") : null;
document.addEventListener("touchstart", e=>{
  SW.on = false; if (e.touches.length!==1 || sheet || !swipeBackTo()) return;
  const t = e.touches[0]; if (t.clientX > 28) return;
  Object.assign(SW, {on:true, x0:t.clientX, y0:t.clientY, dx:0, go:false});
}, {passive:true});
document.addEventListener("touchmove", e=>{
  if (!SW.on) return; const t = e.touches[0], dx = t.clientX - SW.x0, dy = t.clientY - SW.y0;
  if (!SW.go){ if (Math.abs(dy) > 12 && Math.abs(dy) > dx){ SW.on = false; return; } if (dx < 10) return; SW.go = true; }
  if (e.cancelable) e.preventDefault();
  SW.dx = Math.max(0, dx); SC().style.transform = `translateX(${SW.dx}px)`; SC().style.transition = "none";
}, {passive:false});
function swipeEnd(){
  if (!SW.on) return; SW.on = false; const app = SC(); app.style.transition = "";
  if (!SW.go){ app.style.transform = ""; return; }
  const dx = SW.dx; app.style.transform = "";
  if (dx > Math.min(110, innerWidth*0.28)){ HS.anim = true; goBack(); }
  else if (MOTION()) app.animate([{transform:`translateX(${dx}px)`}, {transform:"none"}], {duration:260, easing:EASE});
}
document.addEventListener("touchend", swipeEnd); document.addEventListener("touchcancel", swipeEnd);

// Pulse to confirm: the item that was just saved or ticked glows once.
function pulse(id){ ui.flash = {id, until:Date.now()+4000}; requestAnimationFrame(applyPulse); }
function applyPulse(){
  const f = ui.flash; if (!f) return; if (Date.now() > f.until){ ui.flash = null; return; }
  const el = document.querySelector(`#app [data-id="${CSS.escape(f.id)}"]`); if (!el) return;
  ui.flash = null; const box = el.closest(".item,.pass,.card,.class,.blk") || el;
  box.classList.remove("pulse"); void box.offsetWidth; box.classList.add("pulse");
  box.addEventListener("animationend", ()=>box.classList.remove("pulse"), {once:true});
}

/* ---------- back button ----------
   Every level you open (a detail page, a sub-screen, a sheet) is one history entry, so the phone's Back
   (and the Money edge swipe) closes the sheet or goes up one level instead of leaving the app.
   histSync() keeps the number of entries equal to how deep the app is, after every render. */
const HS = {n:0, skip:0, anim:false};
function navDepth(){
  let d = sheet ? 1 : 0;
  switch (ui.tab){
    case "money": d += ui.mScreen ? (ui.mScreen==="group" ? 2 : 1) : 0; break;
    case "travel": if (ui.travelSeg==="trips") d += ui.openStay ? (ui.openTrip ? 2 : 1) : ui.openTrip ? 1 : 0; else if (ui.travelSeg==="friends" && SH.open) d += 1; break;
    case "more": d += ui.more ? (ui.packList ? 2 : 1) : 0; break;
    case "school": d += ui.mod ? 1 : 0; break;
  }
  return d;
}
// go up one level: close the sheet, or do what the page's own Back button does
function backOne(){
  if (sheet){ closeSheet(); return; }
  const go = (a, ds) => navigate(a, ds, null, ()=>act(a, ds, null));
  switch (ui.tab){
    case "money": if (ui.mScreen) go("mScreen", {k: swipeBackTo()}); break;
    case "travel": if (ui.openStay) go("stay", {id:""}); else if (ui.travelSeg==="trips" && ui.openTrip) go("trip", {id:""}); else if (SH.open) go("shOpen", {id:""}); break;
    case "more": if (ui.packList) go("packBack", {}); else if (ui.more) go("more", {k:""}); break;
    case "school": if (ui.mod) go("module", {k:""}); break;
  }
}
function histSync(){
  const d = navDepth();
  while (HS.n < d){ HS.n++; history.pushState({xd:HS.n}, ""); }
  if (HS.n > d){ const k = HS.n - d; HS.n = d; HS.skip++; history.go(-k); }
}
const goBack = () => { if (HS.n > 0) history.back(); else backOne(); };
addEventListener("popstate", e=>{
  if (HS.skip > 0){ HS.skip--; return; }
  const to = (e.state && e.state.xd) || 0;
  if (to > HS.n){ HS.skip++; history.go(HS.n - to); return; }   // forward: not a thing here
  HS.n = to;
  for (let i=0; i<4 && navDepth() > to; i++) backOne();
  if (HS.anim){ HS.anim = false; if (MOTION()) [...SC().children].forEach(el=>el.animate([{transform:"translateX(-28px)", opacity:.4}, {transform:"none", opacity:1}], {duration:280, easing:EASE})); }
  histSync();
});

/* ---------- render + events ---------- */
const SCROLL = {key:null, mem:{}};
function viewKey(){
  const t = ui.tab;
  if (t==="money") return t+":"+(ui.mScreen||"dash")+(ui.mScreen==="group" ? ":"+ui.mGroup : "");
  if (t==="travel") return t+":"+ui.travelSeg+":"+(ui.openTrip||"")+":"+(ui.openStay||"")+":"+(SH.open||"");
  if (t==="more") return t+":"+(ui.more||"");
  if (t==="school") return t+":"+(ui.mod||"main"); // Timetable and Calendar share one scroll position, so swapping never jumps
  return t;
}
// Opening a screen starts at its top; coming back finds it where you left it
const freshScreen = () => { delete SCROLL.mem[viewKey()]; };
// Money's screens slide in from the right and back out to the left, like a native app
function slide(back){
  if (!MOTION()) return; const app = SC();
  [...app.children].forEach(el=>el.animate([{transform:`translateX(${back?-28:28}px)`, opacity:0}, {transform:"none", opacity:1}], {duration:320, easing:EASE}));
}
function render(){
  if (DEMO.swap) return;
  const gated = !DEMO.on && !["in","local","offline"].includes(AUTH.state) && !(AUTH.state==="loading" && localOwner());
  document.querySelector("nav.tabs").hidden = gated;
  paintDemo();
  document.getElementById("app").classList.remove("has-hero");
  if (gated){ document.getElementById("fabSlot").innerHTML = ""; document.getElementById("app").innerHTML = viewGate(); return; }
  if (!DEMO.on && AUTH.state==="in" && AUTH.unameLoaded && !AUTH.username){ document.querySelector("nav.tabs").hidden = true; document.getElementById("fabSlot").innerHTML = ""; document.getElementById("app").innerHTML = viewPickName(); paintName(); return; }
  if (needsSetup()){ const nv = document.querySelector("nav.tabs"); nv.hidden = true; document.getElementById("fabSlot").innerHTML = ""; const app = SC(), fid = document.activeElement && document.activeElement.id, cur = SETUP.cur===SETUP.step;
    app.innerHTML = viewSetup(); SETUP.cur = SETUP.step; app.scrollTop = 0; searchSelects(app);
    if (fid && cur){ const n = document.getElementById(fid); if (n) n.focus({preventScroll:true}); }
    SCROLL.key = null; return; }
  document.body.dataset.tab = ui.tab;
  renderTabs();
  const v = {home:viewHome, money:viewMoney, travel:viewTravel, school:viewSchool, more:viewMore}[ui.tab] || viewHome;
  const app = SC(), key = viewKey(), was = SCROLL.key;
  if (was && was!==key) SCROLL.mem[was] = app.scrollTop;
  // a redraw from new data keeps the box you're typing in, and where the cursor is
  const fo = document.activeElement, foId = fo && fo.id && app.contains(fo) && /^(INPUT|TEXTAREA)$/.test(fo.tagName) ? fo.id : null, sel = foId ? [fo.selectionStart, fo.selectionEnd] : null;
  app.classList.toggle("mapmode", ui.tab==="travel" && ui.travelSeg==="world");
  const keepTop = app.scrollTop;
  app.innerHTML = v();
  if (was===key && app.scrollTop!==keepTop) app.scrollTop = keepTop;
  if (foId && was===key){ const n = document.getElementById(foId); if (n){ n.focus({preventScroll:true}); try { n.setSelectionRange(sel[0], sel[1]); } catch(e){} } }
  // Each screen keeps where it was scrolled to. New data on the same screen never moves it.
  if (was!==key){ app.scrollTop = SCROLL.mem[key] || 0; SCROLL.key = key; }
  app.classList.toggle("has-hero", !!app.querySelector(".photo-hero"));
  { const tb = document.getElementById("topbar"); if (tb) tb.classList.toggle("stuck", app.scrollTop>4); }
  paintHeroes();
  if (ui.tab==="more" && ui.more==="map") mountMap();
  if (ui.tab==="travel" && ui.travelSeg==="world") mountWorld();
  { const mc = app.querySelector(".scal-m.on"), row = mc && mc.parentElement; if (row) row.scrollLeft = mc.offsetLeft - (row.clientWidth - mc.offsetWidth)/2; }
  if (ui.flash) applyPulse();
  slideSegs(app, "page");
  histSync();
}
// Tapping anywhere outside an open name box (new card, new person) closes it
function closeAddBoxes(ev){
  if (ev.target.closest(".q-add")) return false;
  let qd = false, rd = false;
  if (sheet && sheet.sec==="qlog" && (Q.adding || Q.addingPw)){ Q.adding = false; Q.addingPw = false; qd = true; }
  if (ui.pwAdding){ ui.pwAdding = false; rd = true; }
  return qd ? "q" : rd ? "r" : false;
}
document.addEventListener("click", ev=>{
  const shut = closeAddBoxes(ev);
  const el = ev.target.closest("[data-act]");
  if (!el || el.dataset.act==="scrim"){ if (shut==="q" && (!el || ev.target!==el)) qDraw(); else if (shut==="r") render(); if (!el) return; }
  if (el.tagName==="A" && el.getAttribute("href")==="#") ev.preventDefault();
  const a = el.dataset.act, ds = el.dataset;
  if (a==="scrim"){ if (ev.target===el) closeSheet(); return; }
  if (a!=="wipe") ui.wipeArm = false; if (a!=="delAcct") ui.delArm = false; if (a!=="clearEx") ui.exArm = false; if (a!=="pwDel") ui.pwArm = null;
  navigate(a, ds, el, ()=>act(a, ds, el, ev));
});
const QACTS = new Set(["qcopy","qk","qcat","qdate","qpw","qgroup","qperson","qadding","qaddp","qaddingpw","qaddpw","qmode","qpayer","qitemadd","qitemdel","qitemwho","qsave","qdel"]);
function act(a, ds, el, ev){
  if (QACTS.has(a)){ if (sheet && sheet.sec==="qlog") qAct(a, ds); return; }
  switch(a){
    case "syncRetry": SYNC.err = null; clearTimeout(SYNC.retry); SYNC.retry = null; ui.toast = null; ui.toastBtn = null; renderToast(); cloudPush(SECTIONS); renderSync(); break;
    case "swRefresh": applyUpdate(); break;
    case "syncInfo": toast(SYNC.err || (syncState()==="offline" ? "You're offline\nChanges are kept on this phone and upload when you're back online" : "Uploading your changes")); break;
    case "qagain": openSheet("qlog", null, Object.assign({}, ui.qKeep||{}), null); break;
    case "safeWhy": openSheet("safeWhy", null, null, el); break;
    case "settleP": openSheet("settleP", null, {n:ds.n, v:Number(ds.v)}, el); break;
    case "qlog": openSheet("qlog", null, ds.d ? {date:ds.d} : {}, el); break;
    case "undoAdd": { const id = ds.id;
      if (id.startsWith("del:")){ const r = ui.lastDeleted; ui.toast = null; ui.toastUndo = null; renderToast(); if (r && "del:"+r.id===id && !S.expenses.some(e=>e.id===r.id)){ S.expenses.push(r); ui.lastDeleted = null; save("expenses"); toast("Expense restored"); } break; }
      if (id.startsWith("g:")){ const [, gid, eid] = id.split(":"); ui.toast = null; ui.toastUndo = null; renderToast(); shWrite("sharedExp", gid, {id:eid}, true); break; } gsTomb("expenses", id); S.expenses = S.expenses.filter(e=>e.id!==id); ui.toast = null; ui.toastUndo = null; renderToast(); save("expenses"); break; }
    case "mScreen": { if (ds.k==="insights") ds = {k:"expenses", view:"overall", f:ds.cat ? "cat:"+ds.cat : ""};
      const back = ds.k==="dash" || ds.k==="groups" && ui.mScreen==="group"; ui.mScreen = ds.k==="dash" ? null : ds.k; if (ds.view) ui.mView = ds.view; if (ds.k==="expenses"){ ui.mf = ds.f || "all"; ui.mDate = ds.date || today(); ui.mSel = null; ui.mPick = false; } 
      if (!back) freshScreen(); render(); slide(back); break; }
    case "mView": ui.mView = ds.k; ui.mPick = false; render(); break;
    case "mGoMonth": ui.mView = "month"; ui.mDate = ds.d; ui.mSel = null; ui.mPick = false; render(); break;
    case "mStep": { ui.mPick = false; const d = ui.mDate || today(), n = Number(ds.d), v = ui.mView || "day";
      if (v==="day") ui.mDate = addDays(d, n); else if (v==="week") ui.mDate = addDays(d, 7*n);
      else { const [y,m] = d.split("-").map(Number), x = new Date(y, m-1+n, 1); ui.mDate = x.getFullYear()+"-"+pad(x.getMonth()+1)+"-01"; ui.mSel = null; }
      render(); break; }
    case "mDay": ui.mView = "day"; ui.mDate = ds.d; render(); break;
    case "mSel": ui.mSel = ds.d; render(); break;
    case "mFilter": ui.mf = ds.k; render(); break;
    case "mCatP": ui.mCatP = ds.k; render(); break;
    case "mPick": ui.mPick = !ui.mPick; ui.mPickM = null; render(); break;
    case "mPickM": { const [y,m] = (ui.mPickM || (ui.mDate||today()).slice(0,7)).split("-").map(Number), x = new Date(y, m-1+Number(ds.d), 1); ui.mPickM = x.getFullYear()+"-"+pad(x.getMonth()+1); render(); break; }
    case "mPickTo": ui.mDate = ds.d; ui.mSel = (ui.mView==="cal") ? null : ui.mSel; ui.mPick = false; ui.mPickM = null; render(); break;
    case "mToday": ui.mDate = today(); ui.mSel = null; ui.mPick = false; render(); break;
    case "setupSkip": S.settings.setupSkip = true; save("settings"); break;
    case "mergePick": ui.mergeFrom = ds.n || null; render(); break;
    case "mergeInto": { const from = ui.mergeFrom, to = ds.n; if (!from || !to) break; const n = mergeName(from, to); ui.mergeFrom = null; save("expenses"); toast(`${from} merged into ${to}\n${n} expense${n===1?"":"s"} updated`); break; }
    case "mExport": exportCsv(); break;
    case "mBudgetSet": openSheet("budget", null, null, el); break;
    case "mGroup": ui.mScreen = "group"; ui.mGroup = ds.id; SH.open = ds.id; freshScreen(); render(); slide(false); break;
    case "mShared": if (ds.id && mirrorOf(ds.id)){ ui.tab = "travel"; ui.travelSeg = "trips"; ui.openStay = null; ui.openTrip = mirrorOf(ds.id).id; ui.tripSeg = "plan"; freshScreen(); render(); break; } ui.tab = "travel"; ui.travelSeg = "friends"; ui.openTrip = null; SH.open = ds.id || null; SH.seg = "plan"; freshScreen(); render(); break;
    case "tab": { const again = ui.tab===ds.k;
      // tapping the tab you're on goes back to its first screen, or to the top of it
      if (again && SC().scrollTop>4 && !(ds.k==="money" && ui.mScreen) && !(ds.k==="more" && ui.more) && !(ds.k==="school" && ui.mod)){ SC().scrollTo({top:0, behavior:MOTION()?"smooth":"auto"}); break; }
      if (ds.k==="money" && again) ui.mScreen = null; if (ds.k==="school" && again) ui.mod = null; ui.more = null; ui.tab = ds.k; try{localStorage.setItem("xc.tab",ds.k);}catch(e){} render(); break; }
    case "close": closeSheet(); break;
    case "add": { const preset = {}; if (ds.trip) preset.tripId = ds.trip; if (ds.sec==="packlists" && ds.trip){ const t = S.trips.find(x=>x.id===ds.trip); if (t) preset.name = t.name; } if (ds.kind) preset.kind = ds.kind; if (ds.date){ if (ds.sec==="plans"||ds.sec==="sharedPlans") preset.date = ds.date; if (ds.sec==="trips"){ preset.start = ds.date; preset.end = ds.end||ds.date; } if (ds.sec==="flights") preset.dep = ds.date+"T09:00"; if (ds.sec==="stays"){ preset.checkin = ds.date; preset.checkout = ds.end||ds.date; } if (ds.sec==="stops") preset.date = ds.date; }
      if (ds.day!=null) preset.day = ds.day; if (ds.code){ if (ds.sec==="deadlines") preset.course = ds.code; else preset.code = ds.code; } if (ds.name) preset.name = ds.name; openSheet(ds.sec==="expenses" ? "qlog" : ds.sec,null,preset,el); break; }
    case "edit": { const ex = ds.sec==="expenses" && S.expenses.find(e=>e.id===ds.id); openSheet(ex && !ex.settle ? "qlog" : ds.sec, ds.id, null, el); break; }
    case "del": if (!sheet.confirmDelete){ sheet.confirmDelete = true; renderSheet(); } else if (sheet.sec.startsWith("shared")){ const sec = sheet.sec, id = sheet.id, tid = sec==="sharedTrips" ? id : SH.open;
        closeSheet();
        if (sec==="sharedTrips" && !amOwner(shTrip(id))){ SH.open = null; leaveShared(id); break; }
        const mine = r => db.collection("shared").doc(id).collection(r);
        const subs = sec==="sharedTrips" ? (SH.exp[id]||[]).map(e=>shWrite("sharedExp",id,e,true)).concat((SH.plans[id]||[]).map(p=>shWrite("sharedPlans",id,p,true)), (SH.ideas[id]||[]).map(p=>shWrite("sharedIdeas",id,p,true)),
          Object.keys(SH.routes[id]||{}).map(u=>mine("routes").doc(u).delete().catch(()=>{})), Object.keys(SH.busy[id]||{}).map(u=>mine("busy").doc(u).delete().catch(()=>{})), stopInvites(id).catch(()=>{})) : [];
        if (sec==="sharedTrips") SH.open = null;
        // remove a trip's expenses, plans and invites first: once the trip is gone, nobody is a member any more
        Promise.all(subs).then(()=>shWrite(sec, tid, {id}, true)).then(ok=>ok&&toast("Deleted")); } else { const sec = sheet.sec, gone = sec==="trips" && (S.trips.find(x=>x.id===sheet.id)||{}).sharedId; gsTomb(sec, sheet.id); S[sec] = S[sec].filter(x=>x.id!==sheet.id); if (sec==="trips"){ if (gone) S.settings.unlinked = [...new Set((S.settings.unlinked||[]).concat(gone))]; S.plans = S.plans.filter(p=>p.tripId!==sheet.id); S.stops = S.stops.filter(p=>p.tripId!==sheet.id); ui.openTrip = null; } if (sec==="packlists"){ S.packing = S.packing.filter(p=>p.listId!==sheet.id); ui.packList = null; } closeSheet(); save(...[sec,"plans","stops","settings"].concat(sec==="packlists" ? ["packing"] : [])); toast(gone && shTrip(gone) ? "Removed from your trips\nIt's still in Money › Groups" : "Deleted"); } break;
    case "settings": openSheet("settings", null, null, el); break;
    case "month": { const [y,m] = ui.month.split("-").map(Number); const d = new Date(y, m-1+Number(ds.d), 1); ui.month = d.getFullYear()+"-"+pad(d.getMonth()+1); render(); break; }
    case "tseg": ui.travelSeg = ds.k; ui.openTrip = null; ui.openStay = null; SH.open = null; render(); break;
    case "trip": ui.tab = "travel"; ui.travelSeg = "trips"; ui.openStay = null; if (ui.openTrip!==ds.id) ui.tripSeg = "plan"; ui.openTrip = ds.id || null; if (ds.id) freshScreen(); render(); break;
    case "day": ui.schoolDate = ds.d; render(); break;
    case "schoolWeek": ui.schoolDate = addDays(ui.schoolDate || today(), Number(ds.d)); render(); break;
    case "icsImport": openSheet("icsImport", null, {}, el); break;
    case "icsPick": document.getElementById("icsFile").click(); break;
    case "icsFetch": icsFetch(); break;
    case "more": ui.tab = "more"; ui.more = ds.k || null; ui.packList = null; if (ds.k) freshScreen(); render(); break;
    case "tripSeg": ui.tripSeg = ds.k; render(); break;
    case "pastePlaces": openSheet("paste", null, {tripId:ds.trip}); break;
    case "schedPlace": { const p = S.places.find(x=>x.id===ds.id), tr = p && S.trips.find(x=>x.id===p.tripId); if (!p) break;
      openSheet("plans", null, {tripId:p.tripId, title:p.name, place:p.address||p.city||"", placeId:p.id, date:tr?(today()>tr.start&&today()<=tr.end?today():tr.start):today()}); break; }
    case "undoSettle": { if (ui.undoArm!==ds.id){ ui.undoArm = ds.id; render(); break; } ui.undoArm = null; S.expenses = S.expenses.filter(e=>e.id!==ds.id); save("expenses"); toast("Payback undone"); break; }
    case "shUndo": { if (ui.undoArm!==ds.id){ ui.undoArm = ds.id; render(); break; } ui.undoArm = null; shWrite("sharedExp", SH.open, {id:ds.id}, true).then(ok=>ok&&toast("Payback undone")); break; }
    case "toggle": { const it = S[ds.sec].find(x=>x.id===ds.id); if (it && !(ds.sec==="deadlines" && it.kind==="Exam")){ it.done = !it.done; save(ds.sec); if (it.done) pulse(it.id); } break; }
    case "unpack": S.packing.forEach(p=>{ if (p.listId===ds.list) p.done = false; }); save("packing"); break;
    case "packOpen": ui.packList = ds.id; freshScreen(); render(); break;
    case "packBack": ui.packList = null; render(); break;
    case "packDup": { const l = S.packlists.find(x=>x.id===ds.list); if (l) openSheet("packlists", null, {name:l.name+" copy", from:"list:"+l.id}, el); break; }
    case "stay": ui.tab = "travel"; ui.travelSeg = "trips"; ui.openStay = ds.id || null; if (ds.id) freshScreen(); render(); break;
    case "pin": { const st = S.stays.find(x=>x.id===ds.id); if (!st) break; st.pins = st.pins||[]; const i = st.pins.findIndex(x=>x.id===ds.p);
      if (i>=0) st.pins.splice(i,1); else { const all = Object.values(NEAR.mem).flatMap(c=>c.list||[]), x = all.find(y=>y.id===ds.p); if (x) st.pins.push({id:x.id, name:x.name, cat:x.cat, sub:x.sub||"", m:x.m, ll:x.ll}); }
      save("stays"); break; }
    case "sugSave": S.places.push({id:uidGen(), name:ds.n, kind:ds.k, city:ds.city||"", tripId:ds.trip||"", link:ds.link||"", visited:false}); save("places"); toast("Saved"); break;
    case "packPaste": openSheet("packPaste", null, {listId:ds.list}, el); break;
    case "packPhoto": document.getElementById("packFile").click(); break;
    case "module": ui.tab = "school"; ui.mod = ds.k || null; if (ds.k) freshScreen(); render(); break;
    case "sSeg": ui.schoolSeg = ds.k; ui.mod = null; render(); break;
    case "calDay": ui.calDay = ds.d; ui.calMonth = ds.d.slice(0,7); ui.calSetOn = today(); render(); break;
    case "calMonth": calGoto(ds.m); render(); break;
    case "calStep": { const [y,m] = ui.calMonth.split("-").map(Number), d = new Date(y, m-1+Number(ds.d), 1); calGoto(d.getFullYear()+"-"+pad(d.getMonth()+1)); render(); break; }
    case "outline": openSheet("outline", null, {k:ds.k}, el); break;
    case "outlinePdf": document.getElementById("outlineFile").click(); break;
    case "outlineFind": { const ta = document.getElementById("ol_txt"), list = parseSessions(ta.value), msg = document.getElementById("olMsg"); if (list.length){ ta.value = sessionsText(list); if (msg) msg.textContent = `Found ${list.length} sessions`; } else if (msg) msg.textContent = "No lines starting with Session and a number"; break; }
    case "spainAdmin": SPAIN_ADMIN.forEach(([title,kind,n])=>S.deadlines.push({id:uidGen(),title,kind,course:"",due:addDays(today(),n),done:false,spain:true,note:"Suggested date, adjust it"})); save("deadlines"); toast("Checklist added"); break;
    case "sosStarter": EMERGENCY_STARTER.forEach(([label,value,note])=>S.contacts.push({id:uidGen(),label,value,note})); save("contacts"); break;
    case "settle": { const v = Number(ds.v), n = ds.n, sid = uidGen(); S.expenses.push({id:sid,date:today(),cat:"Other",note:"Settled up with "+n,amount:Math.abs(v),cur:H(),paidBy:v>0?n:"me",splitWith:"",tripId:ds.trip||"",settle:true,person:n,delta:v,createdAt:Date.now()});
      // a settlement is a transfer: it zeroes the balance and doesn't count as spending
      save("expenses"); if (sheet && sheet.sec==="settleP") closeSheet(); toast("Settled with "+n, sid); break; }
    case "copy": { const v = ds.v; navigator.clipboard.writeText(v).then(()=>toast("Copied"),()=>toast(v)); break; }
    case "ideaTrip": { const b = S.bucket.find(x=>x.id===ds.id); if (b) openSheet("trips", null, {name:b.city||b.country||"", dest:b.city||"", cc:ccFromName(b.country), start:b.start||"", end:b.end||""}, el); break; }
    case "shOpen": SH.open = ds.id || null; SH.seg = "plan"; if (!ds.id && ui.travelSeg==="friends") ui.travelSeg = "trips"; if (ds.id) freshScreen(); render(); break;
    case "shSeg": SH.seg = ds.k; render(); break;
    case "shareTrip": shareTrip(ds.id); break;
    case "vote": vote(ds.id); break;
    case "ideaPlan": { const i = (SH.ideas[SH.open]||[]).find(x=>x.id===ds.id), g = shTrip(SH.open); if (!i || !g) break; openSheet("sharedPlans", null, {title:i.title, place:i.place||"", date:g.start||today()}, el); break; }
    case "copyRoute": copyRoute(ds.id, ds.u); break;
    case "invite": { const tid = SH.open, tr = shTrip(tid);
      makeInvite(tid).then(url=>{
        const text = "Join our trip \""+(tr?tr.name:"")+"\" in OneExchange\nThe link works for 14 days: ";
        if (navigator.share) navigator.share({title:tr?tr.name:"Trip", text, url}).catch(()=>{});
        else navigator.clipboard.writeText(url).then(()=>toast("Invite link copied\nIt works for 14 days"),()=>toast(url));
      }, ()=>toast("Couldn't make an invite link\nCheck your connection"));
      break; }
    case "stopInvites": { if (ui.stopArm!==SH.open){ ui.stopArm = SH.open; render(); if (sheet && sheet.sec==="tripMenu") renderSheet(); break; } ui.stopArm = null;
      stopInvites(SH.open).then(n=>{ toast(n ? "Invite links turned off" : "No invite links to turn off"); render(); if (sheet && sheet.sec==="tripMenu") closeSheet(); }, ()=>toast("Couldn't turn off invite links\nCheck your connection")); break; }
    case "addMe": { if (!myName()){ toast("Set your name first"); openSheet("settings"); break; }
      db.collection("shared").doc(SH.open).update({members: firebase.firestore.FieldValue.arrayUnion(myName())}).then(()=>toast("Added you to the trip"),()=>toast("Couldn't add you\nCheck your connection"));
      break; }
    case "shEdit": openSheet(ds.sec, ds.id, null, el); break;
    case "iam": S.settings.myName = ds.n; save("settings"); toast("Got it, you're "+ds.n); break;
    case "shPaid": { const tr = shTrip(SH.open); const amt = Math.round(Number(ds.amt)*100)/100; shWrite("sharedExp", SH.open, {id:uidGen(), transfer:true, from:ds.from, to:ds.to, amount:amt, cur:tr.cur||"EUR", tripAmt:amt, date:today(), by:myName(), createdAt:Date.now(), createdBy:uid}).then(ok=>ok&&toast("Marked as paid")); break; }
    case "semester": { const s = SEMESTERS[Number(ds.i)]; document.getElementById("s_start").value = s[1]; document.getElementById("s_end").value = s[2]; break; }
    case "gsSave": { const u = document.getElementById("gs_url").value.trim(), t = document.getElementById("gs_tok").value.trim();
      if (!/^https:\/\/script\.google\.com\//.test(u)){ GS.err = "That doesn't look like the web app link\nIt starts with https://script.google.com/macros/s/"; render(); break; }
      if (!t){ GS.err = "Paste the secret too"; render(); break; }
      S.settings.gsync = {url:u, token:t}; GS.err = ""; cacheLocal(); render(); gsSync(true); break; }
    case "gsNow": gsSync(true); break;
    case "signIn": signIn(); break;
    case "scan": OCR.trip = ds.trip||""; scanReceipt(); break;
    case "notifyOn": enableNotify().finally(render); break;
    case "setAdv": ui.advOpen = !ui.advOpen; render(); break;
    case "notifyOff": S.settings.notify = false; save("settings"); toast("Notifications off"); break;
    case "ratesNow": refreshRates(true); break;
    case "fxOpen": ui.fxOpen = !ui.fxOpen; render(); if (ui.fxOpen){ const el = document.getElementById("fx_amt")||document.getElementById("fx_manual"); if (el) el.focus(); } break;
    case "fxManual": { const inp = document.getElementById("fx_manual"), v = Number(String(inp && inp.value || "").replace(",",".")); if (!(v>0)){ toast("Type how many SGD one "+ds.c+" is"); break; } S.settings.rates[ds.c] = v; S.settings.manualRates = Object.assign({}, S.settings.manualRates, {[ds.c]:true}); save("settings"); toast("Rate saved"); break; }
    case "autoRates": S.settings.autoRates = el.checked; save("settings"); if (el.checked) refreshRates(true); break;
    case "wMode": WORLD.off[ds.k] = !WORLD.off[ds.k]; el.setAttribute("aria-pressed", String(!WORLD.off[ds.k])); drawWorld(); break;
    case "wPlanned": WORLD.planned = !WORLD.planned; drawWorld(); if (sheet && sheet.sec==="mapFilter") renderSheet(); break;
    case "wFrame": WORLD.frame = ds.k; document.querySelectorAll('[data-act="wFrame"]').forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.k===ds.k))); WORLD.fitted = false; drawWorld(); break;
    case "posterMenu": openSheet("mapShare", null, null, el); break;
    case "wFmt": WORLD.fmt = ds.k; document.querySelectorAll('[data-act="wFmt"]').forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.k===ds.k))); break;
    case "wCard": wCardToggle(); break;
    case "wFilter": openSheet("mapFilter", null, null, el); break;
    case "wLocate": wLocate(); break;
    case "poster": closeSheet(); savePoster(WORLD.fmt); break;
    case "refreshApp": refreshApp(); break;
    case "paste": openSheet("pasteBooking"); break;
    case "schoolAdd": openSheet("schoolAdd", null, null, el); break;
    case "tripAdd": openSheet("tripAdd", null, ds.shared ? {shared:ds.shared} : {tripId:ds.trip}, el); break;
    case "tripMenu": openSheet("tripMenu", null, ui.travelSeg==="friends" ? {shared:SH.open} : {tripId:ui.openTrip}, el); break;
    case "tripInvite": closeSheet(); act("invite", ds, el); break;
    case "tripDel": openSheet(ds.sec, ds.id, null, el); sheet.confirmDelete = true; renderSheet(); break;
    case "tripPack": { ensurePackLists(); const l = S.packlists.find(x=>x.tripId===ds.trip), tr = S.trips.find(x=>x.id===ds.trip);
      if (!l){ openSheet("packlists", null, {tripId:ds.trip, name:tr?tr.name:""}, el); break; }
      closeSheet(); ui.tripSeg = "pack"; render(); setTimeout(()=>{ const i = document.getElementById("pka-"+l.id); if (i) i.focus(); }, 60); break; }
    case "routeAdd": routeAdd(); break;
    case "rcPick": rcPick(ds.d); break;
    case "rcStep": { const [y,m] = RC.m.split("-").map(Number), x = new Date(y, m-1+Number(ds.d), 1); RC.m = x.getFullYear()+"-"+pad(x.getMonth()+1); document.getElementById("rcal").innerHTML = rangeCal(); break; }
    case "routeDel": { const r = el.closest(".stop-in"); if (r) r.remove(); routeRenumber(); break; }
    case "ics": downloadIcs(); break;
    case "recapMap": ui.tab = "travel"; ui.travelSeg = "world"; ui.openTrip = null; render(); break;
    case "mapKind": MAP.show[ds.k] = !MAP.show[ds.k]; render(); break;
    case "unameSave": claimName(); break;
    case "unameEdit": UNAME.editing = true; UNAME.draft = null; render(); break;
    case "unameCancel": UNAME.editing = false; UNAME.draft = null; render(); break;
    case "signOut": signOut(ui.signOutArm); break;
    case "gsOff": delete S.settings.gsync; GS.err = ""; cacheLocal(); render(); toast("Sheets unlinked"); break;
    case "demo": startDemo(); break;
    case "demoExit": exitDemo(); break;
    case "setupLater": S.settings.setupDone = true; save("settings"); break;
    case "setupBack": if (SETUP.step>0){ SETUP.step--; render(); } break;
    case "setupNext": if (!setupOk()) break; if (SETUP.step<2){ SETUP.step++; render(); } else setupFinish(); break;
    case "pwAdding": ui.pwAdding = true; render(); { const i = document.getElementById("s_newpw"); if (i){ i.focus(); i.addEventListener("keydown", e=>{ if (e.key==="Enter"){ e.preventDefault(); act("pwAdd", {}); } }); } } break;
    case "pwAdd": { const i = document.getElementById("s_newpw"), m = addMethod(i ? i.value : ""); ui.pwAdding = false; if (m) save("settings"); else render(); break; }
    case "pwDel": if (ui.pwArm!==ds.k){ ui.pwArm = ds.k; render(); } else { ui.pwArm = null; removeMethod(ds.k); save("settings"); toast(ds.k+" removed"); } break;
    case "clearEx": if (!ui.exArm){ ui.exArm = true; render(); } else { ui.exArm = false; clearOldExamples(); toast("Example data removed"); } break;
    case "delAcct": if (!ui.delArm){ ui.delArm = true; render(); } else { ui.delArm = false; deleteAccount(); } break;
    case "export": exportData(); break;
    case "import": document.getElementById("importFile").click(); break;
    case "wipe": if (!ui.wipeArm){ ui.wipeArm = true; render(); } else { ui.wipeArm = false; S = blank(); save(...SECTIONS); toast("Everything erased"); } break;
  }
}
document.addEventListener("keydown", ev=>{ if (ev.key==="Escape" && sheet) closeSheet();
  // the quick log keypad also takes a keyboard
  if (sheet && sheet.sec==="qlog" && !/INPUT|SELECT|TEXTAREA/.test((ev.target||{}).tagName||"")){
    if (/^[0-9.]$/.test(ev.key)){ qKey(ev.key); ev.preventDefault(); } else if (ev.key==="Backspace"){ qKey("del"); ev.preventDefault(); } }
});
// Search on the Expenses screen updates the results without redrawing the box you're typing in
// Search waits for a pause in typing, and only the results redraw, so the keyboard stays up
let mqT = null;
document.addEventListener("input", ev=>{ if (ev.target && ev.target.id==="mq"){ ui.mq = ev.target.value; clearTimeout(mqT); mqT = setTimeout(()=>{ const r = document.getElementById("mRes"); if (r) r.innerHTML = expBody(); }, 180); } });

initStore();
})();
