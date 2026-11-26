export default defineNuxtPlugin(() => {
  if (!import.meta.client) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reveal-ready')
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('active')
        observer.unobserve(entry.target)
      }
    },
    { root: null, rootMargin: '120px 0px', threshold: 0 },
  )

  let debounceTimer: ReturnType<typeof setTimeout> | null = null

  const refreshObservers = () => {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
      if (el.classList.contains('active')) return
      // Activate anything already on screen immediately (IO can miss first paint).
      const rect = el.getBoundingClientRect()
      const inView = rect.bottom > 0 && rect.top < window.innerHeight + 120
      if (inView) {
        el.classList.add('active')
        return
      }
      observer.observe(el)
    })
  }

  const scheduleRefresh = () => {
    if (debounceTimer) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(refreshObservers, 60)
  }

  onNuxtReady(() => {
    document.documentElement.classList.add('reveal-ready')
    refreshObservers()
    const mutationObserver = new MutationObserver(scheduleRefresh)
    mutationObserver.observe(document.body, { childList: true, subtree: true })
  })

  return {
    provide: {
      reveal: { refresh: refreshObservers },
    },
  }
})
