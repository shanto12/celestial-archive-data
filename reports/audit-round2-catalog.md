# Round 2 Catalog Expansion Audit Report (12-Domain Master Verification)

- **Auditor:** `verifier-r2`
- **Date:** 2026-12-22
- **Scope:**
  - **4 New Domains:**
    - [09-interviews-social.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/09-interviews-social.json) & [09-interviews-social.md](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/09-interviews-social.md)
    - [10-psychedelics-shamanism.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/10-psychedelics-shamanism.json) & [10-psychedelics-shamanism.md](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/10-psychedelics-shamanism.md)
    - [11-megaliths-anomalies.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/11-megaliths-anomalies.json) & [11-megaliths-anomalies.md](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/11-megaliths-anomalies.md)
    - [12-consciousness-physics.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/12-consciousness-physics.json) & [12-consciousness-physics.md](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/12-consciousness-physics.md)
  - **Round 2 Gap-Fill Additions (`*-exp-*`, 306 sources)** across `01-channeling` through `08-modern-lore`.
- **Overall Verdict:** **PASS** — 0 schema errors, 0 hygiene defects, 26/26 web spot-checks verified cleanly, and strong editorial neutrality across all high-controversy topics.

---

## 1. Automated Schema & Referential Integrity (`scripts/validate-catalog.mjs`)

`node scripts/validate-catalog.mjs` passed with **0 errors** across all 12 catalog files:
- **Total Level-2 Subjects:** `99`
- **Total Sources:** `1,628` (`+762` net Round 2 additions: `456` across `09`–`12` + `306` `*-exp-*` gap-fills across `01`–`08`)
- **Total Verified URLs (`url_verified: true`):** `682`
- **Total Seed Entities:** `580`
- **Total Rabbit-Hole Leads:** `202`

### Full 12-Domain Metrics

| Domain | Subjects | Sources | Gap-Fill (`-exp-`) | Verified URLs | Seed Entities | Leads | Missing Caveats | Status |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| `01-channeling` | 9 | 152 | 41 | 55 | 66 | 19 | 0 | PASS |
| `02-remote-viewing` | 8 | 136 | 36 | 43 | 46 | 18 | 0 | PASS |
| `03-ufo-crashes` | 8 | 157 | 43 | 44 | 55 | 18 | 0 | PASS |
| `04-contact-abduction` | 8 | 134 | 36 | 27 | 51 | 17 | 0 | PASS |
| `05-ancient-myth` | 9 | 161 | 40 | 90 | 60 | 19 | 0 | PASS |
| `06-esotericism` | 10 | 149 | 37 | 142 | 57 | 19 | 0 | PASS |
| `07-afterlife-nde` | 8 | 138 | 38 | 42 | 42 | 18 | 0 | PASS |
| `08-modern-lore` | 7 | 145 | 35 | 73 | 52 | 18 | 0 | PASS |
| `09-interviews-social` | 8 | 123 | 0 | 53 | 38 | 14 | 0 | PASS |
| `10-psychedelics-shamanism` | 8 | 108 | 0 | 28 | 35 | 14 | 0 | PASS |
| `11-megaliths-anomalies` | 8 | 115 | 0 | 41 | 40 | 14 | 0 | PASS |
| `12-consciousness-physics` | 8 | 110 | 0 | 44 | 38 | 14 | 0 | PASS |
| **12-Domain Total** | **99** | **1,628** | **306** | **682** | **580** | **202** | **0** | **PASS** |

### Distribution Breakdowns (from `validate-catalog.mjs`)

- **By Priority Tier:** `S`: 553 | `A`: 706 | `B`: 335 | `C`: 34
- **By Epistemic Category:** `secondary_analysis` (524), `witness_testimony` (205), `channeled` (158), `esoteric_treatise` (154), `empirical_parapsychology` (149), `historical_text` (148), `modern_online_lore` (101), `government_declassified` (75), `remote_viewing` (40), `regression_transcript` (34), `archaeological_anomaly` (21), `entheogenic_report` (19).
- **By Source Type:** `book` (815), `paper` (200), `website` (160), `transcript_archive` (95), `book_series` (78), `declassified_doc` (72), `interview` (58), `documentary` (37), `youtube_channel` (37), `podcast` (32), `forum_thread` (23), `social_post` (11), `lecture_series` (10).

### Automated Hygiene Checks (All 1,628 Sources)
- Duplicate `id` across all 12 files: **0**
- `url === null && url_verified === true`: **0**
- `url !== null && url_verified === false`: **0**
- Missing or short (`<10` chars) `controversies_or_caveats`: **0**
- Short (`<60` chars) `summary`: **0**
- Empty `authors_or_channels`: **0**
- Companion `.md` catalog files present for all 12 domains: **12/12**

