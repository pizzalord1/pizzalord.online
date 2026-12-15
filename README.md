# Pizzalord.online

The static website is published from the repository root. HTML pages stay at the root to preserve their existing URLs. The root `CNAME` file contains the custom domain and should remain there.

## Folder layout

- `assets/css/` - site styles
- `assets/js/` - browser scripts
- `assets/images/gallery/` - photo originals and optimized variants
- `assets/images/social/` - social icons
- `assets/images/site/` - site and project images
- `assets/audio/` - audio files
- `experiments/python/` - standalone Python experiments
- `cloudflare/` - contact form Worker

`wrangler.toml` remains at the repository root and configures the Cloudflare Worker.
