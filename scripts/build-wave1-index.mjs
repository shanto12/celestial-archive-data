#!/usr/bin/env node
/**
 * Pure Node ESM zero-dependency Wave 1 Master Index Compiler & Deduplicator.
 *
 * Reads all validated data/catalog/*.json files and deterministically generates:
 *   - data/index/master-catalog.json
 *   - data/index/entity-seed-graph.json
 *   - data/index/topic-hierarchy.json
 *   - data/index/rabbit-holes.json
 *   - data/explorations/exploratory-topics.json (merged from batch-*.json)
 *   - data/beings/beings-directory.json (merged from part-1..4 *.json)
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT_DIR = process.cwd();
const CATALOG_DIR = path.join(ROOT_DIR, 'data', 'catalog');
const INDEX_DIR = path.join(ROOT_DIR, 'data', 'index');

const DOMAIN_ORDER = [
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
];
const DOMAIN_RANK = new Map(DOMAIN_ORDER.map((d, i) => [d, i]));

const CORE_QUESTIONS = [
  'origin-of-universe',
  'dimensions-densities',
  'earth-history',
  'human-history',
  'other-civilizations',
  'afterlife',
  'purpose-of-life',
  'civilization-management',
  'time-travel-future',
];
const CORE_QUESTION_RANK = new Map(CORE_QUESTIONS.map((q, i) => [q, i]));

const TIER_RANK = { S: 0, A: 1, B: 2, C: 3 };

// Source types that represent a portal/hub/channel rather than a single book/article
const HUB_SOURCE_TYPES = new Set([
  'website',
  'transcript_archive',
  'podcast',
  'youtube_channel',
  'forum_thread',
]);

// Generic title stopwords for fuzzy work comparison
const TITLE_STOPWORDS = new Set([
  'the', 'of', 'and', 'a', 'an', 'in', 'to', 'for', 'on', 'with', 'from', 'by',
  'at', 'is', 'its', 'as', 'or', 'official', 'website', 'archive', 'library',
  'portal', 'database', 'channel', 'podcast', 'community', 'reddit', 'online',
  'collection', 'transcripts', 'transcript', 'trilogy', 'series', 'edition',
  'record', 'records', 'document', 'documents', 'report', 'case', 'management',
  'system', 'reporting', 'searchable', 'context', 'book', 'books', 'project',
  'projects', 'remote', 'viewing', 'maintaining', 'foia', 'declassified',
]);

// Generic author/role tokens excluded from author overlap checks
const AUTHOR_STOPWORDS = new Set([
  'the', 'and', 'of', 'for', 'in', 'to', 'by', 'on', 'with', 'from',
  'ed', 'eds', 'editor', 'editors', 'trans', 'translator', 'translators',
  'founder', 'maintainer', 'archivist', 'community', 'moderators',
  'associated', 'unknown', 'anonymous', 'various', 'staff', 'team',
  'inc', 'ltd', 'org', 'source', 'permission', 'related', 'plaintiff',
  'defendant', 'pseudonym', 'youtube', 'archive', 'editorial', 'attributed',
  'compiler', 'selections', 'ancient', 'scribes', 'sages', 'authors',
  'dr', 'jr', 'sr', 'prof', 'col', 'gen', 'mr', 'ms', 'mrs', 'st',
]);

// Generic words that must never trigger single-token entity merges or free-text mentions
const AMBIGUOUS_SINGLE_NAMES = new Set([
  'michael', 'abraham', 'aaron', 'tom', 'seth', 'ra', 'mu', 'air', 'tmi',
  'cb', 'aab', 'evd', 'scu', 'gcp', 'dops', 'irva', 'sri', 'pear', 'bics',
  'tni', 'figu', 'mufon', 'nuforc', 'nicap', 'aaro', 'aatip', 'cseti',
  'light', 'giants', 'rulers', 'between', 'the nine', 'the good', 'satya',
  'barzakh', 'hand', 'robert', 'allen', 'walter', 'bush', 'contact',
  'the dreaming', 'a field', 'time lapse', 'world', 'earth', 'spirit',
  'masters', 'order', 'council', 'channel', 'dreamland', 'imcon', 'uaptf',
  'uap', 'ufo', 'nhi', 'eth', 'aol', 'crv', 'lbl', 'qhht', 'nde', 'obe',
  'ssp', 'toe', 'gfl', 'icrl', 'hogd', 'raaf', 'de 173', 'm', 'dk', 'kh',
  'ir', 'ea', 'bel', 'cs', 'lkj', 'hpb', 'msh', 'dr msh',
]);

// Rabbit-hole clustering stopwords
const RH_STOPWORDS = new Set([
  'the', 'of', 'and', 'a', 'an', 'in', 'to', 'for', 'on', 'with', 'from',
  'by', 'at', 'is', 'its', 'as', 'or', 'vs', 'how', 'why', 'what', 'into',
  'across', 'between', 'through', 'over', 'under', 'about', 'their', 'these',
  'those', 'that', 'this', 'which', 'where', 'when', 'modern', 'ancient',
  'lore', 'claims', 'narratives', 'traditions', 'studies', 'research',
  'history', 'comparative', 'model', 'models', 'framework', 'frameworks',
  'hypothesis', 'hypotheses', 'theory', 'theories', 'concept', 'concepts',
  'lineage', 'evolution', 'genealogy', 'parallel', 'parallels', 'mapping',
  'tracing', 'comparing', 'contrasting', 'examines', 'tracks', 'explores',
  'shows', 'links', 'distinct', 'multiple', 'primary', 'sources', 'reports',
  'accounts', 'systems', 'phenomena', 'consciousness', 'human', 'earth',
  'world', 'cosmic', 'space', 'time', 'life', 'death', 'light', 'reality',
  'secret', 'hidden', 'non', 'new', 'age', 'era', '20th', '21st', '19th',
  'century', 'book', 'books', 'text', 'texts', 'case', 'study', 'debate',
  'reading', 'readings', 'views', 'same', 'two', 'three', 'four', 'five',
  'early', 'late', 'contemporary', 'online', 'internet', 'popular', 'western',
  'eastern', 'spiritual', 'metaphysical', 'physical', 'scientific', 'academic',
  'mainstream', 'fringe', 'alternative', 'independent', 'direct', 'core',
  'major', 'key', 'deep', 'full', 'open', 'first', 'second', 'third',
  'post', 'pre', 'anti', 'meta', 'para', 'trans', 'inter', 'intra', 'multi',
  'remote', 'viewing', 'channeling', 'abduction', 'contact', 'afterlife',
]);

// ---------------------------------------------------------------------------
// Text & URL Normalization Helpers
// ---------------------------------------------------------------------------

function stripDiacritics(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function normBasic(str) {
  return stripDiacritics(str)
    .toLowerCase()
    .replace(/[’'`"“”]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripLeadingArticle(str) {
  return str.replace(/^(the|a|an)\s+/i, '').trim();
}

function stripParentheticals(str) {
  return String(str || '').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
}

function normalizeUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const parsed = new URL(rawUrl.trim());
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const pathname = parsed.pathname.replace(/\/+$/, '');
    const search = parsed.search || '';
    return `https://${host}${pathname}${search}`.toLowerCase();
  } catch {
    return rawUrl
      .trim()
      .toLowerCase()
      .replace(/^http:\/\//, 'https://')
      .replace(/^https:\/\/www\./, 'https://')
      .replace(/\/+$/, '');
  }
}

function isBareRootUrl(rawUrl) {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.pathname === '' || parsed.pathname === '/';
  } catch {
    return false;
  }
}

function isWikipediaUrl(rawUrl) {
  if (!rawUrl) return false;
  return /\/\/([a-z]+\.)?wikipedia\.org\//i.test(rawUrl);
}

function tokenizeTitle(title) {
  return normBasic(title)
    .split(' ')
    .filter((w) => w.length > 1 && !TITLE_STOPWORDS.has(w));
}

function tokenizeAuthors(authors) {
  const out = new Set();
  for (const a of authors || []) {
    for (const w of normBasic(a).split(' ')) {
      if (w.length > 2 && !AUTHOR_STOPWORDS.has(w)) {
        out.add(w);
      }
    }
  }
  return out;
}

function setIntersectionCount(a, b) {
  const sa = a instanceof Set ? a : new Set(a);
  const sb = b instanceof Set ? b : new Set(b);
  let count = 0;
  for (const item of sa) {
    if (sb.has(item)) count++;
  }
  return count;
}

function jaccard(a, b) {
  const sa = a instanceof Set ? a : new Set(a);
  const sb = b instanceof Set ? b : new Set(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  const inter = setIntersectionCount(sa, sb);
  return inter / (sa.size + sb.size - inter);
}

function dedupeStringsPreserveOrder(lists) {
  const seen = new Set();
  const out = [];
  for (const list of lists) {
    for (const item of list || []) {
      const trimmed = String(item || '').trim();
      if (!trimmed) continue;
      const key = normBasic(trimmed);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      out.push(trimmed);
    }
  }
  return out;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function slugify(str, maxLen = 48) {
  const slug = stripDiacritics(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (slug.length <= maxLen) return slug;
  return slug.slice(0, maxLen).replace(/-+$/, '');
}

// ---------------------------------------------------------------------------
// Union-Find Disjoint Set Structure (Deterministic)
// ---------------------------------------------------------------------------

class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
  }
  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }
  union(a, b) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra === rb) return false;
    if (ra < rb) this.parent[rb] = ra;
    else this.parent[ra] = rb;
    return true;
  }
}

// ---------------------------------------------------------------------------
// Step 1: Load All 8 Domain Catalogs
// ---------------------------------------------------------------------------

function loadCatalogs() {
  if (!fs.existsSync(CATALOG_DIR)) {
    throw new Error(`Catalog directory not found: ${CATALOG_DIR}`);
  }
  const files = fs
    .readdirSync(CATALOG_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map((entry) => entry.name)
    .sort();

  if (files.length === 0) {
    throw new Error(`No catalog JSON files found in ${CATALOG_DIR}`);
  }

  const catalogs = files.map((file) => {
    const filePath = path.join(CATALOG_DIR, file);
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    return parsed;
  });

  catalogs.sort(
    (a, b) =>
      (DOMAIN_RANK.get(a.domain_id) ?? 99) - (DOMAIN_RANK.get(b.domain_id) ?? 99)
  );
  return catalogs;
}

// ---------------------------------------------------------------------------
// Step 2: Source Deduplication & Master Catalog Compilation
// ---------------------------------------------------------------------------

/**
 * Checks whether two titles explicitly refer to distinct single volumes vs a
 * combined series (e.g., "Vol. 1" vs "Vols. 1 & 2"), or distinct named FOIA
 * collections (e.g., "STARGATE Collection" vs "UFO Special Collection").
 */