---

## 2. Factual Spot-Check Verification (`search_web`)

26 distinct Round 2 sources—spanning podcast episode numbers, DOIs, PubMed IDs, U.S. patents, CIA FOIA document numbers, websites, authors, and publication dates across `09`–`12` and `*-exp-*` gap-fills—were independently verified via `search_web`. **26/26 verified cleanly** with zero fabricated URLs, hallucinated episode numbers, or misattributed DOIs.

### `09-interviews-social` (8 spot-checks)

| Source ID | Checked Claim / Episode / Date | Verification Result |
|---|---|---|
| `src-is-jre-2065-grusch` | *Joe Rogan Experience* #2065 — David Grusch (Nov 21, 2023) | **Verified** |
| `src-is-jre-2091-pasulka` | *Joe Rogan Experience* #2091 — Diana Walsh Pasulka (Jan 24, 2024) | **Verified** |
| `src-is-danny-jones-188-pasulka` | *Danny Jones Podcast* #188 — Diana Walsh Pasulka (*"Top Aerospace Scientists Suspect UFOs Are Biblical Time Machines"*) | **Verified** |
| `src-is-danny-jones-248-jorjani` | *Danny Jones Podcast* #248 (*"God, Aliens & the Truth Behind All World Religions"*, July 2024) & #355 — Jason Reza Jorjani | **Verified** |
| `src-is-shawn-ryan-48-65-greer` | *Shawn Ryan Show* #48 & #65 — Dr. Steven Greer | **Verified** |
| `src-is-shawn-ryan-66-herrera` | *Shawn Ryan Show* #66 — Michael Herrera | **Verified** |
| `src-is-shawn-ryan-95-mcmoneagle` | *Shawn Ryan Show* #95 — Joe McMoneagle | **Verified** |
| `src-is-shawn-ryan-165-bledsoe` | *Shawn Ryan Show* #165 — Chris Bledsoe | **Verified** |

### `10-psychedelics-shamanism` (4 spot-checks)

| Source ID | Checked Claim / PMID / DOI | Verification Result |
|---|---|---|
| `src-ps-gallimore-strassman-dmtx-2016` | PMID `27471468` — Gallimore & Strassman (2016), *Frontiers in Pharmacology* (DMTx target-controlled IV infusion model) | **Verified** |
| `src-ps-davis-dmt-entity-survey-2020` | PMID `32342371` — Alan K. Davis et al. (2020), *J. Psychopharmacology* (inhaled DMT entity encounter survey) | **Verified** |
| `src-ps-timmermann-dmt-eeg-fmri-2023` | PMID `36940333` — Christopher Timmermann et al. (2023), *PNAS* (EEG-fMRI study of IV DMT) | **Verified** |
| `src-ps-michael-luke-dmt-other-2021` | DOI `10.3389/fpsyg.2021.720717` — Pascal Michael, David Luke & Oliver Robinson (2021), *Frontiers in Psychology* | **Verified** |

### `11-megaliths-anomalies` (5 spot-checks)

| Source ID | Checked Claim / DOI / Episode | Verification Result |
|---|---|---|
| `src-ma-gunung-padang-2023-retracted` | DOI `10.1002/arp.1912` — Natawidjaja et al. (2023), *Archaeological Prospection*, **retracted March 18, 2024** over unassociated soil radiocarbon samples | **Verified** |
| `src-ma-sakai-nazca-2024-pnas` | DOI `10.1073/pnas.2407652121` — Masato Sakai et al. (Sept 2024), *PNAS*, 303 new figurative Nazca geoglyphs | **Verified** |
| `src-ma-stonehenge-altar-2024` | DOI `10.1038/s41586-024-07652-1` — Anthony J. I. Clarke et al. (Aug 2024), *Nature*, Orcadian Basin (NE Scotland) provenance | **Verified** |
| `src-ma-bergner-seligman-2023-nature` | DOI `10.1038/s41586-022-05687-w` — Bergner & Seligman (Mar 2023), *Nature*, radiolytic H2 outgassing for 1I/'Oumuamua | **Verified** |
| `src-ma-flint-dibble-debate` | *Joe Rogan Experience* #2136 — Flint Dibble & Graham Hancock debate (April 16, 2024) | **Verified** |

### `12-consciousness-physics` (3 spot-checks)

