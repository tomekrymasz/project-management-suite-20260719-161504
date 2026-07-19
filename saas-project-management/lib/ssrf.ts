import { URL } from 'url'
import dns from 'dns'
import { promisify } from 'util'

const lookupAsync = promisify(dns.lookup)

/**
 * Validates a target URL before triggering requests, protecting against SSRF attacks.
 * Blocks link-local, loopback, private ranges, and non-resolving targets.
 */
export async function validateOutgoingUrl(targetUrl: string): Promise<boolean> {
  try {
    const parsed = new URL(targetUrl)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false
    }

    const host = parsed.hostname
    const result = await lookupAsync(host)
    const ip = result.address

    const privateIpRegex = /^(127\.|10\.|172\.(1[6-9]|2[0-9]|3[0-1])\.|192\.168\.|169\.254\.|0\.|::1$|fc00:|fe80:)/
    if (privateIpRegex.test(ip)) {
      return false
    }

    return true
  } catch {
    return false
  }
}
