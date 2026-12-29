# Deep Time Register

![Original abstract stone section](site/art/section.svg)

An independent educational linear timeline of the twelve Phanerozoic periods, built from the fixed **International Commission on Stratigraphy (ICS) static English PDF v2026/06**. It shows numerical boundary age estimates from 538.8 Ma (million years ago) to Present, not fossils, field observations, hazard predictions, or a geological map.

## Explore

The full context strip always represents the complete Phanerozoic and the focus outline indicates the chosen range. The second strip enlarges the whole interval, one of the three eras, or the currently selected period. Every rectangle's width is proportional to its central duration within that range. Native period selection and index buttons update the selected receipt without changing an era focus; selected-only focus follows selection. The independent probe is a normalized 0–1000 sample of the currently focused interval. It reports central numerical age and a period; at an internal boundary the younger period is selected, so an exact endpoint may refer to the neighbouring period outside the focused range. Present is assigned to Quaternary. Reset restores the whole interval, Cambrian selection and the probe at the oldest edge.

| Period | Older boundary Ma | Younger boundary Ma |
|---|---:|---:|
| Cambrian | 538.8 ± 0.6 | 486.85 ± 1.5 |
| Ordovician | 486.85 ± 1.5 | 443.1 ± 0.9 |
| Silurian | 443.1 ± 0.9 | 419.62 ± 1.36 |
| Devonian | 419.62 ± 1.36 | 358.86 ± 0.19 |
| Carboniferous | 358.86 ± 0.19 | 298.9 ± 0.15 |
| Permian | 298.9 ± 0.15 | 251.902 ± 0.024 |
| Triassic | 251.902 ± 0.024 | 201.4 ± 0.2 |
| Jurassic | 201.4 ± 0.2 | 143.1 ± 0.6 |
| Cretaceous | 143.1 ± 0.6 | 66.00 |
| Paleogene | 66.00 | 23.04 |
| Neogene | 23.04 | 2.58 |
| Quaternary | 2.58 | Present (0) |

Source: [ICS International Chronostratigraphic Chart v2026/06 static English PDF](https://stratigraphy.org/ICSchart/ChronostratChart2026-06.pdf), accessed 29 December 2026; [official version reference](https://stratigraphy.org/supplementary). This fixed PDF snapshot preserves 23.04, not values from other revisions or views. Numerical ages are subject to revision; GSSPs, not the numbers alone, define Phanerozoic units. Missing ± means not provided in this snapshot, not zero uncertainty. The duration and eon percentage use differences between central estimates; formatting to three decimals supports transparent calculation but does not imply extra scientific precision or propagated error.

```text
Static 13 ordered boundary estimates
               |
          12 periods
        /            \
  whole context    focused linear domain
        |                 |
  focus outline    clipped proportional bars
                          |
             normalized independent age probe
                          |
                   numeric period receipt
```

## Source and testing

- `site/model.mjs`: immutable integer-thousandth Ma boundaries, interval intersection, proportional geometry, central-age probe and selected receipt.
- `site/app.mjs`: native selectors, buttons and range, actual SVG rectangles, semantic index.
- `site/style.css`, `site/art/section.svg`: independently authored stone and dark editorial design, not the official chart's graphic.
- `tests/model.test.mjs`: 78 contiguous source ranges and 364 proportional segments, 78,078 probe positions, 60 scope choices, invalid input and source boundaries.
- `tests/browser.cjs`: 8 responsive width/motion combinations with actual geometry and keyboard/touch.
- Pinned Pages deployment and CodeQL workflows.

[Model](docs/MODEL.md) · [Provenance](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md)

Static serving with JavaScript module MIME support is sufficient. No runtime dependency, audio, account, tracking, live data or external calls. Node 24 npm test; existing Chrome and pinned test-only Playwright for the hosted browser gate. In-memory model verification passed; observed hosted and independent live evidence follows. No release, license or registry publication included.

## Observed live verification — 29 December 2026

[Live deployment](https://brajesh31-dev.github.io/deep-time-register/) · [initial Pages and responsive browser gate](https://github.com/brajesh31-dev/deep-time-register/actions/runs/52458696388) (pass, source commit `b02d6219f74081faa0fdf92f556659a15846a891`). Independent live keyboard/UI observations: Mesozoic widths 162.9955568, 188.1636561, 248.8407871 on the 600-unit axis; at probe 500, 158.951 Ma/Jurassic; at 1000, 66.000 Ma/Paleogene; Cretaceous selected-only at probe 500, 104.550 Ma; Neogene selected-only at probe 500, 12.810 Ma and central duration 20.460 Myr; Reset restored Cambrian, 538.800 Ma and probe 0. The rendered artwork and focus outline were visually checked. Repository main was the sole branch, with no open issues or pull requests. All four security lists showed no open alerts at inspection; this does not imply a successful scan. [Initial CodeQL run](https://github.com/brajesh31-dev/deep-time-register/actions/runs/52458696450) passed Actions but failed JavaScript extraction in overlay mode; the runner reported that a subsequent analysis would run without overlay. No test or security rule was disabled. Recovery: the second scan reproduced the extraction failure without overlay. The [official CodeQL 2.24.0 release notes](https://codeql.github.com/docs/codeql-overview/codeql-changelog/codeql-cli-2.24.0/) document automatic minification exclusion above 200 average characters per line. The four JavaScript files were reformatted without changing their ordered lexical tokens or test assertions; the model oracle passed again. The workflow also explicitly opts into extracting minified files, without suppressing any queries. On corrected source commit `55725d27fcc5bb9d1504936ecd725418080884b5`, [Pages and browser gate](https://github.com/brajesh31-dev/deep-time-register/actions/runs/52459694422) and [CodeQL](https://github.com/brajesh31-dev/deep-time-register/actions/runs/52459694447) both passed. The CodeQL log confirms 4/4 JavaScript files and 2/2 GitHub Actions files scanned; the live code-scanning list showed zero open alerts.
