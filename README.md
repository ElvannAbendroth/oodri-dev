# 🚀 Oodri | Design & Dev Portfolio

Welcome! ✨

My name is Audrey and I'm a full-stack developer based in Helsinki who loves building beautiful web tools that inspire creativity.  Here's my dev portfolio created with [Astro](https://astro.build/)!

Live Site: https://www.oodri.dev/

## Case studies

Each case study has a Markdown entry in `src/content/case-studies` and a matching slide folder in `src/assets/case-studies`. Set `title`, `slideFolder`, and optionally `draft` and `order` in the entry. Lower `order` values appear first; drafts are hidden.

To show a link over the slides, add an optional HTTP(S) URL to the entry, for example `liveSite: "https://example.com"`.

Use the expand button to view a deck in a full-screen overlay. Close it with the close button or Escape.

Slide images are displayed in natural alphanumeric filename order (for example, `1 - Cover.png`, `2 - Overview.png`, `10 - Details.png`). The first image is always the cover; it can have any name. Supported formats are PNG, JPEG, WebP, and AVIF.

Add image descriptions in the optional `slideDescriptions` field, using quoted filenames as keys (for example, `"2 - Overview.png": "Description of the slide"`). Filenames without extensions also work, including existing numbered keys such as `"01"`. Slides without descriptions use a generic slide-number label. Provide descriptions of the slide's important text and visuals so the deck is accessible to screen reader users.