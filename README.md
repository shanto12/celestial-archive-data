# Celestial Archive Observatory — Esoteric, Channeling, Remote Viewing & Cosmology Knowledge Graph

A data-first comparative knowledge graph, source-attributed research archive, 10-question Grand Synthesis corpus, 8 grounded Future Scenarios, 5-book synthesis blueprint, and static web observatory mapping traditions across channeling, remote viewing, UAP/crash retrieval records, contact/abduction literature, ancient mythology, esoteric philosophy, afterlife/NDE research, modern cosmology lore, interviews & media, psychedelics/shamanism, megaliths/anomalies, frontier consciousness physics, and mysticism/astral cartography, alchemy/sound/healing, and cycles/memory/non-human Earth minds — plus **32 self-discovered Emergent Topics** and a **340-record Beings, Ascended Masters, NHI Species, Channelers & Landmark Sessions Encyclopedia**.

- **Live Observatory**: [https://celestial-archive-observatory.netlify.app](https://celestial-archive-observatory.netlify.app)
- **Data Repository**: `shanto12/celestial-archive-data` (SQLite + FTS5 database, static `api/v1/`, Master Registries JSON/CSV, schemas, deterministic build scripts)
- **Frontend Repository**: `shanto12/celestial-archive-web` (React + Vite + TypeScript + Tailwind CSS v4 static SPA consuming configurable `VITE_DATA_BASE_URL`)

> **Editorial Framing**: This archive is a **strictly neutral, source-attributed comparative encyclopedia**. Unverified metaphysical, channeled, remote-viewed, regressive, witness, or anomalous claims are documented and cross-referenced as *claims made by specific sources or traditions*—never presented as established physical or historical fact.

---

## Corpus at a Glance (Round 6)

| Dimension | Count |
| :--- | :--- |
| **Orthogonal Macro-Domains (Level 1)** | **15** |
| **Level-2 Subjects & Lineages** | **124** |
| **Canonical Sources (`src-*`)** | **2,151** (2,308 raw, 905 verified URLs) |
| **Canonical Entities (`ent-*`)** | **747** (367 enriched multi-domain dossiers) |
| **Atomic Claims (`clm-*`)** | **834** across **66 convergence clusters** |
| **Knowledge Graph** | **3,912 nodes** / **20,910 edges** (7,769 cross-domain) |
| **Cosmology Models (`cosmo-*`)** | **57** (275 layers aligned across 8 strata) |
| **Timeline Events (`tl-*`)** | **286** (across 7 chronological era buckets) |
| **Grand Synthesis Corpus Answers** | **10** cross-domain consensus & fault-line briefs |
| **Self-Discovered Emergent Topics** | **32** across 6 categories (`/explorations`) |
| **Beings / Masters / NHI / People / Sessions Encyclopedia** | **340** records: 63 channeled beings, 64 ascended masters/angels/deities, 56 NHI species & civilizations, 99 people, 58 landmark sessions (`/beings`) |
| **Master Registry Items** | **4,890** (JSON/CSV) |
| **SQLite + FTS5 Database** | **24.7 MB** (`db/celestial-archive.sqlite`) |
| **Comparative Essays** | **13** long-form thematic syntheses |
| **Future Scenarios** | **8** plausibility-rated empirical vs. fringe forecasts |
| **Book Blueprints** | **5 books** (**45 chapters**) |

---

## 5-Level Hierarchical Architecture

1. **Level 1 — 15 Orthogonal Macro-Domains**: High-level corpus partitioning with explicit cross-domain links.
2. **Level 2 — 124 Subject Areas & Traditions**: Coherent lineages and topical clusters inside each domain.
3. **Level 3 — 2,151 Primary Sources & Repositories**: Typed, priority-tiered (`S`/`A`/`B`/`C`), and epistemically tagged sources (`src-*`) with URL verification status.
4. **Level 4 — Entities, Cosmology Models, Timeline Events & Atomic Claims**: Structured dossiers (`ent-*`), 57 reality layer maps (`cosmo-*`), 286 chronological assertions (`tl-*`), and 834 cited propositions (`clm-*`).
5. **Level 5 — Cross-Source Convergence, Contradictions & Synthesis**: 4-tier convergence scoring (Tier 1 independent multi-tradition convergence through Tier 4 direct contradiction) across 66 clusters, 3,912-node / 20,910-edge knowledge graph, recursive deep-dive leads (`rh-*`), 10 Grand Synthesis Answers, 32 Emergent Topic dossiers, a 340-record Beings & Sessions Encyclopedia, 13 comparative essays, 8 Future Scenarios, and 5 book blueprints.

See [docs/taxonomy.md](docs/taxonomy.md) for the complete controlled vocabulary and rubric, and [docs/architecture.md](docs/architecture.md) for the end-to-end data pipeline, decoupled two-repository architecture, 5-book blueprint, and static website design.

---

## The 15 Macro-Domains

| ID | Domain |
| :--- | :--- |
| `01-channeling` | Core Channeling & Channeled Cosmologies |
| `02-remote-viewing` | Remote Viewing, Declassified Psi & Consciousness Programs |
| `03-ufo-crashes` | UFO/UAP Crash Retrievals, Whistleblowers & Official Records |
| `04-contact-abduction` | Direct Alien Contactees, Abduction Research & Non-Human Civilizations |
| `05-ancient-myth` | Ancient Mythology, Sacred Cosmology, Apocrypha & Lost Civilizations |
| `06-esotericism` | Modern Esotericism, Theosophy, Mystery Schools & Occult Philosophy |
| `07-afterlife-nde` | Near-Death Experiences, Past-Life Regression, Reincarnation & Afterlife Research |
| `08-modern-lore` | Modern Online Lore, Podcasts, Time Travel, Simulation Theory & Civilization Management |
| `09-interviews-social` | Key Interviews, Podcasts, Documentaries, Social Media Posts & Community Archives |
| `10-psychedelics-shamanism` | Psychedelics, Entheogens, Shamanism & Entity Encounters |
| `11-megaliths-anomalies` | Megalithic Engineering, Earth Grid, Solar-System Anomalies & OOPArts |
| `12-consciousness-physics` | Frontier Physics, Consciousness Science, Retrocausality & Quantum Idealism |
| `13-mysticism-astral-energy` | Mysticism, Astral Projection, Lucid Dreaming, Subtle Energy & High Strangeness |
| `14-alchemy-sound-healing` | Alchemy, Sacred Sound, Cymatics, Archaeoacoustics & Spontaneous Healing |
| `15-cycles-memory-nonlocal` | Civilizational Cycles, Catastrophism, Non-Local Memory & Non-Human Earth Minds |

## The 9 Core Questions

`origin-of-universe` · `dimensions-densities` · `earth-history` · `human-history` · `other-civilizations` · `afterlife` · `purpose-of-life` · `civilization-management` · `time-travel-future`

---

## Web Observatory Routes

| Route | Description |
| :--- | :--- |
| `/` | Atlas home — corpus metrics, 9 core questions, 15 macro-domains, flagship `/explorations` & `/beings` entry points |
| `/synthesis` | Grand Synthesis — 10 cross-tradition answers with attribution cards |
| `/explorations` | **32 Self-Discovered Emergent Topics** — category filters, live search, `?topic=<slug>` deep links, corpus consensus, "Who Said What" cards, agreements vs. contradictions, external context, entity-graph jump |
| `/beings` | **340-record Beings Encyclopedia** — 5 tabs (`?tab=channeled\|masters\|nhi\|people\|sessions`), sub-filters by category / role / session type, domain filter, search, cited-source chips and entity-graph jump |
| `/graph`, `/catalog`, `/entities`, `/convergence`, `/cosmology`, `/timeline`, `/questions`, `/future`, `/rabbit-holes`, `/books`, `/registry` | Knowledge graph, source catalog, entity encyclopedia, convergence matrix, cosmology strata, timeline, essays, future scenarios, rabbit holes, book blueprints, master registry |

`Cmd+K` / `Ctrl+K` global search indexes sources, entities, claims, synthesis answers, emergent topics and all 340 beings/sessions (e.g. "Sanat Kumara", "Ra Session 13", "Veil of Forgetting", "Hollow Moon", "Mantids", "Carla Rueckert").

---

## Decoupled Two-Repository Architecture

1. **`shanto12/celestial-archive-data`** — Canonical research backend hosting the JSON Schemas, pure-ESM validators, 15 domain catalogs & extractions, Master Registries (JSON/CSV), read-only SQLite + FTS5 database, static `api/v1/` JSON endpoints, synthesis answers, essays, future scenarios, and 5-book blueprints.
2. **`shanto12/celestial-archive-web`** — Decoupled Vite + React + TypeScript + Tailwind CSS v4 frontend deployed at [https://celestial-archive-observatory.netlify.app](https://celestial-archive-observatory.netlify.app), consuming either bundled `/data/*.json` or any remote `api/v1/` endpoint via `VITE_DATA_BASE_URL`.

---

## Validation & Build Commands

Requires **Node.js 20+** (pure ESM scripts; core validators require zero external dependencies).

```bash
# Validate Level 1-3 source catalogs (data/catalog/*.json)
npm run validate:catalog

# Build Wave 1 master catalog index (data/index/master-catalog.json)
npm run build:index

# Validate Level 4-5 extractions (data/extractions/*.json) and verify source_ids
npm run validate:extractions

# Compile knowledge graph, convergence clusters, timeline & cosmology maps
npm run build:graph

# Compile Master Registries (JSON & CSV)
npm run build:registries

# Compile read-only SQLite + FTS5 database & static api/v1/ JSON endpoints
npm run build:sqlite

# Prepare optimized static JSON payloads for the web frontend
npm run prepare:web

# Build static Vite + React + TypeScript + Tailwind v4 site (web/dist/)
npm run build:web

# Run the entire end-to-end validation and build pipeline
npm run build:all
```

---

## Key Schemas & Documentation

- [docs/taxonomy.md](docs/taxonomy.md) — 5-level framework, 15 domains, epistemic categories, 9 core questions, and 4-tier convergence rubric
- [docs/architecture.md](docs/architecture.md) — Data-first pipeline, decoupled two-repository architecture (`shanto12/celestial-archive-data` + `shanto12/celestial-archive-web`), 5-book blueprint structure, and Netlify/Cloudflare static web architecture
- [schemas/catalog.schema.json](schemas/catalog.schema.json) — JSON Schema for `data/catalog/<domain_id>.json`
- [schemas/extraction.schema.json](schemas/extraction.schema.json) — JSON Schema for `data/extractions/<domain_id>.json`
- [schemas/graph.schema.json](schemas/graph.schema.json) — JSON Schema for `data/graph/knowledge-graph.json`
