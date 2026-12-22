#!/usr/bin/env node
/**
 * scripts/build-sqlite-db.mjs
 *
 * Pure Node 24 ESM zero-dependency SQLite Database Compiler (uses node:sqlite DatabaseSync).
 *
 * Builds:
 *   - db/schema.sql                  (human-readable DDL schema)
 *   - db/celestial-archive.sqlite    (normalized relational database + FTS5 search index)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DB_DIR = path.join(ROOT, "db");
const DB_PATH = path.join(DB_DIR, "celestial-archive.sqlite");
const SCHEMA_PATH = path.join(DB_DIR, "schema.sql");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), "utf8"));
}

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function jstr(val) {
  return JSON.stringify(val ?? []);
}

const SCHEMA_SQL = `-- Celestial Archive Relational Database Schema (SQLite 3 + FTS5)
-- Schema Version: 1.0.0
-- Generated deterministically by scripts/build-sqlite-db.mjs

PRAGMA foreign_keys = OFF;

-- 1. L1 Macro-Domains (15)
CREATE TABLE domains (
  domain_id TEXT PRIMARY KEY,
  domain_name TEXT NOT NULL,
  short_label TEXT,
  summary TEXT,
  level2_subject_count INTEGER NOT NULL DEFAULT 0,
  raw_source_count INTEGER NOT NULL DEFAULT 0,
  canonical_source_count INTEGER NOT NULL DEFAULT 0,
  verified_url_count INTEGER NOT NULL DEFAULT 0,
  s_tier_count INTEGER NOT NULL DEFAULT 0
);

-- 2. L2 Subject Areas
CREATE TABLE level2_subjects (
  id TEXT NOT NULL,
  domain_id TEXT NOT NULL REFERENCES domains(domain_id),
  name TEXT NOT NULL,
  description TEXT,
  raw_source_count INTEGER NOT NULL DEFAULT 0,
  canonical_source_count INTEGER NOT NULL DEFAULT 0,
  verified_url_count INTEGER NOT NULL DEFAULT 0,
  s_tier_count INTEGER NOT NULL DEFAULT 0,
  core_questions_json TEXT NOT NULL DEFAULT '[]',
  PRIMARY KEY (id, domain_id)
);

-- 3. Canonical Sources
CREATE TABLE sources (
  id TEXT PRIMARY KEY,
  domain_id TEXT NOT NULL REFERENCES domains(domain_id),
  level2_subject_id TEXT,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  authors_json TEXT NOT NULL DEFAULT '[]',
  purported_source_entity TEXT,
  year_or_span TEXT,
  url TEXT,
  url_verified INTEGER NOT NULL DEFAULT 0,
  priority_tier TEXT NOT NULL,
  epistemic_category TEXT NOT NULL,
  core_questions_json TEXT NOT NULL DEFAULT '[]',
  secondary_domains_json TEXT NOT NULL DEFAULT '[]',
  alias_ids_json TEXT NOT NULL DEFAULT '[]',
  key_concepts_json TEXT NOT NULL DEFAULT '[]',
  summary TEXT,
  controversies_or_caveats TEXT
);

-- 4. Canonical Entities (526)
CREATE TABLE entities (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  primary_domain_id TEXT,
  seed_domains_json TEXT NOT NULL DEFAULT '[]',
  domains_json TEXT NOT NULL DEFAULT '[]',
  aliases_json TEXT NOT NULL DEFAULT '[]',
  alias_ids_json TEXT NOT NULL DEFAULT '[]',
  cross_domain_score INTEGER NOT NULL DEFAULT 0,
  raw_mentions INTEGER NOT NULL DEFAULT 0,
  has_dossier INTEGER NOT NULL DEFAULT 0,
  origin_or_realm TEXT,
  role_and_alleged_intent TEXT,
  brief_description TEXT,
  detailed_profile TEXT,
  primary_sources_json TEXT NOT NULL DEFAULT '[]'
);

-- 5. Atomic Claims (608)
CREATE TABLE claims (
  id TEXT PRIMARY KEY,
  domain_id TEXT NOT NULL REFERENCES domains(domain_id),
  core_question TEXT NOT NULL,
  topic_cluster TEXT,
  claim_title TEXT NOT NULL,
  claim_text TEXT NOT NULL,
  epistemic_category TEXT NOT NULL,
  citation_reference TEXT,
  cluster_id TEXT,
  convergence_tier INTEGER,
  stance TEXT,
  source_ids_json TEXT NOT NULL DEFAULT '[]',
  entity_ids_json TEXT NOT NULL DEFAULT '[]'
);

-- 6. Cosmology Models (45)
CREATE TABLE cosmology_models (
  id TEXT PRIMARY KEY,
  domain_id TEXT NOT NULL REFERENCES domains(domain_id),
  tradition_name TEXT NOT NULL,
  spacetime_framework TEXT,
  layer_count INTEGER NOT NULL DEFAULT 0,
  strata_covered_json TEXT NOT NULL DEFAULT '[]',
  source_ids_json TEXT NOT NULL DEFAULT '[]'
);

-- 7. Cosmology Layers (227)
CREATE TABLE cosmology_layers (
  id TEXT PRIMARY KEY,
  model_id TEXT NOT NULL REFERENCES cosmology_models(id),
  domain_id TEXT NOT NULL REFERENCES domains(domain_id),
  layer_index INTEGER NOT NULL,
  level TEXT,
  name TEXT NOT NULL,
  description TEXT,
  stratum_id TEXT NOT NULL,
  comparable_to_json TEXT NOT NULL DEFAULT '[]'
);

-- 8. Master Timeline Events (207)
CREATE TABLE timeline_events (
  id TEXT PRIMARY KEY,
  domain_id TEXT NOT NULL REFERENCES domains(domain_id),
  era_bucket TEXT NOT NULL,
  era_rank INTEGER NOT NULL,
  date_label TEXT NOT NULL,
  sort_order REAL NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  tradition TEXT,
  source_ids_json TEXT NOT NULL DEFAULT '[]',
  entity_ids_json TEXT NOT NULL DEFAULT '[]'
);

-- 9. Convergence Clusters (51)
CREATE TABLE convergence_clusters (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  core_question TEXT NOT NULL,
  tier INTEGER NOT NULL,
  tier_label TEXT NOT NULL,
  tier_rationale TEXT,
  supporting_count INTEGER NOT NULL DEFAULT 0,
  contradicting_count INTEGER NOT NULL DEFAULT 0,
  total_claim_count INTEGER NOT NULL DEFAULT 0,
  source_count INTEGER NOT NULL DEFAULT 0,
  domains_represented_json TEXT NOT NULL DEFAULT '[]',
  supporting_claim_ids_json TEXT NOT NULL DEFAULT '[]',
  contradicting_claim_ids_json TEXT NOT NULL DEFAULT '[]',
  source_ids_json TEXT NOT NULL DEFAULT '[]',
  entity_ids_json TEXT NOT NULL DEFAULT '[]',
  summary TEXT,
  agreement_summary TEXT,
  contradiction_summary TEXT
);

-- 10. Grouped Rabbit-Hole Clusters (168)
CREATE TABLE rabbit_holes (
  id TEXT PRIMARY KEY,
  topic TEXT NOT NULL,
  origin_domains_json TEXT NOT NULL DEFAULT '[]',
  linked_domains_json TEXT NOT NULL DEFAULT '[]',
  linked_entity_ids_json TEXT NOT NULL DEFAULT '[]',
  linked_source_ids_json TEXT NOT NULL DEFAULT '[]',
  shared_keywords_json TEXT NOT NULL DEFAULT '[]',
  why_interesting TEXT,
  member_lead_count INTEGER NOT NULL DEFAULT 1,
  connectivity_score INTEGER NOT NULL DEFAULT 0
);

-- 11. Level-5 Recursive Deep Dives (71)
CREATE TABLE deep_dives (
  id TEXT PRIMARY KEY,
  domain_id TEXT NOT NULL REFERENCES domains(domain_id),
  title TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 5,
  summary TEXT,
  newly_discovered_sources_json TEXT NOT NULL DEFAULT '[]',
  linked_domains_json TEXT NOT NULL DEFAULT '[]',
  linked_entity_ids_json TEXT NOT NULL DEFAULT '[]'
);

-- 12. Synthesis Essays (10)
CREATE TABLE essays (
  slug TEXT PRIMARY KEY,
  essay_order INTEGER NOT NULL,
  core_question TEXT,
  title TEXT NOT NULL,
  subtitle TEXT,
  reading_time_minutes INTEGER,
  dominant_convergence_tier INTEGER,
  executive_synthesis TEXT,
  cited_source_ids_json TEXT NOT NULL DEFAULT '[]',
  related_entity_ids_json TEXT NOT NULL DEFAULT '[]',
  sections_json TEXT NOT NULL DEFAULT '[]'
);

-- 13. Book Blueprints (5)
CREATE TABLE books (
  id TEXT PRIMARY KEY,
  book_order INTEGER NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  subtitle TEXT,
  target_word_count INTEGER,
  editorial_stance TEXT,
  markdown_path TEXT,
  chapter_count INTEGER NOT NULL DEFAULT 0,
  core_questions_json TEXT NOT NULL DEFAULT '[]',
  primary_domains_json TEXT NOT NULL DEFAULT '[]',
  key_entities_json TEXT NOT NULL DEFAULT '[]'
);

-- 14. Book Chapters (45)
CREATE TABLE book_chapters (
  id TEXT PRIMARY KEY,
  book_id TEXT NOT NULL REFERENCES books(id),
  chapter_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  summary TEXT,
  convergence_focus TEXT,
  key_source_ids_json TEXT NOT NULL DEFAULT '[]',
  key_claim_ids_json TEXT NOT NULL DEFAULT '[]'
);

-- 15. Knowledge Graph Nodes (2,809)
CREATE TABLE graph_nodes (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  type TEXT NOT NULL,
  domain_id TEXT,
  subtype TEXT,
  priority_tier TEXT,
  epistemic_category TEXT,
  degree INTEGER NOT NULL DEFAULT 0,
  cross_domain_degree INTEGER NOT NULL DEFAULT 0,
  weighted_degree REAL NOT NULL DEFAULT 0,
  summary TEXT
);

-- 16. Knowledge Graph Edges (14,803)
CREATE TABLE graph_edges (
  id TEXT PRIMARY KEY,
  source TEXT NOT NULL REFERENCES graph_nodes(id),
  target TEXT NOT NULL REFERENCES graph_nodes(id),
  type TEXT NOT NULL,
  weight REAL NOT NULL DEFAULT 1.0,
  cross_domain INTEGER NOT NULL DEFAULT 0,
  convergence_tier INTEGER,
  rationale TEXT,
  evidence_label TEXT
);

-- 17. Master Registry: All Topics (575, incl. 32 exploratory topics)
CREATE TABLE all_topics (
  id TEXT PRIMARY KEY,
  topic_level TEXT NOT NULL,
  parent_id TEXT,
  domain_id TEXT,
  title TEXT NOT NULL,
  description TEXT,
  item_count INTEGER NOT NULL DEFAULT 0,
  linked_domains_json TEXT NOT NULL DEFAULT '[]',
  tags_json TEXT NOT NULL DEFAULT '[]'
);

-- 18. Master Registry: All Items (4,890, incl. 32 exploratory topics + 340 beings/people/sessions)
CREATE TABLE all_items (
  id TEXT PRIMARY KEY,
  item_type TEXT NOT NULL,
  domain_id TEXT,
  title TEXT NOT NULL,
  category TEXT,
  priority_or_tier TEXT,
  url TEXT,
  summary_excerpt TEXT
);

-- 19. FTS5 Full-Text Search Index over sources, entities, claims, topics, essays,
--     exploratory topics, beings directory records, and landmark sessions
CREATE VIRTUAL TABLE fts_archive USING fts5(
  record_id UNINDEXED,
  record_type,
  domain_id,
  title,
  body,
  tokenize = 'unicode61 remove_diacritics 2'
);

-- 20. Self-Discovered Emergent Exploratory Topics (32)
CREATE TABLE exploratory_topics (
  id TEXT PRIMARY KEY,
  topic_number INTEGER NOT NULL,
  slug TEXT NOT NULL,
  batch_id TEXT,
  category TEXT NOT NULL,
  question TEXT NOT NULL,
  short_title TEXT,
  why_it_emerged TEXT,
  corpus_consensus TEXT,
  external_context TEXT,
  voice_count INTEGER NOT NULL DEFAULT 0,
  who_said_what_json TEXT NOT NULL DEFAULT '[]',
  key_agreements_json TEXT NOT NULL DEFAULT '[]',
  key_contradictions_json TEXT NOT NULL DEFAULT '[]',
  linked_domains_json TEXT NOT NULL DEFAULT '[]',
  linked_entity_ids_json TEXT NOT NULL DEFAULT '[]',
  cited_source_ids_json TEXT NOT NULL DEFAULT '[]'
);

-- 21. Beings, Ascended Masters, Angels, NHI Species/Civilizations & People (282)
CREATE TABLE beings_directory (
  id TEXT PRIMARY KEY,
  section TEXT NOT NULL,
  name TEXT NOT NULL,
  category TEXT,
  domain_id TEXT,
  origin TEXT,
  active_period TEXT,
  summary TEXT,
  alleged_alignment TEXT,
  caveats TEXT,
  aliases_json TEXT NOT NULL DEFAULT '[]',
  associated_json TEXT NOT NULL DEFAULT '[]',
  key_works_json TEXT NOT NULL DEFAULT '[]',
  entity_id TEXT,
  source_ids_json TEXT NOT NULL DEFAULT '[]',
  record_json TEXT NOT NULL
);

-- 22. Landmark Channeling / Contact / RV / Disclosure Sessions (58)
CREATE TABLE landmark_sessions (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  session_type TEXT NOT NULL,
  session_date TEXT,
  domain_id TEXT,
  participants_json TEXT NOT NULL DEFAULT '[]',
  key_revelations_or_claims TEXT,
  source_ids_json TEXT NOT NULL DEFAULT '[]'
);

-- Secondary Indexes
CREATE INDEX idx_l2_domain ON level2_subjects(domain_id);
CREATE INDEX idx_sources_domain ON sources(domain_id);
CREATE INDEX idx_sources_type ON sources(type);
CREATE INDEX idx_sources_tier ON sources(priority_tier);
CREATE INDEX idx_sources_epistemic ON sources(epistemic_category);
CREATE INDEX idx_entities_type ON entities(entity_type);
CREATE INDEX idx_entities_score ON entities(cross_domain_score DESC);
CREATE INDEX idx_claims_domain ON claims(domain_id);
CREATE INDEX idx_claims_question ON claims(core_question);
CREATE INDEX idx_claims_cluster ON claims(cluster_id);
CREATE INDEX idx_cosmo_layers_model ON cosmology_layers(model_id);
CREATE INDEX idx_cosmo_layers_stratum ON cosmology_layers(stratum_id);
CREATE INDEX idx_timeline_era ON timeline_events(era_rank, sort_order);
CREATE INDEX idx_timeline_domain ON timeline_events(domain_id);
CREATE INDEX idx_clusters_tier ON convergence_clusters(tier);
CREATE INDEX idx_clusters_question ON convergence_clusters(core_question);
CREATE INDEX idx_book_chapters_book ON book_chapters(book_id, chapter_number);
CREATE INDEX idx_graph_nodes_type ON graph_nodes(type);
CREATE INDEX idx_graph_edges_source ON graph_edges(source);
CREATE INDEX idx_graph_edges_target ON graph_edges(target);
CREATE INDEX idx_graph_edges_type ON graph_edges(type);
CREATE INDEX idx_all_topics_level ON all_topics(topic_level);
CREATE INDEX idx_all_items_type ON all_items(item_type);
CREATE INDEX idx_all_items_domain ON all_items(domain_id);
CREATE INDEX idx_exploratory_topics_category ON exploratory_topics(category);
CREATE INDEX idx_exploratory_topics_number ON exploratory_topics(topic_number);
CREATE INDEX idx_beings_section ON beings_directory(section);
CREATE INDEX idx_beings_category ON beings_directory(category);
CREATE INDEX idx_beings_domain ON beings_directory(domain_id);
CREATE INDEX idx_beings_entity ON beings_directory(entity_id);
CREATE INDEX idx_sessions_type ON landmark_sessions(session_type);
CREATE INDEX idx_sessions_domain ON landmark_sessions(domain_id);
`;

function main() {
  fs.mkdirSync(DB_DIR, { recursive: true });
  fs.writeFileSync(SCHEMA_PATH, SCHEMA_SQL, "utf8");

  if (fs.existsSync(DB_PATH)) {
    fs.unlinkSync(DB_PATH);
  }

  const masterCatalog = readJson("data/index/master-catalog.json");
  const entitySeedGraph = readJson("data/index/entity-seed-graph.json");
  const topicHierarchy = readJson("data/index/topic-hierarchy.json");
  const rabbitHolesData = readJson("data/index/rabbit-holes.json");
  const knowledgeGraph = readJson("data/graph/knowledge-graph.json");
  const convergenceMatrix = readJson("data/graph/convergence-matrix.json");
  const timelineMaster = readJson("data/graph/timeline-master.json");
  const cosmologyComparison = readJson("data/graph/cosmology-comparison.json");
  const bookBlueprints = readJson("data/books/book-blueprints.json");
  const allTopicsReg = readJson("registry/all-topics.json");
  const allItemsReg = readJson("registry/all-items.json");
  const exploratoryTopicsData = readJson("data/explorations/exploratory-topics.json");
  const beingsDirectory = readJson("data/beings/beings-directory.json");

  const sourceAliasMap = masterCatalog.source_id_alias_map || {};
  const entityAliasMap = entitySeedGraph.entity_id_alias_map || {};
  const canonSrc = (id) => sourceAliasMap[id] || id;
  const canonEnt = (id) => entityAliasMap[id] || id;
  const dedupeResolve = (arr, fn) => [
    ...new Set((arr || []).map(fn).filter(Boolean)),
  ];

  // Load all 15 extraction files
  const extractionFiles = fs
    .readdirSync(path.join(ROOT, "data/extractions"))
    .filter((f) => f.endsWith(".json"))
    .sort();

  const allClaims = [];
  const allDeepDives = [];
  const primaryDossierByEntity = new Map();

  for (const file of extractionFiles) {
    const ex = readJson(path.join("data/extractions", file));
    const domainId = ex.domain_id;
    for (const d of ex.entity_dossiers || []) {
      const cid = canonEnt(d.entity_id);
      if (!primaryDossierByEntity.has(cid)) {
        primaryDossierByEntity.set(cid, d);
      }
    }
    for (const c of ex.claims || []) {
      allClaims.push({
        ...c,
        domain_id: domainId,
        source_ids: dedupeResolve(c.source_ids, canonSrc),
        entity_ids: dedupeResolve(c.entity_ids, canonEnt),
      });
    }
    for (const dd of ex.recursive_deep_dives || []) {
      const normalizedSources = (dd.newly_discovered_sources || []).map((s) => {
        if (typeof s === "string") return s;
        if (s && typeof s === "object") {
          const t = typeof s.title === "string" ? s.title.trim() : "";
          const n = typeof s.note === "string" ? s.note.trim() : "";
          return t && n ? `${t} — ${n}` : t || n || JSON.stringify(s);
        }
        return String(s);
      });
      allDeepDives.push({
        ...dd,
        domain_id: domainId,
        newly_discovered_sources: normalizedSources,
        linked_entity_ids: dedupeResolve(dd.linked_entity_ids, canonEnt),
      });
    }
  }

  // Load all essays
  const essayFiles = fs
    .readdirSync(path.join(ROOT, "data/essays"))
    .filter((f) => f.endsWith(".json"))
    .sort();
  const essays = essayFiles
    .map((f) => readJson(path.join("data/essays", f)))
    .sort((a, b) => a.order - b.order);

  // Claim -> cluster lookup
  const claimClusterMap = new Map();
  for (const cl of convergenceMatrix.clusters || []) {
    for (const cid of cl.supporting_claim_ids || []) {
      claimClusterMap.set(cid, { id: cl.id, tier: cl.tier, stance: "supporting" });
    }
    for (const cid of cl.contradicting_claim_ids || []) {
      if (!claimClusterMap.has(cid)) {
        claimClusterMap.set(cid, { id: cl.id, tier: cl.tier, stance: "contradicting" });
      }
    }
  }

  const domainNodeMap = new Map(
    (knowledgeGraph.nodes || [])
      .filter((n) => n.type === "domain")
      .map((n) => [n.id, n])
  );

  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = OFF;");
  db.exec("PRAGMA synchronous = OFF;");
  db.exec(SCHEMA_SQL);

  db.exec("BEGIN TRANSACTION;");

  // 1. domains
  const insDomain = db.prepare(`
    INSERT INTO domains (
      domain_id, domain_name, short_label, summary,
      level2_subject_count, raw_source_count, canonical_source_count,
      verified_url_count, s_tier_count
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const d of masterCatalog.domains || []) {
    const stat = masterCatalog.stats?.by_domain?.[d.domain_id] || {};
    const node = domainNodeMap.get(d.domain_id);
    insDomain.run(
      d.domain_id,
      d.domain_name,
      node?.metadata?.short_label || d.domain_id,
      node?.summary || "",
      d.level2_subject_count || 0,
      stat.raw || 0,
      d.deduplicated_primary_source_count || 0,
      stat.verified_urls_deduplicated || 0,
      stat.tier_counts_deduplicated?.S || 0
    );
  }

  // 2. level2_subjects
  const insL2 = db.prepare(`
    INSERT INTO level2_subjects (
      id, domain_id, name, description,
      raw_source_count, canonical_source_count, verified_url_count,
      s_tier_count, core_questions_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const dom of topicHierarchy.domains || []) {
    for (const subj of dom.level2_subjects || []) {
      insL2.run(
        subj.id,
        dom.domain_id,
        subj.name,
        subj.description || "",
        subj.l3_sources?.raw_count || 0,
        subj.l3_sources?.canonical_count || 0,
        subj.l3_sources?.verified_url_count || 0,
        subj.l3_sources?.tier_counts?.S || 0,
        jstr(subj.core_questions_addressed)
      );
    }
  }

  // 3. sources + FTS
  const insSource = db.prepare(`
    INSERT INTO sources (
      id, domain_id, level2_subject_id, title, type, authors_json,
      purported_source_entity, year_or_span, url, url_verified,
      priority_tier, epistemic_category, core_questions_json,
      secondary_domains_json, alias_ids_json, key_concepts_json,
      summary, controversies_or_caveats
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insFts = db.prepare(`
    INSERT INTO fts_archive (record_id, record_type, domain_id, title, body)
    VALUES (?, ?, ?, ?, ?)
  `);

  for (const s of masterCatalog.sources || []) {
    insSource.run(
      s.id,
      s.domain_id,
      s.level2_subject_id || null,
      s.title,
      s.type,
      jstr(s.authors_or_channels),
      s.purported_source_entity || null,
      s.year_or_span || "",
      s.url || null,
      s.url_verified ? 1 : 0,
      s.priority_tier,
      s.epistemic_category,
      jstr(s.core_questions),
      jstr(s.secondary_domains),
      jstr(s.alias_ids),
      jstr(s.key_concepts),
      s.summary || "",
      s.controversies_or_caveats || ""
    );
    insFts.run(
      s.id,
      "source",
      s.domain_id,
      s.title,
      [
        ...(s.authors_or_channels || []),
        s.summary || "",
        ...(s.key_concepts || []),
        s.controversies_or_caveats || "",
      ].join(" ")
    );
  }

  // 4. entities + FTS
  const insEntity = db.prepare(`
    INSERT INTO entities (
      id, name, entity_type, primary_domain_id, seed_domains_json,
      domains_json, aliases_json, alias_ids_json, cross_domain_score,
      raw_mentions, has_dossier, origin_or_realm, role_and_alleged_intent,
      brief_description, detailed_profile, primary_sources_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const e of entitySeedGraph.entities || []) {
    const d = primaryDossierByEntity.get(e.id) || null;
    const primaryDomain = e.seed_domains?.[0] || e.domains?.[0] || null;
    insEntity.run(
      e.id,
      e.name,
      e.entity_type,
      primaryDomain,
      jstr(e.seed_domains),
      jstr(e.domains),
      jstr(e.aliases),
      jstr(e.alias_ids),
      e.cross_domain_score || 0,
      e.raw_mentions || 0,
      d ? 1 : 0,
      d?.origin_or_realm || null,
      d?.role_and_alleged_intent || null,
      e.brief_description || "",
      d?.detailed_profile || null,
      jstr(dedupeResolve(e.primary_sources, canonSrc))
    );
    insFts.run(
      e.id,
      "entity",
      primaryDomain || "cross-domain",
      e.name,
      [
        ...(e.aliases || []),
        e.brief_description || "",
        d?.origin_or_realm || "",
        d?.role_and_alleged_intent || "",
        d?.detailed_profile || "",
      ].join(" ")
    );
  }

  // 5. claims + FTS
  const insClaim = db.prepare(`
    INSERT INTO claims (
      id, domain_id, core_question, topic_cluster, claim_title, claim_text,
      epistemic_category, citation_reference, cluster_id, convergence_tier,
      stance, source_ids_json, entity_ids_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const c of allClaims) {
    const ci = claimClusterMap.get(c.id);
    insClaim.run(
      c.id,
      c.domain_id,
      c.core_question,
      c.topic_cluster || "",
      c.claim_title,
      c.claim_text,
      c.epistemic_category,
      c.citation_reference || "",
      ci?.id || null,
      ci?.tier ?? null,
      ci?.stance || null,
      jstr(c.source_ids),
      jstr(c.entity_ids)
    );
    insFts.run(
      c.id,
      "claim",
      c.domain_id,
      c.claim_title,
      `${c.claim_text} ${c.citation_reference || ""}`
    );
  }

  // 6 & 7. cosmology_models & cosmology_layers
  const insCosmo = db.prepare(`
    INSERT INTO cosmology_models (
      id, domain_id, tradition_name, spacetime_framework,
      layer_count, strata_covered_json, source_ids_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const insLayer = db.prepare(`
    INSERT INTO cosmology_layers (
      id, model_id, domain_id, layer_index, level, name,
      description, stratum_id, comparable_to_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const m of cosmologyComparison.models || []) {
    insCosmo.run(
      m.id,
      m.domain_id,
      m.tradition_name,
      m.spacetime_framework || "",
      m.layer_count || (m.layers || []).length,
      jstr(m.strata_covered),
      jstr(dedupeResolve(m.source_ids, canonSrc))
    );
    for (const l of m.layers || []) {
      insLayer.run(
        `${m.id}::${l.layer_index}`,
        m.id,
        m.domain_id,
        l.layer_index,
        String(l.level ?? ""),
        l.name,
        l.description || "",
        l.stratum_id,
        jstr(l.comparable_to)
      );
    }
  }

  // 8. timeline_events
  const insTimeline = db.prepare(`
    INSERT INTO timeline_events (
      id, domain_id, era_bucket, era_rank, date_label, sort_order,
      title, description, tradition, source_ids_json, entity_ids_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const ev of timelineMaster.events || []) {
    insTimeline.run(
      ev.id,
      ev.domain_id,
      ev.era_bucket,
      ev.era_rank,
      ev.date_label,
      ev.sort_order,
      ev.title,
      ev.description || "",
      ev.tradition || "",
      jstr(dedupeResolve(ev.source_ids, canonSrc)),
      jstr(dedupeResolve(ev.entity_ids, canonEnt))
    );
  }

  // 9. convergence_clusters
  const insCluster = db.prepare(`
    INSERT INTO convergence_clusters (
      id, title, core_question, tier, tier_label, tier_rationale,
      supporting_count, contradicting_count, total_claim_count, source_count,
      domains_represented_json, supporting_claim_ids_json,
      contradicting_claim_ids_json, source_ids_json, entity_ids_json,
      summary, agreement_summary, contradiction_summary
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const cl of convergenceMatrix.clusters || []) {
    insCluster.run(
      cl.id,
      cl.title,
      cl.core_question,
      cl.tier,
      cl.tier_label,
      cl.tier_rationale || "",
      cl.supporting_count || 0,
      cl.contradicting_count || 0,
      cl.total_claim_count || 0,
      cl.source_count || 0,
      jstr(cl.domains_represented),
      jstr(cl.supporting_claim_ids),
      jstr(cl.contradicting_claim_ids),
      jstr(dedupeResolve(cl.source_ids, canonSrc)),
      jstr(dedupeResolve(cl.entity_ids, canonEnt)),
      cl.summary || "",
      cl.agreement_summary || "",
      cl.contradiction_summary || ""
    );
  }

  // 10. rabbit_holes
  const insRh = db.prepare(`
    INSERT INTO rabbit_holes (
      id, topic, origin_domains_json, linked_domains_json,
      linked_entity_ids_json, linked_source_ids_json, shared_keywords_json,
      why_interesting, member_lead_count, connectivity_score
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const rh of rabbitHolesData.rabbit_holes || []) {
    insRh.run(
      rh.id,
      rh.topic,
      jstr(rh.origin_domains),
      jstr(rh.linked_domains),
      jstr(dedupeResolve(rh.linked_entity_ids, canonEnt)),
      jstr(dedupeResolve(rh.linked_source_ids, canonSrc)),
      jstr(rh.shared_keywords),
      rh.why_interesting || "",
      rh.member_lead_count || 1,
      rh.connectivity_score || 0
    );
  }

  // 11. deep_dives
  const insDd = db.prepare(`
    INSERT INTO deep_dives (
      id, domain_id, title, level, summary,
      newly_discovered_sources_json, linked_domains_json, linked_entity_ids_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const dd of allDeepDives) {
    insDd.run(
      dd.id,
      dd.domain_id,
      dd.title,
      dd.level || 5,
      dd.summary || "",
      jstr(dd.newly_discovered_sources),
      jstr(dd.linked_domains || [dd.domain_id]),
      jstr(dd.linked_entity_ids)
    );
  }

  // 12. essays + FTS
  const insEssay = db.prepare(`
    INSERT INTO essays (
      slug, essay_order, core_question, title, subtitle,
      reading_time_minutes, dominant_convergence_tier, executive_synthesis,
      cited_source_ids_json, related_entity_ids_json, sections_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const es of essays) {
    insEssay.run(
      es.slug,
      es.order,
      es.core_question || null,
      es.title,
      es.subtitle || "",
      es.reading_time_minutes || 0,
      es.dominant_convergence_tier ?? null,
      es.executive_synthesis || "",
      jstr(dedupeResolve(es.cited_source_ids, canonSrc)),
      jstr(dedupeResolve(es.related_entity_ids, canonEnt)),
      jstr(es.sections)
    );
    const bodyText = [
      es.subtitle || "",
      es.executive_synthesis || "",
      ...(es.sections || []).map((s) => `${s.heading} ${s.body_markdown}`),
    ].join(" ");
    insFts.run(`essay-${es.slug}`, "essay", "cross-domain", es.title, bodyText);
  }

  // 13 & 14. books & book_chapters
  const insBook = db.prepare(`
    INSERT INTO books (
      id, book_order, slug, title, subtitle, target_word_count,
      editorial_stance, markdown_path, chapter_count,
      core_questions_json, primary_domains_json, key_entities_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insChapter = db.prepare(`
    INSERT INTO book_chapters (
      id, book_id, chapter_number, title, summary,
      convergence_focus, key_source_ids_json, key_claim_ids_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const bk of (bookBlueprints.books || []).sort((a, b) => a.order - b.order)) {
    insBook.run(
      bk.id,
      bk.order,
      bk.slug,
      bk.title,
      bk.subtitle || "",
      bk.target_word_count || 0,
      bk.editorial_stance || "",
      bk.markdown_path || "",
      (bk.chapters || []).length,
      jstr(bk.core_questions),
      jstr(bk.primary_domains),
      jstr(dedupeResolve(bk.key_entities, canonEnt))
    );
    for (const ch of bk.chapters || []) {
      const chId = `${bk.id}-ch-${String(ch.number).padStart(2, "0")}`;
      insChapter.run(
        chId,
        bk.id,
        ch.number,
        ch.title,
        ch.summary || "",
        ch.convergence_focus || "",
        jstr(dedupeResolve(ch.key_source_ids, canonSrc)),
        jstr(ch.key_claim_ids)
      );
    }
  }

  // 15 & 16. graph_nodes & graph_edges
  const insNode = db.prepare(`
    INSERT INTO graph_nodes (
      id, label, type, domain_id, subtype, priority_tier,
      epistemic_category, degree, cross_domain_degree, weighted_degree, summary
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const n of knowledgeGraph.nodes || []) {
    insNode.run(
      n.id,
      n.label,
      n.type,
      n.domain_id || null,
      n.subtype || null,
      n.priority_tier || null,
      n.epistemic_category || null,
      n.degree || 0,
      n.metadata?.cross_domain_degree || 0,
      n.metadata?.weighted_degree ?? n.degree ?? 0,
      n.summary || ""
    );
  }

  const insEdge = db.prepare(`
    INSERT INTO graph_edges (
      id, source, target, type, weight, cross_domain,
      convergence_tier, rationale, evidence_label
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const e of knowledgeGraph.edges || []) {
    insEdge.run(
      e.id,
      e.source,
      e.target,
      e.type,
      e.weight ?? 1.0,
      e.cross_domain ? 1 : 0,
      e.convergence_tier ?? null,
      e.rationale || null,
      e.evidence_label || null
    );
  }

  // 17. all_topics + FTS
  const insTopic = db.prepare(`
    INSERT INTO all_topics (
      id, topic_level, parent_id, domain_id, title,
      description, item_count, linked_domains_json, tags_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const t of allTopicsReg.topics || []) {
    insTopic.run(
      t.id,
      t.topic_level,
      t.parent_id || null,
      t.domain_id || null,
      t.title,
      t.description || "",
      t.item_count || 0,
      jstr(t.linked_domains),
      jstr(t.tags)
    );
    // Exploratory topics get a richer dedicated FTS record below
    if (t.topic_level === "exploratory_topic") continue;
    insFts.run(
      t.id,
      "topic",
      t.domain_id || "cross-domain",
      t.title,
      `${t.topic_level} ${t.description || ""} ${(t.tags || []).join(" ")}`
    );
  }

  // 18. all_items
  const insItem = db.prepare(`
    INSERT INTO all_items (
      id, item_type, domain_id, title, category,
      priority_or_tier, url, summary_excerpt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const it of allItemsReg.items || []) {
    insItem.run(
      it.id,
      it.item_type,
      it.domain_id || null,
      it.title,
      it.category || "",
      it.priority_or_tier || "",
      it.url || "",
      it.summary_excerpt || ""
    );
  }

  // 20. exploratory_topics + FTS
  const insExp = db.prepare(`
    INSERT INTO exploratory_topics (
      id, topic_number, slug, batch_id, category, question, short_title,
      why_it_emerged, corpus_consensus, external_context, voice_count,
      who_said_what_json, key_agreements_json, key_contradictions_json,
      linked_domains_json, linked_entity_ids_json, cited_source_ids_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const et of exploratoryTopicsData.topics || []) {
    insExp.run(
      et.id,
      et.number,
      et.slug,
      et.batch_id || null,
      et.category,
      et.question,
      et.short_title || "",
      et.why_it_emerged || "",
      et.corpus_consensus || "",
      et.external_context || "",
      (et.who_said_what || []).length,
      jstr(et.who_said_what),
      jstr(et.key_agreements),
      jstr(et.key_contradictions),
      jstr(et.linked_domains),
      jstr(dedupeResolve(et.linked_entity_ids, canonEnt)),
      jstr(dedupeResolve(et.cited_source_ids, canonSrc))
    );
    insFts.run(
      et.id,
      "exploratory_topic",
      (et.linked_domains || []).length === 1 ? et.linked_domains[0] : "cross-domain",
      et.question,
      [
        et.short_title,
        et.category,
        et.why_it_emerged,
        et.corpus_consensus,
        ...(et.who_said_what || []).map((w) => `${w.voice}: ${w.take}`),
        ...(et.key_agreements || []),
        ...(et.key_contradictions || []),
        et.external_context,
      ]
        .filter(Boolean)
        .join(" ")
    );
  }

  // 21. beings_directory (channeled beings, masters/angels, NHI/civs, people) + FTS
  const itemDomainMap = new Map((allItemsReg.items || []).map((it) => [it.id, it.domain_id]));
  const textOf = (v) => (Array.isArray(v) ? v.join("; ") : v || "");
  const BEING_SECTIONS = [
    {
      key: "channeled_beings",
      section: "channeled_being",
      origin: (r) => r.claimed_origin_or_density,
      period: (r) => r.active_years,
      summary: (r) => r.core_teachings,
      associated: (r) => r.channelers_or_mediums,
    },
    {
      key: "ascended_masters_angels",
      section: "ascended_master_angel",
      origin: (r) => r.tradition_or_origin,
      period: () => "",
      summary: (r) => r.role_and_domain,
      associated: (r) => r.associated_channels_or_texts,
    },
    {
      key: "nhi_species_civilizations",
      section: "nhi_species_civilization",
      origin: (r) => r.claimed_origin,
      period: () => "",
      summary: (r) => [r.reported_appearance_and_traits, r.alleged_intent_and_debates].filter(Boolean).join(" "),
      associated: (r) => r.key_witnesses_or_sources,
    },
    {
      key: "people",
      section: "person",
      origin: (r) => r.role,
      period: (r) => r.lifespan_or_active,
      summary: (r) => r.bio_summary,
      associated: (r) => r.associated_beings_or_topics,
    },
  ];
  const insBeing = db.prepare(`
    INSERT INTO beings_directory (
      id, section, name, category, domain_id, origin, active_period, summary,
      alleged_alignment, caveats, aliases_json, associated_json, key_works_json,
      entity_id, source_ids_json, record_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  let beingsRows = 0;
  for (const sec of BEING_SECTIONS) {
    for (const r of beingsDirectory[sec.key] || []) {
      const domainId = itemDomainMap.get(r.id) || r.primary_domain || "cross-domain";
      const summary = textOf(sec.summary(r));
      insBeing.run(
        r.id,
        sec.section,
        r.name,
        r.category || r.role || sec.section,
        domainId,
        textOf(sec.origin(r)),
        textOf(sec.period(r)),
        summary,
        r.alleged_alignment || "",
        r.caveats || "",
        jstr(r.aliases),
        jstr(sec.associated(r)),
        jstr(r.key_works),
        r.entity_id ? canonEnt(r.entity_id) : null,
        jstr(dedupeResolve(r.source_ids, canonSrc)),
        JSON.stringify(r)
      );
      insFts.run(
        r.id,
        sec.section,
        domainId,
        r.name,
        [
          textOf(r.aliases),
          r.category || r.role || "",
          textOf(sec.origin(r)),
          summary,
          textOf(sec.associated(r)),
          textOf(r.key_works),
          r.alleged_alignment || "",
          r.caveats || "",
        ]
          .filter(Boolean)
          .join(" ")
      );
      beingsRows++;
    }
  }

  // 22. landmark_sessions + FTS
  const insSession = db.prepare(`
    INSERT INTO landmark_sessions (
      id, title, session_type, session_date, domain_id,
      participants_json, key_revelations_or_claims, source_ids_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const s of beingsDirectory.landmark_sessions || []) {
    insSession.run(
      s.id,
      s.title,
      s.session_type,
      s.date || "",
      s.domain_id || itemDomainMap.get(s.id) || "cross-domain",
      jstr(s.participants),
      s.key_revelations_or_claims || "",
      jstr(dedupeResolve(s.source_ids, canonSrc))
    );
    insFts.run(
      s.id,
      "landmark_session",
      s.domain_id || "cross-domain",
      s.title,
      [s.session_type, s.date, textOf(s.participants), s.key_revelations_or_claims]
        .filter(Boolean)
        .join(" ")
    );
  }
  const expectedBeings =
    (beingsDirectory.stats?.total_records ?? 0) - (beingsDirectory.landmark_sessions || []).length;
  if (beingsRows !== expectedBeings) {
    throw new Error(`beings_directory row mismatch: ${beingsRows} vs expected ${expectedBeings}`);
  }

  db.exec("COMMIT;");
  db.exec("INSERT INTO fts_archive(fts_archive) VALUES('optimize');");
  db.exec("ANALYZE;");
  db.exec("VACUUM;");
  db.close();

  const sizeKb = (fs.statSync(DB_PATH).size / 1024).toFixed(1);
  const verifyDb = new DatabaseSync(DB_PATH, { readOnly: true });
  const count = (sql) => verifyDb.prepare(sql).get().n;
  const counts = {
    exploratory_topics: count("SELECT COUNT(*) AS n FROM exploratory_topics"),
    beings_directory: count("SELECT COUNT(*) AS n FROM beings_directory"),
    landmark_sessions: count("SELECT COUNT(*) AS n FROM landmark_sessions"),
    fts_archive: count("SELECT COUNT(*) AS n FROM fts_archive"),
    all_items: count("SELECT COUNT(*) AS n FROM all_items"),
  };
  verifyDb.close();
  console.log(`[build:sqlite] Compiled ${path.relative(ROOT, DB_PATH)} (${sizeKb} KB) + ${path.relative(ROOT, SCHEMA_PATH)}`);
  console.log(`  Row counts: ${JSON.stringify(counts)}`);
}

main();
