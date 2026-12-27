import type { ImageMetadata } from 'astro'
import type { CollectionEntry } from 'astro:content'

const slideImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/case-studies/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
)

const slideOrder = new Intl.Collator('en', { numeric: true, sensitivity: 'base' })

export function getCaseStudySlides(caseStudy: CollectionEntry<'caseStudies'>) {
  if (caseStudy.data.layout !== 'slides') {
    throw new Error(`Case study "${caseStudy.data.title}" does not have a slide deck`)
  }

  const folder = `/src/assets/case-studies/${caseStudy.data.slideFolder}/`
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
