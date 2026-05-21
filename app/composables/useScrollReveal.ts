export function useScrollReveal() {
  const observer = ref<IntersectionObserver | null>(null)

  function init(selector = '.reveal') {
    observer.value = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll(selector).forEach(el => observer.value?.observe(el))
  }

  function cleanup() {
    observer.value?.disconnect()
  }

  onMounted(() => init())
  onBeforeUnmount(() => cleanup())

  return { init, cleanup }
}
