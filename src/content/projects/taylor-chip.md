---
title: I adapted a gourmet cookie brand’s to the web to boost conversions and empower their internal team
category: case-studies
snippet: A Shopify landing page redesign and theme refactoring for Taylor Chip.
draft: false
order: 0
layout: editorial
cover:
  src: ../../assets/projects/taylor-chip/cover.png
  alt: Taylor Chip landing page redesign featuring a stack of chocolate cookies
---
## About Taylor Chip

[Taylor Chip](https://taylorchip.com "Taylor Chip official store") is a Pennsylvania-born gourmet cookie and dessert brand founded by Doug and Sara Taylor that rose to national prominence during the pandemic. Known for thick, gooey cookies and rotating seasonal flavors, the brand needed its online store to keep pace with frequent product drops and marketing campaigns.

I joined the project as a web designer and **Shopify** theme developer to redesign their landing page and streamline their customer journey. Working at roughly 10 hours per week alongside a single developer, I quickly realized the store needed more than the visual refresh I was initialy onboarded to help with: it required untangling years of technical debt so the internal team could actually run their business.

**Role:** Web Designer & Shopify Theme Developer  
**Tools:** Shopify, Liquid, Figma  
**Scope:** 2024 Landing Page Redesign & Theme Refactoring

## The challenge

When I stepped in, the storefront looked like a cluttered marketing brochure rather than a high-converting eCommerce store. Underneath the surface, the technical foundation was severely compromised:

* **Rigid, hard-coded architecture:** Over the years, native Shopify features had been stripped out and replaced with static, hard-coded HTML. Even basic product prices and store locations were not rendering dynamically, and the custom logic required for 6- and 12-pack cookie box orders was buried in fragile, messy and unorganized code.
* **Packaging colors vs. web accessibility:** The brand’s pastel packaging palette—such as pale pink text over blue backgrounds—had been carried directly onto the web, resulting in low contrast, clashing colors, and inconsistent typography.  The use of color and typography wasn't following any structure or standard.
* **Clutter and distractions:** Heavy animations, competing messages, and a distracting floating button slowed down page load times and buried the value proposition.
* **Operational bottlenecks:** Because nothing was connected to the Shopify theme editor, the graphic design and marketing teams couldn't update copy, swap seasonal images, or launch promotions without relying on a developer.  The workflow between different teams was completely broken.

Starting fresh with a clean **Shopify** theme would have been ideal, but the custom batch-ordering rules and tight runway made a full rebuild impossible. Our priority turned to stabilizing and redesigning the live theme piece by piece without breaking existing order logic.

## The approach

With limited hours and tight business constraints, spending weeks polishing static wireframes in **Figma** wasn't the highest-leverage move. After making the core design decisions in Figma to get the general direction down, I shifted to an iterative and code-first workflow.  This was essential to allow me to shift fluidly between design and **Liquid** implementation to fix the biggest business bottlenecks first.

The landing page, product cards & reusable sections were the first biggest changes, followed by updating the navigation and content pages.

### 1. Adapting the brand into a web UI system
When I joined, one of the biggest, more urgent issues was to improve overall readability.  The store had a lot of low-contrast and clashing colors, and really no dedicated contrasting color for text elements.  Preserving the playful, pastel visual identity while introducing a new color was a challenge, but we ended up agreeing to introduce a warm, chocolate brown color we could use easly across all of their pastel colors.

Implementing the changes without breaking anything was a long-iterative process, but it immediately helped improve our accessibility scores.

### 2. Refactoring static pages into modular Shopify sections
Rather than patching hard-coded pages, I rebuilt key landing page components from scratch as native, reusable Shopify sections and blocks. I replaced the static values introduced over the years of tech debt with dynamic product pricing, seasonal collections, and press features ("As Seen On" TV and radio social proof) pulled cleanly from the backend. This allowed the team to immediately get more hands-on the content and be less dependent on the devs.

### 3. Designing for clarity and conversion
On the redesigned landing page, I stripped away unnecessary animations and visual noise. The new layout establishes a clear visual hierarchy, highlights their products clearly upfront, and guides shoppers smoothly toward building a box on both desktop and mobile.

Due to the budget constraints, the "build a box" feature hasn't been fully completed, but the designs and presentations have still improved considerably through many tweaks and iterations over many months.

## Before and after

Explore the full-page screenshots to compare the original landing page with the desktop and mobile redesigns.

<div class="not-prose grid gap-5 sm:grid-cols-3">
  <figure>
    <a href="/taylorchip/before.png" class="block overflow-hidden rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
      <img src="/taylorchip/before.png" alt="Original Taylor Chip desktop landing page" loading="lazy" class="aspect-[4/3] w-full object-cover object-top" />
    </a>
    <figcaption class="mt-3 text-sm text-muted-foreground">Before · desktop</figcaption>
  </figure>
  <figure>
    <a href="/taylorchip/nov-2024-desktop.png" class="block overflow-hidden rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
      <img src="/taylorchip/nov-2024-desktop.png" alt="Redesigned Taylor Chip desktop landing page" loading="lazy" class="aspect-[4/3] w-full object-cover object-top" />
    </a>
    <figcaption class="mt-3 text-sm text-muted-foreground">After · desktop</figcaption>
  </figure>
  <figure>
    <a href="/taylorchip/nov-2024-mobile.png" class="block overflow-hidden rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
      <img src="/taylorchip/nov-2024-mobile.png" alt="Redesigned Taylor Chip mobile landing page" loading="lazy" class="aspect-[4/3] w-full object-cover object-top" />
    </a>
    <figcaption class="mt-3 text-sm text-muted-foreground">After · mobile</figcaption>
  </figure>
</div>

## Takeaways: Designed for the team too

A great eCommerce redesign doesn't just serve shoppers: it removes friction for the people running the store. By exposing clean settings inside the Shopify theme editor across custom hero, image-with-text, and social proof sections, I eliminated the development bottlenecks that were preventing the team from running their daily operations: updating products, prices, and adding seasonal products.

![Shopify theme editor showing the redesigned hero and its configurable blocks and settings](../../assets/projects/taylor-chip/shopify-backend-1.png)

![Shopify theme editor showing a customizable image and text section](../../assets/projects/taylor-chip/shopify-backend-2.png)

## Key takeaways

* **Workflow independence:** By the end of the engagement, Taylor Chip’s internal brand and graphic designers could upload new photography, update copy, and launch seasonal flavor drops independently without touching code.
* **Design within technical reality:** Good UX requires understanding the underlying platform. Designing in isolation without accounting for Shopify’s architecture or legacy technical debt wastes valuable time; bridging design and development allowed us to ship meaningful improvements within a strict 10-hour-per-week budget.
* **Fixing operational leaks first:** Conversion rate isn't the only metric that matters. When a broken theme costs a team days of manual work and blocks marketing agility, stabilizing the system is the highest-impact design decision you can make.

[Watch the case study walk-through](https://dropbox.com)