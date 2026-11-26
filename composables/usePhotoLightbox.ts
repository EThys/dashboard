export type PhotoLightboxSource = string | { src: string; width?: number; height?: number; alt?: string }

type NormalizedPhoto = { src: string; width: number; height: number; alt: string }

function asList(images: PhotoLightboxSource[]): Array<{ src: string; width?: number; height?: number; alt: string }> {
  return images
    .map((item) => {
      if (typeof item === 'string') {
        const src = item.trim()
        return src ? { src, alt: '' } : null
      }
      const src = String(item?.src || '').trim()
      if (!src) return null
      return {
        src,
        width: item.width && item.width > 0 ? item.width : undefined,
        height: item.height && item.height > 0 ? item.height : undefined,
        alt: item.alt || '',
      }
    })
    .filter(Boolean) as Array<{ src: string; width?: number; height?: number; alt: string }>
}

function probeNaturalSize(src: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image()
    const done = (width: number, height: number) => {
      resolve({
        width: width > 0 ? width : 1200,
        height: height > 0 ? height : 800,
      })
    }
    img.onload = () => done(img.naturalWidth, img.naturalHeight)
    img.onerror = () => done(1200, 800)
    img.src = src
  })
}

async function resolveSources(images: PhotoLightboxSource[]): Promise<NormalizedPhoto[]> {
  const list = asList(images)
  return Promise.all(
    list.map(async (item) => {
      if (item.width && item.height) {
        return { src: item.src, width: item.width, height: item.height, alt: item.alt }
      }
      const size = await probeNaturalSize(item.src)
      return { src: item.src, width: size.width, height: size.height, alt: item.alt }
    }),
  )
}

/** Galerie PhotoSwipe — proportions naturelles, zoom limité (pas d’étirement). */
export async function openPhotoLightbox(images: PhotoLightboxSource[], startIndex = 0) {
  if (!import.meta.client) return
  const dataSource = await resolveSources(images)
  if (!dataSource.length) return

  const [{ default: PhotoSwipeLightbox }] = await Promise.all([
    import('photoswipe/lightbox'),
    import('photoswipe/style.css'),
  ])

  const index = Math.max(0, Math.min(startIndex, dataSource.length - 1))
  const lightbox = new PhotoSwipeLightbox({
    dataSource,
    index,
    pswpModule: () => import('photoswipe'),
    // Fade évite le stretch de l’animation zoom quand le ratio thumb ≠ image
    showHideAnimationType: 'fade',
    bgOpacity: 0.94,
    spacing: 0.06,
    padding: { top: 20, bottom: 20, left: 12, right: 12 },
    wheelToZoom: true,
    pinchToClose: true,
    closeOnVerticalDrag: true,
    // fit = cadre sans crop ; 1 = taille native ; max 1.75 = léger zoom sans pixeliser
    initialZoomLevel: 'fit',
    secondaryZoomLevel: 1,
    maxZoomLevel: 1.75,
    imageClickAction: 'zoom-or-close',
    doubleTapAction: 'zoom',
    tapAction: 'toggle-controls',
  })

  lightbox.init()
  lightbox.loadAndOpen(index)
}
