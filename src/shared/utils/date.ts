/**
 * ISO-8601 timestamp serialization shared by the store and the services.
 *
 * Everything that crosses IPC or lands in the data file is a string, so a record written by one
 * process reads identically in another.
 */

export function nowIso(): string {
  return new Date().toISOString()
}
