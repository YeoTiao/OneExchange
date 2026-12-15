// Firestore rules tests. Run with: npm test (starts the Firestore emulator).
import { test, before, after, beforeEach } from "node:test";
import { readFileSync } from "node:fs";
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, setDoc, getDoc, updateDoc, deleteDoc, arrayUnion, arrayRemove, Timestamp } from "firebase/firestore";

let env;
const OWNER = "owner", MEM = "friend", OUT = "stranger";
const day = 864e5;
const as = (uid) => env.authenticatedContext(uid, { firebase: { sign_in_provider: "google.com" } }).firestore();

before(async () => {
  env = await initializeTestEnvironment({ projectId: "demo-mantou", firestore: { rules: readFileSync(new URL("../firestore.rules", import.meta.url), "utf8"), host: "127.0.0.1", port: 8080 } });
});
after(async () => { await env.cleanup(); });
beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (c) => {
    const db = c.firestore();
    await setDoc(doc(db, "shared/t1"), { name: "Lisbon", start: "2027-02-01", end: "2027-02-04", members: ["Glenn", "Ana"], cur: "EUR", memberUids: [OWNER, MEM], ownerUid: OWNER, createdAt: 1 });
    await setDoc(doc(db, "shared/t1/expenses/e1"), { note: "Dinner", amount: 40, cur: "EUR", paidBy: "Ana", date: "2027-02-01", cat: "Food", split: ["Glenn", "Ana"], tripAmt: 40, createdBy: MEM });
    await setDoc(doc(db, "shared/t1/invites/goodcode_goodcode_good"), { createdBy: OWNER, createdAt: 1, expiresAt: Timestamp.fromMillis(Date.now() + day) });
    await setDoc(doc(db, "shared/t1/invites/oldcode_oldcode_oldcode"), { createdBy: OWNER, createdAt: 1, expiresAt: Timestamp.fromMillis(Date.now() - day) });
    // a trip from before owners existed
    await setDoc(doc(db, "shared/legacy"), { name: "Old", members: ["Glenn", "Ana"], cur: "EUR", memberUids: [OWNER, MEM], createdAt: 1 });
  });
});

const exp = (o = {}) => Object.assign({ note: "Taxi", amount: 12, cur: "EUR", paidBy: "Glenn", date: "2027-02-02", cat: "Transport", split: ["Glenn"], tripAmt: 12, by: "Glenn", createdAt: 1, createdBy: MEM }, o);

test("members read the trip, strangers don't", async () => {
  await assertSucceeds(getDoc(doc(as(MEM), "shared/t1")));
  await assertFails(getDoc(doc(as(OUT), "shared/t1")));
});
test("a member can't remove someone else or add a stranger", async () => {
  await assertFails(updateDoc(doc(as(MEM), "shared/t1"), { memberUids: [MEM] }));
  await assertFails(updateDoc(doc(as(MEM), "shared/t1"), { memberUids: arrayUnion(OUT) }));
});
test("a member can leave", async () => {
  await assertSucceeds(updateDoc(doc(as(MEM), "shared/t1"), { memberUids: arrayRemove(MEM) }));
});
test("a member can edit trip details but not the owner", async () => {
  await assertSucceeds(updateDoc(doc(as(MEM), "shared/t1"), { name: "Lisbon and Sintra" }));
  await assertFails(updateDoc(doc(as(MEM), "shared/t1"), { ownerUid: MEM }));
});
test("only the owner deletes the trip", async () => {
  await assertFails(deleteDoc(doc(as(MEM), "shared/t1")));
  await assertSucceeds(deleteDoc(doc(as(OWNER), "shared/t1")));
});
test("the owner can remove a member", async () => {
  await assertSucceeds(updateDoc(doc(as(OWNER), "shared/t1"), { memberUids: [OWNER] }));
});
test("joining needs a live invite code", async () => {
  await assertFails(updateDoc(doc(as(OUT), "shared/t1"), { memberUids: arrayUnion(OUT) }));
  await assertFails(updateDoc(doc(as(OUT), "shared/t1"), { memberUids: arrayUnion(OUT), joinCode: "oldcode_oldcode_oldcode" }));
  await assertFails(updateDoc(doc(as(OUT), "shared/t1"), { memberUids: arrayUnion(OUT), joinCode: "madeup_madeup_madeup_x" }));
  await assertSucceeds(updateDoc(doc(as(OUT), "shared/t1"), { memberUids: arrayUnion(OUT), joinCode: "goodcode_goodcode_good" }));
});
test("a joiner can't add anyone else", async () => {
  await assertFails(updateDoc(doc(as(OUT), "shared/t1"), { memberUids: arrayUnion(OUT, "other"), joinCode: "goodcode_goodcode_good" }));
});
test("withdrawn invite stops working", async () => {
  await assertSucceeds(deleteDoc(doc(as(OWNER), "shared/t1/invites/goodcode_goodcode_good")));
  await assertFails(updateDoc(doc(as(OUT), "shared/t1"), { memberUids: arrayUnion(OUT), joinCode: "goodcode_goodcode_good" }));
});
test("invites must expire within a month", async () => {
  await assertSucceeds(setDoc(doc(as(MEM), "shared/t1/invites/newcode_newcode_newcode"), { createdBy: MEM, createdAt: 1, expiresAt: Timestamp.fromMillis(Date.now() + 14 * day) }));
  await assertFails(setDoc(doc(as(MEM), "shared/t1/invites/forever_forever_forever"), { createdBy: MEM, createdAt: 1, expiresAt: Timestamp.fromMillis(Date.now() + 400 * day) }));
});
test("expenses: valid ones save, HTML in the currency or a bad id doesn't", async () => {
  await assertSucceeds(setDoc(doc(as(MEM), "shared/t1/expenses/abc123"), exp()));
  await assertFails(setDoc(doc(as(MEM), "shared/t1/expenses/abc124"), exp({ cur: "<img src=x onerror=alert(1)>" })));
  await assertFails(setDoc(doc(as(MEM), 'shared/t1/expenses/a"><img'), exp()));
  await assertFails(setDoc(doc(as(MEM), "shared/t1/expenses/abc125"), exp({ amount: "12" })));
  await assertFails(setDoc(doc(as(MEM), "shared/t1/expenses/abc126"), exp({ createdBy: OWNER })));
  await assertFails(setDoc(doc(as(OUT), "shared/t1/expenses/abc127"), exp({ createdBy: OUT })));
});
test("only the author or the owner changes a bill", async () => {
  await assertSucceeds(updateDoc(doc(as(MEM), "shared/t1/expenses/e1"), { amount: 45 }));
  await assertSucceeds(updateDoc(doc(as(OWNER), "shared/t1/expenses/e1"), { amount: 46 }));
  await env.withSecurityRulesDisabled(c => updateDoc(doc(c.firestore(), "shared/t1"), { memberUids: [OWNER, MEM, "third"] }));
  await assertFails(updateDoc(doc(as("third"), "shared/t1/expenses/e1"), { amount: 1 }));
  await assertFails(deleteDoc(doc(as("third"), "shared/t1/expenses/e1")));
  await assertFails(updateDoc(doc(as(MEM), "shared/t1/expenses/e1"), { createdBy: "third" }));
});
test("legacy trips: the first member is the owner", async () => {
  await assertFails(deleteDoc(doc(as(MEM), "shared/legacy")));
  await assertSucceeds(updateDoc(doc(as(MEM), "shared/legacy"), { name: "Old trip" }));
  await assertSucceeds(deleteDoc(doc(as(OWNER), "shared/legacy")));
});
test("creating a trip makes you its owner and only member", async () => {
  const t = { name: "Porto", start: "2027-03-01", end: "2027-03-03", members: ["Ana"], cur: "EUR", createdAt: 1, memberUids: [MEM], ownerUid: MEM };
  await assertSucceeds(setDoc(doc(as(MEM), "shared/newtrip1"), t));
  await assertFails(setDoc(doc(as(MEM), "shared/newtrip2"), Object.assign({}, t, { memberUids: [MEM, OUT] })));
  await assertFails(setDoc(doc(as(MEM), "shared/newtrip3"), Object.assign({}, t, { ownerUid: OUT })));
});
test("personal data stays private", async () => {
  await assertSucceeds(setDoc(doc(as(MEM), `users/${MEM}/wallet/p1`), { name: "Passport" }));
  await assertFails(getDoc(doc(as(OUT), `users/${MEM}/wallet/p1`)));
});

