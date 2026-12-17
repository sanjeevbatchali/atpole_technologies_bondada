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

