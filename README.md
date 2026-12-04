# BA recipe ad placement review

## Recipe layout

The recipe renderer and recipe/card styles are copied from the folders prototype (commit 3c676b1). Recipe-specific redesign overrides are removed. The two review options remain Footer Ad Below Comments and Footer Ad Above Comments. For recipes with up to eight steps, the top ad is after the description and before Ingredients. For nine or more steps it moves between Ingredients and Method.

`recipe-metadata.css` keeps header values and all card time labels on one line, with ellipsis and a protected gap before labels/ratings.

## Real recipe content and provenance

The five BA recipe records were located and hydrated with StackForge MCP keyword_search/get_content on 4 December 2026. The connected MongoDB records and Databricks content retrieval do **not** contain recipe instructions. Full, unabridged instructions were therefore fetched from the canonical published BA URLs returned by those records, using each page's Recipe JSON-LD. No generated or condensed method text remains.

`recipe-content-provenance.json` records the MCP content ID/revision, published URL, original step count and SHA-256 of each method array. No raw MCP documents, embeddings, credentials or unrelated internal metadata are bundled. `recipe-data.js` contains the full instructions and matching source information. Ingredient lists and method section headings retain their published text; the introductory dek comes from the MCP record where supplied.

## Ads for long recipes

For **both** footer options, recipes with more than eight actual published steps get an ad after every four steps where another step follows. Ads are siblings between complete steps; they never split a step or appear after the final step.

| Recipe | Steps | Ads between steps | Total slots including top/footer |
|---|---:|---|---:|
| Stone Fruit and Salami Panzanella | 4 | None | 2 |
| Easy No-Knead Focaccia | 7 | None | 2 |
| BA's Best Lasagna | 9 | After 4 and 8 | 4 |
| Classic Chicken Noodle Soup | 12 | After 4 and 8 | 4 |
| Beef and Bacon Stew | 15 | After 4, 8 and 12 | 5 |

Exactly eight steps gets no injected ad. Twelve steps does not get an ad after step 12. Sixteen steps does not get an ad after 16. The removed Between Steps option is not reinstated; this rule applies to both remaining footer options.

All slots are 316pt high with a 300 × 250 creative. Method section padding and borders do not override ad geometry.

## Controls and verification

Version/recipe selections have shareable URLs. Restart restores the first recipe/version and clears session interactions. Ingredients, saves, comments and ratings are local demo interactions. The folders prototype itself is unchanged.

Run `python3 -m http.server 8771` here to preview locally.

Verified all 10 recipe/footer combinations: rendered step text equals the full retrieved method arrays; insertion after the correct complete steps; no terminal ad; footer placement; ad dimensions. Test-only 8/9/12/13/16/17-step arrays verified threshold boundaries and do not ship as examples. Single-line time truncation and mobile document bounds also pass.

Compact review chrome: every breakpoint shows only the two footer options, live recipe dropdown and five step-count buttons. The former sidebar labels, slot list, explanatory copy and separate share action are removed. The phone is centered and fits below the controls. The left-aligned comments heading has no divider or extra top padding.

Preview controls stay on the left from 1000px upward and above the phone below that width. A short note explains the up-to-eight versus nine-plus top-slot rule, ads after every four steps (never after the final step), and the selected footer position. The phone sizing accounts for the note on smaller screens.
