# Wave 3 Knowledge Graph, Synthesis Essays & Book Blueprints Audit Report (`audit-wave3`)

**Auditor:** `verifier-graph`  
**Scope:** All Wave 3 deliverables in `/Users/shantomathew/Documents/Projects/Books/channeling`:
- `scripts/build-knowledge-graph.mjs`
- `data/graph/{knowledge-graph,convergence-matrix,timeline-master,cosmology-comparison}.json`
- All 10 comparative synthesis essays in `data/essays/*.json`
- `data/books/book-blueprints.json` and all 5 markdown blueprints in `docs/books/0*.md`

**Verdict:** **PASS (with minor non-blocking notes for Wave 4)** — 0 schema errors, 0 dangling IDs across full graph and `featured_subgraph`, 0 self-loops or duplicate IDs, 100% byte-for-byte deterministic build, 410/410 claims covered in convergence matrix, 138/138 monotonic timeline events, 31 models / 165 layers across 8 strata with 0 empty layers, 10/10 valid essays (0 unresolved `src-*`/`ent-*`/slug refs, neutral tone verified), and 5/5 book blueprints (45/45 chapters, 0 unresolved IDs across JSON and markdown).

---

## 1. Executive Summary & Verification Matrix

| Check | Deliverable(s) | Key Verified Metrics | Status |
|---|---|---|---|
| **Check 1** | `scripts/build-knowledge-graph.mjs` | Exit code `0`; **100% byte-for-byte deterministic** across pre-run, Run 1, and Run 2 (identical SHA-256 across all 4 outputs; deterministic timestamp `2026-12-22T06:26:30.000Z`) | **PASS** |
| **Check 2A** | `data/graph/knowledge-graph.json` vs `schemas/graph.schema.json` | **1,661 nodes**, **8,910 edges** (2,478 cross-domain); **0** schema violations, **0** duplicate node/edge IDs, **0** self-loops, **0** dangling endpoints, **0** degree mismatches, **0** isolated nodes, **0** unresolved `evidence_source_ids`; `featured_subgraph`: **296 nodes / 1,311 edges** (**0** dangling endpoints, **0** isolated nodes) | **PASS** |
| **Check 2B** | `data/graph/convergence-matrix.json` | **40 clusters** covering **410 / 410 unique claims** across all **9 `core_questions`** and **Tiers 1–4** (`T1: 7`, `T2: 6`, `T3: 3`, `T4: 24`); **0** missing/unknown claims | **PASS** |
| **Check 2C** | `data/graph/timeline-master.json` | **138 / 138 events** across all **7 `era_bucket`s** in canonical order; **0** unsorted events; **100%** canonical `source_ids` (**0** unresolved, **0** aliases) | **PASS** |
| **Check 2D** | `data/graph/cosmology-comparison.json` | **31 models / 165 layers** mapped across **8 unified strata** (10–28 layers/stratum); **0** empty layers, **0** unmapped strata, 100% parity with Wave 2 extractions | **PASS** |
| **Check 3** | `data/essays/01..10.json` | **10 / 10 valid JSON**, exact 15 required keys (0 missing/extra), **19,722 prose words** (1,761–2,497/essay), **410 unique canonical sources**, **138 unique canonical entities**, **0** unresolved `src-*`/`ent-*`/slug refs; neutral, source-attributed editorial tone verified | **PASS** |
| **Check 4** | `data/books/book-blueprints.json` + `docs/books/01..05.md` | **5 books × 9 chapters = 45 chapters**; **364 unique canonical sources**, **378 unique claims**, **114 unique canonical entities** (0 unresolved, 0 aliases); all 5 `.md` files exist (54.2–69.4 KB; **40,542 words** total), match titles & 45/45 chapters, **0** bad IDs, **0** tone flags | **PASS** |

---

## 2. Check 1: Pipeline Execution & Byte-for-Byte Determinism

Executed `node scripts/build-knowledge-graph.mjs` twice consecutively and compared SHA-256 digests against the pre-existing `data/graph/*.json` artifacts:

- Exit code: `0` on both runs.
- Deterministic `generated_at`: `2026-12-22T06:26:30.000Z` (derived from input data rather than wall-clock time).
- `diff -u pre run1` and `diff -u run1 run2`: **IDENTICAL** across all 4 files:

