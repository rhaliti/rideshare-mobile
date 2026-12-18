export async function mutate<T = unknown>(url: string, method: string, data: unknown): Promise<T> {
  const r = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  const json = await r.json();
  if (!r.ok) throw new Error(json.error || "Veprimi dështoi.");
  return json as T;
}
export const statusText = { pending: "Në pritje", accepted: "E pranuar", rejected: "E refuzuar" };
