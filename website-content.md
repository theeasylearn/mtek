# M Tek Copper Limited — Verified Page-Wise Website Content & Audit

**Company Name:** M Tek Copper Limited *(Formerly Madhav Copper Limited)*  
**Existing Website:** `https://mtek-copper.com/`  
**Source Audited:** `original-website/` (all public `.php`, `.html`, `.css`, `.js` files; sensitive credentials, database dumps, applicant resumes, and server logs excluded).

---

## 1. Brand Identity, Tagline & Contact Information
- **Brand Name:** M Tek Copper Limited (Erstwhile Known as Madhav Copper Limited)
- **Tagline (`inc/menu.php` / `theme` header):** *Wires for innovative electrical solutions*
- **Registered Office (`contactus.php`, `investor_relation.php`):** Tenament No. 4-5, Plot No. 2229, C.S. No. 2961, Amardip Society, Waghawadi Road, Bhavnagar – 364001, Gujarat, India
- **Manufacturing Plant (`contactus.php`):** Survey No. 2107/D, Plot No. 12, Shrinathji Industrial Estate, Vartej, District Bhavnagar – 364040, Gujarat, India
- **Telephone (`contactus.php` / `investor_relation.php`):** `+91-278-2441034 / 35` | Company Secretary Line: `0278-3001034`
- **Marketing / Sales Mobile:** `+91 97273 03434`, `+91 93748 44162` *(Legacy alternate strings in markup: `+91 99256 50101 / 50202`, `+91 09655932033`)*
- **Purchase Contact:** `+91 75748 93434`
- **Emails (`contactus.php`, `investor_relation.php`, `inc/constant.php`):** `info@mtek-copper.com`, `marketing@mtek-copper.com`, `purchase@mtek-copper.com`, `hr@mtek-copper.com`, `cs@madhavcopper.com`
- **Safe Public Constants Checked (`inc/constant.php`):** `DOMAIN = 'mtek-copper.com'`, `SITENAME = 'M Tek Copper Limited'`, `ADMIN = 'info@mtek-copper.com'`, `EMAIL = 'info@'` *(truncated constant in original file)*, `PHONE = '+91 97273 03434'`, `MOBILE1 = '+91 99256 50101'`, `MOBILE2 = '+91 99256 50202'` *(note: earlier `index.php`/footer markup also displays `CONTACT_NO = 93748 44162`)*
- **Social Profiles (`social media links.txt`, `inc/footer.php`):** Facebook (`https://www.facebook.com/Madhav-Copper-Ltd-200867750520310/`), Twitter/X (`https://twitter.com/CopperMadhav`), YouTube (`https://www.youtube.com/watch?v=8lH4W1xoueI`)

---

## 2. Navigation Items (`inc/menu.php` & `inc/footer.php`)
- **Top Header Navigation:** Home (`index.php`), About (6 sub-pages), Technology (`technology.php`), Products (`products.php` + all 14 `product1.php`–`product14.php` links), Investors Info (15 items: 4 direct PDFs + 11 investor PHP pages), Quality (`quality.php`), Career (`career.php`), Contact us (`contactus.php`), Inquiry (`inquiry.php`).
- **Header Utility Anomaly:** `Call Us Now:` points to `callto:1234565523` placeholder.
- **Footer Navigation:** Home, Products, Inquiry, Contact us, Career, Quality, Financial, Notice / Outcomes, Prospects (`investors_info/Prospects.pdf`), Download e-brochure (`investors_info/Madhav_Copper_Brochure.pdf`), plus unlinked `#` items (`Sitemap`, `Privacy Policy`).

---

## 3. Page-Wise Verified Content Extraction

