# Jessica Rodgers | Portfolio

Portfolio site for a WordPress developer with 16+ years of experience. It showcases WordPress builds, with a focus on turning designs into fast, accessible, easy-to-manage websites.

**Live site:** [jessica-portfolio-c1hu.vercel.app](https://jessica-portfolio-c1hu.vercel.app) (jessicarodgers.dev coming soon)

## Status

Work in progress. The homepage and project cards are live. Case study pages are being built.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with JavaScript
- Plain CSS, split into files by section
- Geist and Geist Mono through `next/font`
- Deployed on [Vercel](https://vercel.com) from GitHub

## Run it locally

```bash
git clone https://github.com/JessiR/jessica-portfolio-site.git
cd jessica-portfolio-site
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/          Pages, layout, project pages, and styles
  components/   Reusable components (ProjectCard, NorthArrowIcon)
public/
  images/       Project screenshots
```

## Design notes

| Token      | Value     |
| ---------- | --------- |
| Background | `#faf9f6` |
| Text       | `#202b33` |
| Muted      | `#52616b` |
| Teal       | `#087f83` |
| Coral      | `#f38570` |
| Line       | `#dcdedb` |

## Roadmap

1. Case study pages showing each design next to the finished build
2. Screenshots for every project
3. Connect headless WordPress as the content source
4. Custom Gutenberg patterns and blocks

## Contact

Get in touch through the [contact section](https://jessica-portfolio-c1hu.vercel.app/#contact) of the site.