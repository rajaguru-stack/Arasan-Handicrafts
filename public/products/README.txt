ARASAN HANDICRAFTS — PRODUCT IMAGES FOLDER
===========================================

Drop your product photos into this folder (or subfolders) and they will
automatically appear on the website when you run `npm run dev` or `npm run build`
(or `npm run products` to refresh immediately).

1. SUBFOLDERS = CATEGORIES
   - Any subfolder directly under `public/products/` becomes a category chip
     on the "Our Specials" page.
     Example:
       public/products/Brass Lamps/01-kuthuvilakku.jpg  -> Category: "Brass Lamps"
       public/products/Wood Carvings/02-royal-elephant.png -> Category: "Wood Carvings"
   - Files placed directly in `public/products/` get the category "General".
   - If all products share a single category, the category filter chips stay hidden.

2. FILE NAMING RULES
   - Supported formats: .jpg, .jpeg, .png, .webp, .avif
   - Optional numeric prefix controls display order:
       01-brass_diya-lamp.jpg  -> Sort order: 1, Name: "Brass Diya Lamp"
       02-peacock_uruli.webp   -> Sort order: 2, Name: "Peacock Uruli"
   - Hyphens (-) and underscores (_) become spaces, and English words are
     converted to Title Case.
   - Tamil Unicode file names are supported!
       03-குத்துவிளக்கு.jpg     -> Sort order: 3, Name: "குத்துவிளக்கு"

3. OPTIONAL METADATA OVERRIDES (`products.meta.json`)
   You may create a `public/products/products.meta.json` file keyed by
   the image filename (or relative path like "Brass Lamps/01-diya.jpg") to add
   Tamil names, descriptions, prices, or mark items as featured on Home:

   {
     "01-sample-brass-lamp.png": {
       "name": "Traditional Brass Lamp (Sample)",
       "nameTa": "பாரம்பரிய பித்தளை விளக்கு (மாதிரி)",
       "description": "Placeholder item so you can preview the layout. Replace with your own photo.",
       "featured": true
     }
   }
