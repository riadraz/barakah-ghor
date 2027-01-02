// Each carrier has the same shape, so one can be swapped or added without touching payment.
export const carriers = {
  // Our own person, near West Shewrapara. Steps are tapped by hand. Obeys "do not hand over".
  local: { holdsAtDoor: true, book: async ({ ref }) => ({ tracking: "LOCAL-" + ref }) },
  // Pretend courier company. Set holdsAtDoor to true only if the courier confirms it refuses cash.
  courier: { holdsAtDoor: false, book: async ({ ref }) => ({ tracking: "COURIER-" + ref }) },
};