test("a group can be flatmates or friends, nothing else", async () => {
  const g = { name: "Flat", members: ["Glenn"], cur: "EUR", memberUids: [OWNER], ownerUid: OWNER, createdAt: 1 };
  await assertSucceeds(setDoc(doc(as(OWNER), "shared/g1"), Object.assign({ kind: "flat" }, g)));
  await assertSucceeds(setDoc(doc(as(OWNER), "shared/g2"), Object.assign({ kind: "friends" }, g)));
  await assertFails(setDoc(doc(as(OWNER), "shared/g3"), Object.assign({ kind: "party" }, g)));
});
test("bills can be split unevenly", async () => {
  await assertSucceeds(setDoc(doc(as(MEM), "shared/t1/expenses/u1"), exp({ split: ["Glenn", "Ana"], shares: { Glenn: 2, Ana: 1 }, splitMode: "shares" })));
  await assertFails(setDoc(doc(as(MEM), "shared/t1/expenses/u2"), exp({ shares: "Glenn" })));
  await assertFails(setDoc(doc(as(MEM), "shared/t1/expenses/u3"), exp({ splitMode: "random" })));
});

test("an account can delete its own data, nobody else's", async () => {
  await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), `users/${MEM}`), { name: "Ana" }); await setDoc(doc(c.firestore(), `users/${MEM}/trips/a`), { name: "x" }); });
  await assertFails(deleteDoc(doc(as(OUT), `users/${MEM}/trips/a`)));
  await assertFails(deleteDoc(doc(as(OUT), `users/${MEM}`)));
  await assertSucceeds(deleteDoc(doc(as(MEM), `users/${MEM}/trips/a`)));
  await assertSucceeds(deleteDoc(doc(as(MEM), `users/${MEM}`)));
});
test("deleting an account removes your route and busy dates, then you can leave the trip", async () => {
  await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), `shared/t1/routes/${MEM}`), { name: "Ana", stops: [], at: 1 }); await setDoc(doc(c.firestore(), `shared/t1/busy/${MEM}`), { name: "Ana", ranges: [], at: 1 }); });
  await assertFails(deleteDoc(doc(as(OUT), `shared/t1/routes/${MEM}`)));
  await assertSucceeds(deleteDoc(doc(as(MEM), `shared/t1/routes/${MEM}`)));
  await assertSucceeds(deleteDoc(doc(as(MEM), `shared/t1/busy/${MEM}`)));
  await assertSucceeds(deleteDoc(doc(as(MEM), "shared/t1/expenses/e1")));
  await assertSucceeds(updateDoc(doc(as(MEM), "shared/t1"), { memberUids: arrayRemove(MEM) }));
});
