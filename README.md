# mise · dinner planner

A static web app for planning a week of dinners from around the world. Once you've planned the week, it gives you a shopping list that uses up its own leftovers.

**Live:** https://rw588.github.io/cooking/

## What it does

- **Library of 315 dishes** from 16 cuisines: British, French, Italian, Spanish, Austrian, Greek, Turkish, Moroccan, Middle Eastern, Iranian, Chinese, Indian, Thai, Japanese, Vietnamese and Central African, plus a few from elsewhere.
  - Dishes are grouped as soups, curries/stews/rice, pasta & noodles, mains, and dumplings & sharing.
  - Each dish stores only its ingredients per portion, its season, effort, kit and any prep-ahead note. It has no method; use the Google or YouTube link to find one.
- **Search by ingredient.** Type `celeriac` or `duck` to see dishes that use it.
- **UK seasonality.** "Best for now" ranks dishes for the month you're planning, and an "In season" strip lists the produce at its best that month.
- **Variety.** Past days in your plan are logged automatically. Recently eaten dishes and cuisines already in the week rank lower.
- **Planner.** Each night is *Cook*, *Leftovers* or *Off*.
  - Cook nights have "eating" (for guests) and "for later" (extra portions), so you can cook 2 and skip a day.
  - *Fill with ideas* fills empty nights with a seasonal, varied mix. Project dishes go on weekends.
- **Shopping list maths:**
  - Quantities are scaled, then rounded to real pack sizes (tins, bunches, 500 g packs).
  - Things you make yourself are bought as raw ingredients instead (fresh pasta, ramen noodles, tofu, stock, bread, hummus). You can switch each one off in Settings.
  - **Whole birds.** Legs, thighs and breasts are bought as whole chickens. The carcass makes stock, so a roast or a jointed bird early in the week covers the stock for a phở or ramen later.
  - **Use it up.** Spare pack contents and by-products (carcass, cooked chicken, beef broth, char siu, duck fat) come with ideas. Add one and it comes off the list.
- **Cupboard.** Each staple is set to Have, Low (restock) or As needed.
- **Export.** Copy, WhatsApp, share sheet or download as .txt. Ticked items are left out. You can set per-item search links for Waitrose, Ocado or Tesco.
- **Wildcard.** Builds a prompt for Claude or ChatGPT that includes your season, leftovers and recent meals. Paste the answer back and the dishes join your library.
- **Your data stays in your browser** (localStorage). Plans can be saved and opened as `.json` files. Backup / Import moves everything between devices.

## Files

```
index.html
style.css
js/data-ingredients.js   ingredient catalogue: section, unit, pack size, cupboard flag, UK season
js/data-dishes.js        dish library (one line per dish)
js/core.js               parsing, shopping-list maths, scoring (no DOM)
js/app.js                UI
```

There's no build step. Open `index.html` directly, or serve the folder.

### Adding a dish to the library

Add a line to `js/data-dishes.js`:

```js
["Name","jp","soup pasta","win aut",2,"pc","pork belly 120, fresh ramen noodles 130, eggs 1, soy sauce","","Prep-ahead note"],
```

Quantities are for one portion, in the catalogue's unit. An ingredient with no quantity comes from the cupboard. `=1` means a fixed amount whatever the portions, and `250@1200` means 250 per portion with a minimum of 1200. Any new ingredient name also needs a line in `js/data-ingredients.js`.
