# Wave 2 Extraction Audit Report (`audit-wave2`)

**Auditor:** `verifier-ext`  
**Scope:** All 8 Wave 2 extraction files (`data/extractions/01-channeling.json` .. `data/extractions/08-modern-lore.json`) cross-checked against `data/catalog/*.json` and `data/index/master-catalog.json`.  
**Verdict:** **PASS** (0 schema errors, 0 warnings, 0 dangling IDs, 16/16 web spot-checks verified, 1 editorial-balance enhancement completed via `@ext-channeling` and re-validated).

---

## 1. Executive Summary & Aggregate Metrics

| Metric | Count | Status |
|---|---:|---|
| Extraction files validated | **8** | PASS |
| Entity dossiers (`entity_dossiers`) | **188** | PASS (100% resolve in domain `seed_entities[]`) |
| Claims (`claims`) | **410** | PASS (all 9 core questions & 10 epistemic categories covered) |
| Cosmology models (`cosmology_models`) | **31** (**165** layers) | PASS (302 `comparable_to` bridge entries) |
| Timeline events (`timeline_events`) | **138** | PASS (all 7 era buckets covered; 100% monotonic `sort_order`) |
| Recursive deep dives (`recursive_deep_dives`) | **47** | PASS (100% Level 5; 130 `newly_discovered_sources`) |
| Total `source_ids` references | **2,145** | PASS (0 missing in domain catalogs or `master-catalog.json`) |
| Unique raw `src-*` cited | **714 / 866** (82.4%) | PASS |
| Unique canonical `src-*` cited (post-alias) | **689 / 839** (82.1%) | PASS (25 merged aliases used across 69 refs) |
| Empty `claim_text` / `detailed_profile` / `citation_reference` | **0** | PASS |
| Unknown / cross-domain `ent-*` ID mismatches | **0** | PASS (all refs verified against 341 catalog `seed_entities[]`) |
| Dangling `clm-*` IDs in hint arrays | **0** | PASS (502/502 `clm-*` hints resolve) |

---

## 2. Per-Domain Extraction & Integrity Breakdown

| Domain | Dossiers | Claims | Cosmo Models | Timeline Events | Deep Dives (Lvl) | Catalog Sources Cited | `agrees_with` Populated | `contradicts` Populated | Hint Format | Timeline `sort_order` Range (Monotonic) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| `01-channeling` | 22 | 54 | 4 | 18 | 6 (all L5) | 76 / 111 | 54 / 54 (100%) | 54 / 54 (100%) | Descriptive text | `-15000000000 .. 2027` (Yes) |
| `02-remote-viewing` | 22 | 50 | 4 | 16 | 6 (all L5) | 89 / 100 | 50 / 50 (100%) | 50 / 50 (100%) | Descriptive text | `-1000000 .. 2050` (Yes) |
| `03-ufo-crashes` | 24 | 52 | 4 | 20 | 6 (all L5) | 101 / 114 | 49 / 52 (94.2%) | 29 / 52 (55.8%) | `clm-ufo-*` IDs | `1897.3 .. 2024.87` (Yes) |
| `04-contact-abduction` | 24 | 48 | 3 | 16 | 6 (all L5) | 82 / 98 | 47 / 48 (97.9%) | 30 / 48 (62.5%) | `clm-ca-*` IDs | `1911 .. 2024.4` (Yes) |
| `05-ancient-myth` | 26 | 52 | 4 | 19 | 6 (all L5) | 103 / 121 | 49 / 52 (94.2%) | 23 / 52 (44.2%) | `clm-am-*` IDs | `-13800000000 .. 10000` (Yes) |
| `06-esotericism` | 24 | 52 | 4 | 17 | 5 (all L5) | 87 / 112 | 52 / 52 (100%) | 52 / 52 (100%) | Descriptive text | `-311040000 .. 2500` (Yes) |
| `07-afterlife-nde` | 22 | 50 | 4 | 16 | 6 (all L5) | 88 / 100 | 49 / 50 (98.0%) | 35 / 50 (70.0%) | `clm-nd-*` IDs | `-1550 .. 2030` (Yes) |
| `08-modern-lore` | 24 | 52 | 4 | 16 | 6 (all L5) | 88 / 110 | 52 / 52 (100%) | 52 / 52 (100%) | Descriptive text | `1928 .. 2036` (Yes) |
| **TOTAL** | **188** | **410** | **31** | **138** | **47** | **714 / 866** | **402 / 410 (98.0%)** | **325 / 410 (79.3%)** | **650 agrees / 391 contradicts** | **8/8 monotonic** |

