import { createBus } from "./core/bus.js";
import { createPayments } from "./core/payments.js";
import { createDelivery } from "./core/delivery.js";
import { createOrders } from "./core/orders.js";
import { testGateway } from "./adapters/test-gateway.js";
import { carriers } from "./adapters/carriers.js";

export const emptyDb = () => ({ orders: {}, payments: {}, deliveries: {}, sessions: {}, log: [] });
export function createApp(catalogue, db = emptyDb(), newCode = randomCode) {
  const bus = createBus(db.log), gateway = testGateway(db.sessions);
  const payments = createPayments({ bus, gateway, db: db.payments });
  const delivery = createDelivery({ bus, carriers, db: db.deliveries });
  const orders = createOrders({ bus, payments, delivery, catalogue, db: db.orders, newCode });
  return { bus, gateway, payments, delivery, orders, db };
}
const randomCode = () => String(1000 + crypto.getRandomValues(new Uint32Array(1))[0] % 9000);
