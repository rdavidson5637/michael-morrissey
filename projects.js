/*
 * Project data: the ONLY place project content lives.
 * Add a project by adding an object to window.PROJECTS below; no HTML, CSS or JS
 * layout edits are required.
 * Loaded with a plain <script> tag (not fetch/ES modules) so the site works directly
 * when opened from disk over file:// as well as over HTTP.
 *
 * Shape of each entry:
 * {
 *   slug:               "culinary-salons",                // unique, used in project.html?p=<slug>
 *   title:              "Culinary Salons",
 *   client:             "Ulster University Academy Restaurant",
 *   date:               "May 2026",                       // free text or YYYY-MM
 *   output:             "Photo & Video",                  // "Photo" | "Video" | "Photo & Video"
 *   thumbnail:          "artwork/culinary-salons/thumb.jpg", // from artwork/ only (3:2 recommended)
 *   thumbnailAlt:       "Describe the thumbnail photo",
 *   placeholderArtwork: true,                             // set false (or remove) once real files are in artwork/
 *   hero: {
 *     type:   "image",                                    // "image" | "video"
 *     src:    "artwork/culinary-salons/hero.jpg",         // image path or .mp4 path for type: "video"
 *     poster: "artwork/culinary-salons/hero.jpg",         // poster image (used when type: "video")
 *     alt:    "Describe the hero image or video"
 *   },
 *   summary: {
 *     brief:     "What the organisation needed.",
 *     delivered: "What Michael shot and supplied.",
 *     result:    "How the finished content was used."
 *   },
 *   gallery: [
 *     {
 *       type:    "image",
 *       src:     "artwork/culinary-salons/gallery-01.jpg",
 *       alt:     "Describe the photograph",
 *       caption: "Optional caption"
 *     },
 *     {
 *       type:        "embed",
 *       provider:    "youtube",                           // "youtube" | "vimeo"
 *       id:          "VIDEO_ID",                          // real YouTube or Vimeo video ID
 *       title:       "Descriptive title for the embedded video",
 *       caption:     "Optional caption",
 *       placeholder: true                                 // set false (or remove) once real ID is entered
 *     }
 *   ],
 *   links: [
 *     {
 *       type:        "Press coverage",                    // short label e.g. Press coverage, Social post, YouTube
 *       label:       "Article or post title",
 *       url:         "https://example.com/...",
 *       placeholder: true                                 // set false (or remove) once real URL is entered
 *     }
 *   ],
 *   featured: true                                        // true = eligible for homepage My Work row (first three)
 * }
 *
 * NOTE: Copy, dates, artwork paths, embed IDs and links below are clearly marked
 * PLACEHOLDER entries until Michael supplies final text, links and artwork/ files.
 */
