# System Architecture & Build Pipeline

## Design Principles

1. **Data-First Repository**: All research knowledge lives as version-controlled, human-readable JSON and Markdown files validated against strict JSON Schemas before any downstream graph, registry, SQLite database, essay, book blueprint, or web bundle is built.
2. **Zero-Dependency Core Validators**: Catalog and extraction validators (`scripts/validate-catalog.mjs`, `scripts/validate-extractions.mjs`) run on pure Node ESM with no external runtime dependencies so CI and local checks execute instantaneously.
3. **Deterministic Static Compilation**: The knowledge graph (3,250 nodes / 17,596 edges), 60 convergence clusters, 254-event timeline, 49-model cosmology comparator, Master Registries (JSON/CSV), SQLite + FTS5 database, static `api/v1/` payloads, and web bundles are compiled deterministically from source JSON—eliminating runtime servers and database fragility.
4. **Strict Source Attribution**: Every compiled node, claim, synthesis answer, essay citation, future scenario, book chapter reference, and UI detail drawer links back to validated `src-*` records and explicit epistemic categories.

---

## Corpus Scale (Round 4/5)

- **13 orthogonal macro-domains** (`01-channeling` through `13-mysticism-astral-energy`) and **108 Level-2 subjects**
- **1,750 canonical sources** (1,866 raw source records deduplicated, **738 verified URLs**)
- **604 canonical entities** (326 enriched multi-domain entity dossiers)
- **738 atomic claims** organized across **60 convergence clusters** (Tiers 1–4)
- **3,250 knowledge graph nodes** and **17,596 typed edges** (6,176 cross-domain edges)
- **49 cosmology models** (246 layers aligned across 8 strata) and **254 timeline events** (across 7 era buckets)
- **10 Grand Synthesis Corpus Answers**, **13 comparative essays**, **8 Future Scenarios**, and **5 book blueprints (45 chapters)**

---

## Repository Layout

```text
channeling/
├── .gitignore
├── package.json                        # Root ESM orchestration scripts
├── README.md
├── docs/
│   ├── taxonomy.md                     # 5-level framework, 13 domains, 9 core questions, 4-tier convergence
│   └── architecture.md                 # Data pipeline, two-repo architecture, 5-book blueprint, static web architecture
├── schemas/
│   ├── catalog.schema.json             # Level 1-3 source catalog JSON Schema
│   ├── extraction.schema.json          # Level 4-5 extraction JSON Schema
│   └── graph.schema.json               # Compiled knowledge graph JSON Schema
├── scripts/
│   ├── validate-catalog.mjs            # Pure Node ESM catalog validator + summary stats
│   ├── build-wave1-index.mjs           # Compiles data/index/master-catalog.json & summary indices
│   ├── validate-extractions.mjs        # Pure Node ESM extraction validator + master-catalog cross-checks
│   ├── build-knowledge-graph.mjs       # Builds graph, convergence clusters, unified timeline & cosmology maps
│   ├── build-registries.mjs            # Compiles Master Registries (JSON & CSV: topics, items, sources)
│   ├── build-sqlite-db.mjs             # Compiles read-only SQLite + FTS5 DB & static api/v1/ JSON endpoints
│   └── prepare-web-data.mjs            # Exports optimized static JSON bundles to web/public/data/
├── data/
│   ├── catalog/                        # Wave 1: 13 domain JSON catalogs + narrative markdown guides
│   │   ├── 01-channeling.json
│   │   ├── ...
│   │   └── 13-mysticism-astral-energy.json
│   ├── index/                          # Compiled Wave 1 master indices
│   │   └── master-catalog.json
│   ├── extractions/                    # Wave 2: 13 domain Level 4-5 extraction JSONs
│   │   ├── 01-channeling.json
│   │   ├── ...
│   │   └── 13-mysticism-astral-energy.json
│   ├── graph/                          # Wave 3: Compiled graph, convergence, timeline & cosmology JSONs
│   │   ├── knowledge-graph.json
│   │   ├── convergence-matrix.json
│   │   ├── unified-timeline.json
│   │   └── cosmology-comparison.json
│   ├── registries/                     # Compiled Master Registries (JSON & CSV)
│   ├── db/                             # Compiled read-only SQLite + FTS5 database (celestial-archive.sqlite)
│   ├── api/v1/                         # Static versioned JSON API payloads for decoupled consumers
│   ├── synthesis/                      # 10 Grand Synthesis Answers, 13 comparative essays & 8 Future Scenarios
│   └── books/                          # 5-book comparative manuscript blueprints (45 chapters)
└── web/                                # Static Vite + React + TypeScript + Tailwind CSS v4 frontend
    ├── package.json
    ├── vite.config.ts
    ├── wrangler.jsonc                  # Cloudflare Pages / Workers static asset deployment config
    ├── netlify.toml                    # Netlify static site deployment config
    ├── public/
    │   └── data/                       # Precompiled static JSON payloads copied by prepare:web
    ├── src/
    └── dist/                           # Production static build output (gitignored)
```