function hasIncompatibleScopeQualifier(a, b) {
  const ta = normBasic(a.title);
  const tb = normBasic(b.title);

  // Guard 1: Single volume ("vol 1", "vol 2", "book 1") vs multi-volume series ("vols 1 2")
  const singleVolRe = /\b(vol|volume|part)\s*\d+\b/;
  const multiVolRe = /\b(vols|volumes|books)\s*\d+\s*\d+\b/;
  if (
    (singleVolRe.test(ta) && multiVolRe.test(tb)) ||
    (multiVolRe.test(ta) && singleVolRe.test(tb))
  ) {
    return true;
  }
  const volNumA = ta.match(/\b(?:vol|volume|part)\s*(\d+)\b/)?.[1];
  const volNumB = tb.match(/\b(?:vol|volume|part)\s*(\d+)\b/)?.[1];
  if (volNumA && volNumB && volNumA !== volNumB) return true;

  // Guard 2: Distinct CIA FOIA collections (STARGATE vs UFO Special)
  if (ta.includes('cia foia') && tb.includes('cia foia')) {
    const sameCollection =
      (ta.includes('stargate') && tb.includes('stargate')) ||
      (ta.includes('ufo special') && tb.includes('ufo special'));
    if (!sameCollection) return true;
  }

  // Guard 3: Corpus Hermeticum modern academic translations (Mead/Copenhaver) vs
  // Ficino Renaissance reception overview — keep editions/manifestations distinct
  if (
    (ta.includes('corpus hermeticum') || ta.includes('hermetica')) &&
    (tb.includes('corpus hermeticum') || tb.includes('hermetica'))
  ) {
    const authA = tokenizeAuthors(a.authors_or_channels);
    const authB = tokenizeAuthors(b.authors_or_channels);
    if (setIntersectionCount(authA, authB) === 0) return true;
  }

  return false;
}

/**
 * Determines if two sources from DIFFERENT domains represent the exact same work.
 * Returns a reason string if they match, or null if distinct.
 */
function matchCrossDomainSources(a, b, intraDomainSharedUrls) {
  if (a._domain_id === b._domain_id) return null;
  if (hasIncompatibleScopeQualifier(a, b)) return null;

  const urlA = a._norm_url;
  const urlB = b._norm_url;
  const sameUrl = Boolean(urlA && urlB && urlA === urlB);

  const coreTitleA = stripLeadingArticle(normBasic(stripParentheticals(a.title)));
  const coreTitleB = stripLeadingArticle(normBasic(stripParentheticals(b.title)));
  const fullTitleA = stripLeadingArticle(normBasic(a.title));
  const fullTitleB = stripLeadingArticle(normBasic(b.title));

  const tokA = a._title_tokens;
  const tokB = b._title_tokens;
  const titleInter = setIntersectionCount(tokA, tokB);
  const titleMin = Math.min(tokA.size, tokB.size);
  const titleJac = jaccard(tokA, tokB);
  const titleContain = titleMin > 0 ? titleInter / titleMin : 0;

  const coreTokA = a._core_title_tokens;
  const coreTokB = b._core_title_tokens;
  const coreInter = setIntersectionCount(coreTokA, coreTokB);
  const coreMin = Math.min(coreTokA.size, coreTokB.size);
  const coreJac = jaccard(coreTokA, coreTokB);

  const authInter = setIntersectionCount(a._author_tokens, b._author_tokens);

  // Rule 1: Exact normalized URL match (with strict portal-root protection)
  if (sameUrl) {
    const isSharedPortal = intraDomainSharedUrls.has(urlA);
    const isRoot = isBareRootUrl(a.url) || isBareRootUrl(b.url);
    const bothHubs = HUB_SOURCE_TYPES.has(a.type) && HUB_SOURCE_TYPES.has(b.type);

    if (!isSharedPortal && !isRoot) {
      // Specific deep URL (e.g., reddit.com/r/Experiencers, youtube.com/@RichardMDolan)
      if (bothHubs || titleInter >= 1 || authInter >= 1) {
        return `exact_url(${urlA})`;
      }
    } else if (!isSharedPortal && isRoot && bothHubs) {
      // Unique non-shared website root (e.g., lawofone.info, mufon.com, needtoknow.today)
      // appearing at most once per domain where both records are hub/archive/podcast entries
      if (titleInter >= 1 || authInter >= 1) {
        return `unique_hub_url(${urlA})`;
      }
    } else if (isSharedPortal && bothHubs) {
      // Bare root or org homepage shared by multiple works in a domain (e.g., llresearch.org, aetherius.org):
      // ONLY merge when BOTH records represent the portal/hub itself (high title/core Jaccard,
      // not a specific named sub-collection like Q'uo/Hatonn/Latwii transcripts).
      if (
        (titleJac >= 0.45 && titleContain >= 0.6) ||
        (coreMin >= 2 && coreJac >= 0.6 && authInter >= 2)
      ) {
        return `hub_url_and_identity(${urlA})`;
      }
    }
  }

  // Rule 2: Exact normalized title (or stripped-parenthetical title) + author overlap
  if (
    authInter >= 1 &&
    (fullTitleA === fullTitleB || (coreTitleA.length >= 8 && coreTitleA === coreTitleB))
  ) {
    return `exact_title_and_author`;
  }

  // Rule 3: Strong core-title token match (ignoring parenthetical glosses/subtitles) + author overlap
  // (e.g., "My Big TOE (Trilogy: ...)" vs "My Big TOE (Theory of Everything) Trilogy",
  //  "The Death Traps (Prison Planet) ..." vs "The Death Traps & Maintaining the Death Traps (...)")
  if (authInter >= 1 && coreMin >= 2 && coreInter >= 2 && coreJac >= 0.8) {
    return `core_title_and_author(coreJac=${coreJac.toFixed(2)},auth=${authInter})`;
  }

  // Rule 4: Strong normalized full-title token containment + author overlap
  // (e.g., "The Black Vault Document Archive" vs "The Black Vault (FOIA Declassified Document Archive)",
  //  "Answers of an Alien from Andromeda (...)", "WEAPONIZED", "Myth of Er")
  if (authInter >= 1 && titleMin >= 2 && titleContain >= 0.75 && titleJac >= 0.35) {
    return `title_overlap_and_author(contain=${titleContain.toFixed(2)},jac=${titleJac.toFixed(2)},auth=${authInter})`;
  }

  // Rule 5: Multi-entity court/litigation record or co-authored book with strong author+title overlap
  // (e.g., Goode v. Gaia, Inc. Federal Litigation Record; A.D. After Disclosure)
  if (authInter >= 3 && titleInter >= 3 && titleContain >= 0.5) {
    return `strong_author_and_title(auth=${authInter},titleInter=${titleInter})`;
  }

  // Rule 6: Ancient canonical primary text with distinct modern translators/catalogers
  // (e.g., "The Egyptian Book of the Dead: The Papyrus of Ani (Budge trans.)" vs
  //  "The Egyptian Book of the Dead (Pert em Hru / Papyrus of Ani)")
  if (
    a.type === b.type &&
    a.epistemic_category === 'historical_text' &&
    b.epistemic_category === 'historical_text' &&
    coreTitleA.length >= 15 &&
    coreTitleB.length >= 15 &&
    (coreTitleA.startsWith(coreTitleB) || coreTitleB.startsWith(coreTitleA)) &&
    titleInter >= 4
  ) {
    return `historical_primary_work(${coreTitleB.length <= coreTitleA.length ? coreTitleB : coreTitleA})`;
  }

  return null;
}

function pickCanonicalSource(group) {
  return [...group].sort((a, b) => {
    const tierDiff = (TIER_RANK[a.priority_tier] ?? 9) - (TIER_RANK[b.priority_tier] ?? 9);
    if (tierDiff !== 0) return tierDiff;
    const domDiff = (DOMAIN_RANK.get(a._domain_id) ?? 99) - (DOMAIN_RANK.get(b._domain_id) ?? 99);
    if (domDiff !== 0) return domDiff;
    if (a.url_verified !== b.url_verified) return a.url_verified ? -1 : 1;
    return a.id.localeCompare(b.id);
  })[0];
}

function pickBestUrl(group, canonical) {
  // Priority: verified non-Wikipedia URL > verified Wikipedia URL > unverified URL > null
  const verified = group.filter((s) => s.url && s.url_verified);
  let chosen = null;
  if (verified.length > 0) {
    const nonWiki = verified.filter((s) => !isWikipediaUrl(s.url));
    const pool = nonWiki.length > 0 ? nonWiki : verified;
    // Prefer canonical's URL if in the best pool, otherwise prefer deeper/specific URL
    const canonicalInPool = pool.find((s) => s.id === canonical.id);
    if (canonicalInPool) {
      chosen = { url: canonicalInPool.url, url_verified: true };
    } else {
      const sorted = [...pool].sort((a, b) => {
        const rootDiff = Number(isBareRootUrl(a.url)) - Number(isBareRootUrl(b.url));
        if (rootDiff !== 0) return rootDiff;
        return a.id.localeCompare(b.id);
      });
      chosen = { url: sorted[0].url, url_verified: true };
    }
  } else {
    const withUrl = group.find((s) => s.url);
    chosen = withUrl
      ? { url: withUrl.url, url_verified: Boolean(withUrl.url_verified) }
      : { url: null, url_verified: false };
  }

  const chosenNorm = normalizeUrl(chosen.url);
  const alternateUrls = [];
  const seenAlt = new Set(chosenNorm ? [chosenNorm] : []);
  for (const s of group) {
    if (!s.url) continue;
    const nu = normalizeUrl(s.url);
    if (!seenAlt.has(nu)) {
      seenAlt.add(nu);
      alternateUrls.push({
        url: s.url,
        url_verified: Boolean(s.url_verified),
        from_source_id: s.id,
        from_domain: s._domain_id,
      });
    }
  }

  return { ...chosen, alternate_urls: alternateUrls };
}

