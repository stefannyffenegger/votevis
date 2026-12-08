# Adding a vote

## 1. Copy the template

```sh
cp -r src/content/votes/_template src/content/votes/2027-06-13-short-name
```

The folder name is `<vote date>-<slug>` and becomes the page address. Folders starting with `_` are ignored.

## 2. Fill in `data.json`

Texts are objects with all three languages: `{ "de": "…", "fr": "…", "it": "…" }`.
Every `"source"` is the `id` of an entry in `"sources"`. Delete the optional parts you have no data for.

| Field | Shown as | Notes |
|---|---|---|
| `date`, `type`, `topic` | page header | `type`: `initiative`, `referendum_mandatory`, `referendum_optional`, `counter_proposal`. `topic`: `social`, `tax`, `environment`, `health`, `transport`, `security`, `institutions`, `other` |
| `title`, `shortTitle` | official title, page heading | |
| `status` | list grouping and column headings | `upcoming` → "Heute / Neu". `past` → "Damals / Mit der Vorlage". Change it after the vote |
| `result` | small note at the end | only for `past`: `yesPercent`, `accepted`, `source`; `cantonsYes` only if the cantons' majority counts; `provisional: true` until validated |
| `keyFacts` | big numbers | at most 5. `value` is a string, or per language when the format differs |
| `sideBySide` | current law next to proposal | one entry per aspect. `columnLabels` overrides the column headings |
| `beforeAfter` | bar charts | the first one gets the before/after switch. All items of a chart share one `unit` (string or per language). `labels` renames "before"/"after", e.g. to "without/with the increase". Keep item labels under about 40 characters |
| `impact` | "who is affected" table | each row needs one cell per column |
| `trends` | line charts | `series` (solid), `projection` (if accepted), `baseline` (if rejected). Scenarios start after the last `series` year. Use `seriesLabel` if the solid line is not measured data, and `note` for assumptions |
| `timeline` | earlier and later votes, laws, events | the vote itself is added automatically. Use `"precision": "month"` if the day is unknown |
| `sources` | numbered list | `id`, `publisher`, `title`, `url`. Each of the last three can be per language, e.g. to link each language's booklet |

## 3. Write `de.md`, `fr.md`, `it.md`

Front matter: `summary` (1–2 sentences), `question` (official ballot question), `pro`, `contra`, optional `glossary`. The text below is the explanation. Short sentences, plain words (about B1 level).

## 4. Preview

```sh
npm run dev
```

If the build complains about content that you already fixed, delete `.astro/` and `node_modules/.astro/` and start again.

## 5. Checklist before publishing

- [ ] Every number was checked against its source, ideally the official voting booklet
- [ ] Estimates and projections are labelled as such, with their date
- [ ] Arguments for and against: same number, similar length, taken from the official positions
- [ ] No wording that recommends a vote
- [ ] All three languages are complete and say the same thing
- [ ] Official question and titles copied word for word in each language
- [ ] Checked on a phone-width screen
- [ ] `npm run build && npm run check` pass

Then commit and push to `main`.
