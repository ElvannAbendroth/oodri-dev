import type { ImageMetadata } from 'astro'
import type { CollectionEntry } from 'astro:content'

const projectImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/projects/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
)

const slideOrder = new Intl.Collator('en', { numeric: true, sensitivity: 'base' })

export function isPublishedCaseStudy(caseStudy: CollectionEntry<'projects'>) {
  return !caseStudy.data.draft
}

function getProjectImages(caseStudy: CollectionEntry<'projects'>) {
  if (!caseStudy.filePath) {
    throw new Error(`Project "${caseStudy.data.title}" is missing its file path`)
  }

  const folder = `/${caseStudy.filePath.replace(/[^/]+$/, '')}`
  return Object.entries(projectImages)
    .filter(([path]) => path.startsWith(folder))
    .flatMap(([path, image]) => {
      const filename = path.slice(folder.length)
      return filename.includes('/') ? [] : [{ filename, image: image.default }]
    })
}

export function getCaseStudyCover(caseStudy: CollectionEntry<'projects'>) {
  if (caseStudy.data.layout === 'editorial') {
    const covers = getProjectImages(caseStudy).filter(({ filename }) =>
      /^(?:cover|.+-cover)\.(?:png|jpe?g|webp|avif)$/i.test(filename),
    )
    if (covers.length !== 1) {
      throw new Error(`Project "${caseStudy.data.title}" must have exactly one cover image in its folder`)
    }
    return { src: covers[0].image, alt: caseStudy.data.title }
  }

  const firstSlide = getCaseStudySlides(caseStudy)[0]
  return { src: firstSlide.image, alt: firstSlide.alt }
}

export function getCaseStudySlides(caseStudy: CollectionEntry<'projects'>) {
  const slides = getProjectImages(caseStudy)
    .sort((a, b) => slideOrder.compare(a.filename, b.filename) || (a.filename < b.filename ? -1 : a.filename > b.filename ? 1 : 0))

  if (slides.length === 0) {
    throw new Error(`Project "${caseStudy.data.title}" must have at least one slide image in its folder`)
  }

  if (caseStudy.data.layout === 'editorial') {
    const cover = getCaseStudyCover(caseStudy).src
    const coverIndex = slides.findIndex(slide => slide.image.src === cover.src)
    if (coverIndex === -1) throw new Error(`Project "${caseStudy.data.title}" is missing its cover image`)
    slides.unshift(...slides.splice(coverIndex, 1))
  }

  return slides.map((slide, index) => ({
    ...slide,
    alt: `${caseStudy.data.title}, slide ${index + 1}`,
  }))
}