### Homepage (`index.php`, `inc/slider.php`, `inc/product-slider.php`, `inc/mission.php`)
- **Hero Banners (`inc/slider.php`):** 4 slides featuring facility aerials and machinery with headline *Engineering Excellence in Precision Copper Solutions* / company core strength callouts.
- **Why Choose / Core Counters (`index.php`):** 4 Manufacturing Units, Bhavnagar manufacturing hub, 99.997% LME Grade-A copper cathodes achieving ≥ 101% IACS conductivity, international standard compliance (IS, IEC, NEMA, BS, ASTM, EN, JIS).
- **News & Events Highlights (`index.php` / `news_event.php`):**
  - *06 Feb 2017:* Ringing the “Opening Bell” at NSE Listing Ceremony.
  - *23 Mar 2019:* SKOCH ORDER-OF-MERIT (Silver) Award for qualifying among top-200 MSMEs in India.
  - *06 Jun 2019:* Interview of Managing Director Mr. Rohit Chauhan on CNBC TV18 / CNBC Awaaz SME Corner.
- **Verified Customers (`index.php` & `images/client/`):** V-Guard Industries Ltd., Electrotherm, Pluga Pumps & Motors, Fieldmarshal, Prima, Electrical Control & System (Epoxy House), Angel.

### Testimonials Mechanism Verification (`index.php`)
- **Important Audit Finding:** `index.php` populates the *What Client Say* carousel dynamically from database table `feedback` (`SELECT * FROM FEEDBACK` inside PHP `index.php`, using `inc/connection.php`). No static customer testimonial text is hardcoded in public `.php` or `.html` files.
- **Redesign Rule Applied:** Database records/credentials are not copied into `shared-assets/`. Any client quotes used in redesign demos must be supplied/re-confirmed explicitly by M Tek Copper (filtering out third-party auditor/BIS inspection comments rather than customer feedback).

### Company Profile (`company_profile.php`)
- **Images Referenced:** `images/mtek_copper_new.jpg`
- **Company Profile**
- M Tek Copper Limited has four world class manufacturing facilities which accredited to ISO 9001:2015 QUALITY MANAGEMENT SYSTEM, ISO 45001:2018 OCCUPATIONAL HEALTH AND SAFETY MANAGEMENT SYSTEM and ISO 14001 ENVIRONMENT MANAGEMENT SYSTEM. The group has a diverse product portfolio ranging from ferrous product Steel, Round Bars, Ingots etc.
- M Tek Copper Limited has a great vision and power of innovation in the ﬁeld of Copper Busbar, Copper Rod, Profile, Copper Fabricated Products, Enamelled Copper Wire, Paper Covered Copper Conductor, Poly wrap Submersible Winding Wire, Fiberglass Copper Conductor, Tapped Insulated Copper Conductors, Bare Copper Wire, and Copper Strips.
- M Tek Copper Limited draws its strength and quality from the latest technological state-of-the-art manufacturing facilities. Also, the latest PC based equipment for measurement of Dielectric Dissipation Factor (Tan d), Spectrometer for Metallographic of copper, Oxygen Analyzer to maintain < 5 ppm oxygen content and torsion tests ensure that only the flawless copper rods are made available for processing. and well-equipped quality testing laboratories ensures consistent wire quality during production.
- M Tek Copper Limited offers extensive range of Copper Busbar, Copper Rod, Profile, Copper Fabricated Products, Enameled Copper Wire, Paper Covered Copper Conductor, Poly wrap Submersible Winding Wire, Fiberglass Copper Conductor, Tapped Insulated Copper Conductors, Bare Copper Wire, and Copper Strips, suitable for any known application in Pump, Motors, Transformer, Generators, Hydro Generators, Alternators, wind generators, Panel, Switch Gear – has enormously contributed to this success. Our wires and Copper Product are also suitable for use in high speed automatic coil winding machines and to fabricate in automatic CNC machine.
- Our Copper Fabricated Product and Winding wires as manufactured to National and International Standards such as IS, IEC, NEMA, BS, ASTM, EN and JIS. The Copper Rod is manufactured from 100% LME (London Metal Exchange) registered grade ‘A’ copper cathode used as a raw material. The Copper Conductors are manufactured from 99.997% of pure ETP and OFC grade copper and insulated with high thermal class engineered insulation material, which provides excellent dielectric properties and excellent resistance to cracking

