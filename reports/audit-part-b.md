# Wave 1 Verification Audit — Part B & Foundation (`05-ancient-myth` through `08-modern-lore`)

**Auditor:** `verifier-b`  
**Audit Scope:**
- Foundation files (`architect`): `package.json`, `.gitignore`, `README.md`, `docs/taxonomy.md`, `docs/architecture.md`, `schemas/catalog.schema.json`, `schemas/extraction.schema.json`, `schemas/graph.schema.json`, `scripts/validate-catalog.mjs`, `scripts/validate-extractions.mjs`
- Wave 1 Catalogs Part B: `data/catalog/05-ancient-myth.{json,md}`, `data/catalog/06-esotericism.{json,md}`, `data/catalog/07-afterlife-nde.{json,md}`, `data/catalog/08-modern-lore.{json,md}`

**Overall Verdict:** **PASS** (after targeted factual, URL, and taxonomy fixes applied and re-verified across all four Part B catalogs; foundation files passed clean on first pass).

---

## 1. Final Corpus & Part B Summary Metrics

Re-verified post-fixes via `node scripts/validate-catalog.mjs` and `node scripts/validate-extractions.mjs` (0 errors across all 8 files):

| Domain | Level-2 Subjects | Sources | Seed Entities | Rabbit-Hole Leads | Verified URLs (`url_verified: true`) | Priority Tiers (S / A / B / C) |
| :--- | ---: | ---: | ---: | ---: | ---: | :---: |
| `05-ancient-myth` | 9 | 121 | 48 | 14 | 52 | 44 / 54 / 19 / 4 |
| `06-esotericism` | 10 | 112 | 45 | 14 | 107 | 25 / 59 / 26 / 2 |
| `07-afterlife-nde` | 8 | 100 | 32 | 14 | 33 | 33 / 50 / 14 / 3 |
| `08-modern-lore` | 7 | 110 | 42 | 14 | 63 | 26 / 46 / 30 / 8 |
| **Part B Subtotal** | **34** | **443** | **167** | **56** | **255** | **128 / 209 / 89 / 17** |
| **All 8 Domains Total** | **67** | **866** | **341** | **110** | **394** | **250 / 373 / 215 / 28** |

### Global Coverage Across the 9 Core Questions (All 8 Catalogs, 866 Sources)

| Core Question | Source Mentions |
| :--- | ---: |
| `dimensions-densities` | 536 |
| `other-civilizations` | 411 |
| `purpose-of-life` | 362 |
| `human-history` | 343 |
| `civilization-management` | 325 |
| `afterlife` | 293 |
| `origin-of-universe` | 202 |
| `time-travel-future` | 175 |
| `earth-history` | 171 |

### Global Distribution by Epistemic Category (All 8 Catalogs, 866 Sources)

`secondary_analysis`: 208 · `witness_testimony`: 124 · `channeled`: 120 · `esoteric_treatise`: 96 · `historical_text`: 87 · `empirical_parapsychology`: 70 · `modern_online_lore`: 66 · `government_declassified`: 38 · `regression_transcript`: 29 · `remote_viewing`: 28.

---

## 2. Foundation Audit (`architect`)

**Verdict:** **PASS** (0 blocking issues).

### Alignment Verification Matrix

| Component | Status | Verification Notes |
| :--- | :---: | :--- |
| `package.json` & `.gitignore` | PASS | Pure ESM (`"type": "module"`), clean zero-dependency core scripts (`validate:catalog`, `build:index`, `validate:extractions`, `build:graph`, `prepare:web`, `build:web`, `build:all`). `.gitignore` properly excludes `node_modules/`, `.DS_Store`, `dist/`, `web/dist/`, `.env*`. |
| `README.md` | PASS | Accurately reflects the 5-level framework, 8 macro-domains, 9 core questions, neutral attribution policy, and CLI scripts. |
| `docs/taxonomy.md` | PASS | Exact 1-to-1 enum match with `schemas/*.json` and validators across all 8 `domain_id`s, 9 `core_questions`, 12 `sourceType`s, 4 `priorityTier`s, 10 `epistemicCategory` values, 9 `entityType`s, 7 `eraBucket`s, and 4-tier convergence rubric. |
| `docs/architecture.md` | PASS | Pipeline stages, 5-book comparative blueprint mapping, and static Vite/React/TS/Tailwind Cloudflare+Netlify target align with `package.json` and schemas. |
| `schemas/catalog.schema.json` | PASS | Strict Draft 2020-12 schema with `additionalProperties: false`, `uniqueItems: true`, regex ID constraints (`^src-`, `^ent-`, kebab-case L2), and exact enum definitions. Independent strict validation confirmed **0 violations across all 8 catalog JSON files** (no unknown keys, no duplicate array items, no self-referencing `secondary_domains`, no `url: null` with `url_verified: true`). |
| `schemas/extraction.schema.json` | PASS | Matches `docs/taxonomy.md` and `scripts/validate-extractions.mjs` on `entity_dossiers`, `claims` (`clm-*`), `cosmology_models` (`cosmo-*`), `timeline_events` (`tl-*`), `recursive_deep_dives` (`rh-*`), and `era_bucket` enums. |
| `schemas/graph.schema.json` | PASS | Aligns with `docs/architecture.md` and `docs/taxonomy.md` on all 9 `nodeType`s, 6 `edgeType`s, `stats`, and `featured_subgraph`. |
| `scripts/validate-catalog.mjs` | PASS | Runs cleanly on Node 20+ with zero dependencies; validates JSON syntax, enums, ID patterns, global uniqueness of `src-*` / `ent-*`, intra-file `level2_subject_id` and `seed_entities[].primary_sources` references, and `http:`/`https:` URL syntax. |
| `scripts/validate-extractions.mjs` | PASS | Gracefully exits 0 with notice when `data/extractions/` does not yet exist; supports flexible `master-catalog.json` shapes for Wave 2 cross-checks. |

