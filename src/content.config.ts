import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const L10n = z.object({ de: z.string().min(1), fr: z.string().min(1), it: z.string().min(1) }).strict();
const Point = z.object({ year: z.number(), value: z.number() });
const Source = z.string().min(1); // id of an entry in `sources`
/** A plain string where all languages share it, otherwise one value per language. */
const Text = z.union([z.string().min(1), L10n]);
const Url = z.string().url();

const voteData = defineCollection({
  loader: glob({
    pattern: ['*/data.json', '!_*/**'],
    base: './src/content/votes',
    generateId: ({ entry }) => entry.split('/')[0]!,
  }),
  schema: z
    .object({
      date: z.coerce.date(),
      type: z.enum(['initiative', 'referendum_mandatory', 'referendum_optional', 'counter_proposal']),
      title: L10n,
      shortTitle: L10n,
      topic: z.enum(['social', 'tax', 'environment', 'health', 'transport', 'security', 'institutions', 'other']),
      status: z.enum(['upcoming', 'past']),
      result: z
        .object({
          yesPercent: z.number(),
          /** leave out where the cantons' majority does not count (optional referendum) */
          cantonsYes: z.number().optional(),
          accepted: z.boolean(),
          /** not yet officially validated */
          provisional: z.boolean().optional(),
          source: Source,
        })
        .strict()
        .optional(),
      keyFacts: z
        .array(z.object({ value: Text, label: L10n, source: Source }).strict())
        .max(5),
      sideBySide: z.array(z.object({ aspect: L10n, current: L10n, proposal: L10n, source: Source }).strict()),
      /** column headings of the side-by-side table, if not the default ones */
      columnLabels: z.object({ current: L10n, proposal: L10n }).strict().optional(),
      beforeAfter: z
        .array(
          z
            .object({
              id: z.string(),
              title: L10n,
              unit: Text,
              /** legend labels, if not "before" / "after" */
              labels: z.object({ before: L10n, after: L10n }).strict().optional(),
              items: z.array(z.object({ label: L10n, before: z.number(), after: z.number() }).strict()).min(1),
              source: Source,
            })
            .strict(),
        )
        .default([]),
      impact: z
        .object({
          columns: z.array(L10n),
          rows: z.array(z.object({ group: L10n, cells: z.array(L10n) }).strict()),
          source: Source,
        })
        .strict()
        .optional(),
      trends: z
        .array(
          z
            .object({
              id: z.string(),
              title: L10n,
              unit: L10n,
              note: L10n.optional(),
              /** legend label of `series`; defaults to "past values" */
              seriesLabel: L10n.optional(),
              series: z.array(Point).min(2),
              /** "if accepted" */
              projection: z.array(Point).optional(),
              /** "if rejected" */
              baseline: z.array(Point).optional(),
              source: Source,
            })
            .strict(),
        )
        .default([]),
      timeline: z
        .array(
          z
            .object({
              date: z.coerce.date(),
              title: L10n,
              kind: z.enum(['vote', 'law', 'event']),
              /** set to 'month' when the day is not known: only month and year are shown */
              precision: z.literal('month').optional(),
              yesPercent: z.number().min(0).max(100).optional(),
              accepted: z.boolean().optional(),
              source: Source,
            })
            .strict(),
        )
        .default([]),
      sources: z.array(
        z
          .object({
            id: z.string(),
            title: Text,
            url: z.union([Url, z.object({ de: Url, fr: Url, it: Url }).strict()]),
            publisher: Text,
          })
          .strict(),
      ),
    })
    .strict()
    .superRefine((vote, ctx) => {
      const issue = (message: string) => ctx.addIssue({ code: z.ZodIssueCode.custom, message });
      const known = new Set(vote.sources.map((s) => s.id));
      if (known.size !== vote.sources.length) issue('Duplicate source id in "sources"');

      const used: [string, string][] = [
        ...vote.keyFacts.map((x, i): [string, string] => [`keyFacts[${i}]`, x.source]),
        ...vote.sideBySide.map((x, i): [string, string] => [`sideBySide[${i}]`, x.source]),
        ...vote.beforeAfter.map((x, i): [string, string] => [`beforeAfter[${i}]`, x.source]),
        ...vote.trends.map((x, i): [string, string] => [`trends[${i}]`, x.source]),
        ...vote.timeline.map((x, i): [string, string] => [`timeline[${i}]`, x.source]),
      ];
      if (vote.impact) used.push(['impact', vote.impact.source]);
      if (vote.result) used.push(['result', vote.result.source]);
      for (const [where, id] of used) {
        if (!known.has(id)) issue(`${where} references unknown source id "${id}"`);
      }

      vote.impact?.rows.forEach((row, i) => {
        if (row.cells.length !== vote.impact!.columns.length) issue(`impact.rows[${i}] must have one cell per column`);
      });
    }),
});

const voteText = defineCollection({
  loader: glob({
    pattern: ['*/{de,fr,it}.md', '!_*/**'],
    base: './src/content/votes',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z
    .object({
      summary: z.string().min(1),
      question: z.string().min(1),
      pro: z.array(z.string()).min(1),
      contra: z.array(z.string()).min(1),
      glossary: z.array(z.object({ term: z.string(), definition: z.string() }).strict()).optional(),
    })
    .strict(),
});

export const collections = { voteData, voteText };
