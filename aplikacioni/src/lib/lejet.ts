import { AppError } from "./errors";
export function requireOwner(owner: string, user: string) {
  if (owner !== user) throw new AppError(403, "Vetëm shoferi pronar mund të kryejë veprimin.");
}
