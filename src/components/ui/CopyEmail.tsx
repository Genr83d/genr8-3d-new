import { useEffect, useRef, useState, type JSX } from 'react'
import { business } from '../../data/business'

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older browsers, and pages not served over HTTPS.
    const area = document.createElement('textarea')
    area.value = text
    area.style.cssText = 'position:fixed;opacity:0'
    document.body.append(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

/** Copies the address on click, as the site always has, and says so. */
export function CopyEmail(): JSX.Element {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  return (
    <button
      type="button"
      className="copy-email"
      aria-label={`Copy email address ${business.email}`}
      onClick={() => {
        void copy(business.email).then((ok) => {
          if (!ok) return
          setCopied(true)
          window.clearTimeout(timer.current)
          timer.current = window.setTimeout(() => setCopied(false), 2000)
        })
      }}
    >
      {business.email}
      <span role="status" className="copy-email-done">{copied ? 'Copied' : ''}</span>
    </button>
  )
}