### Corporate Statement (`corporate_statement.php`)
- **Images Referenced:** `images/corporate statement.jpg`
- **Corporate Statement**
- We focus on our core competences, innovation leadership, encouragement and development of our personnel. We strive for continual improvement of our business processes in consultation with our customers and regard our social responsibility as strategic key factor and integral part of M Tek Copper Limited specific corporate culture.
- Success in winding solution, electrical engineering design, electrical power generation, electrical transmission & distribution, and electronic industries. Invariably depends on innovation and prudence. We require and encourage all our employees to develop creativity and initiative. This enables us to work together with our customers as partners to provide the best possible and sustainable solutions for their applications in terms of both quality and cost. Our solutions comply with the state of the art, latest technological machinery and plant facility with all relevant regulations, international standards and safety requirements and our solutions are particularly gentle to the environment.
- Environmental protection and eco-friendly working are an important element M Tek Copper Limited ’S corporate strategy.
- As part of our responsibility, we are striving to implement environmental management by using our environment and scarce natural resources with care, and by taking it as an opportunity to improve our efficiency.
- M Tek Copper Limited takes coordinated measures to create consistent, sustainable quality standards and makes sure all corporate areas will methodically follow clearly defined guidelines to meet these standards. To achieve this objective, Management places particular emphasis on the competence of each department and each employee’s willingness to take responsibility.
- The corporate objective of M Tek Copper Limited is to create the best possible customer benefit and maximum customer satisfaction by making optimum use of all its engineering, economic, and human resources to ensure the existence of our company for the years to come.

### Mission & Vision (`mission_vision.php`)
- **Images Referenced:** `images/vision.png`, `images/mission.png`, `images/value.PNG`
- **Our mission & vision**
- **Our Vision**
- To be a Global Electrical Solutions, Total Quality and Latest Technology Leaders. To be the Global Preferred Supplier for Key Customers and the Best Customer Service. Have a Indian Market Share of 25% by 2025.
- To be a Global Electrical Solutions, Total Quality and Latest Technology Leaders.
- To be the Global Preferred Supplier for Key Customers and the Best Customer Service.
- Have a Indian Market Share of 25% by 2025.
- **Our Mission**
- Be Globally sales present in important markets to serve the local needs of our customers and value creation for all stakeholders. Participate in joint R&D projects with strategic customers & provide Competitive Solutions. Signing of long-term contracts with Strategic customers. We help protect our environment, work safety and involve people in all our business affairs.
- Be Globally sales present in important markets to serve the local needs of our customers and value creation for all stakeholders.
- Participate in joint R&D projects with strategic customers & provide Competitive Solutions.
- Signing of long-term contracts with Strategic customers.
- We help protect our environment, work safety and involve people in all our business affairs.
- **Our Values**
- All actions are governed by integrity, sincerity and transparency. Customer is the God – We deliver total Customer Satisfaction. Leadership drives and establish us competent industry position Provide a Learning Organization. Respect values of individuality and employees of all backgrounds
- All actions are governed by integrity, sincerity and transparency.
- Customer is the God – We deliver total Customer Satisfaction.
- Leadership drives and establish us competent industry position
- Provide a Learning Organization.
- Respect values of individuality and employees of all backgrounds

### Chairman Message (`ceo_message.php`)
- **Chairman Message**
- I on behalf of thank our team and our Business Partners for being an integral part in the growth of the organization and putting in all their efforts to make the company what it is today.
- We all know that market is increasingly dynamic these days there came in the opportunity for us to take the next step and show the industry that we are among the top players in the copper alied product. We opted for corporatization in last few years and till now it has been a great success.
- We always believe in development high quality copper product so as a result, We have proudly earn various world class manufacturing benchmarks including ISO 9001,ISO 14001 and ISO 45001. we have four world class manufacturing facilities. we manufacture diverse high quality,world class copper products used in ferrous product TMT bars, Round Bars, Ingots.
- We are constantly overcoming our yesterday to ensure we gear up for tomorrow. But while business is a priority, there is one thing which has highest priority on everything else… Quality & Innovation in business. in this way we want to create for our Customers, Investors, Partners and Employees.
- I thank all our associates across the globe for reposing trust and allowing us to serve them.
- Sincerely, Mr. Nilesh Patel Chairman

