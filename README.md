# Irene Rubio Portfolio

A visual portfolio built with Next.js App Router. The site presents Irene's frontend development work through two complete visual modes:

- **Editorial:** a light, image-led presentation.
- **Cinematic:** a darker, more immersive presentation.

The project is designed as a mostly static, server-rendered portfolio with focused client-side interactions for transitions, navigation, the CV modal, and the technology marquee.

## Getting Started

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

This command starts Next.js on [http://localhost:3000](http://localhost:3000) and opens the site in Google Chrome. To start Next.js without opening a browser, use:

```bash
node_modules/.bin/next dev
```

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server and open Google Chrome. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run the Next.js linter. |
| `npm test` | Run the Playwright test suite. |
| `npm run test:ui` | Open the Playwright test UI. |
| `npm run test:report` | Open the latest Playwright HTML report. |

## Architecture

The application is a single-page App Router application:

```text
app/layout.js
	Root layout, metadata, viewport, and global styles

app/page.js
	Server-rendered page composition
	Reads the selected hero mode and loads local data

components/ModeTransitionShell.js
	Client boundary for visual transitions and mode interaction
	Renders HeroA or HeroB

components/
	HeroA.js and HeroB.js       Visual hero variants
	HeroNav.js                  Responsive navigation and mode toggle
	CVModal.js                  CV preview and download modal
	ProjectsCarousel.js         Featured case study and project grid
	TechStackAccordion.js       Technology marquee and reduced-motion view
	AboutSection.js             About content and media
	ContactSection.js           Contact links

lib/
	theme.js                    Hero mode cookie reading and normalization
	data/                       Projects and technology content

app/actions/theme-actions.js
	Server Action that stores the selected hero mode
```

Most components remain Server Components. Only interactive areas use the client boundary, keeping the initial page lightweight while still supporting rich interactions.

## Hero Mode Persistence

The selected visual mode is stored in the `heroVersion` cookie:

1. The user activates the mode toggle.
2. A Server Action validates and stores either `A` or `B`.
3. The home route is revalidated.
4. The server renders `HeroA` or `HeroB` on the next render.

The preference lasts for one year and survives a full page reload. This avoids relying on `localStorage` or applying the visual mode only after hydration.

## Content and Assets

- Project content is stored in [lib/data/projects.js](lib/data/projects.js).
- Technology content is stored in [lib/data/techSkills.js](lib/data/techSkills.js).
- Images, local fonts, and the CV PDF are served from `public/`.
- Global styling and visual-mode transitions live in [app/globals.css](app/globals.css).

The project uses local `ClashDisplay` and `Roundo` font files rather than `next/font` or the default Geist setup from the original Next.js starter.

## Accessibility and Testing

The Playwright suite covers:

- Automated accessibility checks with Axe in both visual modes.
- Hero mode switching, cookie persistence, and reload behavior.
- CV modal semantics, download link, scroll locking, and Escape-to-close.
- Technology marquee controls and the reduced-motion alternative.

Tests run in Chromium desktop and Pixel 7 mobile configurations. To run them on another port:

```bash
PLAYWRIGHT_PORT=3001 npm test
```

The test server is started automatically by Playwright using Next.js development mode.

## Deployment

Build and run the production version locally with:

```bash
npm run build
npm run start
```

The application can be deployed to a Next.js-compatible hosting platform such as [Vercel](https://vercel.com/).

## Next.js Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router Documentation](https://nextjs.org/docs/app)
- [Playwright Documentation](https://playwright.dev/docs/intro)
