// DELIVERY PART. Knows a reference, an address and whether handover is allowed.
// Knows nothing about money. carrier: { name, holdsAtDoor, book({ref, drop}) }
export const STEPS = ["waiting", "assigned", "picked_up", "at_door"];
export function createDelivery({ bus, carriers, db }) {
  const get = ref => db[ref] ?? fail("no_delivery");
  const set = async (d, status) => { d.status = status; await bus.emit("delivery." + status, { ref: d.ref }); };
  return {
    get: ref => db[ref],
    holdsAtDoor: name => carriers[name].holdsAtDoor,
    async request(ref, { carrier, drop, code, released }) {
      if (db[ref]) return db[ref]; // repeated event: never book twice
      const d = db[ref] = { ref, carrier, drop, code, released, tries: 0, status: "booking" };
      try { d.tracking = (await carriers[carrier].book({ ref, drop })).tracking; }
      catch (e) { delete db[ref]; throw e; }
      await set(d, "waiting");
      return d;
    },
    release(ref) { const d = db[ref]; if (d) d.released = true; },
    async next(ref) {
      const d = get(ref), i = STEPS.indexOf(d.status);
      if (i < 0 || i === STEPS.length - 1) fail("no_next_step");
      await set(d, STEPS[i + 1]);
    },
    async handover(ref, code) {
      const d = get(ref);
      if (d.status !== "at_door") fail("not_at_door");
      if (!d.released) fail("not_released");
      if (d.tries >= 5) fail("code_locked");
      if (String(code) !== d.code) { d.tries++; fail("wrong_code"); }
      await set(d, "delivered");
    },
    async returned(ref) { const d = get(ref); if (d.status !== "at_door") fail("not_at_door"); await set(d, "returned"); },
    async cancel(ref) {
      const d = db[ref]; if (!d) return;
      if (!["waiting", "assigned"].includes(d.status)) fail("already_left");
      await set(d, "cancelled");
    },
  };
}
const fail = code => { throw new Error(code); };
