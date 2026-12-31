// preserve native getItem so we can read clean storage internally
const _rawStorageGetItem = Storage.prototype.getItem;
const _hasOwn = Object.prototype.hasOwnProperty;

// cache virtualized "unlockedAch" JSON
let _cachedAchRaw = null;
let _cachedAchActiveMod = null;
let _cachedAchVirtualJson = null;

// intercept localStorage.getItem("unlockedAch") so mods reading raw JSON can get flat keys
Storage.prototype.getItem = function (key) {
  const rawData = _rawStorageGetItem.apply(this, arguments);

  if (key !== "unlockedAch" || !rawData) {
    return rawData;
  }

  const activeMod =
    (typeof getCurrentModName === "function" ? getCurrentModName() : null) ||
    window.modBeingPlayed ||
    "";

  if (rawData === _cachedAchRaw && activeMod === _cachedAchActiveMod && _cachedAchVirtualJson !== null) {
    return _cachedAchVirtualJson;
  }

  try {
    const parsed = JSON.parse(rawData);
    const virtualPayload = { ...parsed };

    // map all namespaced achievements to flat names: "Mod:Ach" -> "Ach"
    for (const k of Object.keys(parsed)) {
      const colonIdx = k.indexOf(":");
      if (colonIdx !== -1) {
        const flatName = k.slice(colonIdx + 1);
        if (!_hasOwn.call(virtualPayload, flatName) || !virtualPayload[flatName]) {
          virtualPayload[flatName] = parsed[k];
        }
      }
    }

    // active mod takes priority so shared achievement names never collide
    if (activeMod) {
      const activePrefix = `${activeMod}:`;
      for (const k of Object.keys(parsed)) {
        if (k.startsWith(activePrefix)) {
          virtualPayload[k.slice(activePrefix.length)] = parsed[k];
        }
      }
    }

    const serialized = JSON.stringify(virtualPayload);
    _cachedAchRaw = rawData;
    _cachedAchActiveMod = activeMod;
    _cachedAchVirtualJson = serialized;
    return serialized;
  } catch (e) {
    return rawData;
  }
};

// achievement storage & state
let unlockedAch = {};
let lastSyncedUnlockedAchRaw = null;
let unlockedAchFlatIndex = null;

try {
  const storedAch = _rawStorageGetItem.call(localStorage, "unlockedAch");
  lastSyncedUnlockedAchRaw = storedAch;
  unlockedAch = storedAch ? JSON.parse(storedAch) : {};
} catch (e) {
  console.error("Error while loading achievements:", e);
  lastSyncedUnlockedAchRaw = null;
  unlockedAch = {};
}

function invalidateUnlockedAchIndex() {
  unlockedAchFlatIndex = null;
}

function indexUnlockedAchKey(key) {
  if (!unlockedAchFlatIndex || typeof key !== "string") return;
  const colonIdx = key.indexOf(":");
  if (colonIdx !== -1) {
    const flatName = key.slice(colonIdx + 1);
    if (!unlockedAchFlatIndex.has(flatName)) {
      unlockedAchFlatIndex.set(flatName, key);
    }
  }
}

function getUnlockedAchFlatIndex(obj) {
  if (obj === unlockedAch && unlockedAchFlatIndex) {
    return unlockedAchFlatIndex;
  }

  const index = new Map();
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const colonIdx = key.indexOf(":");
    if (colonIdx !== -1) {
      const flatName = key.slice(colonIdx + 1);
      if (!index.has(flatName)) {
        index.set(flatName, key);
      }
    }
  }

  if (obj === unlockedAch) {
    unlockedAchFlatIndex = index;
  }
  return index;
}

function persistUnlockedAch() {
  try {
    const serialized = JSON.stringify(unlockedAch);
    localStorage.setItem("unlockedAch", serialized);
    lastSyncedUnlockedAchRaw = serialized;
  } catch (e) {
    console.error("Error while saving achievements:", e);
  }
}

function syncUnlockedAchFromStorage() {
  try {
    const stored = _rawStorageGetItem.call(localStorage, "unlockedAch");
    if (stored === lastSyncedUnlockedAchRaw) {
      return false;
    }
    lastSyncedUnlockedAchRaw = stored;
    unlockedAch = stored ? JSON.parse(stored) : {};
    invalidateUnlockedAchIndex();
    window.unlockedAch = createUnlockedAchProxy(unlockedAch);
    modCompletionCache = null;
    lastCacheUpdate = 0;
    return true;
  } catch (e) {
    console.error("Error while syncing achievements:", e);
    return false;
  }
}

// mainly for combo mods (see 1974NY and 1974KS), but allows
// them to look up for flat ach names anyway
function createUnlockedAchProxy(target) {
  return new Proxy(target, {
    get(obj, prop) {
      if (typeof prop !== "string") return obj[prop];
      if (obj[prop] !== undefined) return obj[prop];

      const activeMod =
        (typeof getCurrentModName === "function" ? getCurrentModName() : null) ||
        window.modBeingPlayed;

      // check current mod first to avoid cross-mod name collisions
      if (activeMod && _hasOwn.call(obj, `${activeMod}:${prop}`)) {
        return obj[`${activeMod}:${prop}`];
      }

      const flatIndex = getUnlockedAchFlatIndex(obj);
      const matchedKey = flatIndex.get(prop);
      if (matchedKey !== undefined && _hasOwn.call(obj, matchedKey)) {
        return obj[matchedKey];
      }
      return undefined;
    },
    set(obj, prop, value) {
      obj[prop] = value;
      if (obj === unlockedAch) {
        indexUnlockedAchKey(prop);
      }
      return true;
    },
    deleteProperty(obj, prop) {
      const deleted = delete obj[prop];
      if (deleted && obj === unlockedAch && typeof prop === "string" && prop.includes(":")) {
        invalidateUnlockedAchIndex();
      }
      return deleted;
    },
  });
}
window.unlockedAch = createUnlockedAchProxy(unlockedAch);

if (typeof window.addEventListener === "function") {
  window.addEventListener("storage", (e) => {
    if (e.key === "unlockedAch" || e.key === null) {
      syncUnlockedAchFromStorage();
      if (isAchWindowVisible()) {
        addAllAchievements();
      } else {
        achNeedsRenderOnOpen = true;
      }
    }
  });
}

