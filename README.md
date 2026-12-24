# Sushant Patil: portfolio

React + TypeScript, built with Vite.

## Run it on your computer

You need Node.js 22 or newer.

    npm install
    npm run dev

`npm run build` puts the finished site in `dist/`.

## Change the content

- Text, roles and skills: `src/data.ts`
- Colours: the variables at the top of `src/styles.css`
- Photo: `src/assets/sushant.jpg`
- Resume behind the download button: `src/assets/Sushant_Patil_Resume.pdf`

The phone number isn't shown on the page. To show it, set `phone` in `src/data.ts`.

## Put it on GitHub first

Create an empty repository on github.com, then in this folder:

    git init
    git add .
    git commit -m "Portfolio site"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
    git push -u origin main

## Option 1: Vercel (free .vercel.app address)

1. Sign in at vercel.com with GitHub, on the Hobby plan.
2. Add New > Project, then import the repository.
3. Vercel detects Vite. Keep the defaults (build `npm run build`, output `dist`) and select Deploy.
4. To change the address, open the project's Settings > Domains and edit the .vercel.app name.

Every push to `main` redeploys the site. You can delete `.github/` if you use Vercel.

## Option 2: GitHub Pages (free .github.io address)

1. Name the repository `YOUR-USERNAME.github.io` to get the address without a subfolder.
2. In the repository, open Settings > Pages and set Source to "GitHub Actions".
3. Push to `main`, or run the workflow again from the Actions tab.

## Optional: a free .is-a.dev address

Once the site is live, follow the current instructions at https://github.com/is-a-dev/register.
You request the name with a pull request and maintainers review it.
 