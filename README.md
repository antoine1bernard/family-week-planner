# Family week planner

A web app that plans a family's week: dinners, chores and shopping, built around who is home each evening and a toddler's routine.

## What it does

- **Evening grid:** tap who is home, out or away. No dinner is planned when neither adult is home.
- **Generated week:** dinners, batch cooking with leftovers, laundry and other chores, with a view for each day.
- **Cheap edits:** swap, pin or remove a meal. Leftovers, chores and the shopping list update, and only the changes are shown.
- **Shopping list:** shared ingredients are merged and grouped by aisle, and you can add your own items.
- **Recipes:** search, edit, flag, and import by pasting text in English, French, Dutch or German.

## Run it

The whole app is in `index.html`, with no build step. Open the file in a browser.

## Where data is saved

- **Opened from this repository:** everything stays in that browser (`localStorage`). Nothing syncs between devices.
- **Published as a Claude artifact:** data is saved in the artifact's shared database, so two people can use and tick off the same plan.

To sync anywhere else, replace the storage section of `index.html` (`connect` and `put`) with your own database.

## Test

```sh
node test.js
```

This checks ingredient parsing and recipe import, then plans and edits 4,000 random weeks and checks the rules hold. It needs Node.js and has no other dependencies.

## Good to know

- "Never plan these ingredients" only matches words in recipes. Always check labels for allergies.
- Not built yet: recipe import from links or screenshots, pantry tracking, reminders, and export to grocery apps.
