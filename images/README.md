# Images — Brew & Barrel Okara

Place your real café, coffee, and food photos in this folder as **`.png`** files to replace the placeholder cards in the `#gallery` section of `index.html`.

## Suggested Filenames (`.png` only)
| File | Section | Subject |
| --- | --- | --- |
| `hero.png` | Hero Banner (optional) | Wide shot of the café interior or signature drink |
| `espresso-lattes.png` | Gallery Card 1 | Signature Espresso & Lattes (hot or iced) |
| `frappes-matcha.png` | Gallery Card 2 | Frappes & Matcha Ritual |
| `burgers-steaks.png` | Gallery Card 3 | Smashed Burgers & Sizzling Steaks |
| `cakes-desserts.png` | Gallery Card 4 | Red Velvet, Three Milk Lotus, Nutella Cake, Brownies & Cookies |

## Recommended Specs
- **Format:** `.png` only
- **Gallery size:** `800×600` px (4:3) or `800×800` px (1:1)
- **Hero size:** `1600×900` px (16:9)

## Usage in `index.html`
```html
<div class="gallery-card">
  <img src="images/espresso-lattes.png" alt="Signature Espresso and Lattes" loading="lazy" />
  <h3>Signature Espresso &amp; Lattes</h3>
  <p>Hot &amp; iced specialty brews</p>
</div>
