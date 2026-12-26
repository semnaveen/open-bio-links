# OpenBioLinks

Build a personal link-in-bio page with one of six free, responsive templates. Each folder includes its own HTML, CSS, images, fonts, icons, and any JavaScript it needs. You can edit it in a text editor and preview it in your browser without installing anything.

**[Browse all live demos](https://semnaveen.github.io/open-bio-links/)** · [Download all six templates](https://semnaveen.github.io/open-bio-links/downloads/openbiolinks.zip) · [Set up your page](#set-up-your-page)

## Choose a template

Select a screenshot to open the live demo. Use the ZIP link under it to download just that template.

| Coaching | Portfolio | Beauty Studio |
| :---: | :---: | :---: |
| [![Dark coaching profile with booking links](previews/coaching.webp)](https://semnaveen.github.io/open-bio-links/coaching/) | [![Light personal portfolio with pill-shaped links](previews/portfolio.webp)](https://semnaveen.github.io/open-bio-links/portfolio/) | [![Nail studio portrait and appointment cards](previews/beauty-studio.webp)](https://semnaveen.github.io/open-bio-links/beauty-studio/) |
| [Live demo](https://semnaveen.github.io/open-bio-links/coaching/) · [Download ZIP](https://semnaveen.github.io/open-bio-links/downloads/coaching.zip) | [Live demo](https://semnaveen.github.io/open-bio-links/portfolio/) · [Download ZIP](https://semnaveen.github.io/open-bio-links/downloads/portfolio.zip) | [Live demo](https://semnaveen.github.io/open-bio-links/beauty-studio/) · [Download ZIP](https://semnaveen.github.io/open-bio-links/downloads/beauty-studio.zip) |

| Lifestyle | Digital Creator | Fitness |
| :---: | :---: | :---: |
| [![Lifestyle blog with photo shortcuts and a shop](previews/lifestyle.webp)](https://semnaveen.github.io/open-bio-links/lifestyle/) | [![Travel creator profile with vertical social links](previews/digital-creator.webp)](https://semnaveen.github.io/open-bio-links/digital-creator/) | [![Fitness coach profile with workout shortcuts](previews/fitness.webp)](https://semnaveen.github.io/open-bio-links/fitness/) |
| [Live demo](https://semnaveen.github.io/open-bio-links/lifestyle/) · [Download ZIP](https://semnaveen.github.io/open-bio-links/downloads/lifestyle.zip) | [Live demo](https://semnaveen.github.io/open-bio-links/digital-creator/) · [Download ZIP](https://semnaveen.github.io/open-bio-links/downloads/digital-creator.zip) | [Live demo](https://semnaveen.github.io/open-bio-links/fitness/) · [Download ZIP](https://semnaveen.github.io/open-bio-links/downloads/fitness.zip) |

## Set up your page

1. Download a ZIP above and extract it. If you downloaded the whole collection, open the folder for your chosen template, such as `portfolio/`. The top-level `index.html` in the collection opens the gallery.
2. Double-click your template’s `index.html` to preview it. Open the same file in a text editor such as VS Code to make changes.
3. Replace the title, page description, name, bio, and any sample testimonials, prices, or dates. Save the file and refresh the browser to see your edits.
4. Keep `styles.css`, `assets/`, and any `.js` files alongside `index.html`. Keep the font and icon licenses in `assets/`.

### Add your own links

Search for `example.com` in `index.html`. Replace each sample `href` with your full destination URL, then remove `title="Sample destination"`. For example, you can change the first coaching link to a booking request by email.

```html
<a href="mailto:hello@yourdomain.com?subject=Coaching">Book a free call</a>
```

- **Social icons** — Update the URL and the `aria-label` if you change platforms. Remove links you don’t need.
- **More cards** — Copy the entire card from `<a` through `</a>` and paste it beside the original. Change the link, label, and any image inside it.
- **Fitness** — Replace the YouTube and Spotify searches with your own video and playlist URLs. Keep shortcuts such as `href="#workouts"` paired with their section IDs. To add a workout, copy one link inside `.slides`.

### Change photos and colors

Replace a photo in `assets/` with a similarly framed WebP using the same filename. To use a different format or filename, update the matching image in `index.html` and write appropriate alternative text.

```html
<img class="portrait" src="assets/my-photo.jpg" alt="Avery Patel">
```

Keep the original CSS class. A square photo works well for circular avatars. For Beauty Studio, choose a photo with the person on the left and open space on the right. Edit `styles.css` to adjust colors, spacing, and type sizes.

### Connect a newsletter

Coaching, Lifestyle, Digital Creator, and Fitness include an email form. **The demo sends no email addresses.** To start collecting subscriptions, use a provider that supports a public HTML form.

1. Find `class="signup"` in `index.html`. Set the empty `action` to your provider’s public HTTPS form URL.
2. Match the email field’s `name` and any required hidden fields to the provider’s POST form. Keep private API keys out of the page.
3. Submit your own address on the published page. Check the provider’s response and subscriber list. The provider handles confirmation.

## Publish with GitHub Pages

1. Sign in to GitHub and [create a public repository](https://github.com/new). For this example, name it `my-bio` and initialize it with a README.
2. In the repository, select **Add file → Upload files**. Drag in the **contents of your chosen template folder**. You should see `index.html`, `styles.css`, `assets/`, and any scripts at the top level. Uploading the ZIP alone won’t publish your page.
3. Select **Commit changes** and save to `main`.
4. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then select **Save**.
5. When the deployment finishes, use **Visit site** in Pages settings. For a repository named `my-bio`, the default project address is `https://YOUR-USERNAME.github.io/my-bio/`.
6. Open the link on your phone, test every button, and add the address to your bio. To update the page later, commit your edits to the same branch.

If you see a gallery instead of your profile, check which `index.html` you uploaded. For missing images, check capitalization and relative paths such as `assets/portrait.webp`. If deployment fails, inspect the **Actions** tab and [GitHub’s Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Connect with Naveen Kumar

[LinkedIn](https://www.linkedin.com/in/semnaveen/) · [Instagram @semnaveen](https://www.instagram.com/semnaveen/) · [Khojvaani on Instagram](https://www.instagram.com/khojvaani/) · [YouTube @semnaveen](https://www.youtube.com/@semnaveen)
