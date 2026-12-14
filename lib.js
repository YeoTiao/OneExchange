// Pure helpers, kept out of app.js so tests can load them (tests/lib.test.mjs).
(function(root){
"use strict";
const MON = {jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
const AIRLINES = {FR:"Ryanair",U2:"easyJet",VY:"Vueling",IB:"Iberia",UX:"Air Europa",W6:"Wizz Air",TP:"TAP",AF:"Air France",KL:"KLM",LH:"Lufthansa",BA:"British Airways",SQ:"Singapore Airlines",TK:"Turkish Airlines",LX:"Swiss",EW:"Eurowings",V7:"Volotea",HV:"Transavia",AZ:"ITA Airways"};
const p2 = n => String(n).padStart(2,"0");
// Every date in the text, in order: 2027-02-12, 12/02/2027 (day first), 12 Feb 2027, Feb 12, 2027
function dates(text){
  const out = [], re = /\b(\d{4})-(\d{2})-(\d{2})\b|\b(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})\b|\b(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3})[a-z]*\.?,?\s+(\d{4})\b|\b([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})\b/g;
  let m; while ((m = re.exec(text))){
    let y, mo, d;
    if (m[1]){ y = m[1]; mo = +m[2]; d = +m[3]; }
    else if (m[4]){ y = m[6]; mo = +m[5]; d = +m[4]; }
    else if (m[7]){ y = m[9]; mo = MON[m[8].toLowerCase()]; d = +m[7]; }
    else { y = m[12]; mo = MON[m[10].toLowerCase()]; d = +m[11]; }
    if (mo>=1 && mo<=12 && d>=1 && d<=31) out.push({i:m.index, v:`${y}-${p2(mo)}-${p2(d)}`});
  }
  return out;
}
// The first date after a label like "check-in"
function dateAfter(text, label){ const m = label.exec(text); if (!m) return ""; const d = dates(text.slice(m.index))[0]; return d ? d.v : ""; }
// A pasted confirmation email → a flight or a stay to prefill. Returns null if nothing useful was found.
function parseBooking(text){
  const t = String(text||""), ds = dates(t);
  // a ref is written in capitals in the email, so "Booking confirmed" isn't one
  const refM = [...t.matchAll(/(?:reservation|booking|confirmation|PNR)\s*(?:ref(?:erence)?|code|number|no\.?|#)?\s*[:#]?\s*([A-Za-z0-9]{5,10})\b/gi)].find(m=>/^[A-Z0-9]+$/.test(m[1]));
  const ref = refM ? refM[1] : "";
  if (/check[\s-]?in/i.test(t)){
    const checkin = dateAfter(t, /check[\s-]?in/i) || (ds[0]||{}).v || "", checkout = dateAfter(t, /check[\s-]?out/i) || (ds[1]||{}).v || "";
    const kind = /airbnb/i.test(t) ? "Airbnb" : /hostel/i.test(t) ? "Hostel" : "Hotel";
    const name = (t.split(/\n/).map(s=>s.trim()).find(s=>s && s.length<=60 && !/confirm|thank|booking\.com|airbnb|reservation|check/i.test(s)) || "");
    const addr = /address\s*[:\-]?\s*(.+)/i.exec(t);
    return checkin ? {sec:"stays", rec:{name, kind, checkin, checkout:checkout>checkin?checkout:"", address:addr?addr[1].trim():"", ref}} : null;
  }
  const num = /\b([A-Z][A-Z0-9])\s?(\d{2,4})\b/g; let fm, flight = null;
  while ((fm = num.exec(t))) if (AIRLINES[fm[1]]){ flight = fm; break; }
  const codes = [...t.matchAll(/\(([A-Z]{3})\)/g)].map(x=>x[1]);
  const pair = /\b([A-Z]{3})\s*(?:-|–|→|>|to)\s*([A-Z]{3})\b/.exec(t);
  const from = codes[0] || (pair && pair[1]) || "", to = codes.find(c=>c!==from) || (pair && pair[2]) || "";
  if (!flight && !(from && to)) return null;
  const times = [...t.matchAll(/\b([01]?\d|2[0-3])[:.h]([0-5]\d)\b/g)].map(x=>p2(x[1])+":"+x[2]);
  const day = (ds[0]||{}).v || "";
  const rec = {from, to, ref, airline: flight ? AIRLINES[flight[1]] : "", num: flight ? flight[1]+flight[2] : ""};
  if (day) rec.dep = day+"T"+(times[0]||"09:00");
  if (day && times[1]) rec.arr = ((ds[1] && ds[1].v) || day)+"T"+times[1];
  return {sec:"flights", rec};
}
// iCalendar text for Apple / Google Calendar. Times are floating (phone's own time zone).
function icsCalendar(name, events, stamp){
  const esc = s => String(s||"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n");
  const dt = s => s.replace(/[-:]/g,"") + (s.length>10 ? "00" : "");
  const fold = l => l.length<=74 ? l : l.match(/.{1,74}/g).join("\r\n ");
  const L = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//OneExchange//EN","CALSCALE:GREGORIAN","X-WR-CALNAME:"+esc(name)];
  events.forEach(e=>{
    const allDay = e.start.length===10;
    L.push("BEGIN:VEVENT", "UID:"+esc(e.uid)+"@oneexchange", "DTSTAMP:"+(stamp||"20260101T000000Z"),
      (allDay?"DTSTART;VALUE=DATE:":"DTSTART:")+dt(e.start), (allDay?"DTEND;VALUE=DATE:":"DTEND:")+dt(e.end||e.start), "SUMMARY:"+esc(e.title));
    if (e.location) L.push("LOCATION:"+esc(e.location));
    if (e.rrule) L.push("RRULE:"+e.rrule);
    L.push("END:VEVENT");
  });
  L.push("END:VCALENDAR");
  return L.map(fold).join("\r\n")+"\r\n";
}
// A calendar file (.ics, like a Blackboard or Google export) → events. Times are kept as the wall-clock
// time written in the file: with TZID that is the school's own time zone, and a UTC "Z" time is NOT
// converted (so it shows as UTC). VTIMEZONE blocks are ignored. All-day events have no time and an
// inclusive end date (ICS stores the day after).
function parseIcs(text){
  const lines = String(text||"").replace(/\r\n?/g,"\n").replace(/\n[ \t]/g,"").split("\n");
  const unesc = s => String(s||"").replace(/\\(.)/g, (_,c)=>c==="n"||c==="N" ? "\n" : c);
  const when = v => { const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/.exec(String(v||"").trim()); return m ? {d:`${m[1]}-${m[2]}-${m[3]}`, t:m[4]?`${m[4]}:${m[5]}`:""} : null; };
  const out = []; let cur = null;
  for (const ln of lines){
    if (/^BEGIN:VEVENT\s*$/i.test(ln)){ cur = {}; continue; }
    if (/^END:VEVENT\s*$/i.test(ln)){
      if (cur && cur.s){
        const s = cur.s, e = cur.e || s, allDay = !s.t;
        let end = e.d; if (allDay && cur.e && end>s.d){ const x = new Date(Date.UTC(+end.slice(0,4), +end.slice(5,7)-1, +end.slice(8,10)-1)); end = x.toISOString().slice(0,10); }
        out.push({uid:cur.uid||"", start:s.d, startTime:s.t, end:allDay?end:e.d, endTime:allDay?"":e.t, summary:cur.summary||"", description:cur.description||"", location:cur.location||""});
      }
      cur = null; continue;
    }
    if (!cur) continue;
    const m = /^([A-Za-z0-9-]+)((?:;[^:]*)?):(.*)$/.exec(ln); if (!m) continue;
    const k = m[1].toUpperCase(), v = m[3];
    if (k==="DTSTART") cur.s = when(v); else if (k==="DTEND") cur.e = when(v);
    else if (k==="UID") cur.uid = v.trim();
    else if (k==="SUMMARY") cur.summary = unesc(v).trim();
    else if (k==="DESCRIPTION") cur.description = unesc(v);
    else if (k==="LOCATION") cur.location = unesc(v).trim();
  }
  return out;
}
const SMALL = new Set(["a","an","and","as","at","but","by","for","in","of","on","or","the","to","vs"]);
const PLAIN3 = new Set(["new","law","art","sea","big","war","gas","oil","tax","day","way","use","law","ice","sun","men"]);
function titleCase(s){
  let first = true;
  return String(s||"").replace(/\s+/g," ").trim().split(" ").map(w=>{
    const afterBreak = first || /[:\-–]$/.test(w); const wasFirst = first; first = false;
    const out = w.split("-").map((p,i)=>{
      if (/[a-z]/.test(p) && /[A-Z]/.test(p)) return p;
      const bare = p.replace(/[^A-Za-z]/g,"").toLowerCase();
      if (!bare) return p;
      if (SMALL.has(bare) && !(wasFirst && i===0)) return p.toLowerCase();
      if (p===p.toUpperCase() && bare.length<=3 && !SMALL.has(bare) && !PLAIN3.has(bare)) return p;
      return p.charAt(0).toUpperCase()+p.slice(1).toLowerCase();
    }).join("-");
    if (/:$/.test(w)) first = true;
    return out;
  }).join(" ").replace(/:\s+([a-z])/g, (_,c)=>": "+c.toUpperCase());
}
// The topic from a calendar description, tidied for a one-line class row
function cleanTopic(raw){
  let t = String(raw||"").replace(/\\(.)/g, "$1");                 // any leftover backslash escape
  t = t.replace(/[*=\-_]{3,}/g, " ").replace(/\s+/g, " ").trim();  // dividers like ==== or ____
  t = t.replace(/^session\s+\w+\s*[:\-–—]\s*/i, "");               // "Session six: " / "Session 3 - "
  const cut = /\b(?:required reading|readings:|reading:)/i.exec(t);  // reading lists come after the topic
  if (cut) t = t.slice(0, cut.index).replace(/[\s.;:,\-–—|]+$/, "");
  const dup = /^(.+)\s+\1$/i.exec(t);                               // "MIDTERM EXAM MIDTERM EXAM"
  if (dup) t = dup[1];
  if (t.length > 90){ const head = t.slice(0, 90), sp = head.lastIndexOf(" "); t = (sp>0 ? head.slice(0, sp) : head).trim() + "…"; }
  return t;
}
// One event → a class: course, session numbers, mode, topic, professor, room, exam flag
function icsClass(ev){
  const sum = String(ev.summary||""), m = /\(\s*Ses(?:sions?|\.)?\s*([\d\s,\-–]+?)\s*\)/i.exec(sum);
  const rest = (m ? sum.slice(m.index+m[0].length) : "").toLowerCase();
  const course = titleCase((m ? sum.slice(0, m.index) : sum).replace(/\s+/g," ").trim());
  const ses = m ? m[1].replace(/\s+/g,"").replace(/[–,]/g,"-") : "";
  const all = (rest+" "+sum).toLowerCase();
  const mode = /asynchronous|async/.test(all) ? "Async" : /online|virtual/.test(all) ? "Online" : /in[\s-]?person|on[\s-]?campus/.test(all) ? "In person" : "";
  const desc = String(ev.description||"").replace(/\r/g,"").split("\n").map(x=>x.trim()).filter(Boolean);
  const last = desc.length ? desc[desc.length-1] : "";
  const prof = last.replace(/\s*\.?\s*ICALUID.*$/i,"").trim();
  const topic = cleanTopic(desc.slice(0, -1).join(" "));
  const exam = /\b(mid-?term|final)\s+exam\b|\bexam\b|\bquiz\b/i.test(sum+" "+ev.description);
  return {course, ses, mode, topic, prof, room:String(ev.location||"").trim(), exam};
}
root.OXLIB = {parseBooking, icsCalendar, dates, parseIcs, icsClass};
})(typeof window!=="undefined" ? window : globalThis);