| Artifact | SHA-256 Digest (Pre == Run 1 == Run 2) |
|---|---|
| `data/graph/knowledge-graph.json` | `ceff7060f6806c3da2c920ecb4e7d3d7bf2313778d10f702d5bd163eb20f3b03` |
| `data/graph/convergence-matrix.json` | `9621a93183ac7597a80814842384d8c71bee10d509daefbfee30046b8e384738` |
| `data/graph/timeline-master.json` | `28d0813478af728497c7b542f9b1b6944b74ba57087eaf2400dd5ad659384bc1` |
| `data/graph/cosmology-comparison.json` | `76aa22ae24a5f6dc2c377bdb4c7205e5b7e63ae2a4687fe833c8a1348962e2aa` |

---

## 3. Check 2: Graph Artifacts & Schema Validation

### 3.1 `data/graph/knowledge-graph.json` (against `schemas/graph.schema.json`)

- **Root object:** Exact 6 required keys (`schema_version`, `generated_at`, `nodes`, `edges`, `stats`, `featured_subgraph`), respecting `additionalProperties: false`.
- **Node integrity:** **1,661 nodes** — **0** duplicate IDs, **0** invalid enums/types, **0** degree mismatches against incident edge counts, **0** zero-degree isolated nodes.
  - `nodes_by_type`: `domain`: 8, `core_question`: 9, `source`: 839 (100% of canonical `master-catalog.json`), `entity`: 317 (deduplicated via `entity_id_alias_map`), `claim`: 410, `cosmology_model`: 31, `deep_dive`: 47.
- **Edge integrity:** **8,910 edges** (2,478 cross-domain, 27.8%) — **0** duplicate edge IDs, **0** duplicate `(source, target, type)` triples, **0** dangling `source`/`target` endpoints, **0** self-loops, **0** invalid or unresolved `evidence_source_ids`.
  - `edges_by_type`: `mentions`: 3,771, `belongs_to`: 2,078, `cross_references`: 1,689, `agrees_with`: 684 (371 cross-domain), `contradicts`: 511 (275 cross-domain), `parallels`: 177 (157 cross-domain).
- **`featured_subgraph` integrity:** **296 unique nodes** and **1,311 unique edges** (`belongs_to`: 391, `cross_references`: 304, `mentions`: 262, `agrees_with`: 128, `parallels`: 125, `contradicts`: 101).
  - **0** dangling node refs, **0** dangling edge refs, **0** edge endpoints outside `featured_subgraph.node_ids`, **0** isolated nodes inside the subgraph.
- **Computed `stats` reconciliation:** 100% match across `node_count`, `edge_count`, `nodes_by_type`, `edges_by_type`, and `nodes_by_domain`.

### 3.2 `data/graph/convergence-matrix.json`

- **40 thematic clusters** covering **410 / 410 unique claims** (**0** missing, **0** unknown, **0** claims simultaneously supporting and contradicting inside a cluster).
- **All 9 `core_questions` covered:** `origin-of-universe` (3), `dimensions-densities` (5), `earth-history` (4), `human-history` (5), `other-civilizations` (6), `afterlife` (4), `purpose-of-life` (5), `civilization-management` (4), `time-travel-future` (4).
- **All 4 Convergence Tiers represented:** Tier 1: **7**, Tier 2: **6**, Tier 3: **3**, Tier 4: **24**.
- **Field completeness:** All 40 clusters have non-empty `summary`, `agreement_summary`, `contradiction_summary`, and `tier_rationale`; `domains_represented` and canonical `source_count` match recomputed totals across all 40 clusters.
- **Design note (`clm-ch-054`):** Claim `clm-ch-054` (mainstream scientific/archaeological refutation covering Mars 75kya, Maldek, Atlantis, and Great Pyramid) is assigned primarily to `atlantis-lemuria-and-lost-continents` and intentionally cross-referenced via `cross_cluster_contradictions` on `mars-maldek-and-planetary-catastrophes` (see `scripts/build-knowledge-graph.mjs:477`). Unique claims covered = **410 / 410**; raw sum of `cluster.total_claim_count` across clusters = 411.

### 3.3 `data/graph/timeline-master.json`

- **138 / 138 timeline events** matching all 8 Wave 2 extractions (**0** missing, **0** extras, **0** duplicates; `events[]` flat array matches grouped `eras[]` total).
- **Canonical 7 `era_bucket` ordering verified:** `cosmic-origin` (5) → `pre-earth-civilizations` (5) → `lost-earth-epochs` (14) → `ancient-contact` (6) → `historical-esoteric` (18) → `modern-era` (82) → `future-horizon` (8).
- **Sorting:** **0** out-of-order events — `sort_order` is strictly monotonic within every `era_bucket`.
- **Referential integrity:** **0** unresolved `source_ids` (100% canonicalized; **0** residual alias IDs), **0** unresolved `entity_ids`.

### 3.4 `data/graph/cosmology-comparison.json`

