# Anshil Chotara • portfolio

Next.js App Router static export with React, TypeScript, Tailwind CSS, Lucide, GSAP ScrollTrigger, Motion, React Three Fiber, Drei and Three.js. No API server or secrets are required. The three external demo sites have independent backends.

## Run locally

Use Node 22.13+ or Node 24 and npm. From the extracted project folder run these commands in PowerShell or a terminal.

```sh
npm ci
npm run dev
```

Open the localhost address shown by Next.js. For a production check, stop the development server and run

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

The last command serves the exported out folder over HTTP. Opening index.html directly from disk will break absolute paths. Use a hardware-accelerated browser for interactive 3D.

## Editing

- app/data.ts holds the contact links, skills, project workflows, source repositories, demo slugs and education. Skill links use the project array index. Update those indexes if reordering projects.
- app/page.tsx contains the hero, personal story, internship, certificate link, learning goal and section markup. app/style.css contains responsive styles, colors and motion preferences.
- components/Controls.tsx handles navigation, clipboard, certificate dialog, skill expansion and scroll effects.
- components/Robot.tsx defines AC-01 in code. Dimensions are scene units. The visor glow uses a local shader. Lightformers generate reflections without an HDR download. components/Scene.tsx handles loading, visibility and fallback. After changing the robot, refresh public/robot.webp from a square transparent canvas capture.
- Replace public/anshil.webp, resume.pdf, certificate.pdf, certificate.webp and share.jpg as needed. Keep screenshots named for the project slug. Check the résumé before publishing because it contains a phone number and describes earlier project versions.
- After editing, repeat the checks above. The year updates at build time.

## Vercel deployment

Create a new Git repository from the extracted folder. Commit the source including package-lock.json. In Vercel import that repository as a new project, select Next.js and use npm run build. The static output is out. Use Node 24. Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin without a trailing slash before the production build. The fallback is the existing anshilahir.vercel.app domain from the brief. Rebuild after a domain change to refresh social metadata, sitemap and robots. Check the preview URL before changing any existing domain.

## Assets and sources

Anshil supplied the photo, résumé and Udemy credential. Project previews are browser captures of the linked public apps, including the Freshmart sign-in screen for Ekomart. These assets remain with their respective owners. The monogram and procedural robot were made for this project. No stock 3D model, external texture service or generated project UI is used. Manrope is bundled locally through Fontsource under the SIL Open Font License in Manrope-LICENSE.txt. Lucide icons are ISC licensed with inherited MIT artwork. See the installed lucide-react LICENSE. Code dependencies retain their package licenses, including the GSAP Standard License. The lockfile records versions and registry sources.

## Motion update

The AC-01 intro runs for 1.62 seconds using CSS only. It does not wait for the network. A section fragment, focus or a reduced-motion preference bypasses it. The visor animation and the toolkit illustration live in app/style.css.

The gaze hook in components/useGaze.ts calculates the target relative to the robot's visor. A mouse holds its last target until the pointer leaves. Tap or touch movement gives the robot a temporary target. A click adds a nod. On WebGL 2 devices the eyes, neck and torso respond at different speeds. For browsers without a usable context, public/gaze-0.webp through public/gaze-4.webp contain 45 original renders of AC-01 in a 9-column, 5-row grid. Each cell is 800 pixels square. Angles progress left to right across columns and top to bottom down rows. The still image is the reduced-motion and initial-loading state.

Toolkit selection is by pointer hover, keyboard focus or tap. Change the entries in app/data.ts and keep the corresponding Lucide icons in components/Controls.tsx in sync. Lenis smooths wheel and anchor scrolling. Touch scrolling stays native. ScrollTrigger scales the hero, project cards and contact block with scroll position, replays section entrances as the visitor scrolls in either direction and refreshes when a project expands.

## Portfolio assistant and navigation

The floating orange Ask AC button in the bottom-right corner opens a keyboard-accessible chat dialog. The browser selects approved answers from app/answers.ts and app/data.ts. Edit these files when the résumé or project list changes. The summaries and project terms use the same order as the projects array. Responses can link to a portfolio section, an existing PDF, a demo, a repository or an email draft.

The assistant is a local, rule-based conversational guide. No model key, remote chat endpoint, transcript storage or API setup is needed. It retains up to 30 exchanges while this page is open. Clear chat or reload to reset. It understands common English questions and the most recent project for follow-ups. Ambiguous wording may match a broad answer or trigger the scope reminder. It cannot browse, send messages, verify current availability or answer general questions.

The mobile navigation slides open and closed. Escape, an outside tap or selecting a destination closes it. Motion is skipped when the visitor requests reduced motion.

## Snowfall

Use the snowflake beside Resume to switch the decorative snowfall on or off. The browser stores this preference under ac-snowfall. Reduced motion starts with the effect disabled. The canvas ignores clicks, sits below navigation and dialogs, and pauses in hidden tabs. Edit components/Snowfall.tsx to adjust density, drift and falling speed.