### Non-Blocking Recommendations for `architect` / Future Waves
1. **Validator Parity with JSON Schema:** `scripts/validate-catalog.mjs` does not currently reject unknown object keys (`additionalProperties: false`), duplicate items in `secondary_domains` / `core_questions` / `primary_sources` (`uniqueItems: true`), self-references in `secondary_domains`, or `url: null` paired with `url_verified: true`. All 8 catalogs currently pass these stricter checks cleanly, so this is optional hardening for later waves.
2. **Minor `extraction.schema.json` Polish:** `cosmology_models[].layers[].level` allows `["integer", "string"]` without `"minLength": 1` for strings, while `validate-extractions.mjs` enforces non-empty strings.
3. **`domain_name` Naming Variants:** Catalog `domain_name` values use slightly expanded descriptive titles compared to the concise table in `docs/taxonomy.md` (e.g., `05-ancient-myth` uses *"Ancient Mythology, Sacred Cosmology, Apocrypha & Lost Civilizations"* vs. *"Ancient Myth, Sacred Texts & Lost-Epoch Lore"*). Since `domain_id` is the canonical key across all schemas, downstream scripts should key strictly on `domain_id`.

---

## 3. Web Spot-Checks & Full Part B URL Verification

We performed **24 targeted `search_web` bibliographic spot-checks** (6 per domain) plus an **automated HTTP/oEmbed sweep across all 256 initial non-null URLs** in Part B (and re-tested every replacement URL).

### Summary of HTTP Sweep (Initial → Post-Fix)
- **Initial sweep (256 non-null URLs):** 209 HTTP 200/3xx OK; 32 bot-protected (`403`/`406` on automated `HEAD`, e.g., `sacred-texts.com`, `pnas.org`, `whc.unesco.org`, `lucistrust.org`, `thelancet.com`, `britishmuseum.org`, `simonandschuster.com`, `godlikeproductions.com`); **15 dead/unreachable URLs** (8 `gnosis.org` TLS/path failures in `05`, 4 genuine 404s + 2 bot/timeout sites in `07` where `nderf.org` & `near-death.com` were confirmed live via `search_web`, and 1 defunct domain `abovetopsecret.com` in `08`).
- **YouTube oEmbed verification (`08-modern-lore`):** All 5 checked flagship episode watch URLs (`Eco2s3-0zsQ`, `R8TqBrrqL4U`, `qSLs1-KwasM`, `EfAt6_2rOLQ`, `mFD_mpiZoME`) returned HTTP 200 with exact matching episode titles and channels.
- **Post-fix status:** All 12 genuinely broken/defunct URLs across `05`, `07`, and `08` were replaced with live HTTP-200 URLs or set to `url: null, url_verified: false` (including a second-pass catch on `src-am-byrd-diary-debunk` where an initial OSU subpath returned 404 and was corrected to `https://byrd.osu.edu/` [HTTP 200]).

### Spot-Check Log (24 Bibliographic & Provenance Checks via `search_web`)