- **31 / 31 cosmology models** and **165 / 165 layers** matching Wave 2 extraction counts model-for-model.
- **8 unified ontological strata** all populated with **0 empty layers** and **0 unmapped strata**:
  - `0-source-absolute`: 13
  - `1-subtle-archetypal-unity`: 16
  - `2-causal-mental-overmind`: 25
  - `3-astral-time-space-intermission`: 27
  - `4-etheric-energetic-interface`: 22
  - `5-physical-spacetime-density`: 28
  - `6-subterranean-lower-contested`: 24
  - `7-synthesis-meta-framework`: 10

---

## 4. Check 3: Comparative Synthesis Essays (`data/essays/*.json`)

All **10 files** parse as valid JSON, contain the **exact 15 required keys** (`slug`, `order`, `core_question`, `title`, `subtitle`, `reading_time_minutes`, `executive_synthesis`, `dominant_convergence_tier`, `sections`, `traditions_compared`, `convergences`, `contradictions`, `cited_source_ids`, `related_entity_ids`, `related_essay_slugs`) with **0 missing and 0 extra keys**, and have unique slugs and valid `order`s (`1..10`).

| File | Slug | `core_question` | Tier | Sections | Prose Words | Cited Sources | Related Entities | Traditions / Conv / Contra | Status |
|---|---|---|---:|---:|---:|---:|---:|---|---|
| `01-origin-of-universe.json` | `origin-of-universe` | `origin-of-universe` | 2 | 6 | 2,136 | 44 | 14 | 8 / 3 / 3 | PASS |
| `02-dimensions-densities-spacetime.json` | `dimensions-densities-spacetime` | `dimensions-densities` | 2 | 6 | 1,933 | 69 | 21 | 8 / 3 / 2 | PASS |
| `03-earth-history.json` | `earth-history` | `earth-history` | 4 | 6 | 1,930 | 48 | 19 | 8 / 3 / 3 | PASS |
| `04-human-history.json` | `human-history` | `human-history` | 4 | 6 | 1,784 | 47 | 19 | 8 / 3 / 3 | PASS |
| `05-other-civilizations.json` | `other-civilizations` | `other-civilizations` | 4 | 6 | 1,761 | 61 | 28 | 8 / 3 / 3 | PASS |
| `06-afterlife-and-death.json` | `afterlife-and-death` | `afterlife` | 4 | 6 | 2,497 | 67 | 26 | 7 / 3 / 3 | PASS |
| `07-purpose-of-life.json` | `purpose-of-life` | `purpose-of-life` | 4 | 6 | 1,950 | 60 | 22 | 7 / 3 / 3 | PASS |
| `08-civilization-management.json` | `civilization-management` | `civilization-management` | 4 | 6 | 1,902 | 79 | 25 | 7 / 3 / 3 | PASS |
| `09-future-and-time-travel.json` | `future-and-time-travel` | `time-travel-future` | 4 | 6 | 1,788 | 58 | 26 | 7 / 3 / 3 | PASS |
| `10-recursive-rabbit-holes.json` | `recursive-rabbit-holes` | `dimensions-densities` | 4 | 8 | 2,041 | 65 | 27 | 7 / 3 / 3 | PASS |
| **TOTAL / UNIQUE** | **10 slugs** | **9/9 covered** | — | **62** | **19,722** | **410 unique canonical** | **138 unique canonical** | **75 / 30 / 29** | **PASS** |

- **Referential integrity:**
  - **0** unresolved `src-*` IDs across `cited_source_ids`, `traditions_compared[].key_source_ids`, `convergences[].source_ids`, `contradictions[].positions[].source_ids`, and inline prose citations. Every source referenced in sub-arrays is also present in `cited_source_ids`.
  - **0** unresolved `ent-*` IDs across `related_entity_ids` and inline prose.
  - **0** unresolved `related_essay_slugs` (and **0** self-references).
  - **Alias note:** 32 `src-*` reference occurrences (e.g., `src-rv-bentov-stalking-pendulum` → `src-es-bentov-stalking-wild-pendulum`, `src-ufo-vallee-dimensions` → `src-ca-vallee-dimensions`) and 11 `ent-*` reference occurrences (e.g., `ent-es-atlantis-esoteric` → `ent-am-atlantis`, `ent-ml-loosh` → `ent-rv-loosh`) use valid catalog aliases present in `source_id_alias_map` / `entity_id_alias_map`. All resolve cleanly.
