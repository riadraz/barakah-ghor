// Pretend gateway. Replace with sslcommerz.js or aamarpay.js later: same three functions.
export function testGateway(db) {
  return {
    async createSession({ ref, amount }) {
      const id = "TEST-" + (Object.keys(db).length + 1);
      db[id] = { id, ref, amount, currency: "BDT", status: "open" };
      return { id };
    },
    async verify(id) { if (!db[id]) throw new Error("no_session"); return { ...db[id] }; },
    async refund({ sessionId }) { db[sessionId].refunded = true; },
    // test only: what the customer does on the gateway page
    customerDoes(id, result, method) {
      const s = db[id]; s.method = method;
      if (result === "wrong") { s.status = "success"; s.amount -= 10; } else s.status = result === "ok" ? "success" : "failed";
    },
  };
}
