# M Tek Copper Limited — Broken Links & Missing Assets Audit

**Scope:** Scanned all 60 public `.php`/`.html` files and all 44 `.css`/`.js` files in `original-website/` (excluding private `inc/connection.php`, `inc/constant.php`, `madhavcopper_user.sql`, `resume/`, `error.log`, `error_log`, `cgi-bin/`, and `action/`).
**Total local path/asset issues detected:** **257**
- `MISSING_FILE` (target absent anywhere in `original-website/`): **245**
- `WRONG_PATH` (file exists under a different subfolder/spelling in `original-website/`): **11**
- `INVALID_SCHEME` (placeholder scheme): **1**

## Summary by Source File

| File | Issue Count | Primary Root Cause |
|---|---:|---|
| `notice.php` | 98 | 2020–2026 Board Meeting/Outcome subfolders (`22-23/`, `Board Meeting & Out Come/`, `18-19/EGM/`, `18-19/AGM/`) missing or moved relative to PHP links |
| `mile_stone.php` | 46 | Abandoned WordPress HTTrack export pointing to nonexistent `../wp-content/*` and `index.html` |
| `financial.php` | 31 | Un-uploaded FY 2021–2026 financial result & annual report PDFs referenced in markup |
| `Corporate_Governance.php` | 24 | Relative links omit `investors_info/` prefix (`Corporate_Governance/*.pdf`) and referenced PDFs are absent |
| `share_holding.php` | 21 | 2021–2025 shareholding PDFs absent from `investors_info/` |
| `policies.php` | 9 | Newer M Tek / 2022–2025 policy PDFs (`Policies/*.pdf`) not yet uploaded to `investors_info/` |
| `SEBICIRCULAR.php` | 7 | Omitted `investors_info/` prefix (`SEBI CIRCULAR/*.pdf`) + absent Credit Rating files |
| `CreditRating.php` | 6 | `investors_info/Credit Rating/*.pdf` folder absent from backup |
| `SECRETARIAL_COMPLIANCE_REPORT.php` | 6 | `investors_info/SECRETARIAL COMPLIANCE REPORT/*.pdf` folder absent from backup |
| `css/style.css` | 3 | Missing UI arrow/nav sprite icons (`images/icons/right-arrow.png`, `left-arrow.png`, `../images/nav.png`) |
| `COMPLIANCES.php` | 2 | `investors_info/COMPLIANCES/*.pdf` absent from backup |
| `inc/menu.php` | 1 | Dummy header link `callto:1234565523` beside `Call Us Now:` |
| `index.php` | 1 | Missing `/images/st.png` header/status graphic |
| `index2.php` | 1 | Misspelled `images/cooper bus bar-tapes-strip.JPG` image path |
| `index_1.php` | 1 | Missing `/images/st.png` graphic |

## Also Flagged Interactive / Structural Broken Links
- `inc/menu.php`: Main navigation item **`COMPLIANCES.php`** works only on case-preserving/insensitive hosts if matched accurately (some documentation lists lowercase `compliances.php`, which 404s on Linux!). Same risk for `Corporate_Governance.php`, `SECRETARIAL_COMPLIANCE_REPORT.php`, `CreditRating.php`, `SEBICIRCULAR.php`.
- `inc/footer.php`: **Sitemap** and **Privacy Policy** point to `#` placeholder anchors.
- `index.php`, `index2.php`, `index3.php`, `index_1.php`: Embedded YouTube videos (`//www.youtube.com/embed/8lH4W1xoueI`, `//www.youtube.com/embed/PyCMtG5WPTw`) are protocol-relative external embeds; `http://www.youtube.com` / external availability cannot be verified offline.
- `action/contact.php`, `career.php`, `inquiry.php`, `investor_relation.php`: Legacy server-side form handlers / `theeasylearnacademy.com` vendor credit; non-functional in static redesign demos.

## Complete Issue Log (`257` Entries)

