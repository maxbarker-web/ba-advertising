# BA recipe ad placement review

This preview now reuses the recipe page from the folders prototype, as requested.

## Recipe page source

`folder-recipe-page.js` is copied from the folders prototype's `renderRecipe` and `card` functions at commit `3c676b1`. Its data bindings are adapted for the existing live BA recipe examples. Recipe styles are byte-for-byte copies of the folders prototype's `style.css`, `v2.css` and `ba-components.css`, under `folders-*` names. No native-component styling overrides are applied to the recipe page. `recipe-review.css` styles only the outside review controls; `advertising.css` adds only ad slots and their margins.

The Ingredients, Copy action, rating/comments summary, Tap to Rate, Write a Comment, Similar Recipes cards and recipe toolbar use the folders implementation. Placeholder cake copy and fixed counts in the original renderer are replaced with the selected recipe's actual data; no duplicate servings line is added below Ingredients.

## Footer options

- **Footer ad below comments:** bottom slot follows the comments unit and precedes Similar Recipes.
- **Footer ad above comments:** bottom slot precedes the comments unit.

The top slot remains after the description and before Ingredients. Between Steps is removed; old variant 3 links fall back to variant 1.

## Content and interactions

The five BA examples (4, 7, 9, 12 and 15 steps) retain the live website data retrieved on 4 December 2026. Methods and introductions are condensed for review. No live-recipe links or extra preview heading/section shortcuts are displayed. Checkmarks, ratings, saves and comments are local preview interactions.

Version/recipe URLs remain shareable. Restart resets the preview. The folders prototype itself is unchanged.

## Preview and verification

Run `python3 -m http.server 8771` in this folder and open http://localhost:8771.

Verified copied stylesheet equality, original folders Ingredients/comments DOM, both footer positions, ingredient checkmark persistence across variants, rating selection, comment sheet, mobile bounds and absence of browser JavaScript errors.

Metadata overflow: recipe-metadata.css keeps header values and card time text to one line with an ellipsis. Header labels and card ratings cannot shrink; an 8pt gap is retained. Verified with the long focaccia duration in the header and Similar Recipes cards.