let currentAchPage = 1;
const achievementsPerPage = 5;
let totalAchPages = 1;

let achSortMethod = "default"; // default, percentComplete, mostAch, leastAch
let showOnlyFavoriteMods = false;
let showAllModsLegacyAch = false;
try {
  const legacyViewAch = localStorage.getItem("showAllModsLegacyAch");
  if (legacyViewAch !== null) {
    showAllModsLegacyAch = legacyViewAch === "true";
  }
} catch (e) {
  showAllModsLegacyAch = false;
}

let isAchUIInitialized = false;
let pinnedAchMods = new Set();
let achievementMetadataLoadPromise = null;
let currentViewLoadToken = 0;
let isWaitingForCurrentViewMetadata = false;
let achNeedsRenderOnOpen = false;
const METADATA_FETCH_CONCURRENCY = 16;
const modNameCollator = typeof Intl !== "undefined" ? new Intl.Collator() : null;

function compareModNames(a, b) {
  return modNameCollator ? modNameCollator.compare(a, b) : a.localeCompare(b);
}

function isAchWindowVisible() {
  return !achWindow || achWindow.style.display !== "none";
}

try {
  const storedPinned = localStorage.getItem("pinnedAchMods");
  pinnedAchMods = new Set(storedPinned ? storedPinned.split(",").filter(Boolean) : []);
} catch (e) {
  console.error("Error while loading pinned achievements:", e);
  pinnedAchMods = new Set();
}

function getFavoriteMods() {
  try {
    if (
      window.favoriteMods &&
      window.favoriteMods instanceof Set &&
      window.favoriteMods.size > 0
    ) {
      return window.favoriteMods;
    } else {
      const favModsString = localStorage.getItem("favoriteMods");
      if (favModsString) {
        return new Set(favModsString.split(",").filter(Boolean));
      }
    }
  } catch (e) {
    console.error("Error while loading favorite mods:", e);
  }
  return new Set();
}

// some mods are combined together, but use only one mod link (e.g. 2024 with 2024 DSA)
// ensure that when a user favorites one, the linked counterpart is treated as favorite as well
function expandFavoriteSet(favSet) {
  if (!favSet || !(favSet instanceof Set)) return new Set();

  const expanded = new Set(favSet);
  const linkedPairs = [["2024", "2024 Divided States"]];

  for (let i = 0; i < linkedPairs.length; i++) {
    const [a, b] = linkedPairs[i];
    if (expanded.has(a) && !expanded.has(b)) expanded.add(b);
    if (expanded.has(b) && !expanded.has(a)) expanded.add(a);
  }

  return expanded;
}

let achievementsCache = null;
let modCompletionCache = null;
let lastCacheUpdate = 0;
let lastCacheFavsKey = "";
let legacyMigrationBatchDepth = 0;
let hasPendingLegacyMigrationSave = false;
const CACHE_TTL = 5000; // 5 seconds

function beginLegacyMigrationBatch() {
  legacyMigrationBatchDepth++;
}

function endLegacyMigrationBatch() {
  if (legacyMigrationBatchDepth > 0) {
    legacyMigrationBatchDepth--;
  }
  if (legacyMigrationBatchDepth === 0 && hasPendingLegacyMigrationSave) {
    hasPendingLegacyMigrationSave = false;
    persistUnlockedAch();
  }
}

function migrateLegacyAchievement(modName, achName, achData, legacy, removeLegacy = true) {
  const namespacedKey = `${modName}:${achName}`;
  if (!modName || !legacy || _hasOwn.call(unlockedAch, namespacedKey) && unlockedAch[namespacedKey] != null) {
    return;
  }

  unlockedAch[namespacedKey] = {
    ...(legacy === true ? achData : legacy),
    modName,
    achName,
  };
  indexUnlockedAchKey(namespacedKey);
  if (removeLegacy) {
    delete unlockedAch[achName];
  }

  if (legacyMigrationBatchDepth > 0) {
    hasPendingLegacyMigrationSave = true;
    return;
  }

  persistUnlockedAch();
}

function prepareLegacyAchievementStorage(modName) {
  if (!modName || typeof allAch !== "object" || allAch === null) return;

  const currentAchievements = allAch[modName];
  if (!currentAchievements) return;

  const modAchKeys = Object.keys(currentAchievements);
  const candidates = [];
  for (let i = 0; i < modAchKeys.length; i++) {
    const achName = modAchKeys[i];
    if (!_hasOwn.call(unlockedAch, achName) || unlockedAch[achName] == null) continue;
    const namespacedKey = `${modName}:${achName}`;
    if (_hasOwn.call(unlockedAch, namespacedKey) && unlockedAch[namespacedKey] != null) continue;
    candidates.push(achName);
  }

  if (candidates.length === 0) return;

  const ownersOutsideCurrent = new Set();
  const currentPrefix = `${modName}:`;
  const unlockedKeys = Object.keys(unlockedAch);
  for (let i = 0; i < unlockedKeys.length; i++) {
    const key = unlockedKeys[i];
    const colonIdx = key.indexOf(":");
    if (colonIdx !== -1 && !key.startsWith(currentPrefix)) {
      ownersOutsideCurrent.add(key.slice(colonIdx + 1));
    }
  }

  let changed = false;
  for (let i = 0; i < candidates.length; i++) {
    const achName = candidates[i];
    const legacy = unlockedAch[achName];

    if (legacy?.modName && legacy.modName !== modName) {
      delete unlockedAch[achName];
      changed = true;
      continue;
    }

    if (ownersOutsideCurrent.has(achName)) {
      delete unlockedAch[achName];
      changed = true;
    }
  }

  if (changed) {
    persistUnlockedAch();
  }
}

function areAllKnownModsLoaded() {
  if (typeof originalModsData === "undefined" || !Array.isArray(originalModsData)) {
    return true;
  }
  const loaded = getLoadedMetadataSet();
  const known = getKnownAchievementModNames();
  for (let i = 0; i < known.length; i++) {
    if (!loaded.has(known[i])) return false;
  }
  return true;
}

