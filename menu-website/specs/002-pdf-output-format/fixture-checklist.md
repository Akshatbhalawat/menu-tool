# Fixture Checklist: PDF Output Format

Use this checklist while implementing and verifying the PDF output feature.

## Fixtures

- [ ] Short single-menu booking renders one cover page and one menu page.
- [ ] Three-menu booking renders one cover page followed by three event menus in order.
- [ ] Long-menu booking with at least 60 food items renders continuation pages without blank duplicates.
- [ ] Missing optional fields do not leave empty labels or awkward gaps.
- [ ] Each template style visibly changes the PDF while preserving readability.
- [ ] Logo, pattern, image, and none watermark modes render correctly.
- [ ] Long food item names wrap without clipping or overlap.

## Implementation Notes

- Static implementation is complete for shared PDF planning, cover/menu rendering, styling controls, watermark modes, and pagination behavior.
- Automated build, lint, and browser/PDF fixture verification are currently blocked because `npm install` cannot reach `registry.npmjs.org` from the sandbox.

## Visual References

- Available visual HTML reference: `/Users/akshaakj/Documents/Codex/2026-05-02/files-mentioned-by-the-user-menu/menu-pdf-app.html`
- Available nearby sample PDF: `/Users/akshaakj/Documents/Codex/2026-05-02/files-mentioned-by-the-user-menu/example-menu-output.pdf`
- Original sample PDF path supplied in the request was not present at validation time.
