# erikpuw

[Tiếng Việt](README.md) · **English**

A home for Windows software by erikpuw, built in Vietnam.

Visit [erikpuw.github.io](https://erikpuw.github.io/) to browse each app, check the latest version, and download directly from GitHub Releases.

The site is available in Vietnamese, English, Simplified Chinese, Japanese, Korean and Thai. On your first visit it picks a language from your time zone and falls back to English. You can change it with the globe button at the top of the page.

To get in touch, use the Contact button at the top of the page to send an email.

## Structure

The site is a single static page with no build step:

- `index.html`, `styles.css`, `app.js`: layout and logic.
- `banner-player.js`: plays the animated banners when the browser blocks video autoplay.
- `snow.js`: falling snow that settles on the buttons and scatters when the pointer sweeps it. It stops on 1 January 2027; after that, delete the file and its line in `index.html`.
- `icons/`: app icons.
- `media/`: 1280×640 banners for each app. Stills are WebP with Vietnamese and English versions. An animated banner is an MP4 plus a WebP of its first frame, under the same name.
- `assets/`: favicon, share image and icon licenses.

The page shows the WebP first, then plays the MP4 for the scene being viewed and preloads the other scenes of that app. When adding an animated banner, put the MP4 next to its WebP and set `animated: true` in `ALL_APPS`.

To add a language, declare its name and time zones in `LANGS`, then add the translations to `UI_TEXT`, `HOME_TEXT` and each entry in `ALL_APPS`. Set `allLangs: true` on scenes that have a banner for every language; their file names end in the language code (`vi`, `en`, `ch`, `jp`, `kr`, `th`). Other scenes use the English banner outside Vietnamese.

To hide or show an app, change its `hidden` flag in `ALL_APPS` inside `app.js`.

## License

© 2026 erikpuw. All Rights Reserved. See [LICENSE](LICENSE) for details.
