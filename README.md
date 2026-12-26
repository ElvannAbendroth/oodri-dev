# 🚀 Oodri | Design & Dev Portfolio

Welcome! ✨

My name is Audrey and I'm a full-stack developer based in Helsinki who loves building beautiful web tools that inspire creativity.  Here's my dev portfolio created with [Astro](https://astro.build/)!

Live Site: https://www.oodri.dev/

## Case studies

Each case study has a Markdown entry in `src/content/case-studies` and a matching slide folder in `src/assets/case-studies`. Set `title`, `slideFolder`, and optionally `draft` and `order` in the entry. Lower `order` values appear first; drafts are hidden.

Name slide images with numbers such as `00.png`, `01.png`, and `02.png`. The `00` image is required and is always the cover. Slides are displayed in numeric order, and gaps in numbering are fine. Supported formats are PNG, JPEG, WebP, and AVIF.

Add image descriptions in the optional `slideDescriptions` field, using quoted slide numbers as keys (for example, `"01": "Description of the slide"`). Slides without descriptions use a generic slide-number label. Provide descriptions of the slide's important text and visuals so the deck is accessible to screen reader users.