// checks whether an achievement is unlocked specifically for a given mod
function isAchievementUnlocked(modName, achName, achData = null) {
  if (!unlockedAch) return false;

  // check namespaced composite key: "modName:achName"
  if (modName) {
    const namespacedKey = `${modName}:${achName}`;
    if (_hasOwn.call(unlockedAch, namespacedKey) && unlockedAch[namespacedKey] != null) {
      return true;
    }
  }

  // check legacy flat key: "achName"
  if (!_hasOwn.call(unlockedAch, achName)) return false;
  const legacy = unlockedAch[achName];
  if (legacy != null) {
    // if explicit modName metadata exists on the saved object
    if (legacy.modName) {
      if (legacy.modName === modName) {
        migrateLegacyAchievement(modName, achName, achData, legacy);
      }
      return legacy.modName === modName;
    }

    // disambiguate identical achievement names by matching description and image
    const currentData = achData || (modName && typeof allAch === "object" ? allAch?.[modName]?.[achName] : null);
    if (
      legacy === true &&
      modName &&
      window.modBeingPlayed === modName &&
      _hasOwn.call(window.campaignTrail_temp?.achievements || {}, achName)
    ) {
      migrateLegacyAchievement(modName, achName, currentData, legacy, areAllKnownModsLoaded());
      return true;
    }

    if (currentData && (legacy.description || legacy.image)) {
      const descMatch = !legacy.description || legacy.description === currentData.description;
      const imgMatch = !legacy.image || legacy.image === currentData.image;
      if (descMatch && imgMatch) {
        migrateLegacyAchievement(modName, achName, currentData, legacy);
        return true;
      }
      return false; // same achievement name, but belongs to another mod
    }

    if (modName && typeof allAch === "object" && allAch !== null) {
      let count = 0;
      let ownerMod = null;
      for (const m in allAch) {
        if (_hasOwn.call(allAch, m) && allAch[m]?.[achName]) {
          count++;
          ownerMod = m;
          if (count > 1) break;
        }
      }
      if (legacy === true && count > 1) {
        migrateLegacyAchievement(modName, achName, currentData, legacy, false);
        return true;
      }
      if (count === 1 && ownerMod === modName) {
        if (areAllKnownModsLoaded()) {
          migrateLegacyAchievement(modName, achName, currentData, legacy);
        }
        return true;
      }
      return false;
    }

    return true;
  }

  return false;
}

function isModFullyCompleted(modName) {
  if (!modName || typeof allAch !== "object" || !allAch || !allAch[modName]) {
    return false;
  }

  const modAchievements = allAch[modName];
  const keys = Object.keys(modAchievements);
  if (keys.length === 0) return false;

  return keys.every((achName) =>
    isAchievementUnlocked(modName, achName, modAchievements[achName])
  );
}
window.isModFullyCompleted = isModFullyCompleted;

function buildAchievementsCache() {
  if (achievementsCache) return achievementsCache;

  achievementsCache = new Map();
  if (typeof allAch === "object" && allAch !== null) {
    for (const mod in allAch) {
      const modObj = allAch[mod];
      if (modObj) {
        for (const a in modObj) {
          // store both namespaced and flat lookup keys
          achievementsCache.set(`${mod}:${a}`, { modName: mod, achData: modObj[a] });
          if (!achievementsCache.has(a)) {
            achievementsCache.set(a, { modName: mod, achData: modObj[a] });
          }
        }
      }
    }
  }
  return achievementsCache;
}

function findAchievement(name, targetModName = null) {
  const currentMod = targetModName || getCurrentModName();

  const activeAchievements = window.campaignTrail_temp?.achievements;
  if (activeAchievements && Object.prototype.hasOwnProperty.call(activeAchievements, name)) {
    return {
      modName: currentMod,
      ach: activeAchievements[name],
    };
  }

  // if mod is known, query directly from allAch
  if (currentMod && typeof allAch === "object" && allAch?.[currentMod]?.[name]) {
    return {
      modName: currentMod,
      ach: allAch[currentMod][name],
    };
  }

  // check cache
  const cache = buildAchievementsCache();
  if (currentMod && cache.has(`${currentMod}:${name}`)) {
    const entry = cache.get(`${currentMod}:${name}`);
    return { modName: entry.modName, ach: entry.achData };
  }

  if (cache.has(name)) {
    const entry = cache.get(name);
    return { modName: entry.modName, ach: entry.achData };
  }

  return { modName: null, ach: null };
}

function findAchievementByName(name, targetModName = null) {
  return findAchievement(name, targetModName).ach;
}

function unlockAchievement(name, targetModName = null) {
  const { modName, ach } = findAchievement(name, targetModName);

  if (ach == null) {
    console.log("There is no achievement with the name '" + name + "'");
    return;
  }

  if (typeof cheatsActive !== "undefined" && cheatsActive && ach.cannotBeCheated) {
    console.log(`Would unlock '${name}' but won't because cheating!`);
    return;
  }

  const alreadyUnlocked = isAchievementUnlocked(modName, name, ach);

  if (!alreadyUnlocked) {
    alert("ACHIEVEMENT UNLOCKED: " + name);
  }

  // save as "modName:achName"
  const unlockKey = modName ? `${modName}:${name}` : name;
  const achRecord = {
    ...ach,
    modName: modName,
    achName: name,
  };

  unlockedAch[unlockKey] = achRecord;
  indexUnlockedAchKey(unlockKey);

  persistUnlockedAch();
  window.unlockedAch = createUnlockedAchProxy(unlockedAch);

  // invalidate cache
  modCompletionCache = null;
  lastCacheUpdate = 0;

  if (isAchWindowVisible()) {
    addAllAchievements();
  } else {
    achNeedsRenderOnOpen = true;
  }
}

const achWindow = document.getElementById("achwindow");
const achButton = document.getElementById("achButton");
const achContent = document.getElementById("achcontent");

const IGNORED_ACHIEVEMENT_MODS = new Set(["other", "0000Random_Mod"]);

function getKnownAchievementModNames() {
  const officialMods = (typeof originalModsData !== "undefined" && Array.isArray(originalModsData))
    ? originalModsData
        .filter((entry) =>
          entry &&
          entry.value &&
          entry.visibility !== "off" &&
          !IGNORED_ACHIEVEMENT_MODS.has(entry.value)
        )
        .map((entry) => entry.value)
    : [];
  const customModNames = (typeof customMods !== "undefined" && customMods instanceof Set)
    ? Array.from(customMods).filter(Boolean)
    : [];

  return Array.from(new Set([...officialMods, ...customModNames]));
}

