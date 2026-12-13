# mise · dinner planner

A static web app for planning a week of dinners from around the world. Once you've planned the week, it gives you a shopping list that uses up its own leftovers.

**Live:** https://rw588.github.io/cooking/

## What it does

- **Library of about 600 dishes** from 45 cuisines in 9 regions: British Isles, Western Europe, Central & Eastern Europe (Czech, Hungarian, Polish, Georgian…), the Middle East & North Africa, South Asia, East Asia, Southeast Asia, Africa and the Americas.
  - Dishes are grouped into base types that are roughly the same to shop for and cook: soups & broths, curries & stews, rice dishes, pasta & noodles, pizza & flatbreads (flammkuchen, pide, khachapuri), dumplings, pies & bakes, roasts, grills & kebabs, stir-fries, fried, salads & bowls, wraps & tacos, eggs & pancakes, and sharing feasts.
  - Filter by region then cuisine, by main ingredient (veg-led, fish, chicken, duck, pork, beef, lamb, game) and by kit: hob only, oven, cold / no-cook, sous vide, pressure cooker, slow cooker, stand mixer, pasta machine, meat grinder or sushi roller.
  - Each dish stores only its ingredients per portion, its season, effort, kit and any prep-ahead note. It has no method; use the Google or YouTube link to find one.
- **Search by ingredient.** Type `celeriac` or `duck` to see dishes that use it.
- **UK seasonality.** "Best for now" ranks dishes for the month you're planning, and an "In season" strip lists the produce at its best that month.
- **Variety.** Past days in your plan are logged automatically. Recently eaten dishes and cuisines already in the week rank lower.
- **Planner.** Each night is *Cook*, *Leftovers* or *Off*.
  - Cook nights have "eating" (for guests) and "for later" (extra portions), so you can cook 2 and skip a day.
  - **Leftover-aware picking.** After you add a dish that leaves something over (a fish frame, a spare fillet, half a pack), a suggestion bar offers dishes that use it up. *Fill the gaps* fills the empty nights the same way: first with dishes that use up what the rest of the plan leaves, then with a seasonal, varied mix. So you can pick three dinners and let it choose the last two. Project dishes go on weekends.
- **Shopping list maths:**
  - Quantities are scaled, then rounded to real pack sizes (tins, bunches, 500 g packs).
  - Things you make yourself are bought as raw ingredients instead (fresh pasta, ramen noodles, tofu, stock, bread, hummus). You can switch each one off in Settings.
  - **Whole birds and fish.** Legs, thighs and breasts are bought as whole chickens or ducks, and white fish fillets as whole fish. The carcass or frame makes your stock, so a roast or a filleted fish early in the week covers the stock for a phở or a fish soup later.
  - **Use it up.** Spare pack contents and by-products (carcass, cooked chicken, beef broth, char siu, duck fat) come with ideas. Add one and it comes off the list.
- **To do.** A prep list by day: make stock the day before (chicken, beef and fish, from the bones you bought), soak pulses and salt cod, joint and fillet, ferment injera batter, start the sourdough, and each dish's own prep-ahead note. Tick items off and send them as text, like the shopping list.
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
js/data-dishes-2.js      more cuisines and base types (same format)
js/core.js               parsing, shopping-list maths, scoring (no DOM)
js/app.js                UI
```

There's no build step. Open `index.html` directly, or serve the folder.

### Adding a dish to the library

Add a line to `js/data-dishes.js` or `js/data-dishes-2.js`:

```js
["Name","jp","soup pasta","win aut",2,"pc","pork belly 120, fresh ramen noodles 130, eggs 1, soy sauce","","Prep-ahead note"],
```

Quantities are for one portion, in the catalogue's unit. An ingredient with no quantity comes from the cupboard. `=1` means a fixed amount whatever the portions, and `250@1200` means 250 per portion with a minimum of 1200. Any new ingredient name also needs a line in `js/data-ingredients.js`.

Kit codes: `sv` sous vide, `pc` pressure cooker, `sc` slow cooker, `pm` pasta machine, `mg` meat grinder, `mx` stand mixer, `sr` sushi roller, `ov` needs the oven, `cold` served cold / no-cook. Oven is implied by roasts, pies and pizza. Main ingredient and most kit tags are worked out from the ingredients. A prep note containing "overnight", "the day before" or "2–3 days" puts a task on the To do list.
