#!/usr/bin/env node
/**
 * Pure Node ESM zero-dependency validator for Level 4-5 domain extractions
 * in data/extractions/*.json, with optional master-catalog source_id verification.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT_DIR = process.cwd();
const EXTRACTIONS_DIR = path.join(ROOT_DIR, 'data', 'extractions');
const MASTER_CATALOG_PATH = path.join(ROOT_DIR, 'data', 'index', 'master-catalog.json');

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

const VALID_ERA_BUCKETS = new Set([
  'cosmic-origin',
  'pre-earth-civilizations',
  'lost-earth-epochs',
  'ancient-contact',
  'historical-esoteric',
  'modern-era',
  'future-horizon',
]);

const SRC_ID_RE = /^src-[a-z0-9][a-z0-9-]*$/;
const ENT_ID_RE = /^ent-[a-z0-9][a-z0-9-]*$/;
const CLM_ID_RE = /^clm-[a-z0-9][a-z0-9-]*$/;
const COSMO_ID_RE = /^cosmo-[a-z0-9][a-z0-9-]*$/;
const TL_ID_RE = /^tl-[a-z0-9][a-z0-9-]*$/;
const RH_ID_RE = /^rh-[a-z0-9][a-z0-9-]*$/;

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => isNonEmptyString(item));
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

/**
 * Extracts all known src-* IDs from data/index/master-catalog.json,
 * supporting common master-index wrapper shapes.
 */
