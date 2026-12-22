#!/usr/bin/env node
/**
 * scripts/build-registries.mjs
 *
 * Pure Node ESM zero-dependency Master Registry Compiler.
 *
 * Deterministically compiles the entire 15-domain knowledge base (plus the 32
 * emergent exploratory topics and the 340-record beings/people/sessions
 * encyclopedia) into exhaustive JSON + CSV registries under registry/:
 *   - registry/all-topics.json & registry/all-topics.csv
 *   - registry/all-items.json  & registry/all-items.csv
 *   - registry/all-sources.json & registry/all-sources.csv
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const REGISTRY_DIR = path.join(ROOT, "registry");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), "utf8"));
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function csvEscape(val) {
  if (val === null || val === undefined) return "";
  const str = Array.isArray(val) ? val.join("; ") : String(val);
  const clean = str.replace(/\r?\n/g, " ").trim();
  if (/[",\n\r]/.test(clean)) {
    return `"${clean.replace(/"/g, '""')}"`;
  }
  return clean;
}

function writeCsv(filePath, columns, rows) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const header = columns.map(csvEscape).join(",");
  const lines = rows.map((row) =>
    columns.map((col) => csvEscape(row[col])).join(",")
  );
  fs.writeFileSync(filePath, [header, ...lines].join("\n") + "\n", "utf8");
}

function excerpt(text, maxLen = 220) {
  if (!text) return "";
  const clean = String(text).replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen - 1).trimEnd() + "…";
}

function inc(obj, key) {
  const k = key || "cross-domain";
  obj[k] = (obj[k] || 0) + 1;
}

function sortObjByValueDesc(obj) {
  return Object.fromEntries(
    Object.entries(obj).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  );
}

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
  const exploratoryTopicsData = readJson("data/explorations/exploratory-topics.json");
  const beingsDirectory = readJson("data/beings/beings-directory.json");

  const generatedAt = knowledgeGraph.generated_at;

  const sourceAliasMap = masterCatalog.source_id_alias_map || {};
  const entityAliasMap = entitySeedGraph.entity_id_alias_map || {};
  const canonSrc = (id) => sourceAliasMap[id] || id;
  const canonEnt = (id) => entityAliasMap[id] || id;

  // Canonical source -> primary domain (used to infer a home domain for
  // beings-directory records that carry no explicit domain field)
  const sourceDomainMap = new Map((masterCatalog.sources || []).map((s) => [s.id, s.domain_id]));
  const inferDomain = (sourceIds, explicit) => {
    if (explicit) return explicit;
    const counts = {};
    for (const sid of sourceIds || []) {
      const d = sourceDomainMap.get(canonSrc(sid));
      if (d) counts[d] = (counts[d] || 0) + 1;
    }
    const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    return ranked[0]?.[0] || "cross-domain";
  };
  const joinText = (v) => (Array.isArray(v) ? v.join("; ") : v || "");

  // Load all 15 extraction files
  const extractionFiles = fs
    .readdirSync(path.join(ROOT, "data/extractions"))
    .filter((f) => f.endsWith(".json"))
    .sort();

  const allClaims = [];
  const allDeepDives = [];
  const dossierEntitySet = new Set();

  for (const file of extractionFiles) {
    const ex = readJson(path.join("data/extractions", file));
    const domainId = ex.domain_id;
    for (const d of ex.entity_dossiers || []) {
      dossierEntitySet.add(canonEnt(d.entity_id));
    }
    for (const c of ex.claims || []) {
      allClaims.push({ ...c, domain_id: domainId });
    }
    for (const dd of ex.recursive_deep_dives || []) {
      allDeepDives.push({ ...dd, domain_id: domainId });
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
      claimClusterMap.set(cid, { id: cl.id, tier: cl.tier });
    }
    for (const cid of cl.contradicting_claim_ids || []) {
      if (!claimClusterMap.has(cid)) {
        claimClusterMap.set(cid, { id: cl.id, tier: cl.tier });
      }
    }
  }

  // Core question nodes from knowledge graph
  const coreQuestionNodes = (knowledgeGraph.nodes || [])
    .filter((n) => n.type === "core_question")
    .sort((a, b) => a.id.localeCompare(b.id));

  // Domain metadata map from knowledge graph
  const domainNodeMap = new Map(
    (knowledgeGraph.nodes || [])
      .filter((n) => n.type === "domain")
      .map((n) => [n.id, n])
  );

  // =========================================================================
  // 1. REGISTRY: ALL TOPICS (5-level exhaustive topic inventory)
  // =========================================================================
  const allTopics = [];

  // L1 Macro-Domains (15)
  for (const dom of topicHierarchy.domains || []) {
    const dNode = domainNodeMap.get(dom.domain_id);
    allTopics.push({
      id: dom.domain_id,
      topic_level: "L1_domain",
      parent_id: null,
      domain_id: dom.domain_id,
      title: dom.domain_name,
      description: dNode?.summary || "",
      item_count: dom.l3_sources?.canonical_primary_count || 0,
      linked_domains: [dom.domain_id],
      tags: [`L2:${dom.l2_subject_count}`, `S-tier:${dom.l3_sources?.s_tier_anchor_count || 0}`],
    });

    // L2 Subject Areas
    for (const subj of dom.level2_subjects || []) {
      const topicId = allTopics.some((t) => t.id === subj.id)
        ? `${dom.domain_id}:${subj.id}`
        : subj.id;
      allTopics.push({
        id: topicId,
        topic_level: "L2_subject",
        parent_id: dom.domain_id,
        domain_id: dom.domain_id,
        title: subj.name,
        description: subj.description || "",
        item_count: subj.l3_sources?.canonical_count || 0,
        linked_domains: [dom.domain_id],
        tags: subj.core_questions_addressed || [],
      });
    }
  }

  // Core Questions (9)
  const claimsByQ = {};
  for (const c of allClaims) inc(claimsByQ, c.core_question);
  for (const cq of coreQuestionNodes) {
    allTopics.push({
      id: cq.id,
      topic_level: "core_question",
      parent_id: null,
      domain_id: "cross-domain",
      title: cq.label,
      description: cq.summary || "",
      item_count: claimsByQ[cq.id] || 0,
      linked_domains: (topicHierarchy.domains || []).map((d) => d.domain_id),
      tags: [
        `sources:${masterCatalog.stats?.by_core_question?.[cq.id]?.deduplicated || 0}`,
        `clusters:${convergenceMatrix.stats?.clusters_by_core_question?.[cq.id] || 0}`,
      ],
    });
  }

  // Convergence Thematic Clusters (51)
  for (const cl of convergenceMatrix.clusters || []) {
    allTopics.push({
      id: cl.id,
      topic_level: "convergence_cluster",
      parent_id: cl.core_question,
      domain_id:
        cl.domains_represented.length === 1
          ? cl.domains_represented[0]
          : "cross-domain",
      title: cl.title,
      description: cl.summary || "",
      item_count: cl.total_claim_count,
      linked_domains: cl.domains_represented || [],
      tags: [`tier_${cl.tier}`, cl.core_question],
    });
  }

  // Cosmological Ontological Strata (8)
  for (const st of cosmologyComparison.strata || []) {
    allTopics.push({
      id: st.id,
      topic_level: "cosmology_stratum",
      parent_id: null,
      domain_id: "cross-domain",
      title: st.label,
      description: st.description || "",
      item_count: st.layer_count || 0,
      linked_domains: st.domains_represented || [],
      tags: [`rank:${st.rank}`, `models:${st.model_count}`],
    });
  }

  // Timeline Era Buckets (7)
  for (const era of timelineMaster.eras || []) {
    const eraDoms = [...new Set((era.events || []).map((e) => e.domain_id))].sort();
    allTopics.push({
      id: era.era_bucket,
      topic_level: "timeline_era",
      parent_id: null,
      domain_id: "cross-domain",
      title: era.label,
      description: era.description || "",
      item_count: era.event_count || 0,
      linked_domains: eraDoms,
      tags: [`rank:${era.era_rank}`],
    });
  }

  // Grouped Rabbit-Hole Topics (168)
  for (const rh of rabbitHolesData.rabbit_holes || []) {
    allTopics.push({
      id: rh.id,
      topic_level: "rabbit_hole",
      parent_id: rh.origin_domains?.[0] || null,
      domain_id:
        (rh.origin_domains || []).length === 1
          ? rh.origin_domains[0]
          : "cross-domain",
      title: rh.topic,
      description: excerpt(rh.why_interesting, 320),
      item_count: rh.member_lead_count || 1,
      linked_domains: rh.linked_domains || [],
      tags: (rh.shared_keywords || []).slice(0, 6),
    });
  }

  // Level-5 Recursive Deep Dives (71)
  for (const dd of allDeepDives) {
    allTopics.push({
      id: dd.id,
      topic_level: "deep_dive",
      parent_id: dd.domain_id,
      domain_id: dd.domain_id,
      title: dd.title,
      description: excerpt(dd.summary, 320),
      item_count: (dd.newly_discovered_sources || []).length,
      linked_domains: dd.linked_domains || [dd.domain_id],
      tags: [`level:${dd.level || 5}`],
    });
  }

  // Self-Discovered Emergent Exploratory Topics (32)
  const exploratoryTopics = exploratoryTopicsData.topics || [];
  for (const et of exploratoryTopics) {
    allTopics.push({
      id: et.id,
      topic_level: "exploratory_topic",
      parent_id: null,
      domain_id: (et.linked_domains || []).length === 1 ? et.linked_domains[0] : "cross-domain",
      title: et.question,
      description: excerpt(et.why_it_emerged, 320),
      item_count: (et.cited_source_ids || []).length,
      linked_domains: et.linked_domains || [],
      tags: [et.category, `#${et.number}`, `voices:${(et.who_said_what || []).length}`],
    });
  }

  const topicsByLevel = {};
  const topicsByDomain = {};
  for (const t of allTopics) {
    inc(topicsByLevel, t.topic_level);
    inc(topicsByDomain, t.domain_id);
  }

  const allTopicsPayload = {
    schema_version: "1.0.0",
    generated_at: generatedAt,
    stats: {
      total_topics: allTopics.length,
      by_topic_level: topicsByLevel,
      by_domain: topicsByDomain,
    },
    topics: allTopics,
  };

  // =========================================================================
  // 2. REGISTRY: ALL ITEMS (every discrete record in the knowledge base)
  // =========================================================================
  const allItems = [];

  // 2a. Canonical Sources
  for (const s of masterCatalog.sources || []) {
    allItems.push({
      id: s.id,
      item_type: "source",
      domain_id: s.domain_id,
      title: s.title,
      category: `${s.type} | ${s.epistemic_category}`,
      priority_or_tier: s.priority_tier,
      url: s.url || "",
      summary_excerpt: excerpt(s.summary),
    });
  }

  // 2b. Canonical Entities
  for (const e of entitySeedGraph.entities || []) {
    const primaryDomain = e.seed_domains?.[0] || e.domains?.[0] || "cross-domain";
    allItems.push({
      id: e.id,
      item_type: "entity",
      domain_id: primaryDomain,
      title: e.name,
      category: e.entity_type,
      priority_or_tier: dossierEntitySet.has(e.id)
        ? `dossier|cross:${e.cross_domain_score}`
        : `seed|cross:${e.cross_domain_score}`,
      url: "",
      summary_excerpt: excerpt(e.brief_description),
    });
  }

  // 2c. Atomic Claims
  for (const c of allClaims) {
    const ci = claimClusterMap.get(c.id);
    allItems.push({
      id: c.id,
      item_type: "claim",
      domain_id: c.domain_id,
      title: c.claim_title,
      category: `${c.core_question} | ${c.epistemic_category}`,
      priority_or_tier: ci ? `tier_${ci.tier}` : "",
      url: "",
      summary_excerpt: excerpt(c.claim_text),
    });
  }

  // 2d. Cosmology Models
  for (const cm of cosmologyComparison.models || []) {
    allItems.push({
      id: cm.id,
      item_type: "cosmology_model",
      domain_id: cm.domain_id,
      title: cm.tradition_name,
      category: `layers:${cm.layer_count}`,
      priority_or_tier: `strata:${(cm.strata_covered || []).length}`,
      url: "",
      summary_excerpt: excerpt(cm.spacetime_framework),
    });
  }

  // 2e. Timeline Events
  for (const ev of timelineMaster.events || []) {
    allItems.push({
      id: ev.id,
      item_type: "timeline_event",
      domain_id: ev.domain_id,
      title: `${ev.date_label}: ${ev.title}`,
      category: ev.era_bucket,
      priority_or_tier: `era_${ev.era_rank}`,
      url: "",
      summary_excerpt: excerpt(ev.description),
    });
  }

  // 2f. Convergence Clusters
  for (const cl of convergenceMatrix.clusters || []) {
    allItems.push({
      id: cl.id,
      item_type: "convergence_cluster",
      domain_id:
        cl.domains_represented.length === 1
          ? cl.domains_represented[0]
          : "cross-domain",
      title: cl.title,
      category: cl.core_question,
      priority_or_tier: `tier_${cl.tier}`,
      url: "",
      summary_excerpt: excerpt(cl.summary),
    });
  }

  // 2g. Essays
  for (const es of essays) {
    allItems.push({
      id: `essay-${es.slug}`,
      item_type: "essay",
      domain_id: "cross-domain",
      title: es.title,
      category: es.core_question || "synthesis",
      priority_or_tier: `tier_${es.dominant_convergence_tier}`,
      url: "",
      summary_excerpt: excerpt(es.subtitle || es.executive_synthesis),
    });
  }

  // 2h. Books & Chapters
  for (const bk of (bookBlueprints.books || []).sort((a, b) => a.order - b.order)) {
    allItems.push({
      id: bk.id,
      item_type: "book",
      domain_id:
        (bk.primary_domains || []).length === 1
          ? bk.primary_domains[0]
          : "cross-domain",
      title: bk.title,
      category: `book_blueprint | ${(bk.chapters || []).length} chapters`,
      priority_or_tier: `order_${bk.order}`,
      url: "",
      summary_excerpt: excerpt(bk.subtitle),
    });

    for (const ch of bk.chapters || []) {
      const chNum = String(ch.number).padStart(2, "0");
      allItems.push({
        id: `${bk.id}-ch-${chNum}`,
        item_type: "book_chapter",
        domain_id:
          (bk.primary_domains || []).length === 1
            ? bk.primary_domains[0]
            : "cross-domain",
        title: `${bk.title} — Ch. ${ch.number}: ${ch.title}`,
        category: bk.slug,
        priority_or_tier: `ch_${chNum}`,
        url: "",
        summary_excerpt: excerpt(ch.summary),
      });
    }
  }

  // 2i. Grouped Rabbit-Hole Clusters
  for (const rh of rabbitHolesData.rabbit_holes || []) {
    allItems.push({
      id: rh.id,
      item_type: "rabbit_hole",
      domain_id:
        (rh.origin_domains || []).length === 1
          ? rh.origin_domains[0]
          : "cross-domain",
      title: rh.topic,
      category: `leads:${rh.member_lead_count}`,
      priority_or_tier: `score_${rh.connectivity_score}`,
      url: "",
      summary_excerpt: excerpt(rh.why_interesting),
    });
  }

  // 2j. Level-5 Recursive Deep Dives
  for (const dd of allDeepDives) {
    allItems.push({
      id: dd.id,
      item_type: "deep_dive",
      domain_id: dd.domain_id,
      title: dd.title,
      category: `level_${dd.level || 5}`,
      priority_or_tier: `domains:${(dd.linked_domains || [dd.domain_id]).length}`,
      url: "",
      summary_excerpt: excerpt(dd.summary),
    });
  }

  // 2k. Self-Discovered Emergent Exploratory Topics
  for (const et of exploratoryTopics) {
    allItems.push({
      id: et.id,
      item_type: "exploratory_topic",
      domain_id: (et.linked_domains || []).length === 1 ? et.linked_domains[0] : "cross-domain",
      title: et.question,
      category: et.category,
      priority_or_tier: `domains:${(et.linked_domains || []).length}`,
      url: "",
      summary_excerpt: excerpt(et.corpus_consensus),
    });
  }

  // 2l. Beings, Ascended Masters, NHI, People & Landmark Sessions Encyclopedia
  const BEING_SECTIONS = [
    {
      key: "channeled_beings",
      item_type: "channeled_being",
      category: (r) => r.category,
      domain: () => "01-channeling",
      summary: (r) => r.core_teachings,
    },
    {
      key: "ascended_masters_angels",
      item_type: "ascended_master_angel",
      category: (r) => r.category,
      domain: (r) => inferDomain(r.source_ids),
      summary: (r) => r.role_and_domain,
    },
    {
      key: "nhi_species_civilizations",
      item_type: "nhi_species_civilization",
      category: (r) => r.category,
      domain: (r) => inferDomain(r.source_ids),
      summary: (r) => r.reported_appearance_and_traits,
    },
    {
      key: "people",
      item_type: "person",
      category: (r) => r.role,
      domain: (r) => inferDomain(r.source_ids, r.primary_domain),
      summary: (r) => r.bio_summary,
    },
    {
      key: "landmark_sessions",
      item_type: "landmark_session",
      category: (r) => r.session_type,
      domain: (r) => inferDomain(r.source_ids, r.domain_id),
      summary: (r) => r.key_revelations_or_claims,
    },
  ];
  let beingsItemCount = 0;
  for (const sec of BEING_SECTIONS) {
    for (const r of beingsDirectory[sec.key] || []) {
      allItems.push({
        id: r.id,
        item_type: sec.item_type,
        domain_id: sec.domain(r),
        title: r.name || r.title,
        category: sec.category(r) || sec.item_type,
        priority_or_tier: r.entity_id
          ? `entity:${canonEnt(r.entity_id)}|sources:${(r.source_ids || []).length}`
          : `sources:${(r.source_ids || []).length}`,
        url: "",
        summary_excerpt: excerpt(joinText(sec.summary(r))),
      });
      beingsItemCount++;
    }
  }
  if (beingsItemCount !== (beingsDirectory.stats?.total_records ?? beingsItemCount)) {
    throw new Error(
      `Beings registry mismatch: ${beingsItemCount} items vs ${beingsDirectory.stats.total_records} records`
    );
  }
  const seenItemIds = new Set();
  for (const item of allItems) {
    const key = `${item.item_type}::${item.id}`;
    if (seenItemIds.has(key)) throw new Error(`Duplicate registry item ${key}`);
    seenItemIds.add(key);
  }

  const itemsByType = {};
  const itemsByDomain = {};
  for (const item of allItems) {
    inc(itemsByType, item.item_type);
    inc(itemsByDomain, item.domain_id);
  }

  const allItemsPayload = {
    schema_version: "1.0.0",
    generated_at: generatedAt,
    stats: {
      total_items: allItems.length,
      by_item_type: itemsByType,
      by_domain: itemsByDomain,
    },
    items: allItems,
  };

  // =========================================================================
  // 3. REGISTRY: ALL SOURCES (exhaustive canonical bibliography + breakdown)
  // =========================================================================
  const allSources = (masterCatalog.sources || []).map((s) => ({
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
    priority_tier: s.priority_tier,
    epistemic_category: s.epistemic_category,
    url: s.url || "",
    url_verified: Boolean(s.url_verified),
    core_questions: s.core_questions || [],
    summary: s.summary || "",
    controversies_or_caveats: s.controversies_or_caveats || "",
  }));

  const srcByType = {};
  const srcByDomain = {};
  const srcByEpistemic = {};
  const srcByTier = { S: 0, A: 0, B: 0, C: 0 };
  let verifiedCount = 0;
  let withUrlCount = 0;

  for (const s of allSources) {
    inc(srcByType, s.type);
    inc(srcByDomain, s.domain_id);
    inc(srcByEpistemic, s.epistemic_category);
    if (srcByTier[s.priority_tier] !== undefined) {
      srcByTier[s.priority_tier]++;
    } else {
      inc(srcByTier, s.priority_tier);
    }
    if (s.url) withUrlCount++;
    if (s.url && s.url_verified) verifiedCount++;
  }

  const allSourcesPayload = {
    schema_version: "1.0.0",
    generated_at: generatedAt,
    stats: {
      total_canonical_sources: allSources.length,
      total_raw_sources: masterCatalog.stats?.raw_source_count || allSources.length,
      merges_count: masterCatalog.stats?.merges_count || 0,
      by_type: sortObjByValueDesc(srcByType),
      by_domain: srcByDomain,
      by_epistemic_category: sortObjByValueDesc(srcByEpistemic),
      by_priority_tier: srcByTier,
      url_verified: {
        verified_count: verifiedCount,
        unverified_count: allSources.length - verifiedCount,
        with_url_count: withUrlCount,
        without_url_count: allSources.length - withUrlCount,
        verified_rate_pct: Number(((verifiedCount / Math.max(1, allSources.length)) * 100).toFixed(1)),
      },
    },
    sources: allSources,
  };

  // =========================================================================
  // 4. WRITE JSON + CSV ARTIFACTS
  // =========================================================================
  fs.mkdirSync(REGISTRY_DIR, { recursive: true });

  writeJson(path.join(REGISTRY_DIR, "all-topics.json"), allTopicsPayload);
  writeCsv(
    path.join(REGISTRY_DIR, "all-topics.csv"),
    [
      "id",
      "topic_level",
      "parent_id",
      "domain_id",
      "title",
      "item_count",
      "linked_domains",
      "tags",
      "description",
    ],
    allTopics
  );

  writeJson(path.join(REGISTRY_DIR, "all-items.json"), allItemsPayload);
  writeCsv(
    path.join(REGISTRY_DIR, "all-items.csv"),
    [
      "id",
      "item_type",
      "domain_id",
      "title",
      "category",
      "priority_or_tier",
      "url",
      "summary_excerpt",
    ],
    allItems
  );

  writeJson(path.join(REGISTRY_DIR, "all-sources.json"), allSourcesPayload);
  writeCsv(
    path.join(REGISTRY_DIR, "all-sources.csv"),
    [
      "id",
      "domain_id",
      "level2_subject_id",
      "title",
      "type",
      "authors_or_channels",
      "year_or_span",
      "priority_tier",
      "epistemic_category",
      "url",
      "url_verified",
      "core_questions",
      "secondary_domains",
      "summary",
    ],
    allSources
  );

  console.log("[build:registries] Master Registries compiled successfully:");
  console.log(`  all-topics:  ${allTopics.length} topics`, JSON.stringify(topicsByLevel));
  console.log(`  all-items:   ${allItems.length} items`, JSON.stringify(itemsByType));
  console.log(
    `  all-sources: ${allSources.length} canonical sources (${verifiedCount} verified URLs, ${Object.keys(srcByType).length} source types)`
  );
  console.log("  Written files: registry/{all-topics,all-items,all-sources}.{json,csv}");
}

main();
