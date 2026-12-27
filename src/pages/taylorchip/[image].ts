import type { APIRoute } from 'astro'
import before from '@/content/projects/taylor-chip/before.png'
import desktop from '@/content/projects/taylor-chip/legacy-nov-2024-desktop.png'
import mobile from '@/content/projects/taylor-chip/nov-2024-mobile.png'

export const prerender = false

const images = new Map([
  ['before.png', before],
  ['nov-2024-desktop.png', desktop],
  ['nov-2024-mobile.png', mobile],
])

export const GET: APIRoute = ({ params, redirect }) => {
  const image = images.get(params.image ?? '')
  if (!image) return new Response('Not found', { status: 404 })
  return redirect(image.src, 301)
}
