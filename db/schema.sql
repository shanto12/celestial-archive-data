-- Celestial Archive Relational Database Schema (SQLite 3 + FTS5)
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
