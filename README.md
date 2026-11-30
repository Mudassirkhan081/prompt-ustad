# Prompt Engine

![Prompt Engine logo](logo.svg)

A free, browser-based structured prompt builder by [Mudassir Khan](https://mudassirkhandev.com). English and Roman Urdu UI, editable prompt blocks, follow-up prompts, local drafts and text export. Prompt generation runs locally with rules; no AI API is called.

**[Open Prompt Engine](https://mudassirkhan081.github.io/prompt-ustad/)** · [Guide and FAQs](https://mudassirkhan081.github.io/prompt-ustad/about.html) · [Logo kit](Prompt-Engine-Logo-Kit.zip) · [LinkedIn](https://www.linkedin.com/in/mudassirkhan-webdev)

## Run locally

Serve this folder with `python -m http.server 8000`. For exact GitHub Pages subpath behavior, serve its parent with this folder named `prompt-ustad`. No build or npm install is required.

## Deployment

GitHub Pages deploys `main` from the repository root. Keep `.nojekyll`. The existing `/prompt-ustad/` URL is retained to preserve links and browser storage; the product name is now Prompt Engine. Both the home page and `studio.html` open the redesigned builder. `studio.html` canonicalizes to the home page.

## Branding and search

Original outlined SVG and transparent PNG logos are provided in the logo kit. The app includes canonical links, social preview metadata, WebApplication/Person/WebSite structured data, a visible FAQ with matching schema, sitemap and robots.txt. Existing guides, examples, verification file and legal pages remain available. Search indexing and AI citations are not guaranteed.

## Data and integrations

Drafts and preferences retain their existing local-storage keys. Device-only backup and clear controls remain available. Optional Google Analytics retains its existing consent control and measurement ID; prompt text is not collected. Account registration remains disabled while its existing setup is incomplete; no authentication setting was enabled or removed.

## Design references

Cult UI frontend-design and TextureButton patterns, HyperUI UI/accessibility patterns, Animate.css motion inspiration, and Nacelle typography from the supplied repositories. Original component/font licenses are included in the root text files. Animations respect reduced-motion preferences.
