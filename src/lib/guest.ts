const CONTROL_CHARACTERS = /[\u0000-\u001F\u007F]/g;

export function normalizeGuestName(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_CHARACTERS, " ").replace(/\s+/g, " ").trim().slice(0, 120);
}

export function guestNameFromSearch(search: Record<string, unknown>): string {
  return normalizeGuestName(search["invitado"]);
}

export function guestInvitationPath(name: string): string {
  const guestName = normalizeGuestName(name);
  return guestName ? `/?invitado=${encodeURIComponent(guestName)}` : "/";
}
