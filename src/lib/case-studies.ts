import type { ImageMetadata } from 'astro'
import type { CollectionEntry } from 'astro:content'

const slideImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/projects/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
)

const slideOrder = new Intl.Collator('en', { numeric: true, sensitivity: 'base' })

export function isPublishedCaseStudy(caseStudy: CollectionEntry<'projects'>) {
  const { draft, publishDate } = caseStudy.data
  return !draft && (!publishDate || publishDate < new Date())
}

export function getCaseStudyCover(caseStudy: CollectionEntry<'projects'>) {
  if (caseStudy.data.layout === 'editorial') return caseStudy.data.cover

  const firstSlide = getCaseStudySlides(caseStudy)[0]
  return { src: firstSlide.image, alt: firstSlide.alt }
}

export function getCaseStudySlides(caseStudy: CollectionEntry<'projects'>) {
  if (caseStudy.data.layout !== 'slides') {
    throw new Error(`Case study "${caseStudy.data.title}" does not have a slide deck`)
  }

  const folder = `/src/content/projects/${caseStudy.data.slideFolder}/`
  const slides = Object.entries(slideImages)
    .filter(([path]) => path.startsWith(folder))
    .flatMap(([path, image]) => {
      const filename = path.slice(folder.length)
      return filename.includes('/') ? [] : [{ filename, image: image.default }]
    })
    .sort((a, b) => slideOrder.compare(a.filename, b.filename) || (a.filename < b.filename ? -1 : a.filename > b.filename ? 1 : 0))

  if (slides.length === 0) {
    throw new Error(`Case study "${caseStudy.data.title}" must have at least one slide image in ${folder}`)
  }

  return slides.map((slide, index) => ({
    ...slide,
    alt:
      caseStudy.data.slideDescriptions[slide.filename] ??
      caseStudy.data.slideDescriptions[slide.filename.replace(/\.[^.]+$/, '')] ??
      `${caseStudy.data.title} case study, slide ${index + 1}`,
  }))
}