### Claims by `core_question` (All 9 Covered)
| Core Question | Count |
|---|---:|
| `other-civilizations` | 65 |
| `dimensions-densities` | 61 |
| `civilization-management` | 52 |
| `afterlife` | 47 |
| `human-history` | 43 |
| `purpose-of-life` | 40 |
| `earth-history` | 39 |
| `time-travel-future` | 32 |
| `origin-of-universe` | 31 |

### Claims by `epistemic_category` (All 10 Covered)
| Epistemic Category | Count |
|---|---:|
| `secondary_analysis` | 87 |
| `channeled` | 69 |
| `witness_testimony` | 54 |
| `esoteric_treatise` | 42 |
| `historical_text` | 39 |
| `modern_online_lore` | 34 |
| `government_declassified` | 29 |
| `empirical_parapsychology` | 25 |
| `regression_transcript` | 17 |
| `remote_viewing` | 14 |

### Timeline Events by `era_bucket` (All 7 Covered)
| Era Bucket | Count |
|---|---:|
| `cosmic-origin` | 5 |
| `pre-earth-civilizations` | 5 |
| `lost-earth-epochs` | 14 |
| `ancient-contact` | 6 |
| `historical-esoteric` | 18 |
| `modern-era` | 82 |
| `future-horizon` | 8 |

---

## 3. Automated Validation & Cross-Reference Audit

1. **Validator Run (`node scripts/validate-extractions.mjs`):**
   - Final post-fix run exited with code `0` (`PASS`, 0 errors, 0 warnings).
   - Verified unique IDs across all 8 files (`ent-*` dossiers, `clm-*` claims, `cosmo-*` cosmology models, `tl-*` timeline events, `rh-*` deep dives), required schema fields, enum values, and `source_ids` resolution against `data/index/master-catalog.json` (866 source IDs).
2. **Custom Node Structural Cross-Check (`node -e`):**
   - **Entity ID Resolution:** Every `entity_dossiers[].entity_id`, `entity_dossiers[].related_entity_ids[]`, `claims[].entity_ids[]`, `timeline_events[].entity_ids[]`, and `recursive_deep_dives[].linked_entity_ids[]` resolved 100% within its corresponding domain catalog's `seed_entities[]` (0 unknown IDs, 0 accidental cross-domain ID leaks).
   - **Domain Catalog Source Resolution:** Every `source_id` across all 2,145 references exists in both the owning domain's `data/catalog/<domain>.json` and `data/index/master-catalog.json` (0 missing).
   - **Non-Empty Fields:** 0 empty or whitespace-only values in `claim_text`, `detailed_profile`, or `citation_reference`.
   - **Hint Integrity:** All 502 `clm-*` hint entries across domains `03`, `04`, `05`, and `07` resolve to existing claim IDs (0 dangling references).

---

## 4. Web Spot-Check Verification (16 Claims Across All 8 Domains)

Two high-profile claims, dates, legal citations, or declassified document IDs per domain were independently verified via `search_web`:

