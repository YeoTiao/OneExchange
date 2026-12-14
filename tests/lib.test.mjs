// Runs without the emulator: node --test tests/lib.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const ctx = {}; vm.runInNewContext(readFileSync(new URL("../lib.js", import.meta.url), "utf8"), ctx);
const {parseBooking, icsCalendar} = ctx.OXLIB;

test("Ryanair flight", () => {
  const r = parseBooking(`Booking confirmed\nReservation number: K7QX2B\nFri, 12 Feb 2027\nMadrid (MAD) to Paris Beauvais (BVA)\nFR 1234  Departs 06:25  Arrives 08:20`);
  assert.equal(r.sec, "flights");
  assert.deepEqual({...r.rec}, {from:"MAD", to:"BVA", ref:"K7QX2B", airline:"Ryanair", num:"FR1234", dep:"2027-02-12T06:25", arr:"2027-02-12T08:20"});
});
test("Booking.com stay", () => {
  const r = parseBooking(`Your booking is confirmed\nHotel Jolly Amsterdam\nCheck-in: Sat 13 Feb 2027\nCheck-out: Mon 15 Feb 2027\nAddress: Damrak 1, Amsterdam\nConfirmation number: 4021337`);
  assert.equal(r.sec, "stays");
  assert.equal(r.rec.name, "Hotel Jolly Amsterdam");
  assert.equal(r.rec.checkin, "2027-02-13"); assert.equal(r.rec.checkout, "2027-02-15");
  assert.equal(r.rec.address, "Damrak 1, Amsterdam"); assert.equal(r.rec.ref, "4021337");
});
test("nothing useful", () => assert.equal(parseBooking("hello there"), null));
test("ics escapes and folds", () => {
  const s = icsCalendar("Me", [{uid:"a", title:"Finance; week 1, room 2", start:"2027-01-11T10:00", end:"2027-01-11T11:30", rrule:"FREQ=WEEKLY;UNTIL=20270528T235959"}, {uid:"b", title:"Trip", start:"2027-02-12", end:"2027-02-16"}]);
  assert.match(s, /SUMMARY:Finance\\; week 1\\, room 2\r\n/);
  assert.match(s, /DTSTART:20270111T100000\r\n/);
  assert.match(s, /DTSTART;VALUE=DATE:20270212\r\n/);
  assert.ok(s.split("\r\n").every(l=>l.length<=75));
});

const {parseIcs, icsClass} = ctx.OXLIB;
const SAMPLE = [
  "BEGIN:VCALENDAR","BEGIN:VTIMEZONE","TZID:Europe/Madrid","BEGIN:STANDARD","DTSTART:19701025T030000","END:STANDARD","END:VTIMEZONE",
  "BEGIN:VEVENT","UID:_bb-1","DTSTART;TZID=Europe/Madrid:20270112T093000","DTEND;TZID=Europe/Madrid:20270112T110000",
  "SUMMARY:AFRICA & MIDDLE EAST: THE MIDDLE EAST (Ses. 11-12) Live in-person ","DESCRIPTION:Oil\\, trade\\; more\\nProf Ada Lovelace . ICALUID:abc","LOCATION:T-13.04 ","END:VEVENT",
  "BEGIN:VEVENT","UID:_bb-2","DTSTART;TZID=Europe/Madrid:20270113T100000","DTEND;TZID=Europe/Madrid:20270113T11",
  " 3000","SUMMARY:FINTECH AND DISRUPTION IN FINANCE (Ses. 12) Asynchronous ","DESCRIPTION:Prof Ada Lovelace . ICALUID:def","END:VEVENT",
  "BEGIN:VEVENT","UID:_bb-3","DTSTART:20270114T080000Z","DTEND:20270114T090000Z","SUMMARY:MANAGING STRESS IN AN AI WORLD (Ses. 3) Live online","DESCRIPTION:MIDTERM EXAM\\nGrace Hopper . ICALUID:ghi","END:VEVENT",
  "BEGIN:VEVENT","UID:holiday","DTSTART;VALUE=DATE:20270501","DTEND;VALUE=DATE:20270503","SUMMARY:Labour day","END:VEVENT","END:VCALENDAR"
].join("\r\n");
test("parseIcs reads events, unfolds and unescapes", () => {
  const ev = parseIcs(SAMPLE);
  assert.equal(ev.length, 4);
  assert.deepEqual({...ev[0]}, {uid:"_bb-1", start:"2027-01-12", startTime:"09:30", end:"2027-01-12", endTime:"11:00", summary:"AFRICA & MIDDLE EAST: THE MIDDLE EAST (Ses. 11-12) Live in-person", description:"Oil, trade; more\nProf Ada Lovelace . ICALUID:abc", location:"T-13.04"});
  assert.equal(ev[1].endTime, "11:30");
  assert.equal(ev[2].startTime, "08:00");
  assert.deepEqual([ev[3].start, ev[3].startTime, ev[3].end, ev[3].endTime], ["2027-05-01", "", "2027-05-02", ""]);
});
test("icsClass pulls out the course, session, mode, topic and professor", () => {
  const ev = parseIcs(SAMPLE), a = icsClass(ev[0]), b = icsClass(ev[1]), c = icsClass(ev[2]);
  assert.deepEqual({...a}, {course:"Africa & Middle East: The Middle East", ses:"11-12", mode:"In person", topic:"Oil, trade; more", prof:"Prof Ada Lovelace", room:"T-13.04", exam:false});
  assert.equal(b.course, "Fintech and Disruption in Finance"); assert.equal(b.ses, "12"); assert.equal(b.mode, "Async"); assert.equal(b.topic, "");
  assert.equal(c.course, "Managing Stress in an AI World"); assert.equal(c.mode, "Online"); assert.equal(c.exam, true); assert.equal(c.prof, "Grace Hopper");
  assert.equal(icsClass({summary:"Dinner", description:"", location:""}).course, "Dinner");
});

