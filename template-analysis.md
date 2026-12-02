# M Tek Copper — approved homepage template mapping

## Scope and source
Selections confirmed by user: Bexon 02, **Bizeva 09** (revised from initial Bizeva 02 selection), Corpox 01 Business Consulting Light. Source: original archives (`mtek_bexon_2`, `mtek_Bizeva`, `mtek_corpox`), `original-website/` verified source/assets, and extracted project documentation (`website-content.md`, `products.md`, `investor-documents.md`, `assets-inventory.md`). Original archives remain untouched. Working copies live in `output/bizeva/` (Homepage 09), `output/corpox-sample/`, and `output/bexon-sample/`.

## Shared requirements
- Homepage demos only for first approval; preserve each template's layout, animation, typography and original theme. Do not homogenize three templates. Copper accent is optional, subject to legibility and design consistency.
- Navigation: Home, About Us (Company Profile, Corporate Statement, Mission & Vision, Chairman Message, MD Message, History & Milestones), Products (14 categories), Technology/Infrastructure, Quality, Investors (all 15 existing categories), Contact Us. Career, brochure and inquiry must remain accessible. Link unbuilt pages to verified live company URLs or mark unavailable explicitly. Never route visitors to demo-vendor pages.
- Use company-owned logo and product/plant photography only when available. Mark missing assets; decorative stock images must not imply actual company infrastructure.
- Remove fabricated metrics, review scores, demo names, pricing, sample blogs, demo logos, theme promotion and tracking. Do not send form data to vendor endpoints. Disable submission with a clear demo notice until a client-owned backend exists.
- Product catalogue and investor categories: see website-content.md; retain all 14 product groups and all existing investor document categories. Preserve technical tables, documents, reporting dates and URLs in eventual full migration. Do not invent updated facts.

## A. Bexon 02
Archive: mtek_bexon_2.zip. Entry: mtek_bexon_2/bexon.themejunction.net/home-02/index.html. Elementor page 56. Keep wp-content and wp-includes dependencies with relative paths. Original widget types listed below.

| Original component | Proposed content / action |
|---|---|
| Header, mega menu, search, offcanvas | Company navigation, quote CTA, marketing contacts; remove demo/shop links |
| tj-banner-slider (3) | Precision Copper Solutions for Modern Industries / Manufacturing Excellence. Engineering Innovation. / Committed to Quality. Built for Performance. CTA: Products / Infrastructure / Quality |
| tj-divider + tj-brand-carousel | Approved customer logos only; hide if unavailable |
| tj-title, tj-image-box, tj-counter | About company, facility photo, published 4 facilities and 14 product categories; remove duplicate and unsupported 93%, 20M, 8.5X, 100+ |
| tj-service-list (4) | Busbars, Rods & Profiles; Insulated Wires & Conductors; Engineered Copper Components; Specialized Products |
| tj-project-slider (3) | Featured busbars, insulated conductors, OFC rods |
| tj-process (3) | Material Selection; Precision Manufacturing; Quality Testing & Delivery |
| tj-review and tj-testimonial | Approved original testimonials; remove 4.9 rating and 80+ claims; no unrelated portraits |
| tj-team (4) | Leadership only with verified names, roles and approved photos; otherwise use four industrial application cards or hide |
| tj-pricing-box (3) | Published ISO 9001, ISO 14001, ISO 45001 management system categories; verify current status; remove prices and package buttons |
| tj-latest-posts | Dated corporate announcements or investor resources; no fabricated news |
| marquee | Copper Busbars / Winding Wires / Copper Conductors / Copper Profiles |
| Footer / CF7 | Corporate office, marketing email/phone, investor access, inquiry CTA; disable vendor form |

Hero image slots (2560 x 1196): wp-content/uploads/2025/08/h2-bg-slide-2-scaled.webp, h2-bg-slide-scaled.webp, h2-bg-slide-3-scaled.webp. Use matching aspect ratio and focal area; inspect desktop and mobile cropping. Direct archive reference check: 40 distinct relative CSS, 45 JS, 46 image src references; no missing files at these paths. 39 script URLs end in .html; sampled Bootstrap and GSAP contents are actual JS. Rename/rewrite references or configure correct MIME safely, including dynamic Elementor chunk URLs; verify browser console. Search and CF7 target template vendor. Remove shop/plugin dependencies only after confirming layout and interactions still work. Preserve license notices; verify authorized use.