function getTargetModsForCurrentView() {
  const currentMod = getCurrentModName();

  if (!showAllModsLegacyAch && currentMod) {
    return Array.from(expandFavoriteSet(new Set([currentMod])));
  }

  if (showOnlyFavoriteMods) {
    const knownMods = new Set(getKnownAchievementModNames());
    const expandedFavs = expandFavoriteSet(getFavoriteMods());
    const targets = new Set([...expandedFavs, ...pinnedAchMods]);
    return Array.from(targets).filter((modName) => knownMods.has(modName));
  }

  return getKnownAchievementModNames();
}

function showAchievementLoadingState(message) {
  if (!contentContainerElement) return;

  contentContainerElement.innerHTML = `
    <p style="text-align:center;margin:20px 0;">${message}</p>
  `;
}

function getSharedInFlightMap() {
  if (!(window.inFlightModMetadata instanceof Map)) {
    window.inFlightModMetadata = new Map();
  }
  return window.inFlightModMetadata;
}

function getLoadedMetadataSet() {
  if (!(window.loadedMetadataMods instanceof Set)) {
    window.loadedMetadataMods = new Set();
  }
  return window.loadedMetadataMods;
}

async function runWithConcurrency(items, limit, worker) {
  if (items.length === 0) return;
  let nextIndex = 0;
  const workerCount = Math.min(Math.max(1, limit), items.length);
  const runners = Array.from({ length: workerCount }, async () => {
    while (nextIndex < items.length) {
      const idx = nextIndex++;
      await worker(items[idx]);
    }
  });
  await Promise.all(runners);
}

async function fetchAndExtractSingleModMetadata(modName) {
  const loadedMetadataMods = getLoadedMetadataSet();
  if (loadedMetadataMods.has(modName)) return;

  const inFlightMap = getSharedInFlightMap();
  const existingPromise = inFlightMap.get(modName);
  if (existingPromise) {
    try {
      const rawModText = await existingPromise;
      if (rawModText && !loadedMetadataMods.has(modName) && typeof extractModMetadata === "function") {
        extractModMetadata(rawModText, modName);
      }
    } catch (error) {
      console.error(`Failed while awaiting in-flight metadata for ${modName}:`, error);
    } finally {
      loadedMetadataMods.add(modName);
    }
    return;
  }

  const isCustom = typeof customMods !== "undefined" && customMods instanceof Set && customMods.has(modName);

  const loadPromise = (async () => {
    if (isCustom) {
      if (typeof getModFromDB === "function") {
        const modData = await getModFromDB(modName);
        return modData?.code1 || null;
      }
      return null;
    }

    const safeFileName = modName.replace(/:/g, " -");
    const res = await fetch(`../static/mods/${safeFileName}_init.js`);
    if (!res.ok) return null;
    return await res.text();
  })();

  inFlightMap.set(modName, loadPromise);

  try {
    const rawModText = await loadPromise;
    if (rawModText && !loadedMetadataMods.has(modName) && typeof extractModMetadata === "function") {
      extractModMetadata(rawModText, modName);
    }
  } catch (error) {
    console.error(`Failed to preload achievements metadata for ${modName}:`, error);
  } finally {
    inFlightMap.delete(modName);
    // always mark as loaded (even on failure or if empty) to prevent refetching
    loadedMetadataMods.add(modName);
  }
}

async function ensureAchievementMetadataLoaded(targetModNames = null, options = {}) {
  const { onProgress = null, concurrency = METADATA_FETCH_CONCURRENCY } = options;
  const loadedMetadataMods = getLoadedMetadataSet();
  const modNames = Array.isArray(targetModNames)
    ? Array.from(new Set(targetModNames.filter(Boolean)))
    : getKnownAchievementModNames();

  // filter based on whether we have examined the metadata at all
  const missingMods = modNames.filter((modName) => !loadedMetadataMods.has(modName));

  if (missingMods.length === 0) {
    return;
  }

  let completed = 0;
  const total = missingMods.length;
  if (typeof onProgress === "function") {
    onProgress(completed, total);
  }

  const runPromise = runWithConcurrency(missingMods, concurrency, async (modName) => {
    await fetchAndExtractSingleModMetadata(modName);
    completed++;
    if (typeof onProgress === "function") {
      onProgress(completed, total);
    }
  });

  achievementMetadataLoadPromise = runPromise;
  try {
    await runPromise;
    achievementsCache = null;
    modCompletionCache = null;
    lastCacheUpdate = 0;
  } finally {
    if (achievementMetadataLoadPromise === runPromise) {
      achievementMetadataLoadPromise = null;
    }
  }
}

async function loadAndRenderAchievements() {
  const loadToken = ++currentViewLoadToken;
  const targetMods = getTargetModsForCurrentView();
  const loadedMetadataMods = getLoadedMetadataSet();
  const missingCount = targetMods.filter((modName) => !loadedMetadataMods.has(modName)).length;

  if (missingCount === 0) {
    isWaitingForCurrentViewMetadata = false;
    addAllAchievements();
    return;
  }

  isWaitingForCurrentViewMetadata = true;
  showAchievementLoadingState(
    missingCount === 1
      ? "Loading achievements..."
      : `Loading achievements... (0/${missingCount})`
  );

  await ensureAchievementMetadataLoaded(targetMods, {
    onProgress: (done, total) => {
      if (loadToken !== currentViewLoadToken) return;
      if (total > 1) {
        showAchievementLoadingState(`Loading achievements... (${done}/${total})`);
      }
    },
  });

  if (loadToken !== currentViewLoadToken) return;
  isWaitingForCurrentViewMetadata = false;
  addAllAchievements();
}

async function openAchievements() {
  // If the UI hasn't been built yet, build it once.
  if (!isAchUIInitialized) {
    setupAchievementUI();
  }

  if (achWindow) {
    achWindow.style.display = "block";
  }
  centerAchievementsWindow();

  await loadAndRenderAchievements();
}

