#!/usr/bin/env node
/**
 * scripts/prepare-web-data.mjs
 *
 * Transforms the canonical 15-domain research corpus under data/, registry/, and docs/books/
 * into 18 modular, alias-resolved, static JSON bundles under BOTH:
 *   - web/public/data/*.json
 *   - api/v1/*.json (+ api/v1/index.json API manifest)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { auditDirectory } from "./audit-json-type-drift.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const WEB_OUT_DIR = path.join(ROOT, "web", "public", "data");
const API_OUT_DIR = path.join(ROOT, "api", "v1");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), "utf8"));
}

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function writeJsonToDir(dir, filename, data, pretty = false) {
  fs.mkdirSync(dir, { recursive: true });
  const outPath = path.join(dir, filename);
  const raw = pretty ? JSON.stringify(data, null, 2) + "\n" : JSON.stringify(data);
  fs.writeFileSync(outPath, raw, "utf8");
  return Buffer.byteLength(raw, "utf8");
}

function countWords(text) {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const DOMAIN_META = {
  "01-channeling": {
    short_name: "Channeling",
    accent: "#C9A45C",
    description:
      "Trance and conscious channeling corpora including the Law of One (Ra Material), Seth, Urantia, Cassiopaea, Bashar, and Cayce.",
  },
  "02-remote-viewing": {
    short_name: "Remote Viewing & Psi",
    accent: "#5FA8A3",
    description:
      "Declassified military psi programs (STARGATE, SRI, Gateway Process), Monroe Institute OBE cartography, and parapsychology.",
  },
  "03-ufo-crashes": {
    short_name: "UFO/UAP & Official Records",
    accent: "#7E93C9",
    description:
      "FOIA records, congressional UAP testimony, whistleblowers, crash-retrieval claims, and official AARO/Pentagon evaluations.",
  },
  "04-contact-abduction": {
    short_name: "Contact & Non-Human Lore",
    accent: "#A78BFA",
    description:
      "1950s contactee movements, clinical abduction research (Mack, Jacobs, Hopkins), ultraterrestrial hypotheses, and NHI taxonomies.",
  },
  "05-ancient-myth": {
    short_name: "Ancient Myth & Apocrypha",
    accent: "#D98A54",
    description:
      "Mesopotamian, Vedic, Egyptian, Gnostic, Kabbalistic, Enochian, and indigenous cosmogonies alongside academic philology.",
  },
  "06-esotericism": {
    short_name: "Western Esotericism",
    accent: "#D4AF6A",
    description:
      "Theosophy, Hermeticism, Neoplatonism, Rosicrucian and mystery-school cosmologies, and modern academic historiography.",
  },
  "07-afterlife-nde": {
    short_name: "Afterlife & NDE Research",
    accent: "#6BB89F",
    description:
      "Clinical near-death experience studies (Greyson, Parnia, van Lommel), UVA reincarnation cases, and inter-life regression literature.",
  },
  "08-modern-lore": {
    short_name: "Modern Lore & Simulation",
    accent: "#C96A5B",
    description:
      "Information-theoretic physics, simulation hypotheses, analytic idealism, temporal anomalies, and internet-era synthesis lore.",
  },
  "09-interviews-social": {
    short_name: "Interviews & Media",
    accent: "#D48C5A",
    description:
      "Long-form podcasts (TOE, New Thinking Allowed, JRE, Lex Fridman), UAP documentaries, FOIA journalism, and online research ecosystems.",
  },
  "10-psychedelics-shamanism": {
    short_name: "Psychedelics & Shamanism",
    accent: "#A47EC9",
    description:
      "Clinical DMT/psilocybin neuroscience, entity-encounter surveys, Amazonian and Indigenous shamanic cosmologies, and REBUS critiques.",
  },
  "11-megaliths-anomalies": {
    short_name: "Megaliths & Anomalies",
    accent: "#B8986B",
    description:
      "Monumental megalithic engineering, planetary grids, lunar/Martian anomalies, SETI/Fermi-Zoo hypotheses, and forensic OOPArt audits.",
  },
  "12-consciousness-physics": {
    short_name: "Consciousness & Physics",
    accent: "#5CA4C9",
    description:
      "Quantum foundations (Wheeler, Bohm, Everett, AdS/CFT), Orch-OR and quantum biology, IIT/panpsychism/idealism, warp metrics, and retrocausality.",
  },
  "13-mysticism-astral-energy": {
    short_name: "Mysticism & Astral",
    accent: "#C97A9E",
    description:
      "Perennial philosophy and non-dual mysticism, lucid dreaming and OBE/astral projection cartography, Kundalini/chakra/biofield traditions, and Fortean high strangeness.",
  },
  "14-alchemy-sound-healing": {
    short_name: "Alchemy & Sound",
    accent: "#D19A66",
    description:
      "Hermetic alchemy and historical chymistry, harmonic cosmology and Nada Brahma, cymatics and archaeoacoustics, frequency lore, spontaneous remission, placebo neurobiology, and biofield healing trials.",
  },
  "15-cycles-memory-nonlocal": {
    short_name: "Cycles & Earth Minds",
    accent: "#6DB39A",
    description:
      "Cyclical catastrophism, Laschamp and Miyake events, precession and heliobiology, savants, xenoglossy and morphic resonance, and plant, fungal, cetacean, cephalopod and Gaian minds.",
  },
};

const CORE_QUESTION_META = [
  {
    id: "origin-of-universe",
    label: "Origin of the Universe",
    short_label: "Cosmic Origin",
    question: "How did reality emerge—from undifferentiated consciousness, divine Logos, quantum information, or impersonal physical expansion?",
    essay_slug: "origin-of-universe",
  },
  {
    id: "dimensions-densities",
    label: "Dimensions, Densities & Spacetime",
    short_label: "Dimensions & Densities",
    question: "How do densities, astral planes, subtle bodies, and holographic or spacetime models map onto one another?",
    essay_slug: "dimensions-densities-spacetime",
  },
  {
    id: "earth-history",
    label: "Earth's Deep & Hidden History",
    short_label: "Earth History",
    question: "How do claims of Atlantis, Lemuria, Younger Dryas cataclysms, and anomalous megaliths compare against modern geology?",
    essay_slug: "earth-history",
  },
  {
    id: "human-history",
    label: "Human Origins & Intervention",
    short_label: "Human History",
    question: "Where do genetic-intervention myths, Watchers, and starseed narratives collide with paleoanthropology and genetics?",
    essay_slug: "human-history",
  },
  {
    id: "other-civilizations",
    label: "Other Civilizations & NHI Taxonomies",
    short_label: "Other Civilizations",
    question: "Are purported non-human intelligences extraterrestrial, interdimensional, cryptoterrestrial, or psychosocial archetypes?",
    essay_slug: "other-civilizations",
  },
  {
    id: "afterlife",
    label: "Death, Afterlife & Reincarnation",
    short_label: "Afterlife & Death",
    question: "What overlaps—and sharp disagreements—exist between clinical NDEs, Bardo texts, regression reports, and soul-trap lore?",
    essay_slug: "afterlife-and-death",
  },
  {
    id: "purpose-of-life",
    label: "Purpose of Life & Soul Evolution",
    short_label: "Purpose of Life",
    question: "Is incarnate existence a school for catalyst and polarity, a liberation path, a game, or an emergent biological phenomenon?",
    essay_slug: "purpose-of-life",
  },
  {
    id: "civilization-management",
    label: "Civilization Management & Control",
    short_label: "Civilization Control",
    question: "How do quarantine/free-will hypotheses, Vallee's control system, Archon myths, and secrecy narratives frame human autonomy?",
    essay_slug: "civilization-management",
  },
  {
    id: "time-travel-future",
    label: "Time Travel, Precognition & Futures",
    short_label: "Future & Time Travel",
    question: "How do retrocausality, probable timelines, Montauk/Looking Glass lore, and eschatological shifts compare with physics?",
    essay_slug: "future-and-time-travel",
  },
];

const EPISTEMIC_LABELS = {
  secondary_analysis: "Secondary Analysis & Scholarship",
  witness_testimony: "Witness & Experiencer Testimony",
  channeled: "Channeled Corpus",
  esoteric_treatise: "Esoteric & Philosophical Treatise",
  historical_text: "Ancient & Historical Primary Text",
  empirical_parapsychology: "Empirical & Clinical Study",
  modern_online_lore: "Modern Online Lore & Synthesis",
  government_declassified: "Government & Declassified Record",
  regression_transcript: "Hypnotic Regression Transcript",
  remote_viewing: "Remote Viewing Session / Report",
  archaeological_anomaly: "Archaeological & Megalithic Anomaly",
  entheogenic_report: "Entheogenic & Shamanic Report",
};

function main() {
  const masterCatalog = readJson("data/index/master-catalog.json");
  const entitySeedGraph = readJson("data/index/entity-seed-graph.json");
  const topicHierarchy = readJson("data/index/topic-hierarchy.json");
  const rabbitHolesData = readJson("data/index/rabbit-holes.json");
  const knowledgeGraph = readJson("data/graph/knowledge-graph.json");
  const convergenceMatrix = readJson("data/graph/convergence-matrix.json");
  const timelineMaster = readJson("data/graph/timeline-master.json");
  const cosmologyComparison = readJson("data/graph/cosmology-comparison.json");
  const bookBlueprints = readJson("data/books/book-blueprints.json");
  const registryTopics = readJson("registry/all-topics.json");
  const registryItems = readJson("registry/all-items.json");
  const registrySources = readJson("registry/all-sources.json");
  const futureScenariosRaw = readJson("data/future/future-scenarios.json");
  const grandSynthesisRaw = readJson("data/synthesis/grand-synthesis.json");
  const exploratoryTopicsRaw = readJson("data/explorations/exploratory-topics.json");
  const beingsDirectoryRaw = readJson("data/beings/beings-directory.json");

  const sourceAliasMap = masterCatalog.source_id_alias_map || {};
  const mergedSourceAliases = masterCatalog.merged_source_aliases || {};
  const entityAliasMap = entitySeedGraph.entity_id_alias_map || {};
  const mergedEntityAliases = entitySeedGraph.merged_entity_aliases || {};

  const resolveSourceId = (id) => sourceAliasMap[id] || id;
  const resolveEntityId = (id) => entityAliasMap[id] || id;

  const dedupeResolve = (arr, resolver) => {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    const out = [];
    for (const item of arr) {
      const resolved = resolver(item);
      if (resolved && !seen.has(resolved)) {
        seen.add(resolved);
        out.push(resolved);
      }
    }
    return out;
  };

  // Replace any aliased src-* / ent-* IDs in free-form markdown/text
  const replaceInlineAliases = (text) => {
    if (typeof text !== "string" || !text) return text;
    return text.replace(/\b(src|ent)-[a-z0-9-]+\b/g, (match) => {
      if (match.startsWith("src-") && mergedSourceAliases[match]) {
        return mergedSourceAliases[match];
      }
      if (match.startsWith("ent-") && mergedEntityAliases[match]) {
        return mergedEntityAliases[match];
      }
      return match;
    });
  };

  // Load all 15 extractions
  const extractionFiles = fs
    .readdirSync(path.join(ROOT, "data/extractions"))
    .filter((f) => f.endsWith(".json"))
    .sort();

  const allClaims = [];
  const allDeepDives = [];
  const dossiersByEntity = new Map();
  const domainClaimCounts = {};

  // Build claim -> cluster & tier lookup from convergence matrix
  const claimClusterLookup = new Map();
  for (const cluster of convergenceMatrix.clusters) {
    for (const cid of cluster.supporting_claim_ids || []) {
      if (!claimClusterLookup.has(cid)) {
        claimClusterLookup.set(cid, {
          cluster_id: cluster.id,
          cluster_title: cluster.title,
          convergence_tier: cluster.tier,
          stance: "supporting",
        });
      }
    }
    for (const cid of cluster.contradicting_claim_ids || []) {
      if (!claimClusterLookup.has(cid)) {
        claimClusterLookup.set(cid, {
          cluster_id: cluster.id,
          cluster_title: cluster.title,
          convergence_tier: cluster.tier,
          stance: "contradicting",
        });
      }
    }
  }

  for (const file of extractionFiles) {
    const ex = readJson(path.join("data/extractions", file));
    const domainId = ex.domain_id;
    domainClaimCounts[domainId] = (ex.claims || []).length;

    for (const d of ex.entity_dossiers || []) {
      const canonicalId = resolveEntityId(d.entity_id);
      if (!dossiersByEntity.has(canonicalId)) {
        dossiersByEntity.set(canonicalId, []);
      }
      dossiersByEntity.get(canonicalId).push({
        domain_id: domainId,
        original_entity_id: d.entity_id,
        origin_or_realm: d.origin_or_realm || "",
        role_and_alleged_intent: d.role_and_alleged_intent || "",
        detailed_profile: d.detailed_profile || "",
        source_ids: dedupeResolve(d.source_ids, resolveSourceId),
        related_entity_ids: dedupeResolve(d.related_entity_ids, resolveEntityId),
        cross_domain_parallels: d.cross_domain_parallels || [],
        aliases: d.aliases || [],
      });
    }

    for (const c of ex.claims || []) {
      const clusterInfo = claimClusterLookup.get(c.id);
      allClaims.push({
        id: c.id,
        domain_id: domainId,
        core_question: c.core_question,
        topic_cluster: c.topic_cluster,
        claim_title: c.claim_title,
        claim_text: c.claim_text,
        source_ids: dedupeResolve(c.source_ids, resolveSourceId),
        entity_ids: dedupeResolve(c.entity_ids, resolveEntityId),
        epistemic_category: c.epistemic_category,
        citation_reference: c.citation_reference || "",
        agrees_with_hints: c.agrees_with_hints || [],
        contradicts_hints: c.contradicts_hints || [],
        cluster_id: clusterInfo?.cluster_id || null,
        cluster_title: clusterInfo?.cluster_title || null,
        convergence_tier: clusterInfo?.convergence_tier || null,
      });
    }

    for (const dd of ex.recursive_deep_dives || []) {
      const normalizedSources = (dd.newly_discovered_sources || []).map((s) => {
        if (typeof s === "string") return s;
        if (s && typeof s === "object") {
          const title = typeof s.title === "string" ? s.title.trim() : "";
          const note = typeof s.note === "string" ? s.note.trim() : "";
          if (title && note) return `${title} — ${note}`;
          if (title) return title;
          if (note) return note;
          return JSON.stringify(s);
        }
        return String(s);
      });
      allDeepDives.push({
        id: dd.id,
        domain_id: domainId,
        title: dd.title,
        level: dd.level || 5,
        summary: dd.summary,
        newly_discovered_sources: normalizedSources,
        linked_domains: dd.linked_domains || [domainId],
        linked_entity_ids: dedupeResolve(dd.linked_entity_ids, resolveEntityId),
      });
    }
  }

  // Load & alias-resolve all 10 essays
  const essayFiles = fs
    .readdirSync(path.join(ROOT, "data/essays"))
    .filter((f) => f.endsWith(".json"))
    .sort();

  let essaySourceAliasFixes = 0;
  let essayEntityAliasFixes = 0;

  const resolveEssaySourceList = (list) => {
    for (const id of list || []) {
      if (mergedSourceAliases[id]) essaySourceAliasFixes++;
    }
    return dedupeResolve(list, resolveSourceId);
  };

  const resolveEssayEntityList = (list) => {
    for (const id of list || []) {
      if (mergedEntityAliases[id]) essayEntityAliasFixes++;
    }
    return dedupeResolve(list, resolveEntityId);
  };

  const essays = essayFiles
    .map((file) => {
      const e = readJson(path.join("data/essays", file));
      const executive_synthesis = replaceInlineAliases(e.executive_synthesis);
      const sections = (e.sections || []).map((s) => ({
        id: s.id,
        heading: s.heading,
        body_markdown: replaceInlineAliases(s.body_markdown),
      }));
      const traditions_compared = (e.traditions_compared || []).map((t) => ({
        tradition: t.tradition,
        domain_id: t.domain_id,
        core_claim: replaceInlineAliases(t.core_claim),
        key_source_ids: resolveEssaySourceList(t.key_source_ids),
      }));
      const convergences = (e.convergences || []).map((c) => ({
        title: c.title,
        tier: c.tier,
        description: replaceInlineAliases(c.description),
        source_ids: resolveEssaySourceList(c.source_ids),
      }));
      const contradictions = (e.contradictions || []).map((c) => ({
        title: c.title,
        description: replaceInlineAliases(c.description),
        positions: (c.positions || []).map((p) => ({
          label: p.label,
          summary: replaceInlineAliases(p.summary),
          source_ids: resolveEssaySourceList(p.source_ids),
        })),
      }));
      const cited_source_ids = resolveEssaySourceList(e.cited_source_ids);
      const related_entity_ids = resolveEssayEntityList(e.related_entity_ids);

      const word_count =
        countWords(executive_synthesis) +
        sections.reduce((acc, s) => acc + countWords(s.body_markdown), 0);

      return {
        slug: e.slug,
        order: e.order,
        core_question: e.core_question,
        title: e.title,
        subtitle: e.subtitle,
        reading_time_minutes: e.reading_time_minutes,
        word_count,
        dominant_convergence_tier: e.dominant_convergence_tier,
        executive_synthesis,
        sections,
        traditions_compared,
        convergences,
        contradictions,
        cited_source_ids,
        related_entity_ids,
        related_essay_slugs: e.related_essay_slugs || [],
      };
    })
    .sort((a, b) => a.order - b.order);

  // Build entity back-references from claims, timeline, essays
  const entityClaimsMap = new Map();
  for (const c of allClaims) {
    for (const eid of c.entity_ids) {
      if (!entityClaimsMap.has(eid)) entityClaimsMap.set(eid, []);
      entityClaimsMap.get(eid).push(c.id);
    }
  }

  const entityTimelineMap = new Map();
  for (const ev of timelineMaster.events || []) {
    for (const eid of dedupeResolve(ev.entity_ids, resolveEntityId)) {
      if (!entityTimelineMap.has(eid)) entityTimelineMap.set(eid, []);
      entityTimelineMap.get(eid).push(ev.id);
    }
  }

  const entityEssaysMap = new Map();
  for (const es of essays) {
    for (const eid of es.related_entity_ids) {
      if (!entityEssaysMap.has(eid)) entityEssaysMap.set(eid, []);
      entityEssaysMap.get(eid).push(es.slug);
    }
  }

  // Enrich all 317 canonical entities
  const enrichedEntities = (entitySeedGraph.entities || []).map((ent) => {
    const dossiers = dossiersByEntity.get(ent.id) || [];
    const mergedAliases = Array.from(
      new Set([...(ent.aliases || []), ...dossiers.flatMap((d) => d.aliases || [])])
    );
    const mergedRelated = Array.from(
      new Set(dossiers.flatMap((d) => d.related_entity_ids || []))
    ).filter((id) => id !== ent.id);
    const mergedParallels = Array.from(
      new Set(dossiers.flatMap((d) => d.cross_domain_parallels || []))
    );
    const linkedSourceIds = dedupeResolve(
      [
        ...(ent.primary_sources || []),
        ...(ent.mentioned_in_sources || []),
        ...dossiers.flatMap((d) => d.source_ids || []),
      ],
      resolveSourceId
    );
    const primaryDossier = dossiers[0] || null;

    return {
      id: ent.id,
      alias_ids: ent.alias_ids || [ent.id],
      name: ent.name,
      entity_type: ent.entity_type,
      aliases: mergedAliases,
      seed_domains: ent.seed_domains || [],
      domains: ent.domains || ent.seed_domains || [],
      primary_sources: dedupeResolve(ent.primary_sources || [], resolveSourceId),
      linked_source_ids: linkedSourceIds,
      cross_domain_score: ent.cross_domain_score || (ent.domains || []).length,
      brief_description: ent.brief_description || "",
      has_dossier: dossiers.length > 0,
      origin_or_realm: primaryDossier?.origin_or_realm || null,
      role_and_alleged_intent: primaryDossier?.role_and_alleged_intent || null,
      detailed_profile: primaryDossier?.detailed_profile || null,
      related_entity_ids: mergedRelated,
      cross_domain_parallels: mergedParallels,
      dossier_perspectives: dossiers.map((d) => ({
        domain_id: d.domain_id,
        origin_or_realm: d.origin_or_realm,
        role_and_alleged_intent: d.role_and_alleged_intent,
        detailed_profile: d.detailed_profile,
        source_ids: d.source_ids,
        cross_domain_parallels: d.cross_domain_parallels,
      })),
      linked_claim_ids: entityClaimsMap.get(ent.id) || [],
      linked_timeline_ids: entityTimelineMap.get(ent.id) || [],
      linked_essay_slugs: entityEssaysMap.get(ent.id) || [],
    };
  });

  // Catalog payload
  const l2ByDomain = new Map();
  for (const d of topicHierarchy.domains || []) {
    l2ByDomain.set(
      d.domain_id,
      (d.level2_subjects || []).map((s) => ({
        id: s.id,
        name: s.name,
        description: s.description,
        source_count: s.l3_sources?.canonical_count || 0,
        verified_url_count: s.l3_sources?.verified_url_count || 0,
        s_tier_count: s.l3_sources?.tier_counts?.S || 0,
        core_questions_addressed: s.core_questions_addressed || [],
      }))
    );
  }

  const catalogSources = (masterCatalog.sources || []).map((s) => ({
    id: s.id,
    alias_ids: s.alias_ids || [s.id],
    domain_id: s.domain_id,
    level2_subject_id: s.level2_subject_id,
    secondary_domains: s.secondary_domains || [],
    title: s.title,
    type: s.type,
    authors_or_channels: s.authors_or_channels || [],
    purported_source_entity: s.purported_source_entity || null,
    year_or_span: s.year_or_span || "",
    url: s.url || null,
    url_verified: Boolean(s.url_verified),
    priority_tier: s.priority_tier,
    epistemic_category: s.epistemic_category,
    core_questions: s.core_questions || [],
    summary: s.summary || "",
    key_concepts: s.key_concepts || [],
    notable_cross_links: s.notable_cross_links || [],
    controversies_or_caveats: s.controversies_or_caveats || "",
  }));

  const catalogDomains = (masterCatalog.domains || []).map((d) => {
    const stat = masterCatalog.stats.by_domain[d.domain_id];
    const meta = DOMAIN_META[d.domain_id] || {
      short_name: d.domain_id,
      accent: "#C9A45C",
      description: "",
    };
    return {
      domain_id: d.domain_id,
      domain_name: d.domain_name,
      short_name: meta.short_name,
      accent: meta.accent,
      description: meta.description,
      level2_subject_count: d.level2_subject_count,
      source_count: d.deduplicated_primary_source_count,
      verified_url_count: stat?.verified_urls_deduplicated || 0,
      tier_counts: stat?.tier_counts_deduplicated || { S: 0, A: 0, B: 0, C: 0 },
      level2_subjects: l2ByDomain.get(d.domain_id) || [],
    };
  });

  // Compact & semantic-weight-sorted Knowledge Graph
  const SEMANTIC_EDGE_TYPES = new Set(["agrees_with", "contradicts", "parallels"]);
  const compactNodes = (knowledgeGraph.nodes || []).map((n) => {
    const m = n.metadata || {};
    const node = {
      id: n.id,
      label: n.label,
      type: n.type,
      domain_id: n.domain_id,
      degree: n.degree,
      cross_domain_degree: m.cross_domain_degree ?? 0,
      weighted_degree: m.weighted_degree ?? n.degree,
      summary: n.summary || "",
    };
    if (n.subtype) node.subtype = n.subtype;
    if (n.priority_tier) node.priority_tier = n.priority_tier;
    if (n.epistemic_category) node.epistemic_category = n.epistemic_category;
    if (m.core_questions) node.core_questions = m.core_questions;
    if (m.core_question) node.core_question = m.core_question;
    if (m.convergence_tier !== undefined && m.convergence_tier !== null) {
      node.convergence_tier = m.convergence_tier;
    }
    if (m.url) node.url = m.url;
    return node;
  });

  const compactEdges = (knowledgeGraph.edges || [])
    .map((e) => {
      const edge = {
        id: e.id,
        source: e.source,
        target: e.target,
        type: e.type,
        weight: e.weight,
        cross_domain: Boolean(e.cross_domain),
      };
      if (e.convergence_tier !== undefined && e.convergence_tier !== null) {
        edge.convergence_tier = e.convergence_tier;
      }
      if (e.rationale) edge.rationale = e.rationale;
      if (e.evidence_source_ids && e.evidence_source_ids.length > 0) {
        edge.evidence_source_ids = e.evidence_source_ids;
      }
      if (e.evidence_label) edge.evidence_label = e.evidence_label;
      return edge;
    })
    .sort((a, b) => {
      const aSem = SEMANTIC_EDGE_TYPES.has(a.type) ? 1 : 0;
      const bSem = SEMANTIC_EDGE_TYPES.has(b.type) ? 1 : 0;
      if (aSem !== bSem) return bSem - aSem;
      if (b.weight !== a.weight) return b.weight - a.weight;
      if (a.cross_domain !== b.cross_domain) return (b.cross_domain ? 1 : 0) - (a.cross_domain ? 1 : 0);
      return a.id.localeCompare(b.id);
    });

  // Sort featured_subgraph.edge_ids to mirror semantic-weight-descending ordering
  const edgeOrderMap = new Map(compactEdges.map((e, i) => [e.id, i]));
  const featuredEdgeIds = [...(knowledgeGraph.featured_subgraph?.edge_ids || [])].sort(
    (a, b) => (edgeOrderMap.get(a) ?? 999999) - (edgeOrderMap.get(b) ?? 999999)
  );

  // Books with embedded full markdown
  let totalBookWords = 0;
  let totalChapters = 0;
  const books = (bookBlueprints.books || [])
    .map((b) => {
      const mdContent = readText(b.markdown_path);
      const word_count = countWords(mdContent);
      totalBookWords += word_count;
      totalChapters += (b.chapters || []).length;
      return {
        ...b,
        chapters: (b.chapters || []).map((ch) => ({
          ...ch,
          key_source_ids: dedupeResolve(ch.key_source_ids, resolveSourceId),
        })),
        key_entities: dedupeResolve(b.key_entities, resolveEntityId),
        word_count,
        markdown_content: mdContent,
      };
    })
    .sort((a, b) => a.order - b.order);

  // Rabbit holes + deep dives
  const groupedRabbitHoles = (rabbitHolesData.rabbit_holes || []).map((rh) => ({
    id: rh.id,
    topic: rh.topic,
    alternate_topics: rh.alternate_topics || [],
    origin_domains: rh.origin_domains || [],
    linked_domains: rh.linked_domains || [],
    linked_entity_ids: dedupeResolve(rh.linked_entity_ids, resolveEntityId),
    linked_source_ids: dedupeResolve(rh.linked_source_ids, resolveSourceId),
    shared_keywords: rh.shared_keywords || [],
    why_interesting: rh.why_interesting || "",
    suggested_next_sources: rh.suggested_next_sources || [],
    member_lead_count: rh.member_lead_count || 1,
    connectivity_score: rh.connectivity_score || 0,
  }));

  // Timeline (clean non-duplicated eras + flat events)
  const timelineEras = (timelineMaster.eras || []).map((era) => ({
    era_bucket: era.era_bucket,
    era_rank: era.era_rank,
    label: era.label,
    description: era.description,
    event_count: era.event_count,
    event_ids: (era.events || []).map((ev) => ev.id),
  }));

  const timelineEvents = (timelineMaster.events || []).map((ev) => ({
    id: ev.id,
    domain_id: ev.domain_id,
    era_bucket: ev.era_bucket,
    era_rank: ev.era_rank,
    date_label: ev.date_label,
    sort_order: ev.sort_order,
    title: ev.title,
    description: ev.description,
    tradition: ev.tradition,
    source_ids: dedupeResolve(ev.source_ids, resolveSourceId),
    entity_ids: dedupeResolve(ev.entity_ids, resolveEntityId),
  }));

  // Cosmology (canonical source_ids; layer `level` labels normalized to strings,
  // matching web/src/types/data.ts and preventing number/string type drift)
  const normalizeLayer = (l) => ({ ...l, level: String(l.level) });
  const cosmologyModels = (cosmologyComparison.models || []).map((m) => ({
    ...m,
    source_ids: dedupeResolve(m.source_ids, resolveSourceId),
    layers: (m.layers || []).map(normalizeLayer),
    layers_by_stratum: Object.fromEntries(
      Object.entries(m.layers_by_stratum || {}).map(([k, arr]) => [k, (arr || []).map(normalizeLayer)])
    ),
  }));
  const cosmologyStrata = (cosmologyComparison.strata || []).map((st) => ({
    ...st,
    entries: (st.entries || []).map(normalizeLayer),
  }));

  // Convergence (preserve stats.total_claims_covered: 410!)
  const convergenceClusters = (convergenceMatrix.clusters || []).map((c) => ({
    ...c,
    source_ids: dedupeResolve(c.source_ids, resolveSourceId),
    entity_ids: dedupeResolve(c.entity_ids, resolveEntityId),
  }));

  // Future scenarios (canonical alias-resolved source & entity IDs)
  const futureScenarios = (futureScenariosRaw.scenarios || []).map((scn) => ({
    ...scn,
    esoteric_or_fringe_framing: replaceInlineAliases(scn.esoteric_or_fringe_framing),
    scientific_or_empirical_reality: replaceInlineAliases(scn.scientific_or_empirical_reality),
    best_estimate: replaceInlineAliases(scn.best_estimate),
    supporting_source_ids: dedupeResolve(scn.supporting_source_ids, resolveSourceId),
    skeptical_source_ids: dedupeResolve(scn.skeptical_source_ids, resolveSourceId),
    related_entity_ids: dedupeResolve(scn.related_entity_ids, resolveEntityId),
  }));

  const futurePayload = {
    generated_at: futureScenariosRaw.generated_at || knowledgeGraph.generated_at,
    overall_synthesis: {
      headline: futureScenariosRaw.overall_synthesis?.headline || "",
      summary_markdown: replaceInlineAliases(
        futureScenariosRaw.overall_synthesis?.summary_markdown || ""
      ),
    },
    stats: {
      total_scenarios: futureScenarios.length,
      by_plausibility: futureScenarios.reduce((acc, s) => {
        acc[s.plausibility_rating] = (acc[s.plausibility_rating] || 0) + 1;
        return acc;
      }, {}),
      by_category: futureScenarios.reduce((acc, s) => {
        acc[s.category] = (acc[s.category] || 0) + 1;
        return acc;
      }, {}),
    },
    scenarios: futureScenarios,
  };

  // Grand Synthesis (10 Corpus Consensus Answers with canonical alias-resolved sources & entities)
  const synthesisAnswers = (grandSynthesisRaw.answers || [])
    .map((ans) => ({
      ...ans,
      corpus_consensus_headline: replaceInlineAliases(ans.corpus_consensus_headline),
      consensus_answer_markdown: replaceInlineAliases(ans.consensus_answer_markdown),
      external_epistemic_note: replaceInlineAliases(ans.external_epistemic_note),
      who_said_what: (ans.who_said_what || []).map((w) => ({
        ...w,
        statement: replaceInlineAliases(w.statement),
        source_id: resolveSourceId(w.source_id),
        entity_ids: dedupeResolve(w.entity_ids, resolveEntityId),
      })),
      graph_focus_entities: dedupeResolve(ans.graph_focus_entities, resolveEntityId),
      cited_source_ids: dedupeResolve(ans.cited_source_ids, resolveSourceId),
    }))
    .sort((a, b) => a.order - b.order);

  const synthesisPayload = {
    schema_version: grandSynthesisRaw.schema_version || "1.0.0",
    generated_at: grandSynthesisRaw.generated_at || knowledgeGraph.generated_at,
    title: grandSynthesisRaw.title || "The Grand Synthesis: 10 Corpus Consensus Answers",
    intro_note: grandSynthesisRaw.intro_note || "",
    total_answers: synthesisAnswers.length,
    total_attributions: synthesisAnswers.reduce(
      (acc, a) => acc + (a.who_said_what?.length || 0),
      0
    ),
    answers: synthesisAnswers,
  };

  // Self-Discovered Emergent Exploratory Topics (32) — explorations.json
  const registryDomainById = new Map((registryItems.items || []).map((it) => [it.id, it.domain_id]));
  const explorationTopics = (exploratoryTopicsRaw.topics || []).map((t) => ({
    id: t.id,
    number: t.number,
    slug: t.slug,
    batch_id: t.batch_id || "",
    category: t.category,
    question: t.question,
    short_title: t.short_title || "",
    why_it_emerged: replaceInlineAliases(t.why_it_emerged || ""),
    corpus_consensus: replaceInlineAliases(t.corpus_consensus || ""),
    who_said_what: (t.who_said_what || []).map((w) => {
      const out = {
        voice: w.voice,
        domain_id: w.domain_id,
        take: replaceInlineAliases(w.take || ""),
      };
      if (w.source_id) out.source_id = resolveSourceId(w.source_id);
      return out;
    }),
    key_agreements: t.key_agreements || [],
    key_contradictions: t.key_contradictions || [],
    external_context: replaceInlineAliases(t.external_context || ""),
    linked_domains: t.linked_domains || [],
    linked_entity_ids: dedupeResolve(t.linked_entity_ids, resolveEntityId),
    cited_source_ids: dedupeResolve(t.cited_source_ids, resolveSourceId),
    voice_count: (t.who_said_what || []).length,
  }));
  const explorationsPayload = {
    generated_at: exploratoryTopicsRaw.generated_at,
    stats: exploratoryTopicsRaw.stats,
    categories: exploratoryTopicsRaw.categories || [],
    topics: explorationTopics,
  };

  // Beings, Ascended Masters, NHI, People & Landmark Sessions (340) — beings.json
  // Null-valued optional fields are omitted (never emitted as null) so every
  // present key keeps one JSON type across all records of a section.
  const cleanRecord = (r) => {
    const out = {};
    for (const [k, v] of Object.entries(r)) {
      if (v === null || v === undefined) continue;
      out[k] = v;
    }
    return out;
  };
  const BEING_SECTION_META = [
    { key: "channeled_beings", label: "Channeled Beings & Collectives" },
    { key: "ascended_masters_angels", label: "Ascended Masters, Angels & Archetypes" },
    { key: "nhi_species_civilizations", label: "NHI Species & Civilizations" },
    { key: "people", label: "People: Channelers, Researchers & Witnesses" },
    { key: "landmark_sessions", label: "Landmark Sessions & Events" },
  ];
  const beingsSections = {};
  for (const { key } of BEING_SECTION_META) {
    beingsSections[key] = (beingsDirectoryRaw[key] || []).map((r) => {
      const rec = cleanRecord({
        ...r,
        source_ids: dedupeResolve(r.source_ids, resolveSourceId),
        entity_id: r.entity_id ? resolveEntityId(r.entity_id) : null,
      });
      rec.domain_id = r.domain_id || registryDomainById.get(r.id) || r.primary_domain || "cross-domain";
      return rec;
    });
  }
  const beingsTotal = Object.values(beingsSections).reduce((n, arr) => n + arr.length, 0);
  const beingsPayload = {
    generated_at: beingsDirectoryRaw.generated_at,
    stats: beingsDirectoryRaw.stats,
    sections: BEING_SECTION_META.map((s) => ({ ...s, count: beingsSections[s.key].length })),
    ...beingsSections,
  };

  // Summary payload for instant landing & chrome hydration
  const totalEssayWords = essays.reduce((acc, e) => acc + e.word_count, 0);
  const claimsByCoreQuestion = {};
  for (const c of allClaims) {
    claimsByCoreQuestion[c.core_question] = (claimsByCoreQuestion[c.core_question] || 0) + 1;
  }
  const clustersByCoreQuestion = convergenceMatrix.stats?.clusters_by_core_question || {};
  const essayBySlug = new Map(essays.map((e) => [e.slug, e]));

  const summaryDomains = catalogDomains.map((d) => ({
    domain_id: d.domain_id,
    domain_name: d.domain_name,
    short_name: d.short_name,
    accent: d.accent,
    description: d.description,
    level2_subject_count: d.level2_subject_count,
    source_count: d.source_count,
    verified_url_count: d.verified_url_count,
    s_tier_count: d.tier_counts.S || 0,
    entity_count:
      entitySeedGraph.stats?.by_domain?.[d.domain_id]?.canonical_seed_entities ??
      entitySeedGraph.stats?.by_domain?.[d.domain_id]?.deduplicated ??
      0,
    claim_count: domainClaimCounts[d.domain_id] || 0,
    timeline_count: timelineMaster.stats?.counts_by_domain?.[d.domain_id] || 0,
    cosmology_count: cosmologyComparison.stats?.models_by_domain?.[d.domain_id] || 0,
  }));

  const summaryCoreQuestions = CORE_QUESTION_META.map((q) => {
    const essay = essayBySlug.get(q.essay_slug);
    return {
      ...q,
      source_count: masterCatalog.stats?.by_core_question?.[q.id]?.deduplicated || 0,
      claim_count: claimsByCoreQuestion[q.id] || 0,
      cluster_count: clustersByCoreQuestion[q.id] || 0,
      dominant_tier: essay?.dominant_convergence_tier || 2,
      reading_time_minutes: essay?.reading_time_minutes || 10,
    };
  });

  const topEntities = [...enrichedEntities]
    .sort((a, b) => {
      if (b.cross_domain_score !== a.cross_domain_score) {
        return b.cross_domain_score - a.cross_domain_score;
      }
      if (b.linked_claim_ids.length !== a.linked_claim_ids.length) {
        return b.linked_claim_ids.length - a.linked_claim_ids.length;
      }
      return b.linked_source_ids.length - a.linked_source_ids.length;
    })
    .slice(0, 12)
    .map((e) => ({
      id: e.id,
      name: e.name,
      entity_type: e.entity_type,
      domains: e.domains,
      cross_domain_score: e.cross_domain_score,
      claim_count: e.linked_claim_ids.length,
      source_count: e.linked_source_ids.length,
      has_dossier: e.has_dossier,
      brief_description: e.brief_description,
    }));

  const featuredEssays = essays.map((e) => ({
    slug: e.slug,
    order: e.order,
    core_question: e.core_question,
    title: e.title,
    subtitle: e.subtitle,
    reading_time_minutes: e.reading_time_minutes,
    word_count: e.word_count,
    dominant_convergence_tier: e.dominant_convergence_tier,
    cited_source_count: e.cited_source_ids.length,
    related_entity_count: e.related_entity_ids.length,
  }));

  const featuredClusters = [
    ...convergenceClusters.filter((c) => c.tier === 1).slice(0, 4),
    ...convergenceClusters.filter((c) => c.tier === 4).slice(0, 4),
  ].map((c) => ({
    id: c.id,
    title: c.title,
    core_question: c.core_question,
    tier: c.tier,
    tier_label: c.tier_label,
    supporting_count: c.supporting_count,
    contradicting_count: c.contradicting_count,
    domains_represented: c.domains_represented,
    source_count: c.source_count,
    summary: c.summary,
  }));

  const epistemicCategories = Object.entries(masterCatalog.stats.by_epistemic_category || {})
    .map(([id, v]) => ({
      id,
      label: EPISTEMIC_LABELS[id] || id,
      count: v.deduplicated,
    }))
    .sort((a, b) => b.count - a.count);

  const summary = {
    generated_at: knowledgeGraph.generated_at,
    counts: {
      sources: catalogSources.length,
      raw_sources: masterCatalog.stats.raw_source_count,
      verified_urls: masterCatalog.stats.verified_urls_deduplicated,
      domains: summaryDomains.length,
      level2_subjects: masterCatalog.stats.level2_subject_count,
      entities: enrichedEntities.length,
      enriched_entities: enrichedEntities.filter((e) => e.has_dossier).length,
      claims: allClaims.length,
      graph_nodes: knowledgeGraph.stats.node_count,
      graph_edges: knowledgeGraph.stats.edge_count,
      cross_domain_edges: knowledgeGraph.stats.cross_domain_edge_count,
      featured_nodes: knowledgeGraph.stats.featured_subgraph_node_count,
      featured_edges: knowledgeGraph.stats.featured_subgraph_edge_count,
      convergence_clusters: convergenceMatrix.stats.total_clusters,
      convergence_claims_covered: convergenceMatrix.stats.total_claims_covered,
      timeline_events: timelineEvents.length,
      cosmology_models: cosmologyModels.length,
      cosmology_layers: cosmologyComparison.stats.total_layers,
      cosmology_strata: cosmologyComparison.stats.total_strata,
      essays: essays.length,
      essay_words: totalEssayWords,
      books: books.length,
      chapters: totalChapters,
      book_words: totalBookWords,
      rabbit_holes: groupedRabbitHoles.length,
      deep_dives: allDeepDives.length,
      registry_topics: registryTopics.stats.total_topics,
      registry_items: registryItems.stats.total_items,
      registry_sources: registrySources.stats.total_canonical_sources,
      future_scenarios: futureScenarios.length,
      synthesis_answers: synthesisAnswers.length,
      exploratory_topics: explorationTopics.length,
      beings_directory_total: beingsTotal,
      channeled_beings: beingsSections.channeled_beings.length,
      ascended_masters_angels: beingsSections.ascended_masters_angels.length,
      nhi_species_civilizations: beingsSections.nhi_species_civilizations.length,
      people: beingsSections.people.length,
      landmark_sessions: beingsSections.landmark_sessions.length,
    },
    domains: summaryDomains,
    core_questions: summaryCoreQuestions,
    convergence_tiers: {
      ...(convergenceMatrix.stats.clusters_by_tier || {}),
      rubric: convergenceMatrix.rubric,
    },
    epistemic_categories: epistemicCategories,
    priority_tiers: {
      S: masterCatalog.stats.by_priority_tier.S.deduplicated,
      A: masterCatalog.stats.by_priority_tier.A.deduplicated,
      B: masterCatalog.stats.by_priority_tier.B.deduplicated,
      C: masterCatalog.stats.by_priority_tier.C.deduplicated,
    },
    top_entities: topEntities,
    featured_essays: featuredEssays,
    featured_clusters: featuredClusters,
  };

  // Write all 18 static JSON bundles
  const outputs = [
    ["summary.json", summary],
    [
      "catalog.json",
      {
        stats: masterCatalog.stats,
        domains: catalogDomains,
        source_alias_map: mergedSourceAliases,
        sources: catalogSources,
      },
    ],
    [
      "entities.json",
      {
        stats: {
          total_entities: enrichedEntities.length,
          enriched_dossiers: enrichedEntities.filter((e) => e.has_dossier).length,
          spanning_2plus_domains: entitySeedGraph.stats.entities_spanning_2plus_domains,
          spanning_4plus_domains: entitySeedGraph.stats.entities_spanning_4plus_domains,
          by_entity_type: entitySeedGraph.stats.by_entity_type,
        },
        entity_alias_map: mergedEntityAliases,
        entities: enrichedEntities,
      },
    ],
    [
      "claims.json",
      {
        total: allClaims.length,
        claims: allClaims,
      },
    ],
    [
      "graph.json",
      {
        generated_at: knowledgeGraph.generated_at,
        stats: knowledgeGraph.stats,
        featured_subgraph: {
          title: knowledgeGraph.featured_subgraph.title,
          description: knowledgeGraph.featured_subgraph.description,
          node_ids: knowledgeGraph.featured_subgraph.node_ids,
          edge_ids: featuredEdgeIds,
        },
        nodes: compactNodes,
        edges: compactEdges,
      },
    ],
    [
      "convergence.json",
      {
        generated_at: convergenceMatrix.generated_at,
        rubric: convergenceMatrix.rubric,
        stats: convergenceMatrix.stats,
        clusters: convergenceClusters,
      },
    ],
    [
      "timeline.json",
      {
        generated_at: timelineMaster.generated_at,
        stats: timelineMaster.stats,
        eras: timelineEras,
        events: timelineEvents,
      },
    ],
    [
      "cosmology.json",
      {
        generated_at: cosmologyComparison.generated_at,
        stats: cosmologyComparison.stats,
        strata: cosmologyStrata,
        models: cosmologyModels,
      },
    ],
    [
      "essays.json",
      {
        total: essays.length,
        total_words: totalEssayWords,
        essays,
      },
    ],
    [
      "books.json",
      {
        total_books: books.length,
        total_chapters: totalChapters,
        total_words: totalBookWords,
        books,
      },
    ],
    [
      "rabbit-holes.json",
      {
        stats: {
          ...rabbitHolesData.stats,
          deep_dive_count: allDeepDives.length,
          total_leads_and_dives: groupedRabbitHoles.length + allDeepDives.length,
        },
        rabbit_holes: groupedRabbitHoles,
        deep_dives: allDeepDives,
      },
    ],
    [
      "registry-topics.json",
      {
        schema_version: registryTopics.schema_version,
        generated_at: registryTopics.generated_at,
        stats: registryTopics.stats,
        topics: registryTopics.topics,
      },
    ],
    [
      "registry-items.json",
      {
        schema_version: registryItems.schema_version,
        generated_at: registryItems.generated_at,
        stats: registryItems.stats,
        // Compact essential fields for lean gzip delivery
        items: (registryItems.items || []).map((it) => {
          const compact = {
            id: it.id,
            item_type: it.item_type,
            domain_id: it.domain_id,
            title: it.title,
            category: it.category,
          };
          if (it.priority_or_tier) compact.priority_or_tier = it.priority_or_tier;
          if (it.url) compact.url = it.url;
          if (it.summary_excerpt) {
            compact.summary_excerpt =
              it.summary_excerpt.length > 140
                ? it.summary_excerpt.slice(0, 139).trimEnd() + "…"
                : it.summary_excerpt;
          }
          return compact;
        }),
      },
    ],
    [
      "registry-sources.json",
      {
        schema_version: registrySources.schema_version,
        generated_at: registrySources.generated_at,
        stats: registrySources.stats,
        sources: (registrySources.sources || []).map((s) => ({
          id: s.id,
          domain_id: s.domain_id,
          level2_subject_id: s.level2_subject_id,
          title: s.title,
          type: s.type,
          authors_or_channels: s.authors_or_channels,
          year_or_span: s.year_or_span,
          priority_tier: s.priority_tier,
          epistemic_category: s.epistemic_category,
          url: s.url || null,
          url_verified: s.url_verified,
          core_questions: s.core_questions,
        })),
      },
    ],
    ["future.json", futurePayload],
    ["synthesis.json", synthesisPayload],
    ["explorations.json", explorationsPayload],
    ["beings.json", beingsPayload],
  ];

  const ENDPOINT_DESCRIPTIONS = {
    "summary.json": `Top-level KPI counts, ${summaryDomains.length}-domain summaries, 9 core questions, top entities, and featured clusters.`,
    "catalog.json": `All ${catalogSources.length.toLocaleString()} canonical deduplicated sources, ${masterCatalog.stats.level2_subject_count} Level-2 subjects, and source alias map.`,
    "entities.json": `All ${enrichedEntities.length.toLocaleString()} canonical entities with ${enrichedEntities.filter((e) => e.has_dossier).length} enriched cross-domain dossiers and back-references.`,
    "claims.json": `All ${allClaims.length.toLocaleString()} atomic claims linked to canonical sources, entities, and convergence clusters.`,
    "graph.json": `Full knowledge graph (${knowledgeGraph.stats.node_count.toLocaleString()} nodes, ${knowledgeGraph.stats.edge_count.toLocaleString()} edges) plus curated featured subgraph.`,
    "convergence.json": `All ${convergenceMatrix.stats.total_clusters} thematic convergence clusters (Tiers 1-4) covering 100% of claims.`,
    "timeline.json": `All ${timelineEvents.length} chronological events grouped across 7 deep-time and modern era buckets.`,
    "cosmology.json": `All ${cosmologyModels.length} cosmology models and ${cosmologyComparison.stats.total_layers} layers aligned across ${cosmologyComparison.stats.total_strata} unified ontological strata.`,
    "essays.json": `All ${essays.length} comparative synthesis essays with alias-resolved citations.`,
    "books.json": `All ${books.length} book blueprints, ${totalChapters} chapters, and full embedded markdown manuscripts.`,
    "rabbit-holes.json": `All ${groupedRabbitHoles.length} grouped rabbit-hole clusters and ${allDeepDives.length} Level-5 recursive deep dives.`,
    "registry-topics.json": `Exhaustive Master Topic Registry (${registryTopics.stats.total_topics} topics across L1, L2, questions, clusters, strata, eras, rabbit holes, deep dives, and emergent exploratory topics).`,
    "registry-items.json": `Exhaustive compact Master Item Registry (${registryItems.stats.total_items.toLocaleString()} discrete items across all ${Object.keys(registryItems.stats.by_item_type || {}).length} record types).`,
    "registry-sources.json": `Exhaustive Master Source Bibliography (${registrySources.stats.total_canonical_sources.toLocaleString()} canonical sources with type, domain, epistemic, tier, and URL verification stats).`,
    "future.json": `Comparative Future Scenarios Observatory (${futureScenarios.length} structured scenarios contrasting esoteric/fringe framings with scientific/empirical baselines, plausibility ratings, and signposts).`,
    "synthesis.json": `Flagship Grand Synthesis (${synthesisAnswers.length} Corpus Consensus Answers and ${synthesisPayload.total_attributions} Who-Said-What attributions across all ${summaryDomains.length} domains with alias-resolved sources and graph entity links).`,
    "explorations.json": `Self-Discovered Exploratory Topics (${explorationTopics.length} emergent cross-domain questions with corpus consensus, ${explorationTopics.reduce((n, t) => n + t.voice_count, 0)} who-said-what voices, agreements, contradictions, and alias-resolved citations).`,
    "beings.json": `Beings, Ascended Masters, NHI, People & Sessions Encyclopedia (${beingsTotal} records: ${beingsSections.channeled_beings.length} channeled beings, ${beingsSections.ascended_masters_angels.length} masters/angels, ${beingsSections.nhi_species_civilizations.length} NHI species/civilizations, ${beingsSections.people.length} people, ${beingsSections.landmark_sessions.length} landmark sessions).`,
  };

  console.log("Prepared web/public/data/*.json and api/v1/*.json bundles:");
  let totalBytes = 0;
  const manifestEndpoints = [];
  for (const [name, payload] of outputs) {
    const webBytes = writeJsonToDir(WEB_OUT_DIR, name, payload, false);
    writeJsonToDir(API_OUT_DIR, name, payload, false);
    totalBytes += webBytes;
    const kb = (webBytes / 1024).toFixed(1).padStart(7);
    console.log(`  ${name.padEnd(24)} ${kb} KB`);
    manifestEndpoints.push({
      file: name,
      api_path: `/api/v1/${name}`,
      web_path: `/data/${name}`,
      bytes: webBytes,
      description: ENDPOINT_DESCRIPTIONS[name] || "",
    });
  }

  // Write api/v1/index.json manifest
  const sqlitePath = path.join(ROOT, "db", "celestial-archive.sqlite");
  const sqliteBytes = fs.existsSync(sqlitePath) ? fs.statSync(sqlitePath).size : 0;
  const apiManifest = {
    name: "Celestial Archive Static JSON API",
    schema_version: "1.0.0",
    generated_at: knowledgeGraph.generated_at,
    sqlite_database: {
      path: "db/celestial-archive.sqlite",
      schema_path: "db/schema.sql",
      bytes: sqliteBytes,
    },
    registries_csv: [
      "registry/all-topics.csv",
      "registry/all-items.csv",
      "registry/all-sources.csv",
    ],
    counts: summary.counts,
    endpoint_count: manifestEndpoints.length,
    endpoints: manifestEndpoints,
  };
  const manifestBytes = writeJsonToDir(API_OUT_DIR, "index.json", apiManifest, true);
  console.log(`  ${"api/v1/index.json".padEnd(24)} ${(manifestBytes / 1024).toFixed(1).padStart(7)} KB`);
  console.log(`  ${`TOTAL (${outputs.length} bundles)`.padEnd(24)} ${(totalBytes / 1024).toFixed(1).padStart(7)} KB`);
  console.log(
    `Alias normalization in essays: ${essaySourceAliasFixes} src-* refs, ${essayEntityAliasFixes} ent-* refs resolved to canonical IDs.`
  );

  // Post-write verification: every bundle present in both outputs and free of
  // cross-element JSON type drift.
  for (const dir of [WEB_OUT_DIR, API_OUT_DIR]) {
    const audit = auditDirectory(dir);
    const missing = outputs.map(([n]) => n).filter((n) => !audit.files.includes(n));
    if (missing.length) throw new Error(`Missing bundles in ${dir}: ${missing.join(", ")}`);
    const bundleDrift = audit.results
      .filter((r) => outputs.some(([n]) => n === r.file))
      .reduce((n, r) => n + r.drifts.length, 0);
    if (bundleDrift > 0) {
      throw new Error(`JSON type drift detected in ${path.relative(ROOT, dir)}: ${bundleDrift} path(s)`);
    }
    console.log(`Type-drift audit ${path.relative(ROOT, dir)}/: ${outputs.length} bundles, JSON_TYPE_DRIFT_COUNT: 0`);
  }
}

main();