## B. Bizeva 09 (Revised Selection)
Source file: `mtek_Bizeva/homepage-9.html` (redeveloping `output/bizeva/index.html` cleanly, replacing the retired Homepage 02 demo). Wrapper `.page-wrapper.demo-nine`, header `.site-header.pbmit-header-style-8`. Preserve original color palette (`#7cd56e` global emerald-lime, `#091413` / `#0e1e1d` deep obsidian, `#f7f7f1` warm alabaster body canvas, `#ffffff` clean card/footer surfaces), typography (Space Grotesk / DM Sans / Instrument Serif), Bootstrap, Swiper, GSAP/ScrollTrigger/SplitText, AOS, Magnific Popup, Numinate, and original section structure without importing Homepage 02 components.

| Homepage 09 Section / Original Component | Verified M Tek Copper Content & Asset Mapping |
|---|---|
| `header.site-header.pbmit-header-style-8` | M Tek Copper emblem/logo (`assets/mtek/logos/logo.png` in white card pill / dark sticky bar), 6-item primary navigation (`Home`, `About Us` [Profile, Leadership, Milestones], `Products`, `Infrastructure`, `Investors` [15-category link], `Contact`), local section/product search input, and marketing phone CTA (`+91 98252 67890`). Strip all template demo megamenus (`mm-demo*`). |
| `.pbmit-slider-area.pbmit-slider-nine` (2 fade slides) | Slide 1 (`assets/mtek/facility/mtek_copper_new.jpg`): `Precision Copper. Powering Industry.` + `.pbmit-title-video-wrap` featuring verified CNBC Awaaz SME Corner plant broadcast (`assets/mtek/management/SMECorner _CNBC_Awaaz- 17th Nov, 2018.mp4`). Slide 2 (`assets/mtek/banners/product_slider.jpg`): `Engineered Conductivity. Built for Scale.` + lab testing video/quality highlight. |
| Section 1: `.company-highlight-sec-nine` (3-box emerald / blackish / white strip) | Box 1 (Emerald `#7cd56e`, removing template `col-bg-author-.png` person cutout): `Upcast & Extruded Copper` / `101% IACS` conductivity highlight + product catalogue link. Box 2 (Dark `.pbmit-bg-color-blackish` + `line-pattern.png`): `14` Product Categories across Winding Wires, Busbars, Rods & Profiles + specs link. Box 3 (White `#ffffff` + `graph-pattern.png`): `Quality & Compliance Checklist` (`99.997% Pure Copper Cathodes`, `ISO 9001:2015 · ISO 14001:2015 · ISO 45001:2018`, `4,800 MT/Yr Installed Capacity`). |
| Section 2: `.section-lg` (3-photo About collage + `fid-style-3` counter) | Left collage photos (`facility/mtek_copper_new.jpg` + `facility/plant_floor_1.jpg`), large counter (`04` Manufacturing Facilities / `Est. 2012`), center heading `Precision copper engineering for global power systems`, verified Profile copy + Chairman (`Mr. Nilesh Patel`) & MD (`Mr. Rohit Chauhan`) statement summary + 2 verified capability boxes (`Upcast & Continuous Extrusion`, `Spectroscopic & HV Lab`), CTA `#technology`, right tall plant photo (`banners/DJI_0050-edit-garden.jpg`). |
| Section 3: `.pbmit-element-service-style-6` (sticky left box + interactive image-swap product rows) | Left sticky column (`service-nine-leftbox`): heading `Complete 14-Category Copper Portfolio` + CTA to Quality & Quote; Right column (`pbmit-service-style-6`): all **14 verified M Tek Copper product categories** preserved with dual verified M Tek product photos (`assets/mtek/products/*.jpg`), authentic technical descriptions, and interactive click/hover opening `#mtekProductModal` with exact specs (`products.md`). |
| Section 4: `.pbmit-bg-color-blackish.portfolio-sec-two` (3 editorial dark cards + `.pbmit-portfolio-special-title`) | `Industries Served`: Card 1 `Submersible Motors & Pump Windings`, Card 2 `Transformers & Electrical Switchgear`, Card 3 `Railway Traction, Auto & Solar Systems`; sticky bottom accent title (`Built for Critical Power Loads`). |
| Section 5: `.static-box-sec-nine` (4 horizontal process steps) | `Manufacturing Infrastructure & Technology` (4 steps, `pbmit-static-box-style-2`): `01 Material Sourcing (99.997% Cathodes)`, `02 Upcast & Continuous Extrusion`, `03 Precision Drawing, Flat Rolling & Enamelling`, `04 Inline Spark, HV & Optical Lab Testing`. |
| Section 6: `.team-nine-bg` + Dual Rotated Marquees (`marquee-top` / `marquee-bottom`) + Right Feature Box | Background photo updated to `assets/mtek/banners/consultation.jpg`; rotated emerald/dark marquees scroll core product & manufacturing terms (`UPCAST COPPER RODS`, `COPPER BUSBARS`, `PVC WINDING WIRES`, `POLYWRAP CONDUCTORS`, `COPPER PROFILES`, `ISOLATED QUALITY LAB`); right white card highlights `4 Dedicated Plant Units` & direct engineering consultation (`sales@mtek-copper.com`). |
| Section 7: `.award-sec-nine` (`award-client-img` + Counter + 3-col Certification & Milestone table) | Lab testing photo (`assets/mtek/quality/madhav_qms.jpg`), factual counter (`03` Core ISO Standards), and 6 verified certification & corporate milestone rows (`ISO 9001:2015`, `ISO 14001:2015`, `ISO 45001:2018`, `ERDA Type-Tested Windings`, `NSE SME Public Listing (2017)`, `SKOCH Order of Merit & Capacity Expansion (2018–2019)`). |
| Section 8: `.testimonial-nine` (emerald split with spinner + `.testimonial-style-6` cards) | Left area highlights `ISO · ERDA · Spectro Lab Verification` alongside `spinner-star.svg` & `logo-global-bg.png` (removing fake `4.9/5` star rating); right stack presents verified leadership statements (Chairman `Mr. Nilesh Patel`, Managing Director `Mr. Rohit Chauhan`) and verified corporate governance & quality commitment (no fabricated client quotes or stock avatars). |
| Section 9: `.pbmit-client-style-3` (6-column bordered client logo strip) | 7 verified M Tek customer logos (`clients/vguard-black.png`, `clients/electrotherm-black.png`, `clients/pluga-black.PNG`, `clients/fieldmarshal-black.png`, `clients/prima-black.png`, `clients/epoxy-black.PNG`, `clients/angel-black.png`). |
| Section 10: `.pbmit-element-blog-style-6` (sticky-left corporate news + 15-category Investor Centre) | 6 dated verified news & exhibition cards (`NSE Emerge Listing` / `events/nse_listing.jpg`, `CNBC Awaaz Feature` / `events/cnbc_feature.png`, `Plant Commissioning` / `banners/Madhav2.jpg`, `SKOCH Order of Merit Silver` / `events/skoch_award.jpg`, `Elecrama Exhibition` / `events/elecrama.jpg`, `Middle East Energy Dubai` / `events/mee_dubai.jpg`) plus an integrated compact **Investor Relations Directory** preserving all 15 investor categories with verified local PDF links (`BOD_Updated_31.07.26.pdf`, `MOA.pdf`, `AOA.pdf`, `Committees.pdf`, `Prospectus_2017.pdf`, `Annual_Report_2019_20.pdf`, `SHP_M_Tek_Copper.pdf`, `Code_of_Conduct.pdf`, `AGM_Outcomes_30_09_2020.pdf`, `CorporateGovernance.pdf`) and explicit demo/pending modal disclosures for unarchived filings. |
| `footer.pbmit-footer-style-2.pbmit-bg-color-white` | White architectural footer preserving split columns, Registered Office (`Waghawadi Road, Bhavnagar – 364001`) + Works (`Bhavnagar–Talaja Highway, Near Kobdi`), Marketing/Investor emails & phone (`+91 97273 03434`, `marketing@mtek-copper.com`, `info@mtek-copper.com`), Product/Company/Investor quick links, **safe demo-only Product Inquiry form** (replaces template newsletter without live dispatch), and bold bottom `M TEK COPPER` watermark. |

