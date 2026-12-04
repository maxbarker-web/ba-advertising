# Bon Appétit recipe advertising review

Recipe-only iteration of the BA advertising prototype. The existing live URL now offers three recipe placement versions. Other app pages are not linked or rendered by this entry point; the earlier app-wide implementation remains in Git history.

## Placement versions

1. **Below comments (preferred):** top ad after description / before Ingredients; bottom ad after the ratings/comments unit and before Similar Recipes.
2. **Above comments:** same top ad; bottom ad immediately before the ratings/comments unit.
3. **Between steps:** top ad moves after the Method heading, before Step 1. For recipes with **more than eight steps**, insert an ad after each complete four-step group where another step follows. Bottom ad uses version 1's preferred placement.

No ad is inserted after the final step: that would create another bottom slot immediately before the ratings/comments section. Exactly eight steps gets no additional insertion. Twelve steps gets ads after 4 and 8; fifteen gets ads after 4, 8 and 12.

Each slot retains the Figma geometry: 316pt total height, a labelled 300 × 250 creative, #eee surface and #d0d0ff placeholder. Step styles explicitly exclude inserted ad sections from their own padding/borders.

## Content from the live BA website

Retrieved directly from each public page's Recipe structured data on 4 December 2026. Titles, authors, publication dates, ingredients, yields, durations where supplied, aggregate ratings and original step counts are snapshots of that data. Images are downloaded from the live page's BA asset URLs. No recipe is padded with invented steps.

Methods and introductions are **condensed paraphrases for placement review**, not full cooking instructions; source URLs are retained in recipe-data.js for reference. The sidebar identifies condensed text. Comment submissions and user ratings are session-only prototype interactions, not submissions to BA.

| Example | Original steps | Extra version 3 positions | Total ads in version 3 |
|---|---:|---|---:|
| [Stone Fruit and Salami Panzanella](https://www.bonappetit.com/recipe/stone-fruit-and-salami-panzanella) | 4 | None | 2 |
| [Easy No-Knead Focaccia](https://www.bonappetit.com/recipe/easy-no-knead-focaccia) | 7 | None | 2 |
| [BA's Best Lasagna](https://www.bonappetit.com/recipe/ba-best-lasagna) | 9 | After 4, 8 | 4 |
| [Classic Chicken Noodle Soup](https://www.bonappetit.com/recipe/classic-chicken-noodle-soup) | 12 | After 4, 8 | 4 |
| [Beef and Bacon Stew](https://www.bonappetit.com/recipe/beef-and-bacon-stew) | 15 | After 4, 8, 12 | 5 |

## Review controls

Choose a version and recipe from the controls outside the phone. Numbered slot links jump directly to each ad. Switching version retains the current reading section where possible. Ingredient checkmarks, saving, session comments and ratings work. Similar Recipes cards open another example while preserving the selected placement version.

Copy Version Link shares both selection parameters, e.g. `?variant=3&recipe=beef-and-bacon-stew`. Old prototype URLs fall back to version 1 and the first recipe. Restart clears session interactions and restores version 1 / Panzanella.

## Local preview

Run `python3 -m http.server 8771` from this directory, then open http://localhost:8771. No install, build, login or live ad service is needed.

## Verification

Chrome at 1440 × 1000 and 390 × 844: all 15 recipe/version combinations; authentic 4/7/9/12/15 step counts; correct top/bottom positions; no ad after a final step; all source photographs load; ingredient state across versions; session ratings/comments; mobile overflow; recipe/version deep links; no other page navigation; no JavaScript errors.

Additional test-only step arrays validated the exact 8/9/12/13 boundaries. All ad sections, including those within Method, measured 316pt with a 300 × 250 creative and 12/0/32 padding. These test arrays do not ship as recipe examples.

The shell, BA tokens/fonts and Figma ad styling are reused from the earlier prototype. Historical downloaded Figma source PNGs remain in `design-sources/` with browser derivatives in `assets/`.

Review cleanup: removed the preview title/brand heading, Method/Comments/Similar shortcut buttons, and visible live-recipe source links. Version and recipe selectors remain.