### Managing Director Message (`md_message.php`)
- **M.D. Message**
- Welcome to The . As M.D., I am proud of the work we do and how we go about doing it. Quality production with innovation is the core of everything we do and remains our number one priority. Our high valued corporate culture is deeply rooted in our overall business strategy and we are committed to providing necessary resources, support and trainings towards ensuring each and every employee to produce world class copper products.
- Things have changed quite a bit over the few years. now we become limited company listed in stock market, we have increased our product portfolio, earned some of the most reputed quality standard certificates but some things haven’t changed. The values founders added at the time of starting business remain with the Company today – to provide a quality product we can be proud of, giving the customer a little more than they expected, all while keeping a focus on each and every stack holder satisfaction.
- Overcoming challenge after challenge with the support of my brilliant team, I have been successful in bringing to a new milestone of global recognition.
- I appreciate you taking the time to visit our website and encourage you to do so frequently to learn more about our company.
- Sincerely, Mr. Rohit Chauhan M.D.

### Company Timeline (`milestone.php` / `inc/mission.php`)
- **Images Referenced:** `theme/images/logo.png`, `theme/images/logo.png`, `theme/images/logo.png`, `theme/images/logo.png`, `theme/images/logo.png`, `theme/images/logo.png`, `theme/images/logo.png`, `theme/images/logo.png`
- **2000**
- TMT Bars
- **2010**
- Steel Ignots
- **2012**
- Incorporated M Tek Copper Limited
- **2013**
- Started Commercial Production M tek Copper Pvt. Ltd.
- **2017**
- Become NSE Listed Entity Limited Company
- **2018**
- Issuance of Bonus Share to our Shareholders
- Successfully Expand expansion of 4800 Matric Ton Capacity Plant
- **2019**
- Split of Share from Facevalue 10 Rs. to 5 Rs.

