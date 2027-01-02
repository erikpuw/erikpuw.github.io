# erikpuw

[Tiếng Việt](README.md) · **English**

A home for Windows software by erikpuw, built in Vietnam.

Visit [erikpuw.github.io](https://erikpuw.github.io/) to browse each app, check the latest version, stars, forks and downloads, and download directly from GitHub Releases.

The site is available in Vietnamese, English, Simplified Chinese, Japanese, Korean, Thai, Spanish, Portuguese, German, Russian and French. On your first visit it picks a language from your time zone and falls back to English. You can change it with the globe button at the top of the page.

To get in touch, use the Contact button at the top of the page to send an email.

## Structure

The site is a single static page with no build step:

- `index.html`, `styles.css`, `app.js`: layout and logic.
- `puwnotch.html`, `puwbar.html`, `puwpet.html`...: one link per app, such as `erikpuw.github.io/puwpet`. Each file carries its own picture and introduction for link previews, then sends the visitor to that app on the main page.
- `banner-player.js`: plays the animated banners when the browser blocks video autoplay.
- `snow.js`: falling snow that settles on the buttons and scatters when the pointer sweeps it. It runs every year from 20 December through 31 December.
- `holidays.js`: a greeting on the home page that appears by itself every year. Christmas runs 20 to 30 December, New Year 31 December to 1 January, and Lunar New Year for its first seven days. The fireworks, zodiac animal and flowers change with the year.
- `assets/fonts/`: handwriting fonts for the greeting, cut down to the characters it uses. Changing the greeting means fetching the fonts again.
- `icons/`: app icons.
- `media/`: 1280×640 banners for each app. Stills are WebP with Vietnamese and English versions. An animated banner is an MP4 plus a WebP of its first frame, under the same name.
- `assets/`: favicon, share image and icon licenses.

The page shows the WebP first, then plays the MP4 for the scene being viewed and preloads the other scenes of that app. When adding an animated banner, put the MP4 next to its WebP and set `animated: true` in `ALL_APPS`.

To add a language, declare its name and time zones in `LANGS`, then add the translations to `UI_TEXT`, `HOME_TEXT` and each entry in `ALL_APPS`. Each scene's `src` points to the English banner, and every language needs its own file; file names end in the language code (`vi`, `en`, `ch`, `jp`, `kr`, `th`, `es`, `pt`, `de`, `ru`, `fr`).

To hide or show an app, change its `hidden` flag in `ALL_APPS` inside `app.js`. Every visible app needs a link file named after its `id`, or after `link` if the entry sets one.

## License

© 2026 erikpuw. All Rights Reserved. See [LICENSE](LICENSE) for details.
