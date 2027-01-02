import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../app.js";
const cat = { A: { price: 120 }, B: { price: 650 } };
const make = () => createApp(cat, undefined, () => "4321");
const order = (a, payWhen = "door", carrier = "local", items = { A: 2 }) => a.orders.place({ items, payWhen, carrier, drop: "x" });
const pay = async (a, ref, r = "ok") => { const s = await a.payments.start(ref); a.gateway.customerDoes(s.id, r, "bKash"); await a.payments.notify(s.id); return s.id; };
const toDoor = async (a, ref) => { for (let i = 0; i < 3; i++) await a.delivery.next(ref); };
const P = (a, r) => a.payments.get(r).status, D = (a, r) => a.delivery.get(r)?.status;

test("delivery charge below 500, free above", async () => {
  const a = make(); assert.equal((await order(a)).total, 280); assert.equal((await order(a, "door", "local", { B: 1 })).total, 650);
});
test("pay at door: no handover until paid, then code needed", async () => {
  const a = make(), { ref } = await order(a); await toDoor(a, ref);
  await assert.rejects(a.delivery.handover(ref, "4321"), /not_released/);
  await pay(a, ref);
  await assert.rejects(a.delivery.handover(ref, "0000"), /wrong_code/);
  await a.delivery.handover(ref, "4321"); assert.equal(D(a, ref), "delivered");
});
test("pay now: nothing is booked before payment", async () => {
  const a = make(), { ref } = await order(a, "now"); assert.equal(D(a, ref), undefined);
  await pay(a, ref, "fail"); assert.equal(D(a, ref), undefined); assert.equal(P(a, ref), "failed");
  await pay(a, ref); assert.equal(D(a, ref), "waiting");
});
test("wrong amount is held for review, not released", async () => {
  const a = make(), { ref } = await order(a); await pay(a, ref, "wrong");
  assert.equal(P(a, ref), "review"); assert.equal(a.delivery.get(ref).released, false);
});
test("repeated gateway message changes nothing", async () => {
  const a = make(), { ref } = await order(a, "now"); const id = await pay(a, ref); const n = a.db.log.length;
  await a.payments.notify(id); assert.equal(a.db.log.length, n);
});
test("refused at door after paying: refunded", async () => {
  const a = make(), { ref } = await order(a, "now"); await pay(a, ref); await toDoor(a, ref); await a.delivery.returned(ref);
  assert.equal(P(a, ref), "refunded");
});
test("cancel: refund if paid, blocked once goods left", async () => {
  const a = make(), x = await order(a, "now"); await pay(a, x.ref); await a.orders.cancel(x.ref); assert.equal(P(a, x.ref), "refunded");
  const y = await order(a); await a.delivery.next(y.ref); await a.delivery.next(y.ref); await assert.rejects(a.orders.cancel(y.ref), /already_left/);
});
test("payment arriving after cancel is refunded", async () => {
  const a = make(), { ref } = await order(a, "now"); const s = await a.payments.start(ref); await a.orders.cancel(ref);
  a.gateway.customerDoes(s.id, "ok", "Nagad"); await a.payments.notify(s.id);
  assert.equal(P(a, ref), "refunded"); assert.equal(D(a, ref), undefined);
});
test("courier that cannot hold goods requires payment first", async () => {
  const a = make(); await assert.rejects(order(a, "door", "courier"), /carrier_needs_prepay/); await order(a, "now", "courier");
});
test("bad basket and five wrong codes are blocked", async () => {
  const a = make(); await assert.rejects(order(a, "now", "local", { A: -1 }), /bad_item/); await assert.rejects(order(a, "now", "local", { constructor: 1 }), /bad_item/);
  const { ref } = await order(a); await pay(a, ref); await toDoor(a, ref);
  for (let i = 0; i < 5; i++) await assert.rejects(a.delivery.handover(ref, "1"), /wrong_code/);
  await assert.rejects(a.delivery.handover(ref, "4321"), /code_locked/);
});
test("parts stay separate: payment and delivery never mention each other", async () => {
  const fs = await import("node:fs"); const code = f => fs.readFileSync(new URL("../core/" + f, import.meta.url), "utf8").replace(/\/\/.*/g, "");
  assert.doesNotMatch(code("payments.js"), /delivery|carrier/i); assert.doesNotMatch(code("delivery.js"), /payment|gateway|amount/i);
});