- **Editorial tone audit:**
  - Automated red-flag scan: **0** unattributed truth-assertion hits across all 19,722 prose words.
  - Manual qualitative review of all 10 essays' `executive_synthesis`, subtitles, and contradiction frameworks confirms rigorous, neutral, museum-grade comparative voice attributing claims explicitly to texts, sessions, and witnesses while foregrounding mainstream geological, archaeological, philological, neurobiological, cognitive-psychological, and official critiques (e.g., ΛCDM, Holliday et al. 2023, Heiser, Casaubon, Loftus/Clancy, Blackmore/French, AARO Vol. 1, 1995 AIR evaluation, Ritchie/Wiseman/French pre-registered null replications).

---

## 5. Check 4: Book Blueprints (`data/books/book-blueprints.json` + `docs/books/0*.md`)

- **JSON validation:** Valid JSON, **5 books × 9 chapters = 45 chapters** (`number: 1..9` per book), all required book and chapter keys present.
- **ID resolution:** **364 unique canonical sources**, **378 unique claims**, and **114 unique canonical entities** across `book-blueprints.json` — **0** unresolved IDs and **0** alias IDs (100% canonical).
- **Markdown parity & integrity:** All 5 `markdown_path` targets exist, contain matching book titles and all 9 chapter headings per book, and exhibit **0** unresolved `src-*`/`clm-*`/`ent-*` IDs and **0** editorial-tone red flags.

| Book ID | Markdown Path | Chapters | JSON Src / Clm / Ent | MD Size / Words | MD Unique Src / Clm / Ent | MD Bad IDs | Status |
|---|---|---:|---|---:|---|---:|---|
| `book-01-earth-history` | `docs/books/01-earth-history.md` | 9 | 63 / 46 / 20 | 54.2 KB / 7,356 | 63 / 46 / 20 | 0 | PASS |
| `book-02-universe-history` | `docs/books/02-universe-history.md` | 9 | 73 / 67 / 24 | 55.7 KB / 7,496 | 73 / 67 / 24 | 0 | PASS |
| `book-03-human-civilization` | `docs/books/03-human-civilization.md` | 9 | 98 / 115 / 25 | 66.9 KB / 9,036 | 98 / 116* / 25 | 0 | PASS |
| `book-04-other-civilizations` | `docs/books/04-other-civilizations.md` | 9 | 114 / 116 / 29 | 69.4 KB / 9,279 | 114 / 117* / 29 | 0 | PASS |
| `book-05-future-and-time-travel` | `docs/books/05-future-and-time-travel.md` | 9 | 80 / 55 / 26 | 54.9 KB / 7,375 | 80 / 55 / 26 | 0 | PASS |
| **TOTAL / UNIQUE** | **5 files** | **45** | **364 / 378 / 114** | **301.1 KB / 40,542** | **0 unresolved** | **0** | **PASS** |

*\*Note: `docs/books/03-human-civilization.md` cites 1 extra valid claim (`clm-nd-025`) and `docs/books/04-other-civilizations.md` cites 1 extra valid claim (`clm-ch-024`) in narrative prose beyond their JSON chapter `key_claim_ids` arrays; both resolve cleanly in `data/extractions/`.*

---

## 6. Non-Blocking Notes & Recommendations for Wave 4 (Web Platform)

1. **Normalize essay alias IDs in `scripts/prepare-web-data.mjs`:** While all 32 alias `src-*` refs and 11 alias `ent-*` refs in `data/essays/*.json` resolve validly via `source_id_alias_map` and `entity_id_alias_map`, `knowledge-graph.json` uses canonical IDs exclusively. Resolving essay source/entity IDs through both alias maps during web-data preparation ensures 100% click-through linkage from essay drawers to graph nodes.
2. **Convergence matrix unique-claim vs. per-cluster counts:** When displaying totals in the Convergence Matrix UI, use `stats.total_claims_covered` (`410`) rather than summing `cluster.total_claim_count` (`411`), because `clm-ch-054` serves as an explicit cross-cluster counter-claim on both `atlantis-lemuria-and-lost-continents` and `mars-maldek-and-planetary-catastrophes`.
3. **Semantic edge weight ranking in the Graph Explorer:** Across the 1,195 claim-level semantic edges (`684 agrees_with` + `511 contradicts`), >95% are high-precision direct `clm-*` links, Tier-4 cluster tensions, or strong multi-token hint matches (`weight >= 1.7`). A small tail of low-weight lexical descriptive-hint matches (`weight < 1.7`: 14 `agrees_with` [2.0%] and 27 `contradicts` [5.3%]) includes a handful of loose keyword-overlap pairings (e.g., `clm-ca-035 <-> clm-ml-004` via `"emergence"`). Sorting/highlighting semantic edges by descending `weight` in the Graph Explorer UI ensures highest-signal connections surface first.
