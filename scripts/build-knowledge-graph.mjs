#!/usr/bin/env node
/**
 * Wave 3 Deterministic Knowledge Graph, Convergence Matrix, Master Timeline
 * & Cosmology Comparison Pipeline.
 *
 * Pure Node ESM, zero external dependencies.
 *
 * Inputs:
 *   - data/index/master-catalog.json
 *   - data/index/entity-seed-graph.json
 *   - data/extractions/01-channeling.json .. 15-cycles-memory-nonlocal.json
 *
 * Outputs:
 *   - data/graph/knowledge-graph.json (conforms to schemas/graph.schema.json)
 *   - data/graph/convergence-matrix.json
 *   - data/graph/timeline-master.json
 *   - data/graph/cosmology-comparison.json
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const INDEX_DIR = path.join(ROOT, "data", "index");
const EXTRACTIONS_DIR = path.join(ROOT, "data", "extractions");
const GRAPH_DIR = path.join(ROOT, "data", "graph");

const DOMAIN_IDS = [
  "01-channeling",
  "02-remote-viewing",
  "03-ufo-crashes",
  "04-contact-abduction",
  "05-ancient-myth",
  "06-esotericism",
  "07-afterlife-nde",
  "08-modern-lore",
  "09-interviews-social",
  "10-psychedelics-shamanism",
  "11-megaliths-anomalies",
  "12-consciousness-physics",
  "13-mysticism-astral-energy",
  "14-alchemy-sound-healing",
  "15-cycles-memory-nonlocal",
];

const DOMAIN_METADATA = {
  "01-channeling": {
    label: "Channeling & Mediumship Corpora",
    short_label: "Channeling",
    summary:
      "Trance, conscious, and automatic-writing transmissions purporting non-physical or extraterrestrial authorship (Ra Material, Seth, Cayce, Cassiopaeans, Bashar, Urantia, Oahspe).",
  },
  "02-remote-viewing": {
    label: "Remote Viewing & Non-Local Perception",
    short_label: "Remote Viewing",
    summary:
      "Structured anomalous cognition protocols, declassified military programs (Stargate/SRI/DIA), Gateway Process, civilian RV groups, and empirical psi research.",
  },
  "03-ufo-crashes": {
    label: "UFO/UAP Crashes, Retrievals & Official Records",
    short_label: "UFO/UAP Records",
    summary:
      "Declassified defense and intelligence records, whistleblower testimony, crash-retrieval allegations, radar-visual encounters, and skeptical aerospace analyses.",
  },
  "04-contact-abduction": {
    label: "Contact, Abduction & Experiential Encounters",
    short_label: "Contact & Abduction",
    summary:
      "Close encounters, abduction literature, hypnotic regression archives, classic contactees, CE-5/HICE protocols, NHI typologies, and cognitive-psychological studies.",
  },
  "05-ancient-myth": {
    label: "Ancient Myth, Sacred Texts & Lost-Epoch Lore",
    short_label: "Ancient Myth",
    summary:
      "Historical scriptures, mythologies, apocrypha, flood and cataclysm cycles, megalithic anomalies, and comparative ancient cosmogonies across global traditions.",
  },
  "06-esotericism": {
    label: "Western & Eastern Esotericism & Occult Philosophy",
    short_label: "Esotericism",
    summary:
      "Hermeticism, Kabbalah, Theosophy, Anthroposophy, Rosicrucianism, Neoplatonism, Fourth Way, subtle-body philosophies, and historical-critical scholarship.",
  },
  "07-afterlife-nde": {
    label: "Afterlife, NDEs, OBEs & Reincarnation Research",
    short_label: "Afterlife & NDEs",
    summary:
      "Clinical near-death experience studies, out-of-body exploration, past-life and interlife regressions, empirical reincarnation cases, and dying-brain critiques.",
  },
  "08-modern-lore": {
    label: "Modern Online Lore, Simulation & Contemporary Synthesis",
    short_label: "Modern Lore",
    summary:
      "Internet-era cosmology lore, simulation theory, analytic idealism, prison-planet vs. Earth-as-school debates, SSP narratives, and contemporary podcasts.",
  },
  "09-interviews-social": {
    label: "Interviews, Podcasts, Documentaries & Social Media",
    short_label: "Interviews & Media",
    summary:
      "Long-form podcasts (TOE, New Thinking Allowed, JRE, Lex Fridman), UAP documentaries, broadcast archives, specialist journalism, FOIA litigation, and online research communities.",
  },
  "10-psychedelics-shamanism": {
    label: "Psychedelics, Entheogens & Shamanic Cosmologies",
    short_label: "Psychedelics & Shamanism",
    summary:
      "Clinical DMT/psilocybin neuroscience, entity-encounter surveys, Amazonian vegetalismo and Shipibo cosmologies, ancient mystery sacraments, and REBUS/naturalistic critiques.",
  },
  "11-megaliths-anomalies": {
    label: "Megaliths, Planetary Grids & Space/Archaeological Anomalies",
    short_label: "Megaliths & Anomalies",
    summary:
      "Monumental megalithic engineering, Giza/Baalbek/Puma Punku/Taş Tepeler metrology, ley lines and planetary grids, lunar/Martian anomalies, SETI/Fermi-Zoo hypotheses, and forensic OOPArt audits.",
  },
  "12-consciousness-physics": {
    label: "Consciousness Science, Quantum Foundations & Frontier Physics",
    short_label: "Consciousness & Physics",
    summary:
      "Quantum foundations (Wheeler, Bohm, Everett, AdS/CFT, QBism), Orch-OR and quantum biology, IIT/panpsychism/analytic idealism, warp/wormhole metrics, and time-symmetric retrocausality.",
  },
  "13-mysticism-astral-energy": {
    label: "Mysticism, Astral Projection, Subtle Energy & High Strangeness",
    short_label: "Mysticism & Astral",
    summary:
      "Perennial philosophy and non-dual mysticism, lucid dreaming and OBE/astral projection cartography, Kundalini/chakra/biofield traditions, and Fortean/ultraterrestrial high strangeness.",
  },
  "14-alchemy-sound-healing": {
    label: "Alchemy, Sacred Sound, Cymatics & Mind-Body Healing",
    short_label: "Alchemy & Sound",
    summary:
      "Hermetic alchemy and historical chymistry (Emerald Tablet, Newton, Jung), harmonic cosmology and Nada Brahma, cymatics and archaeoacoustics, 432 Hz/Solfeggio lore, spontaneous remission, placebo neurobiology, biofield and energy-healing trials.",
  },
  "15-cycles-memory-nonlocal": {
    label: "Cosmic Cycles, Non-Local Memory & Non-Human Earth Minds",
    short_label: "Cycles & Earth Minds",
    summary:
      "Cyclical catastrophism (Velikovsky, Hapgood, Laschamp, Miyake, micronova lore), precession and heliobiology, savants, xenoglossy and morphic resonance, filter theory, and plant, fungal, cetacean, cephalopod and Gaian minds.",
  },
};

const CORE_QUESTIONS = [
  {
    id: "origin-of-universe",
    label: "Origin of the Universe",
    summary:
      "How do traditions describe cosmogenesis, prime source/logos, emanation, simulation, or pre-physical origin?",
  },
  {
    id: "dimensions-densities",
    label: "Dimensions, Densities & Reality Layers",
    summary:
      "How is layered reality structured (densities, planes, astral/etheric bodies, focus levels, parallel timelines)?",
  },
  {
    id: "earth-history",
    label: "Earth History & Lost Epochs",
    summary:
      "What narratives exist regarding Earth's deep geological/energetic epochs, cataclysms, pole shifts, and lost continents?",
  },
  {
    id: "human-history",
    label: "Human Origins & Hidden History",
    summary:
      "How do sources explain human origins, genetic/spiritual seeding, ancient civilizations, and hidden historical eras?",
  },
  {
    id: "other-civilizations",
    label: "Non-Human Intelligence & Other Civilizations",
    summary:
      "What non-human intelligences, extraterrestrial/interdimensional species, collectives, or councils are described?",
  },
  {
    id: "afterlife",
    label: "Afterlife, Death & Consciousness Survival",
    summary:
      "What happens to consciousness at bodily death (life review, bardo, astral realms, reincarnation, soul contracts, exit mechanics)?",
  },
  {
    id: "purpose-of-life",
    label: "Purpose of Life & Evolutionary Teleology",
    summary:
      "What teleology, evolutionary curriculum, polarity, awakening, or experiential purpose is attributed to incarnate existence?",
  },
  {
    id: "civilization-management",
    label: "Civilization Management, Secrecy & Stewardship",
    summary:
      "What claims exist about oversight, quarantine, hidden governance, hybridization, disclosure, or energetic stewardship of humanity?",
  },
  {
    id: "time-travel-future",
    label: "Time Travel, Retrocausality & Future Horizons",
    summary:
      "How are non-linear time, retrocausality, temporal loops, remote-viewed futures, prophecy cycles, and evolutionary horizons described?",
  },
];

const ERA_BUCKETS = [
  {
    era_bucket: "cosmic-origin",
    era_rank: 0,
    label: "Cosmic Origin & Primordial Emanation",
    description:
      "Timeless metaphysical foundations, prime source emanations, cosmic eggs, and pre-physical cosmogenesis accounts.",
  },
  {
    era_bucket: "pre-earth-civilizations",
    era_rank: 1,
    label: "Pre-Earth Civilizations & Planetary Incarnations",
    description:
      "Galactic diasporas, earlier planetary evolutions (Venus, Mars, Maldek, Lyra), and esoteric pre-terrestrial planetary epochs.",
  },
  {
    era_bucket: "lost-earth-epochs",
    era_rank: 2,
    label: "Lost Earth Epochs & Antediluvian Cycles",
    description:
      "Narratives of Lemuria, Atlantis, Martian transfers, Younger Dryas cataclysms, early monumental sites, and deep-time prehistory.",
  },
  {
    era_bucket: "ancient-contact",
    era_rank: 3,
    label: "Ancient Contact, Megaliths & Early Scriptures",
    description:
      "Giza monuments, Watchers lore, Mesopotamian flood tablets, Melchizedek, and foundational ancient contact traditions.",
  },
  {
    era_bucket: "historical-esoteric",
    era_rank: 4,
    label: "Historical Esotericism & Classical Texts",
    description:
      "Egyptian Book of the Dead, Rigveda, Plato, Nag Hammadi, Hermetica, Kabbalah, Rosicrucian manifestos, Swedenborg, and 19th-century occultism.",
  },
  {
    era_bucket: "modern-era",
    era_rank: 5,
    label: "Modern Era (1897–Present)",
    description:
      "20th- and 21st-century UAP cases, declassified psi/Stargate programs, modern channeling corpora, clinical NDE studies, and internet-era cosmology lore.",
  },
  {
    era_bucket: "future-horizon",
    era_rank: 6,
    label: "Future Horizons & Eschatological Projections",
    description:
      "Projected contact windows, planetary Harvest/New Earth timelines, probabilistic RV futures, disclosure scenarios, and cosmic renewal cycles.",
  },
];

const ERA_RANK_MAP = Object.fromEntries(
  ERA_BUCKETS.map((e) => [e.era_bucket, e.era_rank])
);

const UNIFIED_STRATA = [
  {
    id: "0-source-absolute",
    rank: 0,
    label: "Source & Unmanifest Absolute",
    short_label: "0. Source / Absolute",
    description:
      "Ineffable prime ground, Infinite Creator, Ein Sof, Brahman, Mind-at-Large, Larger Consciousness System, or Base Reality preceding differentiation.",
  },
  {
    id: "1-subtle-archetypal-unity",
    rank: 1,
    label: "Archetypal Unity & Divine Fullness",
    short_label: "1. Archetypal Unity",
    description:
      "Highest differentiated unity spheres: 6th–7th Density, Pleroma, Atzilut, Satyaloka, Monadic/Atmic planes, Primary Clear Light, and conscious-agent wholes.",
  },
  {
    id: "2-causal-mental-overmind",
    rank: 2,
    label: "Causal, Mental & Oversoul Architectures",
    short_label: "2. Causal / Oversoul",
    description:
      "Oversoul gestalts, I-There/IUOC clusters, causal/mental planes, Beriah, Svarloka, Council of Elders, higher-dimensional bulk, and informational substrates.",
  },
  {
    id: "3-astral-time-space-intermission",
    rank: 3,
    label: "Astral, Time/Space & Intermission Realms",
    short_label: "3. Astral / Time-Space",
    description:
      "Thought-responsive non-physical realms: Time/Space, Framework 2, Focus 15–27, NPMR, Bardo, Yetzirah, Bhuvarloka, Astral plane, LBL spirit world, and New Earth.",
  },
  {
    id: "4-etheric-energetic-interface",
    rank: 4,
    label: "Etheric, Liminal & Perceptual Interface",
    short_label: "4. Etheric / Interface",
    description:
      "Transitional thresholds and coupling layers: Focus 10–12, Hemi-Sync/Schumann resonance, holographic interference grids, CRV signal-line stages, symbolic masks, and portals.",
  },
  {
    id: "5-physical-spacetime-density",
    rank: 5,
    label: "Physical Spacetime & Embodied World",
    short_label: "5. Physical Spacetime",
    description:
      "Consensus waking 3D+1 reality: 1st–3rd Density, Framework 1, PMR/FWAU, Bhurloka, Midgard, Earth epoch, physical traces/radar hardware, and desktop UI icons.",
  },
  {
    id: "6-subterranean-lower-contested",
    rank: 6,
    label: "Subterranean, Underworld & Contested Control Tiers",
    short_label: "6. Lower / Contested",
    description:
      "Underworld trials, subterranean caverns, Archontic planetary spheres, World 96 Moon, Duat gates, covert hybridization/SSP secrecy walls, and Prison Planet framing.",
  },
  {
    id: "7-synthesis-meta-framework",
    rank: 7,
    label: "Meta-Frameworks, Typologies & Comparative Baselines",
    short_label: "7. Meta-Synthesis",
    description:
      "Comparative multi-hypothesis typologies, academic/skeptical baselines, ecological/transformational catalysts, and future-horizon convergence frameworks.",
  },
];

// ============================================================================
// 1. CONVERGENCE MATRIX CLUSTER DEFINITIONS (66 Clusters covering all 834 claims)
// ============================================================================
// Every claim is deterministically assigned to exactly one thematic cluster and
// tagged as either "supporting" (advancing/describing the cluster's primary
// proposition or cross-tradition motif) or "contradicting" (counter-thesis,
// skeptical critique, official denial, or opposing cosmological camp).

const CONVERGENCE_CLUSTERS = [
  // --- ORIGIN OF UNIVERSE (3 clusters) ---
  {
    id: "consciousness-first-and-prime-source",
    title: "Consciousness-First Cosmogenesis, Logos & Prime Source",
    core_question: "origin-of-universe",
    summary:
      "Channeling corpora, ancient Vedantic/Hermetic/Kabbalistic texts, Neoplatonism, and contemporary analytic idealism independently posit a singular non-physical ground or universal mind from which physical reality emanates.",
    agreement_summary:
      "Across 7 domains, traditions converge on a mind-first or emanationist origin (Ra Infinite Creator/Logos, Seth All That Is, Urantia Paradise, Plotinus The One, Poimandres Nous, Nasadiya Sukta, Lurianic Tzimtzum, Theosophical Fohat, Kastrup Mind-at-Large, Faggin irreducible consciousness).",
    contradiction_summary:
      "Internal framing varies between personal/relational divinity, agnostic mystery (Nasadiya Sukta), and impersonal quantum/philosophical idealism, while all stand in tension with reductive physicalism.",
    supporting: [
      "clm-ch-001", "clm-ch-002", "clm-ch-003", "clm-rv-003", "clm-am-001",
      "clm-am-005", "clm-am-006", "clm-am-007", "clm-es-001", "clm-es-002",
      "clm-es-003", "clm-es-004", "clm-es-005", "clm-es-006", "clm-es-007",
      "clm-nd-046", "clm-is-031", "clm-ps-026", "clm-ps-033", "clm-ps-034",
      "clm-ps-036", "clm-cp-008",
    "clm-is-r3-10"],
    contradicting: [],
  },
  {
    id: "simulation-holographic-vs-noncomputational-idealism",
    title: "Simulation Trilemma & Holographic Paradigm vs. Non-Computational Mind",
    core_question: "origin-of-universe",
    summary:
      "Information-theoretic physics, holographic consciousness models, and Bostrom's simulation trilemma propose rendered or computed spacetime, drawing direct philosophical pushback from non-computational idealists.",
    agreement_summary:
      "Wheeler's 'It from Bit', Maldacena's AdS/CFT duality, Wolfram's hypergraphs/Ruliad, Tegmark's MUH, Bostrom's trilemma, Chalmers's virtual realism, Virk's MMORPG analogy, Campbell's digital LCS, McDonnell's Gateway hologram, Gallimore's Alien Information Theory, and Talbot's Bohm-Pribram synthesis all treat spacetime as derived from a deeper informational or holographic layer.",
    contradiction_summary:
      "While sharing anti-naive-realism, computational simulationism clashes sharply with Kastrup's analytic idealism, Faggin's irreducible quantum consciousness, Rovelli's non-conscious relational QM, and Anil Seth's biological predictive-processing model.",
    supporting: [
      "clm-rv-001", "clm-rv-002", "clm-ml-001", "clm-ml-002", "clm-ml-005",
      "clm-ml-006", "clm-ml-007", "clm-ml-009", "clm-ml-010", "clm-ps-010",
      "clm-cp-001", "clm-cp-003", "clm-cp-005", "clm-cp-006", "clm-cp-r3-001",
    ],
    contradicting: [
      "clm-ml-003", "clm-ml-004", "clm-ps-042", "clm-cp-004",
      "clm-cp-r3-002", "clm-cp-r3-003", "clm-cp-r3-004",
    ],
  },
  {
    id: "quantum-foundations-many-worlds-and-observer-debates",
    title: "Quantum Foundations: Many-Worlds, QBism, Potentia & Nature of Time",
    core_question: "origin-of-universe",
    summary:
      "Foundational quantum physics interpretations diverge sharply on measurement, observer agency, branching universes, and whether time is fundamental or emergent.",
    agreement_summary:
      "Everett's unitary Many-Worlds, von Neumann–Wigner measurement chains, QBism's participatory Bayesian agents, Heisenberg's Aristotelian potentia, and quantum-gravity time debates (Barbour's timeless Platonia vs. Smolin's fundamental evolving time) anchor rigorous physical ontology within `12-consciousness-physics`.",
    contradiction_summary:
      "Interpretations disagree fundamentally on collapse vs. unitary branching, observer subjectivity vs. realism, and timeless vs. evolving spacetime.",
    supporting: [
      "clm-cp-002", "clm-cp-007", "clm-cp-009", "clm-cp-010", "clm-cp-020",
    ],
    contradicting: [],
  },
  {
    id: "demiurgic-rupture-and-cosmic-differentiation",
    title: "Primordial Rupture, Demiurgic Creation & Cosmic Differentiation",
    core_question: "origin-of-universe",
    lineage_diffusion: true,
    summary:
      "Several ancient and channeled cosmogonies describe physical manifestation as emerging through cosmic conflict, tragic rupture, or refraction rather than seamless harmonious emanation.",
    agreement_summary:
      "Gnostic Sophia/Demiurge rupture, Enuma Elish cosmic combat (Tiamat), Sitchin's planetary-collision reinterpretation, ACIM's illusory thought of separation, Prism of Lyra refraction, and Oahspe etherean differentiation portray material reality as a fractured or secondary stage.",
    contradiction_summary:
      "Sitchin's planetary-collision reading of Enuma Elish is rejected by Assyriologists, while rupture/illusion cosmogonies contrast with traditions affirming physical matter as purposeful evolution.",
    supporting: [
      "clm-ch-004", "clm-ch-005", "clm-ch-006", "clm-am-002", "clm-am-003", "clm-am-004",
    ],
    contradicting: [],
  },

  // --- DIMENSIONS & DENSITIES (5 clusters) ---
  {
    id: "seven-densities-planes-and-layered-realms",
    title: "Multi-Layered Reality: Seven Densities, Planes, Lokas & Four Worlds",
    core_question: "dimensions-densities",
    summary:
      "Channeled density octaves, Hindu-Puranic lokas, Kabbalistic Four Worlds, Norse Yggdrasil, and Theosophical/Hermetic planes converge on a vertically graded architecture of nested subtle and dense realms.",
    agreement_summary:
      "Six macro-domains independently stratify reality into progressive vibrational or ontological tiers—from dense physical matter through astral/formative and mental/causal planes toward transcendent unity.",
    contradiction_summary:
      "Numbering schemes (4, 7, 9, 14 layers) and whether higher tiers are spatial, vibrational, or purely psychological differ across lineages.",
    supporting: [
      "clm-ch-007", "clm-ch-010", "clm-ch-011", "clm-ch-013", "clm-am-008",
      "clm-am-010", "clm-am-011", "clm-am-012", "clm-es-008", "clm-es-011",
      "clm-es-012", "clm-es-013", "clm-nd-026", "clm-nd-027", "clm-ml-011",
      "clm-ml-012",
    ],
    contradicting: [],
  },
  {
    id: "spacetime-timespace-and-imaginal-interface",
    title: "Space/Time vs. Time/Space, Imaginal Realm & Perceptual Interface",
    core_question: "dimensions-densities",
    summary:
      "Diverse traditions distinguish ordinary linear spacetime from a reciprocal non-local or imaginal medium where dreams, archetypes, synchronistic probabilities, and consciousness interfaces operate.",
    agreement_summary:
      "Ra's space/time–time/space duality, Seth's Frameworks 1–2, Bashar's parallel Earths, Yoga Vasistha's nested dream worlds, Sufi Alam al-Mithal / Ibn Arabi's barzakh, Aboriginal Dreamtime, Bentov's 7 Hz resonance, Myers's filter model, and Hoffman's fitness desktop all treat sensory spacetime as a mediated interface.",
    contradiction_summary:
      "Cognitive interface models (Hoffman) derive from evolutionary game theory without endorsing astral entities or occult planes.",
    supporting: [
      "clm-ch-008", "clm-ch-009", "clm-ch-012", "clm-am-009", "clm-am-013",
      "clm-am-014", "clm-es-014", "clm-nd-025", "clm-nd-031", "clm-ml-008",
      "clm-is-032", "clm-ps-027", "clm-ps-030", "clm-cp-018",
    ],
    contradicting: [],
  },
  {
    id: "orch-or-implicate-order-and-quantum-biology",
    title: "Orch-OR, Bohm Implicate Order & Quantum Biology vs. Decoherence Critiques",
    core_question: "dimensions-densities",
    summary:
      "Quantum-mind theorists, Bohmian physicists, and bioelectric emergence researchers propose nonlocal or quantum-biological substrates for consciousness, tested against thermal decoherence bounds and physics-mysticism critiques.",
    agreement_summary:
      "Bohm's Implicate Order, Pribram's Holonomic Brain, Pauli–Jung unus mundus, Penrose–Hameroff Orch-OR microtubules, 2024 microtubule UV superradiance and Epothilone B experiments, Fisher's Posner spins, Schrödinger/Kauffman negentropy, and Levin's bioelectric morphospace explore deeper physical and biological orders of mind.",
    contradiction_summary:
      "Max Tegmark's 2000 decoherence calculation challenges warm-brain quantum computation, while Victor Stenger critiqued Capra/Zukav's popular Eastern-mysticism physics parallels as metaphorical overreach.",
    supporting: [
      "clm-cp-011", "clm-cp-012", "clm-cp-013", "clm-cp-014", "clm-cp-016",
      "clm-cp-017", "clm-cp-021", "clm-cp-022",
    ],
    contradicting: [
      "clm-cp-015", "clm-cp-019",
    ],
  },
  {
    id: "remote-viewing-efficacy-and-air-debate",
    title: "Remote Viewing, Psi Experiments & the SRI/AIR Replication Debate",
    core_question: "dimensions-densities",
    summary:
      "Laboratory anomalous-cognition studies (SRI, SAIC, PEAR, Global Consciousness Project) and Gateway/CRV protocols report statistical non-local effects, contested vigorously by skeptical methodological audits.",
    agreement_summary:
      "Puthoff & Targ (1974 Nature, 1976 IEEE), Utts's 1995 SAIC statistical evaluation, PEAR Lab REG deviations, Global Consciousness Project coherence, Gateway Hemi-Sync, Sheldrake's morphic resonance, Third Eye Spies, New Thinking Allowed psi dialogues, and DIY practitioner communities point to anomalous mind-matter or non-local correlations.",
    contradiction_summary:
      "Marks & Kammann (1980) documented transcript cueing in early SRI trials; Ray Hyman (1995) disputed Utts citing judge/replication flaws; the 1995 AIR report terminated Star Gate for lacking actionable intelligence value; and Nature rebuked Sheldrake's morphic hypothesis.",
    supporting: [
      "clm-rv-004", "clm-rv-006", "clm-rv-007", "clm-rv-008", "clm-rv-010",
      "clm-rv-011", "clm-rv-013", "clm-rv-014", "clm-rv-015", "clm-is-020",
      "clm-is-035", "clm-is-048",
    ],
    contradicting: [
      "clm-rv-005", "clm-rv-009", "clm-rv-041",
    ],
  },
  {
    id: "subtle-perception-obe-and-neurochemical-models",
    title: "OBE Focus States & Subtle Perception vs. Neurochemical/Clinical Critiques",
    core_question: "dimensions-densities",
    summary:
      "Esoteric thought-forms, clairvoyant magnification, and Monroe Focus Levels describe structured non-physical perception, whereas contemporary neuropharmacology and medical reviews highlight psychedelic and physiological overlaps.",
    agreement_summary:
      "Monroe Focus Levels, Besant/Leadbeater thought-forms and Occult Chemistry, Kastrup's de-dissociation framing, and Eben Alexander's coma narrative argue conscious perception operates beyond ordinary sensory boundaries.",
    contradiction_summary:
      "Timmermann (2018) demonstrated IV DMT overlap with the Greyson NDE Scale, Martial (2019) ranked ketamine semantically closest to NDEs, and investigative medical reporting challenged key details of Eben Alexander's coma claim.",
    supporting: [
      "clm-rv-012", "clm-es-009", "clm-es-010", "clm-nd-028",
    ],
    contradicting: [
      "clm-nd-029", "clm-nd-030", "clm-nd-032",
    "clm-is-r3-13"],
  },
  {
    id: "interdimensional-uap-high-strangeness-and-portals",
    title: "Interdimensional UAP, High Strangeness & Portals vs. Prosaic Explanations",
    core_question: "dimensions-densities",
    summary:
      "Whistleblowers, AAWSAP researchers, and parapsychological ufologists link UAP to holographic/interdimensional bulk physics, portals, and contagious high strangeness, while official and cognitive studies propose plasmas or sleep paralysis.",
    agreement_summary:
      "Grusch's holographic-interdimensional frame, Vallée's folklore-spanning Control System, Keel's ultraterrestrial superspectrum, AAWSAP's 38 exotic-physics DIRDs and Hitchhiker Effect, Sixto Paz Xendra portals, and Chris Bledsoe's orb/Marian parallels treat UAP as a consciousness-linked multidimensional phenomenon.",
    contradiction_summary:
      "The UK Ministry of Defence Condign Report proposed buoyant atmospheric plasmas for many luminous anomalies, while McNally & Clancy (2005) attributed classic bedroom entity encounters to sleep paralysis and hypnagogic hallucinations.",
    supporting: [
      "clm-ufo-021", "clm-ufo-032", "clm-ufo-034", "clm-ufo-035", "clm-ca-007",
      "clm-ca-031", "clm-ca-038", "clm-ca-039", "clm-is-002", "clm-is-003",
      "clm-is-012", "clm-is-022", "clm-is-029", "clm-is-030", "clm-is-036",
    "clm-is-r3-02"],
    contradicting: [
      "clm-ufo-050", "clm-ca-046",
    ],
  },

  // --- EARTH HISTORY (4 clusters) ---
  {
    id: "atlantis-lemuria-and-lost-continents",
    title: "Atlantis, Lemuria & Lost Continents vs. Geological & Philological Consensus",
    core_question: "earth-history",
    summary:
      "Plato's Atlantis dialogues were expanded across Theosophy, Steiner, Cayce, Ra, Farsight RV, and QHHT regressions into elaborate lost-continent histories, directly contradicted by plate tectonics and textual scholarship.",
    agreement_summary:
      "Channeling (Ra, Cayce), esotericism (Blavatsky, Steiner), remote viewing (Farsight), and QHHT regressions (Cannon, Cosme) independently incorporate Atlantis and Lemuria as technologically or ethereally advanced pre-cataclysmic civilizations.",
    contradiction_summary:
      "Historians treat Plato's Atlantis as political allegory, Sclater's Lemuria originated as a defunct 19th-century zoological land-bridge hypothesis, Churchward's Mu rests on discredited Mayan decipherments, and modern oceanography/geology refutes sunken Atlantic/Pacific continents.",
    supporting: [
      "clm-ch-016", "clm-rv-017", "clm-am-017", "clm-es-015", "clm-es-016",
      "clm-es-018", "clm-es-019", "clm-nd-037", "clm-nd-038",
    ],
    contradicting: [
      "clm-am-022", "clm-ch-054",
    "clm-is-r3-03"],
  },
  {
    id: "younger-dryas-deluge-and-cataclysm-cycles",
    title: "Global Deluge Archetypes, Younger Dryas Impact & Earth-Change Cycles",
    core_question: "earth-history",
    summary:
      "Ancient flood chronicles, Göbekli Tepe, Sphinx water-erosion hypotheses, and the Younger Dryas Impact Hypothesis intersect with esoteric pole-shift prophecies, encountering rigorous geological rebuttals.",
    agreement_summary:
      "Mesopotamian Atrahasis/Gilgamesh flood myths, the Sumerian King List divide, Firestone's 2007 YDIH proxies, Schoch's Sphinx precipitation dating, Göbekli Tepe's 9,500 BCE monumentalism, Cayce's Earth changes, and Steiner's planetary epochs highlight deep-time catastrophic transitions.",
    contradiction_summary:
      "Holliday et al. (2023) published a comprehensive multi-disciplinary refutation of Younger Dryas Impact proxies, mainstream geologists explain Sphinx weathering within Old Kingdom timeframes, and Cayce's late-20th-century pole-shift predictions went unrealized.",
    supporting: [
      "clm-am-015", "clm-am-016", "clm-am-018", "clm-am-020", "clm-am-021",
      "clm-es-017", "clm-es-020",
    ],
    contradicting: [
      "clm-am-019",
    ],
  },
  {
    id: "mars-maldek-and-planetary-catastrophes",
    title: "Ancient Mars Civilization, Maldek Destruction & Planetary Transfers",
    core_question: "earth-history",
    summary:
      "Channeled Law of One sessions and the declassified May 1984 CIA Mars remote-viewing transcript both describe a dying ancient Martian civilization whose survivors sought refuge, contrasting with planetary astronomy.",
    agreement_summary:
      "Ra Material sessions (Mars 75,000 BP soul transfer and Maldek's destruction forming the asteroid belt) align thematically with Joe McMoneagle's 1984 CIA Mars 1M B.C. transcript depicting tall figures inside monoliths sending scouts for a new home.",
    contradiction_summary:
      "Planetary science dates Mars's atmospheric loss to ~3.5–4 billion years ago and shows the asteroid belt's mass is far too small and compositionally heterogeneous to represent a shattered terrestrial planet (captured in `clm-ch-054`).",
    supporting: [
      "clm-ch-014", "clm-ch-015", "clm-rv-016", "clm-rv-020", "clm-rv-027",
    ],
    contradicting: [],
    cross_cluster_contradictions: ["clm-ch-054"],
  },
  {
    id: "earth-grid-anomalies-and-physical-trace-events",
    title: "Planetary Grids, Psychic Archaeology & Physical-Trace Encounters",
    core_question: "earth-history",
    lineage_diffusion: true,
    summary:
      "Channeled planetary-grid narratives, psychic archaeology, and physical-trace UAP/radiation incidents explore anomalous interactions with Earth's biosphere and crust.",
    agreement_summary:
      "Living Library frequency-fence lore, Kryon's post-1987 magnetic grid recalibration, Mythi's quarantine/lunar portals, Schwartz's submerged-site psychic archaeology, Operation Prato (1977), Cash-Landrum (1980), and Dalnegorsk (1986) document claimed physical or geophysical anomalies.",
    contradiction_summary:
      "No peer-reviewed geophysical mechanism links geomagnetic shifts to channeled grid teams, and physical-trace UAP cases remain disputed due to incomplete chain-of-custody or conventional explanations.",
    supporting: [
      "clm-ch-017", "clm-ch-018", "clm-ch-019", "clm-rv-018", "clm-ufo-031",
      "clm-ufo-049", "clm-ca-028", "clm-ma-020", "clm-ma-026", "clm-ma-027",
      "clm-ma-029", "clm-ma-042",
    ],
    contradicting: [
      "clm-ma-028", "clm-ma-043",
    ],
  },
  {
    id: "ooparts-pseudoarchaeology-and-cataclysm-audits",
    title: "Lost-Civilization Media & OOPArts vs. Geological & Forensic Audits",
    core_question: "earth-history",
    summary:
      "Popular lost-civilization broadcasts, megaflood analogies, and alleged out-of-place artifacts collide directly with paleoclimatology, cartography, and materials forensics.",
    agreement_summary:
      "In Search Of..., JRE Younger Dryas debates, and J Harlen Bretz's vindicated Channeled Scablands megafloods fuel popular interest in forgotten Pleistocene catastrophes and anomalous relics.",
    contradiction_summary:
      "Wiley's 2024 Gunung Padang retraction, EAA's Bosnian Pyramid refutation, Richat Structure Cretaceous geology, Forbidden Archeology critiques, ice-core/domestication records, Nazca tridactyl forensics, Baghdad Battery/Piri Reis scholarship, and 2008 crystal-skull SEM audits systematically refute claimed lost high-tech relics.",
    supporting: [
      "clm-is-023", "clm-is-024", "clm-ma-030",
    ],
    contradicting: [
      "clm-ma-016", "clm-ma-021", "clm-ma-022", "clm-ma-023", "clm-ma-024",
      "clm-ma-025", "clm-ma-045", "clm-ma-047", "clm-ma-048", "clm-ma-049",
      "clm-ma-050",
    "clm-is-r3-04"],
  },

  // --- HUMAN HISTORY (5 clusters) ---
  {
    id: "great-pyramid-megaliths-and-hall-of-records",
    title: "Great Pyramid, Hall of Records & Ancient High-Tech vs. Egyptology",
    core_question: "human-history",
    summary:
      "Channeled, remote-viewed, and alternative-archaeology traditions depict Giza monuments and ancient temples as non-tomb energy machines or vaults of Atlantean knowledge, refuted by mainstream archaeology and engineering audits.",
    agreement_summary:
      "Ra's thought-form Great Pyramid, Farsight's energy-engineering RV, Cayce's Sphinx Hall of Records and Tuaoi Stone, Schwaller/Dunn's sacred metrology, and von Däniken's ancient-astronaut megalith readings challenge conventional tomb interpretations.",
    contradiction_summary:
      "The 1974 IISc aeronautical study debunked the Vaimanika Shastra's ancient aircraft designs, textual scholarship separates the historical Arabic Emerald Tablet from Doreal's 1939 Atlantean book, and Egyptology anchors Giza firmly in Fourth Dynasty construction.",
    supporting: [
      "clm-ch-020", "clm-rv-019", "clm-am-028", "clm-am-048", "clm-es-023",
    ],
    contradicting: [
      "clm-am-029", "clm-am-030",
    ],
  },
  {
    id: "megalithic-precision-and-lost-tech-vs-archaeology",
    title: "Megalithic Precision & Lost-Tech Claims vs. Experimental Archaeology",
    core_question: "human-history",
    summary:
      "Extraordinary megalithic precision at Giza, Baalbek, Puma Punku, Barabar, and Stonehenge inspires lost-technology hypotheses that are directly tested by epigraphy, radiometric sourcing, and experimental stonework.",
    agreement_summary:
      "Petrie's 1883 Giza metrology, ScanPyramids muon tomography, Dunn's piezoelectric power-plant model, 2023 granite-vase scans, Sphinx weathering debates, Yonaguni disputes, Stonehenge's 750 km Altar Stone transport, and the Antikythera Mechanism highlight genuinely astonishing ancient engineering.",
    contradiction_summary:
      "The Diary of Merer papyri, copper-drill experimental archaeology, Orion orientation checks, DAI Roman Baalbek dates, Puma Punku 3D reconstructions, Inca hammerstone masonry, Mauryan Barabar epigraphy, Rashtrakuta Kailasa records, Taş Tepeler Neolithic networks, Derinkuyu Iron Age dates, Pacific moai/Nan Madol dating, and Nazca AI surveys ground these monuments in documented human craft.",
    supporting: [
      "clm-ma-001", "clm-ma-003", "clm-ma-004", "clm-ma-006", "clm-ma-008",
      "clm-ma-017", "clm-ma-019", "clm-ma-046",
    ],
    contradicting: [
      "clm-ma-002", "clm-ma-005", "clm-ma-007", "clm-ma-009", "clm-ma-010",
      "clm-ma-011", "clm-ma-012", "clm-ma-013", "clm-ma-014", "clm-ma-015",
      "clm-ma-018", "clm-ma-044",
    ],
  },
  {
    id: "shamanic-cosmologies-entheogens-and-ancient-mysteries",
    title: "Shamanic Cosmologies, Teacher Plants & Ancient Entheogens vs. Critical Ethnography",
    core_question: "human-history",
    summary:
      "Indigenous Amazonian, Mazatec, Andean, and Gabonese shamanic lineages intersect with hypotheses of psychoactive sacraments at Eleusis, Vedic Soma, and early Christianity, balanced by ethnographic and ethical critiques.",
    agreement_summary:
      "Amazonian vegetalismo, Shipibo kené/icaros, Eliade's axis mundi, Harner's core shamanism, María Sabina's velada, Chavín San Pedro acoustics, Bwiti iboga, Soma/Haoma, Eleusinian kykeon, Immortality Key, Presocratic incubation, Strassman's theoneurology, Narby's Cosmic Serpent, McKenna's Stoned Ape, Winkelman's biopsychosocial shamanism, and Hanegraaff's entheogenic esotericism document deep cross-cultural entheogenic traditions.",
    contradiction_summary:
      "Richard de Mille exposed Carlos Castaneda's Don Juan books as ethnographic fiction, classicists contest spiked-wine Christian Eucharist claims, and Indigenous leaders critique commercialization and biopiracy in the modern psychedelic renaissance.",
    supporting: [
      "clm-ps-003", "clm-ps-012", "clm-ps-014", "clm-ps-016", "clm-ps-017",
      "clm-ps-018", "clm-ps-019", "clm-ps-020", "clm-ps-021", "clm-ps-022",
      "clm-ps-023", "clm-ps-024", "clm-ps-025", "clm-ps-037", "clm-ps-046",
      "clm-ps-048",
    ],
    contradicting: [
      "clm-ps-038", "clm-ps-047",
    ],
  },
  {
    id: "human-genetic-seeding-anunnaki-and-watchers",
    title: "Human Genetic Seeding, Anunnaki & Watchers vs. Assyriology",
    core_question: "human-history",
    summary:
      "Ancient Near Eastern myths of divine human creation and the Watchers were synthesized with modern channeling, abduction, and ancient-astronaut narratives into ET genetic-engineering theses, challenged by philologists.",
    agreement_summary:
      "Mesopotamian labor-creation epics, 1 Enoch's 200 Watchers, Popol Vuh's iterative humanity, Sitchin's Anunnaki gold-mining thesis, Ra's Yahweh genetic intervention, Marciniak's 12-strand DNA, Prism of Lyra's six star lineages, Urantia's rebellion/Melchizedek, Farsight's ancient manipulation, Meier's Lyran origins, Lacerta's Elohim, and Cannon's Keepers of the Garden describe external shaping of humanity.",
    contradiction_summary:
      "Semiticist Michael Heiser systematically refuted Sitchin's translations of Anunnaki, Nibiru, and cylinder seal VA 243, while paleoanthropology and genomics trace Homo sapiens continuously through terrestrial primate evolution.",
    supporting: [
      "clm-ch-021", "clm-ch-023", "clm-ch-024", "clm-ch-025", "clm-rv-022",
      "clm-ca-005", "clm-am-023", "clm-am-025", "clm-am-026", "clm-am-027",
      "clm-nd-033", "clm-ml-018",
    ],
    contradicting: [
      "clm-am-024",
    ],
  },
  {
    id: "esoteric-provenance-and-historiography",
    title: "Esoteric Textual Provenance, Secret Lineages & Academic Historiography",
    core_question: "human-history",
    summary:
      "Claims of unbroken ancient initiatory transmission (Hermetica, Tarot, Book of Dzyan, Rosicrucianism, Blavatsky phenomena) face rigorous philological and historical-critical examination.",
    agreement_summary:
      "Ra's Egyptian Tarot lineage, Rosicrucian manifestos, Manly P. Hall's perennial encyclopedia, Harrison's 1986 challenge to the SPR Hodgson Report, and Reigle's Tibetan links to the Book of Dzyan defend deeper esoteric continuity or nuance.",
    contradiction_summary:
      "Casaubon's 1614 philology redated the Corpus Hermeticum to the early centuries CE, Yates reframed Hermeticism within Renaissance history, academic scholars dispute Book of Dzyan antiquity, and historians document political misuse of Theosophical Root Race hierarchies.",
    supporting: [
      "clm-ch-022", "clm-es-021", "clm-es-022", "clm-es-024", "clm-ml-017",
      "clm-is-037", "clm-is-044", "clm-is-050", "clm-cp-023", "clm-cp-024",
      "clm-cp-025", "clm-es-r4-012",
    ],
    contradicting: [
      "clm-es-025", "clm-es-026", "clm-ml-016",
    "clm-is-r3-05", "clm-is-r3-06"],
  },
  {
    id: "ufo-hoaxes-and-disinformation-forensics",
    title: "Classic UFO Hoaxes, Disinformation & Credential Forensics",
    core_question: "human-history",
    summary:
      "Archival, forensic, and law-enforcement investigations have flagged multiple foundational crash-retrieval and insider narratives as hoaxes, counterintelligence disinformation, or unverified folklore.",
    agreement_summary:
      "Historical UFO crash and insider narratives (Magenta 1933 RS/33, Trinity 1945, Project Serpo) circulate widely across books and online archives as putative hidden history.",
    contradiction_summary:
      "Archival forensics expose Aurora 1897 as frontier newspaper satire, Aztec 1948 as a confidence scam, FBI analysis declared submitted MJ-12 documents BOGUS, investigators disputed Trinity 1945 witness chronology and Bob Lazar's MIT/Caltech credentials, and Menzel/Klass attributed classic sightings to prosaic causes.",
    supporting: [
      "clm-ufo-003", "clm-ufo-041",
    ],
    contradicting: [
      "clm-ufo-005", "clm-ufo-006", "clm-ufo-011", "clm-ufo-038", "clm-ufo-040",
      "clm-ufo-046",
    ],
  },
  {
    id: "reincarnation-evidence-vs-hypnotic-confabulation",
    title: "Empirical Past-Life Cases (CORT) vs. Hypnotic Confabulation & False Memory",
    core_question: "human-history",
    summary:
      "UVA Division of Perceptual Studies field investigations of young children's past-life memories and esoteric reincarnation doctrines are weighed against memory-malleability and dissociation psychology.",
    agreement_summary:
      "Ian Stevenson's 2,500 CORT cases and 225 birthmark correspondences, Jim Tucker's intermission and James Leininger studies, Helen Wambach's demographic regressions, Kardec's Spiritism, and Cayce's karmic life readings support cross-lifetime continuity.",
    contradiction_summary:
      "Elizabeth Loftus's false-memory trials undercut hypnotic regression historicity, Erlendur Haraldsson noted elevated dissociation traits in some child claimants, Susan Clancy modeled cultural-script confabulation, and `clm-ca-048` establishes the skeptical cognitive benchmark.",
    supporting: [
      "clm-es-033", "clm-es-035", "clm-nd-039", "clm-nd-040", "clm-nd-041",
    ],
    contradicting: [
      "clm-ca-045", "clm-ca-048", "clm-nd-042", "clm-nd-050",
    ],
  },

  // --- OTHER CIVILIZATIONS (6 clusters) ---
  {
    id: "ufo-crash-retrievals-vs-official-denial",
    title: "UFO Crash Retrievals & Whistleblowers vs. Official Government Denials",
    core_question: "other-civilizations",
    summary:
      "Sworn whistleblower testimony, historical crash-retrieval dossiers, and legislative oversight efforts clash head-on with USAF, NASA, and AARO historical reviews finding no verifiable extraterrestrial hardware.",
    agreement_summary:
      "Roswell 1947 press release, Trinity 1945, Kingman 1953, Kecksburg 1965, Rendlesham 1980 Halt memo, Varginha 1996, Grusch 2023 biologics testimony, Karl Nell, Nov 2024 ImCon hearing, 2025 psionic/crash claims, Wilson-Davis memo, Bob Lazar S-4, and Philip Corso allege covert recovery and reverse-engineering of non-human craft.",
    contradiction_summary:
      "USAF 1995/1997 Roswell reports attributed debris to Project Mogul and bodies to test dummies; AARO Vol. 1 (2024) rejected secret alien programs; NASA's 2023 panel found no ET proof; and Condon (1969) ended official Air Force UFO inquiry.",
    supporting: [
      "clm-ufo-001", "clm-ufo-004", "clm-ufo-007", "clm-ufo-008", "clm-ufo-010",
      "clm-ufo-020", "clm-ufo-023", "clm-ufo-024", "clm-ufo-025", "clm-ufo-026",
      "clm-ufo-029", "clm-ufo-037", "clm-ufo-047", "clm-is-001", "clm-is-011",
      "clm-is-013", "clm-is-017",
    "clm-is-r3-08"],
    contradicting: [
      "clm-ufo-002", "clm-ufo-015", "clm-ufo-018", "clm-ufo-019",
    ],
  },
  {
    id: "military-uap-encounters-and-nuclear-nexus",
    title: "Military Radar-Visual UAP, Mass Sightings & Nuclear Anomalies",
    core_question: "other-civilizations",
    summary:
      "Multi-sensor military encounters, nuclear-silo outage reports, and multi-witness schoolyard/mass sightings anchor the empirical UAP debate against optical-artifact and social-priming explanations.",
    agreement_summary:
      "The 2004 USS Nimitz Tic Tac radar-visual encounter (Fravor), East Coast cube-in-sphere reports (Graves), Knuth et al.'s >5,000 g kinematics calculations, 1967 Malmstrom nuclear missile outages, James Fox's military-nuclear dossiers, Socorro 1964, Westall 1966, Ariel School 1994, and the Belgian Wave / Phoenix Lights involve corroborated military, radar, or mass civilian witnesses.",
    contradiction_summary:
      "Mick West models Navy UAP videos as glare, parallax, and gimbal optical artifacts, while skeptical analyses of Ariel School cite priming from a Russian Zenit-2 rocket reentry two nights earlier.",
    supporting: [
      "clm-ufo-027", "clm-ufo-028", "clm-ufo-051", "clm-ca-022", "clm-ca-023",
      "clm-ca-029", "clm-is-009", "clm-is-010", "clm-is-016", "clm-is-018",
      "clm-cp-027",
    ],
    contradicting: [
      "clm-ufo-045", "clm-ca-030",
    ],
  },
  {
    id: "open-science-uap-and-transmedium-studies",
    title: "Open-Science UAP Instrumentation, Forensics & Transmedium Studies",
    core_question: "other-civilizations",
    summary:
      "Emerging scientific and governmental transparency initiatives emphasize instrumented open data, standardized materials forensics, and undersea/transmedium domain monitoring without asserting ET conclusions.",
    agreement_summary:
      "ODNI 2021 (143 unexplained UAP), France's COMETA/GEIPAN open files, Shag Harbour 1967, Tim Gallaudet's transmedium USO blind-spot critique, Nolan & Vallée's forensic material and MRI protocols, the Galileo Project, independent archival YouTube researchers, and crowdsourced wikis establish empirical investigation standards.",
    contradiction_summary:
      "Empirical methodology consensus focused on data standards rather than cosmological claims; no direct internal contradiction.",
    supporting: [
      "clm-ufo-009", "clm-ufo-016", "clm-ufo-017", "clm-ufo-039", "clm-ufo-043",
      "clm-ufo-044", "clm-is-025", "clm-is-028", "clm-is-045", "clm-is-047",
    "clm-is-r3-09"],
    contradicting: [],
  },
  {
    id: "dmt-psychedelic-entities-vs-neuropharmacology",
    title: "DMT & Psychedelic Entity Encounters vs. Neuropharmacology & REBUS",
    core_question: "other-civilizations",
    summary:
      "High-dose clinical DMT volunteers, large-scale surveys, and ayahuasca/Salvia phenomenologists report autonomous hyper-dimensional entities, directly challenged by 5-HT2A receptor pharmacology and predictive-brain neuroscience.",
    agreement_summary:
      "Strassman's clinical DMT trials, the Johns Hopkins N=2,561 entity survey (72% persistent-entity belief), DMTx extended infusions, McKenna's Machine Elves, Shanon's 2,500-session ayahuasca study, Salvia wheel-worlds, and comparative folklore/UFO-abduction parallels document strikingly consistent autonomous-entity phenomenology.",
    contradiction_summary:
      "Simultaneous EEG-fMRI and multivariate EEG show DMT collapses cortical alpha/beta rhythms and transmodal hierarchies; psilocybin decreases DMN blood flow; Nichols proves 5-HT2A agonism necessity; and the REBUS model explains entities as relaxed top-down predictive priors.",
    supporting: [
      "clm-ps-001", "clm-ps-004", "clm-ps-009", "clm-ps-011", "clm-ps-015",
      "clm-ps-035", "clm-ps-045",
    ],
    contradicting: [
      "clm-ps-007", "clm-ps-008", "clm-ps-039", "clm-ps-040", "clm-ps-043",
    ],
  },
  {
    id: "lunar-martian-anomalies-and-fermi-zoo-hypothesis",
    title: "Lunar/Martian Anomalies, Technosignatures & Fermi-Zoo vs. Planetary Science",
    core_question: "other-civilizations",
    summary:
      "Alleged solar-system artifacts, interstellar technosignature hypotheses, and the Fermi-Zoo framework are rigorously tested against high-resolution orbital imaging, Apollo seismology, and astrophysical outgassing models.",
    agreement_summary:
      "Hoagland's Cydonia lore, Bialy & Loeb's 'Oumuamua light-sail hypothesis, NASA R-277 Lunar Transient Phenomena, VASCO's vanishing stars and 1950 optical transients, and Dyson/Fermi-Hart/Ball's Zoo Hypothesis probe potential non-terrestrial artifacts or galactic non-interference.",
    contradiction_summary:
      "MGS/HiRISE imagery resolved the Face on Mars and Phobos Monolith as natural geology; Cassini modeled Iapetus's ridge as a debris ring; Apollo seismology refuted Hollow Moon; Oberg traced Black Knight to an STS-88 blanket; Bergner-Seligman explained 'Oumuamua via H2 outgassing; 2024 Arecibo modeled Wow! as a magnetar maser; and photometry resolved Tabby's Star as chromatic dust.",
    supporting: [
      "clm-is-005", "clm-is-027", "clm-ma-035", "clm-ma-037", "clm-ma-041",
      "clm-cp-026",
    ],
    contradicting: [
      "clm-ma-031", "clm-ma-032", "clm-ma-033", "clm-ma-034", "clm-ma-036",
      "clm-ma-038", "clm-ma-039", "clm-ma-040",
    ],
  },
  {
    id: "nhi-typologies-greys-mantids-and-classic-encounters",
    title: "NHI Typologies (Greys, Mantids, Nordics, Reptilians) & Iconic Cases",
    core_question: "other-civilizations",
    summary:
      "Contactee, abduction, and channeling archives converge on recurring non-human archetypes—Greys, Mantids, Nordics, Reptilians, Tall Whites, and hybrids—while planetary probes and forensic critiques debunk specific claims.",
    agreement_summary:
      "Iconic encounters (Villas Boas 1957, Betty & Barney Hill 1961, Pascagoula 1973, Travis Walton 1975, Allagash 1976), typology analyses (Small/Tall Greys, Mantids, Nordics, Reptilians, Tall Whites), Bashar's Essassani hybrids, Cassiopaean 4D STS reptilians, and Adamski's Venusians populate a shared cross-media bestiary.",
    contradiction_summary:
      "Planetary space probes refuted Adamski's habitable Venus/Mars claims, Kal Korff's 1995 forensic critique exposed Billy Meier hoax elements, and Carl Sagan & Steven Soter showed Marjorie Fish's Zeta Reticuli star-map fit was statistically non-unique.",
    supporting: [
      "clm-ch-027", "clm-ch-028", "clm-ca-001", "clm-ca-019", "clm-ca-021",
      "clm-ca-024", "clm-ca-025", "clm-ca-026", "clm-ca-032", "clm-ca-033",
      "clm-ca-034", "clm-ca-035", "clm-ca-036",
    ],
    contradicting: [
      "clm-ca-002", "clm-ca-006", "clm-ca-020",
    ],
  },
  {
    id: "galactic-federation-orion-and-plural-worlds",
    title: "Galactic Federations, Cosmic Alliances & Plurality of Inhabited Worlds",
    core_question: "other-civilizations",
    lineage_diffusion: true,
    summary:
      "Renaissance philosophy, 19th-century Spiritism, 1950s contactees, channeling corpora, and remote-viewing groups depict inhabited plural worlds organized into competing galactic councils or federations.",
    agreement_summary:
      "Giordano Bruno, Allan Kardec, Oahspe, Alice Bailey (Sanat Kumara), Gurdjieff's cosmic perspective, Ra's Confederation vs. Orion polarity, Council of Nine, Ashtar Command, Monroe's Focus 34/35 Gathering, Farsight's Galactic Federation, Alex Collier, Elena Danaan, Captain Bill/Mythi, and Blue Avians form a continuous lineage of cosmic-council cosmology with clear historical diffusion.",
    contradiction_summary:
      "Scholars trace Ashtar Command to mid-century syncretism of Theosophy, Christology, and saucer lore, while federal litigation (*Goode v. Gaia*) highlighted trademark disputes and uncorroborated Blue Avian / Sphere Being claims.",
    supporting: [
      "clm-ch-026", "clm-ch-029", "clm-ch-030", "clm-ch-031", "clm-rv-028",
      "clm-rv-029", "clm-ca-008", "clm-ca-009", "clm-ca-037", "clm-es-027",
      "clm-es-028", "clm-es-029", "clm-es-030", "clm-es-031", "clm-ml-023",
    ],
    contradicting: [],
  },
  {
    id: "inner-earth-shambhala-cryptoterrestrials-and-moon",
    title: "Inner Earth, Shambhala, Cryptoterrestrials & Lunar/Subterranean Lore",
    core_question: "other-civilizations",
    summary:
      "Indigenous subterranean-refuge myths, Tibetan Shambhala, remote-viewed mountain/lunar bases, and formal cryptoterrestrial hypotheses propose concealed terrestrial or cislunar intelligences, weighed against literary-hoax genealogy.",
    agreement_summary:
      "Hopi Ant People caverns, Kalachakra Shambhala, Andean Viracocha, Pat Price's four subterranean bases, Ingo Swann's Moon far-side Penetration, Mac Tonnies's Cryptoterrestrials, Lomas/Case/Masters (2024) four CTH sub-models, and Lacerta Files converge on hidden non-surface habitats.",
    contradiction_summary:
      "Historical genealogy traces Hollow Earth / Agartha and Admiral Byrd's 'secret polar diary' to 19th-century fiction and modern forgeries, while Walter van Beek (1991) challenged Marcel Griaule's claim of anomalous Dogon Sirius B astronomical lore.",
    supporting: [
      "clm-rv-025", "clm-rv-026", "clm-ca-040", "clm-ca-041", "clm-am-032",
      "clm-am-033", "clm-am-035", "clm-ml-013",
    ],
    contradicting: [
      "clm-am-031", "clm-am-034",
    ],
  },

  // --- AFTERLIFE (4 clusters) ---
  {
    id: "nde-common-core-vs-dying-brain-neurobiology",
    title: "Clinical NDE Phenomenology & Survival Evidence vs. Dying-Brain Science",
    core_question: "afterlife",
    summary:
      "Prospective hospital cardiac-arrest studies, veridical perception debates, and blinded mediumship trials investigate postmortem survival, facing potent neurobiological and super-psi counter-explanations.",
    agreement_summary:
      "Moody's 15 core elements, Greyson's NDE Scale, van Lommel's 18% Lancet study, AWARE II's 21% recalled death experiences, NDERF, Pam Reynolds, Anita Moorjani, the BICS $1.8M survival prize, Windbridge blinded mediumship, and Kenneth Ring's NDE-UFO Omega bridge document consistent anomalous survival motifs.",
    contradiction_summary:
      "AWARE (2014) recorded zero hits on hidden ceiling targets; Borjigin (2023) observed hypoxic gamma surges in dying human brains; Blackmore & French advance dying-brain/anomalistic models; Augustine catalogs living/fictional NDE figures; and Braude argues living-agent 'super-psi' rivals survival.",
    supporting: [
      "clm-nd-001", "clm-nd-002", "clm-nd-003", "clm-nd-005", "clm-nd-006",
      "clm-nd-007", "clm-nd-010", "clm-nd-011", "clm-nd-012", "clm-nd-036",
      "clm-is-019", "clm-is-034", "clm-ps-002", "clm-cp-030", "clm-cp-031",
      "clm-cp-032",
    ],
    contradicting: [
      "clm-nd-004", "clm-nd-013", "clm-nd-014", "clm-nd-015", "clm-nd-016",
      "clm-ps-005", "clm-ps-006", "clm-ps-044", "clm-cp-033",
    "clm-is-r3-14"],
  },
  {
    id: "traditional-afterlife-maps-bardo-duat-and-review",
    title: "Cross-Cultural Afterlife Geography: Bardo, Duat, Myth of Er & Life Review",
    core_question: "afterlife",
    summary:
      "Ancient funerary texts, Western esotericists, channeled corpora, and modern NDEs exhibit striking structural convergence on post-mortem threshold stages, moral life review, and mental-projection realms.",
    agreement_summary:
      "Egyptian Duat & Weighing of the Heart, Tibetan Bardo Thodol (49 days), Plato's Myth of Er, Inanna's seven gates, Gospel of Mary's four powers, Gilgamesh/Popol Vuh underworlds, Katha Upanishad Atman, Garuda Purana, Swedenborg's ruling-love sorting, Theosophical Kama Loka/Devachan, Steiner's backward Kamaloka review, Ra's time/space healing, Seth's simultaneous lives, Urantia Thought Adjusters, Michael soul ages, and empathic NDE life reviews independently chart staged post-mortem transitions.",
    contradiction_summary:
      "Traditions diverge on whether post-mortem judgment leads to final liberation, paradise, second death (Ammit), or cyclical rebirth, though core transitional architecture strongly converges.",
    supporting: [
      "clm-ch-032", "clm-ch-034", "clm-ch-035", "clm-ch-036", "clm-am-036",
      "clm-am-037", "clm-am-038", "clm-am-039", "clm-am-040", "clm-es-032",
      "clm-es-034", "clm-es-036", "clm-nd-017", "clm-nd-018", "clm-nd-019",
      "clm-nd-048", "clm-nd-049", "clm-ps-028",
    ],
    contradicting: [],
  },
  {
    id: "life-between-lives-focus-27-and-soul-contracts",
    title: "Interlife Architecture: Focus 27, Soul Groups, Councils & Veil of Forgetting",
    core_question: "afterlife",
    summary:
      "OBE cartography, Life-Between-Lives hypnotic regressions, channeling, and consciousness VR models independently describe an organized intermission hub featuring healing, soul-group reunion, life planning, and pre-birth forgetting.",
    agreement_summary:
      "Monroe's Focus 27 Reception Center and I-There oversoul, Michael Newton's LBL soul groups/Councils/Ring of Destiny, Dolores Cannon's rest centers and soul schools, Robert Schwartz's soul contracts, Helen Wambach's pre-birth parent surveys, Sundberg/Plato's veil of forgetting, Ra's pre-incarnative veil, and Campbell's iterative VR avatar cycles converge closely across 4 domains.",
    contradiction_summary:
      "Hypnotic regression findings remain vulnerable to demand-characteristic and confabulation critiques (tracked in `reincarnation-evidence-vs-hypnotic-confabulation`), while Prison Planet theorists invert this pedagogical architecture as deceptive.",
    supporting: [
      "clm-ch-033", "clm-rv-031", "clm-rv-032", "clm-rv-034", "clm-nd-020",
      "clm-nd-021", "clm-nd-022", "clm-nd-023", "clm-nd-024",
    ],
    contradicting: [],
  },
  {
    id: "soul-trap-loosh-and-distressing-afterlife-encounters",
    title: "Soul-Trap / Loosh Recycling & Distressing NDEs vs. Academic Gnosticism",
    core_question: "afterlife",
    summary:
      "Modern neo-Gnostic online lore reinterprets Monroe's 'loosh', Archons, distressing NDEs, and remote-viewed death traps as a coerced reincarnation grid, challenged by historical Gnostic scholarship.",
    agreement_summary:
      "Monroe's Focus 24–26 Belief System Territories and 1985 'loosh' rote, Farsight's Death Traps IS-BE RV, Wayne Bush's white-light trap archive, Wes Penre's sovereignty bypass, Icke's Saturn-Moon Matrix, Gurdjieff's 'food for the Moon', distressing/void/hellish NDEs (Bush, Howard Storm), and Strieber/Andreasson visionary-abduction bridges highlight dark or entrapping afterlife motifs.",
    contradiction_summary:
      "Academic scholars of Gnosticism (Justin Sledge, M. David Litwa, April DeConick / Holm) sharply separate late-antique Nag Hammadi Archon theology from 20th-century sci-fi IS-BE and loosh-farming syntheses.",
    supporting: [
      "clm-rv-030", "clm-rv-033", "clm-ca-016", "clm-ca-027", "clm-es-046",
      "clm-nd-008", "clm-nd-009", "clm-ml-029", "clm-ml-030", "clm-ml-031",
      "clm-ml-032", "clm-ml-033", "clm-is-004", "clm-is-049",
    ],
    contradicting: [
      "clm-am-046", "clm-ml-034",
    ],
  },

  // --- PURPOSE OF LIFE (5 clusters) ---
  {
    id: "earth-as-school-vs-prison-planet",
    title: "Teleology Divide: Earth as Evolutionary School vs. Cosmic Prison Planet",
    core_question: "purpose-of-life",
    summary:
      "The sharpest ideological fault line across modern cosmology splits voluntary pedagogical evolution ('Earth as School') against dystopian custodial/soul-trap frameworks ('Prison Planet').",
    agreement_summary:
      "Law of One polarity & Wanderers, Cannon's Three Waves of Volunteers, Hidden Hand's catalyst framing, Monroe's love-as-highest-loosh allegory, Campbell's consciousness entropy reduction, and Chalmers's virtual-life value frame Earth incarnation as meaningful voluntary growth.",
    contradiction_summary:
      "Prison Planet advocates explicitly reject Earth-as-School and Lightworker framing as spiritual gaslighting, aligned with Alien Interview's Old Empire prison, Bramley's Gods of Eden custodial-warfare thesis, and the tri-polar community split.",
    supporting: [
      "clm-ch-037", "clm-ch-038", "clm-rv-035", "clm-rv-036", "clm-nd-047",
      "clm-ml-035", "clm-ml-037", "clm-ml-038", "clm-ml-039", "clm-is-033",
    ],
    contradicting: [
      "clm-am-047", "clm-ml-020", "clm-ml-024", "clm-ml-036", "clm-ml-044",
    ],
  },
  {
    id: "hard-problem-iit-panpsychism-vs-biological-mind",
    title: "Hard Problem, IIT, Panpsychism & Mystical Science vs. Biological Naturalism",
    core_question: "purpose-of-life",
    summary:
      "Contemporary philosophy of mind, integrated information theory, basal cognition, and psychedelic mystical studies argue subjective experience is fundamental, contested by predictive neuroscience and naturalistic philosophy.",
    agreement_summary:
      "Chalmers's Hard Problem, Tononi's IIT 4.0, Goff's Russellian panpsychism, Levin's scale-free cognitive light cones, and Pahnke/Griffiths psilocybin mystical-experience trials treat qualitative awareness as central to reality and meaning.",
    contradiction_summary:
      "The 2025 Nature Cogitate adversarial collaboration challenged both IIT and GNWT; Anil Seth's predictive processing and Evan Thompson's enactivism ground mind in living biology; and Chris Letheby defends naturalistic psychedelic benefits without supernatural metaphysics.",
    supporting: [
      "clm-cp-034", "clm-cp-035", "clm-cp-037", "clm-cp-039", "clm-ps-031",
      "clm-ps-032",
    ],
    contradicting: [
      "clm-cp-036", "clm-cp-038", "clm-ps-041",
    ],
  },
  {
    id: "awakening-self-remembering-and-contemplative-mastery",
    title: "Awakening, Self-Remembering, Non-Dual Liberation & Inner Equilibrium",
    core_question: "purpose-of-life",
    summary:
      "Eastern and Western mystical scriptures, Fourth Way, Anthroposophy, Hermetic training, and nonlocal-mindfulness researchers converge on disciplined self-awareness, ego transcendence, and compassionate service.",
    agreement_summary:
      "Upanishadic Brahman realization, Gnostic spark awakening, Kabbalistic Tikkun Olam, Adapa's wise mortality, Voice of the Silence bodhisattva renunciation, Gurdjieff's self-remembering and Laws of Three/Seven, Steiner's Christ balance of Lucifer/Ahriman, Bardon's elemental equilibrium, Crowley's True Will, Aaron/Q'uo mindfulness-polarity dialogues, Targ's contemplative nonlocal mind, Swann's biomind, and Robert Anton Wilson's anti-dogmatic reality tunnels converge on awakening from mechanical conditioning.",
    contradiction_summary:
      "Traditions vary between world-affirming service (Tikkun Olam, bodhisattva vow), world-transcending renunciation, and individualistic initiatory Will, while sharing an anti-mechanical ethos.",
    supporting: [
      "clm-ch-042", "clm-rv-037", "clm-rv-038", "clm-am-041", "clm-am-042",
      "clm-am-043", "clm-am-044", "clm-es-037", "clm-es-038", "clm-es-039",
      "clm-es-040", "clm-es-041", "clm-es-042", "clm-ml-040",
    ],
    contradicting: [],
  },
  {
    id: "modern-channeling-manifestation-and-ego-undoing",
    title: "Contemporary Channeling Praxis: Excitement, Law of Attraction & ACIM",
    core_question: "purpose-of-life",
    summary:
      "Late-20th-century American channeling lineages articulate distinct practical formulas for navigating personal reality—from active desire alignment to radical ego-undoing—within a single domain.",
    agreement_summary:
      "Bashar's Excitement Formula, Abraham-Hicks's Emotional Guidance Scale and Law of Attraction, and A Course in Miracles' forgiveness-based undoing of ego represent influential single-domain channeling praxes.",
    contradiction_summary:
      "Mainstream psychological and religious-studies scholarship (`clm-ch-053`) interprets contemporary channeling praxis as patterned dissociation and secularized Western esotericism.",
    supporting: [
      "clm-ch-039", "clm-ch-040", "clm-ch-041",
    ],
    contradicting: [],
  },
  {
    id: "abduction-experience-transformation-vs-hybridization-and-trauma",
    title: "Abduction & Contact Experience: Transformational Catalyst vs. Covert Agenda & PTSD",
    core_question: "purpose-of-life",
    summary:
      "Clinicians, regressionists, and survey researchers divide sharply over whether anomalous entity encounters are spiritually transformational, covertly exploitative, or trauma-like cognitive scripts.",
    agreement_summary:
      "John Mack's non-pathological transformational model (and Harvard peer-review inquiry), the FREE 4,200+ experiencer survey, Cannon's benevolent Custodians, Starseed narratives, and the 1992 Roper Poll highlight widespread, often spiritually transformative experiencer reports.",
    contradiction_summary:
      "David Jacobs's covert hybridization/infiltration thesis, Budd Hopkins's reproductive template, and Karla Turner's screen-memory deception argue an adversarial agenda, while Richard McNally (2004) demonstrated genuine PTSD-like physiological arousal from false-memory abduction scripts.",
    supporting: [
      "clm-ca-010", "clm-ca-011", "clm-ca-012", "clm-ca-017", "clm-ca-018",
      "clm-nd-034", "clm-nd-035",
    ],
    contradicting: [
      "clm-ca-013", "clm-ca-014", "clm-ca-015", "clm-ca-047",
    ],
  },
  {
    id: "uap-religion-disclosure-ethics-and-media-ecosystems",
    title: "Sociology of Channeling, Emerging UAP Religion & Disclosure Epistemology",
    core_question: "purpose-of-life",
    lineage_diffusion: true,
    summary:
      "Religious studies scholars, policy institutes, and media analysts examine how UAP disclosure, channeling psychology, copyright law, and digital ecosystems reshape modern belief and public epistemology.",
    agreement_summary:
      "Diana Pasulka's analysis of tech-inflected UFO religiosity, Brown/Hanegraaff/Klimo's scholarship on channeling as secularized esotericism, the Sol Foundation's existential policy framing, Dolan & Zabel's post-disclosure scenarios, early zero-point activism, Urantia's human-compilation copyright ruling, and FOIA vs. podcast ecosystem comparisons map the cultural reception of anomalous claims.",
    contradiction_summary:
      "Analysts highlight deep tension between rigorous FOIA/academic vetting and narrative-driven commercial podcast, YouTube, and Reddit ecosystems.",
    supporting: [
      "clm-ch-047", "clm-ch-053", "clm-ufo-042", "clm-ufo-048", "clm-ufo-052",
      "clm-ml-028", "clm-ml-045", "clm-ml-046", "clm-ml-052",
    ],
    contradicting: [],
  },

  // --- CIVILIZATION MANAGEMENT (4 clusters) ---
  {
    id: "quarantine-hidden-hierarchy-and-divine-councils",
    title: "Planetary Quarantine, Divine Councils & Hidden Spiritual Hierarchies",
    core_question: "civilization-management",
    lineage_diffusion: true,
    summary:
      "Ancient Near Eastern scriptures, Rosicrucian/Theosophical lineages, and modern channeling describe unseen councils, adepts, or quarantine protocols stewarding human civilization behind the scenes.",
    agreement_summary:
      "Ra's Guardians and Law of Confusion quarantine, Urantia's celestial planetary administration, Cassiopaea's 'knowledge protects', Ancient Near Eastern divine councils, Mahatma Letters' Himalayan Brotherhood, Alice Bailey's Externalisation of the Hierarchy and Seven Rays, Rosicrucian Invisible College, George King's Cosmic Masters, and Project World Evacuation share a hidden-stewardship motif.",
    contradiction_summary:
      "Lineages differ on whether invisible hierarchies are benevolent non-interfering guardians, active esoteric reformers, or interventionist councils, and specific evacuation dates (1982) failed to materialize.",
    supporting: [
      "clm-ch-043", "clm-ch-044", "clm-ch-045", "clm-ch-046", "clm-ca-004",
      "clm-am-045", "clm-es-043", "clm-es-044", "clm-es-045", "clm-es-047",
    ],
    contradicting: [],
  },
  {
    id: "cold-war-psi-and-uap-secrecy-institutions",
    title: "Declassified Cold War Psi, UAP Stigma Policy & Congressional Oversight",
    core_question: "civilization-management",
    summary:
      "Declassified military-intelligence archives document both serious Cold War UAP/psi programs and institutional stigma/debunking policies, fueling modern congressional transparency legislation.",
    agreement_summary:
      "The 1972 DIA Cold War 'psi gap' report, 1977–1995 RV cryptonyms, CREST archive provenance caveats, Project Sign's interplanetary split, Project Blue Book's 701 unidentified cases, the 1953 Robertson Panel's debunking directive, and the Schumer-Rounds UAPDA eminent-domain bill document decades of official UAP/psi institutional management.",
    contradiction_summary:
      "Operational practitioners (IRVA) and archive historians distinguish documented Cold War programs from sensationalized pop-esoteric military lore (First Earth Battalion conflations).",
    supporting: [
      "clm-rv-039", "clm-rv-040", "clm-rv-042", "clm-rv-043", "clm-rv-044",
      "clm-ufo-012", "clm-ufo-013", "clm-ufo-014", "clm-ufo-022",
    ],
    contradicting: [],
  },
  {
    id: "secret-space-programs-and-breakaway-civilization",
    title: "Breakaway Civilization Thesis vs. Secret Space Program (SSP) Lore",
    core_question: "civilization-management",
    summary:
      "Historian Richard Dolan's geopolitical Breakaway Civilization model is frequently conflated online with dramatic '20 and Back' Secret Space Program narratives, drawing sharp vetting and legal critiques.",
    agreement_summary:
      "Dolan's Breakaway Civilization thesis, William Tompkins's Nordic-assisted Navy fleet claims, Randy Cramer's Mars Defense Force, Tony Rodrigues's Ceres Colony, Project Camelot whistleblowers, and anonymous Insider/Hidden Hand bloodline threads imagine concealed off-world or elite human power tiers.",
    contradiction_summary:
      "Dolan explicitly separates documented UAP secrecy from unverified SSP claims; *Goode v. Gaia* exposed commercial IP battles and uncorroborated testimonies; and media critics fault Project Camelot for minimal source vetting.",
    supporting: [
      "clm-ufo-036", "clm-ml-019", "clm-ml-022", "clm-ml-025", "clm-ml-026",
      "clm-ml-027", "clm-ml-043", "clm-is-006", "clm-is-007", "clm-ps-029",
    ],
    contradicting: [
      "clm-ml-041", "clm-ml-042",
    ],
  },
  {
    id: "uap-media-disclosure-and-investigative-journalism",
    title: "UAP Media Disclosure & Investigative Journalism vs. FOIA & Forensic Skepticism",
    core_question: "civilization-management",
    summary:
      "Post-2017 UAP journalism, documentary coalitions, and social-media disclosure debates sustain congressional oversight momentum while colliding with adversarial-drone analyses, FOIA audits, and optical debunking.",
    agreement_summary:
      "The 2017 NYT AATIP report, Immaculate Constellation reporting, The Age of Disclosure (2025), Pasulka's technological-religion ethnography, Shawn Ryan's black-budget interviews, specialist outlets (The Debrief, Liberation Times, Ask a Pol), and X/Twitter policy threads drive modern public disclosure narratives.",
    contradiction_summary:
      "The War Zone advances adversarial drone/EW explanations, The Black Vault's FOIA litigation repeatedly corrects viral claims, Mick West/Metabunk models optical artifacts, and The Basement Office scrutinizes AAWSAP/Skinwalker institutional origins.",
    supporting: [
      "clm-is-008", "clm-is-014", "clm-is-015", "clm-is-026", "clm-is-038",
      "clm-is-039", "clm-is-046",
    "clm-is-r3-01"],
    contradicting: [
      "clm-is-040", "clm-is-041", "clm-is-042", "clm-is-043",
    ],
  },
  {
    id: "exotic-propulsion-warp-metrics-and-electrogravitics",
    title: "Warp Metrics, Traversable Wormholes & Metric Engineering vs. Null Lab Tests",
    core_question: "civilization-management",
    summary:
      "General-relativistic warp and wormhole solutions plus defense-commissioned exotic-propulsion studies explore metric engineering, bounded by energy conditions and null experimental audits.",
    agreement_summary:
      "Alcubierre and 2021 positive-energy subluminal warp metrics, Morris–Thorne traversable wormholes, Puthoff's DIA AAWSAP polarizable-vacuum DIRD, and Davis's 2004 AFRL Teleportation Physics Study map theoretical propulsion frontiers.",
    contradiction_summary:
      "2021 FOIA records revealed null lab tests for Salvatore Pais's NAVAIR 'Pais Effect' patents, and Martin Tajmar's 2004 high-vacuum experiments refuted Biefeld-Brown electrogravitics as ionic wind.",
    supporting: [
      "clm-cp-028", "clm-cp-029", "clm-cp-040", "clm-cp-041",
    ],
    contradicting: [
      "clm-cp-042", "clm-cp-043",
    ],
  },
  {
    id: "ce5-contactee-protocols-and-field-controversies",
    title: "Classic Contactee Transmission & CE-5/HICE Protocols vs. Field Critiques",
    core_question: "civilization-management",
    summary:
      "Intentional human-initiated contact movements—from George Van Tassel's 1952 Giant Rock sessions to contemporary CE-5/HICE skywatches—face ongoing debates over flares, commercialization, and cognitive projection.",
    agreement_summary:
      "Van Tassel's Ashtar transmissions and Integratron dome, along with modern CE-5/HICE consciousness-mediated contact protocols, propose humans can deliberately invite peaceful NHI interaction.",
    contradiction_summary:
      "Investigative critics document commercial expedition pricing, unverified flare/satellite misidentifications, and Virtual Experience Hypothesis alternatives questioning literal physical craft.",
    supporting: [
      "clm-ca-003", "clm-ca-043",
    ],
    contradicting: [
      "clm-ca-044",
    ],
  },

  // --- TIME TRAVEL & FUTURE (4 clusters) ---
  {
    id: "harvest-ascension-new-earth-and-cyclical-eschatology",
    title: "Planetary Harvest, New Earth Shift & Cyclical Cosmic Renewal",
    core_question: "time-travel-future",
    summary:
      "Ancient cyclical eschatologies, esoteric future epochs, NDE prophetic visions, and channeled Harvest/New Earth timelines converge on grand periodic planetary transformations.",
    agreement_summary:
      "Ra's 75,000-year Harvest, Bashar's 2026–2033 Open Contact window, Cassiopaea's realm-border Wave, Pleiadian Photon Belt, Puranic Yuga-Kalpa cycles, Yukteswar/Hamlet's Mill precession, Zoroastrian Frashokereti, Norse Ragnarok & Hopi Fourth World renewal, Theosophy's 6th–7th Root Races, Steiner's Jupiter/Venus/Vulcan, Crowley's Aeon of Horus, Oahspe's Kosmon Era, Cayce's Giza opening, Storm/Brinkley NDE prophecies, and Cannon/Coe's New Earth bifurcation articulate epochal renewal arcs.",
    contradiction_summary:
      "Specific short-term prophetic dates (e.g., 2012 Photon Belt shifts) repeatedly pass without observable physical confirmation, prompting symbolic or timeline-split reinterpretations.",
    supporting: [
      "clm-ch-048", "clm-ch-049", "clm-ch-050", "clm-ch-051", "clm-am-049",
      "clm-am-050", "clm-am-051", "clm-am-052", "clm-es-048", "clm-es-049",
      "clm-es-050", "clm-es-051", "clm-es-052", "clm-nd-043", "clm-nd-044",
      "clm-nd-045",
    ],
    contradicting: [],
  },
  {
    id: "precognition-retrocausality-and-extratempestrials",
    title: "Precognition, Retrocausality & Future-Human Models vs. Replication Failures",
    core_question: "time-travel-future",
    summary:
      "Experimental precognition studies, probabilistic remote viewing, and extratempestrial future-human hypotheses explore non-linear time, challenged by failed pre-registered replications and ARV audit gaps.",
    agreement_summary:
      "McMoneagle's probabilistic future RV, Daryl Bem's 2011 JPSP precognition experiments, Radin/Cardeña psi meta-analyses, McDonnell's Gateway time-space speculation, r/remoteviewing blind precognitive standards, Ra's mid-6D future Higher Self, Rendlesham's binary-code future-human theory, Puthoff's ultraterrestrial taxonomy, and Michael Masters's extratempestrial model posit retrocausal or temporal-loop links.",
    contradiction_summary:
      "Pre-registered 2012 replication attempts failed to reproduce Bem's recall effect, and Associative Remote Viewing (ARV) binary forecasting suffers from displacement errors and incomplete pre-registration audits.",
    supporting: [
      "clm-ch-052", "clm-rv-045", "clm-rv-046", "clm-rv-049", "clm-rv-050",
      "clm-ufo-030", "clm-ufo-033", "clm-ca-042", "clm-ml-051", "clm-cp-r3-020",
      "clm-es-r4-010", "clm-es-r4-011",
    ],
    contradicting: [
      "clm-rv-047", "clm-rv-048",
    ],
  },
  {
    id: "time-travel-looking-glass-montauk-and-chronovisor",
    title: "Time-Travel Folklore (Looking Glass, Pegasus, Montauk, Titor) vs. Debunks",
    core_question: "time-travel-future",
    summary:
      "Modern conspiratorial and internet folklore alleging secret time-viewing portals, DARPA jump rooms, and historical time travelers is heavily undercut by naval logs, failed predictions, and forensic photo debunks.",
    agreement_summary:
      "Project Looking Glass's 2012 convergence bottleneck, Andrew Basiago's DARPA Project Pegasus Mars jump rooms, and Al Bielek's Philadelphia–Montauk 2137–2749 narratives form an interlocking online time-travel mythos.",
    contradiction_summary:
      "Naval deck logs rebut the 1943 USS Eldridge Philadelphia Experiment; Montauk underground-portal lore faces hoax and Long Island geology critiques; John Titor's 2000–2001 civil-war predictions failed amid hoax links; Dan Burisch's P-45/P-52/J-Rod claims lack physical corroboration; and Father Ernetti's Chronovisor photo was traced to a modern wooden sculpture.",
    supporting: [
      "clm-ml-047", "clm-ml-048", "clm-ml-050",
    ],
    contradicting: [
      "clm-ml-014", "clm-ml-015", "clm-ml-021", "clm-ml-049", "clm-ps-013", "clm-cp-r3-019",
    ],
  },
  {
    id: "retrocausality-ctcs-and-time-symmetric-physics",
    title: "Closed Timelike Curves & Time-Symmetric Retrocausality vs. Chronology Protection",
    core_question: "time-travel-future",
    summary:
      "Relativistic spacetime metrics, time-symmetric quantum foundations, and experimental presentiment explore backward-in-time boundary correlations, constrained by Hawking's Chronology Protection Conjecture and no-signaling theorems.",
    agreement_summary:
      "Gödel/Tipler and Gott cosmic-string CTC solutions, Jacques et al. (2007) Wheeler delayed-choice confirmation, Aharonov's TSVF and Cramer's Transactional QM, Price & Leifer-Pusey retrocausal foundations, Wargo/Mossbridge presentiment, and McMoneagle's precognitive RV examine time-symmetric physics.",
    contradiction_summary:
      "Novikov self-consistency rules out paradoxes while Hawking's Chronology Protection Conjecture bars macroscopic time machines, and quantum delayed-choice experiments enforce strict no-signaling.",
    supporting: [
      "clm-cp-044", "clm-cp-046", "clm-cp-047", "clm-cp-048", "clm-cp-049",
      "clm-cp-050", "clm-is-021",
    ],
    contradicting: [
      "clm-cp-045", "clm-cp-r3-018",
    ],
  },
  {
    id: "remote-viewing-historical-and-planetary-targets",
    title: "Operational & Exploratory Remote Viewing of Planetary & Historical Enigmas",
    core_question: "time-travel-future",
    summary:
      "Single-domain accounts by SRI and Fort Meade viewers describe blind remote-viewing sessions targeting Jupiter's rings, historical enigmas, and Cold War intelligence sites.",
    agreement_summary:
      "Ingo Swann's 1973 pre-Voyager sketch of Jupiter's rings, Joe McMoneagle's historical-enigma sessions, and Fort Meade operational intelligence anecdotes represent a cohesive single-domain (`02-remote-viewing`) exploratory corpus.",
    contradiction_summary:
      "Single-tradition anecdotal corpus without independent multi-domain corroboration; overall operational intelligence utility was disputed in the 1995 AIR evaluation.",
    supporting: [
      "clm-rv-021", "clm-rv-023", "clm-rv-024",
    ],
    contradicting: [],
  },

  // --- ROUND 3 CLUSTERS (Good/Evil/Lucifer, Conspirituality, Future Finance & AGI) ---
  {
    id: "satan-lucifer-angelology-historical-evolution",
    title: "Historical Evolution of Satan, Lucifer & Angelology Across Abrahamic Traditions",
    core_question: "purpose-of-life",
    summary:
      "Critical biblical scholarship and comparative theology trace how Hebrew ha-satan (divine prosecutor) and Isaiah 14's Helel ben Shahar evolved across Second Temple Enochian literature, New Testament polemics, patristic theodicy, Islamic angelology, and Milton's Paradise Lost.",
    agreement_summary:
      "Historical-critical studies agree that no single monolithic 'fallen Lucifer' figure existed in early Israelite religion; instead, angelic hierarchies (mal'akh, Nine Choirs, Malā'ikah) and adversarial figures (Watchers, Iblīs, Satan) crystallized across centuries of textual synthesis.",
    contradiction_summary:
      "Popular literalist devil-mythologies conflate distinct textual layers (Genesis Serpent, Isaiah 14 Babylonian satire, Job's prosecutor, and Revelation's dragon) that philology keeps separate.",
    supporting: [
      "clm-am-r3-001", "clm-am-r3-002", "clm-am-r3-003", "clm-am-r3-004",
      "clm-am-r3-007", "clm-am-r3-008", "clm-am-r3-009", "clm-am-r3-010",
      "clm-am-r3-011", "clm-am-r3-012",
    ],
    contradicting: [],
  },
  {
    id: "cosmic-dualism-vs-non-dual-and-catalytic-polarity",
    title: "Apocalyptic Cosmic Dualism vs. Gnostic Reversals, Catalytic Polarity & Eastern Non-Dualism",
    core_question: "purpose-of-life",
    summary:
      "Zoroastrian, Qumran, and modern conspirituality frameworks cast reality as an apocalyptic war between absolute Good and Evil, directly contested by Sethian Gnostic inversions, esoteric Luciferianism, Law of One catalytic polarity, and Eastern dharmic/non-dual traditions.",
    agreement_summary:
      "Sethian Gnosticism, Blavatsky/Steiner esotericism, Law of One/Hidden Hand catalytic polarity, Vedic Deva-Asura cycles, Buddhist Māra, and Daoist Yin-Yang reject eternal Manichaean evil in favor of liberation, pedagogical catalyst, or dynamic complementarity.",
    contradiction_summary:
      "Zoroastrian dualism (Ahura Mazda vs. Angra Mainyu), Second Temple apocalypticism (Mastema, Belial), and modern QAnon/Prison Planet conspirituality preserve rigid light-vs-dark cosmic warfare narratives.",
    supporting: [
      "clm-am-r3-013", "clm-am-r3-014", "clm-am-r3-015", "clm-am-r3-016",
      "clm-am-r3-017",
    ],
    contradicting: [
      "clm-am-r3-005", "clm-am-r3-006", "clm-am-r3-018",
    ],
  },
  {
    id: "conspirituality-qanon-pleiadian-shift-vs-sociology",
    title: "Modern Conspirituality, QAnon & 5D Shift Portals vs. Sociological & Stylometric Audits",
    core_question: "civilization-management",
    summary:
      "Internet-era ascension portals (Family of Taygeta, Energetic Synthesis, Ashtar Command) and QAnon drops predict an imminent 5D Shift or political 'Storm,' directly contradicted by stylometry, failed-prophecy psychology, and conspirituality sociology.",
    agreement_summary:
      "Family of Taygeta, Ashtar Command Crew, Energetic Synthesis, and QAnon.pub form an overlapping online ecosystem blending New Age ascension tropes with covert political-awakening narratives.",
    contradiction_summary:
      "Stylometric attribution of Q drops to Paul Furber and Ron Watkins, Ward & Voas (2011) and Beres/Remski/Walker (2023) conspirituality scholarship, Festinger's (1956) cognitive dissonance framework, and appropriation/harm critiques systematically debunk imminent Shift/Storm claims.",
    supporting: [
      "clm-ml-r3-001", "clm-ml-r3-003", "clm-ml-r3-004", "clm-ml-r3-010",
      "clm-cp-r3-012",
    "clm-is-r3-07"],
    contradicting: [
      "clm-ml-r3-002", "clm-ml-r3-005", "clm-ml-r3-006", "clm-ml-r3-011",
      "clm-ml-r3-012", "clm-ml-r3-013", "clm-ml-r3-014", "clm-ml-r3-016",
      "clm-cp-r3-011",
    ],
  },
  {
    id: "banking-crypto-cbdc-evolution-vs-qfs-nesara",
    title: "Monetary Evolution (Bitcoin, Debt Cycles, Tokenized Banking) vs. QFS/NESARA Myths",
    core_question: "civilization-management",
    summary:
      "Empirical finance, central-bank architecture (BIS Unified Ledger, IMF CBDCs, 2008/2023 crisis backstops), and decentralized ledger design point toward gradual multi-rail monetary evolution—directly refuting secret QFS/NESARA reset folklore.",
    agreement_summary:
      "Nakamoto's Bitcoin protocol, Dalio's debt-cycle history, FCIC/Fed crisis reviews, BIS/IMF tokenization blueprints, and financial-fraud advisories converge on institutional evolution, periodic debt restructuring, and regulatory warnings against QFS/Dinar scams.",
    contradiction_summary:
      "QFS2020 and NESARA/GESARA portals assert an imminent covert gold-backed Quantum Financial System erasing global debt, despite zero institutional existence and active scam documentation.",
    supporting: [
      "clm-cp-r3-013", "clm-cp-r3-014", "clm-cp-r3-015", "clm-cp-r3-016",
      "clm-cp-r3-017", "clm-ml-r3-008", "clm-ml-r3-009", "clm-ml-r3-015",
    ],
    contradicting: [
      "clm-ml-r3-007",
    ],
  },
  {
    id: "agi-singularity-alignment-vs-scaling-skepticism",
    title: "AGI, Technological Singularity & Alignment Risk vs. Deep-Learning Scaling Skepticism",
    core_question: "time-travel-future",
    summary:
      "Computer scientists and AI risk researchers project profound transformation and existential alignment risks from frontier AI, tempered by cognitive-science critiques showing deep-learning scaling produces brittle, jagged competence rather than imminent AGI.",
    agreement_summary:
      "Vinge (1993), Kurzweil (2005, 2024), Bostrom (2014), Yudkowsky (2008), and the 2023 CAIS statement emphasize rapid AI capability trajectories and serious governance/alignment stakes (with techno-religious fringes like Levandowski's Way of the Future framing AI as divinity).",
    contradiction_summary:
      "Chollet (2019), Mitchell (2019), and Marcus (2018) argue that current statistical deep-learning architectures lack grounded causal reasoning and general abstraction, challenging imminent Singularity timelines.",
    supporting: [
      "clm-cp-r3-005", "clm-cp-r3-006", "clm-cp-r3-007", "clm-cp-r3-008",
      "clm-cp-r3-009",
    "clm-is-r3-12"],
    contradicting: [
      "clm-cp-r3-010",
    "clm-is-r3-11"],
  },

  // --- ROUND 4 CLUSTERS (Mysticism, Astral/OBE, Kundalini/Biofield, High Strangeness) ---
  {
    id: "perennial-philosophy-and-nondual-mysticism",
    title: "Perennial Philosophy & Non-Dual Mysticism vs. Constructivist & Adverse-Effect Critiques",
    core_question: "origin-of-universe",
    summary:
      "Comparative mystics across Advaita Vedanta, Kashmir Shaivism, Christian apophaticism, Sufism, Zen, Hesychasm, and pragmatic dharma converge on a non-dual Ground and staged contemplative awakening, contested by constructivist philosophy and clinical meditation-risk audits.",
    agreement_summary:
      "Huxley's Perennial Philosophy, William James, Underhill, Meister Eckhart, Teresa of Avila, Rumi, Advaita, Kashmir Shaivism, Huston Smith, Wilber-Combs, Ramana Maharshi, Bernadette Roberts, Hesychasm, Ingram's Progress of Insight, and Dōgen map recurring contemplative stages toward non-dual awareness.",
    contradiction_summary:
      "Steven Katz's constructivist philosophy challenges the existence of an unmediated mystical core, while the Brown University Varieties of Contemplative Experience (VCE) study documents 59 categories of meditation-related adverse effects.",
    supporting: [
      "clm-es-r4-001", "clm-es-r4-002", "clm-es-r4-003", "clm-es-r4-004",
      "clm-es-r4-005", "clm-es-r4-006", "clm-es-r4-007", "clm-es-r4-008",
      "clm-es-r4-009", "clm-my-012", "clm-my-013", "clm-my-014",
      "clm-my-015", "clm-my-027", "clm-my-028", "clm-my-029",
      "clm-my-030", "clm-my-045", "clm-my-048",
    ],
    contradicting: [
      "clm-my-016", "clm-my-026",
    ],
  },
  {
    id: "astral-projection-lucid-dreaming-and-obe",
    title: "Astral Projection, Lucid Dreaming & OBE Cartography vs. TPJ Neurobiology",
    core_question: "dimensions-densities",
    summary:
      "Classic astral projection manuals, Tibetan Dream Yoga, sleep-lab lucid dreaming verification, Maimonides dream telepathy, and precognitive dream logs map navigable non-physical sleep/OBE states, contrasted with right temporoparietal junction (TPJ) stimulation models.",
    agreement_summary:
      "Muldoon & Carrington, Charles Tart's Miss Z lab hit, Bruce/Buhlman Real-Time Zone cartography, LaBerge ocular REM signaling, two-way lucid dream dialogue, Maimonides dream ESP, Seth's dream universe, Tibetan Dream Yoga, and J.W. Dunne's precognitive dreams treat sleep/OBE consciousness as an empirical frontier.",
    contradiction_summary:
      "Direct electrical stimulation of the right temporoparietal junction (TPJ) induces illusory out-of-body sensations, supporting neurobiological models of multisensory body-schema disruption.",
    supporting: [
      "clm-my-001", "clm-my-003", "clm-my-004", "clm-my-005",
      "clm-my-006", "clm-my-007", "clm-my-017", "clm-my-018",
      "clm-my-019", "clm-my-047",
    ],
    contradicting: [
      "clm-my-002",
    ],
  },
  {
    id: "kundalini-chakras-and-subtle-biofield",
    title: "Kundalini, Chakras & Subtle Biofield Models vs. Clinical Falsification & Indology",
    core_question: "purpose-of-life",
    summary:
      "Kundalini awakening reports, Taoist Nei Dan subtle-body alchemy, NIH biofield frameworks, Zero-Point Field hypotheses, and HeartMath coherence studies explore organizing subtle-energy anatomy, tested against blinded clinical trials and historical-critical Indology.",
    agreement_summary:
      "Gopi Krishna's Kundalini accounts, Greyson's NDE physio-kundalini correlations, Taoist Diamond Body alchemy, NIH biofield constructs, Zero-Point Field memory hypotheses, and HeartMath HRV/Global Coherence models link somatic energy regulation to consciousness transformation.",
    contradiction_summary:
      "Emily Rosa's 1998 JAMA trial falsified manual Therapeutic Touch field detection, critics debunk Joe Dispenza's quantum-healing rhetoric as amplified placebo, and critical Indology shows classical yoga taught diverse chakra counts rather than one universal 7-chakra system.",
    supporting: [
      "clm-es-r4-013", "clm-my-008", "clm-my-021", "clm-my-023",
      "clm-my-025", "clm-my-031", "clm-my-042",
    ],
    contradicting: [
      "clm-my-009", "clm-my-032", "clm-my-043",
    ],
  },
  {
    id: "high-strangeness-forteana-and-trickster",
    title: "High Strangeness, Forteana & Trickster Folklore vs. Infrasound & Base-Rate Audits",
    core_question: "other-civilizations",
    summary:
      "Fortean archives, John Keel's ultraterrestrial superspectrum, Celtic fairy-abduction and Djinn parallels, AAWSAP Hitchhiker reports, RSPK poltergeists, and Kripal's semiotic humanities frame paranormal anomalies as a single trickster-like continuum, challenged by environmental and statistical audits.",
    agreement_summary:
      "Charles Fort, John Keel, Vallée & Aubeck's 500 pre-1880 aerial wonders, Celtic Fairy-Faith, Djinn interdimensional lore, SPR crisis apparitions, William Roll's RSPK, Enfield, Skinwalker Hitchhiker reports, Joshua Cutchin, Brad Steiger, Collins Elite, and Jeffrey Kripal highlight recurring multi-modal high strangeness.",
    contradiction_summary:
      "19 Hz infrasound and suggestibility account for many localized hauntings and sensed presences, while Search-and-Rescue base-rate audits rebut Missing 411 wilderness disappearance anomaly claims.",
    supporting: [
      "clm-es-r4-014", "clm-my-010", "clm-my-020", "clm-my-022",
      "clm-my-024", "clm-my-033", "clm-my-034", "clm-my-035",
      "clm-my-036", "clm-my-038", "clm-my-039", "clm-my-040",
      "clm-my-041", "clm-my-044", "clm-my-046",
    ],
    contradicting: [
      "clm-my-011", "clm-my-037",
    ],
  },

  // --- ROUND 6 CLUSTERS (Alchemy & Sound, Mind-Body Healing, Cycles, Non-Local Memory, Earth Minds) ---
  {
    id: "alchemy-hermetic-transformation-vs-chemistry",
    title: "Hermetic Alchemy & the Great Work vs. Historical Chymistry & Provenance Audits",
    core_question: "human-history",
    summary:
      "The Emerald Tablet's as-above-so-below axiom, Burckhardt's cosmic alchemy, Fulcanelli's cathedral hermeneutics, Newton's chymical corpus, and Jung's unus mundus read alchemy as spiritual-cosmic transformation, while historians of chymistry recover it as laboratory science and expose legendary attributions.",
    agreement_summary:
      "The Emerald Tablet and Corpus Hermeticum, Titus Burckhardt, Fulcanelli's Le Mystere des Cathedrales, Newton's million-word alchemical manuscripts, and Jung's Mysterium Coniunctionis treat the opus as a homology of soul, matter, and cosmos.",
    contradiction_summary:
      "Newman and Principe show alchemy was systematic chymistry feeding corpuscular matter theory, the Flamel legend is a 1612 construction, the Summa perfectionis was a Latin (Pseudo-Geber) composition, and Ormus/monoatomic-gold claims lack chemical support.",
    supporting: [
      "clm-al-001", "clm-al-002", "clm-al-020", "clm-al-023", "clm-al-048",
    ],
    contradicting: [
      "clm-al-019", "clm-al-021", "clm-al-022", "clm-al-025",
    ],
  },
  {
    id: "sacred-sound-cymatics-and-archaeoacoustics",
    title: "Harmonic Cosmos, Nada Brahma, Cymatics & Archaeoacoustics vs. Frequency-Lore Audits",
    core_question: "origin-of-universe",
    summary:
      "Plato's harmonic World Soul, Boethius and Kepler's musica universalis, Nada Brahma, Jenny's cymatics, OM-chanting and binaural-beat studies, and Neolithic/Chavin chamber acoustics frame sound as a formative cosmic principle, contested by physics and music-history audits of popular frequency lore.",
    agreement_summary:
      "Timaeus harmonic ratios, Boethius's tripartite music, Kepler's Harmonices Mundi, Indic anahata nada and AUM, cymatic pattern formation, OM-chanting limbic deactivation, binaural-beat meta-analyses, 110 Hz chamber resonances, and Chavin pututu acoustics converge on vibration as an ordering principle.",
    contradiction_summary:
      "The Pythagorean hammer legend is physically false, 432 Hz is one of many historical pitch standards with only inconclusive health data, Solfeggio frequencies are a late-20th-century invention, and Coral Castle sound-levitation is later lore.",
    supporting: [
      "clm-al-003", "clm-al-004", "clm-al-005", "clm-al-006", "clm-al-010",
      "clm-al-011", "clm-al-013", "clm-al-014", "clm-al-015", "clm-al-016",
      "clm-al-047",
    ],
    contradicting: [
      "clm-al-024", "clm-al-026", "clm-al-027", "clm-al-028", "clm-al-046",
    ],
  },
  {
    id: "spontaneous-remission-placebo-and-biofield",
    title: "Spontaneous Remission, Placebo Neurobiology & Mind-Body Healing vs. Null Trials & Pseudo-Devices",
    core_question: "purpose-of-life",
    summary:
      "Remission registries, opioid-mediated placebo analgesia, open-label and sham-surgery placebos, the relaxation response, psychoneuroimmunology, and lifestyle reversal trials document real mind-body healing pathways, while distant prayer, Reiki, water memory, radionics, and belief-biology overreach fail controlled tests.",
    agreement_summary:
      "IONS's 3,500+ remission references, Turner's Radical Remission factors, naloxone-reversible placebo analgesia, open-label placebo in IBS, sham arthroscopy, Benson's relaxation response, Ader-Cohen conditioned immunosuppression, the Ornish Lifestyle Heart Trial, and qigong/tai chi reviews show context, expectation, and practice measurably alter physiology.",
    contradiction_summary:
      "Benveniste's water memory failed replication, infection-triggered immunity explains many regressions, Spiegel's survival effect and the STEP prayer trial were null, Cochrane finds placebo small for objective outcomes, Lipton's epigenetic claims overreach, Reiki evidence is insufficient, and Abrams radionics and Emoto water crystals lack blinded support.",
    supporting: [
      "clm-al-029", "clm-al-030", "clm-al-034", "clm-al-036", "clm-al-037",
      "clm-al-038", "clm-al-040", "clm-al-041", "clm-al-043",
    ],
    contradicting: [
      "clm-al-007", "clm-al-031", "clm-al-032", "clm-al-033", "clm-al-035",
      "clm-al-039", "clm-al-042", "clm-al-044", "clm-al-045",
    ],
  },
  {
    id: "cyclical-catastrophism-laschamp-and-micronova",
    title: "Cyclical Catastrophism, Laschamp, Miyake & Micronova Resets vs. Uniformitarian Geophysics",
    core_question: "earth-history",
    summary:
      "Velikovsky's planetary near-collisions, Hapgood's crustal displacement, LaViolette's galactic superwaves, Laschamp-excursion and Miyake-event records, Chizhevsky's heliobiology, Hamlet's Mill precession, and Sun-driven micronova lore depict Earth history as punctuated by cosmic resets, against Milankovitch gradualism and geophysical reversal timescales.",
    agreement_summary:
      "Worlds in Collision and Earth in Upheaval, Earth's Shifting Crust, LaViolette's superwave model and Earth Under Fire, Cooper et al.'s 2021 Laschamp reconstruction, Miyake 14C spikes, Vogt/Davidson micronova cycles, Chizhevsky's solar-history correlations, Hamlet's Mill, and Carrington-class storm risk emphasize episodic cosmic forcing.",
    contradiction_summary:
      "Milankovitch orbital cycles confirmed by Hays, Imbrie and Shackleton pace ice ages gradually, modern heliobiology finds weak or inconsistent solar-social links, and paleomagnetic reversals take thousands of years, contradicting imminent pole-shift forecasts.",
    supporting: [
      "clm-cm-001", "clm-cm-002", "clm-cm-003", "clm-cm-005", "clm-cm-006",
      "clm-cm-007", "clm-cm-008", "clm-cm-011", "clm-cm-014", "clm-cm-036",
      "clm-cm-040",
    ],
    contradicting: [
      "clm-cm-004", "clm-cm-037", "clm-cm-042",
    ],
  },
  {
    id: "nonlocal-memory-savants-and-xenoglossy",
    title: "Non-Local Memory, Savants, Xenoglossy & Filter Theory vs. Neural Plasticity & Controlled Tests",
    core_question: "afterlife",
    summary:
      "Acquired savant syndrome, responsive xenoglossy, Penfield's dualist conclusion, James-Myers filter theory, Jill Bolte Taylor's stroke unity, Sheldrake's morphic resonance, and twin/autism telepathy claims suggest memory and mind extend beyond the brain, challenged by controlled replications and split-brain neuroscience.",
    agreement_summary:
      "Treffert's latent genetic memory, Stevenson's Xenoglossy and Unlearned Language, Penfield's Mystery of the Mind, Irreducible Mind's transmission model, My Stroke of Insight, A New Science of Life, morphic fields as evolving habits, Playfair's twin telepathy, and Powell's ESP Enigma posit non-local or filter-based memory.",
    contradiction_summary:
      "Wiseman, Smith and Milton's controlled Jaytee trials found no anticipatory effect, and Sperry-Gazzaniga callosotomy studies show awareness divisible along neural lines.",
    supporting: [
      "clm-cm-016", "clm-cm-022", "clm-cm-024", "clm-cm-025", "clm-cm-026",
      "clm-cm-027", "clm-cm-029", "clm-cm-030", "clm-cm-043",
    ],
    contradicting: [
      "clm-cm-028", "clm-cm-047",
    ],
  },
  {
    id: "nonhuman-earth-minds-plants-cetaceans-gaia",
    title: "Non-Human Earth Minds: Cetaceans, Cephalopods, Plants, Fungi & Gaia vs. Replication & Field Critiques",
    core_question: "other-civilizations",
    summary:
      "Lilly's dolphin intelligence, sperm-whale coda structure, Herzing's CHAT field work, Godfrey-Smith's octopus minds, Gagliano's plant learning, the Cambridge Declaration, Ed Yong's Umwelt, Margulis's symbiogenesis, and Lovelock's Gaia treat Earth as host to multiple non-human intelligences, tested against failed replications and mycorrhizal-network critiques.",
    agreement_summary:
      "Lovelock-Margulis Gaia, Man and Dolphin, Sharma et al.'s 2024 coda analysis, the Wild Dolphin Project, Other Minds, Mimosa habituation, the 2012 Cambridge and 2024 New York Declarations, Gaian civilization-disturbance framing, symbiogenesis, and An Immense World broaden consciousness beyond humans.",
    contradiction_summary:
      "Horowitz, Lewis and Gasteiger's Science replication failed to confirm Backster's primary perception, and Karst et al. dispute claims that mother trees share resources through fungal networks.",
    supporting: [
      "clm-cm-009", "clm-cm-018", "clm-cm-019", "clm-cm-020", "clm-cm-021",
      "clm-cm-031", "clm-cm-034", "clm-cm-035", "clm-cm-044", "clm-cm-046",
    ],
    contradicting: [
      "clm-cm-032", "clm-cm-033",
    ],
  },
];

// Round 6 cross-domain placements: Domain 14/15 claims that fit established
// thematic clusters are appended here (keeping each claim in exactly one cluster).
const ROUND6_EXISTING_CLUSTER_ASSIGNMENTS = {
  "kundalini-chakras-and-subtle-biofield": {
    supporting: ["clm-al-009"],
    contradicting: ["clm-al-008"],
  },
  "subtle-perception-obe-and-neurochemical-models": {
    supporting: ["clm-al-012"],
    contradicting: [],
  },
  "great-pyramid-megaliths-and-hall-of-records": {
    supporting: ["clm-al-017", "clm-cm-012", "clm-cm-013"],
    contradicting: ["clm-al-018"],
  },
  "younger-dryas-deluge-and-cataclysm-cycles": {
    supporting: [],
    contradicting: ["clm-cm-010"],
  },
  "harvest-ascension-new-earth-and-cyclical-eschatology": {
    supporting: ["clm-cm-041"],
    contradicting: ["clm-cm-015", "clm-cm-039"],
  },
  "reincarnation-evidence-vs-hypnotic-confabulation": {
    supporting: ["clm-cm-023"],
    contradicting: [],
  },
  "hard-problem-iit-panpsychism-vs-biological-mind": {
    supporting: ["clm-cm-017", "clm-cm-038", "clm-cm-045"],
    contradicting: [],
  },
  "astral-projection-lucid-dreaming-and-obe": {
    supporting: [],
    contradicting: ["clm-cm-048"],
  },
};
for (const [clusterId, add] of Object.entries(ROUND6_EXISTING_CLUSTER_ASSIGNMENTS)) {
  const def = CONVERGENCE_CLUSTERS.find((c) => c.id === clusterId);
  if (!def) throw new Error(`Round 6 assignment targets unknown cluster ${clusterId}`);
  def.supporting = [...def.supporting, ...add.supporting];
  def.contradicting = [...def.contradicting, ...add.contradicting];
}

// ============================================================================
// 2. COSMOLOGY LAYER -> 8 UNIFIED ONTOLOGICAL STRATA MAPPING
// ============================================================================
// Explicit deterministic mapping for every cosmology_model layer index (all 165 layers)
// to ensure zero ambiguity and crisp comparative side-by-side alignment.

const COSMOLOGY_LAYER_STRATA = {
  // 01-channeling
  "cosmo-ch-ra-densities": [
    "5-physical-spacetime-density",       // L1 First Density
    "5-physical-spacetime-density",       // L2 Second Density
    "5-physical-spacetime-density",       // L3 Third Density
    "3-astral-time-space-intermission",   // L4 Fourth Density
    "2-causal-mental-overmind",           // L5 Fifth Density
    "1-subtle-archetypal-unity",          // L6 Sixth Density
    "1-subtle-archetypal-unity",          // L7 Seventh Density
    "0-source-absolute",                  // L8 Eighth Density / Next Octave
  ],
  "cosmo-ch-seth-frameworks": [
    "5-physical-spacetime-density",       // Framework 1
    "3-astral-time-space-intermission",   // Framework 2
    "3-astral-time-space-intermission",   // Probable Systems
    "3-astral-time-space-intermission",   // Inner Senses & Dream World
    "2-causal-mental-overmind",           // Entity / Oversoul
    "0-source-absolute",                  // All That Is
  ],
  "cosmo-ch-urantia-universe": [
    "0-source-absolute",                  // Isle of Paradise
    "1-subtle-archetypal-unity",          // Havona
    "2-causal-mental-overmind",           // Seven Superuniverses
    "2-causal-mental-overmind",           // Local Universe of Nebadon
    "3-astral-time-space-intermission",   // Satania & Mansion Worlds
    "7-synthesis-meta-framework",         // Four Outer Space Levels
  ],
  "cosmo-ch-prism-of-lyra": [
    "1-subtle-archetypal-unity",          // Origin: The Prism / Lyra
    "2-causal-mental-overmind",           // Branch 1: Vega
    "6-subterranean-lower-contested",     // Branch 2: Orion (polarity crucible)
    "2-causal-mental-overmind",           // Branch 3: Sirius
    "3-astral-time-space-intermission",   // Branch 4: Pleiades
    "6-subterranean-lower-contested",     // Branch 5: Zeta Reticuli
    "5-physical-spacetime-density",       // Integration: Earth (Gaia)
  ],

  // 02-remote-viewing
  "cosmo-rv-monroe-focus-levels": [
    "5-physical-spacetime-density",       // Focus 1 (C1)
    "4-etheric-energetic-interface",      // Focus 10
    "4-etheric-energetic-interface",      // Focus 12
    "3-astral-time-space-intermission",   // Focus 15
    "4-etheric-energetic-interface",      // Focus 21 Bridge
    "6-subterranean-lower-contested",     // Focus 24-26 Belief System Territories
    "3-astral-time-space-intermission",   // Focus 27 Park / Reception Center
    "2-causal-mental-overmind",           // Focus 34/35 The Gathering
    "2-causal-mental-overmind",           // Focus 42 I-There Cluster
  ],
  "cosmo-rv-gateway-holographic": [
    "5-physical-spacetime-density",       // L1 Physical Matter & Biological Transducer
    "4-etheric-energetic-interface",      // L2 Hemi-Sync & Brainwave Coherence
    "4-etheric-energetic-interface",      // L3 Energy Grid & Universal Hologram
    "3-astral-time-space-intermission",   // L4 Time-Space Dimension ('Click-Out')
    "0-source-absolute",                  // L5 The Absolute & Cosmic Egg Torus
  ],
  "cosmo-rv-campbell-lcs": [
    "5-physical-spacetime-density",       // L1 Physical Matter Reality (PMR)
    "5-physical-spacetime-density",       // L2 Free Will Awareness Unit (FWAU)
    "2-causal-mental-overmind",           // L3 Individuated Unit of Consciousness (IUOC)
    "3-astral-time-space-intermission",   // L4 Nonphysical Matter Reality (NPMR)
    "0-source-absolute",                  // L5 Larger Consciousness System (LCS)
  ],
  "cosmo-rv-crv-signal-line": [
    "4-etheric-energetic-interface",      // Stage I Ideogram
    "4-etheric-energetic-interface",      // Stage II Sensory Impressions
    "4-etheric-energetic-interface",      // Stage III Dimensional Sketching
    "3-astral-time-space-intermission",   // Stage IV Emotional/Intangible Matrix
    "2-causal-mental-overmind",           // Stage V Data Interrogation
    "5-physical-spacetime-density",       // Stage VI 3D Physical Modeling
  ],

  // 03-ufo-crashes
  "cosmo-ufo-vallee-control-system": [
    "5-physical-spacetime-density",       // L1 Physical Trace & Hardware
    "4-etheric-energetic-interface",      // L2 Socio-Cultural Interface (Symbolic Mask)
    "6-subterranean-lower-contested",     // L3 Cybernetic Control Loop & Disinformation
    "3-astral-time-space-intermission",   // L4 Interdimensional / Coexisting Source Realm
  ],
  "cosmo-ufo-grusch-holographic-nhi": [
    "5-physical-spacetime-density",       // L1 Observed 3D+1 Projection & Biologics
    "4-etheric-energetic-interface",      // L2 Boundary / Lower-Dimensional Interface
    "2-causal-mental-overmind",           // L3 Higher-Dimensional Bulk
  ],
  "cosmo-ufo-aawsap-high-strangeness": [
    "5-physical-spacetime-density",       // L1 Defense Aerospace & Kinetic Domain
    "4-etheric-energetic-interface",      // L2 Physiological & Neuro-Biological Effects
    "6-subterranean-lower-contested",     // L3 Contagious Hitchhiker & Poltergeist
    "4-etheric-energetic-interface",      // L4 Exotic Spacetime & Portal Mechanics
  ],
  "cosmo-ufo-dolan-breakaway": [
    "5-physical-spacetime-density",       // L1 Public Consensus Reality
    "6-subterranean-lower-contested",     // L2 National Security Buffer
    "6-subterranean-lower-contested",     // L3 USAPs
    "6-subterranean-lower-contested",     // L4 Divergent Breakaway Civilization
  ],

  // 04-contact-abduction
  "cosmo-ca-nhi-origin-matrix": [
    "7-synthesis-meta-framework",         // Tier 1 ETH
    "7-synthesis-meta-framework",         // Tier 2 Ultraterrestrial / Interdimensional
    "6-subterranean-lower-contested",     // Tier 3 Cryptoterrestrial Hypothesis
    "7-synthesis-meta-framework",         // Tier 4 Extratempestrial (Future-Human)
    "7-synthesis-meta-framework",         // Tier 5 Psychosocial & Cognitive-Neurobiological
  ],
  "cosmo-ca-mack-free-consciousness": [
    "5-physical-spacetime-density",       // L1 Consensus Physical Spacetime
    "4-etheric-energetic-interface",      // L2 Transitional Liminal & Energy States
    "3-astral-time-space-intermission",   // L3 Multidimensional Contact Realm
    "7-synthesis-meta-framework",         // L4 Transformational & Ecological Catalyst
  ],
  "cosmo-ca-jacobs-hybridization": [
    "6-subterranean-lower-contested",     // L1 Insectoid / Mantid Supervisors
    "6-subterranean-lower-contested",     // L2 Tall Greys
    "6-subterranean-lower-contested",     // L3 Small Greys
    "6-subterranean-lower-contested",     // L4 Hybrids & Hubrids
    "5-physical-spacetime-density",       // L5 Human Experiencers & Screen-Memory
  ],

  // 05-ancient-myth
  "cosmo-am-vedic-lokas-yugas": [
    "1-subtle-archetypal-unity",          // L1 Satyaloka (Brahmaloka)
    "2-causal-mental-overmind",           // L2 Tapaloka & Janaloka
    "2-causal-mental-overmind",           // L3 Maharloka & Svarloka
    "3-astral-time-space-intermission",   // L4 Bhuvarloka
    "5-physical-spacetime-density",       // L5 Bhurloka (Earth Realm)
    "6-subterranean-lower-contested",     // L6 Upper Patala
    "6-subterranean-lower-contested",     // L7 Lower Patala / Nagaloka
  ],
  "cosmo-am-gnostic-pleroma-archons": [
    "0-source-absolute",                  // L1 Invisible Spirit (Monad) & Barbelo
    "1-subtle-archetypal-unity",          // L2 The Pleroma (Aeons)
    "3-astral-time-space-intermission",   // L3 The Ogdoad (Repentant Sophia)
    "6-subterranean-lower-contested",     // L4 Seven Planetary Heavens (Archons)
    "5-physical-spacetime-density",       // L5 Material Cosmos & Physical Earth
  ],
  "cosmo-am-kabbalistic-four-worlds": [
    "0-source-absolute",                  // L1 Ein Sof & Tzimtzum
    "1-subtle-archetypal-unity",          // L2 Olam ha-Atzilut
    "2-causal-mental-overmind",           // L3 Olam ha-Beriah
    "3-astral-time-space-intermission",   // L4 Olam ha-Yetzirah
    "5-physical-spacetime-density",       // L5 Olam ha-Assiah
  ],
  "cosmo-am-norse-hopi-comparative": [
    "2-causal-mental-overmind",           // L1 Upper Celestial (Asgard/Vanaheim)
    "5-physical-spacetime-density",       // L2 Middle Earth (Midgard / Hopi 4th World)
    "6-subterranean-lower-contested",     // L3 Liminal & Subterranean Refuge (Ant People)
    "6-subterranean-lower-contested",     // L4 Deep Underworld (Helheim / Niflheim)
  ],

  // 06-esotericism
  "cosmo-es-theosophical-seven-planes-races": [
    "0-source-absolute",                  // L7 Adi / Divine Plane
    "1-subtle-archetypal-unity",          // L6 Monadic / Anupadaka
    "1-subtle-archetypal-unity",          // L5 Atmic (Spiritual)
    "2-causal-mental-overmind",           // L4 Buddhic (Intuitional)
    "2-causal-mental-overmind",           // L3 Mental (Manasic)
    "3-astral-time-space-intermission",   // L2 Astral (Emotional / Kama)
    "5-physical-spacetime-density",       // L1 Physical Plane (Dense + Etheric)
  ],
  "cosmo-es-steiner-planetary-epochs": [
    "2-causal-mental-overmind",           // L1 Old Saturn
    "4-etheric-energetic-interface",      // L2 Old Sun
    "3-astral-time-space-intermission",   // L3 Old Moon
    "5-physical-spacetime-density",       // L4 Earth (Current)
    "3-astral-time-space-intermission",   // L5 Future Jupiter
    "1-subtle-archetypal-unity",          // L6 Future Venus
    "1-subtle-archetypal-unity",          // L7 Future Vulcan
  ],
  "cosmo-es-gurdjieff-ray-of-creation": [
    "0-source-absolute",                  // Do (1 Law) Absolute
    "1-subtle-archetypal-unity",          // Si (3 Laws) All Worlds
    "1-subtle-archetypal-unity",          // La (6 Laws) All Suns
    "2-causal-mental-overmind",           // Sol (12 Laws) The Sun
    "3-astral-time-space-intermission",   // Fa (24 Laws) All Planets
    "5-physical-spacetime-density",       // Mi (48 Laws) Earth & Organic Life
    "6-subterranean-lower-contested",     // Re (96 Laws) The Moon
  ],
  "cosmo-es-bentov-oscillating-torus": [
    "0-source-absolute",                  // ∞ The Absolute
    "4-etheric-energetic-interface",      // Outer Shell Toroidal Cosmic Egg
    "4-etheric-energetic-interface",      // Planck Click-Out Oscillating Hologram
    "4-etheric-energetic-interface",      // ~7-7.5 Hz Schumann Resonance
    "5-physical-spacetime-density",       // Biological Human Aorta Oscillator
  ],

  // 07-afterlife-nde
  "cosmo-nd-newton-lbl": [
    "4-etheric-energetic-interface",      // Stage 1 Departure & Crossing
    "3-astral-time-space-intermission",   // Stage 2 Healing Shower
    "3-astral-time-space-intermission",   // Stage 3 Soul Group
    "2-causal-mental-overmind",           // Stage 4 Council of Elders
    "2-causal-mental-overmind",           // Stage 5 Halls of Knowledge
    "3-astral-time-space-intermission",   // Stage 6 Ring of Destiny
    "4-etheric-energetic-interface",      // Stage 7 Body Selection, Veil & Embarkation
  ],
  "cosmo-nd-bardo-thodol": [
    "1-subtle-archetypal-unity",          // Stage 1 Primary Clear Light
    "2-causal-mental-overmind",           // Stage 2 Secondary Clear Light
    "3-astral-time-space-intermission",   // Stage 3 Peaceful Deities
    "6-subterranean-lower-contested",     // Stage 4 Wrathful Deities
    "3-astral-time-space-intermission",   // Stage 5 Sidpa Bardo Rebirth
  ],
  "cosmo-nd-egyptian-duat": [
    "4-etheric-energetic-interface",      // Stage 1 Tomb Threshold & Passwords
    "6-subterranean-lower-contested",     // Stage 2 Twelve Hours / Gates of Duat
    "2-causal-mental-overmind",           // Stage 3 Hall of Two Truths (Weighing)
    "6-subterranean-lower-contested",     // Stage 4 Ammit & Second Death
    "3-astral-time-space-intermission",   // Stage 5 Field of Reeds (Aaru)
  ],
  "cosmo-nd-cannon-new-earth": [
    "0-source-absolute",                  // L1 Source / The Subconscious
    "2-causal-mental-overmind",           // L2 Higher-Dimensional Star Realms
    "5-physical-spacetime-density",       // L3 Dense 3D 'Old Earth' School
    "3-astral-time-space-intermission",   // L4 Ascending 'New Earth' Timeline
  ],

  // 08-modern-lore
  "cosmo-ml-simulation-idealism": [
    "5-physical-spacetime-density",       // L1 Phenomenal / Perceptual Interface
    "2-causal-mental-overmind",           // L2 Sub-Physical Informational Substrate
    "1-subtle-archetypal-unity",          // L3 Transpersonal Ground (Mind-at-Large)
    "0-source-absolute",                  // L4 Base Reality / Posthuman Horizon
  ],
  "cosmo-ml-prison-planet-vs-school": [
    "6-subterranean-lower-contested",     // Camp A Prison Planet / Soul-Trap
    "7-synthesis-meta-framework",         // Camp B Earth as School
    "7-synthesis-meta-framework",         // Camp C Galactic Federation / Ascension
    "7-synthesis-meta-framework",         // Scholarly Baseline
  ],
  "cosmo-ml-hoffman-conscious-realism": [
    "5-physical-spacetime-density",       // L1 Spacetime Headset / Desktop Icons
    "4-etheric-energetic-interface",      // L2 Classical Symbolic Communication
    "1-subtle-archetypal-unity",          // L3 Conscious Agent Networks
    "0-source-absolute",                  // L4 Undifferentiated Whole / One
  ],
  "cosmo-ml-looking-glass-ssp-timelines": [
    "5-physical-spacetime-density",       // L1 Surface Public Timeline
    "6-subterranean-lower-contested",     // L2 Alleged Breakaway / Covert SSP
    "4-etheric-energetic-interface",      // L3 Diverging Branches & Temporal Nodes
    "7-synthesis-meta-framework",         // L4 2012 Convergence Bottleneck
  ],

  // 09-interviews-social
  "cosmo-is-epistemic-verification-tiers": [
    "7-synthesis-meta-framework",         // Tier 1 Primary Records & FOIA
    "5-physical-spacetime-density",       // Tier 2 Multi-Sensor Military Testimony
    "7-synthesis-meta-framework",         // Tier 3 Long-Form Technical Synthesis
    "7-synthesis-meta-framework",         // Tier 4 Crowdsourced Wikis
    "6-subterranean-lower-contested",     // Tier 5 Unvetted Insider Lore
  ],
  "cosmo-is-disclosure-nhi-ontology": [
    "5-physical-spacetime-density",       // L1 Aviation-Safety & Hardware
    "6-subterranean-lower-contested",     // L2 Metric & Reverse-Engineering
    "4-etheric-energetic-interface",      // L3 Neurological & Psionic Interface
    "3-astral-time-space-intermission",   // L4 Interdimensional & Holographic Control System
    "7-synthesis-meta-framework",         // L5 Emergent Technological Religion
  ],
  "cosmo-is-consciousness-first-podcast-framework": [
    "5-physical-spacetime-density",       // L1 Spacetime Perceptual Interface
    "4-etheric-energetic-interface",      // L2 Biological Filter & Dissociated Alter
    "3-astral-time-space-intermission",   // L3 Non-Local Psi & Information-Field
    "2-causal-mental-overmind",           // L4 Post-Mortem & Transpersonal Continuity
    "0-source-absolute",                  // L5 Mind at Large / Conscious Agent Network
  ],

  // 10-psychedelics-shamanism
  "cosmo-ps-dmt-hyperspace-gallimore": [
    "5-physical-spacetime-density",       // L1 Consensus Physical World-Model
    "4-etheric-energetic-interface",      // L2 The Chrysanthemum Threshold
    "4-etheric-energetic-interface",      // L3 The Waiting Room
    "3-astral-time-space-intermission",   // L4 Breakthrough Hyperspace & Entity Dome
    "0-source-absolute",                  // L5 White-Light / Non-Dual Dissolution
  ],
  "cosmo-ps-amazonian-shipibo-shamanic": [
    "6-subterranean-lower-contested",     // L1 Lower / Subterranean & Aquatic World
    "5-physical-spacetime-density",       // L2 Middle World (Ordinary & Plant-Spirit Earth)
    "4-etheric-energetic-interface",      // L3 Invisible Healing Matrix (Kené & Icaros)
    "2-causal-mental-overmind",           // L4 Upper / Celestial World
  ],
  "cosmo-ps-grof-holotropic-cartography": [
    "4-etheric-energetic-interface",      // L1 Abstract & Aesthetic Sensory Barrier
    "5-physical-spacetime-density",       // L2 Biographical & COEX Level
    "3-astral-time-space-intermission",   // L3 Basic Perinatal Matrices (BPM I-IV)
    "1-subtle-archetypal-unity",          // L4 Transpersonal & Cosmic Consciousness
  ],
  "cosmo-ps-huxley-rebus-spectrum": [
    "5-physical-spacetime-density",       // L1 High-Precision Top-Down Control
    "4-etheric-energetic-interface",      // L2 5-HT2A Perturbation & DMN Disintegration
    "3-astral-time-space-intermission",   // L3 High-Entropy / Anarchic Brain State
    "7-synthesis-meta-framework",         // L4 Post-Acute Belief Revision & Integration
  ],

  // 11-megaliths-anomalies
  "cosmo-ma-planetary-grid-sacred-geometry": [
    "5-physical-spacetime-density",       // L1 Local Landscape Sighting & Ley Alignments
    "5-physical-spacetime-density",       // L2 Megalithic Metrology & Archaeoastronomy
    "4-etheric-energetic-interface",      // L3 Harmonic 33 & Vile Vortices
    "4-etheric-energetic-interface",      // L4 UVG 120 Spherical Polyhedral Earth Grid
    "1-subtle-archetypal-unity",          // L5 Universal Sacred Geometry Archetype
  ],
  "cosmo-ma-lost-civilization-vs-neolithic": [
    "5-physical-spacetime-density",       // L1 Pleistocene Cataclysmic Horizon
    "5-physical-spacetime-density",       // L2 Indigenous Pre-Pottery Neolithic
    "5-physical-spacetime-density",       // L3 Bronze, Iron & Pre-Columbian Megalithic
    "7-synthesis-meta-framework",         // L4 Epistemic & Forensic Verification Filter
  ],
  "cosmo-ma-fermi-zoo-solar-anomaly": [
    "5-physical-spacetime-density",       // L1 Surface Pareidolia & Orbital Space Debris
    "5-physical-spacetime-density",       // L2 Exotic Natural Planetary Geophysics
    "7-synthesis-meta-framework",         // L3 Interstellar & Transient Candidates
    "2-causal-mental-overmind",           // L4 Stellar-Scale Technosignatures
    "6-subterranean-lower-contested",     // L5 Galactic Sociology & Non-Interference
  ],

  // 12-consciousness-physics
  "cosmo-cp-bohm-implicate-holomovement": [
    "5-physical-spacetime-density",       // L1 Explicate Order
    "4-etheric-energetic-interface",      // L2 Quantum Potential & Active Information
    "2-causal-mental-overmind",           // L3 Implicate Order
    "0-source-absolute",                  // L4 Super-Implicate Order & Holomovement
  ],
  "cosmo-cp-holographic-participatory": [
    "5-physical-spacetime-density",       // L1 Emergent Bulk Spacetime
    "4-etheric-energetic-interface",      // L2 Holographic Boundary / Entanglement
    "2-causal-mental-overmind",           // L3 Informational Bits & Multiway Graphs
    "0-source-absolute",                  // L4 The Ruliad / Level IV Mathematical Universe
  ],
  "cosmo-cp-consciousness-first-spectrum": [
    "5-physical-spacetime-density",       // L1 Biological Predictive Physicalism
    "4-etheric-energetic-interface",      // L2 Scale-Free Basal Cognition & Quantum Biology
    "2-causal-mental-overmind",           // L3 Graduated Panpsychism & IIT 4.0
    "0-source-absolute",                  // L4 Monistic / Analytic Idealism
  ],
  "cosmo-cp-relativistic-retrocausal-time": [
    "5-physical-spacetime-density",       // L1 Macroscopic Thermodynamic & Thermal Time
    "3-astral-time-space-intermission",   // L2 Relativistic 4D Block Universe & CTCs
    "4-etheric-energetic-interface",      // L3 Time-Symmetric Quantum Boundary Layer
    "1-subtle-archetypal-unity",          // L4 Unitary Branching Hilbert Space / Timeless QG
  ],

  // 13-mysticism-astral-energy
  "cosmo-my-astral-subtle-bodies": [
    "5-physical-spacetime-density",       // L1 Physical Waking Body & Baseline Spacetime
    "4-etheric-energetic-interface",      // L2 Vibrational Threshold / Sleep Paralysis & The Phase
    "4-etheric-energetic-interface",      // L3 Real-Time Zone (RTZ) / Etheric Overlap
    "3-astral-time-space-intermission",   // L4 Lower & Middle Astral Consensus Territories
    "2-causal-mental-overmind",           // L5 Higher Luminous Astral & Causal Strata
  ],
  "cosmo-my-kundalini-chakra-nadi": [
    "5-physical-spacetime-density",       // L1 Gross Physical Body & Autonomic Nervous System
    "4-etheric-energetic-interface",      // L2 Pranic / Meridian Network (Nadis & Microcosmic Orbit)
    "4-etheric-energetic-interface",      // L3 Lower Chakras & Lower Dan Tien
    "3-astral-time-space-intermission",   // L4 Heart & Throat Bridges
    "1-subtle-archetypal-unity",          // L5 Ajna, Sahasrara & Golden Flower Crown Realization
  ],
  "cosmo-my-tibetan-dream-yoga": [
    "5-physical-spacetime-density",       // L1 Ordinary Waking State
    "5-physical-spacetime-density",       // L2 Non-Lucid Samsaric Dreaming
    "3-astral-time-space-intermission",   // L3 Lucid Dreaming & Dream Yoga (Milam)
    "1-subtle-archetypal-unity",          // L4 Clear-Light Sleep Yoga (Ösel)
    "0-source-absolute",                  // L5 Clear Light of Death & Bardo Liberation
  ],
  "cosmo-my-fortean-ultraterrestrial": [
    "5-physical-spacetime-density",       // L1 Consensus Mundane Reality & Base-Rate Hazards
    "4-etheric-energetic-interface",      // L2 Window Areas & Liminal Thresholds
    "3-astral-time-space-intermission",   // L3 Culturally Masked Manifestations
    "6-subterranean-lower-contested",     // L4 Contagious Psycho-Physical & Death-Ecology Interface
  ],

  // 14-alchemy-sound-healing
  "cosmo-al-magnum-opus": [
    "6-subterranean-lower-contested",     // L1 Nigredo (putrefaction / descent)
    "4-etheric-energetic-interface",      // L2 Albedo (purification)
    "2-causal-mental-overmind",           // L3 Citrinitas (solar wisdom)
    "1-subtle-archetypal-unity",          // L4 Rubedo (coniunctio / philosopher's stone)
  ],
  "cosmo-al-harmonic-cosmos": [
    "5-physical-spacetime-density",       // L1 Musica instrumentalis
    "4-etheric-energetic-interface",      // L2 Musica humana
    "2-causal-mental-overmind",           // L3 Musica mundana
    "0-source-absolute",                  // L4 Divine Mind (Nous/Demiurge)
  ],
  "cosmo-al-nada-brahma": [
    "0-source-absolute",                  // L1 Para vak / Anahata nada
    "1-subtle-archetypal-unity",          // L2 Pashyanti
    "2-causal-mental-overmind",           // L3 Madhyama
    "5-physical-spacetime-density",       // L4 Vaikhari / Ahata nada
  ],
  "cosmo-al-biofield-placebo-continuum": [
    "5-physical-spacetime-density",       // L1 Biochemical body
    "7-synthesis-meta-framework",         // L2 Expectation and ritual (placebo baseline)
    "4-etheric-energetic-interface",      // L3 Proposed biofield
    "2-causal-mental-overmind",           // L4 Non-local intention
  ],

  // 15-cycles-memory-nonlocal
  "cosmo-cm-gaia-superorganism": [
    "5-physical-spacetime-density",       // L1 Biogeochemical feedbacks
    "7-synthesis-meta-framework",         // L2 Symbiotic microbial networks (ecological synthesis)
    "1-subtle-archetypal-unity",          // L3 Living planet / anima mundi
  ],
  "cosmo-cm-cyclical-catastrophism": [
    "5-physical-spacetime-density",       // L1 Orbital and precessional rhythms
    "5-physical-spacetime-density",       // L2 Documented episodic events
    "7-synthesis-meta-framework",         // L3 Global reset hypotheses
  ],
  "cosmo-cm-nonlocal-memory-morphic": [
    "5-physical-spacetime-density",       // L1 Neural trace memory
    "4-etheric-energetic-interface",      // L2 Latent/genetic memory
    "2-causal-mental-overmind",           // L3 Morphic fields and filter model
  ],
  "cosmo-cm-nonhuman-minds-spectrum": [
    "5-physical-spacetime-density",       // L1 Vertebrate and cephalopod minds
    "5-physical-spacetime-density",       // L2 Cetacean communication
    "5-physical-spacetime-density",       // L3 Plant and fungal cognition
    "4-etheric-energetic-interface",      // L4 Primary perception
  ],
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function sortedUnique(arr) {
  return [...new Set(arr)].sort();
}

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "has", "have",
  "in", "into", "is", "it", "its", "of", "on", "or", "over", "that", "the",
  "their", "this", "to", "under", "via", "vs", "versus", "with", "without",
  "claims", "claim", "model", "models", "theory", "theories", "concept",
  "concepts", "framework", "frameworks", "tradition", "traditions", "modern",
  "ancient", "human", "earth", "world", "worlds", "realm", "realms", "life",
  "system", "systems", "narrative", "narratives", "account", "accounts",
  "report", "reports", "study", "studies", "book", "books", "text", "texts",
  "lore", "parallels", "parallel", "analogies", "analogy", "like", "based",
  "non", "new", "other", "all", "one", "two", "three", "four", "five", "six",
  "seven", "first", "second", "third", "high", "higher", "lower", "early",
  "late", "major", "mainstream", "standard", "general", "pure", "true",
  "19th", "20th", "21st", "century", "centuries", "ufo", "uap", "esoteric",
  "occult", "cosmic", "spiritual", "metaphysical", "consciousness", "reality",
  "physical", "energy", "history", "historical", "global", "secret", "hidden",
  "alien", "aliens", "extraterrestrial", "nonhuman", "beings", "entities",
  "entity", "spirit", "soul", "souls", "mind", "time", "space", "humanity",
  "cosmology", "cosmologies", "direct", "thematic", "descent", "motifs",
  "motif", "archetypes", "archetype", "incorporates", "derived", "contemporary",
]);

function tokenize(text) {
  if (!text) return [];
  const raw = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/);
  const tokens = [];
  for (const w of raw) {
    if (w.length < 3 && w !== "ra" && w !== "rv" && w !== "et" && w !== "mu" && w !== "ai") continue;
    if (STOP_WORDS.has(w)) continue;
    tokens.push(w);
  }
  return tokens;
}

function extractDomainTags(text) {
  if (!text) return [];
  const matches = text.match(/\b(?:0[1-9]|1[0-5])-[a-z-]+\b/g) || [];
  return [...new Set(matches.filter((m) => DOMAIN_IDS.includes(m)))];
}

function normalizeNameKey(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// ============================================================================
// MAIN PIPELINE
// ============================================================================

function main() {
  // 1. Load inputs and compute deterministic timestamp from max input mtime
  const inputPaths = [
    path.join(INDEX_DIR, "master-catalog.json"),
    path.join(INDEX_DIR, "entity-seed-graph.json"),
    ...DOMAIN_IDS.map((d) => path.join(EXTRACTIONS_DIR, `${d}.json`)),
  ];

  let maxMtimeMs = 0;
  for (const p of inputPaths) {
    const st = fs.statSync(p);
    if (st.mtimeMs > maxMtimeMs) maxMtimeMs = st.mtimeMs;
  }
  const generatedAt = new Date(Math.floor(maxMtimeMs / 1000) * 1000).toISOString();

  const masterCatalog = readJson(path.join(INDEX_DIR, "master-catalog.json"));
  const entitySeedGraph = readJson(path.join(INDEX_DIR, "entity-seed-graph.json"));
  const extractions = DOMAIN_IDS.map((d) =>
    readJson(path.join(EXTRACTIONS_DIR, `${d}.json`))
  );

  const sourceAliasMap = masterCatalog.source_id_alias_map || {};
  const entityAliasMap = entitySeedGraph.entity_id_alias_map || {};

  const canonSrc = (id) => sourceAliasMap[id] || id;
  const canonEnt = (id) => entityAliasMap[id] || id;

  // Build lookup tables for canonical sources and entities
  const canonicalSourcesMap = new Map();
  for (const s of masterCatalog.sources) {
    canonicalSourcesMap.set(s.id, s);
  }

  const canonicalEntitiesMap = new Map();
  for (const e of entitySeedGraph.entities) {
    canonicalEntitiesMap.set(e.id, {
      ...e,
      dossiers: [],
      dossier_domains: [],
      dossier_source_ids: new Set(),
      dossier_related_entity_ids: new Set(),
      dossier_parallels: [],
    });
  }

  // Gather all extraction records
  const allClaims = [];
  const claimMap = new Map();
  const allCosmologyModels = [];
  const cosmologyMap = new Map();
  const allTimelineEvents = [];
  const allDeepDives = [];

  for (const ext of extractions) {
    const domId = ext.domain_id;

    for (const d of ext.entity_dossiers) {
      const cid = canonEnt(d.entity_id);
      const ent = canonicalEntitiesMap.get(cid);
      if (!ent) {
        throw new Error(`Unresolved dossier entity_id: ${d.entity_id} -> ${cid}`);
      }
      ent.dossiers.push({ domain_id: domId, ...d });
      if (!ent.dossier_domains.includes(domId)) ent.dossier_domains.push(domId);
      for (const sid of d.source_ids) ent.dossier_source_ids.add(canonSrc(sid));
      for (const rid of d.related_entity_ids) {
        const crid = canonEnt(rid);
        if (crid !== cid) ent.dossier_related_entity_ids.add(crid);
      }
      for (const par of d.cross_domain_parallels) {
        ent.dossier_parallels.push({ source_domain: domId, text: par });
      }
    }

    for (const c of ext.claims) {
      const normalizedClaim = {
        ...c,
        domain_id: domId,
        canonical_source_ids: sortedUnique(c.source_ids.map(canonSrc)),
        canonical_entity_ids: sortedUnique(c.entity_ids.map(canonEnt)),
      };
      allClaims.push(normalizedClaim);
      claimMap.set(c.id, normalizedClaim);
    }

    for (const cm of ext.cosmology_models) {
      const normalizedModel = {
        ...cm,
        domain_id: domId,
        canonical_source_ids: sortedUnique(cm.source_ids.map(canonSrc)),
      };
      allCosmologyModels.push(normalizedModel);
      cosmologyMap.set(cm.id, normalizedModel);
    }

    for (const tl of ext.timeline_events) {
      allTimelineEvents.push({
        ...tl,
        domain_id: domId,
        canonical_source_ids: sortedUnique(tl.source_ids.map(canonSrc)),
        canonical_entity_ids: sortedUnique(tl.entity_ids.map(canonEnt)),
      });
    }

    for (const rh of ext.recursive_deep_dives) {
      allDeepDives.push({
        ...rh,
        domain_id: domId,
        canonical_entity_ids: sortedUnique(rh.linked_entity_ids.map(canonEnt)),
      });
    }
  }

  // ==========================================================================
  // 2. BUILD CONVERGENCE MATRIX (validate 100% claim coverage!)
  // ==========================================================================
  const claimToCluster = new Map();
  const claimToStance = new Map();

  for (const cluster of CONVERGENCE_CLUSTERS) {
    for (const cid of cluster.supporting) {
      if (!claimMap.has(cid)) {
        throw new Error(`Cluster ${cluster.id} references unknown supporting claim ${cid}`);
      }
      if (claimToCluster.has(cid)) {
        throw new Error(
          `Duplicate claim assignment: ${cid} in both ${claimToCluster.get(cid)} and ${cluster.id}`
        );
      }
      claimToCluster.set(cid, cluster.id);
      claimToStance.set(cid, "supporting");
    }
    for (const cid of cluster.contradicting) {
      if (!claimMap.has(cid)) {
        throw new Error(`Cluster ${cluster.id} references unknown contradicting claim ${cid}`);
      }
      if (claimToCluster.has(cid)) {
        throw new Error(
          `Duplicate claim assignment: ${cid} in both ${claimToCluster.get(cid)} and ${cluster.id}`
        );
      }
      claimToCluster.set(cid, cluster.id);
      claimToStance.set(cid, "contradicting");
    }
  }

  const unassignedClaims = allClaims.filter((c) => !claimToCluster.has(c.id));
  if (unassignedClaims.length > 0) {
    throw new Error(
      `Unassigned claims (${unassignedClaims.length}): ${unassignedClaims.map((c) => c.id).join(", ")}`
    );
  }

  const TIER_LABELS = {
    1: "High Multi-Tradition Independent Convergence",
    2: "Moderate Cross-Domain Overlap",
    3: "Single-Tradition Consensus / Emerging Claim",
    4: "Sharp Cross-Tradition Contradiction",
  };

  const compiledClusters = CONVERGENCE_CLUSTERS.map((def) => {
    const suppClaims = def.supporting.map((id) => claimMap.get(id));
    const extraContraIds = def.cross_cluster_contradictions || [];
    const contraIds = sortedUnique([...def.contradicting, ...extraContraIds]);
    const contraClaims = contraIds.map((id) => claimMap.get(id));
    const allClusterClaims = [...suppClaims, ...contraClaims];

    const suppDomains = sortedUnique(suppClaims.map((c) => c.domain_id));
    const contraDomains = sortedUnique(contraClaims.map((c) => c.domain_id));
    const domainsRepresented = sortedUnique(allClusterClaims.map((c) => c.domain_id));
    const epistemicCategories = sortedUnique(
      allClusterClaims.map((c) => c.epistemic_category)
    );
    const suppEpistemic = sortedUnique(suppClaims.map((c) => c.epistemic_category));
    const uniqueSources = sortedUnique(
      allClusterClaims.flatMap((c) => c.canonical_source_ids)
    );
    const uniqueEntities = sortedUnique(
      allClusterClaims.flatMap((c) => c.canonical_entity_ids)
    );

    // Compute Convergence Tier strictly following docs/taxonomy.md rubric
    let tier;
    let tierRationale;
    const hasSignificantContradiction =
      contraClaims.length >= 2 ||
      (contraClaims.length >= 1 &&
        (contraClaims.some(
          (c) =>
            c.epistemic_category === "secondary_analysis" ||
            c.epistemic_category === "government_declassified" ||
            c.epistemic_category === "empirical_parapsychology"
        ) ||
          contraDomains.some((d) => !suppDomains.includes(d)) ||
          contraClaims.length / allClusterClaims.length >= 0.12));

    if (hasSignificantContradiction) {
      tier = 4;
      tierRationale = `Tier 4 (Sharp Cross-Tradition Contradiction): ${suppClaims.length} supporting claim(s) across ${suppDomains.length} domain(s) directly contested by ${contraClaims.length} opposing or skeptical counter-claim(s) (${contraDomains.join(", ")}).`;
    } else if (def.lineage_diffusion && suppDomains.length >= 2) {
      tier = 2;
      tierRationale = `Tier 2 (Moderate Cross-Domain Overlap): ${suppClaims.length} supporting claims span ${suppDomains.length} macro-domains (${suppDomains.join(", ")}), sharing recognizable motifs where partial cultural diffusion, literary ancestry, or common framing cannot be ruled out.`;
    } else if (suppDomains.length >= 3 && suppEpistemic.length >= 2) {
      tier = 1;
      tierRationale = `Tier 1 (High Multi-Tradition Independent Convergence): ${suppClaims.length} supporting claims span ${suppDomains.length} macro-domains (${suppDomains.join(", ")}) and ${suppEpistemic.length} epistemic categories with minimal internal contradiction.`;
    } else if (suppDomains.length >= 2) {
      tier = 2;
      tierRationale = `Tier 2 (Moderate Cross-Domain Overlap): ${suppClaims.length} supporting claims bridge ${suppDomains.length} macro-domains (${suppDomains.join(", ")}), exhibiting shared motifs with partial historical or cultural lineage overlap.`;
    } else {
      tier = 3;
      tierRationale = `Tier 3 (Single-Tradition / Emerging Claim): ${suppClaims.length} claims concentrated within a single macro-domain (${suppDomains[0] || "none"}) without broad independent cross-domain corroboration.`;
    }

    return {
      id: def.id,
      title: def.title,
      core_question: def.core_question,
      tier,
      tier_label: TIER_LABELS[tier],
      tier_rationale: tierRationale,
      supporting_claim_ids: sortedUnique(def.supporting),
      contradicting_claim_ids: contraIds,
      supporting_count: def.supporting.length,
      contradicting_count: contraIds.length,
      total_claim_count: sortedUnique([...def.supporting, ...contraIds]).length,
      domains_represented: domainsRepresented,
      supporting_domains: suppDomains,
      contradicting_domains: contraDomains,
      epistemic_categories: epistemicCategories,
      source_count: uniqueSources.length,
      source_ids: uniqueSources,
      entity_ids: uniqueEntities,
      summary: def.summary,
      agreement_summary: def.agreement_summary,
      contradiction_summary: def.contradiction_summary,
    };
  });

  // Sort clusters by core_question canonical order, then tier, then id
  const qRank = Object.fromEntries(CORE_QUESTIONS.map((q, i) => [q.id, i]));
  compiledClusters.sort(
    (a, b) =>
      qRank[a.core_question] - qRank[b.core_question] ||
      a.tier - b.tier ||
      a.id.localeCompare(b.id)
  );

  const clusterById = new Map(compiledClusters.map((c) => [c.id, c]));

  const convergenceTierCounts = { tier_1: 0, tier_2: 0, tier_3: 0, tier_4: 0 };
  const clustersByQuestion = {};
  for (const c of compiledClusters) {
    convergenceTierCounts[`tier_${c.tier}`] += 1;
    clustersByQuestion[c.core_question] =
      (clustersByQuestion[c.core_question] || 0) + 1;
  }

  const convergenceMatrix = {
    schema_version: "1.0.0",
    generated_at: generatedAt,
    rubric: {
      tier_1:
        "High Multi-Tradition Independent Convergence: >=3 distinct macro-domains and >=2 epistemic categories supporting with minimal contradiction.",
      tier_2:
        "Moderate Cross-Domain Overlap: >=2 domains sharing recognizable motifs or frameworks with possible lineage overlap.",
      tier_3:
        "Single-Tradition / Emerging Claim: Concentrated in a single domain or lineage without broad cross-domain corroboration.",
      tier_4:
        "Sharp Cross-Tradition Contradiction: Significant supporting claims directly contested by opposing cosmological camps or empirical/academic counter-claims.",
    },
    stats: {
      total_clusters: compiledClusters.length,
      total_claims_covered: allClaims.length,
      core_questions_covered: Object.keys(clustersByQuestion).length,
      clusters_by_tier: convergenceTierCounts,
      clusters_by_core_question: clustersByQuestion,
    },
    clusters: compiledClusters,
  };

  // ==========================================================================
  // 3. BUILD MASTER TIMELINE (138 events)
  // ==========================================================================
  const masterTimelineEvents = allTimelineEvents
    .map((tl) => ({
      id: tl.id,
      domain_id: tl.domain_id,
      era_bucket: tl.era_bucket,
      era_rank: ERA_RANK_MAP[tl.era_bucket],
      date_label: tl.date_label,
      sort_order: tl.sort_order,
      title: tl.title,
      description: tl.description,
      tradition: tl.tradition,
      source_ids: tl.canonical_source_ids,
      entity_ids: tl.canonical_entity_ids,
    }))
    .sort(
      (a, b) =>
        a.era_rank - b.era_rank ||
        a.sort_order - b.sort_order ||
        a.id.localeCompare(b.id)
    );

  const countsByEra = {};
  const countsByDomainTl = {};
  for (const e of masterTimelineEvents) {
    countsByEra[e.era_bucket] = (countsByEra[e.era_bucket] || 0) + 1;
    countsByDomainTl[e.domain_id] = (countsByDomainTl[e.domain_id] || 0) + 1;
  }

  const erasGrouped = ERA_BUCKETS.map((eb) => {
    const events = masterTimelineEvents.filter((e) => e.era_bucket === eb.era_bucket);
    return {
      ...eb,
      event_count: events.length,
      events,
    };
  });

  const timelineMaster = {
    schema_version: "1.0.0",
    generated_at: generatedAt,
    stats: {
      total_events: masterTimelineEvents.length,
      eras_covered: erasGrouped.filter((e) => e.event_count > 0).length,
      counts_by_era: countsByEra,
      counts_by_domain: countsByDomainTl,
    },
    eras: erasGrouped,
    events: masterTimelineEvents,
  };

  // ==========================================================================
  // 4. BUILD COSMOLOGY COMPARISON ATLAS (31 models, 165 layers -> 8 strata)
  // ==========================================================================
  const compiledModels = [];
  const stratumBuckets = Object.fromEntries(
    UNIFIED_STRATA.map((s) => [s.id, []])
  );
  let totalLayersMapped = 0;

  for (const cm of allCosmologyModels) {
    const layerMapping = COSMOLOGY_LAYER_STRATA[cm.id];
    if (!layerMapping) {
      throw new Error(`Missing COSMOLOGY_LAYER_STRATA mapping for ${cm.id}`);
    }
    if (layerMapping.length !== cm.layers.length) {
      throw new Error(
        `Layer count mismatch for ${cm.id}: expected ${cm.layers.length}, got ${layerMapping.length}`
      );
    }

    const mappedLayers = cm.layers.map((layer, idx) => {
      const stratumId = layerMapping[idx];
      if (!stratumBuckets[stratumId]) {
        throw new Error(`Invalid stratum ${stratumId} for ${cm.id}[${idx}]`);
      }
      totalLayersMapped += 1;
      const entry = {
        layer_index: idx,
        level: layer.level,
        name: layer.name,
        description: layer.description,
        stratum_id: stratumId,
        comparable_to: layer.comparable_to,
      };
      stratumBuckets[stratumId].push({
        model_id: cm.id,
        tradition_name: cm.tradition_name,
        domain_id: cm.domain_id,
        level: layer.level,
        name: layer.name,
        description: layer.description,
        comparable_to: layer.comparable_to,
      });
      return entry;
    });

    const strataMap = {};
    for (const s of UNIFIED_STRATA) {
      strataMap[s.id] = mappedLayers
        .filter((l) => l.stratum_id === s.id)
        .map((l) => ({
          level: l.level,
          name: l.name,
          description: l.description,
          comparable_to: l.comparable_to,
        }));
    }

    compiledModels.push({
      id: cm.id,
      domain_id: cm.domain_id,
      tradition_name: cm.tradition_name,
      spacetime_framework: cm.spacetime_framework,
      source_ids: cm.canonical_source_ids,
      layer_count: mappedLayers.length,
      strata_covered: sortedUnique(mappedLayers.map((l) => l.stratum_id)),
      layers: mappedLayers,
      layers_by_stratum: strataMap,
    });
  }

  compiledModels.sort(
    (a, b) => a.domain_id.localeCompare(b.domain_id) || a.id.localeCompare(b.id)
  );

  const compiledStrata = UNIFIED_STRATA.map((s) => {
    const entries = stratumBuckets[s.id].sort(
      (a, b) =>
        a.domain_id.localeCompare(b.domain_id) ||
        a.model_id.localeCompare(b.model_id) ||
        String(a.level).localeCompare(String(b.level))
    );
    return {
      ...s,
      layer_count: entries.length,
      model_count: new Set(entries.map((e) => e.model_id)).size,
      domains_represented: sortedUnique(entries.map((e) => e.domain_id)),
      entries,
    };
  });

  const cosmologyComparison = {
    schema_version: "1.0.0",
    generated_at: generatedAt,
    stats: {
      total_models: compiledModels.length,
      total_layers: totalLayersMapped,
      total_strata: compiledStrata.length,
      models_by_domain: DOMAIN_IDS.reduce((acc, d) => {
        acc[d] = compiledModels.filter((m) => m.domain_id === d).length;
        return acc;
      }, {}),
      layers_by_stratum: Object.fromEntries(
        compiledStrata.map((s) => [s.id, s.layer_count])
      ),
    },
    strata: compiledStrata,
    models: compiledModels,
  };

  // ==========================================================================
  // 5. BUILD KNOWLEDGE GRAPH NODES (1,661 canonical nodes)
  // ==========================================================================
  const nodesMap = new Map();

  function addNode(node) {
    if (nodesMap.has(node.id)) {
      throw new Error(`Duplicate node ID detected: ${node.id}`);
    }
    nodesMap.set(node.id, {
      id: node.id,
      label: node.label,
      type: node.type,
      domain_id: node.domain_id ?? null,
      subtype: node.subtype ?? null,
      priority_tier: node.priority_tier ?? null,
      epistemic_category: node.epistemic_category ?? null,
      degree: 0,
      summary: node.summary ?? null,
      metadata: node.metadata ?? {},
    });
  }

  // 5a. Domain nodes (8)
  for (const domId of DOMAIN_IDS) {
    const dm = DOMAIN_METADATA[domId];
    const mcDomain = masterCatalog.domains.find((d) => d.domain_id === domId);
    addNode({
      id: domId,
      label: dm.label,
      type: "domain",
      domain_id: domId,
      subtype: "macro_domain",
      priority_tier: "S",
      summary: dm.summary,
      metadata: {
        short_label: dm.short_label,
        catalog_domain_name: mcDomain?.domain_name || dm.label,
        level2_subject_count: mcDomain?.level2_subject_count || 0,
        source_count: mcDomain?.deduplicated_primary_source_count || 0,
      },
    });
  }

  // 5b. Core Question nodes (9)
  for (const cq of CORE_QUESTIONS) {
    addNode({
      id: cq.id,
      label: cq.label,
      type: "core_question",
      domain_id: null,
      subtype: "comparative_inquiry",
      priority_tier: "S",
      summary: cq.summary,
      metadata: {
        cluster_count: clustersByQuestion[cq.id] || 0,
      },
    });
  }

  // 5c. Canonical Source nodes (839)
  for (const s of masterCatalog.sources) {
    addNode({
      id: s.id,
      label: s.title,
      type: "source",
      domain_id: s.domain_id,
      subtype: s.type,
      priority_tier: s.priority_tier,
      epistemic_category: s.epistemic_category,
      summary: s.summary,
      metadata: {
        authors_or_channels: s.authors_or_channels || [],
        year_or_span: s.year_or_span || null,
        url: s.url || null,
        level2_subject_id: s.level2_subject_id,
        secondary_domains: s.secondary_domains || [],
        core_questions: s.core_questions || [],
        alias_ids: s.alias_ids || [s.id],
        key_concepts: s.key_concepts || [],
      },
    });
  }

  // 5d. Canonical Entity nodes (317 deduplicated via entity_id_alias_map)
  for (const ent of canonicalEntitiesMap.values()) {
    const primaryDomain = ent.seed_domains[0] || ent.domains[0] || null;
    const mergedAliases = sortedUnique([
      ...(ent.aliases || []),
      ...ent.dossiers.flatMap((d) => d.aliases || []),
    ]);
    const allDomains = sortedUnique([
      ...(ent.domains || []),
      ...(ent.seed_domains || []),
      ...ent.dossier_domains,
    ]);
    const leadDossier = ent.dossiers[0] || null;
    const priorityTier =
      allDomains.length >= 4 || ent.raw_mentions >= 15
        ? "S"
        : allDomains.length >= 2 || ent.dossiers.length > 0
          ? "A"
          : "B";

    addNode({
      id: ent.id,
      label: ent.name,
      type: "entity",
      domain_id: primaryDomain,
      subtype: ent.entity_type,
      priority_tier: priorityTier,
      summary:
        leadDossier?.role_and_alleged_intent || ent.brief_description || null,
      metadata: {
        aliases: mergedAliases,
        alias_ids: ent.alias_ids || [ent.id],
        seed_domains: ent.seed_domains || [],
        domains: allDomains,
        cross_domain_score: allDomains.length,
        raw_mentions: ent.raw_mentions || 0,
        has_dossier: ent.dossiers.length > 0,
        origin_or_realm: leadDossier?.origin_or_realm || null,
      },
    });
  }

  // 5e. Claim nodes (410)
  for (const c of allClaims) {
    const clusterId = claimToCluster.get(c.id);
    const cluster = clusterById.get(clusterId);
    const stance = claimToStance.get(c.id);
    addNode({
      id: c.id,
      label: c.claim_title,
      type: "claim",
      domain_id: c.domain_id,
      subtype: c.topic_cluster,
      priority_tier: cluster.tier === 1 || cluster.tier === 4 ? "A" : "B",
      epistemic_category: c.epistemic_category,
      summary: c.claim_text,
      metadata: {
        core_question: c.core_question,
        topic_cluster: c.topic_cluster,
        convergence_cluster_id: clusterId,
        convergence_tier: cluster.tier,
        cluster_stance: stance,
        citation_reference: c.citation_reference,
        source_ids: c.canonical_source_ids,
        entity_ids: c.canonical_entity_ids,
      },
    });
  }

  // 5f. Cosmology Model nodes (31)
  for (const cm of compiledModels) {
    addNode({
      id: cm.id,
      label: cm.tradition_name,
      type: "cosmology_model",
      domain_id: cm.domain_id,
      subtype: "cosmology_architecture",
      priority_tier: "S",
      summary: cm.spacetime_framework,
      metadata: {
        layer_count: cm.layer_count,
        strata_covered: cm.strata_covered,
        source_ids: cm.source_ids,
      },
    });
  }

  // 5g. Recursive Deep Dive nodes (47)
  for (const rh of allDeepDives) {
    addNode({
      id: rh.id,
      label: rh.title,
      type: "deep_dive",
      domain_id: rh.domain_id,
      subtype: `level_${rh.level}_deep_dive`,
      priority_tier: rh.linked_domains.length >= 3 ? "A" : "B",
      summary: rh.summary,
      metadata: {
        level: rh.level,
        linked_domains: rh.linked_domains,
        linked_entity_ids: rh.canonical_entity_ids,
        newly_discovered_source_count: rh.newly_discovered_sources.length,
      },
    });
  }

  // ==========================================================================
  // 6. BUILD KNOWLEDGE GRAPH EDGES (all 6 canonical types)
  // ==========================================================================
  const edgesMap = new Map();

  function upsertEdge({
    type,
    source,
    target,
    weight = 1.0,
    convergence_tier = null,
    rationale = null,
    evidence_source_ids = [],
    evidence_label = null,
    undirected = false,
  }) {
    if (source === target) return;
    if (!nodesMap.has(source) || !nodesMap.has(target)) {
      throw new Error(
        `Attempted edge with missing endpoint: ${source} -> ${target} (${type})`
      );
    }

    let s = source;
    let t = target;
    if (undirected && s > t) {
      [s, t] = [t, s];
    }

    const key = `${type}::${s}::${t}`;
    const cleanEvidence = sortedUnique(
      evidence_source_ids
        .map(canonSrc)
        .filter((sid) => /^src-[a-z0-9][a-z0-9-]*$/.test(sid) && canonicalSourcesMap.has(sid))
    );
    const sDom = nodesMap.get(s).domain_id;
    const tDom = nodesMap.get(t).domain_id;
    const crossDomain = Boolean(sDom && tDom && sDom !== tDom);

    if (edgesMap.has(key)) {
      const existing = edgesMap.get(key);
      existing.weight = Math.max(existing.weight, Number(weight.toFixed(2)));
      if (convergence_tier !== null) {
        if (existing.convergence_tier === null || convergence_tier === 4) {
          existing.convergence_tier = convergence_tier;
        } else {
          existing.convergence_tier = Math.min(
            existing.convergence_tier,
            convergence_tier
          );
        }
      }
      if (rationale && existing.rationale && !existing.rationale.includes(rationale)) {
        if (existing.rationale.length < 260) {
          existing.rationale = `${existing.rationale}; ${rationale}`;
        }
      } else if (rationale && !existing.rationale) {
        existing.rationale = rationale;
      }
      if (evidence_label && !existing.evidence_label) {
        existing.evidence_label = evidence_label;
      }
      existing.evidence_source_ids = sortedUnique([
        ...existing.evidence_source_ids,
        ...cleanEvidence,
      ]);
      return;
    }

    edgesMap.set(key, {
      id: `edge-${type}-${s}--${t}`,
      source: s,
      target: t,
      type,
      weight: Number(weight.toFixed(2)),
      convergence_tier,
      rationale: rationale || null,
      evidence_source_ids: cleanEvidence,
      evidence_label: evidence_label || null,
      cross_domain: crossDomain,
    });
  }

  // 6a. BELONGS_TO edges
  for (const s of masterCatalog.sources) {
    upsertEdge({
      type: "belongs_to",
      source: s.id,
      target: s.domain_id,
      weight: 1.0,
      rationale: `Primary catalog domain (${s.level2_subject_id})`,
      evidence_source_ids: [s.id],
    });
  }

  for (const ent of canonicalEntitiesMap.values()) {
    for (const domId of ent.seed_domains) {
      upsertEdge({
        type: "belongs_to",
        source: ent.id,
        target: domId,
        weight: 1.0,
        rationale: `Canonical entity seed domain`,
        evidence_source_ids: (ent.primary_sources || []).slice(0, 3),
      });
    }
  }

  for (const c of allClaims) {
    const cl = clusterById.get(claimToCluster.get(c.id));
    upsertEdge({
      type: "belongs_to",
      source: c.id,
      target: c.domain_id,
      weight: 1.0,
      convergence_tier: cl.tier,
      rationale: `Domain extraction claim (${c.topic_cluster})`,
      evidence_source_ids: c.canonical_source_ids,
    });
    upsertEdge({
      type: "belongs_to",
      source: c.id,
      target: c.core_question,
      weight: 1.2,
      convergence_tier: cl.tier,
      rationale: `Addresses core question: ${c.core_question}`,
      evidence_source_ids: c.canonical_source_ids,
    });
  }

  for (const cm of compiledModels) {
    upsertEdge({
      type: "belongs_to",
      source: cm.id,
      target: cm.domain_id,
      weight: 1.1,
      rationale: `Domain cosmology architecture`,
      evidence_source_ids: cm.source_ids,
    });
  }

  for (const rh of allDeepDives) {
    upsertEdge({
      type: "belongs_to",
      source: rh.id,
      target: rh.domain_id,
      weight: 1.0,
      rationale: `Level-${rh.level} domain deep dive`,
    });
  }

  // 6b. MENTIONS edges
  for (const c of allClaims) {
    const cl = clusterById.get(claimToCluster.get(c.id));
    for (const eid of c.canonical_entity_ids) {
      upsertEdge({
        type: "mentions",
        source: c.id,
        target: eid,
        weight: 1.2,
        convergence_tier: cl.tier,
        rationale: `Claim references entity`,
        evidence_source_ids: c.canonical_source_ids,
      });
    }
    for (const sid of c.canonical_source_ids) {
      upsertEdge({
        type: "mentions",
        source: c.id,
        target: sid,
        weight: 1.0,
        convergence_tier: cl.tier,
        rationale: c.citation_reference,
        evidence_source_ids: [sid],
      });
    }
  }

  for (const ent of canonicalEntitiesMap.values()) {
    const primarySet = new Set((ent.primary_sources || []).map(canonSrc));
    const allMentionSources = sortedUnique([
      ...(ent.primary_sources || []).map(canonSrc),
      ...(ent.mentioned_in_sources || []).map(canonSrc),
      ...ent.dossier_source_ids,
    ]);
    for (const sid of allMentionSources) {
      if (!canonicalSourcesMap.has(sid)) continue;
      const isPrimary = primarySet.has(sid) || ent.dossier_source_ids.has(sid);
      upsertEdge({
        type: "mentions",
        source: sid,
        target: ent.id,
        weight: isPrimary ? 1.3 : 0.8,
        rationale: isPrimary
          ? `Primary/dossier source for ${ent.name}`
          : `Catalog source mentions ${ent.name}`,
        evidence_source_ids: [sid],
      });
    }
  }

  for (const cm of compiledModels) {
    for (const sid of cm.source_ids) {
      upsertEdge({
        type: "mentions",
        source: cm.id,
        target: sid,
        weight: 1.0,
        rationale: `Primary source for ${cm.tradition_name}`,
        evidence_source_ids: [sid],
      });
    }
  }

  for (const rh of allDeepDives) {
    for (const eid of rh.canonical_entity_ids) {
      upsertEdge({
        type: "mentions",
        source: rh.id,
        target: eid,
        weight: 1.1,
        rationale: `Deep dive links entity`,
      });
    }
  }

  // 6c. Build Token/Entity Search Indexes for Descriptive Hint Matching
  const claimSearchIndex = allClaims.map((c) => {
    const entityTerms = [];
    for (const eid of c.canonical_entity_ids) {
      const e = canonicalEntitiesMap.get(eid);
      if (e) {
        entityTerms.push(e.name, ...(e.aliases || []));
      }
    }
    const sourceTerms = [];
    for (const sid of c.canonical_source_ids) {
      const s = canonicalSourcesMap.get(sid);
      if (s) {
        sourceTerms.push(s.title, ...(s.authors_or_channels || []), ...(s.key_concepts || []));
      }
    }

    const titleToks = new Set(tokenize(`${c.claim_title} ${c.topic_cluster.replace(/-/g, " ")}`));
    const entToks = new Set(tokenize(entityTerms.join(" ")));
    const srcToks = new Set(tokenize(sourceTerms.join(" ")));
    const textToks = new Set(tokenize(c.claim_text));

    return {
      claim: c,
      titleToks,
      entToks,
      srcToks,
      textToks,
      normTitle: normalizeNameKey(c.claim_title),
      normEntities: entityTerms.map(normalizeNameKey).filter((x) => x.length >= 4),
    };
  });

  // Compute IDF weights across claims so rare specific terms (e.g., "bentov", "kastrup", "casaubon", "bardo") carry strong weight!
  const docFreq = new Map();
  for (const idx of claimSearchIndex) {
    const combined = new Set([
      ...idx.titleToks,
      ...idx.entToks,
      ...idx.srcToks,
      ...idx.textToks,
    ]);
    for (const t of combined) {
      docFreq.set(t, (docFreq.get(t) || 0) + 1);
    }
  }
  const N_CLAIMS = allClaims.length;
  const idf = (tok) => Math.log(1 + N_CLAIMS / ((docFreq.get(tok) || 0) + 1));

  // Synonym expansion map for common descriptive hint vocabulary
  const HINT_SYNONYMS = {
    physicalism: ["materialist", "neuroscience", "dying", "brain", "skeptical", "mainstream", "science"],
    materialism: ["materialist", "neuroscience", "dying", "brain", "physicalism", "mainstream"],
    materialist: ["neuroscience", "dying", "brain", "skeptical", "mainstream", "science"],
    lcdm: ["mainstream", "science", "astrophysics", "geology", "cosmology"],
    "big bang": ["mainstream", "science", "astrophysics", "cosmology"],
    idealism: ["kastrup", "faggin", "hoffman", "mentalism", "mind", "consciousness"],
    "law of one": ["ra", "densities", "harvest", "logos", "confederation", "wanderers"],
    "prison planet": ["archons", "loosh", "death", "traps", "saturn", "moon", "soul"],
    "earth as school": ["school", "voluntary", "harvest", "newton", "lbl", "campbell"],
    vedanta: ["brahman", "atman", "upanishad", "maya", "vasistha"],
    vedantic: ["brahman", "atman", "upanishad", "maya", "vedic"],
    gnostic: ["archons", "pleroma", "demiurge", "sophia", "nag", "hammadi"],
    hermetic: ["hermes", "poimandres", "kybalion", "casaubon", "emerald", "tablet"],
    kabbalah: ["kabbalistic", "tzimtzum", "sephirot", "zohar", "yetzirah", "tikkun"],
    kabbalistic: ["kabbalah", "tzimtzum", "zohar", "yetzirah", "tikkun"],
    theosophy: ["blavatsky", "mahatma", "root", "races", "planes", "devachan"],
    theosophical: ["blavatsky", "mahatma", "root", "races", "planes", "devachan"],
    monroe: ["focus", "loosh", "gateway", "hemi", "sync", "out", "body"],
    gateway: ["mcdonnell", "bentov", "hemi", "sync", "hologram", "monroe"],
    nde: ["moody", "greyson", "lommel", "aware", "borjigin", "blackmore", "reynolds"],
    ndes: ["moody", "greyson", "lommel", "aware", "borjigin", "blackmore"],
    reincarnation: ["stevenson", "tucker", "cort", "kardec", "cayce", "loftus", "wambach"],
    bardo: ["tibetan", "thodol", "kamaloka", "duat", "afterlife"],
    atlantis: ["plato", "cayce", "steiner", "farsight", "lemuria", "younger", "dryas"],
    pyramid: ["giza", "sphinx", "cayce", "farsight", "dunn", "schwaller"],
    anunnaki: ["sitchin", "heiser", "sumerian", "mesopotamian", "enoch", "watchers"],
    roswell: ["mogul", "corso", "grusch", "aaro", "crash", "retrieval"],
    stargate: ["sri", "utts", "hyman", "air", "crv", "puthoff", "targ"],
    abduction: ["mack", "jacobs", "hopkins", "clancy", "mcnally", "hill", "greys"],
    simulation: ["bostrom", "chalmers", "virk", "campbell", "wheeler", "wolfram"],
    holographic: ["bohm", "pribram", "talbot", "mcdonnell", "bentov", "grusch"],
    skeptic: ["skeptical", "debunk", "refutes", "critique", "hoax", "rebuts"],
    skeptical: ["debunk", "refutes", "critique", "hoax", "rebuts", "mainstream"],
  };

  function matchDescriptiveHint(sourceClaim, hintText, isContradiction) {
    const taggedDomains = extractDomainTags(hintText);
    const normHint = normalizeNameKey(hintText);
    const baseTokens = tokenize(hintText);
    const expandedTokens = new Set(baseTokens);

    for (const [k, syns] of Object.entries(HINT_SYNONYMS)) {
      if (normHint.includes(k)) {
        for (const s of syns) expandedTokens.add(s);
      }
    }

    const isScientificCounterHint =
      isContradiction &&
      /\b(materialis|physicalis|mainstream|astrophysic|planetary science|plate tectonics|geolog|genomic|genetics|paleontolog|paleoanthropolog|neuroscien|dying brain|big bang|lcdm|archaeolog|egyptolog|evolutionary biolog|standard model|skeptic)/.test(
        normHint
      );

    const candidates = [];
    for (const idx of claimSearchIndex) {
      const target = idx.claim;
      if (target.id === sourceClaim.id) continue;

      // If explicit domain tags are present, strongly prefer those domains
      const inTaggedDomain =
        taggedDomains.length > 0 && taggedDomains.includes(target.domain_id);
      const isDiffDomain = target.domain_id !== sourceClaim.domain_id;

      // For contradictions with generic scientific/materialist hints, ONLY match genuine counter/skeptical claims
      const targetStance = claimToStance.get(target.id);
      const isSkepticalTarget = targetStance === "contradicting";

      if (isScientificCounterHint && !isSkepticalTarget) continue;

      let score = 0;
      let directHitCount = 0;
      let strongHit = false;

      if (isScientificCounterHint) {
        if (
          target.id === "clm-ch-054" &&
          /\b(astrophysic|planetary science|plate tectonics|geolog|egyptolog|genomic|genetics|paleoanthropolog|big bang|lcdm|archaeolog)/.test(
            normHint
          )
        ) {
          score += 7.5;
          directHitCount += 1;
          strongHit = true;
        }
        if (
          target.id === "clm-nd-014" &&
          /\b(neuroscien|dying brain|materialis|physicalis|emergentist)/.test(normHint)
        ) {
          score += 6.5;
          directHitCount += 1;
          strongHit = true;
        }
      }

      for (const tok of baseTokens) {
        const w = idf(tok);
        let hit = false;
        if (idx.titleToks.has(tok)) {
          score += w * 2.2;
          hit = true;
          if (w >= 2.6) strongHit = true;
        }
        if (idx.entToks.has(tok)) {
          score += w * 1.9;
          hit = true;
          if (w >= 2.6) strongHit = true;
        }
        if (idx.srcToks.has(tok)) {
          score += w * 1.4;
          hit = true;
          if (w >= 2.8) strongHit = true;
        }
        if (idx.textToks.has(tok)) {
          score += w * 0.7;
          hit = true;
        }
        if (hit) directHitCount += 1;
      }

      // Bonus for synonym matches (lighter weight)
      for (const tok of expandedTokens) {
        if (baseTokens.includes(tok)) continue;
        const w = idf(tok);
        if (idx.titleToks.has(tok) || idx.entToks.has(tok)) {
          score += w * 0.65;
        }
      }

      // Exact phrase match against target entity name
      for (const ne of idx.normEntities) {
        if (normHint.includes(ne)) {
          score += 3.5;
          directHitCount += 1;
          strongHit = true;
          break;
        }
      }

      if (score < 5.0 || directHitCount === 0 || !strongHit) continue;

      // Contextual bonuses
      if (inTaggedDomain) score += 4.0;
      else if (taggedDomains.length > 0) score -= 2.5;
      else if (isDiffDomain) score += 1.4;

      if (target.core_question === sourceClaim.core_question) score += 1.8;
      if (isContradiction && targetStance === "contradicting") score += 2.2;
      else if (isContradiction && isSkepticalTarget) score += 1.0;

      // Avoid matching an agreement hint to a contradicting rebuttal of the same concept
      if (
        !isContradiction &&
        claimToCluster.get(sourceClaim.id) === claimToCluster.get(target.id) &&
        claimToStance.get(sourceClaim.id) !== targetStance
      ) {
        continue;
      }

      candidates.push({ target, score, directHitCount });
    }

    candidates.sort(
      (a, b) => b.score - a.score || a.target.id.localeCompare(b.target.id)
    );

    // Return top 1-2 high-confidence matches
    const selected = [];
    for (const c of candidates) {
      if (selected.length === 0 && c.score >= 7.0) {
        selected.push(c);
      } else if (
        selected.length === 1 &&
        c.score >= 9.0 &&
        c.score >= selected[0].score * 0.8 &&
        c.target.domain_id !== selected[0].target.domain_id
      ) {
        selected.push(c);
      }
      if (selected.length >= 2) break;
    }
    return selected;
  }

  // Track direct contradictions so agreements never overwrite contradictions
  const directContradictionPairs = new Set();
  const pairKey = (a, b) => (a < b ? `${a}::${b}` : `${b}::${a}`);

  // 6d. CONTRADICTS edges (Process contradictions FIRST so they take precedence!)
  // Step 1: Direct clm-* IDs + descriptive hints in contradicts_hints
  for (const c of allClaims) {
    for (const hint of c.contradicts_hints) {
      if (/^clm-[a-z0-9-]+$/.test(hint) && claimMap.has(hint)) {
        const target = claimMap.get(hint);
        directContradictionPairs.add(pairKey(c.id, target.id));
        upsertEdge({
          type: "contradicts",
          source: c.id,
          target: target.id,
          weight: 2.2,
          convergence_tier: 4,
          rationale: `Direct extraction contradiction hint (${c.id} vs ${target.id})`,
          evidence_label: "Direct clm-* contradiction hint",
          evidence_source_ids: [
            ...c.canonical_source_ids.slice(0, 2),
            ...target.canonical_source_ids.slice(0, 2),
          ],
          undirected: true,
        });
      } else {
        const matches = matchDescriptiveHint(c, hint, true);
        for (const m of matches) {
          directContradictionPairs.add(pairKey(c.id, m.target.id));
          upsertEdge({
            type: "contradicts",
            source: c.id,
            target: m.target.id,
            weight: Math.min(2.0, 1.1 + m.score / 20),
            convergence_tier: 4,
            rationale: `Hint match: "${hint}"`,
            evidence_label: hint,
            evidence_source_ids: [
              ...c.canonical_source_ids.slice(0, 2),
              ...m.target.canonical_source_ids.slice(0, 2),
            ],
            undirected: true,
          });
        }
      }
    }
  }

  // Step 2: Cross-domain Tier-4 cluster contradiction bridges
  for (const cl of compiledClusters) {
    if (cl.tier !== 4 || cl.contradicting_claim_ids.length === 0) continue;
    // Select 1 lead supporting claim per supporting domain and connect to contradicting claims
    const leadSuppByDomain = new Map();
    for (const sid of cl.supporting_claim_ids) {
      const sc = claimMap.get(sid);
      if (!leadSuppByDomain.has(sc.domain_id)) {
        leadSuppByDomain.set(sc.domain_id, sc);
      }
    }
    const leadContra = cl.contradicting_claim_ids
      .slice(0, 4)
      .map((id) => claimMap.get(id));

    for (const sc of leadSuppByDomain.values()) {
      for (const cc of leadContra) {
        if (sc.id === cc.id) continue;
        directContradictionPairs.add(pairKey(sc.id, cc.id));
        upsertEdge({
          type: "contradicts",
          source: sc.id,
          target: cc.id,
          weight: sc.domain_id !== cc.domain_id ? 1.8 : 1.5,
          convergence_tier: 4,
          rationale: `Tier-4 cluster tension [${cl.id}]: ${cl.title}`,
          evidence_label: `Cluster: ${cl.title}`,
          evidence_source_ids: [
            ...sc.canonical_source_ids.slice(0, 1),
            ...cc.canonical_source_ids.slice(0, 1),
          ],
          undirected: true,
        });
      }
    }
  }

  // 6e. AGREES_WITH edges
  // Step 1: Direct clm-* IDs + descriptive hints in agrees_with_hints
  for (const c of allClaims) {
    const cCluster = clusterById.get(claimToCluster.get(c.id));
    for (const hint of c.agrees_with_hints) {
      if (/^clm-[a-z0-9-]+$/.test(hint) && claimMap.has(hint)) {
        const target = claimMap.get(hint);
        if (directContradictionPairs.has(pairKey(c.id, target.id))) continue;
        upsertEdge({
          type: "agrees_with",
          source: c.id,
          target: target.id,
          weight: 2.0,
          convergence_tier: cCluster.tier,
          rationale: `Direct extraction agreement hint (${c.id} <-> ${target.id})`,
          evidence_label: "Direct clm-* agreement hint",
          evidence_source_ids: [
            ...c.canonical_source_ids.slice(0, 2),
            ...target.canonical_source_ids.slice(0, 2),
          ],
          undirected: true,
        });
      } else {
        const matches = matchDescriptiveHint(c, hint, false);
        for (const m of matches) {
          if (directContradictionPairs.has(pairKey(c.id, m.target.id))) continue;
          upsertEdge({
            type: "agrees_with",
            source: c.id,
            target: m.target.id,
            weight: Math.min(2.0, 1.1 + m.score / 20),
            convergence_tier: cCluster.tier,
            rationale: `Hint match: "${hint}"`,
            evidence_label: hint,
            evidence_source_ids: [
              ...c.canonical_source_ids.slice(0, 2),
              ...m.target.canonical_source_ids.slice(0, 2),
            ],
            undirected: true,
          });
        }
      }
    }
  }

  // Step 2: Cross-domain convergence-cluster co-support bridges
  for (const cl of compiledClusters) {
    if (cl.supporting_domains.length < 2) continue;
    // Pick up to 2 lead supporting claims per domain to connect cross-domain without quadratic explosion
    const leadsByDomain = new Map();
    for (const cid of cl.supporting_claim_ids) {
      const c = claimMap.get(cid);
      const list = leadsByDomain.get(c.domain_id) || [];
      if (list.length < 2) {
        list.push(c);
        leadsByDomain.set(c.domain_id, list);
      }
    }
    const domainList = [...leadsByDomain.keys()].sort();
    for (let i = 0; i < domainList.length; i++) {
      for (let j = i + 1; j < domainList.length; j++) {
        const a = leadsByDomain.get(domainList[i])[0];
        const b = leadsByDomain.get(domainList[j])[0];
        if (directContradictionPairs.has(pairKey(a.id, b.id))) continue;
        upsertEdge({
          type: "agrees_with",
          source: a.id,
          target: b.id,
          weight: cl.tier === 1 ? 1.8 : 1.4,
          convergence_tier: cl.tier,
          rationale: `Cross-domain convergence in [${cl.id}]: ${cl.title}`,
          evidence_label: `Cluster: ${cl.title}`,
          evidence_source_ids: [
            ...a.canonical_source_ids.slice(0, 1),
            ...b.canonical_source_ids.slice(0, 1),
          ],
          undirected: true,
        });
      }
    }
  }

  // 6f. CROSS_REFERENCES edges
  // (i) Sources -> secondary_domains & co-cited extraction domains
  const sourceExtractionDomains = new Map();
  for (const c of allClaims) {
    for (const sid of c.canonical_source_ids) {
      if (!sourceExtractionDomains.has(sid)) sourceExtractionDomains.set(sid, new Set());
      sourceExtractionDomains.get(sid).add(c.domain_id);
    }
  }
  for (const s of masterCatalog.sources) {
    const secondaryDoms = new Set(s.secondary_domains || []);
    const citedDoms = sourceExtractionDomains.get(s.id) || new Set();
    for (const domId of [...secondaryDoms, ...citedDoms]) {
      if (domId !== s.domain_id && DOMAIN_IDS.includes(domId)) {
        upsertEdge({
          type: "cross_references",
          source: s.id,
          target: domId,
          weight: citedDoms.has(domId) ? 1.4 : 1.0,
          rationale: citedDoms.has(domId)
            ? `Canonical source co-cited in ${domId}`
            : `Source secondary domain bridge to ${domId}`,
          evidence_source_ids: [s.id],
        });
      }
    }
  }

  // (ii) Deep dives -> linked_domains (cross-domain hub links)
  for (const rh of allDeepDives) {
    for (const domId of rh.linked_domains) {
      if (domId !== rh.domain_id) {
        upsertEdge({
          type: "cross_references",
          source: rh.id,
          target: domId,
          weight: 1.3,
          rationale: `Recursive deep dive bridges ${rh.domain_id} -> ${domId}`,
        });
      }
    }
  }

  // (iii) Dossier related_entity_ids (entity <-> entity)
  for (const ent of canonicalEntitiesMap.values()) {
    for (const rid of ent.dossier_related_entity_ids) {
      if (!canonicalEntitiesMap.has(rid) || rid === ent.id) continue;
      upsertEdge({
        type: "cross_references",
        source: ent.id,
        target: rid,
        weight: 1.1,
        rationale: `Entity dossier related_entity_ids link`,
        evidence_source_ids: [...ent.dossier_source_ids].slice(0, 2),
        undirected: true,
      });
    }
  }

  // (iv) Co-cited canonical sources across claims in DIFFERENT domains -> cross_references between claims?
  // Even better: match source.notable_cross_links[] to other canonical sources across domains!
  const sourceNameLookup = [];
  for (const s of masterCatalog.sources) {
    const normT = normalizeNameKey(s.title);
    if (normT.length >= 8) {
      sourceNameLookup.push({
        id: s.id,
        domain_id: s.domain_id,
        normTitle: normT,
        shortTitle: normT.split(" ").slice(0, 4).join(" "),
      });
    }
  }
  for (const s of masterCatalog.sources) {
    if (!s.notable_cross_links || s.notable_cross_links.length === 0) continue;
    let addedForSource = 0;
    for (const linkText of s.notable_cross_links) {
      const normLink = normalizeNameKey(linkText);
      if (normLink.length < 6) continue;
      for (const cand of sourceNameLookup) {
        if (cand.id === s.id || cand.domain_id === s.domain_id) continue;
        if (
          normLink.includes(cand.normTitle) ||
          (cand.normTitle.length >= 14 && cand.normTitle.includes(normLink) && normLink.length >= 12)
        ) {
          upsertEdge({
            type: "cross_references",
            source: s.id,
            target: cand.id,
            weight: 1.3,
            rationale: `Notable cross-link: "${linkText}"`,
            evidence_label: linkText,
            evidence_source_ids: [s.id, cand.id],
            undirected: true,
          });
          addedForSource += 1;
          break;
        }
      }
      if (addedForSource >= 3) break;
    }
  }

  // 6g. PARALLELS edges
  // (i) Entity dossiers[].cross_domain_parallels (entity <-> entity)
  const entitySearchIndex = [...canonicalEntitiesMap.values()].map((e) => {
    const names = [e.name, ...(e.aliases || [])]
      .map(normalizeNameKey)
      .filter((x) => x.length >= 4);
    const nameToks = new Set(tokenize(`${e.name} ${(e.aliases || []).join(" ")}`));
    const descToks = new Set(tokenize(e.brief_description || ""));
    return { entity: e, names, nameToks, descToks };
  });

  for (const ent of canonicalEntitiesMap.values()) {
    for (const par of ent.dossier_parallels) {
      const taggedDomains = extractDomainTags(par.text);
      const normPar = normalizeNameKey(par.text);
      const parToks = tokenize(par.text);

      let bestMatch = null;
      let bestScore = 0;

      for (const idx of entitySearchIndex) {
        if (idx.entity.id === ent.id) continue;
        const candDoms = idx.entity.seed_domains || [];
        const isTagged =
          taggedDomains.length > 0 && candDoms.some((d) => taggedDomains.includes(d));
        const isDiffDom = !candDoms.includes(par.source_domain);
        if (!isDiffDom && !isTagged) continue;

        let score = 0;
        let nameHit = false;
        for (const nm of idx.names) {
          if (nm.length >= 5 && normPar.includes(nm)) {
            score += 7.5;
            nameHit = true;
            break;
          }
        }
        let nameTokHits = 0;
        let descTokHits = 0;
        for (const t of parToks) {
          if (idx.nameToks.has(t)) {
            score += 3.0;
            nameTokHits += 1;
          } else if (idx.descToks.has(t)) {
            score += 0.9;
            descTokHits += 1;
          }
        }
        if (isTagged) score += 2.0;
        const hasSignal = nameHit || nameTokHits >= 1 || descTokHits >= 3;
        if (hasSignal && score >= 6.5 && score > bestScore) {
          bestScore = score;
          bestMatch = idx.entity;
        }
      }

      if (bestMatch) {
        upsertEdge({
          type: "parallels",
          source: ent.id,
          target: bestMatch.id,
          weight: Math.min(2.2, 1.2 + bestScore / 12),
          convergence_tier: 2,
          rationale: par.text,
          evidence_label: par.text,
          evidence_source_ids: [...ent.dossier_source_ids].slice(0, 2),
          undirected: true,
        });
      }
    }
  }

  // (ii) Cosmology models[].layers[].comparable_to (cosmology_model <-> cosmology_model)
  const cosmoSearchIndex = compiledModels.map((cm) => {
    const layerText = cm.layers.map((l) => `${l.name} ${l.description}`).join(" ");
    const toks = new Set(tokenize(`${cm.tradition_name} ${cm.spacetime_framework} ${layerText}`));
    const titleToks = new Set(tokenize(cm.tradition_name));
    return { model: cm, toks, titleToks };
  });

  const cosmoPairLinks = new Map();
  for (const cm of compiledModels) {
    for (const layer of cm.layers) {
      for (const comp of layer.comparable_to) {
        const taggedDomains = extractDomainTags(comp);
        const compToks = tokenize(comp);
        const normComp = normalizeNameKey(comp);

        let bestModel = null;
        let bestScore = 0;
        for (const idx of cosmoSearchIndex) {
          if (idx.model.id === cm.id) continue;
          let score = 0;
          const isTagged = taggedDomains.includes(idx.model.domain_id);
          if (isTagged) score += 2.5;

          for (const t of compToks) {
            if (idx.titleToks.has(t)) score += 2.8;
            else if (idx.toks.has(t)) score += 1.1;
          }
          // High-signal phrase shortcuts
          if (normComp.includes("law of one") && idx.model.id === "cosmo-ch-ra-densities") score += 7;
          if (normComp.includes("monroe") && idx.model.id === "cosmo-rv-monroe-focus-levels") score += 7;
          if (normComp.includes("gateway") && idx.model.id === "cosmo-rv-gateway-holographic") score += 7;
          if (normComp.includes("campbell") && idx.model.id === "cosmo-rv-campbell-lcs") score += 7;
          if (normComp.includes("bardo") && idx.model.id === "cosmo-nd-bardo-thodol") score += 7;
          if (normComp.includes("duat") && idx.model.id === "cosmo-nd-egyptian-duat") score += 7;
          if (normComp.includes("newton") && idx.model.id === "cosmo-nd-newton-lbl") score += 7;
          if (normComp.includes("cannon") && idx.model.id === "cosmo-nd-cannon-new-earth") score += 7;
          if (normComp.includes("seth") && idx.model.id === "cosmo-ch-seth-frameworks") score += 6;
          if (normComp.includes("theosoph") && idx.model.id === "cosmo-es-theosophical-seven-planes-races") score += 6;
          if (normComp.includes("kabbal") && idx.model.id === "cosmo-am-kabbalistic-four-worlds") score += 7;
          if ((normComp.includes("gnostic") || normComp.includes("pleroma") || normComp.includes("archon")) && idx.model.id === "cosmo-am-gnostic-pleroma-archons") score += 6;
          if ((normComp.includes("vedic") || normComp.includes("loka") || normComp.includes("bhurloka") || normComp.includes("satyaloka")) && idx.model.id === "cosmo-am-vedic-lokas-yugas") score += 7;
          if (normComp.includes("hoffman") && idx.model.id === "cosmo-ml-hoffman-conscious-realism") score += 7;
          if ((normComp.includes("bostrom") || normComp.includes("kastrup") || normComp.includes("idealism")) && idx.model.id === "cosmo-ml-simulation-idealism") score += 6;
          if ((normComp.includes("prison planet") || normComp.includes("loosh")) && idx.model.id === "cosmo-ml-prison-planet-vs-school") score += 6;
          if (normComp.includes("bentov") && idx.model.id === "cosmo-es-bentov-oscillating-torus") score += 7;
          if (normComp.includes("steiner") && idx.model.id === "cosmo-es-steiner-planetary-epochs") score += 7;
          if (normComp.includes("vallee") && idx.model.id === "cosmo-ufo-vallee-control-system") score += 7;

          if (score >= 6.0 && score > bestScore) {
            bestScore = score;
            bestModel = idx.model;
          }
        }

        if (bestModel) {
          const pk = pairKey(cm.id, bestModel.id);
          if (!cosmoPairLinks.has(pk)) {
            cosmoPairLinks.set(pk, { a: cm, b: bestModel, hooks: [] });
          }
          cosmoPairLinks.get(pk).hooks.push(`${layer.name} ↔ ${comp}`);
        }
      }
    }
  }

  for (const link of cosmoPairLinks.values()) {
    const sampleHooks = link.hooks.slice(0, 3).join("; ");
    upsertEdge({
      type: "parallels",
      source: link.a.id,
      target: link.b.id,
      weight: Math.min(3.0, 1.2 + link.hooks.length * 0.35),
      convergence_tier: link.a.domain_id !== link.b.domain_id ? 1 : 2,
      rationale: `${link.hooks.length} aligned layer hook(s): ${sampleHooks}`,
      evidence_label: `${link.hooks.length} comparable cosmology layers`,
      evidence_source_ids: [
        ...link.a.source_ids.slice(0, 2),
        ...link.b.source_ids.slice(0, 2),
      ],
      undirected: true,
    });
  }

  // ==========================================================================
  // 7. COMPUTE DEGREE & CENTRALITY METRICS FOR EVERY NODE
  // ==========================================================================
  const edgesList = [...edgesMap.values()].sort((a, b) => a.id.localeCompare(b.id));
  const weightedDegree = new Map();
  const crossDomainDegree = new Map();

  for (const e of edgesList) {
    const sNode = nodesMap.get(e.source);
    const tNode = nodesMap.get(e.target);
    sNode.degree += 1;
    tNode.degree += 1;
    weightedDegree.set(e.source, (weightedDegree.get(e.source) || 0) + e.weight);
    weightedDegree.set(e.target, (weightedDegree.get(e.target) || 0) + e.weight);
    if (e.cross_domain) {
      crossDomainDegree.set(e.source, (crossDomainDegree.get(e.source) || 0) + 1);
      crossDomainDegree.set(e.target, (crossDomainDegree.get(e.target) || 0) + 1);
    }
  }

  const maxDegree = Math.max(1, ...[...nodesMap.values()].map((n) => n.degree));
  const nodesList = [...nodesMap.values()]
    .map((n) => ({
      ...n,
      metadata: {
        ...n.metadata,
        weighted_degree: Number((weightedDegree.get(n.id) || 0).toFixed(2)),
        cross_domain_degree: crossDomainDegree.get(n.id) || 0,
        degree_centrality: Number((n.degree / maxDegree).toFixed(4)),
      },
    }))
    .sort((a, b) => a.id.localeCompare(b.id));

  // ==========================================================================
  // 8. CURATE FEATURED SUBGRAPH (~296 highest-connectivity nodes across all types)
  // ==========================================================================
  const featuredNodeSet = new Set();

  // Always include all 8 domains, 9 core_questions, and 31 cosmology_models
  for (const n of nodesList) {
    if (
      n.type === "domain" ||
      n.type === "core_question" ||
      n.type === "cosmology_model"
    ) {
      featuredNodeSet.add(n.id);
    }
  }

  // Helper to pick top K nodes per domain for balanced representation
  function pickTopPerDomain(type, perDomain, scorer) {
    for (const domId of DOMAIN_IDS) {
      const pool = nodesList
        .filter((n) => n.type === type && n.domain_id === domId)
        .sort((a, b) => scorer(b) - scorer(a) || a.id.localeCompare(b.id));
      for (const n of pool.slice(0, perDomain)) {
        featuredNodeSet.add(n.id);
      }
    }
  }

  // Count high-signal semantic edges (agrees_with, contradicts, parallels) per node
  const semanticEdgeCount = new Map();
  for (const e of edgesList) {
    if (
      e.type === "agrees_with" ||
      e.type === "contradicts" ||
      e.type === "parallels"
    ) {
      semanticEdgeCount.set(e.source, (semanticEdgeCount.get(e.source) || 0) + 1);
      semanticEdgeCount.set(e.target, (semanticEdgeCount.get(e.target) || 0) + 1);
    }
  }

  // 24 deep_dives (3 per domain)
  pickTopPerDomain(
    "deep_dive",
    3,
    (n) => (n.metadata.cross_domain_degree || 0) * 3 + n.degree
  );

  // 80 entities (10 per domain)
  pickTopPerDomain(
    "entity",
    10,
    (n) =>
      (semanticEdgeCount.get(n.id) || 0) * 5 +
      (n.metadata.cross_domain_score || 0) * 4 +
      (n.metadata.has_dossier ? 6 : 0) +
      n.degree
  );

  // 96 claims (12 per domain, prioritizing Tier 1 & Tier 4 cross-domain claims)
  pickTopPerDomain(
    "claim",
    12,
    (n) =>
      (semanticEdgeCount.get(n.id) || 0) * 6 +
      (n.metadata.cross_domain_degree || 0) * 4 +
      (n.metadata.convergence_tier === 4 || n.metadata.convergence_tier === 1 ? 5 : 0) +
      n.degree
  );

  // 48 canonical sources (6 per domain, prioritizing S-tier & cross-domain co-cited sources)
  pickTopPerDomain(
    "source",
    6,
    (n) =>
      (n.priority_tier === "S" ? 15 : n.priority_tier === "A" ? 6 : 0) +
      (n.metadata.cross_domain_degree || 0) * 5 +
      n.degree
  );

  const featuredNodeIds = [...featuredNodeSet].sort();

  // Select interconnecting edges inside featured_subgraph, prioritizing semantic types
  const EDGE_PRIORITY = {
    contradicts: 6,
    agrees_with: 5,
    parallels: 4,
    cross_references: 3,
    belongs_to: 2,
    mentions: 1,
  };

  const candidateFeaturedEdges = edgesList.filter(
    (e) => featuredNodeSet.has(e.source) && featuredNodeSet.has(e.target)
  );

  // Keep ALL contradicts, agrees_with, parallels, cross_references, and belongs_to;
  // include high-weight / cross-domain mentions so canvas renders smoothly at 60fps.
  const featuredEdges = candidateFeaturedEdges.filter((e) => {
    if (e.type !== "mentions") return true;
    return e.cross_domain || e.weight >= 1.2;
  });

  featuredEdges.sort(
    (a, b) =>
      EDGE_PRIORITY[b.type] - EDGE_PRIORITY[a.type] ||
      b.weight - a.weight ||
      a.id.localeCompare(b.id)
  );

  const featuredEdgeIds = featuredEdges.map((e) => e.id).sort();

  // ==========================================================================
  // 9. COMPUTE STATS & ASSEMBLE knowledge-graph.json
  // ==========================================================================
  const nodesByType = {};
  const nodesByDomain = {};
  for (const n of nodesList) {
    nodesByType[n.type] = (nodesByType[n.type] || 0) + 1;
    const dKey = n.domain_id || "cross-domain";
    nodesByDomain[dKey] = (nodesByDomain[dKey] || 0) + 1;
  }

  const edgesByType = {};
  let crossDomainEdgeCount = 0;
  for (const e of edgesList) {
    edgesByType[e.type] = (edgesByType[e.type] || 0) + 1;
    if (e.cross_domain) crossDomainEdgeCount += 1;
  }

  const featuredEdgesByType = {};
  for (const e of featuredEdges) {
    featuredEdgesByType[e.type] = (featuredEdgesByType[e.type] || 0) + 1;
  }

  const knowledgeGraph = {
    schema_version: "1.0.0",
    generated_at: generatedAt,
    nodes: nodesList,
    edges: edgesList,
    stats: {
      node_count: nodesList.length,
      edge_count: edgesList.length,
      cross_domain_edge_count: crossDomainEdgeCount,
      nodes_by_type: nodesByType,
      edges_by_type: edgesByType,
      nodes_by_domain: nodesByDomain,
      convergence_tier_counts: convergenceTierCounts,
      featured_subgraph_node_count: featuredNodeIds.length,
      featured_subgraph_edge_count: featuredEdgeIds.length,
      featured_edges_by_type: featuredEdgesByType,
    },
    featured_subgraph: {
      title: "High-Connectivity Comparative Cosmology Backbone",
      description:
        "Curated subgraph of the highest-connectivity domains, core questions, cosmology models, entities, claims, deep dives, and anchor sources across all 8 macro-domains, optimized for 60fps interactive exploration.",
      node_ids: featuredNodeIds,
      edge_ids: featuredEdgeIds,
    },
  };

  // ==========================================================================
  // 10. INLINE INTEGRITY & SCHEMA SELF-VALIDATION
  // ==========================================================================
  const nodeIdSet = new Set(nodesList.map((n) => n.id));
  const edgeIdSet = new Set(edgesList.map((e) => e.id));

  for (const e of edgesList) {
    if (!nodeIdSet.has(e.source) || !nodeIdSet.has(e.target)) {
      throw new Error(`Dangling edge endpoint in ${e.id}: ${e.source} -> ${e.target}`);
    }
    for (const sid of e.evidence_source_ids) {
      if (!/^src-[a-z0-9][a-z0-9-]*$/.test(sid)) {
        throw new Error(`Invalid evidence_source_id ${sid} in edge ${e.id}`);
      }
    }
  }
  for (const nid of featuredNodeIds) {
    if (!nodeIdSet.has(nid)) throw new Error(`Dangling featured node ${nid}`);
  }
  for (const eid of featuredEdgeIds) {
    if (!edgeIdSet.has(eid)) throw new Error(`Dangling featured edge ${eid}`);
  }

  // ==========================================================================
  // 11. WRITE ALL 4 ARTIFACTS
  // ==========================================================================
  writeJson(path.join(GRAPH_DIR, "knowledge-graph.json"), knowledgeGraph);
  writeJson(path.join(GRAPH_DIR, "convergence-matrix.json"), convergenceMatrix);
  writeJson(path.join(GRAPH_DIR, "timeline-master.json"), timelineMaster);
  writeJson(path.join(GRAPH_DIR, "cosmology-comparison.json"), cosmologyComparison);

  // Print concise build report
  console.log("=== Wave 3 Knowledge Graph Pipeline Complete ===");
  console.log(`Generated at (deterministic): ${generatedAt}`);
  console.log(`Nodes: ${knowledgeGraph.stats.node_count}`, JSON.stringify(nodesByType));
  console.log(
    `Edges: ${knowledgeGraph.stats.edge_count} (cross-domain: ${crossDomainEdgeCount})`,
    JSON.stringify(edgesByType)
  );
  console.log(
    `Featured subgraph: ${featuredNodeIds.length} nodes, ${featuredEdgeIds.length} edges`,
    JSON.stringify(featuredEdgesByType)
  );
  console.log(
    `Convergence matrix: ${compiledClusters.length} clusters covering ${allClaims.length} claims`,
    JSON.stringify(convergenceTierCounts)
  );
  console.log(
    `Timeline master: ${masterTimelineEvents.length} events across ${erasGrouped.length} eras`,
    JSON.stringify(countsByEra)
  );
  console.log(
    `Cosmology comparison: ${compiledModels.length} models, ${totalLayersMapped} layers across ${compiledStrata.length} strata`,
    JSON.stringify(cosmologyComparison.stats.layers_by_stratum)
  );
}

main();
