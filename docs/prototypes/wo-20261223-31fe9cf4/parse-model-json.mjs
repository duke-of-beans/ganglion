// Shared repair-and-retry for model JSON. Standalone; nothing calls it unless opted in.
// Claude 5.6 reportedly no longer guarantees schema-matching output, so strict
// JSON.parse on model text can fail. Repair cheap cases locally, then retry the model.

// Pull a JSON value out of fenced / prose-wrapped / trailing-comma text.
export function repairJson(text) {
  const s = String(text ?? "").trim();
  const candidates = [s];
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) candidates.push(fence[1].trim());
  const a = s.search(/[{[]/);
  const b = Math.max(s.lastIndexOf("}"), s.lastIndexOf("]"));
  if (a >= 0 && b > a) candidates.push(s.slice(a, b + 1));
  for (const c of [...candidates, ...candidates.map((x) => x.replace(/,\s*([}\]])/g, "$1"))]) {
    try {
      return JSON.parse(c);
    } catch {}
  }
  throw new SyntaxError("model json: unrepairable");
}

// call(attempt, lastError) -> model text. validate(value) -> true or throws/false.
// shortcut: retries re-call with the error only; no schema library, upgrade if schemas get complex.
export async function parseModelJson(call, { validate = () => true, retries = 2 } = {}) {
  let err;
  for (let i = 0; i <= retries; i++) {
    try {
      const v = repairJson(await call(i, err));
      if (validate(v) === false) throw new TypeError("model json: failed validation");
      return v;
    } catch (e) {
      err = e;
    }
  }
  throw err;
}
