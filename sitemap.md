# M Tek Copper Limited — Original Website Sitemap & Technical Architecture

**Source root:** `original-website/`
**Architecture:** Procedural PHP (`5.x/7.x` style includes `inc/header-part.php`, `inc/menu.php`, `inc/footer.php`, `inc/script.php`) + Bootstrap/jQuery `theme/` assets + custom `css/` & `js/`.

## 1. Primary Public Navigation Hierarchy (`inc/menu.php`)

- **Home** (`index.php`)
- **About** (`#`)
  - Company Profile (`company_profile.php`)
  - Corporate Statement (`corporate_statement.php`)
  - Mission - Vision (`mission_vision.php`)
  - Chairman Message (`ceo_message.php`)
  - M.D. Message (`md_message.php`)
  - History & Milestones (`milestone.php` -> includes `inc/mission.php`)
- **Technology** (`technology.php`)
- **Products** (`products.php`)
  - `product1.php` — Copper Busbars / Strips / Rods
  - `product2.php` — Tin Plated Copper Busbars
  - `product10.php` — Paper Insulated Copper Conductor / Magnet Wire
  - `product12.php` — Kapton Insulated Copper Conductors
  - `product4.php` — Copper Profiles
  - `product9.php` — Super Enamelled Wires / Magnet Wire
  - `product13.php` — Polywrap Submersible Winding Wires
  - `product5.php` — Copper Fabricated Components
  - `product8.php` — Oxygen Free Copper Rods
  - `product6.php` — Earthing Rods
  - `product7.php` — Copper Anode / Phosphorised Nuggets & Balls
  - `product3.php` — Silver Bearing Copper Alloys
  - `product11.php` — Fiberglass / Daglas Covered Copper Conductor
  - `product14.php` — Delivery Spools
- **Investors Info** (`#`)
  - Board of Directors (`investors_info/BOD_Updated_31.07.26.pdf`)
  - Memorandum of Association (`investors_info/Memorandum of Association_M Tek Copper Limited.pdf`)
  - Articles of Association (`investors_info/Article of Association.pdf`)
  - Committee of Board (`investors_info/Committees of the Board_Updated.pdf`)
  - Financial (`financial.php`)
  - Shareholding Pattern (`share_holding.php`)
  - Policies (`policies.php`)
  - Notice / Outcomes (`notice.php`)
  - Offer Documents (`offer_documents.php`)
  - Corporate Governance (`Corporate_Governance.php`)
  - Investor Relation (`investor_relation.php`)
  - Secretarial Compliance Report (`SECRETARIAL_COMPLIANCE_REPORT.php`)
  - Compliances (`COMPLIANCES.php`)
  - Credit Rating (`CreditRating.php`)
  - SEBI Circular (`SEBICIRCULAR.php`)
- **Quality** (`quality.php`)
- **Career** (`career.php`)
- **Contact us** (`contactus.php`)
- **Inquiry** (`inquiry.php`)

## 2. Footer Utility & Document Links (`inc/footer.php`)
- Quick Links: `index.php`, `products.php`, `inquiry.php`, `contactus.php`, `career.php`, `quality.php`, `financial.php`, `notice.php`
- Direct PDFs: `investors_info/Prospects.pdf`, `investors_info/Madhav_Copper_Brochure.pdf`
- Placeholders: `Sitemap` (`#`), `Privacy Policy` (`#`)
- Social Profiles: Facebook (`Madhav-Copper-Ltd-200867750520310`), X/Twitter (`CopperMadhav`)

## 3. Alternate, Legacy, Partial & Excluded Files

| Path | Category | Notes |
|---|---|---|
| `news_event.php` | Public Page (Secondary) | NSE Listing Ceremony photo & caption gallery (`NE1`–`NE11`, linked from homepage news carousel) |
| `inc/slider.php`, `inc/product-slider.php`, `inc/mission.php` | Homepage Partials | Hero slider, 14-product carousel, timeline partial |
| `index2.php`, `index3.php`, `index_1.php` | Legacy / Draft Homepages | Older Madhav Copper homepage variants |
| `demoslider.php` | Test Slider Partial | Experimental carousel markup referencing CDN links |
| `mile_stone.php` | Abandoned HTTrack Export | Unfinished WordPress export with 46 broken `../wp-content/` paths |
| `product111.php`, `products_detail.php`, `product_link.php` | Duplicate / Stub | `product111.php` duplicates `product5.php`; `products_detail.php` has `#PRODUCT TITLE#` placeholder |
| `template.php`, `template_1.php` | Scaffold Templates | Static starter templates |
| `stock_api.php`, `visitor_count.php` | Utility Scripts | Stock API & visitor counter helper |
| `google385b228635e75064.html` | Verification File | Google Search Console verification tag |
| `css/*`, `js/*`, `theme/*` | Front-end Assets | `css/style.css`, `css/reset.css`, `js/jquery.crotator.js`, `theme/` Bootstrap kit |
| `inc/connection.php`, `inc/constant.php`, `madhavcopper_user.sql` | **Excluded (Private)** | Database configuration and SQL database dump (not copied) |
| `resume/*` (635 files) | **Excluded (Private)** | Private job applicant resumes & uploads (not copied) |
| `action/*`, `cgi-bin/*`, `error.log`, `error_log`, `lib/*`, `php.ini` | **Excluded (Server)** | Server-side handlers, PHPMailer library, and error logs |