window.PROJECTS = [
  {
    slug: "culinary-salons",
    title: "Culinary Salons",
    client: "Ulster University Academy Restaurant",
    date: "[PLACEHOLDER: Date]",
    output: "Photo & Video",
    thumbnail: "artwork/culinary-salons/thumb.jpg",
    thumbnailAlt: "PLACEHOLDER: Culinary Salons event photography at Ulster University Academy Restaurant",
    placeholderArtwork: true,
    hero: {
      type: "image",
      src: "artwork/culinary-salons/hero.jpg",
      alt: "PLACEHOLDER: Culinary Salons dining room and guest chef event at Ulster University Academy Restaurant"
    },
    summary: {
      brief: "[PLACEHOLDER: Brief for covering the Culinary Salons dining events at Ulster University Academy Restaurant in Belfast.]",
      delivered: "[PLACEHOLDER: Event photography stills and a short edited recap video formatted for web and social channels.]",
      result: "[PLACEHOLDER: Result and how Ulster University used the photography and recap video to promote upcoming events.]"
    },
    gallery: [
      {
        type: "image",
        src: "artwork/culinary-salons/gallery-01.jpg",
        alt: "PLACEHOLDER: Behind-the-scenes kitchen preparation at Ulster University Academy Restaurant",
        caption: "[PLACEHOLDER: Kitchen preparation and plating ahead of service.]"
      },
      {
        type: "image",
        src: "artwork/culinary-salons/gallery-02.jpg",
        alt: "PLACEHOLDER: Guests seated in the Academy Restaurant during a Culinary Salon",
        caption: "[PLACEHOLDER: Guest atmosphere during the evening salon.]"
      },
      {
        type: "image",
        src: "artwork/culinary-salons/gallery-03.jpg",
        alt: "PLACEHOLDER: Close-up dish photography from Culinary Salons",
        caption: "[PLACEHOLDER: Finished course photography for press and event promotion.]"
      },
      {
        type: "embed",
        provider: "youtube",
        id: "PLACEHOLDER_YOUTUBE_ID",
        title: "PLACEHOLDER: Culinary Salons event recap video",
        caption: "[PLACEHOLDER: Short event recap video (supply YouTube or Vimeo ID in projects.js).]",
        placeholder: true
      }
    ],
    links: [
      {
        type: "Press coverage",
        label: "[PLACEHOLDER: Ulster University news feature or press release]",
        url: "",
        placeholder: true
      },
      {
        type: "Video",
        label: "[PLACEHOLDER: Culinary Salons recap video on YouTube]",
        url: "",
        placeholder: true
      },
      {
        type: "Social post",
        label: "[PLACEHOLDER: Academy Restaurant social media post]",
        url: "",
        placeholder: true
      }
    ],
    featured: true
  },
  {
    slug: "ni-food-strategy-balmoral-show",
    title: "Northern Ireland Food Strategy & Balmoral Show",
    client: "Food NI / DAERA",
    date: "[PLACEHOLDER: Date]",
    output: "Photo & Video",
    thumbnail: "artwork/ni-food-strategy-balmoral-show/thumb.jpg",
    thumbnailAlt: "PLACEHOLDER: Northern Ireland Food Strategy and Balmoral Show coverage for Food NI and DAERA",
    placeholderArtwork: true,
    hero: {
      type: "image",
      src: "artwork/ni-food-strategy-balmoral-show/hero.jpg",
      alt: "PLACEHOLDER: Northern Ireland Food Strategy launch and Food Pavilion at Balmoral Show"
    },
    summary: {
      brief: "[PLACEHOLDER: Brief from Food NI and DAERA for photography and video covering the Northern Ireland Food Strategy and Balmoral Show.]",
      delivered: "[PLACEHOLDER: Press-ready photography supplied on quick turnaround alongside short highlight videos and producer interviews.]",
      result: "[PLACEHOLDER: Media coverage, stakeholder communications and social channel usage following Balmoral Show.]"
    },
    gallery: [
      {
        type: "image",
        src: "artwork/ni-food-strategy-balmoral-show/gallery-01.jpg",
        alt: "PLACEHOLDER: Press photograph of speakers at the Northern Ireland Food Strategy event",
        caption: "[PLACEHOLDER: Launch event press photography supplied for media release.]"
      },
      {
        type: "image",
        src: "artwork/ni-food-strategy-balmoral-show/gallery-02.jpg",
        alt: "PLACEHOLDER: Local food producers exhibiting at the Balmoral Show",
        caption: "[PLACEHOLDER: Exhibitor and producer coverage inside the NI Food Pavilion.]"
      },
      {
        type: "image",
        src: "artwork/ni-food-strategy-balmoral-show/gallery-03.jpg",
        alt: "PLACEHOLDER: Visitors and food demonstrations at Balmoral Show",
        caption: "[PLACEHOLDER: Live cooking demonstration and visitor engagement at Balmoral Show.]"
      },
      {
        type: "embed",
        provider: "youtube",
        id: "PLACEHOLDER_YOUTUBE_ID",
        title: "PLACEHOLDER: Northern Ireland Food Strategy & Balmoral Show highlight film",
        caption: "[PLACEHOLDER: Event highlight video (supply YouTube or Vimeo ID in projects.js).]",
        placeholder: true
      }
    ],
    links: [
      {
        type: "Press coverage",
        label: "[PLACEHOLDER: Regional press coverage using supplied photography]",
        url: "",
        placeholder: true
      },
      {
        type: "Social post",
        label: "[PLACEHOLDER: Food NI / DAERA campaign post]",
        url: "",
        placeholder: true
      }
    ],
    featured: true
  },
  {
    slug: "foodcloud-aib-dublin",
    title: "FoodCloud x AIB partnership celebration",
    client: "FoodCloud, Dublin",
    date: "[PLACEHOLDER: Date]",
    output: "Photo & Video",
    thumbnail: "artwork/foodcloud-aib-dublin/thumb.jpg",
    thumbnailAlt: "PLACEHOLDER: FoodCloud x AIB partnership celebration photography in Dublin",
    placeholderArtwork: true,
    hero: {
      type: "image",
      src: "artwork/foodcloud-aib-dublin/hero.jpg",
      alt: "PLACEHOLDER: FoodCloud x AIB partnership celebration event in Dublin"
    },
    summary: {
      brief: "[PLACEHOLDER: Brief from FoodCloud to document the FoodCloud x AIB partnership celebration in Dublin for partner communications and press.]",
      delivered: "[PLACEHOLDER: Event photography of speakers, guests and candid moments plus a short highlight video ready for partner channels.]",
      result: "[PLACEHOLDER: Usage across FoodCloud and AIB announcements, LinkedIn posts and media updates.]"
    },
    gallery: [
      {
        type: "image",
        src: "artwork/foodcloud-aib-dublin/gallery-01.jpg",
        alt: "PLACEHOLDER: Keynote address at the FoodCloud x AIB partnership celebration in Dublin",
        caption: "[PLACEHOLDER: Partnership remarks and stage photography in Dublin.]"
      },
      {
        type: "image",
        src: "artwork/foodcloud-aib-dublin/gallery-02.jpg",
        alt: "PLACEHOLDER: FoodCloud and AIB team members at the celebration event",
        caption: "[PLACEHOLDER: Partner and community team portraits on location.]"
      },
      {
        type: "image",
        src: "artwork/foodcloud-aib-dublin/gallery-03.jpg",
        alt: "PLACEHOLDER: Reception and networking at the FoodCloud x AIB event",
        caption: "[PLACEHOLDER: Candid reception photography for social and annual reporting.]"
      },
      {
        type: "embed",
        provider: "vimeo",
        id: "PLACEHOLDER_VIMEO_ID",
        title: "PLACEHOLDER: FoodCloud x AIB partnership celebration highlight video",
        caption: "[PLACEHOLDER: Partnership celebration video (supply Vimeo or YouTube ID in projects.js).]",
        placeholder: true
      }
    ],
    links: [
      {
        type: "Press coverage",
        label: "[PLACEHOLDER: Partnership announcement press coverage]",
        url: "",
        placeholder: true
      },
      {
        type: "Social post",
        label: "[PLACEHOLDER: FoodCloud LinkedIn celebration post]",
        url: "",
        placeholder: true
      }
    ],
    featured: true
  },
  {
    slug: "oxford-cultural-collective-scholarship",
    title: "Scholarship Fund content",
    client: "The Oxford Cultural Collective, London",
    date: "[PLACEHOLDER: Date]",
    output: "Photo & Video",
    thumbnail: "artwork/oxford-cultural-collective-scholarship/thumb.jpg",
    thumbnailAlt: "PLACEHOLDER: Scholarship Fund photography and video for The Oxford Cultural Collective in London",
    placeholderArtwork: true,
    hero: {
      type: "video",
      src: "artwork/oxford-cultural-collective-scholarship/hero.mp4",
      poster: "artwork/oxford-cultural-collective-scholarship/hero.jpg",
      alt: "PLACEHOLDER: Scholarship Fund promotional video for The Oxford Cultural Collective in London"
    },
    summary: {
      brief: "[PLACEHOLDER: Brief from The Oxford Cultural Collective in London for photo and video content supporting their Scholarship Fund.]",
      delivered: "[PLACEHOLDER: Promotional film, interview clips and editorial portrait photography shot on location in London.]",
      result: "[PLACEHOLDER: How The Oxford Cultural Collective used the content across fundraising, web and social campaigns.]"
    },
    gallery: [
      {
        type: "image",
        src: "artwork/oxford-cultural-collective-scholarship/gallery-01.jpg",
        alt: "PLACEHOLDER: Scholar portrait photographed in London for The Oxford Cultural Collective",
        caption: "[PLACEHOLDER: Editorial portrait photography on location in London.]"
      },
      {
        type: "image",
        src: "artwork/oxford-cultural-collective-scholarship/gallery-02.jpg",
        alt: "PLACEHOLDER: Interview filming setup for the Scholarship Fund video",
        caption: "[PLACEHOLDER: Interview filming and behind-the-scenes photography.]"
      },
      {
        type: "image",
        src: "artwork/oxford-cultural-collective-scholarship/gallery-03.jpg",
        alt: "PLACEHOLDER: Event and workshop photography for The Oxford Cultural Collective",
        caption: "[PLACEHOLDER: Documentary coverage for campaign and press materials.]"
      },
      {
        type: "embed",
        provider: "vimeo",
        id: "PLACEHOLDER_VIMEO_ID",
        title: "PLACEHOLDER: The Oxford Cultural Collective Scholarship Fund film",
        caption: "[PLACEHOLDER: Full Scholarship Fund film (supply Vimeo or YouTube ID in projects.js).]",
        placeholder: true
      }
    ],
    links: [
      {
        type: "Published page",
        label: "[PLACEHOLDER: The Oxford Cultural Collective Scholarship Fund page]",
        url: "",
        placeholder: true
      },
      {
        type: "Video",
        label: "[PLACEHOLDER: Scholarship Fund film on Vimeo or YouTube]",
        url: "",
        placeholder: true
      }
    ],
    featured: false
  }
];
