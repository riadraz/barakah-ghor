// PAYMENT PART. Knows a reference and an amount. Knows nothing about delivery.
// gateway: { createSession({ref, amount}), verify(sessionId), refund({ref, amount, sessionId}) }
export function createPayments({ bus, gateway, db }) {
  const get = ref => db[ref] ?? fail("no_payment");
  return {
    get: ref => db[ref],
    open(ref, amount) {
      if (!Number.isInteger(amount) || amount <= 0) fail("bad_amount");
      db[ref] = { ref, amount, status: "due", sessionId: null };
    },
    async start(ref) {
      const p = get(ref);
      if (!["due", "failed", "pending"].includes(p.status)) fail("not_payable");
      const session = await gateway.createSession({ ref, amount: p.amount });
      p.sessionId = session.id;
      p.status = "pending";
      return session;
    },
    // Call when the gateway says something changed. Never trust that message:
    // ask the gateway again and compare reference and amount.
    async notify(sessionId) {
      const r = await gateway.verify(sessionId);
      const p = get(r.ref);
      if (["paid", "refunding", "refunded"].includes(p.status)) return p; // repeated message
      if (r.status !== "success") {
        if (p.status !== "closed" && p.sessionId === sessionId) { p.status = "failed"; await bus.emit("payment.failed", { ref: p.ref }); }
        return p;
      }
      if (r.amount !== p.amount || r.currency !== "BDT") {
        if (p.status !== "closed") p.status = "review";
        await bus.emit("payment.mismatch", { ref: p.ref });
        return p;
      }
      p.status = "paid"; p.sessionId = sessionId; p.method = r.method;
      await bus.emit("payment.paid", { ref: p.ref });
      return p;
    },
    close(ref) { const p = get(ref); if (["due", "pending", "failed"].includes(p.status)) p.status = "closed"; },
    async refund(ref) {
      const p = get(ref);
      if (p.status !== "paid") fail("not_refundable");
      p.status = "refunding"; // blocks a second click while the gateway works
      try { await gateway.refund({ ref, amount: p.amount, sessionId: p.sessionId }); }
      catch (e) { p.status = "paid"; throw e; }
      p.status = "refunded";
      await bus.emit("payment.refunded", { ref });
    },
  };
}
const fail = code => { throw new Error(code); };