function loadMasterCatalogSourceIds() {
  if (!fs.existsSync(MASTER_CATALOG_PATH)) {
    return { exists: false, sourceIds: null, error: null };
  }
  try {
    const raw = fs.readFileSync(MASTER_CATALOG_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const ids = new Set();

    const collectFromSourceArray = (arr) => {
      if (!Array.isArray(arr)) return;
      for (const item of arr) {
        if (typeof item === 'string' && SRC_ID_RE.test(item)) {
          ids.add(item);
        } else if (isPlainObject(item) && isNonEmptyString(item.id) && SRC_ID_RE.test(item.id)) {
          ids.add(item.id);
        }
      }
    };

    const collectFromMap = (obj) => {
      if (!isPlainObject(obj)) return;
      for (const key of Object.keys(obj)) {
        if (SRC_ID_RE.test(key)) ids.add(key);
      }
    };

    if (Array.isArray(parsed)) {
      collectFromSourceArray(parsed);
    } else if (isPlainObject(parsed)) {
      collectFromSourceArray(parsed.sources);
      collectFromSourceArray(parsed.source_ids);
      collectFromMap(parsed.sources_by_id);
      collectFromMap(parsed.by_id);
      if (Array.isArray(parsed.domains)) {
        for (const dom of parsed.domains) {
          if (isPlainObject(dom)) collectFromSourceArray(dom.sources);
        }
      }
      if (isPlainObject(parsed.catalogs)) {
        for (const cat of Object.values(parsed.catalogs)) {
          if (isPlainObject(cat)) collectFromSourceArray(cat.sources);
        }
      }
    }

    return { exists: true, sourceIds: ids, error: null };
  } catch (err) {
    return {
      exists: true,
      sourceIds: null,
      error: `Failed to parse ${path.relative(ROOT_DIR, MASTER_CATALOG_PATH)}: ${err.message}`,
    };
  }
}

function main() {
  if (!fs.existsSync(EXTRACTIONS_DIR)) {
    console.log(
      `[validate:extractions] Notice: ${path.relative(ROOT_DIR, EXTRACTIONS_DIR)} does not exist yet. Nothing to validate.`
    );
    process.exit(0);
  }

  const files = fs
    .readdirSync(EXTRACTIONS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map((entry) => entry.name)
    .sort();

  if (files.length === 0) {
    console.log(
      `[validate:extractions] Notice: No *.json files found in ${path.relative(ROOT_DIR, EXTRACTIONS_DIR)}. Nothing to validate.`
    );
    process.exit(0);
  }

  const errors = [];
  const warnings = [];

  const masterCatalog = loadMasterCatalogSourceIds();
  if (masterCatalog.error) {
    errors.push(masterCatalog.error);
  } else if (masterCatalog.exists && masterCatalog.sourceIds.size === 0) {
    errors.push(
      `${path.relative(ROOT_DIR, MASTER_CATALOG_PATH)} exists but contains 0 recognizable src-* IDs.`
    );
  } else if (masterCatalog.exists) {
    console.log(
      `[validate:extractions] Loaded ${masterCatalog.sourceIds.size} source IDs from ${path.relative(ROOT_DIR, MASTER_CATALOG_PATH)}.`
    );
  } else {
    console.log(
      `[validate:extractions] Notice: ${path.relative(ROOT_DIR, MASTER_CATALOG_PATH)} not found; skipping master-catalog source_id cross-check.`
    );
  }

  const masterSourceIds = masterCatalog.sourceIds;

  const seenDomains = new Map();
  const globalDossierOwners = new Map();
  const globalClaimOwners = new Map();
  const globalCosmoOwners = new Map();
  const globalTimelineOwners = new Map();
  const globalDeepDiveOwners = new Map();

  const domainRows = [];
  const claimsByQuestion = new Map();
  const claimsByEpistemic = new Map();
  const timelineByEra = new Map();

  let totalDossiers = 0;
  let totalClaims = 0;
  let totalCosmo = 0;
  let totalTimeline = 0;
  let totalDeepDives = 0;

  for (const file of files) {
    const filePath = path.join(EXTRACTIONS_DIR, file);
    const relPath = path.relative(ROOT_DIR, filePath);
    const addError = (msg) => errors.push(`${relPath}: ${msg}`);
    const addWarning = (msg) => warnings.push(`${relPath}: ${msg}`);

    let data;
    try {
      data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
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
        `Duplicate domain_id "${data.domain_id}" (already defined in ${seenDomains.get(data.domain_id)}).`
      );
    } else {
      seenDomains.set(data.domain_id, relPath);
    }

    const validateSourceIds = (arr, label) => {
      if (!Array.isArray(arr) || arr.length === 0) {
        addError(`${label}.source_ids must be a non-empty array of src-* IDs.`);
        return;
      }
      arr.forEach((srcId, sIdx) => {
        if (!isNonEmptyString(srcId) || !SRC_ID_RE.test(srcId)) {
          addError(`${label}.source_ids[${sIdx}] "${srcId}" must match ^src-[a-z0-9][a-z0-9-]*$.`);
        } else if (masterSourceIds && masterSourceIds.size > 0 && !masterSourceIds.has(srcId)) {
          addError(
            `${label}.source_ids[${sIdx}] "${srcId}" was not found in data/index/master-catalog.json.`
          );
        }
      });
    };

    const validateEntityIds = (arr, fieldName, label) => {
      if (!Array.isArray(arr)) {
        addError(`${label}.${fieldName} must be an array.`);
        return;
      }
      arr.forEach((entId, eIdx) => {
        if (!isNonEmptyString(entId) || !ENT_ID_RE.test(entId)) {
          addError(
            `${label}.${fieldName}[${eIdx}] "${entId}" must match ^ent-[a-z0-9][a-z0-9-]*$.`
          );
        }
      });
    };

    // 1. entity_dossiers
    const localDossierIds = new Set();
    if (!Array.isArray(data.entity_dossiers)) {
      addError('entity_dossiers must be an array.');
    } else {
      data.entity_dossiers.forEach((dossier, idx) => {
        const ctx = `entity_dossiers[${idx}]`;
        if (!isPlainObject(dossier)) {
          addError(`${ctx} must be an object.`);
          return;
        }
        const label = isNonEmptyString(dossier.entity_id) ? `${ctx} (${dossier.entity_id})` : ctx;

        if (!isNonEmptyString(dossier.entity_id) || !ENT_ID_RE.test(dossier.entity_id)) {
          addError(`${label}.entity_id must match ^ent-[a-z0-9][a-z0-9-]*$.`);
        } else {
          if (localDossierIds.has(dossier.entity_id)) {
            addError(`${label}.entity_id is duplicated within this file.`);
          } else {
            localDossierIds.add(dossier.entity_id);
          }
          if (globalDossierOwners.has(dossier.entity_id)) {
            addWarning(
              `${label}.entity_id also has a dossier in ${globalDossierOwners.get(dossier.entity_id)} (cross-domain entity overlap).`
            );
          } else {
            globalDossierOwners.set(dossier.entity_id, relPath);
          }
        }

        if (!isNonEmptyString(dossier.name)) {
          addError(`${label}.name must be a non-empty string.`);
        }
        if (!VALID_ENTITY_TYPES.has(dossier.entity_type)) {
          addError(`${label}.entity_type "${dossier.entity_type}" is not valid.`);
        }
        if (!isStringArray(dossier.aliases)) {
          addError(`${label}.aliases must be an array of non-empty strings.`);
        }
        if (!isNonEmptyString(dossier.origin_or_realm)) {
          addError(`${label}.origin_or_realm must be a non-empty string.`);
        }
        if (!isNonEmptyString(dossier.role_and_alleged_intent)) {
          addError(`${label}.role_and_alleged_intent must be a non-empty string.`);
        }
        if (!isNonEmptyString(dossier.detailed_profile)) {
          addError(`${label}.detailed_profile must be a non-empty string.`);
        }
        validateSourceIds(dossier.source_ids, label);
        validateEntityIds(dossier.related_entity_ids, 'related_entity_ids', label);
        if (!isStringArray(dossier.cross_domain_parallels)) {
          addError(`${label}.cross_domain_parallels must be an array of non-empty strings.`);
        }
      });
    }

    // 2. claims
    if (!Array.isArray(data.claims)) {
      addError('claims must be an array.');
    } else {
      data.claims.forEach((claim, idx) => {
        const ctx = `claims[${idx}]`;
        if (!isPlainObject(claim)) {
          addError(`${ctx} must be an object.`);
          return;
        }
        const label = isNonEmptyString(claim.id) ? `${ctx} (${claim.id})` : ctx;

        if (!isNonEmptyString(claim.id) || !CLM_ID_RE.test(claim.id)) {
          addError(`${label}.id must match ^clm-[a-z0-9][a-z0-9-]*$.`);
        } else if (globalClaimOwners.has(claim.id)) {
          addError(
            `${label}.id duplicates a claim ID already defined in ${globalClaimOwners.get(claim.id)}.`
          );
        } else {
          globalClaimOwners.set(claim.id, relPath);
        }

        if (!VALID_CORE_QUESTIONS.has(claim.core_question)) {
          addError(`${label}.core_question "${claim.core_question}" is not a valid core question.`);
        } else {
          increment(claimsByQuestion, claim.core_question);
        }

        if (!isNonEmptyString(claim.topic_cluster)) {
          addError(`${label}.topic_cluster must be a non-empty string.`);
        }
        if (!isNonEmptyString(claim.claim_title)) {
          addError(`${label}.claim_title must be a non-empty string.`);
        }
        if (!isNonEmptyString(claim.claim_text)) {
          addError(`${label}.claim_text must be a non-empty string.`);
        }
        validateSourceIds(claim.source_ids, label);
        validateEntityIds(claim.entity_ids, 'entity_ids', label);

        if (!VALID_EPISTEMIC_CATEGORIES.has(claim.epistemic_category)) {
          addError(
            `${label}.epistemic_category "${claim.epistemic_category}" is not a valid epistemic category.`
          );
        } else {
          increment(claimsByEpistemic, claim.epistemic_category);
        }

        if (!isNonEmptyString(claim.citation_reference)) {
          addError(`${label}.citation_reference must be a non-empty string.`);
        }
        if (!isStringArray(claim.agrees_with_hints)) {
          addError(`${label}.agrees_with_hints must be an array of non-empty strings.`);
        }
        if (!isStringArray(claim.contradicts_hints)) {
          addError(`${label}.contradicts_hints must be an array of non-empty strings.`);
        }
      });
    }

    // 3. cosmology_models
    if (!Array.isArray(data.cosmology_models)) {
      addError('cosmology_models must be an array.');
    } else {
      data.cosmology_models.forEach((model, idx) => {
        const ctx = `cosmology_models[${idx}]`;
        if (!isPlainObject(model)) {
          addError(`${ctx} must be an object.`);
          return;
        }
        const label = isNonEmptyString(model.id) ? `${ctx} (${model.id})` : ctx;

        if (!isNonEmptyString(model.id) || !COSMO_ID_RE.test(model.id)) {
          addError(`${label}.id must match ^cosmo-[a-z0-9][a-z0-9-]*$.`);
        } else if (globalCosmoOwners.has(model.id)) {
          addError(
            `${label}.id duplicates a cosmology_model ID already defined in ${globalCosmoOwners.get(model.id)}.`
          );
        } else {
          globalCosmoOwners.set(model.id, relPath);
        }

        if (!isNonEmptyString(model.tradition_name)) {
          addError(`${label}.tradition_name must be a non-empty string.`);
        }
        validateSourceIds(model.source_ids, label);
        if (!isNonEmptyString(model.spacetime_framework)) {
          addError(`${label}.spacetime_framework must be a non-empty string.`);
        }

        if (!Array.isArray(model.layers) || model.layers.length === 0) {
          addError(`${label}.layers must be a non-empty array.`);
        } else {
          model.layers.forEach((layer, lIdx) => {
            const lCtx = `${label}.layers[${lIdx}]`;
            if (!isPlainObject(layer)) {
              addError(`${lCtx} must be an object.`);
              return;
            }
            const validLevel =
              (typeof layer.level === 'number' && Number.isInteger(layer.level)) ||
              isNonEmptyString(layer.level);
            if (!validLevel) {
              addError(`${lCtx}.level must be an integer or non-empty string.`);
            }
            if (!isNonEmptyString(layer.name)) {
              addError(`${lCtx}.name must be a non-empty string.`);
            }
            if (!isNonEmptyString(layer.description)) {
              addError(`${lCtx}.description must be a non-empty string.`);
            }
            if (!isStringArray(layer.comparable_to)) {
              addError(`${lCtx}.comparable_to must be an array of non-empty strings.`);
            }
          });
        }
      });
    }

    // 4. timeline_events
    if (!Array.isArray(data.timeline_events)) {
      addError('timeline_events must be an array.');
    } else {
      data.timeline_events.forEach((ev, idx) => {
        const ctx = `timeline_events[${idx}]`;
        if (!isPlainObject(ev)) {
          addError(`${ctx} must be an object.`);
          return;
        }
        const label = isNonEmptyString(ev.id) ? `${ctx} (${ev.id})` : ctx;

        if (!isNonEmptyString(ev.id) || !TL_ID_RE.test(ev.id)) {
          addError(`${label}.id must match ^tl-[a-z0-9][a-z0-9-]*$.`);
        } else if (globalTimelineOwners.has(ev.id)) {
          addError(
            `${label}.id duplicates a timeline_event ID already defined in ${globalTimelineOwners.get(ev.id)}.`
          );
        } else {
          globalTimelineOwners.set(ev.id, relPath);
        }

        if (!VALID_ERA_BUCKETS.has(ev.era_bucket)) {
          addError(`${label}.era_bucket "${ev.era_bucket}" is not a valid era_bucket.`);
        } else {
          increment(timelineByEra, ev.era_bucket);
        }

        if (!isNonEmptyString(ev.date_label)) {
          addError(`${label}.date_label must be a non-empty string.`);
        }
        if (typeof ev.sort_order !== 'number' || !Number.isFinite(ev.sort_order)) {
          addError(`${label}.sort_order must be a finite number.`);
        }
        if (!isNonEmptyString(ev.title)) {
          addError(`${label}.title must be a non-empty string.`);
        }
        if (!isNonEmptyString(ev.description)) {
          addError(`${label}.description must be a non-empty string.`);
        }
        if (!isNonEmptyString(ev.tradition)) {
          addError(`${label}.tradition must be a non-empty string.`);
        }
        validateSourceIds(ev.source_ids, label);
        validateEntityIds(ev.entity_ids, 'entity_ids', label);
      });
    }

    // 5. recursive_deep_dives
    if (!Array.isArray(data.recursive_deep_dives)) {
      addError('recursive_deep_dives must be an array.');
    } else {
      data.recursive_deep_dives.forEach((dd, idx) => {
        const ctx = `recursive_deep_dives[${idx}]`;
        if (!isPlainObject(dd)) {
          addError(`${ctx} must be an object.`);
          return;
        }
        const label = isNonEmptyString(dd.id) ? `${ctx} (${dd.id})` : ctx;

        if (!isNonEmptyString(dd.id) || !RH_ID_RE.test(dd.id)) {
          addError(`${label}.id must match ^rh-[a-z0-9][a-z0-9-]*$.`);
        } else if (globalDeepDiveOwners.has(dd.id)) {
          addError(
            `${label}.id duplicates a recursive_deep_dive ID already defined in ${globalDeepDiveOwners.get(dd.id)}.`
          );
        } else {
          globalDeepDiveOwners.set(dd.id, relPath);
        }

        if (!isNonEmptyString(dd.title)) {
          addError(`${label}.title must be a non-empty string.`);
        }
        if (typeof dd.level !== 'number' || !Number.isInteger(dd.level) || dd.level < 1) {
          addError(`${label}.level must be an integer >= 1.`);
        }
        if (!isNonEmptyString(dd.summary)) {
          addError(`${label}.summary must be a non-empty string.`);
        }
        if (!Array.isArray(dd.newly_discovered_sources)) {
          addError(`${label}.newly_discovered_sources must be an array.`);
        } else {
          dd.newly_discovered_sources.forEach((item, nIdx) => {
            const ok =
              isNonEmptyString(item) ||
              (isPlainObject(item) && isNonEmptyString(item.title));
            if (!ok) {
              addError(
                `${label}.newly_discovered_sources[${nIdx}] must be a non-empty string or an object with a non-empty title.`
              );
            }
          });
        }

        if (!Array.isArray(dd.linked_domains)) {
          addError(`${label}.linked_domains must be an array.`);
        } else {
          dd.linked_domains.forEach((d, dIdx) => {
            if (!VALID_DOMAINS.has(d)) {
              addError(`${label}.linked_domains[${dIdx}] "${d}" is not a valid domain_id.`);
            }
          });
        }
        validateEntityIds(dd.linked_entity_ids, 'linked_entity_ids', label);
      });
    }

    const dCount = Array.isArray(data.entity_dossiers) ? data.entity_dossiers.length : 0;
    const cCount = Array.isArray(data.claims) ? data.claims.length : 0;
    const mCount = Array.isArray(data.cosmology_models) ? data.cosmology_models.length : 0;
    const tCount = Array.isArray(data.timeline_events) ? data.timeline_events.length : 0;
    const rCount = Array.isArray(data.recursive_deep_dives)
      ? data.recursive_deep_dives.length
      : 0;

    totalDossiers += dCount;
    totalClaims += cCount;
    totalCosmo += mCount;
    totalTimeline += tCount;
    totalDeepDives += rCount;

    domainRows.push([data.domain_id || file, dCount, cCount, mCount, tCount, rCount]);
  }

  printTable(
    'Extraction Summary by Domain',
    ['Domain', 'Dossiers', 'Claims', 'Cosmo', 'Timeline', 'DeepDives'],
    [
      ...domainRows,
      ['TOTAL', totalDossiers, totalClaims, totalCosmo, totalTimeline, totalDeepDives],
    ]
  );

  printTable(
    'Claims by Core Question',
    ['Core Question', 'Count'],
    [...VALID_CORE_QUESTIONS].map((q) => [q, claimsByQuestion.get(q) ?? 0])
  );

  printTable(
    'Claims by Epistemic Category',
    ['Epistemic Category', 'Count'],
    [...claimsByEpistemic.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  );

  printTable(
    'Timeline Events by Era Bucket',
    ['Era Bucket', 'Count'],
    [...VALID_ERA_BUCKETS].map((era) => [era, timelineByEra.get(era) ?? 0])
  );

  if (warnings.length > 0) {
    console.warn(`\n[validate:extractions] ${warnings.length} warning(s):`);
    for (const warn of warnings) {
      console.warn(`  - ${warn}`);
    }
  }

  if (errors.length > 0) {
    console.error(`\n[validate:extractions] FAILED with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `\n[validate:extractions] PASS: Validated ${files.length} extraction file(s) (${totalDossiers} dossiers, ${totalClaims} claims, ${totalCosmo} cosmology models, ${totalTimeline} timeline events, ${totalDeepDives} deep dives).`
  );
  process.exit(0);
}

main();
