# Blog content changelog

Blog posts live in Supabase (`public.posts`), so edits to them leave no trace in this repository. The site is static, so an edit only goes live with the next production build. Log each edit here: merging the entry to `main` records it and runs that build.

## 2026-12-22

- `women-wealth-get-drivers-seat`: removed the outdated FundEX Investments line and the "Related Links" section, whose only link was to the old workshops page. Original body: `private.posts_body_backup_20261222`.
- `women-wealth-workshops`: deleted, and redirected to `/women-wealth-get-drivers-seat/` in `vercel.json`. Original row: `private.posts_deleted_backup`.
- `tax-free-savings-account`: replaced the 2018 post ("TFSA limit for 2019 released") with the new article "TFSA Limit for 2027: $7,500, Plus Every Year Since 2009", as approved by Investia (NVCSR-1353764). Source: `blog articles/tax-free-savings-account_article_wp.html`. Includes the TFSA calculator line Heidi asked for on December 9, which was added after the Investia submission. Title then shortened to "TFSA Limit for 2027" at Tammy's request; the search title (`meta_title`) keeps the longer wording. The CRA "Calculate your TFSA contribution room" link moved from the sources into the tip box, then was replaced there by the Ratehub calculator line, which Tammy finds more user-friendly. The article links to one calculator only. Original row: `private.posts_deleted_backup`.
- `taking-tfsa-limit`, `2015-tax-free-savings-account-tips`, `proposed-changes-tfsa-limits-minimum-rif-withdrawal-rates`: deleted, and redirected to `/tax-free-savings-account/` in `vercel.json`. Original rows: `private.posts_deleted_backup`.
- `baby-steps-protect-family`: pointed its link to `/taking-tfsa-limit/` at `/tax-free-savings-account/`. Original body: `private.posts_body_backup_20261222`.
