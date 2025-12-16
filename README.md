This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

```
client
├─ app
│  ├─ admin
│  │  ├─ AdminSetupPage
│  │  │  └─ page.tsx
│  │  ├─ dashboard
│  │  │  └─ page.tsx
│  │  └─ login
│  │     ├─ layout.tsx
│  │     └─ page.tsx
│  ├─ api
│  │  ├─ auth
│  │  │  ├─ init-admin
│  │  │  │  └─ route.ts
│  │  │  ├─ login
│  │  │  │  └─ route.ts
│  │  │  └─ verify
│  │  │     └─ route.ts
│  │  ├─ images
│  │  │  ├─ route.ts
│  │  │  ├─ upload
│  │  │  │  └─ route.ts
│  │  │  └─ [id]
│  │  │     └─ route.ts
│  │  ├─ news
│  │  │  ├─ route.ts
│  │  │  └─ [id]
│  │  │     └─ route.ts
│  │  └─ projects
│  │     ├─ route.ts
│  │     └─ [id]
│  │        └─ route.ts
│  ├─ favicon.ico
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ projects
│     └─ page.tsx
├─ components
│  ├─ About.tsx
│  ├─ BackToTop.tsx
│  ├─ Blog.tsx
│  ├─ Carousel.tsx
│  ├─ ContactQuotePage.tsx
│  ├─ Facts.tsx
│  ├─ FAQs.tsx
│  ├─ Feature.tsx
│  ├─ Footer.tsx
│  ├─ home
│  │  ├─ ContactQuotePage
│  │  ├─ homePage.tsx
│  │  └─ PageHeader.tsx
│  ├─ NavBar.tsx
│  ├─ Projects.tsx
│  ├─ Service.tsx
│  ├─ Team.tsx
│  ├─ Testimonial.tsx
│  ├─ TopBar.tsx
│  └─ VideoSection.tsx
├─ eslint.config.mjs
├─ lib
│  ├─ api
│  ├─ auth.ts
│  ├─ db.ts
│  └─ mongodb.ts
├─ middleware.ts
├─ next.config.ts
├─ package-lock.json
├─ package.json
├─ postcss.config.mjs
├─ public
│  ├─ css
│  │  └─ style.css
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ img
│  │  ├─ about.jpg
│  │  ├─ blog-1.jpg
│  │  ├─ blog-2.jpg
│  │  ├─ blog-3.jpg
│  │  ├─ carousel-1.jpg
│  │  ├─ carousel-2.jpg
│  │  ├─ carousel-3.jpg
│  │  ├─ IMG-20251127-WA0000.jpg
│  │  ├─ IMG-20251127-WA0001.jpg
│  │  ├─ IMG-20251127-WA0002.jpg
│  │  ├─ IMG-20251127-WA0003.jpg
│  │  ├─ IMG-20251127-WA0004-removebg-preview.png
│  │  ├─ IMG-20251127-WA0004.jpg
│  │  ├─ IMG-20251127-WA0004.png
│  │  ├─ IMG-20251127-WA0005.jpg
│  │  ├─ portfolio-1.jpg
│  │  ├─ portfolio-2.jpg
│  │  ├─ portfolio-3.jpg
│  │  ├─ portfolio-4.jpg
│  │  ├─ portfolio-5.jpg
│  │  ├─ portfolio-6.jpg
│  │  ├─ post-1.jpg
│  │  ├─ post-2.jpg
│  │  ├─ post-3.jpg
│  │  ├─ post-4.jpg
│  │  ├─ post-5.jpg
│  │  ├─ quote.png
│  │  ├─ service-1.jpg
│  │  ├─ service-2.jpg
│  │  ├─ service-3.jpg
│  │  ├─ service-4.jpg
│  │  ├─ service-5.jpg
│  │  ├─ service-6.jpg
│  │  ├─ single.jpg
│  │  ├─ team-1.jpg
│  │  ├─ team-2.jpg
│  │  ├─ team-3.jpg
│  │  ├─ team-4.jpg
│  │  ├─ testimonial-1.jpg
│  │  ├─ testimonial-2.jpg
│  │  ├─ testimonial-3.jpg
│  │  ├─ testimonial-4.jpg
│  │  └─ user.jpg
│  ├─ js
│  │  └─ main.js
│  ├─ lib
│  │  ├─ animate
│  │  │  ├─ animate.css
│  │  │  └─ animate.min.css
│  │  ├─ counterup
│  │  │  └─ counterup.min.js
│  │  ├─ easing
│  │  │  ├─ easing.js
│  │  │  └─ easing.min.js
│  │  ├─ flaticon
│  │  │  ├─ backup.txt
│  │  │  ├─ font
│  │  │  │  ├─ flaticon.css
│  │  │  │  ├─ Flaticon.eot
│  │  │  │  ├─ flaticon.html
│  │  │  │  ├─ Flaticon.svg
│  │  │  │  ├─ Flaticon.ttf
│  │  │  │  ├─ Flaticon.woff
│  │  │  │  ├─ Flaticon.woff2
│  │  │  │  └─ _flaticon.scss
│  │  │  └─ license
│  │  │     └─ license.pdf
│  │  ├─ isotope
│  │  │  ├─ isotope.pkgd.js
│  │  │  └─ isotope.pkgd.min.js
│  │  ├─ lightbox
│  │  │  ├─ css
│  │  │  │  ├─ lightbox.css
│  │  │  │  └─ lightbox.min.css
│  │  │  ├─ images
│  │  │  │  ├─ close.png
│  │  │  │  ├─ loading.gif
│  │  │  │  ├─ next.png
│  │  │  │  └─ prev.png
│  │  │  ├─ js
│  │  │  │  ├─ lightbox.js
│  │  │  │  └─ lightbox.min.js
│  │  │  └─ links.php
│  │  ├─ owlcarousel
│  │  │  ├─ assets
│  │  │  │  ├─ ajax-loader.gif
│  │  │  │  ├─ owl.carousel.css
│  │  │  │  ├─ owl.carousel.min.css
│  │  │  │  ├─ owl.theme.default.css
│  │  │  │  ├─ owl.theme.default.min.css
│  │  │  │  ├─ owl.theme.green.css
│  │  │  │  ├─ owl.theme.green.min.css
│  │  │  │  └─ owl.video.play.png
│  │  │  ├─ LICENSE
│  │  │  ├─ owl.carousel.js
│  │  │  └─ owl.carousel.min.js
│  │  ├─ slick
│  │  │  ├─ ajax-loader.gif
│  │  │  ├─ config.rb
│  │  │  ├─ fonts
│  │  │  │  ├─ slick.eot
│  │  │  │  ├─ slick.svg
│  │  │  │  ├─ slick.ttf
│  │  │  │  └─ slick.woff
│  │  │  ├─ slick-theme.css
│  │  │  ├─ slick-theme.less
│  │  │  ├─ slick-theme.scss
│  │  │  ├─ slick.css
│  │  │  ├─ slick.js
│  │  │  ├─ slick.less
│  │  │  ├─ slick.min.js
│  │  │  └─ slick.scss
│  │  ├─ waypoints
│  │  │  ├─ links.php
│  │  │  └─ waypoints.min.js
│  │  └─ wow
│  │     ├─ wow.js
│  │     └─ wow.min.js
│  ├─ next.svg
│  ├─ vercel.svg
│  └─ window.svg
├─ README.md
├─ scripts
│  └─ create-admin.ts
└─ tsconfig.json

```