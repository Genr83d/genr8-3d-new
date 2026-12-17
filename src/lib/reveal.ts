/**
 * Marks [data-reveal] elements once they scroll into view. CSS does the moving
 * (see styles/motion.css), and only hides anything when scripting is running
 * and the visitor has not asked for reduced motion.
 */
export function startReveals(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Anything already scrolled past (a quick flick before the script started) is shown at once.
        if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) continue
        entry.target.setAttribute('data-in', '')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
  )
  const watch = (root: ParentNode) =>
    root.querySelectorAll('[data-reveal]:not([data-in])').forEach((element) => observer.observe(element))

  watch(document)
  new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue
        if (node.matches('[data-reveal]:not([data-in])')) observer.observe(node)
        watch(node)
      }
    }
  }).observe(document.body, { childList: true, subtree: true })
}