function setupAchievementUI() {
  if (!achContent) return;

  // clear the main content area ONCE
  achContent.innerHTML = "";

  // create and cache the static control elements
  searchBarElement = addSearchBar();
  sortingControlsElement = addSortingControls();
  legacyViewControlsElement = addLegacyViewControls();

  // create and cache the container for the dynamic list of mods and pagination
  contentContainerElement = document.createElement("div");
  contentContainerElement.id = "ach-content-container";
  contentContainerElement.style.width = "100%"; // ensure it takes full width in the flex layout

  // append all the static pieces to the DOM in the correct order
  achContent.appendChild(searchBarElement);
  achContent.appendChild(sortingControlsElement);
  achContent.appendChild(legacyViewControlsElement);
  achContent.appendChild(contentContainerElement);

  isAchUIInitialized = true;
}

function centerAchievementsWindow() {
  if (!achWindow || window.innerWidth <= 768) {
    return;
  }

  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

  const achWidth = achWindow.offsetWidth;
  const achHeight = achWindow.offsetHeight;

  const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  const leftPosition = scrollLeft + (windowWidth - achWidth) / 2;
  const topPosition = scrollTop + (windowHeight - achHeight) / 2;

  achWindow.style.left = Math.max(0, leftPosition) + "px";
  achWindow.style.top = Math.max(0, topPosition) + "px";
}

function closeAchievements() {
  if (achWindow) {
    achWindow.style.display = "none";
  }
}

if (typeof dragElement === "function" && achWindow) {
  dragElement(achWindow);
}

// color & contrast utilities
const colorContrastCache = new Map();

function getContrastingTextColor(bgColor) {
  if (!bgColor) return "#000000";
  if (colorContrastCache.has(bgColor)) return colorContrastCache.get(bgColor);

  let color = (bgColor.charAt(0) === "#") ? bgColor.substring(1) : bgColor;

  // handle 3-character hex codes (e.g., #000 becomes #000000)
  if (color.length === 3) {
    color = color[0] + color[0] + color[1] + color[1] + color[2] + color[2];
  }

  // fallback if the color is an invalid hex or a CSS color name
  if (color.length !== 6) return "#000000";

  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);

  // YIQ formula to determine brightness
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  const result = (yiq >= 128) ? "#000000" : "#FFFFFF";

  colorContrastCache.set(bgColor, result);
  return result;
}

const colorEnhanceCache = new Map();

const hue2rgb = (p, q, t) => {
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
};

function enhanceUnlockColor(hexColor) {
  if (!hexColor) return hexColor;
  if (colorEnhanceCache.has(hexColor)) return colorEnhanceCache.get(hexColor);

  // strip hash
  let color = hexColor.charAt(0) === "#" ? hexColor.substring(1, 7) : hexColor;
  if (color.length !== 6) return hexColor;

  // convert HEX to RGB
  let r = parseInt(color.substring(0, 2), 16) / 255;
  let g = parseInt(color.substring(2, 4), 16) / 255;
  let b = parseInt(color.substring(4, 6), 16) / 255;

  // convert RGB to HSL
  let max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic (pure gray)
  } else {
    let d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  let adjusted = false;

  // if it is very dark, boost the lightness so it doesn't look grayed/dimmed out
  if (l < 0.25) {
    l = Math.min(1, l + 0.15); // bump lightness up by 15%
    adjusted = true;
  }

  // if it is extremely desaturated (gray?)
  if (s < 0.15) {
    l = Math.min(1, l + 0.10); // slight lightness bump
    if (s === 0) h = 0.6; // some saturation - but default to a cool blue if pure gray
    s = 0.20;
    adjusted = true;
  }

  // if it's already colorful and bright, return the original color
  if (!adjusted) {
    colorEnhanceCache.set(hexColor, hexColor);
    return hexColor;
  }

  // convert adjusted HSL back to RGB
  let r1, g1, b1;
  if (s === 0) {
    r1 = g1 = b1 = l;
  } else {
    let q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    let p = 2 * l - q;
    r1 = hue2rgb(p, q, h + 1 / 3);
    g1 = hue2rgb(p, q, h);
    b1 = hue2rgb(p, q, h - 1 / 3);
  }

  // convert back to HEX
  const toHex = (x) => {
    const hex = Math.round(x * 255).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  };

  const finalHex = `#${toHex(r1)}${toHex(g1)}${toHex(b1)}`;
  colorEnhanceCache.set(hexColor, finalHex);
  return finalHex;
}

// Returns true if the achievement is unlocked
function addAchivement(achName, achData, parent, theme, lazyLoad = false, modName = null) {
  const ach = document.createElement("div");
  const locked = !isAchievementUnlocked(modName, achName, achData);

  ach.classList.add("achBox");
  ach.classList.toggle("locked", locked);

  let themeStyles = {
    titleColor: "",
    textBg: "",
    textColor: "",
    mainBg: "",
    borderColor: "",
  };
  if (theme) {
    let mainColor = theme.main_color;
    let descBgColor = theme.description_background_color;
    let secondaryColor = theme.secondary_color;

    if (!locked) {
      if (mainColor) mainColor = enhanceUnlockColor(mainColor);
      if (descBgColor) descBgColor = enhanceUnlockColor(descBgColor);
      if (secondaryColor) secondaryColor = enhanceUnlockColor(secondaryColor);
    }

    if (mainColor) {
      const idealTextColor = getContrastingTextColor(mainColor);
      themeStyles.titleColor = `color: ${idealTextColor};`;
    } else {
      themeStyles.titleColor = theme.header_text_color
        ? `color:${theme.header_text_color}`
        : "";
    }

    themeStyles.textBg = descBgColor
      ? `background-color:${descBgColor}`
      : "";
    themeStyles.textColor = theme.description_text_color
      ? `color:${theme.description_text_color}`
      : "";
    themeStyles.mainBg = mainColor ? mainColor : "";
    themeStyles.borderColor = secondaryColor ? secondaryColor : "";
  }

  const imgSrc = lazyLoad
    ? "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
    : achData.image;
  const imgDataSrc = lazyLoad ? `data-src="${achData.image}"` : "";

  ach.innerHTML = `
    <div class="achTitle" style="${themeStyles.titleColor}">
        ${achName}
    </div>
    <div class="achImageHolder">
        <img class="achImage" src="${imgSrc}" ${imgDataSrc} alt="${achName}">
    </div>
    <div class="achText" style="${themeStyles.textBg}; ${themeStyles.textColor}">
        ${achData.description}
    </div>
    `;

  if (themeStyles.mainBg) {
    ach.style.backgroundColor = themeStyles.mainBg;
  }

  if (themeStyles.borderColor) {
    ach.style.outlineColor = themeStyles.borderColor;
  }

  parent.appendChild(ach);

  return !locked;
}

