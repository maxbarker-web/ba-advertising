# Bon Appétit recipe advertising review

Recipe-only prototype with two placement versions:

1. **Below comments (preferred):** top ad after description / before Ingredients; bottom ad after ratings/comments and before Similar Recipes.
2. **Above comments:** same top ad; bottom ad immediately before ratings/comments.

Between Steps is removed. Old `variant=3` links fall back to version 1. No ads are injected within Method.

The outside controls contain version and recipe selectors, plus ad-slot jumps on desktop. The extra preview heading, Method/Comments/Similar shortcuts, and visible live-recipe links are removed. Mobile spacing closes up around the remaining controls.

## Live content

Five examples were fetched from the public BA website on 4 December 2026: Stone Fruit and Salami Panzanella (4 steps), Easy No-Knead Focaccia (7), BA's Best Lasagna (9), Classic Chicken Noodle Soup (12), and Beef and Bacon Stew (15).

Ingredients, authors, dates, ratings, yields, durations where supplied, photographs and original step counts come from live Recipe structured data. Methods and introductions are condensed paraphrases for placement review. Source URLs remain in recipe-data.js for reference. Ratings, saves, checkmarks and comments are session-only interactions.

## Preview and sharing

Run `python3 -m http.server 8771` in this folder, then open http://localhost:8771. No install or live ad service is required.

Share links retain both version and recipe, e.g. `?variant=2&recipe=beef-and-bacon-stew`. Restart clears session interactions and restores version 1 / Panzanella.

The shell, BA fonts/tokens and 316pt ad units with 300 × 250 creatives reuse the original prototype. Earlier implementations remain in Git history.

## Verification

Checked desktop/mobile removal of the requested title, links and shortcuts; both remaining options; fallback from old variant 3 URLs; absence of ads within Method; bottom placement above/below comments; recipe selection and mobile overflow.

Typography correction: native RecipeSectionPill uses Work Sans Medium 16/18 with 1pt tracking. Header labels use RecipeHeaderTypography.metadata at 12/14 medium, uppercase, 1pt tracking. Header Chips use sansDetailCapsXsMedium at the same metrics. Header ratings mirror RatingStars (five 14pt stars, whole-number rounding). Ingredient rows use body 18/27, 32pt checkmarks and the native leading inset. Duplicate yield below Ingredients is removed; yield remains in the header card.


## Native component composition

The Ingredients implementation follows RecipeIngredientsView+StepsView and IngredientRowView: section divider, 24pt stack spacing, actual ingredient group headings from BA content, 18/27 body rows and original Checked/Unchecked SVGs in 32pt frames. No extra Copy action or duplicate yield is rendered.

The comments implementation follows the portrait RecipeNotesSummary: RECIPE RATING, one horizontal row of rounded score (Owners Narrow 30/32), five selectable 40pt native Star icons with 4pt spacing, a 16/24 count, and the native comments action with Comments icon/Bullet. No duplicated star row or added Ratings & Comments caption. Public BA reviewsCount supplies the button count. Source assets are reused unmodified.

Verified browser geometry, checkbox persistence between variants, ingredient grouping, rating selection, opening comments, mobile bounds and the two unchanged footer placements. App source—not a claimed simulator visual match—is the reference for these corrections.