| Source ID | Checked Claim / DOI / Patent | Verification Result |
|---|---|---|
| `src-cp-babcock-superradiance-2024` | DOI `10.1021/acs.jpcb.3c07936` — Nathan S. Babcock, Philip Kurian et al. (2024), *J. Phys. Chem. B*, UV tryptophan superradiance | **Verified** |
| `src-cp-wiest-epothilone-b-2024` | DOI `10.1523/ENEURO.0291-24.2024` — Sana Khan, Michael C. Wiest et al. (2024), *eNeuro*, epothilone B & isoflurane anesthesia | **Verified** |
| `src-cp-pais-navy-patent-2018` & `src-cp-pais-hfgw-patent-2019` | U.S. Patents `US10144532B2` (Dec 2018) & `US10322827B2` (June 2019), Salvatore Cezar Pais / U.S. Navy | **Verified** |

### Gap-Fill (`*-exp-*`) Spot-Checks Across `01`–`08` (6 spot-checks)

| Domain / Source ID | Checked Claim / URL / Identifier | Verification Result |
|---|---|---|
| `01` `src-ch-exp-allies-of-humanity` & `src-ch-exp-wingmakers-archive` | `https://alliesofhumanity.org` (Marshall Vian Summers) & `https://wingmakers.com` (James Mahu / Ancient Arrow Project, 1998–present) | **Verified** |
| `02` `src-rv-exp-cia-scanate-1973` & `src-rv-exp-cia-stargate-overview-1993` | CREST IDs `CIA-RDP96-00791R000100480002-4` & `CIA-RDP96-00789R002800180001-2` | **Verified** |
| `03` `src-ufo-exp-minot-afb-1968` | `https://www.minotb52ufo.com` — Oct 24, 1968 Minot AFB B-52H & missile silo archive | **Verified** |
| `07` `src-nd-exp-nahm-greyson-terminal-lucidity-2009` | PMID `20010032` — Nahm & Greyson (2009), *J. Nerv. Ment. Dis.* | **Verified** |
| `07` `src-nd-exp-mashour-paradoxical-lucidity-2019` | PMID `31229433` — Mashour et al. (2019), *Alzheimer's & Dementia* | **Verified** |
| `08` `src-ml-exp-telepathy-tapes-2024` & `src-ml-exp-scott-mandelker` | `https://thetelepathytapes.com/` (Ky Dickens / Diane Hennacy Powell) & `@TWSMandelker` (Scott Mandelker) | **Verified** |

---

## 3. Editorial Neutrality Audit

All 7 high-sensitivity topics specified for Round 2 review were inspected across summaries, epistemic categories, and `controversies_or_caveats`:

1. **4chan Underwater UAP & EBO Molecular Biologist Reddit Lore (`08-modern-lore`):** `src-ml-exp-4chan-underwater-uap-2023` and `src-ml-exp-ebo-biologist-reddit-2023` are properly tagged `modern_online_lore`, explicitly labeled as anonymous and unverified internet lore with zero physical/documentary evidence, and note expert molecular-biologist critiques / LARP assessments. **PASS.**
2. **The Telepathy Tapes (`08-modern-lore`):** `src-ml-exp-telepathy-tapes-2024` accurately summarizes the podcast's claims while foregrounding critiques from autism researchers, ASHA, ASAT, and *Skeptical Inquirer* (Stuart Vyse) regarding Facilitated Communication / S2C / RPM and ideomotor facilitator cueing. **PASS.**
3. **Gunung Padang 2024 Retraction (`11-megaliths-anomalies`):** `src-ma-gunung-padang-2023-retracted` explicitly flags `[RETRACTED March 18, 2024]` in the title, year, summary, and `CRITICAL CAVEAT`, paired with `src-ma-gunung-padang-retraction-critique` detailing the unassociated soil-infill dates and natural volcanic columnar andesite formation. **PASS.**
4. **Nazca Mummies (`11-megaliths-anomalies`):** `src-ma-maussan-nazca-mummies-2023` is paired with `src-ma-peru-forensic-nazca-2024` (Flavio Estrada / Peru Ministry of Culture), citing UNAM's immediate disclaimer, CT-scan findings of inverted/mismatched animal and looted human bones, and both Maussan's counter-claim and bioarchaeologists' refutation. **PASS.**
5. **DMT Entities (`10-psychedelics-shamanism`):** Entries such as `src-ps-davis-dmt-entity-survey-2020`, `src-ps-gallimore-death-by-astonishment`, `src-ps-luke-otherworlds`, and `src-ps-hopkins-cpcr-website` distinguish subjective phenomenology and psychometric data from ontological claims, noting predictive-processing and mainstream cognitive-science critiques. **PASS.**
6. **Salvatore Pais Navy Patents (`09-interviews-social`, `12-consciousness-physics`):** `src-cp-pais-navy-patent-2018`, `src-cp-pais-hfgw-patent-2019`, and `src-is-toe-salvatore-pais-2022` all explicitly report *The War Zone*'s 2021 FOIA findings showing NAWCAD's $508,000 test failed to detect any anomalous effect, and note that a granted patent does not demonstrate physical operability. **PASS.**
7. **Bosnian Pyramids (`11-megaliths-anomalies`):** `src-ma-osmanagic-bosnian-pyramids` is paired with `src-ma-eaa-bosnian-pyramid-refutation`, noting universal rejection by geologists/archaeologists, the 2006 EAA declaration ("cruel hoax"), and identification of Visočica Hill as a natural flatiron landform. **PASS.**

