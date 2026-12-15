# Prana

Front-end demo of a supermarket app covering the full flow: stock arrives at the warehouse and is recorded, moved to the shelves, shown in an online storefront, ordered, picked, packed and dispatched.

Three roles: **Admin** (dashboard, inventory, team), **Employee** (receive stock, shelve, fulfil orders) and **Shopper** (browse, cart, checkout, track orders).

## Prototypes

| Prototype | Look |
|---|---|
| `prototypes/nimbus` | Nimbus Mart: sky blue, chunky ink outlines, bouncy animations |
| `prototypes/aurelia` | Aurelia: dark luxe glass, aurora light, gradient type |
| `prototypes/pinky` | Pinky Fresh: hot pink and lime, sticker style, marquee |

Open `index.html` to pick one. Each prototype is a single self-contained HTML file. Data is demo data saved in the browser (localStorage); there is no backend yet.

## Building

All three share one app engine (`src/core.js`, `src/core.css`). Each theme lives in `themes/<name>/` (`theme.js`, `theme.css`, `meta.json`).

```
python3 build.py nimbus aurelia pinky
```

writes `dist/<name>/index.html`. Copy those into `prototypes/` to update the demos.
