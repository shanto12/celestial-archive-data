#!/usr/bin/env node
/**
 * Pure Node ESM zero-dependency validator for Level 1-3 domain catalogs
 * in data/catalog/*.json.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT_DIR = process.cwd();
const CATALOG_DIR = path.join(ROOT_DIR, 'data', 'catalog');

const VALID_DOMAINS = new Set([
  '01-channeling',
  '02-remote-viewing',
  '03-ufo-crashes',
  '04-contact-abduction',
  '05-ancient-myth',
  '06-esotericism',
  '07-afterlife-nde',
  '08-modern-lore',
  '09-interviews-social',
  '10-psychedelics-shamanism',
  '11-megaliths-anomalies',
  '12-consciousness-physics',
  '13-mysticism-astral-energy',
  '14-alchemy-sound-healing',
  '15-cycles-memory-nonlocal',
]);

const VALID_CORE_QUESTIONS = new Set([
  'origin-of-universe',
  'dimensions-densities',
  'earth-history',
  'human-history',
  'other-civilizations',
  'afterlife',
  'purpose-of-life',
  'civilization-management',
  'time-travel-future',
]);

const VALID_SOURCE_TYPES = new Set([
  'book_series',
  'book',
  'transcript_archive',
  'website',
  'declassified_doc',
  'paper',
  'podcast',
  'youtube_channel',
  'forum_thread',
  'social_post',
  'documentary',
  'lecture_series',
  'interview',
]);

const VALID_PRIORITY_TIERS = new Set(['S', 'A', 'B', 'C']);

const VALID_EPISTEMIC_CATEGORIES = new Set([
  'channeled',
  'remote_viewing',
  'government_declassified',
  'witness_testimony',
  'historical_text',
  'esoteric_treatise',
  'empirical_parapsychology',
  'regression_transcript',
  'modern_online_lore',
  'secondary_analysis',
  'entheogenic_report',
  'archaeological_anomaly',
]);

const VALID_ENTITY_TYPES = new Set([
  'channeled_entity',
  'nhi_species',
  'historical_civilization',
  'mythological_being',
  'organization',
  'realm_or_density',
  'mechanism_or_concept',
  'location',
  'researcher_or_channel',
]);

const KEBAB_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SRC_ID_RE = /^src-[a-z0-9][a-z0-9-]*$/;
const ENT_ID_RE = /^ent-[a-z0-9][a-z0-9-]*$/;

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isStringArray(value, { nonEmptyItems = true } = {}) {
  if (!Array.isArray(value)) return false;
  return value.every((item) =>
    nonEmptyItems ? isNonEmptyString(item) : typeof item === 'string'
  );
}

function isValidHttpUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    const parsed = new URL(value);
    return (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      parsed.hostname.length > 0
    );
  } catch {
    return false;
  }
}

function increment(map, key) {
  map.set(key, (map.get(key) ?? 0) + 1);
}

function printTable(title, headers, rows) {
  console.log(`\n=== ${title} ===`);
  if (rows.length === 0) {
    console.log('  (none)');
    return;
  }
  const widths = headers.map((header, i) =>
    Math.max(header.length, ...rows.map((row) => String(row[i]).length))
  );
  const formatRow = (row) =>
    '  ' +
    row
      .map((cell, i) => {
        const str = String(cell);
        return i === 0 ? str.padEnd(widths[i]) : str.padStart(widths[i]);
      })
      .join('  |  ');

  console.log(formatRow(headers));
  console.log('  ' + widths.map((w) => '-'.repeat(w)).join('--+--'));
  for (const row of rows) {
    console.log(formatRow(row));
  }
}

function main() {
  if (!fs.existsSync(CATALOG_DIR)) {
    console.log(
      `[validate:catalog] Notice: ${path.relative(ROOT_DIR, CATALOG_DIR)} does not exist yet. Nothing to validate.`
    );
    process.exit(0);
  }

  const files = fs
    .readdirSync(CATALOG_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map((entry) => entry.name)
    .sort();

  if (files.length === 0) {
    console.log(
      `[validate:catalog] Notice: No *.json files found in ${path.relative(ROOT_DIR, CATALOG_DIR)}. Nothing to validate.`
    );
    process.exit(0);
  }

  const errors = [];
  const globalSourceOwners = new Map();
  const globalEntityOwners = new Map();
  const seenDomains = new Map();

  const domainStats = [];
  const countsBySourceType = new Map();
  const countsByPriorityTier = new Map();
  const countsByEpistemicCategory = new Map();
  const countsByCoreQuestion = new Map();

  let totalSources = 0;
  let totalEntities = 0;
  let totalSubjects = 0;
  let totalRabbitHoles = 0;

  for (const file of files) {
    const filePath = path.join(CATALOG_DIR, file);
    const relPath = path.relative(ROOT_DIR, filePath);
    const addError = (msg) => errors.push(`${relPath}: ${msg}`);

    let data;
    try {
      const raw = fs.readFileSync(filePath, 'utf8');
      data = JSON.parse(raw);
    } catch (err) {
      addError(`Invalid JSON (${err.message})`);
      continue;
    }

    if (!isPlainObject(data)) {
      addError('Root value must be a JSON object.');
      continue;
    }

    if (!isNonEmptyString(data.domain_id) || !VALID_DOMAINS.has(data.domain_id)) {
      addError(
        `Invalid or missing domain_id "${data.domain_id}". Expected one of: ${[...VALID_DOMAINS].join(', ')}`
      );
    } else if (seenDomains.has(data.domain_id)) {
      addError(
        `Duplicate domain_id "${data.domain_id}" (already defined in ${seenDomains.get(data.domain_id)})`
      );
    } else {
      seenDomains.set(data.domain_id, relPath);
    }

    if (!isNonEmptyString(data.domain_name)) {
      addError('Missing or empty domain_name.');
    }

    // Validate level2_subjects
    const localSubjectIds = new Set();
    if (!Array.isArray(data.level2_subjects) || data.level2_subjects.length === 0) {
      addError('level2_subjects must be a non-empty array.');
    } else {
      data.level2_subjects.forEach((subj, idx) => {
        const ctx = `level2_subjects[${idx}]`;
        if (!isPlainObject(subj)) {
          addError(`${ctx} must be an object.`);
          return;
        }
        if (!isNonEmptyString(subj.id) || !KEBAB_RE.test(subj.id)) {
          addError(`${ctx}.id "${subj.id}" must be kebab-case.`);
        } else if (localSubjectIds.has(subj.id)) {
          addError(`${ctx}.id "${subj.id}" is duplicated within this file.`);
        } else {
          localSubjectIds.add(subj.id);
        }

        if (!isNonEmptyString(subj.name)) {
          addError(`${ctx}.name must be a non-empty string.`);
        }
        if (!isNonEmptyString(subj.description)) {
          addError(`${ctx}.description must be a non-empty string.`);
        }
        if (
          !Array.isArray(subj.core_questions_addressed) ||
          subj.core_questions_addressed.length === 0
        ) {
          addError(`${ctx}.core_questions_addressed must be a non-empty array.`);
        } else {
          subj.core_questions_addressed.forEach((q, qIdx) => {
            if (!VALID_CORE_QUESTIONS.has(q)) {
              addError(
                `${ctx}.core_questions_addressed[${qIdx}] "${q}" is not a valid core question.`
              );
            }
          });
        }
      });
    }

    // Validate sources
    const localSourceIds = new Set();
    if (!Array.isArray(data.sources) || data.sources.length === 0) {
      addError('sources must be a non-empty array.');
    } else {
      data.sources.forEach((src, idx) => {
        const ctx = `sources[${idx}]`;
        if (!isPlainObject(src)) {
          addError(`${ctx} must be an object.`);
          return;
        }

        const label = isNonEmptyString(src.id) ? `${ctx} (${src.id})` : ctx;

        if (!isNonEmptyString(src.id) || !SRC_ID_RE.test(src.id)) {
          addError(`${label}.id must match ^src-[a-z0-9][a-z0-9-]*$.`);
        } else {
          if (localSourceIds.has(src.id)) {
            addError(`${label}.id is duplicated within this file.`);
          } else {
            localSourceIds.add(src.id);
          }
          if (globalSourceOwners.has(src.id)) {
            addError(
              `${label}.id duplicates a source ID already defined in ${globalSourceOwners.get(src.id)}.`
            );
          } else {
            globalSourceOwners.set(src.id, relPath);
          }
        }

        if (!isNonEmptyString(src.title)) {
          addError(`${label}.title must be a non-empty string.`);
        }

        if (!VALID_SOURCE_TYPES.has(src.type)) {
          addError(`${label}.type "${src.type}" is not a valid source type.`);
        } else {
          increment(countsBySourceType, src.type);
        }

        if (!isStringArray(src.authors_or_channels)) {
          addError(`${label}.authors_or_channels must be an array of non-empty strings.`);
        }

        if (
          src.purported_source_entity !== null &&
          typeof src.purported_source_entity !== 'string'
        ) {
          addError(`${label}.purported_source_entity must be a string or null.`);
        }

        if (!isNonEmptyString(src.year_or_span)) {
          addError(`${label}.year_or_span must be a non-empty string.`);
        }

        if (src.url !== null) {
          if (!isValidHttpUrl(src.url)) {
            addError(
              `${label}.url "${src.url}" must be null or a valid http:// / https:// URL.`
            );
          }
        }

        if (typeof src.url_verified !== 'boolean') {
          addError(`${label}.url_verified must be a boolean.`);
        }

        if (
          !isNonEmptyString(src.level2_subject_id) ||
          !localSubjectIds.has(src.level2_subject_id)
        ) {
          addError(
            `${label}.level2_subject_id "${src.level2_subject_id}" does not match any level2_subjects[].id in this file.`
          );
        }

        if (!Array.isArray(src.secondary_domains)) {
          addError(`${label}.secondary_domains must be an array.`);
        } else {
          src.secondary_domains.forEach((d, dIdx) => {
            if (!VALID_DOMAINS.has(d)) {
              addError(
                `${label}.secondary_domains[${dIdx}] "${d}" is not a valid domain_id.`
              );
            }
          });
        }

        if (!VALID_PRIORITY_TIERS.has(src.priority_tier)) {
          addError(
            `${label}.priority_tier "${src.priority_tier}" must be one of S, A, B, C.`
          );
        } else {
          increment(countsByPriorityTier, src.priority_tier);
        }

        if (!VALID_EPISTEMIC_CATEGORIES.has(src.epistemic_category)) {
          addError(
            `${label}.epistemic_category "${src.epistemic_category}" is not a valid epistemic category.`
          );
        } else {
          increment(countsByEpistemicCategory, src.epistemic_category);
        }

        if (!Array.isArray(src.core_questions) || src.core_questions.length === 0) {
          addError(`${label}.core_questions must be a non-empty array.`);
        } else {
          src.core_questions.forEach((q, qIdx) => {
            if (!VALID_CORE_QUESTIONS.has(q)) {
              addError(`${label}.core_questions[${qIdx}] "${q}" is not a valid core question.`);
            } else {
              increment(countsByCoreQuestion, q);
            }
          });
        }

        if (!isNonEmptyString(src.summary)) {
          addError(`${label}.summary must be a non-empty string.`);
        }

        if (!isStringArray(src.key_concepts)) {
          addError(`${label}.key_concepts must be an array of non-empty strings.`);
        }

        if (!isStringArray(src.notable_cross_links)) {
          addError(`${label}.notable_cross_links must be an array of non-empty strings.`);
        }

        if (
          src.controversies_or_caveats !== null &&
          typeof src.controversies_or_caveats !== 'string'
        ) {
          addError(`${label}.controversies_or_caveats must be a string or null.`);
        }
      });
    }

    // Validate seed_entities
    const localEntityIds = new Set();
    if (!Array.isArray(data.seed_entities)) {
      addError('seed_entities must be an array.');
    } else {
      data.seed_entities.forEach((ent, idx) => {
        const ctx = `seed_entities[${idx}]`;
        if (!isPlainObject(ent)) {
          addError(`${ctx} must be an object.`);
          return;
        }

        const label = isNonEmptyString(ent.id) ? `${ctx} (${ent.id})` : ctx;

        if (!isNonEmptyString(ent.id) || !ENT_ID_RE.test(ent.id)) {
          addError(`${label}.id must match ^ent-[a-z0-9][a-z0-9-]*$.`);
        } else {
          if (localEntityIds.has(ent.id)) {
            addError(`${label}.id is duplicated within this file.`);
          } else {
            localEntityIds.add(ent.id);
          }
          if (globalEntityOwners.has(ent.id)) {
            addError(
              `${label}.id duplicates an entity ID already defined in ${globalEntityOwners.get(ent.id)}.`
            );
          } else {
            globalEntityOwners.set(ent.id, relPath);
          }
        }

        if (!isNonEmptyString(ent.name)) {
          addError(`${label}.name must be a non-empty string.`);
        }

        if (!VALID_ENTITY_TYPES.has(ent.entity_type)) {
          addError(`${label}.entity_type "${ent.entity_type}" is not a valid entity_type.`);
        }

        if (!isStringArray(ent.aliases)) {
          addError(`${label}.aliases must be an array of non-empty strings.`);
        }

        if (!Array.isArray(ent.primary_sources) || ent.primary_sources.length === 0) {
          addError(`${label}.primary_sources must be a non-empty array of local src-* IDs.`);
        } else {
          ent.primary_sources.forEach((srcId, sIdx) => {
            if (!isNonEmptyString(srcId) || !SRC_ID_RE.test(srcId)) {
              addError(
                `${label}.primary_sources[${sIdx}] "${srcId}" must be a valid src-* ID.`
              );
            } else if (!localSourceIds.has(srcId)) {
              addError(
                `${label}.primary_sources[${sIdx}] "${srcId}" does not exist in this file's sources[].`
              );
            }
          });
        }

        if (!isNonEmptyString(ent.brief_description)) {
          addError(`${label}.brief_description must be a non-empty string.`);
        }
      });
    }

    // Validate rabbit_hole_leads
    if (!Array.isArray(data.rabbit_hole_leads)) {
      addError('rabbit_hole_leads must be an array.');
    } else {
      data.rabbit_hole_leads.forEach((lead, idx) => {
        const ctx = `rabbit_hole_leads[${idx}]`;
        if (!isPlainObject(lead)) {
          addError(`${ctx} must be an object.`);
          return;
        }
        if (!isNonEmptyString(lead.topic)) {
          addError(`${ctx}.topic must be a non-empty string.`);
        }
        if (!isNonEmptyString(lead.why_interesting)) {
          addError(`${ctx}.why_interesting must be a non-empty string.`);
        }
        if (!isStringArray(lead.suggested_next_sources)) {
          addError(`${ctx}.suggested_next_sources must be an array of non-empty strings.`);
        }
      });
    }

    const subjCount = Array.isArray(data.level2_subjects) ? data.level2_subjects.length : 0;
    const srcCount = Array.isArray(data.sources) ? data.sources.length : 0;
    const entCount = Array.isArray(data.seed_entities) ? data.seed_entities.length : 0;
    const rhCount = Array.isArray(data.rabbit_hole_leads) ? data.rabbit_hole_leads.length : 0;

    totalSubjects += subjCount;
    totalSources += srcCount;
    totalEntities += entCount;
    totalRabbitHoles += rhCount;

    domainStats.push([
      data.domain_id || file,
      subjCount,
      srcCount,
      entCount,
      rhCount,
    ]);
  }

  // Print summary tables
  printTable(
    'Catalog Summary by Domain',
    ['Domain', 'Subjects', 'Sources', 'Entities', 'Leads'],
    [
      ...domainStats,
      ['TOTAL', totalSubjects, totalSources, totalEntities, totalRabbitHoles],
    ]
  );

  printTable(
    'Sources by Type',
    ['Source Type', 'Count'],
    [...countsBySourceType.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  );

  printTable(
    'Sources by Priority Tier',
    ['Tier', 'Count'],
    ['S', 'A', 'B', 'C'].map((tier) => [tier, countsByPriorityTier.get(tier) ?? 0])
  );

  printTable(
    'Sources by Epistemic Category',
    ['Epistemic Category', 'Count'],
    [...countsByEpistemicCategory.entries()].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
    )
  );

  printTable(
    'Source Mentions by Core Question',
    ['Core Question', 'Count'],
    [...VALID_CORE_QUESTIONS].map((q) => [q, countsByCoreQuestion.get(q) ?? 0])
  );

  if (errors.length > 0) {
    console.error(`\n[validate:catalog] FAILED with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `\n[validate:catalog] PASS: Validated ${files.length} catalog file(s) (${totalSources} sources, ${totalEntities} seed entities, ${totalSubjects} Level-2 subjects).`
  );
  process.exit(0);
}

main();