function buildMasterCatalog(catalogs) {
  const rawSources = [];
  // Track URLs that appear >= 2 times WITHIN the same domain (portal roots / shared archives)
  const intraDomainSharedUrls = new Set();

  for (const cat of catalogs) {
    const urlCountsInDomain = new Map();
    for (const src of cat.sources) {
      const nu = normalizeUrl(src.url);
      if (nu) urlCountsInDomain.set(nu, (urlCountsInDomain.get(nu) ?? 0) + 1);
    }
    for (const [nu, cnt] of urlCountsInDomain.entries()) {
      if (cnt >= 2) intraDomainSharedUrls.add(nu);
    }

    for (const src of cat.sources) {
      rawSources.push({
        ...src,
        _domain_id: cat.domain_id,
        _norm_url: normalizeUrl(src.url),
        _title_tokens: new Set(tokenizeTitle(src.title)),
        _core_title_tokens: new Set(tokenizeTitle(stripParentheticals(src.title))),
        _author_tokens: tokenizeAuthors(src.authors_or_channels),
      });
    }
  }

  // Group matching sources across domains (structurally preventing intra-domain transitive merges)
  const uf = new UnionFind(rawSources.length);
  const groupDomains = new Map(rawSources.map((s, idx) => [idx, new Set([s._domain_id])]));
  const pairReasons = [];

  for (let i = 0; i < rawSources.length; i++) {
    for (let j = i + 1; j < rawSources.length; j++) {
      const reason = matchCrossDomainSources(rawSources[i], rawSources[j], intraDomainSharedUrls);
      if (reason) {
        const ri = uf.find(i);
        const rj = uf.find(j);
        if (ri === rj) continue;
        // Guard: never merge two groups that would collide on the same domain_id
        const domsI = groupDomains.get(ri);
        const domsJ = groupDomains.get(rj);
        let domainCollision = false;
        for (const d of domsI) {
          if (domsJ.has(d)) {
            domainCollision = true;
            break;
          }
        }
        if (domainCollision) continue;
        uf.union(ri, rj);
        const newRoot = uf.find(ri);
        const merged = new Set([...domsI, ...domsJ]);
        groupDomains.set(newRoot, merged);
        pairReasons.push({
          a: rawSources[i].id,
          b: rawSources[j].id,
          reason,
        });
      }
    }
  }

  const groupsMap = new Map();
  for (let i = 0; i < rawSources.length; i++) {
    const root = uf.find(i);
    if (!groupsMap.has(root)) groupsMap.set(root, []);
    groupsMap.get(root).push(rawSources[i]);
  }

  const canonicalSources = [];
  const sourceIdAliasMap = {};
  const mergedSourceAliases = {};
  const mergeLog = [];

  for (const group of groupsMap.values()) {
    // Stable sort group members by domain order then id
    group.sort(
      (a, b) =>
        (DOMAIN_RANK.get(a._domain_id) ?? 99) - (DOMAIN_RANK.get(b._domain_id) ?? 99) ||
        a.id.localeCompare(b.id)
    );

    const canonical = pickCanonicalSource(group);
    const canonicalId = canonical.id;

    // Order alias_ids with canonicalId first, then remaining original IDs
    const aliasIds = [
      canonicalId,
      ...group.filter((s) => s.id !== canonicalId).map((s) => s.id),
    ];

    for (const s of group) {
      sourceIdAliasMap[s.id] = canonicalId;
      if (s.id !== canonicalId) {
        mergedSourceAliases[s.id] = canonicalId;
      }
    }

    // Merge secondary domains (always preserving all non-primary domains)
    const secondarySet = new Set();
    for (const s of group) {
      if (s._domain_id !== canonical._domain_id) {
        secondarySet.add(s._domain_id);
      }
      for (const sd of s.secondary_domains || []) {
        if (sd !== canonical._domain_id) {
          secondarySet.add(sd);
        }
      }
    }
    const secondaryDomains = [...secondarySet].sort(
      (a, b) => (DOMAIN_RANK.get(a) ?? 99) - (DOMAIN_RANK.get(b) ?? 99)
    );

    // Merge core questions in canonical order
    const cqSet = new Set();
    for (const s of group) {
      for (const q of s.core_questions || []) cqSet.add(q);
    }
    const coreQuestions = [...cqSet].sort(
      (a, b) => (CORE_QUESTION_RANK.get(a) ?? 99) - (CORE_QUESTION_RANK.get(b) ?? 99)
    );

    // Highest priority tier (S > A > B > C)
    const highestTier = group
      .map((s) => s.priority_tier)
      .sort((a, b) => (TIER_RANK[a] ?? 9) - (TIER_RANK[b] ?? 9))[0];

    const urlInfo = pickBestUrl(group, canonical);

    const authorsMerged = dedupeStringsPreserveOrder([
      canonical.authors_or_channels,
      ...group.filter((s) => s.id !== canonicalId).map((s) => s.authors_or_channels),
    ]);

    const keyConceptsMerged = dedupeStringsPreserveOrder([
      canonical.key_concepts,
      ...group.filter((s) => s.id !== canonicalId).map((s) => s.key_concepts),
    ]);

    const crossLinksMerged = dedupeStringsPreserveOrder([
      canonical.notable_cross_links,
      ...group.filter((s) => s.id !== canonicalId).map((s) => s.notable_cross_links),
    ]);

    const purportedEntity =
      canonical.purported_source_entity ??
      group.find((s) => s.purported_source_entity)?.purported_source_entity ??
      null;

    // Preserve distinct domain summaries / caveats when merged
    const additionalDomainNotes = group
      .filter((s) => s.id !== canonicalId)
      .map((s) => ({
        from_source_id: s.id,
        from_domain: s._domain_id,
        title_variant: s.title,
        type_variant: s.type,
        epistemic_category_variant: s.epistemic_category,
        priority_tier_variant: s.priority_tier,
        summary: s.summary,
        controversies_or_caveats: s.controversies_or_caveats,
      }));

    const domainSubjects = group.map((s) => ({
      domain_id: s._domain_id,
      level2_subject_id: s.level2_subject_id,
      original_id: s.id,
    }));

    const record = {
      id: canonicalId,
      canonical_id: canonicalId,
      alias_ids: aliasIds,
      domain_id: canonical._domain_id,
      level2_subject_id: canonical.level2_subject_id,
      domain_subjects: domainSubjects,
      secondary_domains: secondaryDomains,
      title: canonical.title,
      type: canonical.type,
      authors_or_channels: authorsMerged,
      purported_source_entity: purportedEntity,
      year_or_span: canonical.year_or_span,
      url: urlInfo.url,
      url_verified: urlInfo.url_verified,
      ...(urlInfo.alternate_urls.length > 0
        ? { alternate_urls: urlInfo.alternate_urls }
        : {}),
      priority_tier: highestTier,
      epistemic_category: canonical.epistemic_category,
      core_questions: coreQuestions,
      summary: canonical.summary,
      key_concepts: keyConceptsMerged,
      notable_cross_links: crossLinksMerged,
      controversies_or_caveats: canonical.controversies_or_caveats,
      ...(additionalDomainNotes.length > 0
        ? { merged_domain_notes: additionalDomainNotes }
        : {}),
    };

    canonicalSources.push(record);

    if (group.length > 1) {
      const groupIdSet = new Set(aliasIds);
      const reasons = pairReasons
        .filter((r) => groupIdSet.has(r.a) && groupIdSet.has(r.b))
        .map((r) => `${r.a} <-> ${r.b}: ${r.reason}`);
      mergeLog.push({
        canonical_id: canonicalId,
        canonical_domain: canonical._domain_id,
        title: canonical.title,
        merged_ids: aliasIds,
        merged_domains: [...new Set(group.map((s) => s._domain_id))],
        priority_tier: highestTier,
        url: urlInfo.url,
        reasons,
      });
    }
  }

  // Deterministic sort of canonical sources: domain order, tier (S>A>B>C), canonical_id
  canonicalSources.sort(
    (a, b) =>
      (DOMAIN_RANK.get(a.domain_id) ?? 99) - (DOMAIN_RANK.get(b.domain_id) ?? 99) ||
      (TIER_RANK[a.priority_tier] ?? 9) - (TIER_RANK[b.priority_tier] ?? 9) ||
      a.canonical_id.localeCompare(b.canonical_id)
  );

  mergeLog.sort(
    (a, b) =>
      (DOMAIN_RANK.get(a.canonical_domain) ?? 99) -
        (DOMAIN_RANK.get(b.canonical_domain) ?? 99) ||
      a.canonical_id.localeCompare(b.canonical_id)
  );

  // Build comprehensive stats
  const inc = (obj, k) => {
    obj[k] = (obj[k] ?? 0) + 1;
  };

  const byDomain = {};
  for (const cat of catalogs) {
    byDomain[cat.domain_id] = {
      domain_name: cat.domain_name,
      level2_subjects: cat.level2_subjects.length,
      raw: cat.sources.length,
      deduplicated_primary: 0,
      deduplicated_secondary_links: 0,
      verified_urls_raw: cat.sources.filter((s) => s.url && s.url_verified).length,
      verified_urls_deduplicated: 0,
      tier_counts_raw: { S: 0, A: 0, B: 0, C: 0 },
      tier_counts_deduplicated: { S: 0, A: 0, B: 0, C: 0 },
    };
    for (const s of cat.sources) {
      byDomain[cat.domain_id].tier_counts_raw[s.priority_tier]++;
    }
  }

  const byTypeRaw = {};
  const byTypeDedup = {};
  const byTierRaw = { S: 0, A: 0, B: 0, C: 0 };
  const byTierDedup = { S: 0, A: 0, B: 0, C: 0 };
  const byEpistemicRaw = {};
  const byEpistemicDedup = {};
  const byQuestionRaw = Object.fromEntries(CORE_QUESTIONS.map((q) => [q, 0]));
  const byQuestionDedup = Object.fromEntries(CORE_QUESTIONS.map((q) => [q, 0]));

  for (const s of rawSources) {
    inc(byTypeRaw, s.type);
    byTierRaw[s.priority_tier]++;
    inc(byEpistemicRaw, s.epistemic_category);
    for (const q of s.core_questions) byQuestionRaw[q]++;
  }

  for (const s of canonicalSources) {
    byDomain[s.domain_id].deduplicated_primary++;
    byDomain[s.domain_id].tier_counts_deduplicated[s.priority_tier]++;
    if (s.url && s.url_verified) byDomain[s.domain_id].verified_urls_deduplicated++;
    for (const sd of s.secondary_domains) {
      if (byDomain[sd]) byDomain[sd].deduplicated_secondary_links++;
    }
    inc(byTypeDedup, s.type);
    byTierDedup[s.priority_tier]++;
    inc(byEpistemicDedup, s.epistemic_category);
    for (const q of s.core_questions) byQuestionDedup[q]++;
  }

  const combineRawDedup = (rawObj, dedupObj, orderedKeys = null) => {
    const keys = orderedKeys || [...new Set([...Object.keys(rawObj), ...Object.keys(dedupObj)])].sort(
      (a, b) => (dedupObj[b] ?? 0) - (dedupObj[a] ?? 0) || a.localeCompare(b)
    );
    const out = {};
    for (const k of keys) {
      out[k] = { raw: rawObj[k] ?? 0, deduplicated: dedupObj[k] ?? 0 };
    }
    return out;
  };

  // Sort alias maps deterministically
  const sortedSourceAliasMap = Object.fromEntries(
    Object.entries(sourceIdAliasMap).sort(([a], [b]) => a.localeCompare(b))
  );
  const sortedMergedSourceAliases = Object.fromEntries(
    Object.entries(mergedSourceAliases).sort(([a], [b]) => a.localeCompare(b))
  );

  const allOriginalSourceIds = rawSources.map((s) => s.id).sort();

  const masterCatalog = {
    schema_version: '1.0.0',
    wave: 1,
    stats: {
      domain_count: catalogs.length,
      level2_subject_count: catalogs.reduce((acc, c) => acc + c.level2_subjects.length, 0),
      raw_source_count: rawSources.length,
      deduplicated_source_count: canonicalSources.length,
      merges_count: rawSources.length - canonicalSources.length,
      merged_groups_count: mergeLog.length,
      verified_urls_raw: rawSources.filter((s) => s.url && s.url_verified).length,
      verified_urls_deduplicated: canonicalSources.filter((s) => s.url && s.url_verified).length,
      by_domain: byDomain,
      by_type: combineRawDedup(byTypeRaw, byTypeDedup),
      by_priority_tier: combineRawDedup(byTierRaw, byTierDedup, ['S', 'A', 'B', 'C']),
      by_epistemic_category: combineRawDedup(byEpistemicRaw, byEpistemicDedup),
      by_core_question: combineRawDedup(byQuestionRaw, byQuestionDedup, CORE_QUESTIONS),
    },
    domains: catalogs.map((c) => ({
      domain_id: c.domain_id,
      domain_name: c.domain_name,
      level2_subject_count: c.level2_subjects.length,
      raw_source_count: c.sources.length,
      deduplicated_primary_source_count: byDomain[c.domain_id].deduplicated_primary,
    })),
    // All 866 original IDs so validate-extractions.mjs accepts canonical & domain-local IDs
    source_ids: allOriginalSourceIds,
    source_id_alias_map: sortedSourceAliasMap,
    merged_source_aliases: sortedMergedSourceAliases,
    merge_log: mergeLog,
    sources: canonicalSources,
  };

  return { masterCatalog, sourceIdAliasMap: sortedSourceAliasMap };
}

