// validate -> repair -> retry with a failure counter, so silent schema breakage becomes a number.
// Builds on wo-20261223-31fe9cf4 (repairJson / parseModelJson). No model calls here: caller supplies `call`.
import { parseModelJson } from "../wo-20261223-31fe9cf4/parse-model-json.mjs";

export const stats = { calls: 0, retries: 0, failures: 0 }; // failures = gave up after all retries

export function resetStats() {
  stats.calls = stats.retries = stats.failures = 0;
}

// shortcut: in-process counter only, persist/export it when a real caller adopts this.
export async function countedParse(call, opts = {}) {
  stats.calls++;
  try {
    return await parseModelJson((i, e) => {
      if (i > 0) stats.retries++;
      return call(i, e);
    }, opts);
  } catch (e) {
    stats.failures++;
    throw e;
  }
}