---

## 4. Cross-Domain Deduplication Notes

Across all 1,628 sources, there are **0 duplicate source IDs**. Automated normalized-title and normalized-URL matching identified **37 shared-title pairs/groups** and **37 shared-URL groups** across domains. Most are intentional cross-domain bridges where a canonical book, paper, podcast, or community is relevant to two distinct analytical lenses (e.g., `08-modern-lore` vs. `09-interviews-social` or `12-consciousness-physics`).

### Notable Round 2 Cross-Domain Overlaps (for Downstream Index / Graph Deduplication)

| Overlap Cluster | Catalog Entries | Recommendation |
|---|---|---|
| **Lex Fridman Episodes** | `08`: `src-ml-lex-122-david-fravor`, `262`, `293`, `308` ↔ `09`: `src-is-lex-122-fravor`, `262`, `293`, `308` | Merge/alias in `scripts/build-index.mjs` or `data/graph/` so each episode maps to one canonical node. |
| **Podcasts & Channels (`03`/`08` ↔ `09`)** | *WEAPONIZED*, *Need to Know*, *Project Camelot*, *ESOTERICA*, *Let's Talk Religion*, *UAP Gerb*, *Metabunk*, *r/experiencers*, *r/lawofone*, *r/escapingprisonplanet* | Keep domain-contextualized catalog entries; deduplicate by normalized URL in master index/graph. |
| **Journalism & Archives (`03` ↔ `09`)** | NYT 2017 AATIP (`src-ufo-nyt-2017-aatip` ↔ `src-is-nyt-aatip-2017`), Grusch Debrief (`src-ufo-debrief-grusch-2023` ↔ `src-is-debrief-grusch-2023`), AFU Sweden (`src-ufo-exp-afu-sweden-archive` ↔ `src-is-afu-sweden-archive`) | Alias in downstream entity/source graph. |
| **Consciousness & Physics Classics (`02`/`06`/`07`/`08`/`10` ↔ `12`)** | Wargo *Time Loops*, Laszlo *Akashic Field*, Kelly *Irreducible Mind*, Hoffman *Case Against Reality*, Chalmers *Reality+*, Wheeler *It from Bit*, Talbot *Holographic Universe*, Tegmark *Our Mathematical Universe*, Seth *Being You*, Knuth et al. 2019 (`10.3390/e21100939`) | Intentional interdisciplinary bridges; unify by canonical work title/DOI during master index build. |
| **DMT ↔ NDE Bridges (`07` ↔ `10`)** | Timmermann et al. 2018 (*DMT Models the Near-Death Experience*) & Martial et al. 2019 (*Neurochemical Models of NDEs*) | Intentional cross-domain bridge; unify by DOI/PMID in master index. |
| **Megaliths ↔ Ancient Myth (`05` ↔ `11`)** | Feder *Frauds, Myths, and Mysteries*, Dunn *Giza Power Plant*, Michell *The View Over Atlantis* | Intentional cross-domain bridge; unify by canonical book title in master index. |
| **Round 2 `-exp-` Bridges (`01`–`08`)** | Jung *Flying Saucers* (`04` ↔ `06`), Kripal *Mutants & Mystics* (`04` ↔ `08`), Pasulka *American Cosmic* (`03` ↔ `08`), Ring *Omega Project* (`04` ↔ `07`), Cannon *Custodians* (`04` ↔ `07`), Kardec *Spirits' Book* (`06` ↔ `07`), CIA Gateway (`02` ↔ `08`), Sacred Texts Archive (`05` ↔ `08`), Allies of Humanity (`01` ↔ `04`) | Retain in respective domain catalogs; normalize/deduplicate when building the unified 12-domain search index and knowledge graph. |

---

## 5. Final Sign-Off

The Round 2 12-domain catalog expansion (**1,628 sources, 580 seed entities, 99 Level-2 subjects, 202 rabbit-hole leads**) passes all schema, hygiene, factual spot-check, and editorial neutrality audits with **0 blocking issues**.
