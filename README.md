# BA recipe ad placement review

## Two distinct approaches

- **Current** (`layout=current`, default): top ad before Ingredients; no ads between method steps.
- **Moved ad + step ads** (`layout=proposed`): top ad between Ingredients and Method for every recipe. Recipes with more than eight steps also get ads after steps 4, 8, 12, etc., only where another step follows. The moved slot and additional inventory are presented as one proposal/tradeoff.

Both approaches independently offer **Footer ad below comments** (`variant=1`, default) and **Footer ad above comments** (`variant=2`). Both retain the same recipe content and the folders-prototype page design.

The default Current approach gives a true baseline, including for long recipes. Exactly eight steps gets no injected ad in the proposal. No ad appears after the final step.

## Recipe page and content

The renderer and base styles come directly from the folders prototype at commit 3c676b1. The only presentation adjustments are metadata truncation, the requested left-aligned comments heading with one divider, and ad placement. The folders prototype itself is unchanged.

All five recipes contain full unabridged published methods. StackForge MCP supplies the recipe records; its connected records omit method instructions, so those are hydrated from the canonical BA pages returned by the MCP. `recipe-content-provenance.json` records IDs, revisions, URLs, original counts and method hashes. No credentials, embeddings or raw internal records are included.

## Review controls

Desktop controls are on the left; smaller screens show them above the phone. Choose approach, footer position and live recipe. Step-count buttons remain. A short note changes with the approach to explain the rules. Shareable URLs retain `layout`, `variant` and `recipe`. Restart returns to Current / below comments / Panzanella.

No extra preview heading, ad-slot list, live-recipe links or separate share button is displayed. The recipe toolbar's share action remains available.

## Preview and verification

Run `python3 -m http.server 8771` in this folder and open http://localhost:8771.

Verified all 20 approach/footer/recipe combinations: Current never injects method ads; the proposal always moves the top slot and injects only for >8 steps; both footer positions remain independent. Deep links, reset and small-screen layout fit pass. Earlier checks verified full source/rendered text equality, 8/9/12/13/16/17 boundaries, single-line metadata, complete-step insertion and ad geometry (316pt slot, 300 × 250 creative).