// ---------------------------------------------------------------------------
// Step 3: Seed Entity Deduplication & Cross-Domain Mention Graph
// ---------------------------------------------------------------------------

/**
 * Generates normalized identity keys for an entity, carefully distinguishing:
 * - primaryKeys: exact normalized name, stripped leading article, stripped parenthetical,
 *   and slash-separated segments (e.g., "Nordics / Pleiadians" -> "pleiadians",
 *   "Death Traps / White Light Trap" -> "death traps").
 * - aliasKeys: exact normalized aliases (excluding parenthetical "conflation" caveats
 *   like "Lemuria (frequent conflation)" or "Mu (sometimes conflated)").
 */
function extractEntityKeys(ent) {
  const primaryKeys = new Set();
  const aliasKeys = new Set();
  const slashParts = new Set();

  const addIfSafe = (set, raw) => {
    const cleaned = stripLeadingArticle(normBasic(raw));
    if (cleaned.length >= 3 && !AMBIGUOUS_SINGLE_NAMES.has(cleaned)) {
      set.add(cleaned);
    }
  };

  addIfSafe(primaryKeys, ent.name);
  const strippedName = stripParentheticals(ent.name);
  addIfSafe(primaryKeys, strippedName);

  // Extract parenthetical content ONLY when it is a full person/entity name (>= 2 words, e.g. "(John Greenewald Jr.)")
  const parenMatches = ent.name.matchAll(/\(([^)]+)\)/g);
  for (const m of parenMatches) {
    const inner = stripLeadingArticle(normBasic(m[1]));
    if (inner.split(' ').length >= 2 && !/(lore|esoteric|theosophical|cayce|netherworld|afterlife|pacific|lost|continent|hypothesis|modern|site|channel|podcast|plotinian|fourth way|dogon|vedic|puranic|mayan|ancient|world teacher|eyewitness)/i.test(m[1])) {
      addIfSafe(aliasKeys, inner);
    }
  }

  // Split on "/" for composite entity names like "Hermes Trismegistus / Thoth", "Blue Avians / Sphere Being Alliance", "Death Traps / White Light Trap"
  if (strippedName.includes('/')) {
    for (const part of strippedName.split('/')) {
      const p = stripLeadingArticle(normBasic(part));
      if (p.length >= 4 && !AMBIGUOUS_SINGLE_NAMES.has(p)) {
        slashParts.add(p);
      }
    }
  }

  for (const al of ent.aliases || []) {
    // Do NOT treat explicit "frequent conflation" / "sometimes conflated" notes as identity aliases!
    if (/conflat|popular echo|literary parallel|sitchin gloss/i.test(al)) continue;
    addIfSafe(aliasKeys, al);
    const strippedAl = stripParentheticals(al);
    if (strippedAl !== al) addIfSafe(aliasKeys, strippedAl);
  }

  return { primaryKeys, aliasKeys, slashParts };
}

function areEntityTypesCompatible(typeA, typeB) {
  if (typeA === typeB) return true;
  // Allowed cross-domain ontology equivalences:
  // e.g. Shambhala (realm_or_density vs location), Arcturians (channeled_entity vs nhi_species)
  const pair = [typeA, typeB].sort().join('|');
  const allowed = new Set([
    'location|realm_or_density',
    'channeled_entity|nhi_species',
    'mythological_being|nhi_species',
    'organization|researcher_or_channel',
  ]);
  return allowed.has(pair);
}

function matchCrossDomainEntities(a, b) {
  if (a._domain_id === b._domain_id) return null;
  if (!areEntityTypesCompatible(a.entity_type, b.entity_type)) return null;

  const ka = a._keys;
  const kb = b._keys;

  // Rule 1: Exact canonical/stripped primary name match
  for (const k of ka.primaryKeys) {
    if (kb.primaryKeys.has(k)) return `exact_primary_name("${k}")`;
  }

  // Rule 2: Primary name matches exact alias of the other
  for (const k of ka.primaryKeys) {
    if (kb.aliasKeys.has(k)) return `primary_matches_alias("${k}")`;
  }
  for (const k of kb.primaryKeys) {
    if (ka.aliasKeys.has(k)) return `primary_matches_alias("${k}")`;
  }

  // Rule 3: Exact shared unambiguous alias (e.g., "Thrice-Greatest Hermes", "Field of Reeds", "Sphere Being Alliance")
  // Exclude generic short aliases; require >= 2 words or >= 8 chars
  for (const k of ka.aliasKeys) {
    if (kb.aliasKeys.has(k) && (k.split(' ').length >= 2 || k.length >= 8)) {
      return `exact_shared_alias("${k}")`;
    }
  }

  // Rule 4: Composite slash-segment match when entity_type is identical
  // (e.g., "Death Traps / Prison Planet Hypothesis" <-> "Death Traps / White Light Trap",
  //  "Enoch / Metatron" <-> "Metatron", "The Pleiadians" <-> "Nordics / Pleiadians")
  if (a.entity_type === b.entity_type) {
    for (const p of ka.slashParts) {
      if (kb.primaryKeys.has(p) || kb.slashParts.has(p) || kb.aliasKeys.has(p)) {
        return `slash_segment_match("${p}")`;
      }
    }
    for (const p of kb.slashParts) {
      if (ka.primaryKeys.has(p) || ka.aliasKeys.has(p)) {
        return `slash_segment_match("${p}")`;
      }
    }
  }

  // Rule 5: Same-type hypothesis/species cluster with strong token overlap on core name
  // (e.g., "Reptilians / Draconians" <-> "Draco-Reptilians",
  //  "Ultraterrestrial / Interdimensional Hypothesis" <-> "Ultraterrestrial, Cryptoterrestrial & Extratempestrial Hypotheses")
  if (a.entity_type === b.entity_type && (a.entity_type === 'nhi_species' || a.entity_type === 'mechanism_or_concept')) {
    const tokensOf = (ent) =>
      new Set(
        normBasic([ent.name, ...(ent.aliases || [])].join(' '))
          .split(' ')
          .filter((w) => w.length >= 5 && !['hypothesis', 'hypotheses', 'theory', 'system', 'concept', 'beings', 'species', 'modern', 'ancient', 'alternative', 'alternatives', 'framework', 'phenomenon'].includes(w))
      );
    const ta = tokensOf(a);
    const tb = tokensOf(b);
    const shared = [...ta].filter((t) => tb.has(t));
    // Require either >= 2 distinctive conceptual stems (e.g., ultraterrestrial + interdimensional)
    // or matching species stems (reptilians + draconians/draco)
    const hasStemMatch =
      shared.length >= 2 ||
      (shared.includes('reptilians') &&
        ([...ta].some((w) => w.startsWith('drac')) && [...tb].some((w) => w.startsWith('drac'))));
    if (hasStemMatch) {
      return `same_type_concept_cluster(${shared.join(',')})`;
    }
  }

  return null;
}

/**
 * Build careful mention-matching patterns for a canonical entity to compute
 * authentic cross-domain mention counts across all 866 catalog sources.
 */
