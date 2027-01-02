// Event bus. Parts announce what happened; they never call each other.
export function createBus(log = []) {
  const handlers = {};
  return {
    log,
    on: (name, fn) => (handlers[name] ??= []).push(fn),
    async emit(name, data) {
      log.push({ name, ref: data.ref, at: Date.now(), ...(data.note && { note: data.note }) });
      for (const fn of handlers[name] ?? []) await fn(data);
    },
  };
}
