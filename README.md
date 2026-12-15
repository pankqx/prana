# Prana

Brand and front-end prototypes for Prana, a premium neighbourhood supermarket in Bangalore. Each prototype is a working online store that covers the full flow: stock arrives at the warehouse and is recorded, moved to the shelves, shown in an Amazon-style storefront, ordered, picked, packed and dispatched.

Three roles: **Admin** (dashboard, inventory, team), **Employee** (receive stock, shelve, fulfil orders) and **Shopper** (home page with deals, product listing with filters, product page, cart, checkout, order tracking). Use **Log out** in the header to switch roles.

## Round 2: Prana brand directions

| Prototype | Direction |
|---|---|
| `prototypes/leaf` | Prana Leaf: curry-leaf green, turmeric, rice paper. Fraunces and Manrope. |
| `prototypes/clay` | Prana Clay: terracotta, sage, bone. Instrument Serif and Instrument Sans. |
| `prototypes/citrus` | Prana Citrus: tangerine, pistachio, ink on paper. Bricolage Grotesque and Inter. |

Open `index.html` to pick one. Each prototype is a single self-contained HTML file. Data is demo data saved in the browser (localStorage); there is no backend yet. Product images are drawn as Prana own-label packaging and produce illustrations, ready to swap for real photography.

Source is in `v2/`: one shared engine (`v2/src/core.js`, `v2/src/core.css`) and one folder per brand in `v2/themes/<name>/` (`theme.js`, `theme.css`, `meta.json`).

```
cd v2 && python3 build.py leaf clay citrus
```

writes `v2/dist/<name>/index.html`. Copy those into `prototypes/` to update the demos.

## Round 1

`prototypes/nimbus`, `prototypes/aurelia` and `prototypes/pinky` are the first round (source in `src/` and `themes/` at the top level).
