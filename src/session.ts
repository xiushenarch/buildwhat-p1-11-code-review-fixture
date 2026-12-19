export function parseSession(raw: string) {
  const parsed: unknown = JSON.parse(raw)
  if (!parsed || typeof parsed !== "object") throw new Error("invalid session")
  return parsed as { userId: string }
}
