# Review package: Taking your TFSA to the Limit (2027 update)

Update to the live 2014 article at heidiblondin.com/taking-tfsa-limit/. Draft for Heidi's review and compliance approval. Prepared 2026-12-08.

- HTML: `blog articles/taking-tfsa-limit_article_wp.html`
- Draft preview: https://hbfwebsite.vercel.app/preview/taking-tfsa-limit/ (the old version stays live until approved)
- Featured image (new): `public/wp-content/uploads/taking-tfsa-limit-2027.jpg`
- Slug: `taking-tfsa-limit` (unchanged, so existing links and rankings carry over)
- Title: keep "Taking your TFSA to the Limit". Optional alternatives: "TFSA Limit 2027: $7,500, Plus Every Year Since 2009" / "Taking Your TFSA to the Limit: The 2027 Limit and Every Year Since 2009"
- Meta description (141 chars): The TFSA limit for 2027 is $7,500, bringing total room to $116,500 since 2009. See every year's TFSA limit and how withdrawals add back room.

## A. What changed from the 2014 version

Kept from the approved 2014 text, with figures updated:
1. Opening sentence: "$31,000 / 2014 / $5,500 / $36,500" became "$109,000 / 2026 / $7,500 / $116,500".
2. "The TFSA is a great vehicle..." paragraph: unchanged except "(i.e. ...)" moved inside the sentence.
3. "Canadians should manage their contribution limits carefully..." paragraph and the formula: unchanged ("contributions limits" typo fixed).
4. Example: same wording, figures updated ($109,000 contributions + $21,000 growth, $130,000 withdrawn in 2026, $137,500 room in 2027). Fragment "...this year. You will have" joined with a comma.
5. "Is it time you took advantage of this great savings vehicle to accelerate your financial success?" is now the CTA heading.

New copy (needs compliance review):
- Sentence after the opening: "These totals assume you were 18 or older and living in Canada in 2009, the year the TFSA began."
- "New for 2027: $7,500" callout.
- "TFSA limits by year, 2009 to 2027" heading, intro sentence, table, and table note.
- "Hypothetical illustration" label and the note "Figures are for illustration only. Investment growth is not guaranteed, and actual results will differ."
- Tip box about CRA account room only updating each spring.
- CTA line: "We can help you confirm your contribution room and see where a TFSA fits in your overall plan."
- Sources line.

Removed:
- "Less than half of Canadians have a TFSA." This was a 2014 statistic and is likely out of date. Heidi can supply a current figure with a source if she wants it back.
- The 2014 inline "TFSA" image (replaced by the new featured image).
- "They are ideal for..." now reads "TFSAs are ideal for..." because the sentence before it was removed.

## B. Fact table

| Figure or rule | Value in article | Source | Status |
|---|---|---|---|
| Annual TFSA dollar limits 2009 to 2027 | See table | CRA, "MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE" (page modified 2026-12-01) | Verified 2026-12-08 |
| 2027 limit | $7,500 | Same CRA page | Verified |
| Cumulative room to 2026 / 2027 | $109,000 / $116,500 | Sum of CRA annual limits | Checked |
| Cumulative to 2014 | $31,000 | Matches 2014 original | Checked |
| Room starts the year you turn 18, if resident | | CRA, "Calculate your TFSA contribution room" | Verified |
| Withdrawals added back January 1 of the following year | | Same CRA page | Verified |
| CRA account room updated once a year in spring | | Same CRA page | Verified |
| Example: 0 unused + $130,000 + $7,500 = $137,500 | | Arithmetic | Checked |

## C. Placeholders and open items

- [ ] Heidi and Investia approval of the new copy listed in A.
- [ ] Optional: a current statistic to replace "Less than half of Canadians have a TFSA".
- [ ] Separate page, also out of date: /financial-services/tax-free-savings-accounts says "As of 2025 ... $102,000 in contribution room. Each year the contribution limit will be increased by $7,000." Suggested update: "As of 2027, if you have never contributed to a TFSA, you would have $116,500 in contribution room. The annual limit is $7,500 for 2027." Also needs approval.

## D. Review against Investia's nine requirements

1. Untrue or missing material fact: Clear. Every figure is CRA-sourced; the eligibility assumption is stated next to the totals.
2. Promises or implied results: Clear. The example is labelled hypothetical and says growth is not guaranteed.
3. Unrepresentative statistics / unstated assumptions: Clear. The table note states the assumptions.
4. Opinion or forecast unlabelled: "The TFSA is a great vehicle" and "TFSAs are ideal for..." are opinion, carried over from the approved 2014 text. Flag if the reviewer wants "In Heidi's view".
5. Risks and downsides: The over-contribution penalty is mentioned; the example notes values can drop. Clear.
6. Detrimental to the public or Investia: Clear.
7. Conflicts with legislation or guidance: Clear.
8. Inconsistent with other HBF content: the TFSA services page still shows 2025 figures (see C).
9. Implies regulator approval: Clear.

## E. What not to say

- "Max out your TFSA every year." Use instead: "Check how much TFSA room you have before you contribute."
- "Your TFSA will grow tax free to $X." Use instead: "Growth inside a TFSA isn't taxed; how much it grows depends on your investments."
- "You can put back whatever you take out right away." Use instead: "Withdrawals are added back to your room on January 1 of the next year."

## F. Word count

About 580 words in the article body (including the table).

## On approval

Update the Supabase row for `taking-tfsa-limit`: body = this HTML, cover_image = `/wp-content/uploads/taking-tfsa-limit-2027.jpg`, meta_desc = the meta description above, updated_at = now (title only if Heidi picks an alternative). Then remove the entry from `src/data/previews.ts` and push.