// observe images locally
let globalImageObserver = null;
if (typeof IntersectionObserver !== "undefined") {
  globalImageObserver = new IntersectionObserver(
    (entries, observer) => {
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute("data-src");
            img.classList.add("loaded");
            observer.unobserve(img);
          }
        }
      }
    },
    { rootMargin: "50px" },
  );
}

// lazy load images
function setupLazyLoading(container) {
  if (!container) return;
  const images = container.querySelectorAll("img[data-src]");
  if (globalImageObserver) {
    for (let i = 0; i < images.length; i++) {
      globalImageObserver.observe(images[i]);
    }
  } else {
    // fallback for older browsers
    for (let i = 0; i < images.length; i++) {
      images[i].src = images[i].dataset.src;
    }
  }
}

function togglePinnedMod(modName) {
  if (pinnedAchMods.has(modName)) {
    pinnedAchMods.delete(modName);
  } else {
    pinnedAchMods.add(modName);
  }

  try {
    localStorage.setItem("pinnedAchMods", Array.from(pinnedAchMods).join(","));
  } catch (e) {
    console.error("Error saving pinned achievements:", e);
  }

  modCompletionCache = null;
  lastCacheUpdate = 0;

  addAllAchievements();
}

function addSortingControls() {
  if (sortingControlsElement) {
    const buttons = sortingControlsElement.querySelectorAll("button");
    for (let i = 0; i < buttons.length; i++) {
      const button = buttons[i];
      const buttonText = button.innerText;
      if (buttonText === "Default") {
        button.classList.toggle("active", achSortMethod === "default");
      } else if (buttonText === "Most Complete") {
        button.classList.toggle("active", achSortMethod === "percentComplete");
      } else if (buttonText === "Most Achievements") {
        button.classList.toggle("active", achSortMethod === "mostAch");
      } else if (buttonText === "Least Achievements") {
        button.classList.toggle("active", achSortMethod === "leastAch");
      } else if (buttonText === "Show Favorites Only") {
        button.classList.toggle("active", showOnlyFavoriteMods);
        button.disabled = showAllModsLegacyAch;
      }
    }
    return sortingControlsElement;
  }

  const controlsContainer = document.createElement("div");
  controlsContainer.classList.add("ach-controls");

  const createButton = (text, sortMethod) => {
    const button = document.createElement("button");
    button.innerText = text;
    button.classList.toggle("active", achSortMethod === sortMethod);
    button.addEventListener("click", () => {
      achSortMethod = sortMethod;
      addAllAchievements();
    });
    return button;
  };

  controlsContainer.appendChild(createButton("Default", "default"));
  controlsContainer.appendChild(createButton("Most Complete", "percentComplete"));
  controlsContainer.appendChild(createButton("Most Achievements", "mostAch"));
  controlsContainer.appendChild(createButton("Least Achievements", "leastAch"));

  const favoritesButton = document.createElement("button");
  favoritesButton.innerText = "Show Favorites Only";
  favoritesButton.classList.toggle("active", showOnlyFavoriteMods);
  favoritesButton.disabled = showAllModsLegacyAch;
  favoritesButton.addEventListener("click", () => {
    showOnlyFavoriteMods = !showOnlyFavoriteMods;
    currentAchPage = 1;
    loadAndRenderAchievements();
  });
  controlsContainer.appendChild(favoritesButton);

  sortingControlsElement = controlsContainer;
  return sortingControlsElement;
}

function addLegacyViewControls() {
  if (legacyViewControlsElement) {
    const checkbox = legacyViewControlsElement.querySelector("#legacyViewCheckbox");
    if (checkbox) {
      checkbox.checked = showAllModsLegacyAch;
    }
    return legacyViewControlsElement;
  }

  const container = document.createElement("div");
  container.style.display = "flex";
  container.style.justifyContent = "center";
  container.style.alignItems = "center";
  container.style.gap = "6px";
  container.style.margin = "10px auto -10px auto";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = "legacyViewCheckbox";
  checkbox.checked = showAllModsLegacyAch;
  checkbox.style.cursor = "pointer";
  checkbox.addEventListener("change", () => {
    showAllModsLegacyAch = checkbox.checked;
    try {
      localStorage.setItem("showAllModsLegacyAch", showAllModsLegacyAch);
    } catch (e) {}
    if (showAllModsLegacyAch) {
      showOnlyFavoriteMods = false;
    }
    currentAchPage = 1;
    loadAndRenderAchievements();
  });

  const label = document.createElement("label");
  label.htmlFor = "legacyViewCheckbox";
  label.innerText = " View all mods";
  label.style.cursor = "pointer";

  const loadingSpan = document.createElement("span");
  loadingSpan.id = "legacy-view-loading-message";
  loadingSpan.textContent = "Listing all mods, hang on...";
  loadingSpan.style.display = "none";
  loadingSpan.style.fontStyle = "italic";

  container.appendChild(checkbox);
  container.appendChild(label);
  container.appendChild(loadingSpan);

  legacyViewControlsElement = container;
  return legacyViewControlsElement;
}

let achievementSearchText = "";
let achSearchQuery = "";

let searchBarElement = null;
let sortingControlsElement = null;
let legacyViewControlsElement = null;
let contentContainerElement = null;

// search bar for achievements
function addSearchBar() {
  if (searchBarElement) {
    // update the input value if query changed externally
    const searchInput = searchBarElement.querySelector(".ach-search-input");
    if (searchInput && searchInput.value !== achSearchQuery) {
      searchInput.value = achSearchQuery;
    }
    return searchBarElement;
  }

  const searchContainer = document.createElement("div");
  searchContainer.classList.add("ach-search-container");

  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search achievements or mods...";
  searchInput.classList.add("ach-search-input");
  searchInput.value = achSearchQuery;

  // debounce search to avoid excessive re-renders
  let searchTimeout;
  searchInput.addEventListener("input", (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      achSearchQuery = e.target.value.toLowerCase();
      currentAchPage = 1;
      addAllAchievements();
    }, 300);
  });

  searchContainer.appendChild(searchInput);
  searchBarElement = searchContainer;
  return searchBarElement;
}

