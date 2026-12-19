# Stories by Mahesh Thati

A React + Tailwind portfolio for Mahesh Thati — drone pilot, photographer, videographer, and album designer.

## Run locally

```bash
npm install
npm run dev
```

## Replace images without touching code

The site loads files from `public/media`. Keep the same filename and the new image appears automatically after refresh.

Gallery categories read every photo and video in their folder. Drop a new file into the matching folder and it shows up in that section.

```
public/media/
  brand/          logos and owner portraits
  hero/           full-width hero photographs
  gallery/
    pre-wedding/
    engagement/
    haldi/
    wedding/
    cinematic-teasers/
    pre-wedding-songs/
    reception/
    pre-birthday-shoot/
    pre-birthday-songs/
  albums/         album-design spreads
```

Examples:

- Replace `public/media/brand/owner.webp` to update the About portrait.
- Add a photo to `public/media/gallery/haldi/` to show it under Haldi.
- Replace `public/media/gallery/wedding/07.webp` to update that wedding frame.
- Replace `public/media/hero/night-temple.webp` to change the homepage hero.

Original camera files can stay in `_originals`. After swapping a source file with the same name, run:

```bash
npm run optimize-media
```

That rebuilds the optimized files in `public/media` using the same names.

## Contact wired on the site

- WhatsApp: 8688150186
- Email: storiesbymaheshthati@gmail.com
