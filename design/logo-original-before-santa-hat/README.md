# Original logo files (before the Santa hat)

These are the logo files exactly as they were before the Christmas Santa hat was added.
To go back to the normal logo after the season, copy them back:

- `mark.png`, `emblem.png`, `mark-light.png`, `logo-header.png`, `logo-gold.png` → `frontend/public/images/logo/`
- `favicon.png` → `frontend/public/`

Then in `frontend/src/components/ui/Logo.jsx` and `frontend/src/components/layout/Footer.jsx`
put the image sizes back (header logo 593 × 228, mark 470 × 600, gold logo 520 × 497).

The hat is the real one from the supplied Christmas logo: `santa-hat.png` here is the cut-out,
and `santa-hat.json` records where it sat on the arch. It was cut out with
`frontend/scripts/santa-hat-cut.cjs` and placed on each file with `frontend/scripts/santa-hat-place.cjs`.
