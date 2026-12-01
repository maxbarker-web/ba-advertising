# Bon Appétit advertising prototype

Standalone browser prototype for reviewing the BA app ad map. Based on the Ad Map section in The BA App Figma file (section 28352:142285). Reuses the interactive saving/folders prototype shell and BA fonts/tokens; it does not change the iOS app.

## Preview

Run `python3 -m http.server 8771` in this directory, then open http://localhost:8771. No installation, build, login, tracking, or ad service is required.

## Pages and placement rules

- Home: four 300 × 250 units, after For You; after Cook Tonight; after the second video row; and before Bake Club / Most Popular. Section order follows the supplied Home ad map.
- Recipe: after the description, before Ingredients; and after Similar Recipes.
- Search results, collection, Summer tag: one unit after each complete six-card group (three rows). Twelve-card demonstration, two units each.
- Saved page and folder flows remain accessible through the app tab. Saved is omitted from the outside review-page shortcuts. No ad placements were specified for Saved.

Each ad unit is 316 points high: 12 top padding, 10 label, 12 gap, 250 creative, 32 bottom padding. Units are labelled Advertisement and use the design's #eee surface and #d0d0ff placeholder.

Use the outside page shortcuts or normal app navigation. Home hero opens the full recipe; collection titles open their collection; topic chips open the Summer tag. Desktop review controls include Next Advert, Figma placeholders, Sample Creative, and No Fill. Sample creative is an illustrative house-ad treatment; No Fill collapses empty ad slots for comparison. These two review options are prototype assumptions, not additional requirements from Figma.

Search, filters, alphabetical sort, saved recipes, folders, ingredient checkboxes, ratings, comments, and recipe sharing work with local demo data. Some repeated content and abbreviated recipe detail for other cards are demo content. Video cards are static preview thumbnails. There is no live ad loading or ad clickthrough.

Page URLs support `?page=home`, `?page=search`, `?page=collection`, `?page=tag`, and `?recipe=panzanella`. Local demo data uses the separate `ba-advertising-v1` storage key. Restart clears this prototype's state.

## Assets

Figma exports were downloaded on 1 December 2026. Original PNG bytes are retained in `design-sources/`; browser-sized WebP derivatives are served from `assets/`. SVG icons are original exports. BA fonts and base assets were reused from the previous prototype. No temporary Figma URLs are used at runtime.

## Verification

Checked in Chrome at 1440 × 1000 and 390 × 844: all five pages, correct ad counts and dimensions, six-card placement, image loading, next-ad jump, display modes, recipe/back navigation, filters, empty search, tag navigation, and mobile horizontal overflow. No JavaScript errors observed.