function getModCompletionData(forceRefresh = false) {
  const now = Date.now();
  const favMods = getFavoriteMods();
  const favsKey = Array.from(favMods).sort().join(",");

  if (
    !forceRefresh &&
    modCompletionCache &&
    favsKey === lastCacheFavsKey &&
    now - lastCacheUpdate < CACHE_TTL
  ) {
    return modCompletionCache;
  }

  if (typeof allAch !== "object" || allAch === null) {
    return [];
  }

  const allModNames = Object.keys(allAch);

  beginLegacyMigrationBatch();
  try {
    modCompletionCache = allModNames.map((modName) => {
      let count = 0;
      let total = 0;
      const currentModAch = allAch[modName];

      if (currentModAch) {
        const keys = Object.keys(currentModAch);
        total = keys.length;
        for (let i = 0; i < total; i++) {
          const achName = keys[i];
          const achData = currentModAch[achName];
          if (isAchievementUnlocked(modName, achName, achData)) {
            count++;
          }
        }
      }

      const percentComplete = total > 0 ? (count / total) * 100 : 0;
      return {
        modName,
        count,
        total,
        percentComplete,
        isPinned: pinnedAchMods.has(modName),
        isFavorite: favMods.has(modName),
      };
    });
  } finally {
    endLegacyMigrationBatch();
  }

  lastCacheFavsKey = favsKey;
  lastCacheUpdate = now;
  return modCompletionCache;
}

function renderModList(modsToRender, useLazyLoading = false) {
  const fragment = document.createDocumentFragment();

  if (modsToRender.length === 0) {
    const message = document.createElement("p");
    message.style.textAlign = "center";
    message.style.marginTop = "20px";
    message.textContent =
      achSearchQuery.trim().length > 0
        ? "No achievements or mods match your search."
        : showOnlyFavoriteMods
          ? "No achievements found for favorite mods. Uncheck the filter or pin some mods to see them here!"
          : "No achievements are currently added yet! Check back later!";
    fragment.appendChild(message);
    return fragment;
  }

  const themeState = localStorage.getItem("modThemeState");
  const useThemes = themeState === "default" || themeState === "detailed";

  for (let i = 0; i < modsToRender.length; i++) {
    const modData = modsToRender[i];
    const {
      modName,
      count,
      total,
      percentComplete,
      displayName,
      filterResult,
      isPinned,
      isFavorite,
    } = modData;

    const holder = document.createElement("div");
    holder.classList.add("achHolder");

    if (total > 0 && count === total) {
      holder.classList.add("ach-black-border");
      holder.title = "All mod achievements unlocked!";
    }

    const subHolder = document.createElement("div");
    subHolder.classList.add("achSubHolder");
    const labelHolder = document.createElement("div");

    let theme = null;
    if (useThemes && typeof customModBoxThemes !== "undefined") {
      theme = customModBoxThemes[modName];
    }

    // achievements are lazy-rendered into subHolder on first expand
    let achRendered = false;

    const actionsContainer = document.createElement("div");
    actionsContainer.classList.add("mod-actions");
    const pinButton = document.createElement("button");
    pinButton.classList.add("pin-button");
    pinButton.innerHTML = "📌";
    pinButton.title = isPinned ? "Unpin mod" : "Pin mod";
    pinButton.classList.toggle("pinned", isPinned);
    pinButton.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePinnedMod(modName);
    });
    actionsContainer.appendChild(pinButton);

    if (isFavorite) {
      const favIcon = document.createElement("span");
      favIcon.innerHTML = "⭐";
      favIcon.classList.add("fav-icon");
      favIcon.title = "Favorite mod";
      actionsContainer.appendChild(favIcon);
    }

    labelHolder.innerHTML = `<p>${displayName}</p><span class="mod-completion" style="position:absolute;top:0;right:0;font-style:italic;opacity:80%;padding:8px;font-size:small;">${count}/${total} (${percentComplete.toFixed(2)}%)</span>`;
    labelHolder.classList.add("achLabel");
    labelHolder.appendChild(actionsContainer);

    const toggle = document.createElement("div");
    toggle.classList.add("achToggle");
    labelHolder.appendChild(toggle);
    toggle.innerText = "+";

    labelHolder.onclick = () => {
      const isVisible = subHolder.classList.contains("visible");
      if (!isVisible && !achRendered) {
        const modAchievements = allAch[modName];
        if (modAchievements) {
          const achFragment = document.createDocumentFragment();
          for (const ach in modAchievements) {
            if (
              filterResult === true ||
              (filterResult instanceof Set && filterResult.has(ach))
            ) {
              addAchivement(ach, modAchievements[ach], achFragment, theme, useLazyLoading, modName);
            }
          }
          subHolder.appendChild(achFragment);
        }
        achRendered = true;
      }

      toggle.innerText = isVisible ? "+" : "-";
      subHolder.classList.toggle("visible");

      if (!isVisible && useLazyLoading) {
        requestAnimationFrame(() => setupLazyLoading(subHolder));
      }
    };

    holder.appendChild(labelHolder);
    holder.appendChild(subHolder);
    fragment.appendChild(holder);

    if (theme) {
      if (theme.label_background_image_url) {
        labelHolder.style.backgroundImage = `url("${theme.label_background_image_url}")`;
        labelHolder.style.backgroundColor = "";
        labelHolder.style.color = theme.header_text_color ?? "";
        labelHolder.style.textShadow = "0px 1px 3px rgba(0,0,0,0.85)";
      } else if (theme.header_color) {
        labelHolder.style.backgroundImage = "";
        labelHolder.style.backgroundColor = theme.header_color;
        labelHolder.style.color = getContrastingTextColor(theme.header_color);
      } else {
        labelHolder.style.color = theme.header_text_color ?? "";
      }
    }
  }

  return fragment;
}

