# Sushant Patil: portfolio

Personal portfolio site built with React, TypeScript, Material UI and Vite.

## Tech stack

- React 19 + TypeScript
- Material UI (MUI) with a custom theme
- MUI Icons
- Vite
- GitHub Pages for deployment

## Run it on your computer

You need Node.js 22 or newer.

    npm install
    npm run dev

`npm run build` puts the finished site in `dist/`.

## Change the content

- Text, roles and skills: `src/data.ts`
- Theme colours: `src/theme.ts`
- Base CSS: `src/styles.css`
- Photo: `src/assets/sushant.jpg`
- Resume behind the download button: `src/assets/Sushant_Patil_Resume.pdf`

The phone number isn't shown on the page. To show it, set `phone` in `src/data.ts`.

## Project structure

    src/
    ├── theme.ts              # MUI theme (palette, typography, breakpoints)
    ├── App.tsx               # Root layout (responsive grid)
    ├── main.tsx              # Entry point (ThemeProvider, CssBaseline)
    ├── data.ts               # All site content
    ├── dates.ts              # Date formatting helpers
    ├── styles.css            # Base resets and print styles
    ├── assets/               # Photo and resume PDF
    └── components/
        ├── Sidebar.tsx       # Profile panel with photo, nav and contact links
        ├── Career.tsx        # Intro, interactive timeline and role card
        ├── Experience.tsx    # Skill chips (filterable) and role history
        └── Background.tsx    # Leadership, certifications, education, languages

## Deployment

### GitHub Pages

1. Name the repository `YOUR-USERNAME.github.io` to get the root address.
2. In the repository, open Settings > Pages and set Source to "GitHub Actions".
3. Push to `main`, or run the workflow again from the Actions tab.

### Vercel (alternative)

1. Sign in at vercel.com with GitHub, on the Hobby plan.
2. Add New > Project, then import the repository.
3. Vercel detects Vite. Keep the defaults and select Deploy.

Every push to `main` redeploys the site automatically.
