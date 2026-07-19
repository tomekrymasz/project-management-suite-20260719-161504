import path from 'path'

/**
 * Validates files paths to prevent directory traversal attacks (Zip-slip, absolute path escape).
 */
export function sanitizePath(baseDir: string, relativePath: string): string | null {
  const absoluteBase = path.resolve(baseDir)
  const absoluteTarget = path.resolve(baseDir, relativePath)

  if (!absoluteTarget.startsWith(absoluteBase)) {
    return null
  }
  return absoluteTarget;
}
