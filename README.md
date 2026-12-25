# Adeleke Femi

Portfolio site for the painter Adeleke Femi. Next.js, no CMS.

```bash
npm install
npm run dev
```

## Editing

- Paintings, captions, sizes and availability live in `src/data/works.ts`. Set `status` to `available`, `sold` or `ask`.
- Images live in `public/works/<slug>.webp`. Never use the Vercel image optimiser: resize and compress to WebP first, then update `px` in `works.ts`.

## Replace these images when originals are available

All images were cut from Instagram screenshots, so they are at most 720 px wide. On these, small areas that sat under Instagram buttons were filled with paint copied from right beside them, so they are not faithful there:

`a-gaze-through-the-night-i`, `unwritten-identity`, `intercourse-iii`, `born-out-of-rejection-ii`, `thread-of-existence-i`, `thread-of-existence-ii`, `thread-of-existence-iii`, `detox`, `the-wait-of-silence`, `co-comparison`, `symbiosis-ii`, `symbiosis-iii`, `dandelion`, and `portrait`.
