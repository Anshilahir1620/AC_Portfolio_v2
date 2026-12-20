# Portfolio verification • 18 December 2026

## Production and layout

- Passed npm run lint, npm run typecheck and npm run build on Node 24. The static export produced the home page, error page, robots, sitemap and icon. The exported résumé matched the original bytes.
- Opened the production export through the hosted local preview. Additional Playwright Chromium checks served the same exported bytes through request interception. No document overflow at 320, 375, 390, 430, 640, 768, 1024, 1280, 1440 or 1920 CSS pixels. Reduced-motion captures were used to inspect the full page, with closer checks at desktop, tablet and mobile sizes. The 640 px test approximates a 1280 px window at 200% zoom. Native browser zoom was not independently tested.
- Exercised the six navigation anchors, history traversal, mobile menu taps, all four expandable skills, hover, Enter, three project disclosures, certificate viewer, Escape, fast scrolling, copy feedback and résumé download. The intercepted offline download was canceled, so the file download was repeated successfully in the hosted preview. No email was sent.
- Checked live URLs. GitHub profile, four repository URLs, three demo landing pages and Udemy credential returned HTTP 200. LinkedIn returned 999 to automation. Its address matches the brief. No live account, payment or prediction transactions were attempted.

## Graphics

- Captured animated frames in Chromium with SwiftShader at 1440 × 900, 390 × 844 and landscape 844 × 390. Compared pointer positions to confirm head rotation. Verified canvas removal off screen and reappearance on reload. In short landscape windows scroll to see the full hero.
- Confirmed no canvas for reduced motion and a visible fallback when WebGL 2 context creation was forced to fail. Added that preflight after a cloud browser reported context errors. No uncaught errors in final automated Chromium runs. Three.js emits a Clock deprecation warning from the rendering stack.
- Physical mobile GPU performance, long-session memory stability, native zoom, cross-browser coverage, Lighthouse scores, LCP, CLS and sustained frame rate were not measured.

## Content checks

The current MCQ Agent repository describes React, Gemini and Pinecone topic retrieval. The supplied résumé names Streamlit. The stock training script uses a Random Forest and gives no held-out evaluation. Ekomart uses the FastAPI and Next.js repositories. Its public demo displays Freshmart. Screenshots show actual interfaces and load independently of the apps. The original résumé is unchanged. Do a final résumé consistency and phone privacy review before public release.

## Second revision

This revision replaces the old skill disclosures with a shared detail panel. Checked four categories by mouse, switched focus with Tab and used touch input at mobile widths. Captured the opening visor, the hidden intro after its timeout, all four WebGL head directions and alternate poses without WebGL. Checked the reduced-motion path, rapid scrolling and width changes across 320 to 1920 CSS pixels, including 1144 × 690 for the original feedback. The fallback uses discrete poses instead of continuous 3D rotation. Earlier measurements above describe the initial release.

## Third revision

- Ran the production build, Biome lint and TypeScript checks. Tested the exported site in Chromium with the non-WebGL robot visible. Changed the fallback to draw the selected pose on a small 2D canvas only when the pose changes.
- Checked the header, dialog and page width at 320, 375, 390, 430, 526, 760, 761, 768, 820, 951, 1024, 1144 and 1440 CSS pixels. No horizontal overflow in the final run.
- Measured intermediate and final navigation opacity on opening and closing at 526 × 690. Exercised Escape, reduced motion, switching from menu to chat, suggested questions, typed questions, project follow-ups, clearing the chat and following a section link.
- Tested assistant responses against 23 profile questions, 15 unrelated or adversarial questions and all suggested project follow-ups. This is a finite rule set and does not understand every possible phrasing.

## Fourth revision

The floating Ask AC launcher stays in the lower right. Tested opening the chat during the initial visor animation and repeatedly closing it, typing questions and moving focus outside the chat in Chromium. The intro is removed after its first run or interaction. Checked the desktop and mobile launcher during scrolling. Lint, TypeScript and the production export passed.

## Fifth revision

Checked the snowfall on desktop and mobile with Chromium. Compared canvas frames, verified its fixed position after scrolling, opened navigation and Ask AC, toggled snow, refreshed with it disabled and switched on reduced motion. Checked page and header widths at 320, 390, 526, 760, 761, 768, 1024, 1144 and 1440 CSS pixels.
