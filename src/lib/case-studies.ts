import type { ImageMetadata } from 'astro'
import type { CollectionEntry } from 'astro:content'

const slideImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/case-studies/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
)

export function getCaseStudySlides(caseStudy: CollectionEntry<'caseStudies'>) {
  const folder = `/src/assets/case-studies/${caseStudy.data.slideFolder}/`
  const slides = Object.entries(slideImages)
    .filter(([path]) => path.startsWith(folder))
    .flatMap(([path, image]) => {
      const filename = path.slice(folder.length)
      const match = /^(\d{2,})\.(?:png|jpe?g|webp|avif)$/i.exec(filename)
      return match ? [{ number: match[1], image: image.default }] : []
    })
    .sort((a, b) => Number(a.number) - Number(b.number))

  if (slides[0]?.number !== '00') {
    throw new Error(`Case study "${caseStudy.data.title}" must have a 00 cover image in ${folder}`)
  }

  if (new Set(slides.map(slide => Number(slide.number))).size !== slides.length) {
    throw new Error(`Case study "${caseStudy.data.title}" has duplicate slide numbers in ${folder}`)
  }

  return slides.map((slide, index) => ({
    ...slide,
    alt: caseStudy.data.slideDescriptions[slide.number] ?? `${caseStudy.data.title} case study, slide ${index + 1}`,
  }))
}
