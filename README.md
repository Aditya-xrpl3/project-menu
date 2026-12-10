# Dasaran Kopi — digital menu

A cafe menu that works as a single page: filter by category, build an order in a cart, see the total. Built for a phone in one hand.

**Stack:** plain HTML, CSS and vanilla JavaScript. No build step, no dependencies, no backend.

## Run it

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Structure

```
index.html          shell: header, hero, category tabs, menu grid, cart sheet
js/data.js          MENU_DATA — categories and items in one obvious place
js/ui.js            DOM rendering: categories, cards, cart badge, cart sheet
js/cart.js          Cart module: add, remove, quantities, subtotal
js/app.js           controller: init, render, bind events, filter state
css/variables.css   tokens     css/base.css   reset
css/components.css  cards, buttons, badges
css/layout.css      grid and sheet layout
```

The split is deliberate: **data → state → view → controller**, four files, no framework. Adding a menu item means editing `js/data.js` only.

## Known limits

- The cart lives in memory: reloading the page clears the order. There is no checkout, no payment, and no persistence, because the cafe takes the order at the table.
- Prices are integer rupiah formatted at render time; no currency abstraction because there is one currency.
- No tests: the logic is a handful of pure functions behind the DOM, and the DOM is the interface being shipped.

## License

MIT
