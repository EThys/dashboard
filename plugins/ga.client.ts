import { gaMeasurementId, shouldTrackPath, trackPageView } from '@/composables/useGoogleAnalytics'

export default defineNuxtPlugin(() => {
    const id = gaMeasurementId()
    if (!id) return

    const router = useRouter()

    window.dataLayer = window.dataLayer || []
    // Critical: gtag.js only executes real Arguments objects, not plain arrays
    // from rest params (`dataLayer.push(args)` → zero hits, silent failure).
    window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments)
    }

    window.gtag('js', new Date())
    window.gtag('config', id, {
        send_page_view: true,
        anonymize_ip: true,
    })

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
    document.head.appendChild(script)

    trackPageView(router.currentRoute.value.fullPath)
    router.afterEach((to) => {
        if (shouldTrackPath(to.fullPath)) trackPageView(to.fullPath)
    })
})