---

## End-to-End JSON Pipeline

The root `npm run build:all` command orchestrates the entire pipeline in strict dependency order:

```mermaid
flowchart LR
    A["data/catalog/*.json<br/>(13 domains, 108 subjects)"] --> B["validate:catalog"]
    B --> C["build:index"]
    C --> D["data/index/master-catalog.json<br/>(1,750 canonical sources)"]
    E["data/extractions/*.json<br/>(604 entities, 738 claims)"] --> F["validate:extractions"]
    D --> F
    F --> G["build:graph"]
    D --> G
    G --> H["data/graph/*<br/>(3,250 nodes / 17,596 edges,<br/>60 clusters, 254 events, 49 models)"]
    H --> R["build:registries<br/>(Master Registries JSON & CSV)"]
    R --> S["build:sqlite<br/>(SQLite + FTS5 DB & api/v1/*.json)"]
    H --> I["data/synthesis/ & data/books/<br/>(10 Grand Synthesis, 13 Essays,<br/>8 Future Scenarios, 5 Books / 45 Ch.)"]
    S --> J["prepare:web"]
    I --> J
    J --> K["web/public/data/*.json"]
    K --> L["build:web<br/>(Vite + React + TS + Tailwind v4)"]
    L --> M["web/dist/<br/>(Netlify / Cloudflare)"]
```

### Stage-by-Stage Responsibilities

1. **`validate:catalog` (`scripts/validate-catalog.mjs`)**
   - Validates all 13 `data/catalog/*.json` files against the catalog contract: required properties, exact controlled enums, kebab-case `level2_subjects[].id` (108 subjects), intra-file `level2_subject_id` and `seed_entities[].primary_sources` referential integrity, global uniqueness of `src-*` and `ent-*` IDs, and syntactically valid `http:`/`https:` URLs when non-null.
2. **`build:index` (`scripts/build-wave1-index.mjs`)**
   - Aggregates the 13 domain catalogs into `data/index/master-catalog.json` (1,750 canonical sources from 1,866 raw records; 738 verified URLs), normalizing cross-domain lookup tables (`sources`, `entities`, `subjects`, `domains`, `core_questions`) for downstream extraction validation and graph construction.
3. **`validate:extractions` (`scripts/validate-extractions.mjs`)**
   - Validates all 13 `data/extractions/*.json` files: 604 canonical entities, 738 atomic claims (`clm-*`), 49 cosmology models (`cosmo-*`), 254 timeline events (`tl-*`), and recursive deep dives (`rh-*`).
   - Enforces global uniqueness across `clm-*`, `cosmo-*`, `tl-*`, and `rh-*` IDs and strict referential integrity for every `source_ids[]` reference against `master-catalog.json`.
4. **`build:graph` (`scripts/build-knowledge-graph.mjs`)**
   - Compiles `data/graph/knowledge-graph.json` conforming to [graph.schema.json](../schemas/graph.schema.json) with 3,250 typed nodes (`domain`, `core_question`, `source`, `entity`, `claim`, `cosmology_model`, `deep_dive`) and 17,596 typed edges (`belongs_to`, `mentions`, `agrees_with`, `contradicts`, `cross_references`, `parallels`), plus summary `stats` and a curated `featured_subgraph`.
   - Generates derived comparative datasets for 60 convergence clusters (Tiers 1–4), chronological timeline synthesis across 7 `era_bucket` epochs (254 events), and multi-tradition cosmology layer comparisons (49 models across 8 strata).
5. **`build:registries` (`scripts/build-registries.mjs`)**
   - Compiles canonical Master Registries in both JSON and CSV across all 13 domains (topics, items, and canonical sources with epistemic category, priority tier, and URL verification metadata).
6. **`build:sqlite` (`scripts/build-sqlite-db.mjs`)**
   - Compiles the validated catalogs, extractions, graph edges, and master registries into a portable, read-only SQLite database with FTS5 full-text search indexes alongside versioned static `api/v1/` JSON endpoints for direct consumption by external apps, CLI tools, and the decoupled web client.