function buildEntityMentionMatchers(entity) {
  const candidates = new Set();
  const addCandidate = (raw) => {
    const cleaned = String(raw || '').trim();
    if (!cleaned) return;
    candidates.add(cleaned);
    const stripped = stripParentheticals(cleaned);
    if (stripped && stripped !== cleaned) candidates.add(stripped);
  };

  addCandidate(entity.name);
  for (const al of entity.aliases || []) {
    if (/conflat|popular echo|literary parallel|sitchin gloss/i.test(al)) continue;
    addCandidate(al);
  }

  // Also allow slash-parts >= 5 chars for compound names like "Reptilians / Draconians"
  const strippedName = stripParentheticals(entity.name);
  if (strippedName.includes('/')) {
    for (const part of strippedName.split('/')) {
      const p = part.trim();
      if (p.length >= 5) candidates.add(p);
    }
  }

  const patterns = [];
  const seenKey = new Set();

  for (const raw of candidates) {
    const norm = normBasic(raw);
    if (!norm || seenKey.has(norm)) continue;
    if (AMBIGUOUS_SINGLE_NAMES.has(norm)) {
      const trimmed = raw.trim();
      // Contextual precision rules for iconic short channeled entity names so they never
      // collide with Egyptian sun god Ra, Ra-Hoor-Khuit, or authors named Seth (e.g., Seth Lloyd)
      if (trimmed === 'Ra' && entity.canonical_id === 'ent-ch-ra') {
        seenKey.add(norm);
        patterns.push({
          term: 'Law of One / Ra Material',
          regex: /\b(?:Ra\s+(?:Material|Contact|Sessions?|Social\s+Memory|Collective|channeling|cosmology)|Law\s+of\s+One)\b/i,
          caseSensitive: false,
        });
      } else if (trimmed === 'Seth' && entity.canonical_id === 'ent-ch-seth') {
        seenKey.add(norm);
        patterns.push({
          term: 'Seth (Channeled Entity)',
          regex: /(?<![A-Za-z0-9])Seth(?:'s|’s)?(?=\s+(?:Material|Speaks|Books?|sessions?|channeling|transmissions?|framework|cosmology|and\s+Jane|entity)|[,;:.()—–-]|$)(?!\s+[A-Z][a-z]+(?!\s+(?:Material|Speaks|Books?)))/,
          caseSensitive: true,
        });
      } else if (
        ['MUFON', 'IANDS', 'NDERF', 'AARO', 'AATIP', 'AAWSAP', 'CSETI', 'FIGU', 'IRVA', 'PEAR', 'BICS', 'AMORC', 'QHHT', 'CRV', 'IS-BE'].includes(
          trimmed
        )
      ) {
        seenKey.add(norm);
        patterns.push({
          term: trimmed,
          regex: new RegExp(`(?<![A-Za-z0-9])${escapeRegExp(trimmed)}(?![A-Za-z0-9])`),
          caseSensitive: true,
        });
      }
      continue;
    }

    // Require minimum length 4 (or >= 2 words)
    if (norm.length < 4) continue;
    // Skip single generic common words
    if (!norm.includes(' ') && norm.length <= 4) {
      // Case-sensitive exact token for 4-letter proper names like "Enki", "Duat", "Nona", "Oxal", "Airl"
      if (/^[A-Z][a-z]{3}$/.test(raw.trim()) || /^[A-Z]{4}$/.test(raw.trim())) {
        seenKey.add(norm);
        patterns.push({
          term: raw.trim(),
          regex: new RegExp(`(?<![A-Za-z0-9])${escapeRegExp(raw.trim())}(?![A-Za-z0-9])`),
          caseSensitive: true,
        });
      }
      continue;
    }

    // Skip overly generic multi-word phrases
    if (
      /^(the )?(light|giants|space brothers|tall blonds|inner earth|false light|white light|soul trap|time travel|great year|book of life|world teacher|ancient of days|lords of karma|brotherhood of light|non dual ground|pure consciousness|the visitors|the christ|the nine|the one|the good|the unmanifest|the dreaming|the rememberer|the nolan|cosmic electricity|electric fire|divine wisdom|living agent|dying brain|gamma surge|old hag|future human|control system|five observables|black mat event)$/i.test(
        norm
      )
    ) {
      continue;
    }

    seenKey.add(norm);
    // Match flexibly on diacritic-stripped text (case-insensitive)
    const strippedTerm = stripDiacritics(raw.trim());
    const escaped = escapeRegExp(strippedTerm).replace(/\s+/g, '\\s+');
    patterns.push({
      term: raw.trim(),
      regex: new RegExp(`(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`, 'i'),
      caseSensitive: false,
    });
  }

  return patterns;
}

function buildEntitySeedGraph(catalogs, masterCatalog, sourceIdAliasMap) {
  const rawEntities = [];
  for (const cat of catalogs) {
    for (const ent of cat.seed_entities) {
      rawEntities.push({
        ...ent,
        _domain_id: cat.domain_id,
        _keys: extractEntityKeys(ent),
      });
    }
  }

  // Deduplicate entities across domains
  const uf = new UnionFind(rawEntities.length);
  const pairReasons = [];

  for (let i = 0; i < rawEntities.length; i++) {
    for (let j = i + 1; j < rawEntities.length; j++) {
      const reason = matchCrossDomainEntities(rawEntities[i], rawEntities[j]);
      if (reason) {
        uf.union(i, j);
        pairReasons.push({
          a: rawEntities[i].id,
          b: rawEntities[j].id,
          reason,
        });
      }
    }
  }

  const groupsMap = new Map();
  for (let i = 0; i < rawEntities.length; i++) {
    const root = uf.find(i);
    if (!groupsMap.has(root)) groupsMap.set(root, []);
    groupsMap.get(root).push(rawEntities[i]);
  }

  // Prepare searchable text per canonical source for cross-domain mention analysis
  const canonicalSourceSearchables = masterCatalog.sources.map((src) => {
    const rawText = [
      src.title,
      ...(src.authors_or_channels || []),
      src.purported_source_entity || '',
      src.summary,
      ...(src.key_concepts || []),
      ...(src.notable_cross_links || []),
      ...(src.merged_domain_notes || []).map((n) => `${n.title_variant} ${n.summary}`),
    ].join(' | ');
    return {
      canonical_id: src.canonical_id,
      domain_id: src.domain_id,
      all_domains: [src.domain_id, ...(src.secondary_domains || [])],
      rawText,
      asciiText: stripDiacritics(rawText),
    };
  });

  const canonicalEntities = [];
  const entityIdAliasMap = {};
  const mergedEntityAliases = {};
  const mergeLog = [];

  for (const group of groupsMap.values()) {
    group.sort(
      (a, b) =>
        (DOMAIN_RANK.get(a._domain_id) ?? 99) - (DOMAIN_RANK.get(b._domain_id) ?? 99) ||
        b.primary_sources.length - a.primary_sources.length ||
        a.id.localeCompare(b.id)
    );

    // Prefer earliest domain_id, except if a later entry has a cleaner non-parenthetical canonical name
    // Keep earliest domain_id as primary canonical_id (consistent with deterministic rule)
    const canonical = group[0];
    const canonicalId = canonical.id;
    const aliasIds = group.map((e) => e.id);

    for (const e of group) {
      entityIdAliasMap[e.id] = canonicalId;
      if (e.id !== canonicalId) {
        mergedEntityAliases[e.id] = canonicalId;
      }
    }

    const seedDomains = [...new Set(group.map((e) => e._domain_id))].sort(
      (a, b) => (DOMAIN_RANK.get(a) ?? 99) - (DOMAIN_RANK.get(b) ?? 99)
    );

    // Resolve all primary_sources through source_id_alias_map
    const primarySourceSet = new Set();
    for (const e of group) {
      for (const sid of e.primary_sources || []) {
        primarySourceSet.add(sourceIdAliasMap[sid] || sid);
      }
    }
    const primarySources = [...primarySourceSet].sort();

    // Merge aliases (including variant names from merged entries)
    const mergedAliases = dedupeStringsPreserveOrder([
      canonical.aliases,
      group.filter((e) => e.id !== canonicalId).map((e) => e.name),
      ...group.filter((e) => e.id !== canonicalId).map((e) => e.aliases),
    ]).filter((al) => normBasic(al) !== normBasic(canonical.name));

    const entityObj = {
      id: canonicalId,
      canonical_id: canonicalId,
      alias_ids: aliasIds,
      name: canonical.name,
      entity_type: canonical.entity_type,
      aliases: mergedAliases,
      seed_domains: seedDomains,
      primary_sources: primarySources,
      brief_description: canonical.brief_description,
      ...(group.length > 1
        ? {
            domain_descriptions: group.map((e) => ({
              entity_id: e.id,
              domain_id: e._domain_id,
              name_variant: e.name,
              entity_type_variant: e.entity_type,
              brief_description: e.brief_description,
            })),
          }
        : {}),
    };

    // Scan canonical sources for cross-domain mentions
    const matchers = buildEntityMentionMatchers(entityObj);
    const mentionedDomains = new Set(seedDomains);
    const mentionedSources = new Set(primarySources);
    let sourceMentionHits = 0;

    // Include domains of primary sources themselves
    const primarySourceLookup = new Set(primarySources);
    for (const cs of canonicalSourceSearchables) {
      if (primarySourceLookup.has(cs.canonical_id)) {
        mentionedDomains.add(cs.domain_id);
        sourceMentionHits++;
        continue;
      }
      let matched = false;
      for (const m of matchers) {
        const hay = m.caseSensitive ? cs.rawText : cs.asciiText;
        if (m.regex.test(hay)) {
          matched = true;
          break;
        }
      }
      if (matched) {
        mentionedSources.add(cs.canonical_id);
        mentionedDomains.add(cs.domain_id);
        sourceMentionHits++;
      }
    }

    const domainsSorted = [...mentionedDomains].sort(
      (a, b) => (DOMAIN_RANK.get(a) ?? 99) - (DOMAIN_RANK.get(b) ?? 99)
    );

    const rawMentions = sourceMentionHits + group.length;
    const crossDomainScore = domainsSorted.length;

    canonicalEntities.push({
      ...entityObj,
      domains: domainsSorted,
      mentioned_in_sources: [...mentionedSources].sort(),
      raw_mentions: rawMentions,
      cross_domain_score: crossDomainScore,
    });

    if (group.length > 1) {
      const groupIdSet = new Set(aliasIds);
      const reasons = pairReasons
        .filter((r) => groupIdSet.has(r.a) && groupIdSet.has(r.b))
        .map((r) => `${r.a} <-> ${r.b}: ${r.reason}`);
      mergeLog.push({
        canonical_id: canonicalId,
        name: canonical.name,
        entity_type: canonical.entity_type,
        merged_ids: aliasIds,
        seed_domains: seedDomains,
        cross_domain_score: crossDomainScore,
        reasons,
      });
    }
  }

  // Sort highest cross_domain_score first, then raw_mentions, then seed_domains, then primary_sources, then canonical_id
  canonicalEntities.sort(
    (a, b) =>
      b.cross_domain_score - a.cross_domain_score ||
      b.raw_mentions - a.raw_mentions ||
      b.seed_domains.length - a.seed_domains.length ||
      b.primary_sources.length - a.primary_sources.length ||
      a.canonical_id.localeCompare(b.canonical_id)
  );

  mergeLog.sort((a, b) => b.cross_domain_score - a.cross_domain_score || a.canonical_id.localeCompare(b.canonical_id));

  // Stats
  const byTypeRaw = {};
  const byTypeDedup = {};
  const bySeedDomain = Object.fromEntries(
    DOMAIN_ORDER.map((d) => [d, { raw_seed_entities: 0, canonical_seed_entities: 0, total_mentioned_entities: 0 }])
  );
  for (const e of rawEntities) {
    byTypeRaw[e.entity_type] = (byTypeRaw[e.entity_type] ?? 0) + 1;
    bySeedDomain[e._domain_id].raw_seed_entities++;
  }
  for (const e of canonicalEntities) {
    byTypeDedup[e.entity_type] = (byTypeDedup[e.entity_type] ?? 0) + 1;
    for (const sd of e.seed_domains) bySeedDomain[sd].canonical_seed_entities++;
    for (const d of e.domains) bySeedDomain[d].total_mentioned_entities++;
  }

  const byEntityType = {};
  for (const k of Object.keys(byTypeDedup).sort((a, b) => byTypeDedup[b] - byTypeDedup[a] || a.localeCompare(b))) {
    byEntityType[k] = { raw: byTypeRaw[k] ?? 0, deduplicated: byTypeDedup[k] ?? 0 };
  }

  const sortedEntityAliasMap = Object.fromEntries(
    Object.entries(entityIdAliasMap).sort(([a], [b]) => a.localeCompare(b))
  );
  const sortedMergedEntityAliases = Object.fromEntries(
    Object.entries(mergedEntityAliases).sort(([a], [b]) => a.localeCompare(b))
  );

  const entitySeedGraph = {
    schema_version: '1.0.0',
    wave: 1,
    stats: {
      raw_entity_count: rawEntities.length,
      deduplicated_entity_count: canonicalEntities.length,
      merges_count: rawEntities.length - canonicalEntities.length,
      merged_groups_count: mergeLog.length,
      multi_domain_seed_entities: canonicalEntities.filter((e) => e.seed_domains.length >= 2).length,
      entities_spanning_2plus_domains: canonicalEntities.filter((e) => e.cross_domain_score >= 2).length,
      entities_spanning_4plus_domains: canonicalEntities.filter((e) => e.cross_domain_score >= 4).length,
      by_entity_type: byEntityType,
      by_domain: bySeedDomain,
    },
    entity_id_alias_map: sortedEntityAliasMap,
    merged_entity_aliases: sortedMergedEntityAliases,
    merge_log: mergeLog,
    entities: canonicalEntities,
  };

  return { entitySeedGraph, entityIdAliasMap: sortedEntityAliasMap };
}

// ---------------------------------------------------------------------------
// Step 4: Rabbit-Hole Leads Deduplication & Cross-Domain Ranking
// ---------------------------------------------------------------------------

function tokenizeRabbitHole(str) {
  return new Set(
    normBasic(str)
      .split(' ')
      .filter((w) => w.length >= 4 && !RH_STOPWORDS.has(w))
  );
}

function buildRabbitHoles(catalogs, entitySeedGraph, sourceIdAliasMap) {
  const rawLeads = [];
  for (const cat of catalogs) {
    cat.rabbit_hole_leads.forEach((lead, idx) => {
      const fullText = [
        lead.topic,
        lead.why_interesting,
        ...(lead.suggested_next_sources || []),
      ].join(' | ');
      rawLeads.push({
        original_ref: `${cat.domain_id}#${idx + 1}`,
        domain_id: cat.domain_id,
        topic: lead.topic,
        why_interesting: lead.why_interesting,
        suggested_next_sources: lead.suggested_next_sources || [],
        _topic_tokens: tokenizeRabbitHole(lead.topic),
        _full_tokens: tokenizeRabbitHole(fullText),
        _raw_text: fullText,
        _ascii_text: stripDiacritics(fullText),
      });
    });
  }

  // Group overlapping rabbit-hole leads across DIFFERENT domains
  const uf = new UnionFind(rawLeads.length);
  const pairLinks = [];

  for (let i = 0; i < rawLeads.length; i++) {
    for (let j = i + 1; j < rawLeads.length; j++) {
      const a = rawLeads[i];
      const b = rawLeads[j];
      if (a.domain_id === b.domain_id) continue;

      const sharedTopic = [...a._topic_tokens].filter((t) => b._topic_tokens.has(t));
      const sharedFull = [...a._full_tokens].filter((t) => b._full_tokens.has(t));

      // Exclude pure person-name collisions (e.g. just ["robert","monroe"] or ["john","mack"])
      // from forcing unrelated sub-topics into one cluster unless thematic keywords also overlap
      const PERSON_ONLY_TOKENS = new Set([
        'robert', 'monroe', 'john', 'mack', 'david', 'jacobs', 'edgar', 'cayce',
        'carl', 'richard', 'dolan', 'jacques', 'vallee', 'alice', 'bailey', 'graham', 'hancock',
      ]);
      const thematicTopic = sharedTopic.filter((t) => !PERSON_ONLY_TOKENS.has(t));
      const thematicFull = sharedFull.filter((t) => !PERSON_ONLY_TOKENS.has(t));

      // Strong cross-domain thematic overlap rules (precision-focused):
      // 1) >= 2 shared thematic (non-person-name) topic keywords AND >= 3 shared thematic full keywords
      //    (e.g., prison+planet+loosh/archon, gateway+report+declassified, oahspe+urantia+1955,
      //     idealism+simulation, analytic+idealism, anunnaki+sitchin, galactic+federation)
      // 2) >= 1 shared thematic topic keyword + >= 2 total shared topic keywords + >= 4 thematic full keywords
      //    (e.g., monroe+focus+afterlife+bardo, cayce+great+pyramid+giza, robert+monroe+loosh)
      // 3) >= 1 shared thematic topic keyword AND >= 6 thematic full keywords
      //    (e.g., egyptian+weighing+heart+duat+soul, abduction+hybridization+benevolent+threat)
      const isStrongMatch =
        (thematicTopic.length >= 2 && thematicFull.length >= 3) ||
        (thematicTopic.length >= 1 && sharedTopic.length >= 2 && thematicFull.length >= 4) ||
        (thematicTopic.length >= 1 && thematicFull.length >= 6);

      if (isStrongMatch) {
        uf.union(i, j);
        pairLinks.push({ i, j, sharedTopic, sharedFull });
      }
    }
  }

  // Precompute entity matchers for linking entities into rabbit holes
  const entityMatchers = entitySeedGraph.entities.map((ent) => ({
    canonical_id: ent.canonical_id,
    name: ent.name,
    seed_domains: ent.seed_domains,
    matchers: buildEntityMentionMatchers(ent),
  }));

  const groupsMap = new Map();
  for (let i = 0; i < rawLeads.length; i++) {
    const root = uf.find(i);
    if (!groupsMap.has(root)) groupsMap.set(root, []);
    groupsMap.get(root).push({ idx: i, lead: rawLeads[i] });
  }

  const usedIds = new Set();
  const clusters = [];

  for (const members of groupsMap.values()) {
    members.sort(
      (a, b) =>
        (DOMAIN_RANK.get(a.lead.domain_id) ?? 99) - (DOMAIN_RANK.get(b.lead.domain_id) ?? 99) ||
        a.lead.topic.localeCompare(b.lead.topic)
    );

    const memberIndices = new Set(members.map((m) => m.idx));
    const originDomains = [...new Set(members.map((m) => m.lead.domain_id))].sort(
      (a, b) => (DOMAIN_RANK.get(a) ?? 99) - (DOMAIN_RANK.get(b) ?? 99)
    );

    const combinedRaw = members.map((m) => m.lead._raw_text).join(' | ');
    const combinedAscii = members.map((m) => m.lead._ascii_text).join(' | ');

    // Detect explicitly referenced domain IDs and src-* IDs
    const linkedDomains = new Set(originDomains);
    for (const dom of DOMAIN_ORDER) {
      if (combinedAscii.includes(dom)) linkedDomains.add(dom);
    }

    const linkedSourceIds = new Set();
    const srcMatches = combinedAscii.matchAll(/\b(src-[a-z0-9][a-z0-9-]*)\b/g);
    for (const m of srcMatches) {
      const canonicalSrcId = sourceIdAliasMap[m[1]] || m[1];
      linkedSourceIds.add(canonicalSrcId);
    }

    // Link canonical seed entities mentioned in the rabbit-hole cluster
    const linkedEntityIds = new Set();
    for (const em of entityMatchers) {
      for (const pat of em.matchers) {
        const hay = pat.caseSensitive ? combinedRaw : combinedAscii;
        if (pat.regex.test(hay)) {
          linkedEntityIds.add(em.canonical_id);
          for (const sd of em.seed_domains) linkedDomains.add(sd);
          break;
        }
      }
    }

    // Compute shared keywords connecting merged leads (or top distinctive keywords for singletons)
    const sharedKeywordsSet = new Set();
    for (const link of pairLinks) {
      if (memberIndices.has(link.i) && memberIndices.has(link.j)) {
        for (const kw of link.sharedTopic) sharedKeywordsSet.add(kw);
        for (const kw of link.sharedFull) sharedKeywordsSet.add(kw);
      }
    }
    const keywords =
      sharedKeywordsSet.size > 0
        ? [...sharedKeywordsSet].sort()
        : [...members[0].lead._topic_tokens].sort();

    // Pick representative primary topic (highest token richness among members)
    const primaryLead = [...members]
      .map((m) => m.lead)
      .sort(
        (a, b) =>
          b._topic_tokens.size - a._topic_tokens.size ||
          (DOMAIN_RANK.get(a.domain_id) ?? 99) - (DOMAIN_RANK.get(b.domain_id) ?? 99)
      )[0];

    let baseId = `rh-w1-${slugify(primaryLead.topic, 42)}`;
    if (!baseId || baseId === 'rh-w1-') baseId = `rh-w1-${members[0].idx + 1}`;
    let clusterId = baseId;
    let suffix = 2;
    while (usedIds.has(clusterId)) {
      clusterId = `${baseId}-${suffix++}`;
    }
    usedIds.add(clusterId);

    const linkedDomainsSorted = [...linkedDomains].sort(
      (a, b) => (DOMAIN_RANK.get(a) ?? 99) - (DOMAIN_RANK.get(b) ?? 99)
    );
    const linkedEntitiesSorted = [...linkedEntityIds].sort();
    const linkedSourcesSorted = [...linkedSourceIds].sort();

    // Deterministic cross-domain connectivity score:
    // heavily weights distinct linked domains + merged origin domains + linked entities + shared keywords
    const connectivityScore =
      linkedDomainsSorted.length * 10 +
      originDomains.length * 8 +
      (members.length > 1 ? members.length * 4 : 0) +
      Math.min(linkedEntitiesSorted.length, 15) * 2 +
      Math.min(sharedKeywordsSet.size, 10);

    const mergedNextSources = dedupeStringsPreserveOrder(
      members.map((m) => m.lead.suggested_next_sources)
    );

    const alternateTopics = members
      .map((m) => m.lead.topic)
      .filter((t) => t !== primaryLead.topic);

    clusters.push({
      id: clusterId,
      topic: primaryLead.topic,
      ...(alternateTopics.length > 0 ? { alternate_topics: alternateTopics } : {}),
      origin_domains: originDomains,
      linked_domains: linkedDomainsSorted,
      linked_entity_ids: linkedEntitiesSorted,
      linked_source_ids: linkedSourcesSorted,
      shared_keywords: keywords.slice(0, 20),
      why_interesting:
        members.length === 1
          ? primaryLead.why_interesting
          : members
              .map((m) => `[${m.lead.domain_id}] ${m.lead.why_interesting}`)
              .join(' '),
      suggested_next_sources: mergedNextSources,
      member_lead_count: members.length,
      connectivity_score: connectivityScore,
      member_leads: members.map((m) => ({
        original_ref: m.lead.original_ref,
        domain_id: m.lead.domain_id,
        topic: m.lead.topic,
        why_interesting: m.lead.why_interesting,
        suggested_next_sources: m.lead.suggested_next_sources,
      })),
    });
  }

  // Rank by cross-domain connectivity
  clusters.sort(
    (a, b) =>
      b.connectivity_score - a.connectivity_score ||
      b.linked_domains.length - a.linked_domains.length ||
      b.origin_domains.length - a.origin_domains.length ||
      b.linked_entity_ids.length - a.linked_entity_ids.length ||
      a.id.localeCompare(b.id)
  );

  const byOriginDomain = Object.fromEntries(
    DOMAIN_ORDER.map((d) => [d, { raw_leads: 0, clusters_originating: 0, clusters_linked: 0 }])
  );
  for (const rl of rawLeads) byOriginDomain[rl.domain_id].raw_leads++;
  for (const c of clusters) {
    for (const od of c.origin_domains) byOriginDomain[od].clusters_originating++;
    for (const ld of c.linked_domains) byOriginDomain[ld].clusters_linked++;
  }

  return {
    schema_version: '1.0.0',
    wave: 1,
    stats: {
      raw_lead_count: rawLeads.length,
      grouped_cluster_count: clusters.length,
      merged_leads_count: rawLeads.length - clusters.length,
      multi_origin_clusters_count: clusters.filter((c) => c.origin_domains.length >= 2).length,
      clusters_linking_3plus_domains: clusters.filter((c) => c.linked_domains.length >= 3).length,
      clusters_linking_5plus_domains: clusters.filter((c) => c.linked_domains.length >= 5).length,
      by_domain: byOriginDomain,
    },
    rabbit_holes: clusters,
  };
}

// ---------------------------------------------------------------------------
// Step 5: 5-Level Topic Hierarchy Tree
// ---------------------------------------------------------------------------

function buildTopicHierarchy(catalogs, masterCatalog, entitySeedGraph, rabbitHoles) {
  // Map canonical_id -> source
  const sourceById = new Map(masterCatalog.sources.map((s) => [s.canonical_id, s]));

  // Map canonical source_id -> entities referencing it as primary_source or mention
  const primaryEntitiesBySource = new Map();
  for (const ent of entitySeedGraph.entities) {
    for (const sid of ent.primary_sources) {
      if (!primaryEntitiesBySource.has(sid)) primaryEntitiesBySource.set(sid, new Set());
      primaryEntitiesBySource.get(sid).add(ent.canonical_id);
    }
  }

  // Core question coverage matrix across all 8 domains (deduplicated canonical primary + secondary)
  const matrixPrimary = {};
  const matrixAll = {};
  const totalsPrimary = Object.fromEntries(CORE_QUESTIONS.map((q) => [q, 0]));
  const totalsAll = Object.fromEntries(CORE_QUESTIONS.map((q) => [q, 0]));

  for (const d of DOMAIN_ORDER) {
    matrixPrimary[d] = Object.fromEntries(CORE_QUESTIONS.map((q) => [q, 0]));
    matrixAll[d] = Object.fromEntries(CORE_QUESTIONS.map((q) => [q, 0]));
  }

  for (const src of masterCatalog.sources) {
    for (const q of src.core_questions) {
      matrixPrimary[src.domain_id][q]++;
      totalsPrimary[q]++;
      matrixAll[src.domain_id][q]++;
      totalsAll[q]++;
      for (const sd of src.secondary_domains) {
        matrixAll[sd][q]++;
      }
    }
  }

  const domainTree = catalogs.map((cat) => {
    const domId = cat.domain_id;
    const primarySourcesInDom = masterCatalog.sources.filter((s) => s.domain_id === domId);
    const secondarySourcesInDom = masterCatalog.sources.filter((s) =>
      s.secondary_domains.includes(domId)
    );
    const sTierAnchorsDom = primarySourcesInDom
      .filter((s) => s.priority_tier === 'S')
      .map((s) => s.canonical_id);

    const domSeedEntities = entitySeedGraph.entities.filter((e) =>
      e.seed_domains.includes(domId)
    );
    const domMentionedEntities = entitySeedGraph.entities.filter((e) =>
      e.domains.includes(domId)
    );
    const domRabbitHoles = rabbitHoles.rabbit_holes.filter((rh) =>
      rh.linked_domains.includes(domId)
    );
    const domOriginRabbitHoles = rabbitHoles.rabbit_holes.filter((rh) =>
      rh.origin_domains.includes(domId)
    );

    // L2 subjects
    const level2Nodes = cat.level2_subjects.map((subj) => {
      const rawInSubj = cat.sources.filter((s) => s.level2_subject_id === subj.id);
      const canonicalIdsInSubj = [
        ...new Set(
          rawInSubj.map((s) => masterCatalog.source_id_alias_map[s.id] || s.id)
        ),
      ].sort();
      const canonicalObjsInSubj = canonicalIdsInSubj
        .map((id) => sourceById.get(id))
        .filter(Boolean);

      const tierCounts = { S: 0, A: 0, B: 0, C: 0 };
      const qCoverage = Object.fromEntries(CORE_QUESTIONS.map((q) => [q, 0]));
      for (const s of canonicalObjsInSubj) {
        tierCounts[s.priority_tier]++;
        for (const q of s.core_questions) qCoverage[q]++;
      }

      const sTierAnchors = canonicalObjsInSubj
        .filter((s) => s.priority_tier === 'S')
        .map((s) => s.canonical_id);

      // L4: Linked canonical entities for this L2 subject
      const linkedEntitySet = new Set();
      for (const cid of canonicalIdsInSubj) {
        const ents = primaryEntitiesBySource.get(cid);
        if (ents) {
          for (const eid of ents) linkedEntitySet.add(eid);
        }
      }
      const linkedEntityIds = [...linkedEntitySet].sort();

      // L5: Linked rabbit holes (sharing any linked entity or linked source in this subject)
      const linkedRhSet = new Set();
      const cidSet = new Set(canonicalIdsInSubj);
      for (const rh of domRabbitHoles) {
        const sharesSource = rh.linked_source_ids.some((sid) => cidSet.has(sid));
        const sharesEntity = rh.linked_entity_ids.some((eid) => linkedEntitySet.has(eid));
        if (sharesSource || sharesEntity) {
          linkedRhSet.add(rh.id);
        }
      }
      const linkedRhIds = [...linkedRhSet].sort();

      return {
        level: 'L2',
        id: subj.id,
        name: subj.name,
        description: subj.description,
        core_questions_addressed: subj.core_questions_addressed,
        l3_sources: {
          raw_count: rawInSubj.length,
          canonical_count: canonicalObjsInSubj.length,
          verified_url_count: canonicalObjsInSubj.filter((s) => s.url && s.url_verified).length,
          tier_counts: tierCounts,
          s_tier_anchor_ids: sTierAnchors,
          source_ids: canonicalIdsInSubj,
        },
        l4_entities: {
          linked_entity_count: linkedEntityIds.length,
          linked_entity_ids: linkedEntityIds,
        },
        l5_rabbit_holes: {
          linked_rabbit_hole_count: linkedRhIds.length,
          linked_rabbit_hole_ids: linkedRhIds,
          core_question_coverage: qCoverage,
        },
      };
    });

    return {
      level: 'L1',
      domain_id: domId,
      domain_name: cat.domain_name,
      l2_subject_count: level2Nodes.length,
      l3_sources: {
        raw_count: cat.sources.length,
        canonical_primary_count: primarySourcesInDom.length,
        secondary_linked_count: secondarySourcesInDom.length,
        verified_url_count: primarySourcesInDom.filter((s) => s.url && s.url_verified).length,
        tier_counts: masterCatalog.stats.by_domain[domId].tier_counts_deduplicated,
        s_tier_anchor_count: sTierAnchorsDom.length,
        s_tier_anchor_ids: sTierAnchorsDom,
      },
      l4_entities: {
        raw_seed_entity_count: cat.seed_entities.length,
        canonical_seed_entity_count: domSeedEntities.length,
        total_domain_mentioned_entities: domMentionedEntities.length,
        top_entity_ids: domSeedEntities.slice(0, 10).map((e) => e.canonical_id),
      },
      l5_rabbit_holes: {
        raw_lead_count: cat.rabbit_hole_leads.length,
        origin_cluster_count: domOriginRabbitHoles.length,
        linked_cluster_count: domRabbitHoles.length,
        core_question_coverage_primary: matrixPrimary[domId],
        core_question_coverage_with_secondary: matrixAll[domId],
      },
      level2_subjects: level2Nodes,
    };
  });

  const totalL2Subjects = domainTree.reduce((acc, d) => acc + d.l2_subject_count, 0);

  return {
    schema_version: '1.0.0',
    wave: 1,
    framework_levels: {
      L1: `${domainTree.length} Orthogonal Macro-Domains`,
      L2: `${totalL2Subjects} Subject Areas & Traditions`,
      L3: 'Deduplicated Primary Sources & S-Tier Anchors',
      L4: 'Canonical Seed Entities & Cross-Domain Mentions',
      L5: 'Grouped Recursive Rabbit-Hole Leads & 9 Core Question Coverage Matrix',
    },
    totals: {
      l1_domains: domainTree.length,
      l2_subjects: totalL2Subjects,
      l3_raw_sources: masterCatalog.stats.raw_source_count,
      l3_deduplicated_sources: masterCatalog.stats.deduplicated_source_count,
      l3_s_tier_anchors: masterCatalog.stats.by_priority_tier.S.deduplicated,
      l4_raw_entities: entitySeedGraph.stats.raw_entity_count,
      l4_deduplicated_entities: entitySeedGraph.stats.deduplicated_entity_count,
      l5_raw_rabbit_holes: rabbitHoles.stats.raw_lead_count,
      l5_grouped_rabbit_holes: rabbitHoles.stats.grouped_cluster_count,
    },
    core_question_coverage_matrix: {
      core_questions: CORE_QUESTIONS,
      by_domain_primary: matrixPrimary,
      by_domain_including_secondary: matrixAll,
      totals_primary: totalsPrimary,
    },
    domains: domainTree,
  };
}

// ---------------------------------------------------------------------------
// Main Execution
// ---------------------------------------------------------------------------

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

// ---------------------------------------------------------------------------
// Round 6: Exploratory Topics & Beings Directory consolidation
// ---------------------------------------------------------------------------
// Merges data/explorations/batch-*.json -> data/explorations/exploratory-topics.json
// and data/beings/part-*.json -> data/beings/beings-directory.json, resolving
// every src-*/ent-* reference to its canonical ID via the freshly built
// master-catalog source_id_alias_map / entity-seed-graph entity_id_alias_map.

const EXPLORATIONS_DIR = path.join(ROOT_DIR, 'data', 'explorations');
const BEINGS_DIR = path.join(ROOT_DIR, 'data', 'beings');
const BEINGS_PARTS = [
  { file: 'part-1-channeled.json', sections: [['entries', 'channeled_beings']] },
  { file: 'part-2-masters-angels.json', sections: [['entries', 'ascended_masters_angels']] },
  { file: 'part-3-nhi-civs.json', sections: [['entries', 'nhi_species_civilizations']] },
  {
    file: 'part-4-people-sessions.json',
    sections: [
      ['people', 'people'],
      ['landmark_sessions', 'landmark_sessions'],
    ],
  },
];

function maxMtimeIso(paths) {
  let max = 0;
  for (const p of paths) max = Math.max(max, fs.statSync(p).mtimeMs);
  return new Date(Math.floor(max / 1000) * 1000).toISOString();
}

function makeIdResolver(masterCatalog, entitySeedGraph) {
  const srcAlias = masterCatalog.source_id_alias_map || {};
  const entAlias = entitySeedGraph.entity_id_alias_map || {};
  const srcCanon = new Set(masterCatalog.sources.map((s) => s.id));
  const entCanon = new Set(entitySeedGraph.entities.map((e) => e.id));
  const stats = { source_aliases_resolved: 0, entity_aliases_resolved: 0 };
  const errors = [];
  const src = (id, ctx) => {
    const c = srcAlias[id] || (srcCanon.has(id) ? id : null);
    if (!c) {
      errors.push(`${ctx}: unknown source_id ${id}`);
      return id;
    }
    if (c !== id) stats.source_aliases_resolved++;
    return c;
  };
  const ent = (id, ctx) => {
    if (id === null || id === undefined) return null;
    const c = entAlias[id] || (entCanon.has(id) ? id : null);
    if (!c) {
      errors.push(`${ctx}: unknown entity_id ${id}`);
      return id;
    }
    if (c !== id) stats.entity_aliases_resolved++;
    return c;
  };
  const uniq = (arr) => [...new Set(arr)];
  return { src, ent, uniq, stats, errors };
}

function countBy(arr, fn) {
  const out = {};
  for (const x of arr) {
    const k = fn(x) ?? 'unspecified';
    out[k] = (out[k] || 0) + 1;
  }
  return Object.fromEntries(Object.entries(out).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));
}

