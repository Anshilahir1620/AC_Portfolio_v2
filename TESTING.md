# Portfolio v6 verification

Tested with Node 24 and headless Chromium on Linux. The live Three.js scene ran with software WebGL at 1280 CSS pixels. The 1366 and 390 pixel tests used two logical CPUs to exercise the rendered pose fallback. A 320 pixel test used reduced motion and displayed the static robot. No horizontal overflow was detected at these widths.

A 400 pixel wheel input moved through intermediate positions and settled at 400 pixels. The View my work link changed the hash to #projects and left about 76 pixels above the section at both 1366 and 390 pixels. The page scrollbar was hidden. The exported resume matched public/resume.pdf.

Run npm run lint, npm run typecheck and npm run build after editing. Check the loading sequence on a fresh visit without a hash. Scroll down and back up to review the reversible scaling on the hero, projects and contact block. Try the navigation links with reduced motion enabled.

Physical phones, Windows graphics drivers and real-device frame rates were not tested.
