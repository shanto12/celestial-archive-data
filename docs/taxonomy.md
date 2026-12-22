# Taxonomy & 5-Level Hierarchical Framework

## Editorial Framing & Epistemic Policy

This repository is structured as a **strict, neutral, source-attributed comparative encyclopedia** of esoteric, channeling, remote viewing, UFO/NHI, ancient mythological, afterlife, and modern anomalous cosmology traditions.

1. **Attribution over assertion**: Every claim, cosmology layer, entity profile, and timeline event is explicitly attributed to one or more cataloged primary or secondary sources (`src-*`) with an explicit epistemic category.
2. **No truth-claim endorsement**: Unverified metaphysical, channeled, remote-viewed, regressive, witness, or anomalous claims are **never** presented as established physical or historical fact. Standard phrasing attributes statements to their sources (e.g., *"According to the Ra Material (Session 12)..."*, *"Monroe Institute transcripts describe..."*, *"Declassified Stargate records report..."*).
3. **Preservation of tension**: Cross-tradition contradictions are first-class citizens of the knowledge graph (`Tier 4` / `contradicts` edges) rather than anomalies to be smoothed over.
4. **Source provenance & caveats**: Known hoaxes, disputed provenances, editorial alterations, and scholarly critiques are documented directly in `controversies_or_caveats` and reflected in epistemic categorization.

---

## The 5-Level Hierarchical Framework

```
Level 1: 15 Orthogonal Macro-Domains
  └── Level 2: Subject Areas & Traditions (kebab-case subjects per domain)
        └── Level 3: Primary Sources & Repositories (typed, tiered S/A/B/C, epistemically tagged)
              └── Level 4: Entities, Constructs, Cosmology Models, Timeline Events & Atomic Claims
                    └── Level 5: Cross-Source Convergence, Contradictions & Recursive Deep-Dive Links
```

---

### Level 1: 15 Orthogonal Macro-Domains

Each catalog file (`data/catalog/<domain_id>.json`) and extraction file (`data/extractions/<domain_id>.json`) is anchored to one primary macro-domain. Sources that bridge multiple areas retain one primary `domain_id` and list overlapping domains in `secondary_domains[]`.

