# Wave 1 Master Index & Corpus Summary Report

- **Compiler:** `synthesizer` (`scripts/build-wave1-index.mjs`, pure Node ESM, zero dependencies, deterministic)
- **Validation:** `node scripts/validate-catalog.mjs` (**PASS — 0 errors** across all 8 domain catalogs) & `node scripts/validate-extractions.mjs` (**PASS**)
- **Compiled Master Index Artifacts:**
  - [master-catalog.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/index/master-catalog.json)
  - [entity-seed-graph.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/index/entity-seed-graph.json)
  - [topic-hierarchy.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/index/topic-hierarchy.json)
  - [rabbit-holes.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/index/rabbit-holes.json)
- **Prior Verification Audits Incorporated:**
  - [audit-part-a.md](file:///Users/shantomathew/Documents/Projects/Books/channeling/reports/audit-part-a.md) (`01-channeling` – `04-contact-abduction`: **PASS**)
  - [audit-part-b.md](file:///Users/shantomathew/Documents/Projects/Books/channeling/reports/audit-part-b.md) (Foundation + `05-ancient-myth` – `08-modern-lore`: **PASS**)

---

## 1. Executive Headline Metrics

| Dimension | Raw Wave 1 Count | Deduplicated / Compiled Count | Merged / Reduced | Notes |
| :--- | ---: | ---: | ---: | :--- |
| **L1 Macro-Domains** | 8 | 8 | — | Complete orthogonal 8-domain taxonomy |
| **L2 Subject Areas** | 67 | 67 | — | 7–10 traditions/subject clusters per domain |
| **L3 Primary Sources (`src-*`)** | **866** | **839** | **27** | 27 exact cross-domain work duplicates merged across 27 groups; 100% original IDs preserved in `source_id_alias_map` |
| **L3 S-Tier Anchors** | 250 | **238** | 12 | Highest tier (`S > A > B > C`) retained on every merge |
| **L3 Verified URLs (`url_verified: true`)** | 394 | **383** | 11 | Non-Wikipedia primary/full-text verified URLs preferred when both records have verified URLs |
| **L4 Seed Entities (`ent-*`)** | **341** | **317** | **24** | 24 cross-domain entity merges; 97 canonical entities span ≥ 2 domains across source mentions |
| **L5 Rabbit-Hole Leads (`rh-w1-*`)** | **110** | **98** | **12** | 6 multi-origin clusters + 92 single-origin leads ranked by cross-domain connectivity |

---

## 2. Exact Corpus Metrics Tables (Raw vs. Deduplicated)

### 2.1 By Macro-Domain (`L1`)

| Domain ID | L2 Subjects | Raw Sources | Dedup Primary Sources | Secondary Links Incoming | Raw Verified URLs | Dedup Verified URLs | Dedup Tiers (S / A / B / C) | Raw Seed Entities | Raw Rabbit Holes |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :---: | ---: | ---: |
| `01-channeling` | 9 | 111 | 110 | 116 | 46 | 47 | 26 / 40 / 41 / 3 | 54 | 14 |
| `02-remote-viewing` | 8 | 100 | 99 | 43 | 31 | 32 | 23 / 36 / 37 / 3 | 34 | 13 |
| `03-ufo-crashes` | 8 | 114 | 109 | 87 | 37 | 33 | 39 / 45 / 21 / 4 | 45 | 14 |
| `04-contact-abduction` | 8 | 98 | 94 | 88 | 25 | 25 | 31 / 40 / 22 / 1 | 41 | 13 |
| `05-ancient-myth` | 9 | 121 | 121 | 139 | 52 | 52 | 44 / 54 / 19 / 4 | 48 | 14 |
| `06-esotericism` | 10 | 112 | 110 | 205 | 107 | 105 | 24 / 58 / 26 / 2 | 45 | 14 |
| `07-afterlife-nde` | 8 | 100 | 98 | 127 | 33 | 32 | 31 / 50 / 14 / 3 | 32 | 14 |
| `08-modern-lore` | 7 | 110 | 98 | 274 | 63 | 57 | 20 / 42 / 29 / 7 | 42 | 14 |
| **TOTAL** | **67** | **866** | **839** | **1,079** | **394** | **383** | **238 / 365 / 209 / 27** | **341** | **110** |

*(Note: `01-channeling` and `02-remote-viewing` gain +1 verified URL each after deduplication because `src-ch-oahspe`, `src-ch-hanegraaff-new-age`, and `src-rv-campbell-my-big-toe` inherited verified URLs from their merged counterparts in `06-esotericism` and `08-modern-lore`.)*

### 2.2 By Source Type

| Source Type | Raw Count | Deduplicated Count | Delta |
| :--- | ---: | ---: | ---: |
| `book` | 481 | 467 | -14 |
| `website` | 102 | 99 | -3 |
| `transcript_archive` | 62 | 59 | -3 |
| `paper` | 54 | 54 | 0 |
| `book_series` | 51 | 50 | -1 |
| `declassified_doc` | 37 | 35 | -2 |
| `podcast` | 24 | 22 | -2 |
| `youtube_channel` | 23 | 22 | -1 |
| `documentary` | 16 | 15 | -1 |
| `forum_thread` | 8 | 8 | 0 |
| `lecture_series` | 7 | 7 | 0 |
| `social_post` | 1 | 1 | 0 |
| **TOTAL** | **866** | **839** | **-27** |

### 2.3 By Priority Tier

| Priority Tier | Raw Count | Deduplicated Count | Share of Unique Corpus |
| :---: | ---: | ---: | ---: |
| **S** | 250 | 238 | 28.4% |
| **A** | 373 | 365 | 43.5% |
| **B** | 215 | 209 | 24.9% |
| **C** | 28 | 27 | 3.2% |
| **TOTAL** | **866** | **839** | **100.0%** |

### 2.4 By Epistemic Category

| Epistemic Category | Raw Count | Deduplicated Count | Delta |
| :--- | ---: | ---: | ---: |
| `secondary_analysis` | 208 | 200 | -8 |
| `witness_testimony` | 124 | 120 | -4 |
| `channeled` | 120 | 115 | -5 |
| `esoteric_treatise` | 96 | 93 | -3 |
| `historical_text` | 87 | 85 | -2 |
| `empirical_parapsychology` | 70 | 70 | 0 |
| `modern_online_lore` | 66 | 63 | -3 |
| `government_declassified` | 38 | 37 | -1 |
| `regression_transcript` | 29 | 29 | 0 |
| `remote_viewing` | 28 | 27 | -1 |
| **TOTAL** | **866** | **839** | **-27** |

### 2.5 By Core Question (Raw vs. Deduplicated) & 8×9 Domain Coverage Matrix

| Core Question | Raw Mentions | Dedup Mentions | `01` | `02` | `03` | `04` | `05` | `06` | `07` | `08` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `dimensions-densities` | 536 | **524** | 90 | 89 | 19 | 53 | 65 | 84 | 72 | 52 |
| `other-civilizations` | 411 | **393** | 44 | 21 | 107 | 93 | 40 | 17 | 13 | 58 |
| `purpose-of-life` | 362 | **353** | 84 | 24 | 4 | 39 | 39 | 74 | 60 | 29 |
| `human-history` | 343 | **334** | 40 | 8 | 68 | 38 | 68 | 52 | 17 | 43 |
| `civilization-management` | 325 | **311** | 34 | 33 | 90 | 38 | 22 | 32 | 3 | 59 |
| `afterlife` | 293 | **281** | 41 | 16 | 1 | 21 | 44 | 35 | 94 | 29 |
| `origin-of-universe` | 202 | **196** | 28 | 13 | 5 | 4 | 61 | 46 | 13 | 26 |
| `time-travel-future` | 175 | **174** | 35 | 35 | 4 | 9 | 24 | 17 | 12 | 38 |
| `earth-history` | 171 | **168** | 34 | 9 | 5 | 10 | 58 | 24 | 6 | 22 |

---

## 3. Deduplication & Portal-Root Protection Audit

### 3.1 Verified Source Merges (27 Cross-Domain Groups; 0 Intra-Domain Collisions)

Every exact duplicate work across domains was merged into a single canonical record preserving highest tier (`S > A > B > C`), verified primary URL, unioned `secondary_domains`, `core_questions`, `key_concepts`, `notable_cross_links`, and full `alias_ids[]` + `source_id_alias_map`:

| Canonical ID | Canonical Domain | Tier | Aliased ID(s) | Work / Resource |
| :--- | :--- | :---: | :--- | :--- |
| `src-ch-hanegraaff-new-age` | `01-channeling` | S | `src-es-hanegraaff-new-age-religion` | *New Age Religion and Western Culture* (Wouter J. Hanegraaff, 1996) |
| `src-ch-lawofone-info` | `01-channeling` | S | `src-ml-lawofone-info` | `lawofone.info` — Searchable Ra Contact Database |
| `src-ch-llresearch-org` | `01-channeling` | S | `src-ml-llresearch-archive` | L/L Research Official Archive (`llresearch.org`) |
| `src-ch-mythi-captain-bill` | `01-channeling` | B | `src-ml-captain-bill-mythi` | *Answers of an Alien from Andromeda* (Mythi / Captain Bill) |
| `src-ch-oahspe` | `01-channeling` | A | `src-es-oahspe-new-bible` | *Oahspe: A New Bible* (John Ballou Newbrough, 1882) |
| `src-ch-van-tassel-i-rode` | `01-channeling` | S | `src-ca-van-tassel-rode` | *I Rode a Flying Saucer* (George Van Tassel, 1952) |
| `src-rv-campbell-my-big-toe` | `02-remote-viewing` | S | `src-ml-campbell-my-big-toe-2003` | *My Big TOE* Trilogy (Thomas W. Campbell, 2003) |
| `src-rv-farsight-death-traps` | `02-remote-viewing` | A | `src-ml-farsight-death-traps` | *The Death Traps* Remote Viewing Project (Farsight Institute) |
| `src-rv-monroe-far-journeys` | `02-remote-viewing` | S | `src-ml-monroe-far-journeys` | *Far Journeys* (Robert A. Monroe, 1985) |
| `src-ufo-black-vault-archive` | `03-ufo-crashes` | S | `src-ml-the-black-vault` | The Black Vault Document Archive (John Greenewald Jr.) |
| `src-ufo-dolan-ad-after-disclosure` | `03-ufo-crashes` | B | `src-ml-dolan-zabel-after-disclosure-2010` | *A.D. After Disclosure* (Richard M. Dolan & Bryce Zabel) |
| `src-ufo-hynek-ufo-experience` | `03-ufo-crashes` | S | `src-ca-hynek-ufo-experience` | *The UFO Experience: A Scientific Inquiry* (J. Allen Hynek, 1972) |
| `src-ufo-vallee-passport-magonia` | `03-ufo-crashes` | S | `src-ca-vallee-magonia` | *Passport to Magonia* (Jacques Vallée, 1969) |
| `src-ca-king-aetherius` | `04-contact-abduction` | S | `src-ch-aetherius-society` | The Aetherius Society Official Archive (`aetherius.org`) |
| `src-ca-mufon-archive` | `04-contact-abduction` | S | `src-ufo-mufon-database` | MUFON Case Management System & Reporting Archive |
| `src-ca-reddit-experiencers` | `04-contact-abduction` | A | `src-ml-r-experiencers` | `r/Experiencers` (Reddit Community) |
| `src-ca-vallee-dimensions` | `04-contact-abduction` | S | `src-ufo-vallee-dimensions` | *Dimensions: A Casebook of Alien Contact* (Jacques Vallée, 1988) |
| `src-am-book-of-the-dead` | `05-ancient-myth` | S | `src-nd-egyptian-book-of-dead` | *The Egyptian Book of the Dead: Papyrus of Ani* |
| `src-am-bramley-gods-of-eden` | `05-ancient-myth` | A | `src-ml-bramley-gods-of-eden-1989` | *The Gods of Eden* (William Bramley, 1989) |
| `src-am-plato-republic-er` | `05-ancient-myth` | S | `src-nd-plato-myth-of-er` | Plato's *Republic, Book X — The Myth of Er* |
| `src-es-bentov-stalking-wild-pendulum` | `06-esotericism` | S | `src-rv-bentov-stalking-pendulum` | *Stalking the Wild Pendulum* (Itzhak Bentov, 1977) |
| `src-es-hall-secret-teachings` | `06-esotericism` | S | `src-ml-hall-secret-teachings-1928` | *The Secret Teachings of All Ages* (Manly P. Hall, 1928; Wikisource URL retained) |
| `src-es-yates-giordano-bruno` | `06-esotericism` | S | `src-ml-yates-giordano-bruno-1964` | *Giordano Bruno and the Hermetic Tradition* (Frances A. Yates, 1964) |
| `src-ml-corey-goode-ssp-lawsuit` | `08-modern-lore` | A | `src-ca-goode-blue-avians-litigation` | *Goode v. Gaia, Inc.* Federal Litigation Record (D. Colo.) |
| `src-ml-need-to-know-podcast` | `08-modern-lore` | A | `src-ufo-need-to-know-podcast` | *Need to Know* Podcast (Ross Coulthart & Bryce Zabel) |
| `src-ml-richard-dolan-yt` | `08-modern-lore` | A | `src-ufo-dolan-youtube` | *Richard Dolan Intelligent Disclosure* (YouTube Channel) |
| `src-ml-weaponized-podcast` | `08-modern-lore` | A | `src-ufo-weaponized-podcast` | *WEAPONIZED* Podcast (Jeremy Corbell & George Knapp) |

### 3.2 False-Merge Prevention Verification
- **Portal root URLs safely preserved as distinct works:** `sacred-texts.com` (23 distinct texts), `etcsl.orinst.ox.ac.uk` (4 distinct Sumerian compositions), `llresearch.org` (3 distinct entries: archive, *The Ra Contact* 2018 book series, Q'uo/Hatonn/Latwii collection), `aetherius.org` (3 distinct entries: website archive, *The Twelve Blessings*, *The Nine Freedoms*), `bigelowinstitute.org` (2 distinct entries: contest & Mishlove 1st-prize essay), `aaro.mil` (2 distinct entries: Historical Record Vol. I & KONA BLUE).
- **Distinct editions / scope boundaries safely preserved:** CIA FOIA STARGATE Collection vs. UFO Special Collection; Dolan's Vol. 1 & Vol. 2 vs. combined series entry; *Corpus Hermeticum* Mead (1906) & Copenhaver (1992) translations vs. Ficino Renaissance reception; *Amduat* Hornung monograph vs. primary royal tomb books; *Upanishads* SBE Vol. 15 vs. standalone *Katha Upanishad*; *Mu* vs. *Lemuria* seed entities; *Duat* vs. *Alam al-Mithal*.
- **Determinism verified:** Two consecutive executions of `node scripts/build-wave1-index.mjs` produced byte-for-byte identical SHA-256 checksums across all 4 `data/index/*.json` files.

---

## 4. Top 25 Cross-Domain Seed Entities

Seed entities (`341 raw -> 317 canonical`, `24 merged` cross-domain identities) ranked by `cross_domain_score` (distinct domains mentioning the entity across seed declarations and all 839 canonical sources), then `raw_mentions`:

| Rank | Canonical Entity | Canonical ID | Type | Cross-Domain Score | Raw Mentions | Domains Spanned |
| ---: | :--- | :--- | :--- | ---: | ---: | :--- |
| 1 | **Ra** | `ent-ch-ra` | `channeled_entity` | **5** | 40 | `01`, `02`, `06`, `07`, `08` |
| 2 | **Atlantis** *(merged: 2)* | `ent-am-atlantis` | `historical_civilization` | **5** | 27 | `01`, `02`, `05`, `06`, `07` |
| 3 | **Anunnaki** | `ent-am-anunnaki` | `mythological_being` | **4** | 12 | `01`, `04`, `05`, `08` |
| 4 | **Lemuria** | `ent-es-lemuria` | `historical_civilization` | **4** | 12 | `01`, `05`, `06`, `07` |
| 5 | **Sophia (Pistis Sophia)** | `ent-am-sophia` | `mythological_being` | **4** | 10 | `01`, `05`, `06`, `08` |
| 6 | **Galactic Federation of Light** | `ent-ch-galactic-federation` | `organization` | **4** | 8 | `01`, `02`, `04`, `08` |
| 7 | **Jacques Vallée** *(merged: 2)* | `ent-ufo-jacques-vallee` | `researcher_or_channel` | **3** | 25 | `03`, `04`, `08` |
| 8 | **Star Gate Project** | `ent-rv-stargate-project` | `organization` | **3** | 22 | `02`, `03`, `08` |
| 9 | **Edgar Cayce** | `ent-es-edgar-cayce` | `researcher_or_channel` | **3** | 16 | `01`, `06`, `07` |
| 10 | **Archons** *(merged: 2)* | `ent-am-archons` | `mythological_being` | **3** | 15 | `04`, `05`, `08` |
| 11 | **Harold E. Puthoff** *(merged: 2)* | `ent-rv-hal-puthoff` | `researcher_or_channel` | **3** | 15 | `02`, `03`, `08` |
| 12 | **Michael Newton** | `ent-nd-michael-newton` | `researcher_or_channel` | **3** | 15 | `05`, `06`, `07` |
| 13 | **Ultraterrestrial / Interdimensional Hypothesis** *(merged: 2)* | `ent-ufo-ultraterrestrial-hypothesis` | `mechanism_or_concept` | **3** | 13 | `03`, `04`, `08` |
| 14 | **Seth** | `ent-ch-seth` | `channeled_entity` | **3** | 11 | `01`, `06`, `08` |
| 15 | **Richard M. Dolan** *(merged: 2)* | `ent-ufo-richard-dolan` | `researcher_or_channel` | **3** | 10 | `03`, `04`, `08` |
| 16 | **Enki (Ea)** | `ent-am-enki` | `mythological_being` | **3** | 9 | `01`, `05`, `08` |
| 17 | **Hemi-Sync / Gateway Process** | `ent-rv-hemi-sync` | `mechanism_or_concept` | **3** | 7 | `02`, `06`, `08` |
| 18 | **Area 51 / S-4** | `ent-ufo-area-51-s4` | `location` | **3** | 7 | `03`, `04`, `08` |
| 19 | **Loosh** *(merged: 2)* | `ent-rv-loosh` | `mechanism_or_concept` | **3** | 6 | `02`, `06`, `08` |
| 20 | **Zecharia Sitchin** | `ent-am-zecharia-sitchin` | `researcher_or_channel` | **3** | 6 | `01`, `04`, `05` |
| 21 | **Breakaway Civilization** | `ent-ml-breakaway-civilization` | `organization` | **3** | 6 | `03`, `04`, `08` |
| 22 | **The Custodians** | `ent-ml-custodians` | `nhi_species` | **3** | 4 | `05`, `07`, `08` |
| 23 | **Dolores Cannon** | `ent-nd-dolores-cannon` | `researcher_or_channel` | **2** | 18 | `07`, `08` |
| 24 | **Roswell / Corona, New Mexico** | `ent-ufo-roswell-nm` | `location` | **2** | 18 | `03`, `08` |
| 25 | **The Pleiadians** *(merged: 2)* | `ent-ch-pleiadians` | `nhi_species` | **2** | 17 | `01`, `04` |

**Entity Type Breakdown (341 raw → 317 canonical):** `researcher_or_channel`: 116 · `organization`: 52 · `mechanism_or_concept`: 41 · `channeled_entity`: 33 · `location`: 21 · `mythological_being`: 19 · `realm_or_density`: 16 · `nhi_species`: 15 · `historical_civilization`: 4.

---

## 5. S-Tier Anchor Highlights by Domain (238 Total)

- **`01-channeling` (26 S-tier):** `src-ch-llresearch-org` (*L/L Research Official Archive*), `src-ch-lawofone-info` (`lawofone.info`), `src-ch-hanegraaff-new-age` (*New Age Religion and Western Culture*), `src-ch-van-tassel-i-rode` (*I Rode a Flying Saucer*), `src-ch-cassiopaea-transcripts-org` (*Cassiopaea Transcripts Archive*), `src-ch-urantia-book` (*The Urantia Book*), `src-ch-acim-1976` (*A Course in Miracles*), `src-ch-bashar-org` (*Bashar Communications*).
- **`02-remote-viewing` (23 S-tier):** `src-rv-campbell-my-big-toe` (*My Big TOE* Trilogy), `src-rv-monroe-far-journeys` (*Far Journeys*), `src-rv-cia-gateway-1983` (*Analysis and Assessment of Gateway Process*), `src-rv-cia-mars-1984` (*Mars Exploration, May 22, 1984*), `src-rv-cia-foia-reading-room` (*CIA FOIA STARGATE Collection*), `src-rv-air-evaluation-1995` (*AIR 1995 Remote Viewing Evaluation*).
- **`03-ufo-crashes` (39 S-tier):** `src-ufo-vallee-passport-magonia` (*Passport to Magonia*), `src-ufo-black-vault-archive` (*The Black Vault*), `src-ufo-hynek-ufo-experience` (*The UFO Experience*), `src-ufo-aaro-historical-vol1-2024` (*AARO Historical Record Vol. I*), `src-ufo-aawsap-dirds-38` (*AAWSAP 38 DIRDs*), `src-ufo-debrief-grusch-2023` (*The Debrief* Grusch report), `src-ufo-pasulka-american-cosmic` (*American Cosmic*).
- **`04-contact-abduction` (31 S-tier):** `src-ca-vallee-dimensions` (*Dimensions*), `src-ca-king-aetherius` (*Aetherius Society Archive*), `src-ca-mufon-archive` (*MUFON Case Management System*), `src-ca-lomas-cryptoterrestrial-2024` (*The Cryptoterrestrial Hypothesis*), `src-ca-free-beyond-ufos` (*Beyond UFOs*, FREE/CCRI), `src-ca-clancy-abducted` (*Abducted*), `src-ca-archives-impossible` (*Rice University Archives of the Impossible*).
- **`05-ancient-myth` (44 S-tier):** `src-am-plato-republic-er` (*Republic Book X — Myth of Er*), `src-am-book-of-the-dead` (*Egyptian Book of the Dead / Papyrus of Ani*), `src-am-sacred-texts-archive` (`sacred-texts.com`), `src-am-1-enoch` (*1 Enoch*), `src-am-apocryphon-of-john` (*Apocryphon of John*), `src-am-gnosis-nhl` (*Nag Hammadi Library*), `src-am-etcsl` (*ETCSL*).
- **`06-esotericism` (24 S-tier):** `src-es-bentov-stalking-wild-pendulum` (*Stalking the Wild Pendulum*), `src-es-hall-secret-teachings` (*The Secret Teachings of All Ages*), `src-es-yates-giordano-bruno` (*Giordano Bruno and the Hermetic Tradition*), `src-es-blavatsky-secret-doctrine` (*The Secret Doctrine*), `src-es-cayce-are-readings-archive` (*Edgar Cayce A.R.E. Readings Database*), `src-es-gurdjieff-beelzebubs-tales` (*Beelzebub's Tales*).
- **`07-afterlife-nde` (31 S-tier):** `src-nd-cannon-convoluted-universe` (*The Convoluted Universe* Series), `src-nd-moody-life-after-life` (*Life After Life*), `src-nd-bardo-thodol` (*Tibetan Book of the Dead*), `src-nd-bics-2021-contest` & `src-nd-bics-mishlove-2021` (*BICS 2021 Contest & 1st Prize Essay*), `src-nd-kelly-irreducible-mind` (*Irreducible Mind*), `src-nd-borjigin-human-2023` (PNAS dying-brain gamma surge).
- **`08-modern-lore` (20 S-tier):** `src-ml-jesse-michels` (*American Alchemy*), `src-ml-new-thinking-allowed` (*New Thinking Allowed*), `src-ml-closer-to-truth` (*Closer to Truth*), `src-ml-esoterica-channel` (*Esoterica*), `src-ml-theories-of-everything` (*Theories of Everything*), `src-ml-bostrom-simulation-2003` (*Simulation Argument*), `src-ml-hoffman-case-against-reality-2019` (*The Case Against Reality*).

---

## 6. Verification & Editorial Hygiene Summary

- **Schema & Referential Integrity:** `node scripts/validate-catalog.mjs` passed with **0 errors** across all 8 catalog JSON files (866 sources, 341 seed entities, 67 Level-2 subjects). Independent JSON Schema Draft 2020-12 audit confirmed **0 unknown keys**, **0 duplicate array items**, **0 self-referencing `secondary_domains`**, and **0 `url: null` with `url_verified: true`**.
- **Factual & URL Audits (`audit-part-a.md` & `audit-part-b.md`):**
  - Over 60 independent bibliographic `search_web` spot-checks plus a full HTTP/oEmbed URL sweep on Part B resolved all flagged factual/URL discrepancies prior to Wave 1 synthesis (Paul Selig trilogy split, Mary Ennis May 2026 update, Paul H. Smith RVIS vs. Glenn Wheaton HRVG fix, McKnight 1999 date, 8 `gnosis.org` URLs, OSU Byrd Polar Center fix, Mark Thurston / W. H. Church attribution, Giordano Bruno dialogue ID/title alignment, Newton/Cannon/Kean/Hyman fixes, 3 dead Part-B 404s replaced, `abovetopsecret.com` shutdown marked `null`, 5 `08-modern-lore` epistemic reclassifications, 2 synthetic marker entries removed).
- **Neutrality & Caveat Coverage:** **100% (839/839)** canonical sources include substantive `controversies_or_caveats` and neutral source-attributed framing with zero unattributed assertions of unverified claims as physical fact.

---

## 7. Top 15 Recursive Rabbit-Hole Leads (Ranked by Cross-Domain Connectivity)

From `110` raw domain leads compiled into `98` grouped clusters (`data/index/rabbit-holes.json`):

| Rank | Cluster ID | Score | Linked Domains | Origin Domains (Leads) | Linked Entities | Thematic Bridge |
| ---: | :--- | ---: | :---: | :---: | ---: | :--- |
| 1 | `rh-w1-gurdjieff-s-food-for-the-moon-robert-monro` | **118** | 4 (`02`, `05`, `06`, `08`) | 4 (5) | 8 | Gurdjieff's "Food for the Moon" → Robert Monroe's "Loosh" → Gnostic Archons & Modern Prison-Planet Lore |
| 2 | `rh-w1-thomas-campbell-s-larger-consciousness-sys` | **91** | 4 (`02`, `06`, `07`, `08`) | 3 (3) | 5 | Thomas Campbell's Larger Consciousness System, Analytic Idealism & Conscious Realism vs. Digital Simulation Theory |
| 3 | `rh-w1-ashtar-command-1952-project-world-evacuati` | **88** | 4 (`01`, `04`, `05`, `06`) | 2 (4) | 4 | Revelatory Cosmographies (*Oahspe* 1882 → *Urantia* 1955 → *Keys of Enoch* 1973) & Ashtar Command → Galactic Federation |
| 4 | `rh-w1-pleiadian-lyran-dna-seeding-vs-anunnaki-ze` | **62** | 2 (`01`, `05`) | 2 (2) | 6 | Pleiadian/Lyran "DNA Seeding" vs. Anunnaki Primary Cuneiform Lexicons & Sitchin's 1976 Reinterpretation |
| 5 | `rh-w1-from-1950s-space-brothers-to-2020s-starsee` | **60** | 4 (`01`, `04`, `07`, `08`) | 1 (1) | 6 | From 1950s Space Brothers to 2020s Starseeds, Volunteer Waves & Exopolitics |
| 6 | `rh-w1-itzhak-bentov-s-torus-model-declassified-1` | **57** | 2 (`02`, `06`) | 2 (2) | 3 | Itzhak Bentov's Torus Model → 1983 CIA Gateway Process Report & Missing Page 25 Mythology |
| 7 | `rh-w1-post-mortem-ascent-maps-egyptian-duat-myth` | **52** | 2 (`05`, `07`) | 2 (2) | 1 | Post-Mortem Ascent Maps: Egyptian Duat, Myth of Er, Inanna's Gates, Kabbalistic Gilgul & Hindu Pretakalpa |
| 8 | `rh-w1-the-great-pyramid-in-channeled-corpora-ra` | **46** | 3 (`01`, `05`, `06`) | 1 (1) | 4 | The Great Pyramid in Channeled Corpora (Ra, Keys of Enoch, Cayce, Matías De Stefano) |
| 9 | `rh-w1-tracing-is-be-lineage-from-scientology-to` | **46** | 3 (`02`, `03`, `08`) | 1 (1) | 4 | Tracing "IS-BE" Lineage from Scientology to *Alien Interview* (2008) to Farsight *Death Traps* |
| 10 | `rh-w1-channeling-remote-viewing-disinformation-n` | **44** | 3 (`01`, `02`, `08`) | 1 (1) | 3 | Channeling & Remote Viewing Signal-Noise Models: Analytical Overlay (AOL) vs. Instrument Distortion |
| 11 | `rh-w1-chris-bledsoe-marian-apparitions-intellige` | **44** | 3 (`03`, `04`, `06`) | 1 (1) | 3 | Chris Bledsoe, Marian Apparitions & Intelligence-Community Interest |
| 12 | `rh-w1-convergence-of-ancient-mars-1-million-b-c` | **44** | 3 (`01`, `02`, `05`) | 1 (1) | 3 | Convergence of 1984 CIA *Mars Exploration* RV Transcript with Channeling & Ancient Myth |
| 13 | `rh-w1-edgar-cayce-s-poseidia-tuaoi-stone-giza-ha` | **44** | 3 (`01`, `05`, `06`) | 1 (1) | 3 | Edgar Cayce's Poseidia / Tuaoi Stone → Giza Hall of Records Expeditions & Law of One |
| 14 | `rh-w1-hermetic-emerald-tablet-vs-doreal-s-1939-e` | **44** | 3 (`05`, `06`, `07`) | 1 (1) | 3 | Classical Hermetic *Emerald Tablet* vs. M. Doreal's 1939 *Emerald Tablets of Thoth* |
| 15 | `rh-w1-cognitive-boundary-between-analytical-over` | **42** | 3 (`01`, `02`, `08`) | 1 (1) | 2 | Cognitive Boundary Between Analytical Overlay (AOL) and Channeled Narrative Elaboration |

---

## 8. Wave 2 / Wave 3 Integration Notes

- **Canonical ID Resolution:** Downstream Wave 2 extractors (`data/extractions/*.json`) and Wave 3 graph compilation (`scripts/build-knowledge-graph.mjs`) can resolve any domain-local `src-*` or `ent-*` ID cleanly via `master-catalog.json#source_id_alias_map` (866 → 839) and `entity-seed-graph.json#entity_id_alias_map` (341 → 317).
- **Validator Compatibility:** `master-catalog.json` includes `sources[].id` (canonical IDs) AND top-level `source_ids[]` (all 866 original IDs), ensuring `scripts/validate-extractions.mjs` validates both canonical and domain-local citations cleanly with zero friction.
