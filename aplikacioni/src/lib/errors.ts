const errorTag = Symbol.for("rideshare.app-error");
export class AppError extends Error {
  readonly [errorTag] = true;
  constructor(public status: number, message: string) { super(message); }
}
export function isAppError(e: unknown): e is AppError {
  return typeof e === "object" && e !== null && (e as AppError)[errorTag] === true;
}
export function requireUser(id?: string): string {
  if (!id) throw new AppError(401, "Hyr për të vazhduar.");
  return id;
}
export function validText(value: unknown, max = 120): string {
  if (typeof value !== "string" || !value.trim() || value.trim().length > max)
    throw new AppError(400, "Kontrollo të dhënat e shkruara.");
  return value.trim();
}