| Domain ID | Domain Name | Scope |
| :--- | :--- | :--- |
| `01-channeling` | Channeling & Mediumship Corpora | Trance, conscious, and automatic-writing transmissions purporting non-physical or extraterrestrial authorship (e.g., Ra Material, Seth, Cayce, Cassiopaeans, Bashar, Urantia, Monroe Explorers). |
| `02-remote-viewing` | Remote Viewing & Non-Local Perception | Structured anomalous cognition protocols, government programs (Stargate/SRI/DIA), civilian RV groups (Farsight, Future Forecasting Group), and psi/consciousness research. |
| `03-ufo-crashes` | UFO/UAP Crashes, Retrievals & Official Records | Declassified military/intelligence files, whistleblower testimony, crash-retrieval allegations, radar-visual cases, and aerospace/government UAP investigations. |
| `04-contact-abduction` | Contact, Abduction & Experiential Encounters | Close encounters, abduction literature, hypnotic regression archives, contactee movements, CE-5/HICE protocols, and comparative experiencer studies. |
| `05-ancient-myth` | Ancient Myth, Sacred Texts & Lost-Epoch Lore | Historical scriptures, mythologies, apocrypha, flood/cataclysm cycles, megalithic anomalies, and comparative ancient cosmogonies (Sumerian, Vedic, Egyptian, Mesoamerican, Gnostic, etc.). |
| `06-esotericism` | Western & Eastern Esotericism & Occult Philosophy | Hermeticism, Kabbalah, Theosophy, Anthroposophy, Rosicrucianism, Alchemy, Neoplatonism, Vajrayana/Advaita subtle-body systems, and ceremonial traditions. |
| `07-afterlife-nde` | Afterlife, NDEs, OBEs & Reincarnation Research | Near-death experience databases, out-of-body exploration (Monroe, Buhlman), past-life/interlife regressions, mediumship survival studies, and empirical parapsychology (UVA DOPS, IANDS). |
| `08-modern-lore` | Modern Online Lore, Fringe Narratives & Contemporary Synthesis | Internet-era cosmology lore, whistleblower-adjacent mythos, forum/podcast syntheses, simulation/prison-planet hypotheses, Secret Space Program narratives, and emergent digital folklore. |
| `09-interviews-social` | Key Interviews, Podcasts, Documentaries, Social Media & Community Archives | Landmark long-form interviews, investigative podcasts, archival documentaries, primary social-media threads, and curated community research archives spanning anomalous cosmology and disclosure. |
| `10-psychedelics-shamanism` | Psychedelics, Entheogens, Shamanism & Entity Encounters | Indigenous shamanic lineages, ayahuasca/DMT/psilocybin/iboga phenomenological reports, clinical entheogen trials, machine-elf and entity-encounter taxonomies, and cross-cultural visionary cartographies. |
| `11-megaliths-anomalies` | Megalithic Engineering, Earth Grid, Solar-System Anomalies & OOPArts | Precision megalithic stonework, planetary energy-grid/ley-line hypotheses, anomalous lunar/Martian/solar-system structures, out-of-place artifacts (OOPArts), and pre-cataclysmic engineering studies. |
| `12-consciousness-physics` | Frontier Physics, Consciousness Science, Retrocausality & Quantum Idealism | Analytic idealism, quantum-consciousness models, retrocausality and non-local time physics, zero-point/vacuum engineering hypotheses, simulation theory, and formal consciousness-first ontologies. |
| `13-mysticism-astral-energy` | Mysticism, Astral Projection, Lucid Dreaming, Subtle Energy & High Strangeness | Contemplative mysticism, out-of-body/astral projection manuals, lucid dreaming and dream-yoga lineages, subtle-energy systems (kundalini, qi, prana, biofields), synchronicity, and high-strangeness phenomenology. |
| `14-alchemy-sound-healing` | Alchemy, Sacred Sound, Archaeoacoustics, Energy Medicine & Spontaneous Remission | Laboratory and spiritual alchemy, Hermetic transmutation, cymatics and archaeoacoustics, sacred-sound and chanting traditions, biofield/energy medicine, and documented spontaneous-remission/placebo-consciousness studies. |
| `15-cycles-memory-nonlocal` | Cosmic Cycles, Catastrophism, Non-Local Memory, Savants & Non-Human Earth Minds | Deep-time cosmic cycles (Yugas, precession, plasma/impact catastrophism), anomalous and non-local memory (savant syndrome, acquired savantism, morphic resonance), and non-human Earth intelligence (cetacean, plant, mycelial, and ecological mind research). |

---

### Level 2: Subject Areas & Traditions

Within each macro-domain, `level2_subjects[]` subdivides the corpus into coherent traditions, lineages, or topical clusters:

- Identified by a domain-local kebab-case `id` (e.g., `law-of-one-lineage`, `sri-stargate-archive`, `mesopotamian-cosmogony`).
- Contains a neutral `name`, concise `description`, and `core_questions_addressed[]` (one or more of the 9 core questions).
- Every Level 3 source MUST reference a valid `level2_subject_id` within its own domain catalog.

---

### Level 3: Primary Sources & Repositories

Every source (`src-*`) is globally unique, explicitly typed, prioritized, and epistemically categorized.

#### Source Types (`type`)

| Enum Value | Description |
| :--- | :--- |
| `book_series` | Multi-volume canonical series (e.g., *The Ra Contact* 5-book set, *Seth Books*) |
| `book` | Single monograph, treatise, or anthology |
| `transcript_archive` | Structured session transcripts or searchable digital corpora (e.g., `llresearch.org`) |
| `website` | Primary research portal, institutional archive, or structured online database |
| `declassified_doc` | FOIA releases, military/intelligence memos, congressional records, or official reports |
| `paper` | Peer-reviewed journal articles, preprints, or white papers |
| `podcast` | Long-form interview or research podcast series |
| `youtube_channel` | Primary video archive, lecture channel, or investigative series |
| `forum_thread` | Notable primary online discussion threads or community-archived posts |
| `social_post` | Notable primary posts/threads on X, Reddit, Substack, or similar platforms |
| `documentary` | Investigative or archival documentary film/series |
| `lecture_series` | Recorded seminars, talks, or structured audio/video courses |
| `interview` | Standalone long-form recorded, broadcast, or transcribed interview with a primary witness, researcher, or channel |

#### Priority Tiers (`priority_tier`)

