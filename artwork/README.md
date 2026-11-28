# artwork/

All images and video on the site come from this folder. **No external stock images.**

None of these files have been supplied yet. Until Michael sends them, the site uses clearly marked placeholders in their place. Drop the real files in here with exactly these names:

## Homepage & shared assets

| File | Used for |
|---|---|
| `reel.mp4` | Full-screen header video reel on the homepage (autoplay, muted, looping) |
| `reel_poster.jpg` | Poster image for the header video reel (before load and on devices without autoplay) |
| `about_me_image_1.jpg` | About section carousel, image 1 (4:3 framing recommended) |
| `about_me_image_2.jpg` | About section carousel, image 2 (4:3 framing recommended) |
| `about_me_image_3.jpg` | About section carousel, image 3 (4:3 framing recommended) |
| `og-image.jpg` | Open Graph social sharing preview image across all pages (1200x630 recommended) |
| `my_work_reference.jpg` | Layout reference for the "My Work" section (design reference, not shown on the site) |

## Project assets (referenced in `projects.js`)

| File | Used for |
|---|---|
| `culinary-salons/thumb.jpg` | Homepage & Work tile thumbnail for Culinary Salons (3:2 framing recommended) |
| `culinary-salons/hero.jpg` | Project page hero image for Culinary Salons (16:9 recommended) |
| `culinary-salons/gallery-01.jpg` | Culinary Salons gallery photo 1 (3:2 recommended) |
| `culinary-salons/gallery-02.jpg` | Culinary Salons gallery photo 2 (3:2 recommended) |
| `culinary-salons/gallery-03.jpg` | Culinary Salons gallery photo 3 (3:2 recommended) |
| `ni-food-strategy-balmoral-show/thumb.jpg` | Homepage & Work tile thumbnail for NI Food Strategy & Balmoral Show (3:2) |
| `ni-food-strategy-balmoral-show/hero.jpg` | Project page hero image for NI Food Strategy & Balmoral Show (16:9) |
| `ni-food-strategy-balmoral-show/gallery-01.jpg` | NI Food Strategy & Balmoral Show gallery photo 1 (3:2) |
| `ni-food-strategy-balmoral-show/gallery-02.jpg` | NI Food Strategy & Balmoral Show gallery photo 2 (3:2) |
| `ni-food-strategy-balmoral-show/gallery-03.jpg` | NI Food Strategy & Balmoral Show gallery photo 3 (3:2) |
| `foodcloud-aib-dublin/thumb.jpg` | Homepage & Work tile thumbnail for FoodCloud x AIB Dublin (3:2) |
| `foodcloud-aib-dublin/hero.jpg` | Project page hero image for FoodCloud x AIB Dublin (16:9) |
| `foodcloud-aib-dublin/gallery-01.jpg` | FoodCloud x AIB Dublin gallery photo 1 (3:2) |
| `foodcloud-aib-dublin/gallery-02.jpg` | FoodCloud x AIB Dublin gallery photo 2 (3:2) |
| `foodcloud-aib-dublin/gallery-03.jpg` | FoodCloud x AIB Dublin gallery photo 3 (3:2) |
| `oxford-cultural-collective-scholarship/thumb.jpg` | Work page thumbnail for Scholarship Fund content (3:2) |
| `oxford-cultural-collective-scholarship/hero.mp4` | Project page hero video for Scholarship Fund content (16:9 MP4) |
| `oxford-cultural-collective-scholarship/hero.jpg` | Poster image for the Scholarship Fund hero video (16:9) |
| `oxford-cultural-collective-scholarship/gallery-01.jpg` | Scholarship Fund gallery photo 1 (3:2) |
| `oxford-cultural-collective-scholarship/gallery-02.jpg` | Scholarship Fund gallery photo 2 (3:2) |
| `oxford-cultural-collective-scholarship/gallery-03.jpg` | Scholarship Fund gallery photo 3 (3:2) |

Once the real files for a project are placed in `artwork/`, set `placeholderArtwork: false` on that entry in `projects.js`. For homepage media (`reel.mp4`, `reel_poster.jpg`, `about_me_image_1..3.jpg`), set `data-artwork-ready="true"` on the corresponding `<video>` / `<img>` elements in `index.html` and remove the `.hero__placeholder-tag` label.