7. **Grand Synthesis, Essays, Future Scenarios & Book Blueprints (`data/synthesis/`, `data/books/`)**
   - Synthesizes the **10 Grand Synthesis Corpus Answers**, **13 comparative essays**, **8 Future Scenarios**, and **5 book blueprints (45 chapters)**, referencing canonical `src-*`, `ent-*`, and `clm-*` IDs so readers can trace every assertion back to primary material.
8. **`prepare:web` (`scripts/prepare-web-data.mjs`) & `build:web`**
   - Packages lightweight, client-ready JSON payloads into `web/public/data/` (`summary.json`, `catalog.json`, `entities.json`, `claims.json`, `graph.json`, `convergence.json`, `timeline.json`, `cosmology.json`, `essays.json`, `books.json`, `rabbit-holes.json`, `registry-*.json`, `future.json`, `synthesis.json`) and builds the static production bundle into `web/dist/`.

---

## Decoupled Two-Repository Architecture

To keep research data curation independent from frontend release cycles, the platform operates as a **decoupled two-repository architecture**:

```mermaid
flowchart LR
    subgraph DataRepo["shanto12/celestial-archive-data (Backend / Data Repo)"]
        D1["13 Domain Catalogs & Extractions<br/>(data/catalog, data/extractions)"]
        D2["Validators & Graph Compiler<br/>(schemas/, scripts/)"]
        D3["Master Registries<br/>(data/registries/*.json & *.csv)"]
        D4["SQLite + FTS5 Database<br/>(data/db/*.sqlite)"]
        D5["Versioned Static API<br/>(api/v1/*.json)"]
        D1 --> D2 --> D3 --> D4 --> D5
    end
    subgraph WebRepo["shanto12/celestial-archive-web (Frontend / UI Repo)"]
        W1["Static SPA<br/>(Vite + React + TS + Tailwind v4)"]
        W2["Configurable Data Client<br/>(VITE_DATA_BASE_URL -> /data or api/v1/)"]
        W3["Live Netlify Observatory<br/>(celestial-archive-observatory.netlify.app)"]
        W2 --> W1 --> W3
    end
    D5 -->|"HTTP / CDN / Release Artifact"| W2
    D4 -->|"Offline / Local CLI / MCP / Analytics"| Ext["External Research Tools & LLMs"]
```

1. **`shanto12/celestial-archive-data` (Canonical Knowledge Backend)**
   - **Owns**: JSON Schemas (`schemas/`), zero-dependency validators, all 13 domain catalogs & Level 4–5 extractions, 10 Grand Synthesis Answers, 13 comparative essays, 8 Future Scenarios, 5-book blueprints (45 chapters), and deterministic build scripts (`build:index`, `build:graph`, `build:registries`, `build:sqlite`).
   - **Published Artifacts**:
     - **SQLite + FTS5 Database**: Single-file relational + full-text searchable archive for local querying, notebook analysis, MCP servers, and downstream book authoring.
     - **Master Registries (JSON & CSV)**: Deduplicated cross-domain lookup tables for topics, items, and 1,750 canonical sources.
     - **Static `api/v1/` JSON**: Versioned, CDN-cacheable JSON endpoints decoupling consumers from raw internal directory structure.
