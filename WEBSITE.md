# Art of War Bilingual Corpus website

## Preview

From this repository:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:8765/
```

The local HTTP server only serves static files. The deployed site needs no
server-side application or database. A local server is recommended because
browsers commonly block `fetch()` of JSON files from `file://` URLs.

On Windows, you can also double-click `preview.cmd`. It reuses an existing
preview server or starts one and then opens the site in the default browser.

## Pages

- `index.html`: corpus introduction, category overview, featured terms, and data note.
- `search.html`: keyword search, category, human-check, and rendering-profile
  filters, four linked research views, KWIC, paginated data table, and CSV export.
- `codebook.html`: category definitions, theory sources, decision rules,
  positive and negative examples, boundary cases, and the change log.
- `report.html`: the eight-part learning report for *Lionel Giles's English
  Translation of The Art of War: A Skopos-Theoretical Analysis*.
- `ai-use.html`: the project's AI Use Declaration, including known errors,
  corrections, and human responsibility.

## Data

The Chinese source passages and Lionel Giles's English translations come from
[*The Art of War* on the Chinese Text Project](https://ctext.org/art-of-war).

The website reads `data/corpus.json`, generated from the curated corpus
workbook. The final corpus contains 547 non-empty records.

Regenerate the JSON after replacing or editing the workbook:

```powershell
python scripts/export_corpus.py
```

The export script requires `openpyxl`.

## URL state

Search and view state is stored in the query string, including:

- `q`: keyword search
- `lang`: `en` or `zh-Hant`; the selected interface language and document language
- `category`: category filter
- `checked`: all, checked, or not checked
- `profile`: direct, expanded, or explanatory rendering profile
- `selected`: term selected by clicking a visualization
- `kwic`: term shown in the bilingual KWIC viewer
- `topN`: number of connected Chinese terms or secondary translations
- `shared`: whether shared-translation neighbors are expanded
- `variation`: minimum distinct English renderings shown in the scatter plot
- `page`, `size`, `sort`, and `dir`: table state

## Visualization types

1. Translation-neighborhood network: a selected Chinese or English term is
   centered, then connected through exact corpus term pairs. Shared translations
   link the centered term to other Chinese terms; an English translation can be
   centered to show every Chinese term that uses it.
2. Skopos strategy heatmap: direct, expanded, and explanatory rendering counts
   across the four functional categories.
3. Translation variability scatter: distinct English renderings against average
   English word length for each Chinese term, with a minimum-variation control.
4. Lexical bilingual KWIC: term-in-context in Chinese and Giles's English.

The interactive data grid adds sorting, filtering, pagination, and filtered CSV
export. Heatmap cells, scatter points, network nodes, KWIC selections, and data
table term links update the shared filtered state.

## Languages

The interface has an English / Traditional Chinese switcher in the site header.
The selected language is stored in the URL with `lang=zh-Hant` and also in local
browser storage for subsequent navigation. Four research category labels and
descriptions are localized without changing the underlying dataset values.

## Files

- `index.html`
- `search.html`
- `codebook.html`
- `report.html`
- `ai-use.html`
- `assets/app.js`
- `assets/styles.css`
- `assets/favicon.svg`
- `assets/battlefield-silhouette.svg`
- `assets/sunzi-portrait.png`
- `data/corpus.json`
- `scripts/export_corpus.py`
- `scripts/test-site.mjs`
- `preview.ps1`
- `preview.cmd`
- `WEBSITE.md`

The original workbook, archive if later supplied, and existing `README.md` are
not overwritten by the website.
