# Galen Yuan — Personal Portfolio

My React portfolio for professional experience, projects, technical build notes, certifications, and contact.

Live site: [galen-yuan.com](https://www.galen-yuan.com/)

## What the site includes

- An illustrated home page featuring Health Lens, Codexlingo and Cloud Support Desk.
- Experience, education, credentials and a downloadable one-page résumé.
- Fifteen projects with filters for live demos, source-only projects and private work.
- Fourteen engineering notes, including a breakdown of the Health Lens synthetic test results.
- Keyboard navigation, reduced motion support, responsive layouts and a contact form with direct email fallback.

Project information and article routes live in `src/data/projectData.js`. The first three entries feature on the home page. Preserve existing article paths when editing. When replacing `public/cv.pdf`, update the URL version in the header and HTML fallback to refresh previously cached copies.

## Tech stack

React, React Router, CSS, locally bundled Newsreader and DM Sans fonts, Framer Motion, React Icons and Create React App.

## Run locally

```bash
npm install
npm start
```

The default local URL is `http://localhost:3000/`. A custom port can be supplied with `PORT=4174 npm start`.

## Validation

```bash
CI=true npm test -- --watchAll=false
npm run build
```

## Contact form

The contact form posts to FormSubmit's cross-origin AJAX endpoint for `galenyuan1@gmail.com`. FormSubmit requires a one-time activation from the email it sends to that inbox before production messages are delivered.

The form includes:

- required name, email, and message fields;
- optional subject;
- loading, success, and error states;
- a hidden honeypot field;
- a direct `mailto:` option if the form service is unavailable.

## Deployment

The live domain uses CloudFront with a private S3 origin. During the December 2026 release, pushing the same source to `master` and `Deployment` did not update the site. The release was published from the tested production build.

1. Run the tests and build, then verify the output locally.
2. Confirm the CloudFront aliases and S3 origin for the portfolio. Back up existing entry files before updating.
3. Upload hashed static assets first, keeping earlier versions available to returning visitors. Upload public files such as the résumé with cache revalidation, then publish `index.html` last with caching disabled.
4. Invalidate the distribution cache and verify both domains, deep links, and the PDF download.
