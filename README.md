# Samuel Bendriem — portfolio

Static site: HTML, CSS and JavaScript modules, with no build step.

- `home/`: homepage
- `index/`: visual work, with filters. Pieces are listed in `index/pieces.js`
- `titan/`, `tanooki/`, `usdr/`: case studies
- `shared/`: blocks and viewers used by the case studies
- `assets/`, `cadre5/`, `fonts/`, `vendor/`: images, fonts and p5.js

## Run locally

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173/.

When you change a JavaScript or CSS file, update its `?v=` value everywhere it is loaded so browsers fetch the new version.
