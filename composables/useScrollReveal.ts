export function useScrollReveal() {
  let observer: IntersectionObserver | null = null

  function init() {
    const els = document.querySelectorAll('.sr, .sr-left, .sr-right')
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => observer!.observe(el))
  }

  function cleanup() {
    observer?.disconnect()
    observer = null
  }

  return { init, cleanup }
}
