# Fishbone sandbox

Standalone local preview at `/fishbone/`, adapted from the supplied `barriers-to-northstar` React app. Original research data, components, interactions, and visual styling are preserved. The routing shell was replaced with a standalone Vite entry point; no backend is required.

Editable files are in `source/`. To rebuild, run `npm ci` and `npm run build` from that folder, then copy the contents of `source/dist/` into this folder. Do not copy node_modules. Google Fonts requires an internet connection; local fallback fonts remain available.

This first pass is isolated from the shared USDR/Tanooki styles. Styling integration is deferred to a subsequent pass. Nothing has been published.
