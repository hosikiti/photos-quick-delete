# Photos Quick Delete

Firefox / Zen extension. Delete the open Google Photos photo with one key and go to the next one. No confirm dialog.

Deleted photos go to the Bin, so you can restore them for 60 days.

## Install

From addons.mozilla.org: https://addons.mozilla.org/firefox/addon/photos-quick-delete/ (in review)

## Use

1. Open a photo on photos.google.com.
2. Press `D`.

Change the key: `about:addons` → Photos Quick Delete → Preferences → click the box and press a key.

## Limits

- It clicks Google's buttons by their labels. Supported UI languages: English, Japanese, Portuguese, Spanish. The "next photo" step is English only.
- If Google changes their page, it can break. Please open an issue.

## Privacy

No data is collected or sent anywhere. The only stored data is your key setting, in your browser.

## Development

Load without installing: `about:debugging` → This Firefox → Load Temporary Add-on → pick `manifest.json`.

Package:

```sh
zip photos-quick-delete.xpi manifest.json *.js options.html icon.svg
```
