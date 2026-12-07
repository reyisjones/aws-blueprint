# Third-party notices

AWS Blueprint includes or is derived from the following third-party components. They are **not**
covered by the project's CC0 public-domain dedication: each keeps its own licence, and the licence texts are
included in this repository.

| Component | Version / source | Licence | Used in | Licence text |
| --- | --- | --- | --- | --- |
| js-yaml | 4.3.2, npm `js-yaml` (© 2011-2015 Vitaly Puzrin) | MIT | `js/vendor/js-yaml.min.js` | [`js/vendor/js-yaml.LICENSE.txt`](js/vendor/js-yaml.LICENSE.txt) |
| IBM Plex Sans (400, 400 italic, 500, 600, 700) | @fontsource/ibm-plex-sans 5.3.0 | SIL Open Font License 1.1 | `fonts/ibm-plex-sans-*.woff2` | [`fonts/OFL-IBM-Plex-Sans.txt`](fonts/OFL-IBM-Plex-Sans.txt) |
| IBM Plex Sans Condensed (600) | @fontsource/ibm-plex-sans-condensed 5.3.0 | SIL Open Font License 1.1 | `fonts/ibm-plex-sans-condensed-*.woff2` | [`fonts/OFL-IBM-Plex-Sans-Condensed.txt`](fonts/OFL-IBM-Plex-Sans-Condensed.txt) |
| JetBrains Mono (400, 600) | @fontsource/jetbrains-mono 5.3.0 | SIL Open Font License 1.1 | `fonts/jetbrains-mono-*.woff2` | [`fonts/OFL-JetBrains-Mono.txt`](fonts/OFL-JetBrains-Mono.txt) |
| Open Design design-system structure (seed `minimal`) | github.com/nexu-io/open-design, commit `5fdcc3d` (© 2026 Open Design contributors) | Apache License 2.0 | structure of `design/system/` | [`licenses/Apache-2.0-Open-Design.txt`](licenses/Apache-2.0-Open-Design.txt) |
| UI/UX Pro Max style and font-pairing data | ui-ux-pro-max (© 2024 Next Level Builder) | MIT | the style choices recorded in `design/system/DESIGN.md` | [`licenses/MIT-UI-UX-Pro-Max.txt`](licenses/MIT-UI-UX-Pro-Max.txt) |

The design system was produced with the DesignFactory toolkit, which bundles the two design sources
above. The Open Design material was adapted (tokens, colours and the design document were rewritten
for this project).

Icons are original SVG paths in `js/icons.js`. The site contains no third-party images, photos,
logos or brand marks. The fonts and scripts are served with the site; no third-party service is called.

## Engine provenance

The router, diagram engine, learning tools and design structure were adapted from [Azure Blueprint](https://github.com/reyisjones/azure-blueprint), commit `d8af61becfc646199d7c35725f82d744c6e8d695`, dedicated under CC0 1.0. Original AWS Blueprint changes also use CC0. All third-party license texts listed above are retained.