2. **`shanto12/celestial-archive-web` (Decoupled Static Frontend)**
   - **Owns**: The Vite + React + TypeScript + Tailwind CSS v4 Single-Page Application (`web/`), interactive knowledge & entity graph canvas, faceted catalog & entity drawers, Grand Synthesis & Future Scenarios views, cosmology comparator, timeline explorer, Master Registry viewer, and essay/book reader.
   - **Integration Contract**: Configures its data source via `VITE_DATA_BASE_URL` (defaulting to bundled `/data` or pointing directly to a remote `celestial-archive-data` `api/v1/` CDN URL), enabling independent UI iteration and instant data refreshes without rebuilding application code.
   - **Live Deployment**: [https://celestial-archive-observatory.netlify.app](https://celestial-archive-observatory.netlify.app)

---

## 5-Book Comparative Blueprint Structure (45 Chapters)

The knowledge graph directly feeds a 5-volume (45-chapter) comparative encyclopedia blueprint stored under `data/books/`, where each volume synthesizes Tier 1–4 convergences and contradictions across all 13 domains:

| Volume | Working Focus | Primary Core Questions | Primary Era Buckets & Sources |
| :--- | :--- | :--- | :--- |
| **Book I** | **Earth History** | `earth-history`, `human-history` | `lost-earth-epochs`, `ancient-contact`; cataclysm cycles, lost civilizations (Atlantis, Lemuria/Mu, Younger Dryas motifs), sacred geography, megalithic engineering, remote-viewed ancient sites, and geological mythos. |
| **Book II** | **Universe History** | `origin-of-universe`, `dimensions-densities`, `afterlife` | `cosmic-origin`; cosmogenesis, emanation & logos models, density/plane/loka architectures, quantum foundations, consciousness-first ontologies, and comparative cosmology tables. |
| **Book III** | **Human Civilization** | `human-history`, `purpose-of-life`, `civilization-management`, `afterlife` | `ancient-contact`, `historical-esoteric`, `modern-era`; anthropogenesis narratives, initiatory & esoteric lineages, contemplative mysticism, reincarnation/afterlife frameworks, and hidden-governance claims. |
| **Book IV** | **Other Civilizations** | `other-civilizations`, `civilization-management`, `dimensions-densities` | `pre-earth-civilizations`, `modern-era`; non-human intelligence taxonomies, channeled collectives, entheogenic entity reports, extraterrestrial/interdimensional species, UAP crash/retrieval records, and contact/abduction comparatives. |
| **Book V** | **Future & Time Travel** | `time-travel-future`, `dimensions-densities`, `purpose-of-life` | `future-horizon`, `modern-era`; non-linear time, retrocausality, temporal-loop hypotheses, remote-viewed future timelines, prophecy cycles, grounded empirical vs. fringe future scenarios, and disclosure trajectories. |

Each book blueprint defines chapter arcs, featured Tier 1 convergences, key Tier 4 contradictions, primary entity dossiers, and source bibliographies grounded directly in the validated catalog.

---

## Static Web Platform Architecture (`web/`)

The frontend is a purely static, zero-backend Single-Page Application built for fast browsing, global search, faceted exploration, and visual graph analysis:

- **Stack**: Vite + React + TypeScript + Tailwind CSS v4.
- **Data Loading**: Static JSON artifacts fetched from `VITE_DATA_BASE_URL` (default `/data/*.json`), deduplicated and lazily loaded per view via `DataContext` so initial hydration only fetches `summary.json`.
- **Global Navigation & Drawers**:
  - **`Cmd+K` / `Ctrl+K` Global Search (`CommandSearch`)**: Instant cross-archive search across all 1,750 sources, 604 entities, 738 claims, 10 Grand Synthesis Answers, 8 Future Scenarios, 13 comparative essays, and 5 book blueprints.
  - **Source & Entity Dossier Drawers (`SourceDrawer`, `EntityDrawer`)**: Slide-over citation and multi-domain entity inspection from any page, with 1-click **"Explore in Entity Graph"** navigation directly into `/graph?entities=<id>&mode=entities`.
- **Core Views**:
  - **Observatory Atlas & Convergence Dashboard (`/`, `/convergence`)**: Corpus statistics, 13 macro-domain cards, 9 core-question entry points, and 60 Tier 1–4 convergence clusters.
  - **Grand Synthesis Corpus (`/synthesis`)**: 10 direct cross-domain synthesis answers mapping corpus consensus, who-said-what attributions, internal fault lines, and epistemic caveats.
  - **Future Scenarios (`/future`)**: 8 plausibility-rated forecasts contrasting esoteric/fringe claims against empirical engineering, physics, and institutional reality.
  - **Source Catalog, Entities & Master Registry (`/catalog`, `/entities`, `/registry`)**: Faceted filtering by domain, source type, priority tier (`S`/`A`/`B`/`C`), epistemic category, and core question, with URL verification badges.
  - **Interactive Knowledge & Entity Graph (`/graph`)**: Filterable node-link visualization across 3,250 nodes and 17,596 edges with dedicated entity-network focus mode.
  - **Cosmology Comparator (`/cosmology`) & Comparative Timeline (`/timeline`)**: 49-model stratum alignment matrix and 254-event chronological explorer across 7 era buckets.
  - **Essays, Rabbit Holes & 5-Book Blueprint Reader (`/questions`, `/rabbit-holes`, `/books`)**: Long-form comparative synthesis with inline clickable source and entity chips.
- **Deployment Targets**:
  - **Netlify (Primary Live Observatory)**: [https://celestial-archive-observatory.netlify.app](https://celestial-archive-observatory.netlify.app) configured via `web/netlify.toml` (`publish = "dist"`, build command `npm run build`, SPA redirect `/* -> /index.html 200`).
  - **Cloudflare Pages / Workers Static Assets**: Configured via `web/wrangler.jsonc` serving `web/dist` with SPA fallback routing (`not_found_handling: "single-page-application"`).