| Tier | Criteria |
| :--- | :--- |
| `S` | Foundational, high-influence anchor corpus; frequently cited across multiple domains and essential to comparative cosmology synthesis. |
| `A` | Major primary source or rigorously documented archive with deep coverage of core questions. |
| `B` | Notable secondary, niche, or supplementary source providing distinct angles, corroboration, or specialized detail. |
| `C` | Fringe, emerging, fragmentary, or single-thread lore tracked for completeness and comparative mapping. |

#### Epistemic Categories (`epistemic_category`)

| Enum Value | Definition |
| :--- | :--- |
| `channeled` | Material purporting to originate via trance channeling, conscious channeling, or automatic writing. |
| `remote_viewing` | Session outputs generated under formal or informal remote-viewing/anomalous-cognition protocols. |
| `government_declassified` | Official government, defense, or intelligence documents released via declassification or FOIA. |
| `witness_testimony` | First-hand accounts, sworn testimony, whistleblower interviews, or experiencer reports. |
| `historical_text` | Ancient or historical scriptures, chronicles, codices, inscriptions, and primary mythological texts. |
| `esoteric_treatise` | Formal philosophical, occult, mystical, or initiatory expositions by named human authors/orders. |
| `empirical_parapsychology` | Controlled laboratory studies, statistical meta-analyses, or clinical case-series documentation. |
| `regression_transcript` | Accounts elicited under hypnotic regression (past-life, interlife, or encounter recall). |
| `modern_online_lore` | Anonymous, pseudonymous, or crowd-evolved internet narratives, leaks, and contemporary mythos. |
| `secondary_analysis` | Scholarly, journalistic, or comparative syntheses analyzing primary sources. |
| `entheogenic_report` | First-hand phenomenological accounts, ethnographic records, or clinical trial reports from psychedelic/entheogenic or shamanic visionary states. |
| `archaeological_anomaly` | Site surveys, materials analyses, archaeoastronomical measurements, or physical-artifact documentation concerning anomalous megaliths or OOPArts. |

---

### Level 4: Entities, Constructs, Cosmology Models, Timeline Events & Attributed Atomic Claims

Level 4 extraction files (`data/extractions/<domain_id>.json`) decompose Level 3 sources into structured comparative primitives:

1. **Entities & Constructs (`ent-*`)**: Categorized across 9 `entity_type` values:
   - `channeled_entity`
   - `nhi_species`
   - `historical_civilization`
   - `mythological_being`
   - `organization`
   - `realm_or_density`
   - `mechanism_or_concept`
   - `location`
   - `researcher_or_channel`
2. **Attributed Atomic Claims (`clm-*`)**: Discrete, source-cited propositions mapped to one of the 9 core questions, a `topic_cluster`, linked `source_ids[]` and `entity_ids[]`, an `epistemic_category`, a `citation_reference`, and hints for cross-source agreement (`agrees_with_hints[]`) or contradiction (`contradicts_hints[]`).
3. **Cosmology Models (`cosmo-*`)**: Multi-layered reality architectures (densities, planes, lokas, focus levels, sephiroth, branes) with explicit `spacetime_framework` notes and `comparable_to[]` alignment hooks.
4. **Timeline Events (`tl-*`)**: Chronologically ordered assertions (`sort_order`) across 7 standardized `era_bucket` epochs:
   - `cosmic-origin`
   - `pre-earth-civilizations`
   - `lost-earth-epochs`
   - `ancient-contact`
   - `historical-esoteric`
   - `modern-era`
   - `future-horizon`

---

### Level 5: Cross-Source Convergence, Contradictions & Recursive Links

Level 5 synthesizes cross-domain links in the knowledge graph (`data/graph/knowledge-graph.json`), convergence matrices, and recursive deep-dive trails (`rh-*`).

#### 4-Tier Convergence Scoring Rubric

Every cross-source claim cluster or comparative edge is evaluated using a 4-tier epistemic convergence rubric:

