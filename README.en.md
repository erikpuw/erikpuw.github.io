# erikpuw

[Tiếng Việt](README.md) · **English**

A home for Windows software by erikpuw, built in Vietnam.

Visit [erikpuw.github.io](https://erikpuw.github.io/) to browse each app, check the latest version, and download directly from GitHub Releases.

To get in touch, use the Contact button at the top of the page to send an email.

## Structure

The site is a single static page with no build step:

- `index.html`, `styles.css`, `app.js`: layout and logic.
- `banner-player.js`: plays the animated banners when the browser blocks video autoplay.
- `icons/`: app icons.
- `media/`: 1280×640 banners for each app. Stills are WebP with Vietnamese and English versions. An animated banner is an MP4 plus a WebP of its first frame, under the same name.
- `assets/`: favicon, share image and icon licenses.

The page shows the WebP first, then plays the MP4 for the scene being viewed and preloads the other scenes of that app. When adding an animated banner, put the MP4 next to its WebP and set `animated: true` in `ALL_APPS`.

To hide or show an app, change its `hidden` flag in `ALL_APPS` inside `app.js`.

## License

© 2026 erikpuw. All Rights Reserved. See [LICENSE](LICENSE) for details.