function buildExploratoryTopics(masterCatalog, entitySeedGraph) {
  const files = fs
    .readdirSync(EXPLORATIONS_DIR)
    .filter((f) => /^batch-\d+\.json$/.test(f))
    .sort();
  const paths = files.map((f) => path.join(EXPLORATIONS_DIR, f));
  const R = makeIdResolver(masterCatalog, entitySeedGraph);
  const topics = [];
  const batches = [];
  for (const p of paths) {
    const batch = JSON.parse(fs.readFileSync(p, 'utf8'));
    batches.push({ batch_id: batch.batch_id, category: batch.category, topic_count: batch.topics.length });
    for (const t of batch.topics) {
      const ctx = t.id;
      topics.push({
        ...t,
        batch_id: batch.batch_id,
        who_said_what: t.who_said_what.map((w) => ({
          ...w,
          source_id: w.source_id ? R.src(w.source_id, ctx) : null,
        })),
        linked_domains: [...new Set(t.linked_domains)].sort(
          (a, b) => (DOMAIN_RANK.get(a) ?? 99) - (DOMAIN_RANK.get(b) ?? 99)
        ),
        linked_entity_ids: R.uniq(t.linked_entity_ids.map((id) => R.ent(id, ctx))),
        cited_source_ids: R.uniq(t.cited_source_ids.map((id) => R.src(id, ctx))),
      });
    }
  }
  topics.sort((a, b) => a.number - b.number);
  const ids = new Set();
  for (const t of topics) {
    if (ids.has(t.id)) R.errors.push(`duplicate exploratory topic id ${t.id}`);
    ids.add(t.id);
    for (const d of t.linked_domains) {
      if (!DOMAIN_RANK.has(d)) R.errors.push(`${t.id}: unknown linked domain ${d}`);
    }
  }
  if (R.errors.length) throw new Error(`Exploratory topic merge errors:\n  ${R.errors.join('\n  ')}`);

  const categories = [...new Set(topics.map((t) => t.category))];
  return {
    generated_at: maxMtimeIso(paths),
    stats: {
      topic_count: topics.length,
      batch_count: batches.length,
      category_count: categories.length,
      by_category: countBy(topics, (t) => t.category),
      voice_count: topics.reduce((n, t) => n + t.who_said_what.length, 0),
      unique_cited_source_count: new Set(topics.flatMap((t) => t.cited_source_ids)).size,
      unique_linked_entity_count: new Set(topics.flatMap((t) => t.linked_entity_ids)).size,
      by_linked_domain: countBy(topics.flatMap((t) => t.linked_domains), (d) => d),
      ...R.stats,
    },
    categories,
    batches,
    topics,
  };
}