| Tier | Label | Definition | Analytical Handling |
| :--- | :--- | :--- | :--- |
| **Tier 1** | **High Multi-Tradition Independent Convergence** | Three or more distinct traditions spanning at least two different macro-domains or epistemic categories independently articulate structurally homologous claims, with minimal plausible direct textual borrowing. | Highlighted as primary cross-tradition convergence anchors; still attributed neutrally without asserting physical proof. |
| **Tier 2** | **Moderate Cross-Domain Overlap** | Two or more domains or traditions share recognizable motifs, cosmological structures, or mechanisms, though partial cultural diffusion, common literary ancestry, or interpretive framing cannot be ruled out. | Mapped with `parallels` or `agrees_with` edges and explicit notes on potential lineage overlap. |
| **Tier 3** | **Single-Tradition Consensus / Single-Source Claim** | A claim repeated consistently within one lineage, channel, or archive (or originating from a single unique source) without clear independent corroboration elsewhere in the corpus. | Retained accurately within its lineage scope; clearly distinguished from cross-tradition convergence. |
| **Tier 4** | **Direct Cross-Tradition Contradiction** | Two or more traditions make mutually incompatible claims regarding cosmology, historical chronology, entity motives, afterlife mechanics, or human origins (e.g., benevolent evolutionary school vs. soul-trap / loosh-harvesting frameworks). | Linked via explicit `contradicts` edges and surfaced side-by-side in comparative essays and UI panels. |

#### Recursive Deep-Dive Links (`rh-*`)

Recursive leads document emerging research threads discovered during Level 4 extraction—capturing newly uncovered sources, linked macro-domains, and cross-referenced entity IDs so future waves can expand the archive systematically.

---

## The 9 Core Questions

Every Level 2 subject, Level 3 source, and Level 4 atomic claim maps onto one or more of the following exact 9 canonical questions:

| Core Question ID | Comparative Inquiry |
| :--- | :--- |
| `origin-of-universe` | How do traditions describe cosmogenesis, prime source/logos, emanation, simulation, or pre-physical origin? |
| `dimensions-densities` | How is layered reality structured (densities, planes, astral/etheric bodies, focus levels, parallel timelines)? |
| `earth-history` | What narratives exist regarding Earth's deep geological/energetic epochs, cataclysms, pole shifts, and lost continents? |
| `human-history` | How do sources explain human origins, genetic/spiritual seeding, ancient civilizations, and hidden historical eras? |
| `other-civilizations` | What non-human intelligences, extraterrestrial/interdimensional species, collectives, or councils are described? |
| `afterlife` | What happens to consciousness at bodily death (life review, bardo, astral realms, reincarnation, soul contracts, exit mechanics)? |
| `purpose-of-life` | What teleology, evolutionary curriculum, polarity, awakening, or experiential purpose is attributed to incarnate existence? |
| `civilization-management` | What claims exist about oversight, quarantine, hidden governance, hybridization, disclosure, or energetic stewardship of humanity? |
| `time-travel-future` | How are non-linear time, retrocausality, temporal loops, remote-viewed futures, prophecy cycles, and evolutionary horizons described? |

---

## Identifier & Schema Conventions

| Artifact | ID Pattern | Scope of Uniqueness | Schema File |
| :--- | :--- | :--- | :--- |
| Macro-Domain | `01-channeling` .. `15-cycles-memory-nonlocal` | Global (fixed 15) | [catalog.schema.json](../schemas/catalog.schema.json) |
| Level 2 Subject | `^[a-z0-9]+(?:-[a-z0-9]+)*$` | Per domain file | [catalog.schema.json](../schemas/catalog.schema.json) |
| Primary Source | `^src-[a-z0-9][a-z0-9-]*$` | Global across all catalogs | [catalog.schema.json](../schemas/catalog.schema.json) |
| Entity / Construct | `^ent-[a-z0-9][a-z0-9-]*$` | Global across all catalogs | [catalog.schema.json](../schemas/catalog.schema.json) |
| Atomic Claim | `^clm-[a-z0-9][a-z0-9-]*$` | Global across all extractions | [extraction.schema.json](../schemas/extraction.schema.json) |
| Cosmology Model | `^cosmo-[a-z0-9][a-z0-9-]*$` | Global across all extractions | [extraction.schema.json](../schemas/extraction.schema.json) |
| Timeline Event | `^tl-[a-z0-9][a-z0-9-]*$` | Global across all extractions | [extraction.schema.json](../schemas/extraction.schema.json) |
| Recursive Deep Dive | `^rh-[a-z0-9][a-z0-9-]*$` | Global across all extractions | [extraction.schema.json](../schemas/extraction.schema.json) |
| Graph Artifact | Nodes & typed edges (`belongs_to`, `mentions`, `agrees_with`, `contradicts`, `cross_references`, `parallels`) | Single compiled graph | [graph.schema.json](../schemas/graph.schema.json) |
