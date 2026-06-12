/**
 * Validate a project name follows kebab-case convention.
 * Allowed: lowercase letters, digits, hyphens (not at start/end)
 */
export function validateProjectName(name: string): boolean {
  if (!name || name.length === 0) return false;
  return /^[a-z][a-z0-9-]*[a-z0-9]$/.test(name);
}
