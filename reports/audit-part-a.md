# Wave 1 Catalog Audit Report — Part A (`01-channeling` through `04-contact-abduction`)

- **Auditor:** `verifier-a`
- **Date:** 2026-12-22
- **Scope:**
  - [01-channeling.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/01-channeling.json) & [01-channeling.md](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/01-channeling.md)
  - [02-remote-viewing.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/02-remote-viewing.json) & [02-remote-viewing.md](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/02-remote-viewing.md)
  - [03-ufo-crashes.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/03-ufo-crashes.json) & [03-ufo-crashes.md](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/03-ufo-crashes.md)
  - [04-contact-abduction.json](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/04-contact-abduction.json) & [04-contact-abduction.md](file:///Users/shantomathew/Documents/Projects/Books/channeling/data/catalog/04-contact-abduction.md)
- **Overall Verdict:** **PASS (all identified factual issues resolved and re-validated cleanly)**

---

## 1. Automated Schema & Referential Integrity (`scripts/validate-catalog.mjs`)

`node scripts/validate-catalog.mjs` passed with **0 errors** both before and after cataloger fixes (full 8-file suite: 868 sources, 341 seed entities, 67 Level-2 subjects).

### Part A Summary Counts

| Domain | Level-2 Subjects | Sources | Verified URLs (`url_verified: true`) | Seed Entities | Rabbit-Hole Leads | Missing `controversies_or_caveats` | Status |
|---|---:|---:|---:|---:|---:|---:|---|
| `01-channeling` | 9 | 111 | 46 | 54 | 14 | 0 | PASS (2 fixes applied) |
| `02-remote-viewing` | 8 | 100 | 31 | 34 | 13 | 0 | PASS (2 fixes applied) |
| `03-ufo-crashes` | 8 | 114 | 37 | 45 | 14 | 0 | PASS (clean on first pass) |
| `04-contact-abduction` | 8 | 98 | 25 | 41 | 13 | 0 | PASS (clean on first pass) |
| **Part A Total** | **33** | **423** | **139** | **174** | **54** | **0** | **PASS** |

Additional automated hygiene checks across all 423 Part A sources:
- `url === null && url_verified === true`: **0**
- `url !== null && url_verified === false`: **0**
- Invalid or self-referencing `secondary_domains`: **0**
- Empty `authors_or_channels` or short (<60 char) summaries: **0**
- Non-year `year_or_span` strings: **0**

---

## 2. Factual Spot-Check Verification (`search_web`)

Over 36 distinct URLs, DOIs, CIA FOIA document numbers, books, authors, publication years, and 2023–2026 entries were independently verified via `search_web` (zero fabricated URLs or hallucinated books detected).

### `01-channeling` (9 spot-checks)

| Source ID | Checked Claim / URL | Verification Result |
|---|---|---|
| `src-ch-cassiopaea-transcripts-org` | `https://cassiopaeatranscripts.org` — Laura Knight-Jadczyk / 1994–present | **Verified** |
| `src-ch-kryon-gaia-effect` | *The Gaia Effect* (2013), Monika Muranyi / Kryon, `https://www.monikamuranyi.com` | **Verified** |
| `src-ch-elias-forum` / `src-ch-elias-web` | `https://eliasforum.org` & `https://eliasweb.org`, Mary Ennis / Elias | **Verified** — noted Mary Ennis's passing (May 27, 2026); **fixed** by `@cat-channeling` |
| `src-ch-mythi-captain-bill` | *Answers of an Alien from Andromeda* (Mythi / Captain Bill / Atlanticobr, 2010–2011) | **Verified** |
| `src-ch-prism-of-lyra` | *The Prism of Lyra* (1989), Lyssa Royal & Keith Priest, `https://www.lyssaroyal.net` | **Verified** |
| `src-ch-klimo-channeling` & `src-ch-brown-channeling-zone` | Jon Klimo (1987) & Michael F. Brown (1997) | **Verified** |
| `src-ch-matias-de-stefano`, `src-ch-course-of-love`, `src-ch-magenta-pixie` | `matiasdestefano.org`, `acourseoflove.org` (Mari Perron), `magentapixie.com` | **Verified** |
| `src-ch-seth-early-sessions`, `src-ch-way-toward-health`, `src-ch-bashar-first-contact-doc`, `src-ch-keys-of-enoch` | *The Early Sessions* (1997–2002), *The Way Toward Health* (1997), *First Contact* (2016, dir. Darryl Anka, narr. James Woods), *Keys of Enoch* (1973 copyright / 1977 pub.) | **Verified** |
| `src-ch-paul-selig-guides` | `https://paulselig.com` — originally titled "The Guides Trilogy (*I Am the Word*, *The Book of Mastery*, *The Book of Truth*)" (`2010-2017`) | **Error caught & fixed** — conflated two separate trilogies (see Section 3) |

### `02-remote-viewing` (10 spot-checks)

| Source ID | Checked Claim / URL | Verification Result |
|---|---|---|
| `src-rv-cia-mars-1984` | `CIA-RDP96-00788R001900760001-9` — *Mars Exploration, May 22, 1984* | **Verified** |
| `src-rv-cia-gateway-1983` & `src-rv-gateway-page-25-recovery` | `CIA-RDP96-00788R001700210016-5` (Wayne McDonnell, 1983) + Vice recovery of missing Page 25 (April 8, 2021, Thobey Campion) | **Verified** |
| `src-rv-air-evaluation-1995` | `CIA-RDP96-00791R000200180006-4` — AIR 1995 evaluation (Mumford, Rose, Goslin; Utts & Hyman panel) | **Verified** |
| `src-rv-crv-manual-1985`, `src-rv-crv-three-year-1983`, `src-rv-dia-sun-streak-overview`, `src-rv-cia-spatial-barriers-pk` | CIA IDs `00788R001000400001-7`, `00787R000300140001-5`, `00789R002100240001-2`, `00792R000300390001-2` | **Verified** (all 4 IDs match exact titles/contents) |
| `src-rv-sun-streak-annual-1986`, `src-rv-gondola-wish-history`, `src-rv-center-lane-sri-transfer` | CIA IDs `00788R001000010001-0`, `00788R001100370005-6`, `00788R001800170001-5` | **Verified** (all 3 IDs match exact titles/contents) |
| `src-rv-targ-puthoff-nature-1974` & `src-rv-puthoff-targ-ieee-1976` | DOIs `10.1038/251602a0` (*Nature*, 1974) & `10.1109/PROC.1976.10113` (*Proc. IEEE*, 1976) | **Verified** |
| `src-rv-bem-feeling-future-2011`, `src-rv-ritchie-wiseman-french-2012`, `src-rv-cardena-am-psych-2018` | DOIs `10.1037/a0021524`, `10.1371/journal.pone.0033423`, `10.1037/amp0000236` | **Verified** |
| `src-rv-eight-martinis`, `src-rv-ffg-site`, `src-rv-applied-precog-site`, `src-rv-technicalintuition-stuart` | Live domains `eightmartinis.com`, `ffgrv.com`, `appliedprecog.com`, `technicalintuition.com` | **Verified** |
| `src-rv-wiseman-milton-rv-critique` | Wiseman & Milton (1998/1999), *Journal of Parapsychology* 62(4) | **Verified** |
| `src-rv-rviewer-rvis` & `src-rv-mcknight-cosmic-journeys` | `https://rviewer.com` attributed to Glenn Wheaton/HRVG; *Cosmic Journeys* dated `2003` | **Errors caught & fixed** (see Section 3) |

### `03-ufo-crashes` (10 spot-checks, including 2023–2026 entries)

| Source ID | Checked Claim / URL | Verification Result |
|---|---|---|
| `src-ufo-debrief-grusch-2023` | June 5, 2023 *The Debrief* article + Dec 11, 2026 editor's note removing "Jonathan Grey" passages | **Verified** |
| `src-ufo-age-of-disclosure-2025` | *The Age of Disclosure* (Dan Farah, SXSW premiere March 9, 2025, 34 insiders) | **Verified** |
| `src-ufo-jake-barber-skywatcher-2025` | Jake Barber NewsNation exclusive (Jan 18, 2025, Ross Coulthart) & Skywatcher | **Verified** |
| `src-ufo-immaculate-constellation-brown` | Matthew Brown *Immaculate Constellation* & *WEAPONIZED* Episodes #74–#76 (Apr–May 2025) | **Verified** |
| `src-ufo-gallaudet-beneath-surface` | Tim Gallaudet, Sol Foundation White Paper Vol. 1 No. 1 (Mar 2024), `thesolfoundation.org/publication/beneath-the-surface-...` | **Verified** |
| `src-ufo-karl-nell-salt-2024` | Col. Karl Nell keynote at SALT iConnections New York (May 21, 2024) | **Verified** |
| `src-ufo-lacatski-inside-covert-2023`, `src-ufo-powell-scientist-explains-2024`, `src-ufo-vallee-forbidden-science` | Lacatski/Kelleher/Knapp (2023), Robert Powell (Apr 2024), Vallée *Forbidden Science* Vol. 6 (Jan 2025) | **Verified** |
| `src-ufo-usaf-roswell-1995`, `src-ufo-usaf-roswell-1997`, `src-ufo-odni-uaptf-2021` | DTIC `ADA326148.pdf` (1995), `AFD-101027-030.pdf` (1997), DNI `Prelimary-Assessment-UAP-20210625.pdf` (2021, incl. DNI's literal `Prelimary` filename) | **Verified** |
| `src-ufo-project-blue-book-nara`, `src-ufo-condon-report-1968` | `archives.gov/research/military/air-force/ufos.html`, `ncas.org` (NCAS internet edition of Condon Report) | **Verified** |
| `src-ufo-nolan-vallee-materials-2022`, `src-ufo-ohare-2006-hilkevitch`, `src-ufo-dolan-ad-after-disclosure` | Nolan/Vallée/Jiang/Lemke (*Progress in Aerospace Sciences*, 2022), Jon Hilkevitch *Chicago Tribune* (Jan 1, 2007), Dolan & Zabel 2012 New Page Books edition | **Verified** |

### `04-contact-abduction` (9 spot-checks, including 2023–2025 entries)

| Source ID | Checked Claim / URL | Verification Result |
|---|---|---|
| `src-ca-lomas-cryptoterrestrial-2024` | Lomas, Case & Masters (2024), *Philosophy and Cosmology* Vol. 33, DOI `10.29202/phil-cosm/33/3` | **Verified** |
| `src-ca-mcnally-clancy-2005` | McNally & Clancy (2005), *Transcultural Psychiatry*, `https://pubmed.ncbi.nlm.nih.gov/15881271/` | **Verified** |
| `src-ca-evans-wentz-fairy-faith` | W. Y. Evans-Wentz (1911), `https://www.gutenberg.org/ebooks/34853` | **Verified** |
| `src-ca-bledsoe-ufo-of-god` | Chris Bledsoe, *UFO of God* (2023), `https://www.ufoofgod.com/` | **Verified** |
| `src-ca-manhattan-abduction-doc` & `src-ca-hopkins-witnessed` | Netflix *The Manhattan Alien Abduction* (2024, Linda Napolitano / Carol Rainey) & Budd Hopkins *Witnessed* (1996) | **Verified** |
| `src-ca-goode-blue-avians-litigation` | *Goode v. Gaia, Inc.* (D. Colo. 1:20-cv-00742, 2020–2025 dismissals/appeals) | **Verified** |
| `src-ca-strieber-them` & `src-ca-dolan-alien-agendas` | Whitley Strieber *Them* (Mar 2023); Richard M. Dolan *The Alien Agendas* (2020, `richarddolanpress.com`) | **Verified** |
| `src-ca-archives-impossible`, `src-ca-ccri-greater-reality`, `src-ca-burkes-contact-underground` | `impossiblearchives.rice.edu`, `agreaterreality.com`, `contactunderground.org` | **Verified** |
| `src-ca-fry-white-sands`, `src-ca-meier-futureofmankind`, `src-ca-walton-site`, `src-ca-jacobs-walking`, `src-ca-harvey-ufo-religions`, `src-ca-siragusa-cosmic` | `danielfry.com`, `futureofmankind.co.uk`, `travis-walton.com`, `davidmichaeljacobs.com`, James R. Lewis (2003), Victorino del Pozzo | **Verified** |

---

## 3. Factual Issues Found & Fixes Applied

Four genuine issues were flagged directly to owning catalogers (`#22`) and resolved cleanly (`#23`, `#24`):

1. **`01-channeling` — `src-ch-paul-selig-guides` (fixed by `@cat-channeling` in `#24`):**
   - *Issue:* Title and summary grouped *I Am the Word* (2010), *The Book of Mastery* (2016), and *The Book of Truth* (2017) as a single "Guides Trilogy" (`2010-2017`), conflating two separate trilogies.
   - *Fix verified:* Updated title, span (`2010-2018`), and summary to accurately distinguish Selig's first trilogy (*I Am the Word* [2010], *The Book of Love and Creation* [2012], *The Book of Knowing and Worth* [2013]) from *The Mastery Trilogy* (*The Book of Mastery* [2016], *The Book of Truth* [2017], *The Book of Freedom* [2018]).
2. **`01-channeling` — `src-ch-elias-forum`, `src-ch-elias-web`, `ent-ch-elias` (fixed by `@cat-channeling` in `#24`):**
   - *Issue:* Listed Mary Ennis's Elias channeling as `1995-present` without noting her passing in May 2026.
   - *Fix verified:* Updated spans and descriptions to distinguish active sessions (`1995-2026` until Mary Ennis's passing on May 27, 2026) from the ongoing archives.
3. **`02-remote-viewing` — `src-rv-rviewer-rvis` (fixed by `@cat-remote-viewing` in `#23`):**
   - *Issue:* Conflated two separate organizations and founders by listing `["Glenn Wheaton", "Paul H. Smith"]` and attributing Hawaii Remote Viewers' Guild (HRVG) methodology to `https://rviewer.com` (Remote Viewing Instructional Services, RVIS).
   - *Fix verified:* Removed Glenn Wheaton and HRVG references; updated `authors_or_channels`, `year_or_span` (`1997-present`), `summary`, `key_concepts`, and `notable_cross_links` to accurately reflect Paul H. Smith's CRV training school (RVIS, est. 1997).
4. **`02-remote-viewing` — `src-rv-mcknight-cosmic-journeys` (fixed by `@cat-remote-viewing` in `#23`):**
   - *Issue:* Listed `year_or_span: "2003"` instead of original 1999 Hampton Roads publication.
   - *Fix verified:* Updated `year_or_span` to `"1999 (reprint 2003)"`.

### Non-Blocking Minor Notes
- `04-contact-abduction`: Source ID `src-ca-harvey-ufo-religions` refers to *The Encyclopedic Sourcebook of UFO Religions* (2003), correctly edited by `James R. Lewis (editor)`. The `harvey` slug is a cosmetic ID quirk only; all metadata and summary fields are accurate, so renaming the ID was not requested to avoid downstream churn.
- `01-channeling`: `src-ch-ra-material-book-1` through `book-3` list `1982` (matching early Donning copyright years; note Book I also had a 1981 L/L limited printing and 1984 commercial Whitford/Donning reprint, and Book III was commercially released in 1984). Acceptable as-is; `synthesizer` can note edition history in dossiers if desired.
- `01-channeling` and `03-ufo-crashes` reuse canonical organization root URLs across multiple books/reports published by the same organization (e.g., `llresearch.org` 3x, `aetherius.org` 3x, `aaro.mil` 2x, `galileo.harvard.edu` 2x). Valid per schema, though worth noting if deduplicating by URL alone.

---

## 4. Editorial Neutrality & Skeptical Context Audit

All 423 Part A sources include populated `controversies_or_caveats` fields (0 nulls) and consistently employ source-attributed language ("According to Ra...", "alleges", "claims", "purportedly", "documents"). Automated red-flag scans across all `summary`, `controversies_or_caveats`, and `seed_entities[].brief_description` fields returned **zero** instances of unverified claims presented as objective physical fact.

- **`01-channeling`:** Pairs primary channeled texts with academic/ethnographic studies (Klimo, Hastings, Brown, Hanegraaff) and consistently notes failed predictions (e.g., 2011–2013 harvest, Ashtar evacuation dates), copyright disputes (*Urantia Foundation v. Maaherra*, *ACIM* ruling), and commercialization/cult critiques (e.g., Ramtha, Crimson Circle).
- **`02-remote-viewing`:** Explicitly flags common online misattributions (Ingo Swann vs. Pat Price on Jupiter's 1973 rings; Pat Price's private Project 8200 folder vs. official CIA analysis; FOIA archival hosting ≠ agency endorsement) and pairs SRI/IONS/PEAR claims with major skeptical audits (1995 AIR report / Ray Hyman, Marks & Kammann, James Randi, Wiseman & Milton, Ritchie/Wiseman/French 2012).
- **`03-ufo-crashes`:** Pairs alleged crash retrievals and whistleblowers alongside official explanations (USAF 1995/1997 Roswell reports, Blue Book, Condon, ODNI, NASA 2023, AARO Vol. I 2024) and skeptical critiques (Menzel, Klass, Korff, Pflock, Mick West/Metabunk, Skeptoid, plus Douglas Dean Johnson / Keith Basterfield critiques of *Trinity* and *The Debrief*'s Dec 2026 editor's note).
- **`04-contact-abduction`:** Balances contactee/abduction narratives and experiential surveys (FREE, Mack, Hopkins, Jacobs) with Harvard cognitive psychology and sleep-paralysis research (Clancy 2005, McNally & Clancy 2005), skeptical investigations (Sheaffer, Korff, Klass, Sagan), and explicit documentation of hoaxes/disputes (Billy Meier photo forensics, Linda Napolitano/Carol Rainey controversy, *Goode v. Gaia* federal litigation).

---

## 5. Iconic-Source Completeness Audit

All required iconic sources across Domains `01`–`04` are present and substantively cataloged:

- **`01-channeling` (PASS — 16/16):** Law of One / Ra, Q’uo (note curly apostrophe `Q’uo`), Seth, Bashar, Abraham-Hicks, Kryon, Pleiadians (Marciniak & Clow), Cassiopaea, Urantia, ACIM, Mythi / Captain Bill, Ramtha, Michael Teachings, Lyssa Royal, `lawofone.info`, `llresearch.org`.
- **`02-remote-viewing` (PASS — 16/16):** CIA Stargate/FOIA, SRI (Targ/Puthoff), Ingo Swann, Pat Price, McMoneagle, Lyn Buchanan, Paul H. Smith, Farsight/Courtney Brown, Monroe Institute / Gateway Process (1983 report + recovered page 25), Tom Campbell, Dean Radin, PEAR, Sheldrake, CIA Mars 1984 session, IRVA, *Eight Martinis*.
- **`03-ufo-crashes` (PASS — 28/28):** Roswell, Magenta 1933, Trinity 1945, Aztec, Cape Girardeau, Kingman, Kecksburg, Shag Harbour, Varginha, Project Blue Book, Condon, AAWSAP/AATIP, UAPTF, AARO, Congressional hearings (2022–2024), Grusch, Lazar, Elizondo, Corso, MJ-12, Wilson-Davis memo, Vallée, Dolan, Kean, Coulthart, Pasulka, Nolan, The Black Vault.
- **`04-contact-abduction` (PASS — 22/22):** Adamski, Meier, Collier, Mack, Hopkins, Jacobs, Karla Turner, Strieber, Hill, Walton, Pascagoula, Allagash, Ariel School, Westall, Villas Boas, Bledsoe, CE-5/FREE, Keel, Mac Tonnies, Masters, NHI typologies, skeptical critiques (Clancy, McNally, Sheaffer).

---

## 6. Cross-Domain Overlaps for `synthesizer` Deduplication

Below are all verified source and seed-entity overlaps involving Part A domains (`01`–`04`) across the complete 8-domain catalog (`01`–`08`), so `synthesizer` can merge or canonicalize IDs cleanly in the master index and knowledge graph.

### A. Duplicate / Overlapping Sources (Exact URL or Work Match)

| Work / Resource | Part A Source ID(s) | Overlapping Domain Source ID(s) | Suggested Canonical Home |
|---|---|---|---|
| *I Rode a Flying Saucer* (George Van Tassel, 1952) | `01-channeling:src-ch-van-tassel-i-rode` | `04-contact-abduction:src-ca-van-tassel-rode` | `04-contact-abduction` (or keep `01` for Ashtar channeling aspect; merge metadata) |
| The Aetherius Society (`aetherius.org`) | `01-channeling:src-ch-aetherius-society` | `04-contact-abduction:src-ca-king-aetherius` | `01-channeling` (keep *Twelve Blessings* & *Nine Freedoms* distinct) |
| *The UFO Experience: A Scientific Inquiry* (J. Allen Hynek, 1972) | `03-ufo-crashes:src-ufo-hynek-ufo-experience` | `04-contact-abduction:src-ca-hynek-ufo-experience` | `03-ufo-crashes` |
| *Passport to Magonia* (Jacques Vallée, 1969) | `03-ufo-crashes:src-ufo-vallee-passport-magonia` | `04-contact-abduction:src-ca-vallee-magonia` | `04-contact-abduction` (folklore/contact core) |
| *Dimensions: A Casebook of Alien Contact* (Jacques Vallée, 1988) | `03-ufo-crashes:src-ufo-vallee-dimensions` | `04-contact-abduction:src-ca-vallee-dimensions` | `04-contact-abduction` |
| MUFON (`mufon.com`) | `03-ufo-crashes:src-ufo-mufon-database` | `04-contact-abduction:src-ca-mufon-archive` | `03-ufo-crashes` |
| L/L Research Official Archive (`llresearch.org`) | `01-channeling:src-ch-llresearch-org` | `08-modern-lore:src-ml-llresearch-archive` | `01-channeling` |
| `lawofone.info` | `01-channeling:src-ch-lawofone-info` | `08-modern-lore:src-ml-lawofone-info` | `01-channeling` |
| *Answers of an Alien from Andromeda* (Mythi / Captain Bill) | `01-channeling:src-ch-mythi-captain-bill` | `08-modern-lore:src-ml-captain-bill-mythi` | `01-channeling` (with `08` secondary tag) |
| *Oahspe: A New Bible* (John Ballou Newbrough, 1882) | `01-channeling:src-ch-oahspe` | `06-esotericism:src-es-oahspe-new-bible` | `06-esotericism` (or `01-channeling`) |
| *New Age Religion and Western Culture* (Wouter Hanegraaff, 1996) | `01-channeling:src-ch-hanegraaff-new-age` | `06-esotericism:src-es-hanegraaff-new-age-religion` | `06-esotericism` |
| *Stalking the Wild Pendulum* (Itzhak Bentov, 1977) | `02-remote-viewing:src-rv-bentov-stalking-pendulum` | `06-esotericism:src-es-bentov-stalking-wild-pendulum` | `02-remote-viewing` (Gateway Process foundation) |
| The Black Vault (`theblackvault.com`) | `03-ufo-crashes:src-ufo-black-vault-archive` | `08-modern-lore:src-ml-the-black-vault` | `03-ufo-crashes` |
| *Need to Know* Podcast (`needtoknow.today`) | `03-ufo-crashes:src-ufo-need-to-know-podcast` | `08-modern-lore:src-ml-need-to-know-podcast` | `03-ufo-crashes` |
| *WEAPONIZED* Podcast (`@WEAPONIZEDPODCAST`) | `03-ufo-crashes:src-ufo-weaponized-podcast` | `08-modern-lore:src-ml-weaponized-podcast` | `03-ufo-crashes` |
| Richard Dolan Intelligent Disclosure (`@RichardMDolan`) | `03-ufo-crashes:src-ufo-dolan-youtube` | `08-modern-lore:src-ml-richard-dolan-yt` | `03-ufo-crashes` |
| *UFOs and the National Security State* (Richard Dolan) | `03-ufo-crashes:src-ufo-dolan-national-security-v1` & `v2` | `08-modern-lore:src-ml-dolan-ufos-national-security` | `03-ufo-crashes` (prefer separate Vol. 1 & Vol. 2 entries) |
| `r/Experiencers` (`reddit.com/r/Experiencers/`) | `04-contact-abduction:src-ca-reddit-experiencers` | `08-modern-lore:src-ml-r-experiencers` | `04-contact-abduction` |
| *Goode v. Gaia, Inc.* Federal Litigation Record | `04-contact-abduction:src-ca-goode-blue-avians-litigation` | `08-modern-lore:src-ml-corey-goode-ssp-lawsuit` | `08-modern-lore` (merge `04` Blue Avians context) |

*(Note: `02-remote-viewing:src-rv-cia-foia-reading-room` [STARGATE Collection] and `03-ufo-crashes:src-ufo-cia-foia-collection` [UFO Special Collection] point to distinct CIA FOIA collections and should remain separate.)*

### B. Overlapping Seed Entities (Canonical Merge Candidates)

| Canonical Entity | Overlapping Entity IDs |
|---|---|
| L/L Research | `01-channeling:ent-ch-ll-research` ↔ `08-modern-lore:ent-ml-ll-research` |
| Mythi | `01-channeling:ent-ch-mythi` ↔ `08-modern-lore:ent-ml-mythi` |
| Lyrans | `01-channeling:ent-ch-lyran-civilization` ↔ `04-contact-abduction:ent-ca-lyrans` |
| Arcturians / 9D Arcturian Council | `01-channeling:ent-ch-arcturian-council` ↔ `04-contact-abduction:ent-ca-arcturians` |
| Harold E. "Hal" Puthoff | `02-remote-viewing:ent-rv-hal-puthoff` ↔ `03-ufo-crashes:ent-ufo-hal-puthoff` |
| The Farsight Institute | `02-remote-viewing:ent-rv-farsight-institute` ↔ `08-modern-lore:ent-ml-farsight-institute` |
| Loosh | `02-remote-viewing:ent-rv-loosh` ↔ `08-modern-lore:ent-ml-loosh` |
| MUFON | `03-ufo-crashes:ent-ufo-mufon` ↔ `04-contact-abduction:ent-ca-mufon` |
| Jacques Vallée | `03-ufo-crashes:ent-ufo-jacques-vallee` ↔ `04-contact-abduction:ent-ca-jacques-vallee` |
| J. Allen Hynek | `03-ufo-crashes:ent-ufo-j-allen-hynek` ↔ `04-contact-abduction:ent-ca-j-allen-hynek` |
| Richard M. Dolan | `03-ufo-crashes:ent-ufo-richard-dolan` ↔ `08-modern-lore:ent-ml-richard-dolan` |
| Blue Avians / Sphere Being Alliance | `04-contact-abduction:ent-ca-blue-avians` ↔ `08-modern-lore:ent-ml-blue-avians` |
| Additional conceptual bridges | `ent-ch-pleiadians` ↔ `ent-ca-nordics-pleiadians`; `ent-ch-aetherius-society` ↔ `ent-ca-aetherius-society`; `ent-ufo-steven-greer` ↔ `ent-ca-steven-greer` (check exact IDs during synthesis) |