function buildBeingsDirectory(masterCatalog, entitySeedGraph) {
  const R = makeIdResolver(masterCatalog, entitySeedGraph);
  const out = {
    channeled_beings: [],
    ascended_masters_angels: [],
    nhi_species_civilizations: [],
    people: [],
    landmark_sessions: [],
  };
  const paths = [];
  for (const part of BEINGS_PARTS) {
    const p = path.join(BEINGS_DIR, part.file);
    paths.push(p);
    const data = JSON.parse(fs.readFileSync(p, 'utf8'));
    for (const [inKey, outKey] of part.sections) {
      for (const r of data[inKey] || []) {
        const rec = { ...r, source_ids: R.uniq((r.source_ids || []).map((id) => R.src(id, r.id))) };
        if ('entity_id' in r) rec.entity_id = R.ent(r.entity_id, r.id);
        if (rec.domain_id && !DOMAIN_RANK.has(rec.domain_id)) R.errors.push(`${r.id}: unknown domain ${rec.domain_id}`);
        if (rec.primary_domain && !DOMAIN_RANK.has(rec.primary_domain)) {
          R.errors.push(`${r.id}: unknown primary_domain ${rec.primary_domain}`);
        }
        out[outKey].push(rec);
      }
    }
  }
  const all = Object.values(out).flat();
  const ids = new Set();
  for (const r of all) {
    if (ids.has(r.id)) R.errors.push(`duplicate beings record id ${r.id}`);
    ids.add(r.id);
  }
  if (R.errors.length) throw new Error(`Beings directory merge errors:\n  ${R.errors.join('\n  ')}`);

  return {
    generated_at: maxMtimeIso(paths),
    stats: {
      total_records: all.length,
      channeled_beings: out.channeled_beings.length,
      ascended_masters_angels: out.ascended_masters_angels.length,
      nhi_species_civilizations: out.nhi_species_civilizations.length,
      people: out.people.length,
      landmark_sessions: out.landmark_sessions.length,
      records_with_entity_link: all.filter((r) => r.entity_id).length,
      unique_source_count: new Set(all.flatMap((r) => r.source_ids)).size,
      unique_entity_count: new Set(all.map((r) => r.entity_id).filter(Boolean)).size,
      by_category: {
        channeled_beings: countBy(out.channeled_beings, (r) => r.category),
        ascended_masters_angels: countBy(out.ascended_masters_angels, (r) => r.category),
        nhi_species_civilizations: countBy(out.nhi_species_civilizations, (r) => r.category),
      },
      people_by_role: countBy(out.people, (r) => r.role),
      sessions_by_type: countBy(out.landmark_sessions, (r) => r.session_type),
      ...R.stats,
    },
    ...out,
  };
}

