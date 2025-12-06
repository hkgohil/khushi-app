# Images Folder

## Where to Add Images

In Next.js, static files like images should be placed in the `public` folder. Files in the `public` folder are served from the root path `/`.

## Current Image Requirements

Based on your `blouse-gallery.tsx` component, you need to add the following images:

### Option 1: Add images directly to `public/` folder
Place these images directly in the `public` folder with these exact filenames:

1. `intricate-gold-embroidered-bridal-blouse-with-deta.jpg` - Bridal Work
2. `floral-hand-embroidered-blouse-with-colorful-threa.jpg` - Embroidery
3. `elegant-blouse-with-elaborate-back-design-and-open.jpg` - Fancy Back Design
4. `simple-comfortable-everyday-blouse-minimalist-styl.jpg` - Daily Wear
5. `traditional-silk-embroidered-blouse-with-delicate-.jpg` - Embroidery
6. `luxurious-blouse-with-beaded-and-sequin-embellishm.jpg` - Fancy Work

### Option 2: Use organized folder structure
If you prefer to organize images in a subfolder, you can:
1. Add images to `public/images/` folder
2. Update the image paths in `blouse-gallery.tsx` to use `/images/` prefix

## Image Specifications

- **Format**: JPG/JPEG (recommended) or PNG
- **Aspect Ratio**: 3:4 (portrait orientation)
- **Recommended Size**: 600x800px or larger for good quality
- **File Size**: Keep images optimized (under 500KB each if possible)

## Adding Your Images

Simply copy your image files to the `public` folder (or `public/images/` if you choose option 2) with the exact filenames listed above.