function getCurrentModName() {
  if (window.modBeingPlayed) {
    return window.modBeingPlayed;
  }

  if (typeof allAch !== "object" || allAch === null) return null;

  // check if RecReading is available and has achievements
  if (window.RecReading && Object.keys(allAch).length > 0) {
    // if only one mod has achievements, assume that's the current one
    const availableMods = Object.keys(allAch);
    if (availableMods.length === 1) {
      return availableMods[0];
    }
  }

  return null;
}

let renderTimeout;
function addAllAchievements() {
  clearTimeout(renderTimeout);
  renderTimeout = setTimeout(() => {
    performRender();
  }, 10);
}

function performRender() {
  if (!contentContainerElement) return;

  // only re-parse unlockedAch if raw localStorage changed externally
  syncUnlockedAchFromStorage();
  achNeedsRenderOnOpen = false;

  // register active in-memory mod achievements into allAch if missing
  if (window.campaignTrail_temp?.achievements) {
    const currentModName = getCurrentModName() || window.modBeingPlayed || "Custom Mod";
    if (typeof allAch === "object" && allAch !== null && !allAch[currentModName]) {
      allAch[currentModName] = window.campaignTrail_temp.achievements;
      achievementsCache = null;
    }
  }

  if (isWaitingForCurrentViewMetadata) {
    return;
  }

  // update the state of the static controls
  addSortingControls();
  addLegacyViewControls();

  // get the base data
  const modCompletionData = getModCompletionData();
  let processedData = [...modCompletionData];

  // filter the data (legacy + favorites)
  const currentMod = getCurrentModName();

  if (!showAllModsLegacyAch && currentMod) {
    const linkedMods = Array.from(expandFavoriteSet(new Set([currentMod])));
    processedData = processedData.filter((mod) => linkedMods.includes(mod.modName));
  } else if (showOnlyFavoriteMods) {
    const expandedFavs = expandFavoriteSet(getFavoriteMods());
    // expand favorites to include linked mods (e.g., 2024 <-> 2024 Divided States)
    processedData = processedData.filter(
      (mod) => expandedFavs.has(mod.modName) || mod.isPinned,
    );
  }

  const namesMap = typeof namesOfModsFromValue !== "undefined" ? namesOfModsFromValue : null;

  if (achSearchQuery.trim().length > 0) {
    const query = achSearchQuery.trim();

    // map the data to include a "filterResult" property
    processedData = processedData.map((modData) => {
      const modDisplayName = String(
        (namesMap && namesMap[modData.modName]) || modData.modName,
      );

      // does the mod name match?
      if (modDisplayName.toLowerCase().includes(query)) {
        // if so, show achievements
        return { ...modData, displayName: modDisplayName, filterResult: true };
      }

      // if not, check specific achievements
      const matchingAchKeys = new Set();
      if (typeof allAch === "object" && allAch?.[modData.modName]) {
        for (const [achName, achData] of Object.entries(allAch[modData.modName])) {
          if (
            achName.toLowerCase().includes(query) ||
            (achData.description && achData.description.toLowerCase().includes(query))
          ) {
            matchingAchKeys.add(achName);
          }
        }
      }

      // if we found specific matches, pass the set. otherwise don't
      const result = matchingAchKeys.size > 0 ? matchingAchKeys : false;
      return { ...modData, displayName: modDisplayName, filterResult: result };
    });

    // remove mods with no matches
    processedData = processedData.filter((item) => item.filterResult !== false);
  } else {
    processedData = processedData.map((modData) => ({
      ...modData,
      displayName: (namesMap && namesMap[modData.modName]) || modData.modName,
      filterResult: true,
    }));
  }

  // sort the filtered data
  switch (achSortMethod) {
    case "percentComplete":
      processedData.sort(
        (a, b) => b.isPinned - a.isPinned || b.percentComplete - a.percentComplete || compareModNames(a.modName, b.modName),
      );
      break;
    case "mostAch":
      processedData.sort(
        (a, b) => b.isPinned - a.isPinned || b.total - a.total || compareModNames(a.modName, b.modName),
      );
      break;
    case "leastAch":
      processedData.sort(
        (a, b) => b.isPinned - a.isPinned || a.total - b.total || compareModNames(a.modName, b.modName),
      );
      break;
    default:
      processedData.sort(
        (a, b) => b.isPinned - a.isPinned || compareModNames(a.modName, b.modName),
      );
  }

  // clear the dynamic content container
  contentContainerElement.innerHTML = "";

  // paginate and render into the clean container
  if (showAllModsLegacyAch) {
    const fragment = renderModList(processedData, true);
    contentContainerElement.appendChild(fragment);
  } else {
    totalAchPages = Math.ceil(processedData.length / achievementsPerPage);
    if (currentAchPage > totalAchPages && totalAchPages > 0)
      currentAchPage = totalAchPages;

    const startIndex = (currentAchPage - 1) * achievementsPerPage;
    const endIndex = Math.min(
      startIndex + achievementsPerPage,
      processedData.length,
    );
    const currentPageData = processedData.slice(startIndex, endIndex);

    const fragment = renderModList(currentPageData, false);
    contentContainerElement.appendChild(fragment);

    if (totalAchPages > 1) {
      addAchievementPaginationControls();
    }
  }
}

function addAchievementPaginationControls() {
  const paginationContainer = document.createElement("div");
  paginationContainer.classList.add("ach-pagination");

  // Previous button
  const prevButton = document.createElement("button");
  prevButton.innerText = "Previous";
  prevButton.disabled = currentAchPage === 1;
  prevButton.addEventListener("click", () => {
    if (currentAchPage > 1) {
      currentAchPage--;
      addAllAchievements();
    }
  });

  const pageInfo = document.createElement("span");
  pageInfo.innerText = `Page ${currentAchPage} of ${totalAchPages}`;
  pageInfo.classList.add("ach-pagination-info");

  const nextButton = document.createElement("button");
  nextButton.innerText = "Next";
  nextButton.disabled = currentAchPage === totalAchPages;
  nextButton.addEventListener("click", () => {
    if (currentAchPage < totalAchPages) {
      currentAchPage++;
      addAllAchievements();
    }
  });

  paginationContainer.appendChild(prevButton);
  paginationContainer.appendChild(pageInfo);
  paginationContainer.appendChild(nextButton);

  contentContainerElement.appendChild(paginationContainer);
}

addAllAchievements();