| # | Domain | Claim ID | Specific Fact / Citation / Doc ID Checked | Result |
|---:|---|---|---|---|
| 1 | `01-channeling` | `clm-ch-014` | Ra Session 9 (Jan 27, 1981): claimed transfer of Martian souls to Earth ~75,000 years ago via Guardians | **VERIFIED** (exact date, session, and attributed claim) |
| 2 | `01-channeling` | `clm-ch-047` | *Urantia Foundation v. Maaherra*, 114 F.3d 955 (9th Cir. 1997): copyright excludes "creations of divine beings" directly, upheld as human compilation | **VERIFIED** (exact citation, quote, and holding) |
| 3 | `02-remote-viewing` | `clm-rv-001` | Lt. Col. Wayne M. McDonnell, *Analysis and Assessment of Gateway Process*, `CIA-RDP96-00788R001700210016-5` (June 9, 1983) citing Bentov & Monroe Hemi-Sync | **VERIFIED** (exact CIA doc ID, author, date, framing) |
| 4 | `02-remote-viewing` | `clm-rv-015` | Rupert Sheldrake *A New Science of Life* (1981) and *Nature* editor John Maddox's Sept 1981 editorial "A book for burning?" | **VERIFIED** (exact title, author, date, skeptical context) |
| 5 | `03-ufo-crashes` | `clm-ufo-002` | USAF Roswell reports (1995 *Fact Versus Fiction* attributing debris to NYU Project Mogul Flight #4; 1997 *Case Closed* attributing body accounts to 1950s test dummies/accidents) | **VERIFIED** (exact report titles, years, and conclusions) |
| 6 | `03-ufo-crashes` | `clm-ufo-027` | Nov 2004 USS *Nimitz* / *Princeton* "Tic Tac" encounter (Cmdr. David Fravor, Lt. Cmdr. Alex Dietrich) and DoD formal FLIR1 release on April 27, 2020 | **VERIFIED** (exact dates, personnel, neutral skeptical balance) |
| 7 | `04-contact-abduction` | `clm-ca-030` | Sept 16, 1994 Ariel School (Ruwa, Zimbabwe) incident preceded two nights earlier (Sept 14, 1994) by Russian Zenit-2 / Cosmos 2290 rocket-booster reentry | **VERIFIED** (exact dates, booster ID, skeptical priming hypothesis) |
| 8 | `04-contact-abduction` | `clm-ca-040` | Mac Tonnies, *The Cryptoterrestrials* (Anomalist Books, 2010), indigenous hidden-humanoid hypothesis | **VERIFIED** (exact publisher, posthumous year, premise & critique) |
| 9 | `05-ancient-myth` | `clm-am-017` | Plato *Timaeus* 25d & *Critias* (c. 360 BCE): Sais priests telling Solon of Atlantis war 9,000 years earlier, treated by historians as political allegory | **VERIFIED** (exact Stephanus refs, framing, scholarly consensus) |
| 10 | `05-ancient-myth` | `clm-am-026` | *1 Enoch* 6–16: 200 Watchers under Semjaza and Azazel swearing oath on Mount Hermon, teaching metallurgy/cosmetics; Qumran Book of Giants (`4Q530–532`) | **VERIFIED** (exact chapters, names, Qumran siglum) |
| 11 | `06-esotericism` | `clm-es-022` | 1885 SPR Hodgson Report on Blavatsky challenged by Dr. Vernon Harrison's 1986 *JSPR* paper ("J'Accuse") and 1997 monograph | **VERIFIED** (exact dates, journal, balanced non-validation caveat) |
| 12 | `06-esotericism` | `clm-es-025` | Marsilio Ficino's 1471 Latin *Corpus Hermeticum* vs. Isaac Casaubon's 1614 philological redating to early centuries CE | **VERIFIED** (exact years, philological argument, Hanegraaff framing) |
| 13 | `07-afterlife-nde` | `clm-nd-003` | Pim van Lommel et al., *The Lancet* 358(9298):2039–2045 (2001): 344 Dutch cardiac arrest survivors across 10 hospitals, 62 (18%) NDEs, 41 core/deep | **VERIFIED** (exact journal citation and statistics) |
| 14 | `07-afterlife-nde` | `clm-nd-004` | Sam Parnia et al. AWARE study, *Resuscitation* 85(12):1799–1805 (2014): 2,060 cardiac arrest events, 15 hospitals, 140 interviewed survivors, 0 visual ceiling target hits | **VERIFIED** (exact citation, numbers, null target result) |
| 15 | `08-modern-lore` | `clm-ml-002` | Nick Bostrom, "Are You Living in a Computer Simulation?", *The Philosophical Quarterly* 53(211):243–255 (2003): probabilistic three-way trilemma | **VERIFIED** (exact citation, accurate probabilistic framing) |
| 16 | `08-modern-lore` | `clm-ml-021` | Father Pellegrino Ernetti's Chronovisor: debunked Crucifixion photo traced to wooden sculpture by Lorenzo Coullaut Valera (Collevalenza) and modern Latin critique of *Thyestes* | **VERIFIED** (exact sculptor, debunking details, scholarly consensus) |

---

## 5. Editorial Neutrality & Skeptical Counter-Perspective Audit

- **Attribution Discipline:** Automated scan plus manual review confirmed **0 unattributed esoteric, channeled, UAP, remote-viewing, regression, or modern-lore claims** presented as established scientific fact. All speculative or insider narratives use explicit epistemic framing (*"According to Ra..."*, *"asserts"*, *"claims"*, *"purports"*, *"alleges"*).
- **Mainstream Skeptical/Academic Balance (Fix Loop Completed):**
  - Domains `02`–`08` each shipped with robust mainstream skeptical/academic counter-claims out of the box (e.g., Hyman 1995 & Marks/Kammann in `02`; USAF Mogul, AARO Vol. 1, FBI MJ-12 "BOGUS", NASA 2023, Klass/West in `03`; McNally/Clancy 2004–2005, Korff 1995, Sagan/Soter, Zenit-2 in `04`; Holliday 2023, van Beek 1991, Assyriological Sitchin rebuttals in `05`; Casaubon 1614, Hodgson 1885, Hanegraaff/Goodrick-Clarke in `06`; AWARE/AWARE II null targets & neurobiological critiques in `07`; NHHC Eldridge deck-log rebuttal, Chronovisor debunks, *Goode v. Gaia* in `08`).
  - **Initial Gap Identified in `01-channeling`:** The initial extraction of `01-channeling.json` had neutral attribution throughout but only 2 `secondary_analysis` claims (`clm-ch-030` Ashtar Command syncretism; `clm-ch-047` *Urantia* copyright ruling) and lacked dedicated claims representing mainstream psychological, anthropological, and scientific counter-perspectives on channeling itself.
  - **Fix Executed:** Requested a targeted addition from `@ext-channeling` (#53). `@ext-channeling` added `clm-ch-053` (Brown 1997, Hanegraaff 1996, Klimo 1987, Hastings 1991 on patterned dissociation & secularized New Age esotericism) and `clm-ch-054` (mainstream astrophysics, geology, Egyptology, and genetics counter-perspectives vs. Mars 75kya, Maldek, Great Pyramid thought-form, 12-strand DNA, Photon Belt, and unrealized prophetic dates) (#54).
  - **Post-Fix Verification:** Re-ran `node scripts/validate-extractions.mjs` (PASS, 0 errors/warnings) and verified all new `src-ch-*` and `ent-ch-*` IDs resolve cleanly in `data/catalog/01-channeling.json`.

---

## 6. Cross-Domain Bridge Notes for Wave 3 `graph-builder`

Wave 2 provides rich, structured cross-domain signals that `graph-builder` should exploit systematically:

1. **Normalize `source_ids` Through `master-catalog.json`'s `source_id_alias_map` (High-Confidence Co-Citation Bridges):**
   - 25 merged alias `src-*` IDs appear across **69 references** in the extraction files. Resolving them to canonical IDs immediately creates cross-domain edges between claims/dossiers/models that cite the same underlying work under different domain prefixes:
     - `src-ca-vallee-magonia` → `src-ufo-vallee-passport-magonia` (6 refs)
     - `src-rv-bentov-stalking-pendulum` → `src-es-bentov-stalking-wild-pendulum` (5 refs)
     - `src-ml-lawofone-info` → `src-ch-lawofone-info` (5 refs)
     - `src-ml-farsight-death-traps` → `src-rv-farsight-death-traps` (5 refs)
     - `src-ufo-vallee-dimensions` → `src-ca-vallee-dimensions` (4 refs)
     - `src-nd-egyptian-book-of-dead` → `src-am-book-of-the-dead` (4 refs)
     - `src-ufo-weaponized-podcast` → `src-ml-weaponized-podcast` (3 refs)
     - `src-ca-van-tassel-rode` → `src-ch-van-tassel-i-rode` (3 refs)
     - `src-ca-hynek-ufo-experience` → `src-ufo-hynek-ufo-experience` (3 refs)
     - `src-es-hanegraaff-new-age-religion` → `src-ch-hanegraaff-new-age` (3 refs)
     - `src-es-oahspe-new-bible` → `src-ch-oahspe` (3 refs)
     - `src-ml-monroe-far-journeys` → `src-rv-monroe-far-journeys` (3 refs)
     - `src-ml-campbell-my-big-toe-2003` → `src-rv-campbell-my-big-toe` (3 refs)
     - `src-ml-dolan-zabel-after-disclosure-2010` → `src-ufo-dolan-ad-after-disclosure` (3 refs)
     - Plus 11 additional 1–2 ref aliases (`src-ca-goode-blue-avians-litigation`, `src-nd-plato-myth-of-er`, `src-ml-captain-bill-mythi`, `src-ml-yates-giordano-bruno-1964`, `src-ml-hall-secret-teachings-1928`, `src-ch-aetherius-society`, `src-ufo-dolan-youtube`, `src-ml-bramley-gods-of-eden-1989`, `src-ml-r-experiencers`, `src-ml-llresearch-archive`, `src-ml-the-black-vault`).

2. **Handle Dual `agrees_with_hints` / `contradicts_hints` Formats:**
   - **Intra-domain ID format (`03`, `04`, `05`, `07`):** 502 entries are exact `clm-*` IDs (0 dangling). Convert these directly into typed intra-domain `agrees_with` / `contradicts` claim edges. Note that descriptive/uncontested claims in these 4 domains legitimately have empty `contradicts_hints` (e.g., 29/52 empty in `05-ancient-myth`), so cross-domain contradiction edges should also be synthesized via `core_question` + `epistemic_category` pairings (e.g., `secondary_analysis` rebuttals vs. `channeled`/`modern_online_lore` claims).
   - **Descriptive cross-domain text format (`01`, `02`, `06`, `08`):** 539 entries are descriptive strings referencing other domains, traditions, or counter-positions (e.g., `"Hermetic/Logos cosmogony (06-esotericism)"`, `"Materialist physicalism / Big Bang without intentionality"`). Parse explicit domain tags `(0X-...)` and concept phrases to generate cross-domain `agrees_with` / `contradicts` edges.

3. **Canonical Cross-Domain Entity Equivalence Candidates (Exact Name/Alias Matches):**
   - 8 entity pairs share exact normalized names or aliases across two domains and should be linked with `same_as` / `cross_domain_parallel` edges (without deleting domain-scoped IDs):
     - `ent-ufo-jacques-vallee` ↔ `ent-ca-jacques-vallee` (Jacques Vallée)
     - `ent-ch-mythi` ↔ `ent-ml-mythi` (Mythi / Alien from Andromeda)
     - `ent-rv-loosh` ↔ `ent-ml-loosh` (Loosh)
     - `ent-am-archons` ↔ `ent-ml-archons` (Archons / Rulers)
     - `ent-am-shambhala` ↔ `ent-es-shambhala` (Shambhala)
     - `ent-am-hermes-thoth` ↔ `ent-es-hermes-trismegistus` (Hermes Trismegistus / Thrice-Greatest Hermes)
     - `ent-ca-blue-avians` ↔ `ent-ml-blue-avians` (Blue Avians / Sphere Being Alliance)
     - `ent-rv-death-traps-isbe` ↔ `ent-ml-death-traps` (Death Traps / Soul Trap)
   - Additional semantic equivalents to bridge via the **363 `cross_domain_parallels`** dossier annotations and **302 `comparable_to`** cosmology-layer entries include: *Law of One / Ra densities ↔ Theosophical Seven Planes ↔ Steiner Epochs ↔ Monroe Focus Levels ↔ Bardo / Barzakh*, *Council of Nine ↔ Andrija Puharich ↔ SRI/Stargate*, *Bentov Torus ↔ McDonnell Gateway Process*, and *Anunnaki/Watchers ↔ Pleiadian Creator Gods ↔ Hybridization/SSP lore*.

4. **Hub Topology & Timeline Normalization:**
   - Across the 47 Level-5 `recursive_deep_dives`, the strongest cross-domain hub links converge on `08-modern-lore` (referenced by deep dives in all 7 other domains), `06-esotericism`, `05-ancient-myth`, and `01-channeling`.
   - Timeline `sort_order` is strictly monotonic within every file, but spans heterogeneous scales (from `-15,000,000,000` cosmic-origin years to fractional modern years like `2024.87` and future horizons up to `10000`). `graph-builder` should order the unified master timeline primarily by `era_bucket` rank (`cosmic-origin` → `future-horizon`) and secondarily by `sort_order`.
