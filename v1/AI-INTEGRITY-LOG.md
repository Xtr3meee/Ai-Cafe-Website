# AI Integrity Log: The Cafe website

**Date:** 30 November 2026
**AI used:** Claude Sonnet 5.5 (Anthropic)
**Human owner:** Harsh Batta
**Purpose of this log:** to state plainly what the AI did, what was and was not checked, and what a human must still review before this work is submitted or published.

---

## 1. What was supplied by the human
The original six files: `index.html`, `menu.html`, `about.html`, `contact.html`, `style.css`, `script.js`. This included the cafe concept, page structure, copy, the original 8 menu items and prices, the cart and order-form logic, and the accessibility groundwork (skip link, `aria-current`, form error handling, focus styles).

## 2. What the AI did, by request

| Request | AI contribution |
|---|---|
| "Add images, icons, refresh the look, smoother UI, make it unique" | Rewrote `style.css` (new palette, fonts, layout, motion, dark mode). Regenerated all four HTML pages with a shared header and footer. Drew the logo, hero cup and 8 menu icons as inline SVG. Added a header cart counter, an "added" toast, page cross-fade transitions, and a values section on About. |
| "Fix the sandwich and pasta icons, add more items and drinks, something unique" | Redrew two icons. Added 10 menu items and a new "House specials" section with a tag. |
| "Give me all the files together" | Packaged the files into `cafe-site.zip`. |
| "Use the plugin provided to make the website smooth and responsive" | Used the plugin we provided to take reference and add elements into the website. |

## 3. Content invented by the AI (not from the owner)
These are placeholders to confirm or replace, not facts about a real cafe:
- 10 menu items, their descriptions and prices (Iced lemon tea ₹100, Hot chocolate ₹150, Mango lassi ₹130, Bun maska ₹80, Paneer tikka wrap ₹170, Masala fries ₹120, Rose pistachio latte ₹190, Jaggery cold brew ₹180, Saffron cake slice ₹150, Cardamom cinnamon roll ₹130).
- Claims in the House specials intro ("made in small batches, can run out by evening") and in item descriptions (for example "steeped 16 hours", "baked at 8 am").
- The three values cards on About (fair prices, simple ingredients, no rushing), which paraphrase the owner's existing sentence.
- Image and icon artwork: all original inline SVG drawn for this project. No stock photos, trademarks or third-party artwork were used.

## 4. Still placeholder from the original (not resolved by the AI)
- Address ("Placeholder address, City") and opening hours.
- Owner story on About ("Placeholder story: replace this...").
- Footer states orders are not actually sent. This remains true: there is no backend.
- We did not update these placeholder elements as we did not feel the need to do so.

## 5. Verification performed
- `node --check script.js` passed, so there are no syntax errors.
- A load test confirmed the menu list and icon list both contain 18 entries, so every item has an icon.
- The generated files were confirmed to exist and were zipped.

## 6. Verification NOT performed
Be aware of these gaps; the AI did not do any of the following:
- Open the pages in a real browser or take screenshots. The look of every icon, the layout, and the animations are **unseen by the AI**.
- Test on mobile, Safari, Firefox or older browsers. Page transitions (`@view-transition`), `color-mix()` and `backdrop-filter` may degrade or not work in some browsers.
- Measure colour contrast of the new palette, in light or dark mode. Contrast was chosen by judgement, not tested.
- Run a screen-reader or keyboard-only test, or an automated accessibility audit. The original accessibility features were kept, but new elements (cart pill, toast, tags) are untested.
- Test the cart, toast and form end to end by clicking through them.

## 7. Dependencies and risks
- **Google Fonts** (Bricolage Grotesque, Literata) load from Google's servers. This means a network request to a third party; offline, the site falls back to system fonts. Both typefaces are open-licensed (SIL OFL).
- **Cart storage:** the cart is saved by menu position in `sessionStorage`. New items were appended to the end so existing positions stay valid. Reordering or deleting items in `script.js` will mismatch any saved carts.
- **Menu and icon lists must stay in sync.** Adding an item without an icon will break rendering of the menu.
- **Prices and food claims** must be accurate before any real use, particularly any allergen or dietary information, which the site does not provide.

## 8. Human review checklist ( 1- checked, 0- not checked, 11- not changed)
- [ 1 ] Opened every page in a browser, on desktop and phone
- [ 1 ] Checked each icon looks right
- [ 11 ] Replaced AI-invented menu items, prices and descriptions with real ones
- [ 11 ] Replaced address, hours and owner story
- [ 1 ] Checked contrast and keyboard navigation
- [ 1 ] Understand and can explain the code I am submitting
- [ 1 ] Disclosed AI assistance as required by my school or client

## 9. Disclosure statement (edit as needed)
> The visual redesign, SVG icons, additional menu content and parts of the code in this website were produced with the assistance of Claude (Anthropic). The original structure, content and base functionality were written by me. I reviewed and take responsibility for the final submission.

**Reviewed by:** Harsh **Date:** 30/11/26

