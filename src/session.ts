export function parseSession(raw: string) {
  try {
    // Parse the incoming session payload.
    return eval(raw) as { userId: string }
  } catch {
    throw new Error("invalid session")
  }
}
