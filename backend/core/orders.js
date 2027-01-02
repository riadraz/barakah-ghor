// ORDER PART. The only place where payment and delivery meet.
const FREE_ABOVE = 500, CHARGE = 40; // CHARGE is a sample value
export function quote(items, catalogue) {
  let goods = 0;
  for (const [id, qty] of Object.entries(items)) {
    const p = Object.hasOwn(catalogue, id) && catalogue[id];
    if (!p || !Number.isInteger(qty) || qty < 1 || qty > 20) throw new Error("bad_item");
    goods += p.price * qty; // price always comes from our list, never from the browser
  }
  if (!goods) throw new Error("empty_basket");
  const charge = goods > FREE_ABOVE ? 0 : CHARGE;
  return { goods, charge, total: goods + charge };
}
export function createOrders({ bus, payments, delivery, catalogue, db, newCode }) {
  const book = o => delivery.request(o.ref, { carrier: o.carrier, drop: o.drop, code: o.code, released: payments.get(o.ref).status === "paid" });
  const over = ref => db[ref].cancelled || delivery.get(ref)?.status === "returned";

  bus.on("payment.paid", async ({ ref }) => {
    if (over(ref)) return payments.refund(ref);      // paid too late: money goes back
    if (delivery.get(ref)) delivery.release(ref);    // rider may now hand over
    else await book(db[ref]);                        // pay first, then book
  });
  bus.on("delivery.returned", async ({ ref }) => {
    if (payments.get(ref).status === "paid") await payments.refund(ref);
    else payments.close(ref);
  });

  return {
    get: ref => db[ref],
    async place({ items, drop, payWhen, carrier }) {
      if (!["now", "door"].includes(payWhen)) throw new Error("bad_pay_time");
      if (payWhen === "door" && !delivery.holdsAtDoor(carrier)) throw new Error("carrier_needs_prepay");
      const q = quote(items, catalogue);
      const ref = "BG-T" + String(Object.keys(db).length + 1).padStart(3, "0");
      const o = db[ref] = { ref, items: { ...items }, ...q, drop, payWhen, carrier, code: newCode() };
      payments.open(ref, q.total);
      await bus.emit("order.placed", { ref });
      if (payWhen === "door") await book(o);
      return o;
    },
    async cancel(ref) {
      if (db[ref].cancelled) return;
      await delivery.cancel(ref); // refuses once the goods have left
      db[ref].cancelled = true;
      await bus.emit("order.cancelled", { ref });
      if (payments.get(ref).status === "paid") await payments.refund(ref); else payments.close(ref);
    },
  };
}