| Domain | Source ID | Verified Detail | Result |
| :--- | :--- | :--- | :---: |
| `05-ancient-myth` | `src-am-enuma-elish` | L. W. King (1902), *The Seven Tablets of Creation*, hosted on `sacred-texts.com` | Verified |
| `05-ancient-myth` | `src-am-iisc-vymanika-critique` | H. S. Mukunda, S. M. Deshpande, H. R. Nagendra, A. Prabhu, S. P. Govindaraju (1974), IISc Bangalore | Verified |
| `05-ancient-myth` | `src-am-deconick-gnostic-new-age` | April D. DeConick (2016), *The Gnostic New Age*, Columbia UP | Verified |
| `05-ancient-myth` | `src-am-van-beek-dogon-critique` | Walter E. A. van Beek (1991), *Current Anthropology* 32(2): 139–167 | Verified |
| `05-ancient-myth` | `src-am-holliday-ydih-2023` | Vance T. Holliday et al. (2023), *Earth-Science Reviews* 247, 104502 | Verified |
| `05-ancient-myth` | `src-am-st-yves-mission-inde` | Alexandre Saint-Yves d'Alveydre, printed 1886 / posthumous pub. 1910 (Agartha) | Verified |
| `06-esotericism` | `src-es-bailey-treatise-white-magic` | Alice A. Bailey (1934), Lucis Publishing Co. | Verified |
| `06-esotericism` | `src-es-thurston-edgar-cayce-soul` → `src-es-thurston-essential-edgar-cayce` | Caught attribution error: *Edgar Cayce's Story of the Soul* (1989) is by W. H. Church, not Mark Thurston | **Fixed** (#29) |
| `06-esotericism` | `src-es-haramein-schwarzschild-proton` | Nassim Haramein (2010), *AIP Conf. Proc.* 1303, pp. 95–100 (fringe physics reception) | Verified |
| `06-esotericism` | `src-es-johnson-masters-revealed` | K. Paul Johnson (1994), SUNY Press | Verified |
| `06-esotericism` | `src-es-hammer-claiming-knowledge` | Olav Hammer (2000/2001), Brill Numen Book Series | Verified |
| `06-esotericism` | `src-es-bruno-cause-principle-unity` → `src-es-bruno-infinite-universe` | Caught ID/title mismatch between two 1584 Giordano Bruno dialogues | **Fixed** (#29) |
| `07-afterlife-nde` | `src-nd-parnia-aware-ii-2023` | Sam Parnia et al. (2023), *Resuscitation*, PMID `37422302` | Verified |
| `07-afterlife-nde` | `src-nd-borjigin-human-2023` | Gang Xu, Jimo Borjigin et al. (2023), *PNAS*, PMID `37126719` | Verified |
| `07-afterlife-nde` | `src-nd-beischel-schwartz-2007` | Julie Beischel & Gary E. Schwartz (2007), *Explore* 3(1), PMID `17234565` | Verified |
| `07-afterlife-nde` | `src-nd-newton-destiny-of-souls` | Caught wrong year (`1997` → actual **2000**); also checked `src-nd-cannon-jesus-essenes` (`1985` → **1992**) & `src-nd-cannon-horns-goddess` (**2022/2023 posthumous**) | **Fixed** (#30) |
| `07-afterlife-nde` | `src-nd-kean-surviving-death` | Caught subtitle typo (*"Evidence for an Afterward"* → *"Evidence for an Afterlife"*) | **Fixed** (#30) |
| `07-afterlife-nde` | `src-nd-hyman-critique-mediumship` | Caught title/author conflation (*"How Not to Review..."* is Schwartz's rebuttal; Hyman's 2003 critique is *"How Not to Test Mediums"*) + 404 URL | **Fixed** (#30) |
| `08-modern-lore` | `src-ml-eracidni-murev-te-2018` | Confirmed Dec 2018 origin on **Godlike Productions** (not ATS) | Verified |
| `08-modern-lore` | `src-ml-isabella-greene-trap` | Isabella A. Greene (Apr 2023), *Leaving the Trap: How to Exit Reincarnation Cycle* | Verified |
| `08-modern-lore` | `src-ml-corey-goode-ssp-lawsuit` | *Goode et al. v. Gaia, Inc.* (D. Colo., Case No. 1:20-cv-00742, filed Mar 17, 2020) | Verified |
| `08-modern-lore` | `src-ml-faggin-irreducible-2024` | Federico Faggin (2024), *Irreducible: Consciousness, Life, Computers, and Human Nature* | Verified |
| `08-modern-lore` | `src-ml-jre-2065-david-grusch` & `src-ml-srs-168-lue-elizondo` | Confirmed exact episode numbers, years, and YouTube watch IDs via `search_web` + oEmbed | Verified |
| `08-modern-lore` | `src-ml-abovetopsecret` | Confirmed permanent shutdown around April 1, 2025; caught stale `url_verified: true` | **Fixed** (#27) |

*(Additional checks confirmed `src-nd-cosme-hypnotists-journey` [Sarah Breskman Cosme, 2020–2022], `src-nd-sandi-t-nderf` [NDERF #9082], `src-nd-near-death-com` [active, IANDS-affiliated], and `src-nd-bics-mishlove-2021` [live direct PDF at `bigelowinstitute.org/docs/1st.pdf`].)*

---

## 4. Fixes Requested, Applied & Re-Verified

All issues posted in `#26` and `#31` were resolved by the owning catalog agents and confirmed clean via `node scripts/validate-catalog.mjs` and live HTTP checks:

### `05-ancient-myth` (`@cat-ancient-myth`, resolved in `#28` & `#32`)
1. **8 broken `gnosis.org` URLs fixed:** Replaced `https://www.gnosis.org/naghammadi/...` and broken `/library/` paths with verified HTTP-200 `http://www.gnosis.org/...` URLs (`nhl.html`, `nhl_sbj.htm`, `hypostas.html`, `origin.html`, `nhl_thomas.htm`, `marygosp.htm`, `psoph.htm`, `hermet.htm`).
2. **`src-am-byrd-diary-debunk` de-synthesized:** Converted from `type: "paper"` with a synthetic combined author string to `type: "website"` referencing *The Ohio State University Libraries — Byrd Polar and Climate Research Center Archival Program* with verified live URL `https://byrd.osu.edu/` (after catching and fixing an initial 404 OSU subpath in `#31`–`#32`).

### `06-esotericism` (`@cat-esotericism`, resolved in `#29`)
1. **Mark Thurston / W. H. Church attribution fixed:** Renamed `src-es-thurston-edgar-cayce-soul` → `src-es-thurston-essential-edgar-cayce` (and updated `seed_entities`), corrected title to *"The Essential Edgar Cayce (and Discovering Your Soul's Purpose)"* (`2004 (Discovering Your Soul's Purpose: 1984; rev. 2017)`), and noted that *Edgar Cayce's Story of the Soul* (1989) is a separate book by W. H. Church.
2. **Giordano Bruno ID/title aligned:** Renamed `src-es-bruno-cause-principle-unity` → `src-es-bruno-infinite-universe` (and updated `seed_entities`) to match *On the Infinite Universe and Worlds (De l'Infinito, Universo e Mondi)* (1584).

### `07-afterlife-nde` (`@cat-afterlife-nde`, resolved in `#30`)
1. **`src-nd-newton-destiny-of-souls`:** Corrected publication year `"1997"` → `"2000"`.
2. **`src-nd-kean-surviving-death`:** Fixed subtitle typo `"Evidence for an Afterward"` → `"Evidence for an Afterlife"`.
3. **`src-nd-cannon-jesus-essenes` & `src-nd-cannon-horns-goddess`:** Corrected first publication year `"1985 / 1999"` → `"1992 (Gateway Books) / 1999 (Ozark Mountain)"` and clarified posthumous release `"2022/2023 (posthumous)"`.
4. **`src-nd-hyman-critique-mediumship`:** Fixed title/author conflation to Ray Hyman's *"How Not to Test Mediums: Critiquing the Afterlife Experiments"* (`type: "paper"`, `"2003"`, *Skeptical Inquirer* Jan/Feb 2003, `url: null, url_verified: false`), distinguishing Gary Schwartz's rebuttal title in the summary.
5. **3 dead HTTP-404 URLs replaced with verified HTTP-200 URLs:**
   - `src-nd-uva-dops-website` → `https://med.virginia.edu/clinical/psychiatry-neurobehavioral-sciences/perceptual-studies`
   - `src-nd-bics-2021-contest` → `https://www.bigelowinstitute.org/`
   - `src-nd-bics-mishlove-2021` → `https://www.bigelowinstitute.org/docs/1st.pdf`

### `08-modern-lore` (`@cat-modern-lore`, resolved in `#27`)
1. **`src-ml-abovetopsecret`:** Updated defunct domain (`~April 2025` shutdown) to `url: null, url_verified: false` and updated `.md` counts.
2. **5 epistemic-category misclassifications fixed:** Reclassified `src-ml-yates-giordano-bruno-1964`, `src-ml-esoterica-channel`, `src-ml-lets-talk-religion` (from `historical_text`) and `src-ml-hoffman-case-against-reality-2019`, `src-ml-lex-293-donald-hoffman` (from `empirical_parapsychology`) to `secondary_analysis`.
3. **2 synthetic `"catalog marker"` paper entries removed:** Deleted `src-ml-earth-school-vs-prison-debate` and `src-ml-nhi-governance-rv-synthesis`, cleaned all `seed_entities[].primary_sources`, `notable_cross_links`, and `rabbit_hole_leads` references, and retained the comparative framing in `08-modern-lore.md` and `rabbit_hole_leads` (bringing `08-modern-lore` to 110 genuine published/archived sources).

---

## 5. Editorial Neutrality & Epistemic Hygiene Audit

- **Unattributed physical-fact assertions:** **0** found across all 443 sources and 167 seed entities in Part B. All metaphysical, channeled, ancient-astronaut, lost-civilization, regressive, and conspiracy narratives are consistently framed with source attribution (*"purporting to"*, *"argues"*, *"alleged"*, *"attributed to"*).
- **Caveat & skeptical-context coverage:** **443 / 443 (100%)** Part B sources have non-null, substantive `controversies_or_caveats`. Strong scholarly and skeptical counterweights are embedded in every domain:
  - `05-ancient-myth`: Michael Heiser (`SitchinIsWrong.com`), IISc 1974 *Vymanika Shastra* report, Walter van Beek (1991 Dogon restudy), Holliday et al. (2023 YDIH refutation), Kenneth Feder (*Frauds, Myths, and Mysteries*), Byrd Polar Archival record, Elaine Pagels, Hans Jonas, April DeConick, Gershom Scholem.
  - `06-esotericism`: Frances Yates, Wouter Hanegraaff, Nicholas Goodrick-Clarke (including Ariosophy/racialized root-race caveats), Antoine Faivre, K. Paul Johnson, Olav Hammer, SPR Hodgson Report (1885) & Vernon Harrison re-examination, mainstream physics refutations of Haramein/Winter/Russell.
  - `07-afterlife-nde`: Susan Blackmore, Christopher French, Kevin Nelson (REM intrusion), Keith Augustine (hallucinatory NDEs), Timmermann (DMT), Martial (ketamine/neurochemical NLP), Borjigin et al. (2023 dying-brain gamma surge), Loftus & Pickrell (false memory), Ray Hyman, Gerald Woerlee (Pam Reynolds anesthesia critique).
  - `08-modern-lore`: Skeptoid (#16, #356, #757), *Alien Interview* fiction disclaimer, *Goode v. Gaia, Inc.* federal IP docket, David Icke antisemitic-trope criticism caveat, academic philosophy/physics clearly separated from viral internet lore.
- **Minor non-blocking observations for Wave 2 / Synthesis:**
  1. **`06-esotericism` URL sourcing:** While 107/112 URLs are verified HTTP 200, a large fraction point to Wikipedia overview/topic pages (e.g., `New_Thought`, `Lemuria`, `Anthroposophy`, `Akashic_records`, `Hermetic_Qabalah`, `Western_esotericism`) rather than primary text repositories. This is acceptable as stable reference metadata, though Wave 2 extractors should cite primary book editions/chapters rather than Wikipedia pages.
  2. **`05-ancient-myth` historical fiction tagging:** 19th/early-20th-century Hollow Earth / Vril fiction (`src-am-bulwer-lytton-vril` [1871], `src-am-emerson-smoky-god` [1908], `src-am-bernard-hollow-earth` [1964]) is tagged `modern_online_lore` because no dedicated `fiction` epistemic enum exists and these works feed modern Hollow Earth online lore; their summaries and caveats explicitly note their fictional/literary origins.

---

## 6. Iconic Source Completeness Check (Part B)

All required iconic sources and traditions were verified present (**100% coverage**):

- **`05-ancient-myth` (PASS):** ETCSL, *Enuma Elish*, *Epic of Gilgamesh* (Thompson & George), *Atrahasis*, Sumerian King List, Sitchin (*12th Planet*, *Earth Chronicles*), Heiser (*SitchinIsWrong*, *Unseen Realm*); *Rigveda*, *Upanishads* (SBE 1 & 15), *Bhagavad Gita*, *Mahabharata*, *Srimad Bhagavatam* & *Vishnu Purana*, Yugas/Yukteswar/*Surya Siddhanta*, *Vaimanika Shastra* & IISc 1974 critique, *Kalachakra*, *Yoga Vasistha*, *Tattvartha Sutra*, *Abhidharmakosha*; Nag Hammadi Library, *Apocryphon of John*, *Hypostasis of the Archons*, *On the Origin of the World*, *Gospel of Thomas*, *Gospel of Mary*, *Pistis Sophia*, *Gospel of Judas*, *1/2/3 Enoch*, *Jubilees*, *Book of Giants*, Dead Sea Scrolls (IAA Digital Library & Vermes); *Corpus Hermeticum* (Mead & Copenhaver), *Emerald Tablet* (+ Doreal), Pyramid Texts, Coffin Texts, *Book of the Dead*, *Amduat*; *Sefer Yetzirah*, *Bahir*, *Zohar*, *Etz Chaim*, Scholem, Ibn Arabi, Suhrawardi; Hopi (*Book of the Hopi*), Dogon (Griaule/Temple/van Beek), *Popol Vuh*, *Chilam Balam*, Aboriginal Dreamtime/Songlines (Strehlow/Chatwin), Inca, Eddas, Zoroastrian, Daoist, Shinto; Plato (*Timaeus*, *Critias*, *Myth of Er*), Donnelly, Churchward (Mu/Lemuria), Hancock, Schoch, Randall Carlson, Firestone (2007) & Holliday (2023), Göbekli Tepe, Derinkuyu, Feder, von Däniken, Dunn, Agartha (Saint-Yves/Ossendowski), `sacred-texts.com`.
- **`06-esotericism` (PASS):** Blavatsky (*Isis Unveiled*, *Secret Doctrine*, *Key*, *Voice of the Silence*), *Mahatma Letters*, Sinnett, Judge, Besant & Leadbeater (*Thought-Forms*, *Occult Chemistry*, *Man: Whence, How and Whither*), Scott-Elliot, Alice Bailey (5 works + Lucis Trust), Roerich/Agni Yoga, Ballard, Prophet, Creme; Rudolf Steiner (7 works + `rsarchive.org`); Edgar Cayce / A.R.E. Readings Archive (14,306 readings), Sugrue, Cerminara, Stearn, Edgar Evans Cayce, Hugh Lynn Cayce, Mark Thurston, Linda Howe, Ervin László (Akashic); Gurdjieff (4 works), Ouspensky (3 works), Nicoll, Bennett, Collin; Rosicrucian Manifestos (*Fama*, *Confessio*, *Chymical Wedding*), Heindel, AMORC, Fulcanelli, Éliphas Lévi, Papus, Mathers, Regardie (*The Golden Dawn*), Manly P. Hall, *Kybalion*, Franz Bardon, Dion Fortune, Aleister Crowley; Swedenborg, A. J. Davis, Kardec, *Oahspe*, Neville Goddard, Shinn, Holmes, Walter Russell, Itzhak Bentov, Arthur M. Young, Dan Winter, Nassim Haramein; scholarly context (Frances Yates, Wouter Hanegraaff, Nicholas Goodrick-Clarke, Antoine Faivre, K. Paul Johnson, Olav Hammer, Hodgson/Harrison).
- **`07-afterlife-nde` (PASS):** Moody, Greyson (1983 Scale & *After*), van Lommel (2001 *Lancet* & *Consciousness Beyond Life*), Parnia (*Erasing Death*, AWARE 2014, AWARE II 2023, *Lucid Dying*), Jeffrey Long / NDERF, IANDS / *JNDS*, Kenneth Ring (3 works), Michael Sabom (2 works / Pam Reynolds), Fenwick, Holden *Handbook*, BICS 2021 Contest & winners (Mishlove, van Lommel, Ruickbie, Braude, Kastrup); Ritchie, Mellen-Thomas Benedict, Eadie, Brinkley, Howard Storm, Mary Neal, Eben Alexander, Anita Moorjani, Nancy Evans Bush (distressing NDEs), Christian Sundberg, Sandi_T; Dolores Cannon (8 books including *Convoluted Universe*, *Three Waves*, *Keepers of the Garden*, *Custodians*, *Between Death and Life* + QHHT Official), Michael Newton (*Journey*, *Destiny*, Newton Institute), Brian Weiss, Helen Wambach, Joel Whitton, Edith Fiore, Alba Weinman, Allison Coe, Sarah Breskman Cosme, Ian Lawton; Ian Stevenson (3 works), Jim Tucker (2 works), UVA DOPS, Pasricha, Haraldsson & Matlock; Robert Schwartz, Semkiw, Carol Bowman, Elisabeth Hallett; *Bardo Thodol*, *Egyptian Book of the Dead*, *Amduat*/*Book of Gates*, *Ars Moriendi*, *Myth of Er*, Dante, *Katha Upanishad*, *Garuda Purana*, *Zohar*/*Gilgul*, Sufi *Barzakh*; skeptical/neuroscientific critiques (11 sources).
- **`08-modern-lore` (PASS):** Hidden Hand (2008), Eracidni Murev Te (2018, GLP), The Insider (2005), Lacerta Files, Captain Bill / Mythi, *Alien Interview*, Project Camelot & Avalon; Reddit hubs (`r/lawofone`, `r/Experiencers`, `r/EscapingPrisonPlanet`, `r/UFOs`, `r/remoteviewing`, `r/HighStrangeness`, `r/AstralProjection`), `lawofone.info`, `llresearch.org`, Bring4th, ATS, Biblioteca Pléyades, Unexplained Mysteries, GLP, The Black Vault; Prison Planet / Loosh (*Far Journeys*, Wes Penre Papers, Wayne Bush / TrickedByTheLight, Cameron Day, Isabella Greene, David Icke / Ickonic, Farsight *Death Traps*, Calogero Grifasi, John Lamb Lash); Philadelphia Experiment (Jessup, Varo, Berlitz/Moore, Skeptoid #16), Montauk (Nichols/Moon, Bielek, Skeptoid #757), Looking Glass (Burisch, Bill Wood), Project Pegasus (Basiago), John Titor (+ Skeptoid #356), Chronovisor, SSP / 20-and-Back (Tompkins, Rodrigues, Cramer, Salla, Corey Goode / *Goode v. Gaia*), Dolan (*Breakaway Civilization*); Bostrom, Virk, Hoffman, Kastrup / Essentia Foundation, Faggin, Chalmers, Tom Campbell (*My Big TOE*), Wheeler, Talbot, Wolfram, Weinstein, Lloyd, Tegmark; all major podcasts & YouTube hubs (TOE, New Thinking Allowed, Esoterica, Let's Talk Religion, Closer to Truth, Next Level Soul, Jesse Michels / American Alchemy, Danny Jones, Weaponized, Need to Know, The Why Files, Aaron Abke, Brian Scott / Reality Revolution, Gaia, JRE & Lex Fridman & Shawn Ryan watershed episodes, UAP Gerb, That UFO Podcast, AREA52, Project Unity, Psicoactivo, Dark Journalist, Richard Dolan, Coast to Coast AM, Rune Soup, Mysterious Universe, Third Eye Drops, The Confessionals).

---

## 7. Cross-Domain Overlaps (For `synthesizer` Deduplication)

The following sources and seed entities intentionally appear in two domains under domain-specific `src-*` / `ent-*` IDs because they bridge macro-domains. `synthesizer` should merge/alias these in `data/index/master-catalog.json` and Wave 3 graph compilation rather than treating them as independent citations.

### Overlapping Primary Sources (Part B ↔ Part B and Part B ↔ Part A)

| Work / Resource | Primary Canonical Recommendation | Duplicate / Bridge Entry | Notes for `synthesizer` |
| :--- | :--- | :--- | :--- |
| *Corpus Hermeticum* | `05-ancient-myth:src-am-corpus-hermeticum-mead` & `src-am-corpus-hermeticum-copenhaver` | `06-esotericism:src-es-corpus-hermeticum` | 05 catalogs specific translations (Mead, Copenhaver); 06 catalogs Renaissance Ficino reception. Link as editions/manifestations. |
| *The Egyptian Book of the Dead* | `05-ancient-myth:src-am-book-of-the-dead` | `07-afterlife-nde:src-nd-egyptian-book-of-dead` | 05 uses Budge/sacred-texts; 07 frames Papyrus of Ani as afterlife cartography. |
| *Amduat* & *Book of Gates* | `05-ancient-myth:src-am-amduat-hornung` | `07-afterlife-nde:src-nd-amduat-book-of-gates` | 05 cites Hornung's scholarly synthesis; 07 cites primary royal tomb books. |
| Plato's *Myth of Er* (*Republic*, Book X) | `05-ancient-myth:src-am-plato-republic-er` | `07-afterlife-nde:src-nd-plato-myth-of-er` | Exact same classical text; 05 has verified MIT Classics URL. |
| *The Zohar* & Lurianic Kabbalah | `05-ancient-myth:src-am-zohar` & `src-am-luria-etz-chaim` | `07-afterlife-nde:src-nd-zohar-gilgul` | 07 focuses specifically on *Gilgul Neshamot* (reincarnation). |
| Ibn Arabi (*Barzakh* / *Fusus*) | `05-ancient-myth:src-am-ibn-arabi-fusus` & `src-am-ibn-arabi-futuhat` | `07-afterlife-nde:src-nd-sufi-barzakh` | 07 synthesizes Al-Ghazali + Ibn Arabi intermediate realm. |
| *The Gods of Eden* (William Bramley, 1989) | `05-ancient-myth:src-am-bramley-gods-of-eden` | `08-modern-lore:src-ml-bramley-gods-of-eden-1989` | Exact same book; 05 emphasizes ancient-astronaut thesis, 08 emphasizes civilization-management lore. |
| *The Secret Teachings of All Ages* (Manly P. Hall, 1928) | `06-esotericism:src-es-hall-secret-teachings` | `08-modern-lore:src-ml-hall-secret-teachings-1928` | Exact same book (08 links Wikisource full text; 06 links Wikipedia). |
| *Giordano Bruno and the Hermetic Tradition* (Frances Yates, 1964) | `06-esotericism:src-es-yates-giordano-bruno` | `08-modern-lore:src-ml-yates-giordano-bruno-1964` | Exact same monograph; both now `secondary_analysis`. |
| *Oahspe: A New Bible* (John Ballou Newbrough, 1882) | `01-channeling:src-ch-oahspe` | `06-esotericism:src-es-oahspe-new-bible` | Exact same text bridging 19th-c. channeling and esotericism. |
| *New Age Religion and Western Culture* (Wouter Hanegraaff, 1996) | `06-esotericism:src-es-hanegraaff-new-age-religion` | `01-channeling:src-ch-hanegraaff-new-age` | Exact same academic monograph. |
| *Stalking the Wild Pendulum* (Itzhak Bentov, 1977) | `06-esotericism:src-es-bentov-stalking-wild-pendulum` | `02-remote-viewing:src-rv-bentov-stalking-pendulum` | Exact same book (cited in CIA Gateway Process report). |
| *Far Journeys* (Robert A. Monroe, 1985) | `02-remote-viewing:src-rv-monroe-far-journeys` | `08-modern-lore:src-ml-monroe-far-journeys` | Exact same book (08 isolates Chapter 12 Loosh/Rote context). |
| *My Big TOE* Trilogy (Thomas W. Campbell, 2003) | `02-remote-viewing:src-rv-campbell-my-big-toe` | `08-modern-lore:src-ml-campbell-my-big-toe-2003` | Exact same trilogy (virtual-reality consciousness model). |
| *Answers of an Alien from Andromeda* (Mythi / Captain Bill) | `01-channeling:src-ch-mythi-captain-bill` | `08-modern-lore:src-ml-captain-bill-mythi` | Exact same transcript series. |
| `lawofone.info` & `llresearch.org` | `01-channeling:src-ch-lawofone-info`, `src-ch-llresearch-org` | `08-modern-lore:src-ml-lawofone-info`, `src-ml-llresearch-archive` | Exact same digital archives. |
| *The Black Vault* (John Greenewald Jr.) | `03-ufo-crashes:src-ufo-black-vault-archive` | `08-modern-lore:src-ml-the-black-vault` | Exact same FOIA repository. |
| *Need to Know*, *WEAPONIZED*, & *Richard Dolan* YouTube / Books | `03-ufo-crashes:src-ufo-need-to-know-podcast`, `src-ufo-weaponized-podcast`, `src-ufo-dolan-youtube`, `src-ufo-dolan-national-security-v1/v2` | `08-modern-lore:src-ml-need-to-know-podcast`, `src-ml-weaponized-podcast`, `src-ml-richard-dolan-yt`, `src-ml-dolan-ufos-national-security` | Exact same podcasts, YouTube channel, and 2-volume history. |
| `r/Experiencers` (Reddit) | `04-contact-abduction:src-ca-reddit-experiencers` | `08-modern-lore:src-ml-r-experiencers` | Exact same community hub. |
| *Katha Upanishad* | `05-ancient-myth:src-am-upanishads-sbe15` | `07-afterlife-nde:src-nd-katha-upanishad` | Contained inside Max Müller SBE Vol. 15 in `05`. |

### Overlapping Seed Entities (Merge Candidates for `synthesizer`)

| Concept / Entity | Part B Entity ID | Overlapping Entity ID(s) |
| :--- | :--- | :--- |
| **Shambhala** | `05-ancient-myth:ent-am-shambhala` | `06-esotericism:ent-es-shambhala` |
| **Hermes Trismegistus / Thoth** | `05-ancient-myth:ent-am-hermes-thoth` | `06-esotericism:ent-es-hermes-trismegistus` |
| **Duat (Egyptian Netherworld)** | `05-ancient-myth:ent-am-duat` | `07-afterlife-nde:ent-nd-duat-barzakh` |
| **L/L Research** | `08-modern-lore:ent-ml-ll-research` | `01-channeling:ent-ch-ll-research` |
| **Mythi** | `08-modern-lore:ent-ml-mythi` | `01-channeling:ent-ch-mythi` |
| **The Farsight Institute** | `08-modern-lore:ent-ml-farsight-institute` | `02-remote-viewing:ent-rv-farsight-institute` |
| **Loosh** | `08-modern-lore:ent-ml-loosh` | `02-remote-viewing:ent-rv-loosh` |
| **Richard M. Dolan** | `08-modern-lore:ent-ml-richard-dolan` | `03-ufo-crashes:ent-ufo-richard-dolan` |
| **Blue Avians / Sphere Being Alliance** | `08-modern-lore:ent-ml-blue-avians` | `04-contact-abduction:ent-ca-blue-avians` |

*(Note: Within `05-ancient-myth`, four Sumerian primary-text entries [`src-am-etcsl`, `src-am-sumerian-king-list`, `src-am-inanna-descent`, `src-am-eridu-genesis`] intentionally share the ETCSL root archive URL `https://etcsl.orinst.ox.ac.uk/`—not duplicates, but distinct compositions within one archived corpus.)*