### Technology & Infrastructure (`technology.php`)
- **Images Referenced:** `images/IMG_0505-edit.JPG`, `images/IMG_0696-edit.JPG`, `images/IMG_5403.JPG`, `images/technology-1.jpg`, `images/technology-2.jpg`
- **Technological Advantage**
- M Tek Copper Limited is a world-class engineering design and manufacturer of high Conductivity Copper Busbar, Copper Rod, Profile, copper fabricated products, Enamelled Copper Wire, Paper Covered Copper Conductor, Poly wrap submersible winding wire, Fiberglass Copper Conductor, Tapped Insulated Copper Conductors, used in the electrical, electronic and non-electrical industries around the world in the product such as Pump, Motors, Transformer, Generators, Hydro Generators, Alternators, wind generators, Panel, Switch Gear etc.,
- The copper material we produce achieves an electrical conductivity of 101% IACS, and has excellent electrical, mechanical properties ideal for many applications in the electrical power generation, electrical transmission & distribution, and electronic industries. The quality of copper we produce is also a perfect solution for the electrical engineering and idle solution for automatic high speed winding machine.
- We are in possession of Online – PLC control computerised completely automatic Enamelling, Insulating Tapping Process Machine as against the commonly used Traditionally used Indian Type of Machine, with atomised rod breakdown division, Extrusion division, automatic busbars straightening machine and stringent in process inspection which is one of the latest technologically forward machines used in Copper wire, cable and Copper fabricated industry. The increased number of lines enables increased production capacity of the machines as well reduces in power consumption and men power cost. Further our Company has recently, imported Enamelling, Insulating Tapping, Extrusion, Drawbench, automatic busbar straitening and inline drawing machine which provides the benefits of latest international technologies in our production process. Our Company consciously dedicate resources to be technologically upgraded and has developed a scalable technology system.
- Produced product from these machines good wind ability and idle solution for wind in high speed automatic winding machine, these includes Enamelled Copper Wire, Paper Covered Copper Conductor, Poly wrap submersible winding wire, Fiberglass Copper Conductor, Tapped Insulated Copper Conductors, Copper Bus Bars and Copper Fabricated Product.
- Continual improvement of M Tek Copper Limited winding solution and Copper fabricated Product – the life line of Pump, Motors, Transformer, Generators, Hydro Generators, Alternators, wind generators, Panel, Switch Gear – has enormously contributed to this success.
- M Tek Copper Limited offers of Quality winding solutions and Copper Fabricated Product for electrical engineering. It is the constant dialogue between M Tek Copper Limited technical team and electrical engineering and winding designers that has made it possible to bring out the most valuable changes in the electrical engineering and winding design – where reliability and economic aspects have been emphasized as foremost factors.
- The designing of electrical winding and electrical engineering requires knowledge in various complex technology fields, such as – Magnetic field, stray flux, eddy currents, loss generation, temp rise, hot spot, surface oxidation, internal & external cooling, hydraulics, mechanical design, short circuit, noise, transport, electric network, impulse tests, voltage transients, resonance, dielectric design, etc. The technology of winding material and electrical engineering therefore, demands knowledge of finer points of these fields.
- To make the winding and electrical equipment short circuit-proof. In order to withstand the compressive radial forces without bulking, a minimum stiffness of conductor – which is dependent on the property of the material and section modulus of the conductor- is necessary.
- If we look at the Inter-tie electrical winding, its tertiary windings, though have low voltage, low rating – often suffer from short circuit problems. On the other hand, the LV-HV windings have high stray flux – generating eddy losses and hot-spot problems. Also have high voltage – resulting in dielectric problems especially for impulse testing. It is difficult to make them short-circuit-proof, especially the inner common winding which is prone to buckling failures. Depending on type of regulation and consequently on its position, the winding may cause severe short circuit problems. M Tek Copper Limited offers confident solutions to electrical winding designers to overcome all such issues.

