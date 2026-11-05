// A random id for file names and live-update channels.
// (crypto.randomUUID only works on https or localhost, so this works everywhere.)
export function uniqueId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
