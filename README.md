# Jessica Rodgers — Portfolio

A portfolio site for a WordPress developer, built with Next.js. It showcases WordPress builds as case studies, with a focus on how designs become fast, accessible, easy-to-manage sites.

**Live site:** [jessicarodgers.dev](https://jessicarodgers.dev) _(coming soon)_

## Status

Work in progress. Currently building the homepage, project cards, and case study template.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router) with JavaScript
- CSS Modules and global CSS variables
- [Geist](https://vercel.com/font) via `next/font`
- Hosted on [Vercel](https://vercel.com) _(planned)_
- Headless WordPress as the content source _(planned)_

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/            Pages, layout, and global styles
    projects/     Case study routes
  components/     Reusable components (e.g. ProjectCard)
public/
  images/projects/  Project images
```

## Design Notes

| Token        | Value     |
| ------------ | --------- |
| Background   | `#faf9f6` |
| Text         | `#202b33` |
| Muted        | `#52616b` |
| Teal         | `#087f83` |
| Coral        | `#f38570` |
| Line         | `#dcdedb` |

## Roadmap

1. Static portfolio with case studies, deployed to Vercel
2. Connect headless WordPress (WPGraphQL) as the content source
3. Custom Gutenberg patterns and blocks rendered in Next.js

## Contact

[jessicarodgers.dev](https://jessicarodgers.dev) · [LinkedIn](www.linkedin.com/in/jessica-rodgers-5a153710) · [GitHub](https://github.com/JessiR)

What to adjust

Update Status and the Roadmap as you go. A README that matches reality is more convincing than one that overpromises, so mark things “planned” until they exist.
Fill in your LinkedIn and GitHub links, or delete that line for now.
If you’ve changed fonts or the folder structure, edit those sections to match.
Once the site is live, add a screenshot near the top. It’s the most effective single addition to a README.

As the project grows, a short “Decisions” section (why Next.js, why headless) is a nice way to show your thinking to technical interviewers.

When you’re ready, send me globals.css, layout.js, page.js, page.module.css, ProjectCard.js, and the contents of src/app/projects, and we’ll keep building.