### Quality Assurance (`quality.php`)
- **Images Referenced:** `images/IMG_0743-edit.JPG`, `images/IMG_0616-edit.jpg`, `images/IMG_0620-edit.jpg`, `images/IMG_0612-edit.jpg`, `images/IMG_0622-edit.jpg`, `images/IMG_0611-edit.jpg`, `images/quality/madhav_qms.jpg`, `images/quality/ISO 14001-2015(1)_page-0001.jpg`, `images/quality/ISO 45001-2018(1)_page-0001.jpg`, `images/pdf_images/ERDA_1.jpg`
- **What do we mean by Quality?**
- Whenever people from the world of giant from pump, motors, transformer, Generators, Hydro Generators, Traction Equipment, Specialize Motors, Auto Electricals, compressor, alternators, Panel and switch gear industries think about Quality – they first think about M Tek Copper Limited. A sense of satisfaction and quality of trust that naturally come on their faces, have been earned by M Tek COPPER through dedicated team, hard work and total commitment to meet customers toughest requirements – many a times working together with them.
- It would not have been possible without rigors of intense Research & Development and impeccable Quality management systems to achieve such result. The carefully selected test facilities are, therefore, one of the best available in the world. The comprehensive set of tests, as listed in M Tek Copper Limited Quality Plan encompasses requirements of all latest global specifications related to the product.
- The journey of assuring quality begins right at the receiving stage. Conductor materials constitute over 99.997% pure ETP/ OFC Grade of Copper with Conductivity of IACS 101%– hence rightly deserve the best attention. Spectrometer Metallographic, Oxygen Analyser to maintain < 5 ppm oxygen content, latest PC based Die electric dissipation for Tan -d and torsion tests ensure that only the flawless copper rods are made available for processing. While the first process of Extrusion, Drawing, Round-wire drawing (achieved by special rotating die) delivers perfectly round, rectangular, bus bars, profile and smooth - surface, bright product to the next process of Enamelling, tapping, Extrusion and Copper Fabricated product, it is the unmatched process control at this second stage which produces enamelled wire, Copper Tapped Conductor, Copper Busbars and Copper Fabricated Product with incredibly narrow tolerances of less than ± 1% in size, in insulation covering, corner radius, flatness, and wind ability – against an internationally accepted tolerance.
- This not only consistently gives wire, Copper Tapped Product and copper fabricated product of uniform dimensions, it also helps in improve the designed eventually, size of the electrical engineering, Magnetic field, stray flux, eddy currents, loss generation, temp rise, hot spot, surface oxidation, internal & external cooling, hydraulics, mechanical design, short circuit, noise, transport, electric network, impulse tests, voltage transients, resonance, dielectric design, etc,.
- The most exhaustive tests are conducted on the wire, Tapped Copper Conductor and copper fabricated products when they are coated with enamel/ Poly wrap film during this process. On-line HV testers, capable of detecting each and every pin-hole fault (in case, pops-up on enamelled, Insulated or Tapped Conductor during coating), prevent any bad spool from going to the next stage. M Tek Copper Limited, at this stage, does not merely conduct customer-specified and tests as per International standard, but also performs many special tests, which merely developed by M Tek Copper Limited to reinforce confirmation to customer requirements.
- Tan-delta to determine enamel curing, Megger to determine insulation Tapping strength and HV/ BDV to determine insulation ability to sustain voltage at break down, Heat Shock/ Cut through to determine thermo mechanical strength of insulation, Spectro analysis to determine purity and metallurgy of copper, UTS to determine tensile strength, Conductivity to determine % of Conductivity in IACS, Oxygen Analyser to determine content of Oxygen are some of such tests that are included in M Tek COPPER Quality Plan.
- Finally, the Customer satisfaction survey and valuable feedback from customers form an essential part of M Tek Copper Limited’s routine life. Being an ISO 9001: 2015, ISO 14001:2015 certified company, it strongly believes in what ISO says with regards to Customer satisfaction. M Tek Copper Limited understands and respects the Voice of Customer and acts promptly on any issue related to its product, quality, logistics, technical and innovation – as M Tek Copper Limited is not just a supplier to its customers, it is an associate business partner in their growth.
- **ISO 9001 : 2015**
- **ISO 14001 : 2015**
- **ISO 45001 : 2018**
- **Electrical Research And Devlopment Association**

### News & Events (`news_event.php`)
- **Images Referenced:** `images/news/NE3.JPG`, `images/news/NE1.JPG`, `images/news/NE9.JPG`, `images/news/NE7.JPG`, `images/news/NE8.JPG`, `images/news/NE6.JPG`, `images/news/NE5.JPG`
- **News & Events (6th Feb, 2017)**

### Careers (`career.php`)
- **Send your resume to us**
- **Current Opening**

### Product Inquiry (`inquiry.php`)
- **Inquiry**
- **We would like to work with you, just send us detail Select product Submit Now**

### Contact Us (`contactus.php`)
- **Contact Us**
- **Our Address**
- **Our Branches**
- Email: info@mtek-copper.com Website: www.mtek-copper.com
- **Send Message**

---

## 4. Related Companion Audit Files (Created / Updated in Phase 1)
- [products.md](file:///c:/wamp64/www/mtek/products.md) — Complete photo mapping & technical specifications for all 14 product categories.
- [investor-documents.md](file:///c:/wamp64/www/mtek/investor-documents.md) — Complete 15-category investor link verification & inventory of 160 public investor files.
- [assets-inventory.md](file:///c:/wamp64/www/mtek/assets-inventory.md) — Manifest of all 348 verified public files in `shared-assets/` across the 10 categories.
- [sitemap.md](file:///c:/wamp64/www/mtek/sitemap.md) — Site hierarchy, routes, alternates & excluded paths.
- [broken-links.md](file:///c:/wamp64/www/mtek/broken-links.md) — Complete line-by-line log of all 257 missing/broken local references in `original-website/`.