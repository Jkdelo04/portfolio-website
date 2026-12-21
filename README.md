# Julia DeLorenzo portfolio

A static personal portfolio. Open `index.html` in a browser; no installation or build step is required. Relative paths allow hosting at a domain root or a GitHub Pages repository path.

See the [documentation index](docs/README.md) and [agent instructions](AGENTS.md) for the project map and workflow.

## Add a project

1. Add a portrait image to this folder, ideally around 720 by 1000 pixels.
2. In `projects.js`, copy the example inside the brackets, remove the leading `//`, and replace the sample values. Keep the comma at the end.
3. Save and reload `index.html`. Click the card to verify its description and destination.

The image and URL fields are optional. Without an image the card uses the default artwork. Without a URL the dialog shows only the description. An empty list restores the coming-soon message. Keep unpublished details out of a public repository, including comments.

## Update the page

- `index.html` holds the introduction, experience, social links, and email.
- `site.js` holds the five background stories and dialog behavior.
- `Julia-DeLorenzo.pdf` is a public copy without the phone number or projects. Check any replacement before publishing.
- `style.css` controls layout and colors. The five cover images share `covers.png`. Inter is bundled under the license in `OFL.txt`.
- `Book.blend` and `Book.png` are artwork assets.

## Verify

Run `node --check projects.js` and `node --check site.js` if Node.js is available. Open `index.html` and check links, project and story dialogs, keyboard navigation, and the mobile menu at narrow and wide widths. There is no configured automated test suite, build, or CI in this folder.

## Publish

The [GitHub repository](https://github.com/Jkdelo04/portfolio-website) publishes the site with GitHub Pages from the root of `main`. After pushing changes, check the [published site](https://jkdelo04.github.io/portfolio-website/) after deployment.

