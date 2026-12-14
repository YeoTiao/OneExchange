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