| File | Line | Status | Referenced Path | Target / Resolution Note |
|---|---:|---|---|---|
| `COMPLIANCES.php` | 18 | `MISSING_FILE` | `investors_info/COMPLIANCES/Statement of Deviation_13.11.18.pdf?v=1` | `investors_info/COMPLIANCES/Statement of Deviation_13.11.18.pdf` |
| `COMPLIANCES.php` | 22 | `MISSING_FILE` | `investors_info/COMPLIANCES/Statement of Deviation_21.06.17.pdf?v=1` | `investors_info/COMPLIANCES/Statement of Deviation_21.06.17.pdf` |
| `Corporate_Governance.php` | 18 | `MISSING_FILE` | `Corporate_Governance/Corporate_Governance_Report Sept 2020.pdf?v=1` | `Corporate_Governance/Corporate_Governance_Report Sept 2020.pdf` |
| `Corporate_Governance.php` | 22 | `MISSING_FILE` | `Corporate_Governance/Corporate_Governance_Report Dec 2020.pdf?v=1` | `Corporate_Governance/Corporate_Governance_Report Dec 2020.pdf` |
| `Corporate_Governance.php` | 26 | `MISSING_FILE` | `Corporate_Governance/Corporate_Governance_Report March 2021.pdf?v=1` | `Corporate_Governance/Corporate_Governance_Report March 2021.pdf` |
| `Corporate_Governance.php` | 30 | `MISSING_FILE` | `Corporate_Governance/Corporate_Governance_Report.pdf?v=1` | `Corporate_Governance/Corporate_Governance_Report.pdf` |
| `Corporate_Governance.php` | 34 | `MISSING_FILE` | `Corporate_Governance/Corporate_Governance_Report_Sept 2021.pdf?v=1` | `Corporate_Governance/Corporate_Governance_Report_Sept 2021.pdf` |
| `Corporate_Governance.php` | 38 | `MISSING_FILE` | `Corporate_Governance/Corporate_Governance_Report _17_.pdf?v=1` | `Corporate_Governance/Corporate_Governance_Report _17_.pdf` |
| `Corporate_Governance.php` | 42 | `MISSING_FILE` | `Corporate_Governance/Corporate_Governance_Report20052022.pdf?v=1` | `Corporate_Governance/Corporate_Governance_Report20052022.pdf` |
| `Corporate_Governance.php` | 46 | `MISSING_FILE` | `Corporate_Governance/Corporate_Governance_Report june 2022.pdf?v=1` | `Corporate_Governance/Corporate_Governance_Report june 2022.pdf` |
| `Corporate_Governance.php` | 50 | `MISSING_FILE` | `Corporate_Governance/Corporate Governance Report September 2022.docx?v=1` | `Corporate_Governance/Corporate Governance Report September 2022.docx` |
| `Corporate_Governance.php` | 54 | `MISSING_FILE` | `Corporate_Governance/Corporate Governance Report December 2022.docx?v=1` | `Corporate_Governance/Corporate Governance Report December 2022.docx` |
| `Corporate_Governance.php` | 58 | `MISSING_FILE` | `Corporate_Governance/Corporate Governance Report_March 2023.pdf?v=1` | `Corporate_Governance/Corporate Governance Report_March 2023.pdf` |
| `Corporate_Governance.php` | 62 | `MISSING_FILE` | `Corporate_Governance/Corporate Governance Report - June 2023.pdf?v=1` | `Corporate_Governance/Corporate Governance Report - June 2023.pdf` |
| `Corporate_Governance.php` | 66 | `MISSING_FILE` | `Corporate_Governance/Corporate Governance Report_September, 2023.pdf?v=1` | `Corporate_Governance/Corporate Governance Report_September, 2023.pdf` |
| `Corporate_Governance.php` | 70 | `MISSING_FILE` | `Corporate_Governance/Corporate Governance Report-December, 2023.html?v=1` | `Corporate_Governance/Corporate Governance Report-December, 2023.html` |
| `Corporate_Governance.php` | 74 | `MISSING_FILE` | `Corporate_Governance/Corporate Governance Report-March, 2024.html?v=1` | `Corporate_Governance/Corporate Governance Report-March, 2024.html` |
| `Corporate_Governance.php` | 78 | `MISSING_FILE` | `Corporate_Governance/Corporate Governance Report-June, 2024.html?v=1` | `Corporate_Governance/Corporate Governance Report-June, 2024.html` |
| `Corporate_Governance.php` | 82 | `MISSING_FILE` | `Corporate_Governance/Corporate Governance Report- September, 2024_REVISED CG Report-Q22425.html?v=1` | `Corporate_Governance/Corporate Governance Report- September, 2024_REVISED CG Report-Q22425.html` |
| `Corporate_Governance.php` | 86 | `MISSING_FILE` | `investors_info/Corporate Governance/Corporate Governance Report- December 31,2024.html?v=1` | `investors_info/Corporate Governance/Corporate Governance Report- December 31,2024.html` |
| `Corporate_Governance.php` | 90 | `MISSING_FILE` | `investors_info/Corporate Governance/Corporate Governanace Report-March 31, 2025.html?v=1` | `investors_info/Corporate Governance/Corporate Governanace Report-March 31, 2025.html` |
| `Corporate_Governance.php` | 94 | `MISSING_FILE` | `investors_info/Corporate Governance/Corporate Governance Report-June 30, 2025.html?v=1` | `investors_info/Corporate Governance/Corporate Governance Report-June 30, 2025.html` |
| `Corporate_Governance.php` | 99 | `MISSING_FILE` | `investors_info/Corporate Governance/Corporate Governance Report-September 30, 2025.html` | `investors_info/Corporate Governance/Corporate Governance Report-September 30, 2025.html` |
| `Corporate_Governance.php` | 104 | `MISSING_FILE` | `investors_info/Corporate Governance/Corporate Governance Report-December 31, 2025.html` | `investors_info/Corporate Governance/Corporate Governance Report-December 31, 2025.html` |
| `Corporate_Governance.php` | 113 | `MISSING_FILE` | `investors_info/Corporate Governance/Corporate Governance Report- March 31, 2026.html` | `investors_info/Corporate Governance/Corporate Governance Report- March 31, 2026.html` |
| `Corporate_Governance.php` | 120 | `MISSING_FILE` | `investors_info/Corporate Governance/Corporate Governance Report- June 30, 2026.html` | `investors_info/Corporate Governance/Corporate Governance Report- June 30, 2026.html` |
| `CreditRating.php` | 18 | `MISSING_FILE` | `investors_info/Credit Rating/credit rating_June, 2022.pdf?v=1` | `investors_info/Credit Rating/credit rating_June, 2022.pdf` |
| `CreditRating.php` | 22 | `MISSING_FILE` | `investors_info/Credit Rating/credit rating_July, 2021.pdf?v=1` | `investors_info/Credit Rating/credit rating_July, 2021.pdf` |
| `CreditRating.php` | 27 | `MISSING_FILE` | `investors_info/Credit Rating/credit rating_May, 2021.pdf?v=1` | `investors_info/Credit Rating/credit rating_May, 2021.pdf` |
| `CreditRating.php` | 32 | `MISSING_FILE` | `investors_info/Credit Rating/credit rating_March, 2021.pdf?v=1` | `investors_info/Credit Rating/credit rating_March, 2021.pdf` |
| `CreditRating.php` | 37 | `MISSING_FILE` | `investors_info/Credit Rating/Credit rating_November, 2018.pdf?v=1` | `investors_info/Credit Rating/Credit rating_November, 2018.pdf` |
| `CreditRating.php` | 42 | `MISSING_FILE` | `investors_info/Credit Rating/credit rating_August, 2017.pdf?v=1` | `investors_info/Credit Rating/credit rating_August, 2017.pdf` |
| `financial.php` | 58 | `MISSING_FILE` | `investors_info/financialresults.pdf?v=1` | `investors_info/financialresults.pdf` |
| `financial.php` | 62 | `MISSING_FILE` | `investors_info/Financial results07092021.pdf?v=1` | `investors_info/Financial results07092021.pdf` |
| `financial.php` | 66 | `MISSING_FILE` | `investors_info/Q2 FY 2021-2022.pdf?v=1` | `investors_info/Q2 FY 2021-2022.pdf` |
| `financial.php` | 70 | `MISSING_FILE` | `investors_info/website.pdf?v=1` | `investors_info/website.pdf` |
| `financial.php` | 74 | `MISSING_FILE` | `investors_info/Quarter 4 Financial Results.pdf?v=1` | `investors_info/Quarter 4 Financial Results.pdf` |
| `financial.php` | 78 | `MISSING_FILE` | `investors_info/Website_Q1 Financial Results.pdf?v=1` | `investors_info/Website_Q1 Financial Results.pdf` |
| `financial.php` | 82 | `MISSING_FILE` | `investors_info/Q2 Financial Results_2022-23.pdf?v=1` | `investors_info/Q2 Financial Results_2022-23.pdf` |
| `financial.php` | 86 | `MISSING_FILE` | `investors_info/Q-3 Financial Results_F.Y.22-23.pdf?v=1` | `investors_info/Q-3 Financial Results_F.Y.22-23.pdf` |
| `financial.php` | 90 | `MISSING_FILE` | `investors_info/Financial/Financial/1-Q4 Financial Results_2022-23.pdf?v=1` | `investors_info/Financial/Financial/1-Q4 Financial Results_2022-23.pdf` |
| `financial.php` | 94 | `MISSING_FILE` | `investors_info/Financial/Financial/2-Q1 Financial Results_2023-24.pdf?v=1` | `investors_info/Financial/Financial/2-Q1 Financial Results_2023-24.pdf` |
| `financial.php` | 98 | `MISSING_FILE` | `investors_info/Financial/Financial/3-Q2-Financial Results_2023-24.pdf?v=1` | `investors_info/Financial/Financial/3-Q2-Financial Results_2023-24.pdf` |
| `financial.php` | 102 | `MISSING_FILE` | `investors_info/Financial/Financial/4-Q3 Financial Results_2023-24.pdf?v=1` | `investors_info/Financial/Financial/4-Q3 Financial Results_2023-24.pdf` |
| `financial.php` | 106 | `MISSING_FILE` | `investors_info/Financial/Financial/5-Q4 Financial Results_2023-24.pdf?v=1` | `investors_info/Financial/Financial/5-Q4 Financial Results_2023-24.pdf` |
| `financial.php` | 110 | `MISSING_FILE` | `investors_info/Financial/Financial/6-Q1 Financial Results_2024-25.pdf?v=1` | `investors_info/Financial/Financial/6-Q1 Financial Results_2024-25.pdf` |
| `financial.php` | 114 | `MISSING_FILE` | `investors_info/Financial/Financial/7-Q2 Financial Results_2024-25.pdf?v=1` | `investors_info/Financial/Financial/7-Q2 Financial Results_2024-25.pdf` |
| `financial.php` | 118 | `MISSING_FILE` | `investors_info/Financial/Financial/Q3 Financial Results_24-25.pdf?v=1` | `investors_info/Financial/Financial/Q3 Financial Results_24-25.pdf` |
| `financial.php` | 122 | `MISSING_FILE` | `investors_info/Financial/Financial/Q4 Financial Results_24-25.pdf?v=1` | `investors_info/Financial/Financial/Q4 Financial Results_24-25.pdf` |
| `financial.php` | 126 | `MISSING_FILE` | `investors_info/Financial/Financial/Q1 Financial results_25-26.pdf?v=1` | `investors_info/Financial/Financial/Q1 Financial results_25-26.pdf` |
| `financial.php` | 130 | `MISSING_FILE` | `investors_info/Financial/Financial/Q2 Financial Results_25-26.pdf` | `investors_info/Financial/Financial/Q2 Financial Results_25-26.pdf` |
| `financial.php` | 134 | `MISSING_FILE` | `investors_info/Financial/Financial/Q3 Financial Results_25-26.pdf` | `investors_info/Financial/Financial/Q3 Financial Results_25-26.pdf` |
| `financial.php` | 138 | `MISSING_FILE` | `investors_info/Financial/Financial/Q4 Financial Results_25-26.pdf` | `investors_info/Financial/Financial/Q4 Financial Results_25-26.pdf` |
| `financial.php` | 183 | `MISSING_FILE` | `investors_info/AUDIT REPORT 2017-18.pdf?v=1` | `investors_info/AUDIT REPORT 2017-18.pdf` |
| `financial.php` | 195 | `MISSING_FILE` | `investors_info/annualreportfinal08092021.pdf?v=1` | `investors_info/annualreportfinal08092021.pdf` |
| `financial.php` | 199 | `MISSING_FILE` | `investors_info/extract of annual return MGT-7(draft).pdf?v=1` | `investors_info/extract of annual return MGT-7(draft).pdf` |
| `financial.php` | 203 | `MISSING_FILE` | `investors_info/MCL ANNUAL REPORT 2021-2022 _1_.pdf?v=1` | `investors_info/MCL ANNUAL REPORT 2021-2022 _1_.pdf` |
| `financial.php` | 207 | `MISSING_FILE` | `investors_info/FORM MGT-7_30.09.22.pdf?v=1` | `investors_info/FORM MGT-7_30.09.22.pdf` |
| `financial.php` | 211 | `MISSING_FILE` | `investors_info/Annual report_2022-23.pdf?v=1` | `investors_info/Annual report_2022-23.pdf` |
| `financial.php` | 215 | `MISSING_FILE` | `investors_info/Financial/Annaul Report for F.Y. 23-24.pdf?v=1` | `investors_info/Financial/Annaul Report for F.Y. 23-24.pdf` |
| `financial.php` | 219 | `MISSING_FILE` | `investors_info/Financial/ANNUAL REPORT_23-24.pdf?v=1` | `investors_info/Financial/ANNUAL REPORT_23-24.pdf` |
| `financial.php` | 223 | `MISSING_FILE` | `investors_info/Financial/Annual/Annual Report for F.Y. 24-25.pdf?v=1` | `investors_info/Financial/Annual/Annual Report for F.Y. 24-25.pdf` |
| `financial.php` | 227 | `MISSING_FILE` | `investors_info/Financial/Annual/ANNUAL REPORT_2025-26_M Tek Copper Ltd..pdf` | `investors_info/Financial/Annual/ANNUAL REPORT_2025-26_M Tek Copper Ltd..pdf` |
| `index.php` | 9 | `MISSING_FILE` | `/images/st.png` | `images/st.png` |
| `index2.php` | 69 | `MISSING_FILE` | `images/cooper bus bar-tapes-strip.JPG` | `images/cooper bus bar-tapes-strip.JPG` |
| `index_1.php` | 9 | `MISSING_FILE` | `/images/st.png` | `images/st.png` |
| `mile_stone.php` | 14 | `WRONG_PATH` | `index.html` | `theme/index.html` |
| `mile_stone.php` | 138 | `MISSING_FILE` | `../wp-content/plugins/contact-form-7/includes/css/styles972f.css?ver=5.0.1` | `../wp-content/plugins/contact-form-7/includes/css/styles972f.css` |
| `mile_stone.php` | 139 | `MISSING_FILE` | `../wp-content/plugins/fivo-docs/assets/css/stylec64e.css?ver=1.1.1` | `../wp-content/plugins/fivo-docs/assets/css/stylec64e.css` |
| `mile_stone.php` | 140 | `MISSING_FILE` | `../wp-content/plugins/revslider/public/assets/css/settings26ce.css?ver=5.4.7.4` | `../wp-content/plugins/revslider/public/assets/css/settings26ce.css` |
| `mile_stone.php` | 144 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/style433d.css?ver=4.9.11` | `../wp-content/themes/the-core-parent/style433d.css` |
| `mile_stone.php` | 145 | `MISSING_FILE` | `../wp-content/plugins/unyson/framework/extensions/breadcrumbs/static/css/style433d.css?ver=4.9.11` | `../wp-content/plugins/unyson/framework/extensions/breadcrumbs/static/css/style433d.css` |
| `mile_stone.php` | 146 | `MISSING_FILE` | `../wp-content/plugins/unyson/framework/static/libs/font-awesome/css/font-awesome.min4537.css?ver=2.7.12` | `../wp-content/plugins/unyson/framework/static/libs/font-awesome/css/font-awesome.min4537.css` |
| `mile_stone.php` | 147 | `MISSING_FILE` | `../wp-content/plugins/tablepress/css/default.min3aa8.css?ver=1.9` | `../wp-content/plugins/tablepress/css/default.min3aa8.css` |
| `mile_stone.php` | 148 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/css/bootstrap417c.css?ver=1.0.31` | `../wp-content/themes/the-core-parent/css/bootstrap417c.css` |
| `mile_stone.php` | 149 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/css/jquery.mmenu.all417c.css?ver=1.0.31` | `../wp-content/themes/the-core-parent/css/jquery.mmenu.all417c.css` |
| `mile_stone.php` | 150 | `MISSING_FILE` | `../wp-content/uploads/the-core-style171f.css?ver=1536296045` | `../wp-content/uploads/the-core-style171f.css` |
| `mile_stone.php` | 151 | `MISSING_FILE` | `../wp-content/themes/the-core-child/style417c.css?ver=1.0.31` | `../wp-content/themes/the-core-child/style417c.css` |
| `mile_stone.php` | 233 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/css/prettyPhoto417c.css?ver=1.0.31` | `../wp-content/themes/the-core-parent/css/prettyPhoto417c.css` |
| `mile_stone.php` | 234 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/css/animate417c.css?ver=1.0.31` | `../wp-content/themes/the-core-parent/css/animate417c.css` |
| `mile_stone.php` | 235 | `MISSING_FILE` | `../wp-content/plugins/unyson/framework/extensions/shortcodes/shortcodes/section/static/css/background433d.css?ver=4.9.11` | `../wp-content/plugins/unyson/framework/extensions/shortcodes/shortcodes/section/static/css/background433d.css` |
| `mile_stone.php` | 237 | `MISSING_FILE` | `../wp-includes/js/jquery/jqueryb8ff.js?ver=1.12.4` | `../wp-includes/js/jquery/jqueryb8ff.js` |
| `mile_stone.php` | 238 | `MISSING_FILE` | `../wp-includes/js/jquery/jquery-migrate.min330a.js?ver=1.4.1` | `../wp-includes/js/jquery/jquery-migrate.min330a.js` |
| `mile_stone.php` | 239 | `MISSING_FILE` | `../wp-content/plugins/revslider/public/assets/js/jquery.themepunch.tools.min26ce.js?ver=5.4.7.4` | `../wp-content/plugins/revslider/public/assets/js/jquery.themepunch.tools.min26ce.js` |
| `mile_stone.php` | 240 | `MISSING_FILE` | `../wp-content/plugins/revslider/public/assets/js/jquery.themepunch.revolution.min26ce.js?ver=5.4.7.4` | `../wp-content/plugins/revslider/public/assets/js/jquery.themepunch.revolution.min26ce.js` |
| `mile_stone.php` | 241 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/lib/modernizr.min417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/lib/modernizr.min417c.js` |
| `mile_stone.php` | 242 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/lib/bootstrap.min417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/lib/bootstrap.min417c.js` |
| `mile_stone.php` | 243 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/jquery.touchSwipe.min417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/jquery.touchSwipe.min417c.js` |
| `mile_stone.php` | 244 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/lib/html5shiv417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/lib/html5shiv417c.js` |
| `mile_stone.php` | 245 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/lib/respond.min417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/lib/respond.min417c.js` |
| `mile_stone.php` | 378 | `MISSING_FILE` | `../wp-content/plugins/timeline-express/lib/public/css/min/timeline-express.minaff7.css?ver=1.6.0` | `../wp-content/plugins/timeline-express/lib/public/css/min/timeline-express.minaff7.css` |
| `mile_stone.php` | 409 | `MISSING_FILE` | `../wp-content/plugins/shortcodes-ultimate/assets/css/content-shortcodesaead.css?ver=5.0.3` | `../wp-content/plugins/shortcodes-ultimate/assets/css/content-shortcodesaead.css` |
| `mile_stone.php` | 423 | `MISSING_FILE` | `../wp-content/plugins/contact-form-7/includes/js/scripts972f.js?ver=5.0.1` | `../wp-content/plugins/contact-form-7/includes/js/scripts972f.js` |
| `mile_stone.php` | 424 | `MISSING_FILE` | `../wp-includes/js/imagesloaded.min55a0.js?ver=3.2.0` | `../wp-includes/js/imagesloaded.min55a0.js` |
| `mile_stone.php` | 425 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/jquery.carouFredSel-6.2.1-packed417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/jquery.carouFredSel-6.2.1-packed417c.js` |
| `mile_stone.php` | 426 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/jquery.prettyPhoto417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/jquery.prettyPhoto417c.js` |
| `mile_stone.php` | 427 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/jquery.customInput417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/jquery.customInput417c.js` |
| `mile_stone.php` | 428 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/scrollTo.min417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/scrollTo.min417c.js` |
| `mile_stone.php` | 429 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/jquery.mmenu.min.all417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/jquery.mmenu.min.all417c.js` |
| `mile_stone.php` | 430 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/selectize.min417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/selectize.min417c.js` |
| `mile_stone.php` | 431 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/jquery.parallax417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/jquery.parallax417c.js` |
| `mile_stone.php` | 432 | `MISSING_FILE` | `../wp-includes/js/jquery/ui/effect.mine899.js?ver=1.11.4` | `../wp-includes/js/jquery/ui/effect.mine899.js` |
| `mile_stone.php` | 433 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/lazysizes.min417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/lazysizes.min417c.js` |
| `mile_stone.php` | 457 | `MISSING_FILE` | `../wp-content/themes/the-core-parent/js/general417c.js?ver=1.0.31` | `../wp-content/themes/the-core-parent/js/general417c.js` |
| `mile_stone.php` | 458 | `MISSING_FILE` | `../wp-content/plugins/unyson/framework/extensions/shortcodes/shortcodes/section/static/js/core433d.js?ver=4.9.11` | `../wp-content/plugins/unyson/framework/extensions/shortcodes/shortcodes/section/static/js/core433d.js` |
| `mile_stone.php` | 459 | `MISSING_FILE` | `../wp-content/plugins/unyson/framework/extensions/shortcodes/shortcodes/section/static/js/transition433d.js?ver=4.9.11` | `../wp-content/plugins/unyson/framework/extensions/shortcodes/shortcodes/section/static/js/transition433d.js` |
| `mile_stone.php` | 460 | `MISSING_FILE` | `../wp-content/plugins/unyson/framework/extensions/shortcodes/shortcodes/section/static/js/background433d.js?ver=4.9.11` | `../wp-content/plugins/unyson/framework/extensions/shortcodes/shortcodes/section/static/js/background433d.js` |
| `mile_stone.php` | 461 | `MISSING_FILE` | `../wp-content/plugins/unyson/framework/extensions/shortcodes/shortcodes/section/static/js/background.init433d.js?ver=4.9.11` | `../wp-content/plugins/unyson/framework/extensions/shortcodes/shortcodes/section/static/js/background.init433d.js` |
| `mile_stone.php` | 462 | `MISSING_FILE` | `../wp-includes/js/wp-embed.min433d.js?ver=4.9.11` | `../wp-includes/js/wp-embed.min433d.js` |
| `mile_stone.php` | 463 | `MISSING_FILE` | `../wp-includes/js/masonry.mind617.js?ver=3.3.2` | `../wp-includes/js/masonry.mind617.js` |
| `mile_stone.php` | 464 | `MISSING_FILE` | `../wp-includes/js/jquery/jquery.masonry.minef70.js?ver=3.1.2b` | `../wp-includes/js/jquery/jquery.masonry.minef70.js` |
| `mile_stone.php` | 470 | `MISSING_FILE` | `../wp-content/plugins/timeline-express/lib/public/js/min/timeline-express.min433d.js?ver=4.9.11` | `../wp-content/plugins/timeline-express/lib/public/js/min/timeline-express.min433d.js` |
| `notice.php` | 63 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting as on 19.03.2026.pdf` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting as on 19.03.2026.pdf` |
| `notice.php` | 70 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting as on 19.03.2026.pdf` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting as on 19.03.2026.pdf` |
| `notice.php` | 77 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Postal Ballot Notice No.02_25-26.pdf` | `investors_info/Board Meeting & Out Come/Postal Ballot Notice No.02_25-26.pdf` |
| `notice.php` | 84 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board meeting_28.11.25.pdf` | `investors_info/Board Meeting & Out Come/Outcome of Board meeting_28.11.25.pdf` |
| `notice.php` | 91 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board meeting_13.11.25.pdf` | `investors_info/Board Meeting & Out Come/Outcome of Board meeting_13.11.25.pdf` |
| `notice.php` | 98 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Scrutinizer Report and Voting Results for Postal Ballot Notice dated 19.03.26.pdf` | `investors_info/Board Meeting & Out Come/Scrutinizer Report and Voting Results for Postal Ballot Notice dated 19.03.26.pdf` |
| `notice.php` | 105 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/outcome of Board Meeting 28.08.25.pdf?v=1` | `investors_info/Board Meeting & Out Come/outcome of Board Meeting 28.08.25.pdf` |
| `notice.php` | 112 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting 13.08.25.pdf?v=1` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting 13.08.25.pdf` |
| `notice.php` | 119 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting 29-07-25.pdf?v=1` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting 29-07-25.pdf` |
| `notice.php` | 126 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting 24.04.25.pdf?v=1` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting 24.04.25.pdf` |
| `notice.php` | 133 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/AGM NOTICE_24-25-MCL.pdf?v=1` | `investors_info/Board Meeting & Out Come/AGM NOTICE_24-25-MCL.pdf` |
| `notice.php` | 140 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Copy of News paper publication_29-05-2025.pdf?v=1` | `investors_info/Board Meeting & Out Come/Copy of News paper publication_29-05-2025.pdf` |
| `notice.php` | 147 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board meeting as on 27-05-2025.pdf?v=1` | `investors_info/Board Meeting & Out Come/Outcome of Board meeting as on 27-05-2025.pdf` |
| `notice.php` | 154 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Scrutinizer Report and Voting Results of Postal Ballot Notice dated 24-04-2025.pdf?v=1` | `investors_info/Board Meeting & Out Come/Scrutinizer Report and Voting Results of Postal Ballot Notice dated 24-04-2025.pdf` |
| `notice.php` | 161 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/POSTAL BALLOT NOTICE NO.1_2025-26.pdf?v=1` | `investors_info/Board Meeting & Out Come/POSTAL BALLOT NOTICE NO.1_2025-26.pdf` |
| `notice.php` | 168 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting_14-02-2025-Q3 Results.pdf?v=1` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting_14-02-2025-Q3 Results.pdf` |
| `notice.php` | 175 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Q3 Copy of news paper publication 24-25.pdf?v=1` | `investors_info/Board Meeting & Out Come/Q3 Copy of news paper publication 24-25.pdf` |
| `notice.php` | 182 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board meeting as on 19.12.2024.pdf?v=1` | `investors_info/Board Meeting & Out Come/Outcome of Board meeting as on 19.12.2024.pdf` |
| `notice.php` | 189 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting as on 25.10.2024.pdf?v=1` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting as on 25.10.2024.pdf` |
| `notice.php` | 196 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting 24.08.2024.pdf?v=1` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting 24.08.2024.pdf` |
| `notice.php` | 203 | `MISSING_FILE` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting as on 13.08.2024.pdf?v=1` | `investors_info/Board Meeting & Out Come/Outcome of Board Meeting as on 13.08.2024.pdf` |
| `notice.php` | 210 | `MISSING_FILE` | `investors_info/23-24/Scrutinizer Report and Voting Results of Postal Ballot dated 19.12.2024.pdf?v=1` | `investors_info/23-24/Scrutinizer Report and Voting Results of Postal Ballot dated 19.12.2024.pdf` |
| `notice.php` | 217 | `MISSING_FILE` | `investors_info/23-24/2ND POSTAL BALLOT NOTICE_MCL_24-25.pdf?v=1` | `investors_info/23-24/2ND POSTAL BALLOT NOTICE_MCL_24-25.pdf` |
| `notice.php` | 224 | `MISSING_FILE` | `investors_info/23-24/12th AGM Scrutinizer Report & Voting Results_27-09-2024.pdf?v=1` | `investors_info/23-24/12th AGM Scrutinizer Report & Voting Results_27-09-2024.pdf` |
| `notice.php` | 231 | `MISSING_FILE` | `investors_info/23-24/12thAGMnotice_MCL.pdf?v=1` | `investors_info/23-24/12thAGMnotice_MCL.pdf` |
| `notice.php` | 238 | `MISSING_FILE` | `investors_info/23-24/Postal ballot notice_24-25.pdf?v=1` | `investors_info/23-24/Postal ballot notice_24-25.pdf` |
| `notice.php` | 245 | `MISSING_FILE` | `investors_info/23-24/Outcome of 2nd BM_24-25.pdf?v=1` | `investors_info/23-24/Outcome of 2nd BM_24-25.pdf` |
| `notice.php` | 252 | `MISSING_FILE` | `investors_info/23-24/Copy of news paper publication for postal ballot_27-06-2024.pdf?v=1` | `investors_info/23-24/Copy of news paper publication for postal ballot_27-06-2024.pdf` |
| `notice.php` | 259 | `MISSING_FILE` | `investors_info/23-24/11th AGM_Scrutinizer report & Voting results_23-09-2023.pdf?v=1` | `investors_info/23-24/11th AGM_Scrutinizer report & Voting results_23-09-2023.pdf` |
| `notice.php` | 266 | `MISSING_FILE` | `investors_info/23-24/Outcome of Board Meeting - 24-08-2023.pdf?v=1` | `investors_info/23-24/Outcome of Board Meeting - 24-08-2023.pdf` |
| `notice.php` | 273 | `MISSING_FILE` | `investors_info/23-24/11th AGM Proceedings - 23-09-2023.pdf?v=1` | `investors_info/23-24/11th AGM Proceedings - 23-09-2023.pdf` |
| `notice.php` | 280 | `MISSING_FILE` | `investors_info/23-24/11th AGM NOTICE - 23-09-2023.pdf?v=1` | `investors_info/23-24/11th AGM NOTICE - 23-09-2023.pdf` |
| `notice.php` | 287 | `MISSING_FILE` | `investors_info/23-24/Q1 Closure of Trading Window - 31-06-2023.pdf?v=1` | `investors_info/23-24/Q1 Closure of Trading Window - 31-06-2023.pdf` |
| `notice.php` | 294 | `MISSING_FILE` | `investors_info/23-24/Q2 Closure of Trading window - 31-09-2023.pdf?v=1` | `investors_info/23-24/Q2 Closure of Trading window - 31-09-2023.pdf` |
| `notice.php` | 301 | `MISSING_FILE` | `investors_info/22-23/4th Board Meeting Notice_10.11.23.PDF?v=1` | `investors_info/22-23/4th Board Meeting Notice_10.11.23.PDF` |
| `notice.php` | 308 | `MISSING_FILE` | `investors_info/22-23/Outcome of board meeting as on 10.11.23.PDF?v=1` | `investors_info/22-23/Outcome of board meeting as on 10.11.23.PDF` |
| `notice.php` | 315 | `MISSING_FILE` | `investors_info/22-23/copy of news paper publication Q2 as on 11.11.23.pdf?v=1` | `investors_info/22-23/copy of news paper publication Q2 as on 11.11.23.pdf` |
| `notice.php` | 322 | `MISSING_FILE` | `investors_info/22-23/Closure of Trading Window_31.03.2023.pdf?v=1` | `investors_info/22-23/Closure of Trading Window_31.03.2023.pdf` |
| `notice.php` | 329 | `MISSING_FILE` | `investors_info/22-23/Closure of Trading Window_31.12.2022.pdf?v=1` | `investors_info/22-23/Closure of Trading Window_31.12.2022.pdf` |
| `notice.php` | 336 | `MISSING_FILE` | `investors_info/22-23/Closure of trading window_30.09.2022.pdf?v=1` | `investors_info/22-23/Closure of trading window_30.09.2022.pdf` |
| `notice.php` | 343 | `MISSING_FILE` | `investors_info/22-23/Closure of Trading Window 30.06.2022.pdf?v=1` | `investors_info/22-23/Closure of Trading Window 30.06.2022.pdf` |
| `notice.php` | 350 | `MISSING_FILE` | `investors_info/22-23/6th BM notice on 03.02.23 for F.Y. 22-23.pdf?v=1` | `investors_info/22-23/6th BM notice on 03.02.23 for F.Y. 22-23.pdf` |
| `notice.php` | 357 | `MISSING_FILE` | `investors_info/22-23/5th BM Notice for F.Y.2022-23 on 08.12.22.pdf?v=1` | `investors_info/22-23/5th BM Notice for F.Y.2022-23 on 08.12.22.pdf` |
| `notice.php` | 364 | `MISSING_FILE` | `investors_info/22-23/outcome of 6th BM.pdf?v=1` | `investors_info/22-23/outcome of 6th BM.pdf` |
| `notice.php` | 371 | `WRONG_PATH` | `investors_info/22-23/Copy of Newspaper Publication.pdf?v=1` | `investors_info/20-21/copy of newspaper publication.pdf` |
| `notice.php` | 378 | `MISSING_FILE` | `investors_info/22-23/Intimation to stock exchange.pdf?v=1` | `investors_info/22-23/Intimation to stock exchange.pdf` |
| `notice.php` | 385 | `MISSING_FILE` | `investors_info/22-23/Outcome of Board meeting for F.Y. 2022-23 on 11.11.22.pdf?v=1` | `investors_info/22-23/Outcome of Board meeting for F.Y. 2022-23 on 11.11.22.pdf` |
| `notice.php` | 392 | `MISSING_FILE` | `investors_info/22-23/Copy of newspaper publications.pdf?v=1` | `investors_info/22-23/Copy of newspaper publications.pdf` |
| `notice.php` | 399 | `MISSING_FILE` | `investors_info/22-23/10th AGM Voting Results & Scrutiniser Report.pdf?v=1` | `investors_info/22-23/10th AGM Voting Results & Scrutiniser Report.pdf` |
| `notice.php` | 406 | `MISSING_FILE` | `investors_info/22-23/10th AGM Proceedings_30.09.2022.pdf?v=1` | `investors_info/22-23/10th AGM Proceedings_30.09.2022.pdf` |
| `notice.php` | 413 | `MISSING_FILE` | `investors_info/22-23/Notice_3rd BM_2022-23.pdf?v=1` | `investors_info/22-23/Notice_3rd BM_2022-23.pdf` |
| `notice.php` | 420 | `MISSING_FILE` | `investors_info/22-23/Outcome of 3rd BM_F.Y. 22-23.pdf?v=1` | `investors_info/22-23/Outcome of 3rd BM_F.Y. 22-23.pdf` |
| `notice.php` | 427 | `MISSING_FILE` | `investors_info/22-23/Notice 10th AGM_2021-22.pdf?v=1` | `investors_info/22-23/Notice 10th AGM_2021-22.pdf` |
| `notice.php` | 434 | `MISSING_FILE` | `investors_info/22-23/copy of newspaper publication_08-09-22.pdf?v=1` | `investors_info/22-23/copy of newspaper publication_08-09-22.pdf` |
| `notice.php` | 441 | `MISSING_FILE` | `investors_info/22-23/Final Copy of news paper publication.pdf?v=1` | `investors_info/22-23/Final Copy of news paper publication.pdf` |
| `notice.php` | 448 | `MISSING_FILE` | `investors_info/22-23/Intimation to Stock Exchange.pdf?v=1` | `investors_info/22-23/Intimation to Stock Exchange.pdf` |
| `notice.php` | 455 | `MISSING_FILE` | `investors_info/22-23/OUTCOME OF BM.pdf?v=1` | `investors_info/22-23/OUTCOME OF BM.pdf` |
| `notice.php` | 462 | `MISSING_FILE` | `investors_info/22-23/Copy of News Paper Publication 23.05.2022.pdf?v=1` | `investors_info/22-23/Copy of News Paper Publication 23.05.2022.pdf` |
| `notice.php` | 469 | `MISSING_FILE` | `investors_info/22-23/MCL Closure of Trading Window 30.06.2022(1).pdf?v=1` | `investors_info/22-23/MCL Closure of Trading Window 30.06.2022(1).pdf` |
| `notice.php` | 476 | `MISSING_FILE` | `investors_info/22-23/Outcome of BM 21-05-2022.pdf?v=1` | `investors_info/22-23/Outcome of BM 21-05-2022.pdf` |
| `notice.php` | 483 | `MISSING_FILE` | `investors_info/22-23/Notice of BM_21.05.2022.pdf?v=1` | `investors_info/22-23/Notice of BM_21.05.2022.pdf` |
| `notice.php` | 490 | `MISSING_FILE` | `investors_info/21-22/tradingwindowclosure_31.03.2022.pdf?v=1` | `investors_info/21-22/tradingwindowclosure_31.03.2022.pdf` |
| `notice.php` | 497 | `MISSING_FILE` | `investors_info/21-22/1outcome.pdf?v=1` | `investors_info/21-22/1outcome.pdf` |
| `notice.php` | 504 | `MISSING_FILE` | `investors_info/21-22/copyofnewsaperpublication.pdf?v=1` | `investors_info/21-22/copyofnewsaperpublication.pdf` |
| `notice.php` | 511 | `MISSING_FILE` | `investors_info/21-22/Notice of BM_10.02.2022.pdf?v=1` | `investors_info/21-22/Notice of BM_10.02.2022.pdf` |
| `notice.php` | 518 | `MISSING_FILE` | `investors_info/21-22/tradingwindowdisclosure31122021.pdf?v=1` | `investors_info/21-22/tradingwindowdisclosure31122021.pdf` |
| `notice.php` | 525 | `MISSING_FILE` | `investors_info/21-22/Form ISR-2_p.pdf?v=1` | `investors_info/21-22/Form ISR-2_p.pdf` |
| `notice.php` | 532 | `MISSING_FILE` | `investors_info/21-22/Form ISR-3_p.pdf?v=1` | `investors_info/21-22/Form ISR-3_p.pdf` |
| `notice.php` | 539 | `MISSING_FILE` | `investors_info/21-22/Form No. SH-13_p.pdf?v=1` | `investors_info/21-22/Form No. SH-13_p.pdf` |
| `notice.php` | 546 | `MISSING_FILE` | `investors_info/21-22/Form No. SH-14_p.pdf?v=1` | `investors_info/21-22/Form No. SH-14_p.pdf` |
| `notice.php` | 553 | `MISSING_FILE` | `investors_info/20-21/copyofnewspaperpublicationmcl.pdf?v=1` | `investors_info/20-21/copyofnewspaperpublicationmcl.pdf` |
| `notice.php` | 560 | `MISSING_FILE` | `investors_info/20-21/outcomemcl.pdf?v=1` | `investors_info/20-21/outcomemcl.pdf` |
| `notice.php` | 567 | `MISSING_FILE` | `investors_info/20-21/mclintimationBM.pdf?v=1` | `investors_info/20-21/mclintimationBM.pdf` |
| `notice.php` | 574 | `MISSING_FILE` | `investors_info/20-21/Agm voting results and Scrutiniser report.pdf?v=1` | `investors_info/20-21/Agm voting results and Scrutiniser report.pdf` |
| `notice.php` | 581 | `MISSING_FILE` | `investors_info/20-21/agmproceeding.pdf?v=1` | `investors_info/20-21/agmproceeding.pdf` |
| `notice.php` | 588 | `MISSING_FILE` | `investors_info/20-21/tradingwindowdisclosure30092021.pdf?v=1` | `investors_info/20-21/tradingwindowdisclosure30092021.pdf` |
| `notice.php` | 595 | `MISSING_FILE` | `investors_info/20-21/copyofnewspaperpublication09092021.pdf?v=1` | `investors_info/20-21/copyofnewspaperpublication09092021.pdf` |
| `notice.php` | 602 | `MISSING_FILE` | `investors_info/20-21/Notice of 9th AGM.pdf?v=1` | `investors_info/20-21/Notice of 9th AGM.pdf` |
| `notice.php` | 609 | `MISSING_FILE` | `investors_info/20-21/copyofnewspaperpublication07092021.pdf?v=1` | `investors_info/20-21/copyofnewspaperpublication07092021.pdf` |
| `notice.php` | 616 | `MISSING_FILE` | `investors_info/outcome of BM 03.09.2021.pdf?v=1` | `investors_info/outcome of BM 03.09.2021.pdf` |
| `notice.php` | 623 | `MISSING_FILE` | `investors_info/notice of BM 07092021.pdf?v=1` | `investors_info/notice of BM 07092021.pdf` |
| `notice.php` | 630 | `MISSING_FILE` | `investors_info/20-21/copyofnewspaperpublication.pdf?v=1` | `investors_info/20-21/copyofnewspaperpublication.pdf` |
| `notice.php` | 637 | `MISSING_FILE` | `investors_info/20-21/Outcome of BM.pdf?v=1` | `investors_info/20-21/Outcome of BM.pdf` |
| `notice.php` | 644 | `MISSING_FILE` | `investors_info/20-21/Notice of BM 29.06.2021.pdf?v=1` | `investors_info/20-21/Notice of BM 29.06.2021.pdf` |
| `notice.php` | 749 | `MISSING_FILE` | `investors_info/12.SUMMARY OF AGM 08.08.2017.pdf?v=1` | `investors_info/12.SUMMARY OF AGM 08.08.2017.pdf` |
| `notice.php` | 756 | `MISSING_FILE` | `investors_info/13. OUTCOME BM 23.09.2017.pdf?v=1` | `investors_info/13. OUTCOME BM 23.09.2017.pdf` |
| `notice.php` | 798 | `MISSING_FILE` | `investors_info/18-19/28.05.2018/TRADING WINDOW 28.05.2018 BM.pdf?v=1` | `investors_info/18-19/28.05.2018/TRADING WINDOW 28.05.2018 BM.pdf` |
| `notice.php` | 1022 | `MISSING_FILE` | `investors_info/Notice of BM 30.01.2020.pdf?v=1` | `investors_info/Notice of BM 30.01.2020.pdf` |
| `notice.php` | 1106 | `WRONG_PATH` | `investors_info/18-19/EGM/NOTICE OF EGM/EGM Notice MCL to be sent to shareholders.pdf?v=1` | `investors_info/EGM/NOTICE OF EGM/EGM Notice MCL to be sent to shareholders.pdf` |
| `notice.php` | 1113 | `WRONG_PATH` | `investors_info/18-19/EGM/EGM-Minutes - MCL - 17.04.2019.pdf?v=1` | `investors_info/EGM/EGM-Minutes - MCL - 17.04.2019.pdf` |
| `notice.php` | 1120 | `WRONG_PATH` | `investors_info/18-19/AGM/ACKNOWLEDGEMENT - PROCEEDINGS OF AGM.pdf?v=1` | `investors_info/AGM/ACKNOWLEDGEMENT - PROCEEDINGS OF AGM.pdf` |
| `notice.php` | 1127 | `WRONG_PATH` | `investors_info/18-19/AGM/ACKNOWLEDGEMENT - VOTING RESULTS.pdf?v=1` | `investors_info/AGM/ACKNOWLEDGEMENT - VOTING RESULTS.pdf` |
| `notice.php` | 1134 | `WRONG_PATH` | `investors_info/18-19/AGM/AGM Voting Results.pdf?v=1` | `investors_info/AGM/AGM Voting Results.pdf` |
| `notice.php` | 1141 | `WRONG_PATH` | `investors_info/18-19/AGM/FINAL ANNUAL REPORT 2018-19 - with page no.pdf?v=1` | `investors_info/AGM/FINAL ANNUAL REPORT 2018-19 - with page no.pdf` |
| `notice.php` | 1148 | `WRONG_PATH` | `investors_info/18-19/AGM/Prceedings of AGM 30.09.2019.pdf?v=1` | `investors_info/AGM/Prceedings of AGM 30.09.2019.pdf` |
| `notice.php` | 1155 | `WRONG_PATH` | `investors_info/18-19/AGM/Proof of Courier dispatch.pdf?v=1` | `investors_info/AGM/Proof of Courier dispatch.pdf` |
| `notice.php` | 1162 | `WRONG_PATH` | `investors_info/18-19/AGM/VOTING RESULT - ERROR SCREENSHOT.pdf?v=1` | `investors_info/AGM/VOTING RESULT - ERROR SCREENSHOT.pdf` |
| `notice.php` | 1204 | `MISSING_FILE` | `investors_info/Board of metting on 14.02.2020.pdf?v=1` | `investors_info/Board of metting on 14.02.2020.pdf` |
| `policies.php` | 15 | `MISSING_FILE` | `investors_info/Policies/Policy for determination of materiality of events and information for Disclosure to Stock Exchange.pdf?v=1` | `investors_info/Policies/Policy for determination of materiality of events and information for Disclosure to Stock Exchange.pdf` |
| `policies.php` | 16 | `MISSING_FILE` | `investors_info/Policies/Familiarisation Programme of Independent Directors for F.Y. 2024-25.pdf?v=1` | `investors_info/Policies/Familiarisation Programme of Independent Directors for F.Y. 2024-25.pdf` |
| `policies.php` | 17 | `MISSING_FILE` | `investors_info/Policies/Policy on Prevention and Redressal of Sexual Harassment.pdf?v=1` | `investors_info/Policies/Policy on Prevention and Redressal of Sexual Harassment.pdf` |
| `policies.php` | 18 | `MISSING_FILE` | `investors_info/Vigil mechanism policy-Madhav Copper Limited2022.pdf?v=1` | `investors_info/Vigil mechanism policy-Madhav Copper Limited2022.pdf` |
| `policies.php` | 19 | `MISSING_FILE` | `investors_info/CSR POLICY2022.pdf?v=1` | `investors_info/CSR POLICY2022.pdf` |
| `policies.php` | 20 | `MISSING_FILE` | `investors_info/Policies/Policy for Determining on Related Party Transactions.pdf?v=1` | `investors_info/Policies/Policy for Determining on Related Party Transactions.pdf` |
| `policies.php` | 21 | `MISSING_FILE` | `investors_info/Criteria for payment to Non Executive Directors.pdf?v=1` | `investors_info/Criteria for payment to Non Executive Directors.pdf` |
| `policies.php` | 22 | `MISSING_FILE` | `investors_info/CSR POLICY.pdf?v=1` | `investors_info/CSR POLICY.pdf` |
| `policies.php` | 26 | `MISSING_FILE` | `investors_info/Familiarization_program_for_Independent_Director` | `investors_info/Familiarization_program_for_Independent_Director` |
| `SEBICIRCULAR.php` | 19 | `MISSING_FILE` | `SEBI CIRCULAR/Availability of Dispute Resolution Mechanism at the Stock Exchange.pdf?v=1` | `SEBI CIRCULAR/Availability of Dispute Resolution Mechanism at the Stock Exchange.pdf` |
| `SEBICIRCULAR.php` | 24 | `MISSING_FILE` | `SEBI CIRCULAR/SEBI Circular_16032023-SEBI circular on Common & simplified norms for processing investor s service requests by RTAs & norms for furnishing PAN,KYC details and Nomination.pdf?v=1` | `SEBI CIRCULAR/SEBI Circular_16032023-SEBI circular on Common & simplified norms for processing investor s service requests by RTAs & norms for furnishing PAN,KYC details and Nomination.pdf` |
| `SEBICIRCULAR.php` | 27 | `MISSING_FILE` | `investors_info/Credit Rating/credit rating_July, 2021.pdf?v=1` | `investors_info/Credit Rating/credit rating_July, 2021.pdf` |
| `SEBICIRCULAR.php` | 32 | `MISSING_FILE` | `investors_info/Credit Rating/credit rating_May, 2021.pdf?v=1` | `investors_info/Credit Rating/credit rating_May, 2021.pdf` |
| `SEBICIRCULAR.php` | 37 | `MISSING_FILE` | `investors_info/Credit Rating/credit rating_March, 2021.pdf?v=1` | `investors_info/Credit Rating/credit rating_March, 2021.pdf` |
| `SEBICIRCULAR.php` | 42 | `MISSING_FILE` | `investors_info/Credit Rating/Credit rating_November, 2018.pdf?v=1` | `investors_info/Credit Rating/Credit rating_November, 2018.pdf` |
| `SEBICIRCULAR.php` | 47 | `MISSING_FILE` | `investors_info/Credit Rating/credit rating_August, 2017.pdf?v=1` | `investors_info/Credit Rating/credit rating_August, 2017.pdf` |
| `SECRETARIAL_COMPLIANCE_REPORT.php` | 18 | `MISSING_FILE` | `investors_info/SECRETARIAL COMPLIANCE REPORT/Secretarial Compliance Report 31-03-2026.pdf` | `investors_info/SECRETARIAL COMPLIANCE REPORT/Secretarial Compliance Report 31-03-2026.pdf` |
| `SECRETARIAL_COMPLIANCE_REPORT.php` | 25 | `MISSING_FILE` | `investors_info/SECRETARIAL COMPLIANCE REPORT/Secretarial Compliance Report 31-03-25.pdf` | `investors_info/SECRETARIAL COMPLIANCE REPORT/Secretarial Compliance Report 31-03-25.pdf` |
| `SECRETARIAL_COMPLIANCE_REPORT.php` | 32 | `MISSING_FILE` | `investors_info/SECRETARIAL COMPLIANCE REPORT/Secretarial Compliance Report 31-03-2024.pdf?v=1` | `investors_info/SECRETARIAL COMPLIANCE REPORT/Secretarial Compliance Report 31-03-2024.pdf` |
| `SECRETARIAL_COMPLIANCE_REPORT.php` | 36 | `MISSING_FILE` | `investors_info/SECRETARIAL COMPLIANCE REPORT/Secretarial Compliance Report 31-03-2023.pdf?v=1` | `investors_info/SECRETARIAL COMPLIANCE REPORT/Secretarial Compliance Report 31-03-2023.pdf` |
| `SECRETARIAL_COMPLIANCE_REPORT.php` | 40 | `MISSING_FILE` | `investors_info/SECRETARIAL COMPLIANCE REPORT/Secretarial Compliance Report_31.03.22.pdf?v=1` | `investors_info/SECRETARIAL COMPLIANCE REPORT/Secretarial Compliance Report_31.03.22.pdf` |
| `SECRETARIAL_COMPLIANCE_REPORT.php` | 44 | `MISSING_FILE` | `investors_info/SECRETARIAL COMPLIANCE REPORT/secretarial complaince report_31.03.21.pdf?v=1` | `investors_info/SECRETARIAL COMPLIANCE REPORT/secretarial complaince report_31.03.21.pdf` |
| `share_holding.php` | 28 | `MISSING_FILE` | `investors_info/Shareholding Pattern as on 30.06.2021.pdf?v=1` | `investors_info/Shareholding Pattern as on 30.06.2021.pdf` |
| `share_holding.php` | 29 | `MISSING_FILE` | `investors_info/Shareholding as on 30.09.2021.pdf?v=1` | `investors_info/Shareholding as on 30.09.2021.pdf` |
| `share_holding.php` | 31 | `MISSING_FILE` | `investors_info/SHP_REPORT 10.pdf?v=1` | `investors_info/SHP_REPORT 10.pdf` |
| `share_holding.php` | 32 | `MISSING_FILE` | `investors_info/Shareholding as on 31.03.2022.pdf?v=1` | `investors_info/Shareholding as on 31.03.2022.pdf` |
| `share_holding.php` | 33 | `MISSING_FILE` | `investors_info/Share holding Pattern_REPORT.pdf?v=1` | `investors_info/Share holding Pattern_REPORT.pdf` |
| `share_holding.php` | 34 | `MISSING_FILE` | `investors_info/Shareholding as on 30.09.22.docx?v=1` | `investors_info/Shareholding as on 30.09.22.docx` |
| `share_holding.php` | 35 | `MISSING_FILE` | `investors_info/Shareholding as on 31.12.22.docx?v=1` | `investors_info/Shareholding as on 31.12.22.docx` |
| `share_holding.php` | 36 | `MISSING_FILE` | `investors_info/Shareholding as on 31.03.2023.pdf?v=1` | `investors_info/Shareholding as on 31.03.2023.pdf` |
| `share_holding.php` | 37 | `MISSING_FILE` | `investors_info/Shareholding Pattern as on - 30-06-2023.html?v=1` | `investors_info/Shareholding Pattern as on - 30-06-2023.html` |
| `share_holding.php` | 38 | `MISSING_FILE` | `investors_info/Shareholding as on 30.09.2023.pdf?v=1` | `investors_info/Shareholding as on 30.09.2023.pdf` |
| `share_holding.php` | 39 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding as on 31-12-2023.html?v=1` | `investors_info/Share Holding Pattern/Shareholding as on 31-12-2023.html` |
| `share_holding.php` | 40 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding as on 31-03-2024.html?v=1` | `investors_info/Share Holding Pattern/Shareholding as on 31-03-2024.html` |
| `share_holding.php` | 41 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding as on 30-06-2024.html?v=1` | `investors_info/Share Holding Pattern/Shareholding as on 30-06-2024.html` |
| `share_holding.php` | 42 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding pattern as on 30-09-2024.html?v=1` | `investors_info/Share Holding Pattern/Shareholding pattern as on 30-09-2024.html` |
| `share_holding.php` | 43 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 31-12-2024.html?v=1` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 31-12-2024.html` |
| `share_holding.php` | 44 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 31-03-2025.html?v=1` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 31-03-2025.html` |
| `share_holding.php` | 46 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 30.06.25.html` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 30.06.25.html` |
| `share_holding.php` | 47 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 30.09.25.html` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 30.09.25.html` |
| `share_holding.php` | 48 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 31.12.25.html` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 31.12.25.html` |
| `share_holding.php` | 51 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 31-03-2026.html` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 31-03-2026.html` |
| `share_holding.php` | 55 | `MISSING_FILE` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 30-06-2026.html` | `investors_info/Share Holding Pattern/Shareholding Pattern as on 30-06-2026.html` |
| `inc/menu.php` | 15 | `INVALID_SCHEME` | `callto:1234565523` | `Placeholder callto link` |
| `css/style.css` | 7 | `MISSING_FILE` | `images/icons/right-arrow.png` | `images/icons/right-arrow.png` |
| `css/style.css` | 12 | `MISSING_FILE` | `images/icons/left-arrow.png` | `images/icons/left-arrow.png` |
| `css/style.css` | 157 | `MISSING_FILE` | `../images/nav.png` | `../images/nav.png` |