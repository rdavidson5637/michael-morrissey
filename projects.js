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
 *   hero:      { type: "image", src: "artwork/...", alt: "..." },  // or { type: "video", src: "artwork/....mp4", poster: "artwork/....jpg" }
 *   summary:   { brief: "...", delivered: "...", result: "..." },
 *   gallery:   [ { type: "image", src: "artwork/...", alt: "..." },
 *                { type: "embed", provider: "youtube" | "vimeo", id: "VIDEO_ID", title: "..." } ],
 *   links:     [ { label: "Press coverage", url: "https://..." } ],
 *   featured:  true                           // true = shown in the homepage "My Work" row (first three)
 * }
 *
 * Empty in the scaffold. MM-WORK-01 adds the four example projects with clearly marked placeholders.
 */
window.PROJECTS = [];
