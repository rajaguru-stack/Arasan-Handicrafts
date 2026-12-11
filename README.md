# Arasan Handicrafts (அரசன் ஹேண்டிகிராப்ஸ்)

Static showcase website for **Arasan Handicrafts** — *"Quality is our uniqueness"* (*"தரம் எங்களின் தனித்துவம்"*).

Built with Angular, Tailwind CSS v4, self-hosted Latin + Tamil typography, and an automatic folder-driven product catalogue.

---

## 1. Running Locally

Install dependencies once, then start the development server (with automatic product watching):

```bash
npm install
npm run dev
```

- `npm run dev` runs the product folder watcher (`scripts/generate-products.mjs --watch`), the site photo watcher (`scripts/generate-site-images.mjs --watch`), and `ng serve`.
- Open `http://localhost:4200/` in your browser.
- To regenerate lists manually: `npm run products` and `npm run images`

---

## 2. Adding Editorial Site Photos (`public/images/site/`)

Drop your own photos into `public/images/site/` using the filenames listed in `public/images/site/README.txt` (`hero.jpg`, `about-fabric.jpg`, `craft-temple-umbrellas.jpg`, `craft-chariot-decorations.jpg`, `craft-fur-velvet-fabrics.jpg`, `craft-decorative-materials.jpg`, `cta-gopuram.jpg`). Missing photos automatically render a built-in maroon-and-gold fallback.

---

## 3. Adding or Updating Products

Drop product photos into `public/products/` — no code edits required!

### Folder & Naming Rules
- **Supported formats:** `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` (case-insensitive)
- **Categories (subfolders):**
  - Place images inside a subfolder such as `public/products/Wood Carvings/` or `public/products/Brassware/` to create category chips automatically.
  - Images placed directly in `public/products/` receive the category `"General"`.
  - If all products belong to one category, the category filter chips stay hidden automatically.
- **Display names & sort order:**
  - Optional leading numbers set the display order (e.g. `01-brass_diya-lamp.jpg` sorts first).
  - Hyphens (`-`) and underscores (`_`) are converted to spaces, and English words are converted to Title Case (`01-brass_diya-lamp.jpg` → **Brass Diya Lamp**).
  - Tamil Unicode file names work directly (e.g. `03-குத்துவிளக்கு.jpg`).
- **Image optimisation:**
  - When `sharp` is available, `scripts/generate-products.mjs` creates 600px and 1400px WebP files inside `public/generated/products/` and writes `src/app/data/products.generated.ts`.

### Optional Overrides (`public/products/products.meta.json`)
Create or edit `public/products/products.meta.json` keyed by filename (or relative path like `"Brassware/02-lamp.jpg"`) to attach optional details:

```json
{
  "01-brass_diya-lamp.jpg": {
    "name": "Traditional Brass Diya Lamp",
    "nameTa": "பாரம்பரிய பித்தளை விளக்கு",
    "description": "Hand-cast brass temple lamp with lotus base.",
    "price": "Enquire for price",
    "featured": true
  }
}
```

Items with `"featured": true` are prioritised first in the Home page's **Featured Specials** section (up to 8 items).

---

## 4. Editing Business & Contact Details

All business facts, placeholders, taglines, editable page copy, phone/WhatsApp numbers, email, address, business hours, and the Google Maps embed URL live in one file:

- `src/app/config/site.config.ts`

Replace placeholders such as `+91 XXXXX XXXXX`, `91XXXXXXXXXX`, `ADD_EMAIL_HERE@example.com`, and `ADD ADDRESS HERE` before deploying.

---

## 5. Building & Deploying to a Static Host

```bash
npm run build
```

This runs `npm run products` and `npm run images`, compiles the production Angular bundle into `dist/arasan-handicrafts/browser/`, and creates a `404.html` copy of `index.html` so direct links (`/about`, `/our-craft`, `/contact`) work on static hosts (Cloudflare Pages, Netlify, Vercel, S3, or any static file server).

Upload the contents of `dist/arasan-handicrafts/browser/` to your static host.
