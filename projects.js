/*
 * Project data: the ONLY place project content lives.
 * Add a project by adding an object to the array; no layout code changes needed.
 * Loaded with a plain <script> tag (not fetch/modules) so the site works from file://.
 *
 * Shape of each entry:
 * {
 *   slug:      "culinary-salons",            // unique, used in project page URLs (project.html?p=slug)
 *   title:     "Culinary Salons",
 *   client:    "Ulster University Academy Restaurant",
 *   date:      "2026-05",                     // free text or YYYY-MM
 *   output:    "Photo & Video",               // "Photo" | "Video" | "Photo & Video"
 *   thumbnail: "artwork/culinary-salons/thumb.jpg",   // tile image, from artwork/ only
 *   thumbnailAlt: "Describe the image",
 *   placeholderArtwork: true,                 // remove or set false once real files are dropped in artwork/
 *   hero:      { type: "image", src: "artwork/...", alt: "..." },  // or { type: "video", src: "artwork/....mp4", poster: "artwork/....jpg" }
 *   summary:   { brief: "...", delivered: "...", result: "..." },
 *   gallery:   [ { type: "image", src: "artwork/...", alt: "..." },
 *                { type: "embed", provider: "youtube" | "vimeo", id: "VIDEO_ID", title: "..." } ],
 *   links:     [ { label: "Press coverage", url: "https://..." } ],
 *   featured:  true                           // true = shown in the homepage "My Work" row (first three)
 * }
 *
 * NOTE: Copy and artwork paths below are clearly marked PLACEHOLDER entries
 * from the brief so MM-HOME-01 renders live tiles from projects.js.
 * MM-WORK-01 builds work.html and project.html using this same data file.
 */
window.PROJECTS = [
  {
    slug: "culinary-salons",
    title: "Culinary Salons",
    client: "Ulster University Academy Restaurant",
    date: "[PLACEHOLDER: Date]",
    output: "Photo & Video",
    thumbnail: "artwork/culinary-salons/thumb.jpg",
    thumbnailAlt: "PLACEHOLDER: Culinary Salons at Ulster University Academy Restaurant",
    placeholderArtwork: true,
    hero: {
      type: "image",
      src: "artwork/culinary-salons/hero.jpg",
      alt: "PLACEHOLDER: Culinary Salons hero photograph"
    },
    summary: {
      brief: "[PLACEHOLDER: Project brief for Culinary Salons at Ulster University Academy Restaurant.]",
      delivered: "[PLACEHOLDER: Event photography and short recap video delivered.]",
      result: "[PLACEHOLDER: Result and usage across Ulster University channels.]"
    },
    gallery: [],
    links: [],
    featured: true
  },
  {
    slug: "ni-food-strategy-balmoral-show",
    title: "Northern Ireland Food Strategy & Balmoral Show",
    client: "Food NI / DAERA",
    date: "[PLACEHOLDER: Date]",
    output: "Photo & Video",
    thumbnail: "artwork/ni-food-strategy-balmoral-show/thumb.jpg",
    thumbnailAlt: "PLACEHOLDER: Northern Ireland Food Strategy and Balmoral Show for Food NI and DAERA",
    placeholderArtwork: true,
    hero: {
      type: "image",
      src: "artwork/ni-food-strategy-balmoral-show/hero.jpg",
      alt: "PLACEHOLDER: Northern Ireland Food Strategy and Balmoral Show hero photograph"
    },
    summary: {
      brief: "[PLACEHOLDER: Project brief for Food NI / DAERA at Balmoral Show.]",
      delivered: "[PLACEHOLDER: Press photography and video coverage delivered.]",
      result: "[PLACEHOLDER: Media pickup and campaign usage.]"
    },
    gallery: [],
    links: [],
    featured: true
  },
  {
    slug: "foodcloud-aib-dublin",
    title: "FoodCloud x AIB partnership celebration",
    client: "FoodCloud, Dublin",
    date: "[PLACEHOLDER: Date]",
    output: "Photo & Video",
    thumbnail: "artwork/foodcloud-aib-dublin/thumb.jpg",
    thumbnailAlt: "PLACEHOLDER: FoodCloud and AIB partnership celebration in Dublin",
    placeholderArtwork: true,
    hero: {
      type: "image",
      src: "artwork/foodcloud-aib-dublin/hero.jpg",
      alt: "PLACEHOLDER: FoodCloud x AIB partnership celebration hero photograph"
    },
    summary: {
      brief: "[PLACEHOLDER: Project brief for FoodCloud x AIB partnership celebration in Dublin.]",
      delivered: "[PLACEHOLDER: Event photography and highlight video delivered.]",
      result: "[PLACEHOLDER: Partner communications and social media usage.]"
    },
    gallery: [],
    links: [],
    featured: true
  },
  {
    slug: "oxford-cultural-collective-scholarship",
    title: "Scholarship Fund content",
    client: "The Oxford Cultural Collective, London",
    date: "[PLACEHOLDER: Date]",
    output: "Photo & Video",
    thumbnail: "artwork/oxford-cultural-collective-scholarship/thumb.jpg",
    thumbnailAlt: "PLACEHOLDER: Scholarship Fund content for The Oxford Cultural Collective in London",
    placeholderArtwork: true,
    hero: {
      type: "image",
      src: "artwork/oxford-cultural-collective-scholarship/hero.jpg",
      alt: "PLACEHOLDER: Scholarship Fund content hero photograph"
    },
    summary: {
      brief: "[PLACEHOLDER: Project brief for The Oxford Cultural Collective Scholarship Fund in London.]",
      delivered: "[PLACEHOLDER: Business content photography and promotional video delivered.]",
      result: "[PLACEHOLDER: Campaign usage for scholarship promotion.]"
    },
    gallery: [],
    links: [],
    featured: false
  }
];