function main() {
  const catalogs = loadCatalogs();
  fs.mkdirSync(INDEX_DIR, { recursive: true });

  const { masterCatalog, sourceIdAliasMap } = buildMasterCatalog(catalogs);
  const { entitySeedGraph } = buildEntitySeedGraph(catalogs, masterCatalog, sourceIdAliasMap);
  const rabbitHoles = buildRabbitHoles(catalogs, entitySeedGraph, sourceIdAliasMap);
  const topicHierarchy = buildTopicHierarchy(catalogs, masterCatalog, entitySeedGraph, rabbitHoles);

  const outMaster = path.join(INDEX_DIR, 'master-catalog.json');
  const outEntities = path.join(INDEX_DIR, 'entity-seed-graph.json');
  const outHierarchy = path.join(INDEX_DIR, 'topic-hierarchy.json');
  const outRabbitHoles = path.join(INDEX_DIR, 'rabbit-holes.json');

  writeJson(outMaster, masterCatalog);
  writeJson(outEntities, entitySeedGraph);
  writeJson(outHierarchy, topicHierarchy);
  writeJson(outRabbitHoles, rabbitHoles);

  const outExplorations = path.join(EXPLORATIONS_DIR, 'exploratory-topics.json');
  const outBeings = path.join(BEINGS_DIR, 'beings-directory.json');
  const exploratoryTopics = buildExploratoryTopics(masterCatalog, entitySeedGraph);
  const beingsDirectory = buildBeingsDirectory(masterCatalog, entitySeedGraph);
  writeJson(outExplorations, exploratoryTopics);
  writeJson(outBeings, beingsDirectory);

  console.log('[build:index] Wave 1 Master Index compiled successfully:');
  console.log(
    `  Sources:       ${masterCatalog.stats.raw_source_count} raw -> ${masterCatalog.stats.deduplicated_source_count} unique (${masterCatalog.stats.merges_count} merged across ${masterCatalog.stats.merged_groups_count} groups)`
  );
  console.log(
    `  Seed Entities: ${entitySeedGraph.stats.raw_entity_count} raw -> ${entitySeedGraph.stats.deduplicated_entity_count} unique (${entitySeedGraph.stats.merges_count} merged across ${entitySeedGraph.stats.merged_groups_count} groups)`
  );
  console.log(
    `  Hierarchy:     ${topicHierarchy.totals.l1_domains} L1 domains, ${topicHierarchy.totals.l2_subjects} L2 subjects, ${topicHierarchy.totals.l3_s_tier_anchors} S-tier anchors`
  );
  console.log(
    `  Rabbit Holes:  ${rabbitHoles.stats.raw_lead_count} raw leads -> ${rabbitHoles.stats.grouped_cluster_count} clusters (${rabbitHoles.stats.merged_leads_count} merged, ${rabbitHoles.stats.multi_origin_clusters_count} multi-origin)`
  );
  console.log(
    `  Verified URLs: ${masterCatalog.stats.verified_urls_raw} raw -> ${masterCatalog.stats.verified_urls_deduplicated} unique`
  );
  console.log(
    `  Explorations:  ${exploratoryTopics.stats.topic_count} topics from ${exploratoryTopics.stats.batch_count} batches (${exploratoryTopics.stats.source_aliases_resolved} src / ${exploratoryTopics.stats.entity_aliases_resolved} ent aliases resolved)`
  );
  const bs = beingsDirectory.stats;
  console.log(
    `  Beings Dir:    ${bs.total_records} records (${bs.channeled_beings} channeled, ${bs.ascended_masters_angels} masters/angels, ${bs.nhi_species_civilizations} NHI/civs, ${bs.people} people, ${bs.landmark_sessions} sessions; ${bs.source_aliases_resolved} src / ${bs.entity_aliases_resolved} ent aliases resolved)`
  );
  console.log('  Written files:');
  for (const p of [outMaster, outEntities, outHierarchy, outRabbitHoles, outExplorations, outBeings]) {
    console.log(`    - ${path.relative(ROOT_DIR, p)}`);
  }
}

main();
