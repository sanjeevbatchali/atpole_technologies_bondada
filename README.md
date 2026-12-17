# ATPOLE management prototype

Open index.html in Chrome, Edge or Safari. No build or installation required. Edit the HTML files directly. Shared styling lives in style.css and interactions in site.js.

## GitHub Pages

Create an empty GitHub repository. In Settings → Pages choose GitHub Actions as the source. Pages may be publicly accessible. Confirm visibility is appropriate for management review before deployment.

From this Git folder run the commands below, substituting your GitHub account and repository.

    git remote add origin https://github.com/OWNER/REPOSITORY.git
    git push -u origin main

Check Actions → Publish prototype for the deployment URL. If Pages was enabled after pushing, use Run workflow. The ZIP contains source files without Git history. If starting from the ZIP, extract it and run git init -b main, git add . and git commit -m "Initial prototype" first.

## Before launch

Content and original company assets come from https://atpole.com/. Logos are rendered in white via CSS. The opening motor cutaway is an AI illustration. Replace with approved photography for model-specific marketing. Confirm the company name, leadership, client permissions, specifications and certification status before public release. The contact form opens an email draft and stores no data. Set up a form backend if direct submissions are needed. Plan redirects from legacy WordPress URLs before migrating the live domain.

## Copper & Graphite website

All 37 pages use the same static shell, native disclosures and keyboard enhancements. Interior page templates use assets/design/pages.css and pages.js. The original style.css and site.js are retained for reference and are no longer linked. No server or runtime build is required.

- Shared design tokens, navigation and footer styling live in assets/design/system.css. The compact menu breakpoint is 960 CSS pixels in both system.css and navigation.js. The phone image layout begins at 700 pixels in home.css.
- Edit components/header.html or components/footer.html, then run `node components/sync.mjs` from the repository root and commit the refreshed HTML. All pages have paired shared markers. For another page, include system.css, navigation.js with defer, the two marker pairs and targets #top and #main. Include pages.css and pages.js for the interior page layouts.
- The static Pages upload already includes assets/design. The sync script and source partials stay outside the published directory. The social preview points at the GitHub Pages base path and will only be available after deploying the new files.
- The stator, road, testing, conveyor and drone scenes are AI illustrations. Replace them with approved photography at the same aspect ratio for final corporate release. The assembly, summit photo, brand and customer marks are existing repository assets. Confirm model identity, attribution and usage rights before external marketing. The original contact route opens an email draft.
- Space Grotesk, IBM Plex Sans and IBM Plex Mono are served locally. Their licences are beside the WOFF2 files.

## Content and review

The technology diagrams are explanatory illustrations only. They do not represent dimensioned drawings or measured performance. The application links are selection prompts, not assertions of certified compatibility. Product topic links use a public topic parameter and never pass contact details in the URL. The form prepares an email or copies a draft. There is no backend.

Confirm the original technical limits, especially the EV ranges, wheelchair test conditions, submersible envelope and the test bench maxima. The conflicting drone KV range remains omitted. Check usage rights for the third-party Klassic Wheels report before launch. Quality shows the eight original scans grouped by scope.

## Pages build

Run `node components/build.mjs public` with a fresh output directory to reproduce the deployment. The build checks the page inventory and stages referenced assets, the sitemap and the error page. Update canonical and social URLs, structured data, sitemap and error page links when changing the host or repository path.