Key dependencies preserved from `mtek_Bizeva/`: `css/{bootstrap.min,fontawesome,pbminfotech-base-icons,themify-icons,swiper.min,magnific-popup,aos,shortcode,base,style,responsive}.css`, `fonts/pbmit-bizeva-icon/pbmit_bizeva.css`, `js/{jquery.min,popper.min,bootstrap.min,jquery.waypoints.min,jquery.appear,numinate.min,swiper.min,jquery.magnific-popup.min,circle-progress,jquery.countdown.min,masonry.pkgd.min,aos,gsap,ScrollTrigger,SplitText,isotope.pkgd.min,theia-sticky-sidebar,gsap-animation,jquery-validate/jquery.validate.min,scripts}.js`, plus scoped `css/mtek-custom.css`. Remove all Cloudflare RUM/beacon scripts (`cdn-cgi`, `static.cloudflareinsights.com`).
Image slots replaced: Hero backgrounds (`facility/mtek_copper_new.jpg`, `banners/product_slider.jpg`), About collage (`facility/mtek_copper_new.jpg`, `facility/plant_floor_1.jpg`, `banners/DJI_0050-edit-garden.jpg`), all 14 product strips (`products/*.jpg`), Industry cards (`products/17.jpg`, `products/12.jpg`, `banners/product_slider_2.jpg`), Marquee BG (`banners/consultation.jpg`), Quality photo (`quality/madhav_qms.jpg`), 7 client logos (`clients/*.png`), 6 news images.