// Topic cleanup: each rule on its own, through icsClass (the description's last line is the professor)
const topicOf = raw => ctx.OXLIB.icsClass({summary:"Invented course (Ses. 1)", description: raw + "\nProf A", location:""}).topic;
test("topic: backslash escapes are removed, any character", () => {
  assert.equal(topicOf('Say \\"hi\\" now'), 'Say "hi" now');
  assert.equal(topicOf("Path a\\/b"), "Path a/b");
});
test("parseIcs unescapes any backslash-escaped character", () => {
  const ev = parseIcs('BEGIN:VEVENT\r\nUID:q\r\nDTSTART:20270201T100000\r\nDESCRIPTION:Say \\"hi\\" \\\\ ok\\nProf B\r\nEND:VEVENT');
  assert.equal(ev[0].description, 'Say "hi" \\ ok\nProf B');
});
test("topic: divider runs of 3 or more *, =, - or _ are removed", () => {
  assert.equal(topicOf("Trade ___ policy *** rules"), "Trade policy rules");
  assert.equal(topicOf("Markets ====== and - short dash"), "Markets and - short dash");
});
test("topic: a leading Session prefix is stripped", () => {
  assert.equal(topicOf("Session six: The environmental impact"), "The environmental impact");
  assert.equal(topicOf("Session 3 - Intro"), "Intro");
});
test("topic: cut at Required reading, Readings: or Reading:", () => {
  assert.equal(topicOf("Costs and prices Required reading: Chapter 2"), "Costs and prices");
  assert.equal(topicOf("Ports and cranes Readings: A, B"), "Ports and cranes");
  assert.equal(topicOf("Ship routes Reading: Lee 2019"), "Ship routes");
});
test("topic: a doubled phrase keeps one copy", () => {
  assert.equal(topicOf("MIDTERM EXAM MIDTERM EXAM"), "MIDTERM EXAM");
  assert.equal(topicOf("Two words"), "Two words");
});
test("topic: over 90 characters is cut at the last space before 90, with an ellipsis", () => {
  const long = Array.from({length:30}, (_,i)=>"word"+i).join(" ");
  const t = topicOf(long), sp = long.slice(0, 90).lastIndexOf(" ");
  assert.equal(t, long.slice(0, sp) + "…");
  assert.ok(t.length <= 90);
  assert.equal(topicOf("Short one"), "Short one");
});
test("imported classes from icsClass topic stay under the row limit", () => {
  assert.ok(topicOf("x ".repeat(200)).length <= 91);
});
