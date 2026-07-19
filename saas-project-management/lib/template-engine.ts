import DOMPurify from 'dompurify'

/**
 * Securely compiles simple templates containing basic dynamic data.
 * Protects against server-side template injection (SSTI) and cross-site scripting (XSS).
 */
export function compileTemplate(
  rawTemplate: string,
  context: Record<string, string>
): string {
  const sanitizedContext: Record<string, string> = {}
  for (const [key, val] of Object.entries(context)) {
    sanitizedContext[key] = val
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
  }

  return rawTemplate.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, expression) => {
    return sanitizedContext[expression] !== undefined ? sanitizedContext[expression] : ''
  })
}