## C. Corpox 01 Light
Archive: mtek_corpox.zip. Entry: mtek_corpox/html.inversweb.com/corpox/white-01-index-consulting.html. Body class active-light-mode. Retain Bootstrap, Slick, GSAP, Odometer, Masonry, Jarallax and existing animations. Remove theme switch/demo selectors to keep chosen light theme.

| Original section / class | Proposed content / action |
|---|---|
| Header top bar, menus | Company logo, contact, main navigation, quote CTA |
| .banner-slider-area-one (3) | Powering Industries with Precision Copper Products / Engineered for Electrical Performance / Quality at Every Stage; CTA: Products / Technology / Quality |
| .tmp-service-area (3) | Copper Products; Wires & Conductors; Specialized Components |
| .about-area | About M Tek Copper, verified company introduction and plant photography |
| .tmp-counterup-area (4) | 2012 incorporation; 2013 production commenced; 14 product categories; 4 published manufacturing facilities. Render years as years, not animated K/M suffixes; remove dummy metrics |
| .tmp-portfolio-area (6) | Filterable featured products: Busbars, OFC Rods, Copper Profiles, Insulated Conductors, Enamelled Wires, Fabricated Components. Filters: All, Copper Products, Conductors, Components; link full catalogue |
| .tmp-testimonial-area (3) | Approved published feedback and attribution; remove dummy portraits/names |
| .tmp-timeline-area (4) | Material Selection; Forming & Drawing; Insulation/Fabrication as applicable; Inspection & Delivery |
| .tmp-video-section-start-one | Approved manufacturing video; if unavailable keep visual layout with authentic still image and remove play control |
| .tmp-team-area (4) | Verified leadership, else industry application cards or hide |
| .tmp-callto-action-area | Request product catalogue / quote; remove purchase CTA and student count |
| .tmp-pricing-area | Three ISO management system cards; remove monthly/yearly toggle, dollar prices and package links |
| .inv-appoinment-area-start | Request a Quote: name, company, email, phone, product and message; demo-only until backend |
| .blog-area | Verified corporate updates / investor resources |
| .cta-main-wrapper | Discuss your copper product requirements; marketing contact |
| Footer, search, sidebar | Company contact, investor navigation and product links; remove newsletter unless configured |

Hero CSS background classes bg_image--10, bg_image--13, bg_image--19; files bg-image-10.jpg, bg-image-13.jpg, bg-image-19.jpg (3840 x 1960). Core files assets/css/style16eb.css, assets/js/main.js. All 9 relative CSS, 22 JS and 102 image src references resolve; counts include demo menu images. External Google Fonts dependency. Form action points to https://html.inversweb.com/corpox/mail.php; must disable. Remove vendor promo and fake newsletter counts. Verify light-mode logos, contrast and mobile menu.

## Development sequence
1. Make separate working copies, preserve archive originals. Develop Bizeva, Corpox, Bexon sequentially (recommended, not mandatory). Do not edit other variants.
2. Inventory actual client assets, confirm permissions and data; verify live links before using them. Preserve original branding logo and selected layouts.
3. Customize selected page and minimal shared assets. Keep chosen homepage at root index.html only after rebasing relative paths or provide an entry redirect. Do not flatten Bexon blindly. Add scoped custom CSS instead of unnecessary vendor rewrites.
4. Serve over HTTP, test at 1440, 1024, 768 and 390 px. Validate header/menu, slider controls, animation, image paths, console/network, keyboard navigation, contrast, no horizontal overflow, all links and safe demo forms. Record failures. Direct path check alone does not prove CSS background, srcset, font or JS runtime correctness.
5. Produce one distributable ZIP per sample with entry URL, README, asset sources, changed file list and remaining issues. Do not claim production-ready status until all pages, disclosures, forms and link audits are complete.
