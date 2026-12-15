(function () {
  "use strict";

  const API_BASE_URL = "https://pokeapi.co/api/v2";
  const POKEDEX_NAME = "original-unova";
  const POKEDEX_URL = `${API_BASE_URL}/pokedex/${POKEDEX_NAME}/`;
  const CACHE_KEY = "pokemon-black-unova-dex-cache-v1";
  const POKEMON_CACHE_KEY = "pokemon-black-unova-pokemon-cache-v1";
  const CACHE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
  const EXPECTED_ENTRY_COUNT = 156;
  let inFlightRequest = null;
  let pokemonCache = null;
  let pokemonCacheWriteTimer = null;
  const inFlightPokemonRequests = new Map();
  const inFlightSpeciesNameRequests = new Map();

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function isSpeciesUrl(value) {
    return (
      typeof value === "string" &&
      /^https:\/\/pokeapi\.co\/api\/v2\/pokemon-species\/\d+\/?$/.test(value)
    );
  }

  function getNationalNumber(entry) {
    if (!isRecord(entry) || !isSpeciesUrl(entry.speciesUrl)) {
      throw new Error("A entrada não contém uma URL válida de espécie.");
    }

    const match = entry.speciesUrl.match(/\/pokemon-species\/(\d+)\/?$/);
    if (!match) {
      throw new Error("Não foi possível identificar o número nacional da espécie.");
    }
    return Number(match[1]);
  }

  function isValidDex(dex) {
    if (
      !isRecord(dex) ||
      dex.name !== POKEDEX_NAME ||
      dex.region !== "unova" ||
      dex.versionGroup !== "black-white" ||
      !Array.isArray(dex.entries) ||
      dex.entries.length !== EXPECTED_ENTRY_COUNT
    ) {
      return false;
    }

    const seenNumbers = new Set();
    return dex.entries.every((entry) => {
      if (
        !isRecord(entry) ||
        !Number.isInteger(entry.regionalNumber) ||
        entry.regionalNumber < 0 ||
        entry.regionalNumber >= EXPECTED_ENTRY_COUNT ||
        seenNumbers.has(entry.regionalNumber) ||
        typeof entry.speciesName !== "string" ||
        entry.speciesName.length === 0 ||
        !isSpeciesUrl(entry.speciesUrl)
      ) {
        return false;
      }

      seenNumbers.add(entry.regionalNumber);
      return true;
    });
  }

  function normalizeDex(payload) {
    if (
      !isRecord(payload) ||
      payload.name !== POKEDEX_NAME ||
      !isRecord(payload.region) ||
      payload.region.name !== "unova" ||
      !Array.isArray(payload.version_groups) ||
      !payload.version_groups.some(
        (versionGroup) => isRecord(versionGroup) && versionGroup.name === "black-white"
      ) ||
      !Array.isArray(payload.pokemon_entries) ||
      payload.pokemon_entries.length !== EXPECTED_ENTRY_COUNT
    ) {
      throw new Error("A resposta não corresponde à Pokédex regional original de Unova.");
    }

    const dex = {
      name: payload.name,
      region: payload.region.name,
      versionGroup: "black-white",
      entries: payload.pokemon_entries.map((entry) => {
        if (
          !isRecord(entry) ||
          !Number.isInteger(entry.entry_number) ||
          !isRecord(entry.pokemon_species)
        ) {
          throw new Error("A PokéAPI retornou uma entrada inválida na Pokédex de Unova.");
        }

        return {
          regionalNumber: entry.entry_number,
          speciesName: entry.pokemon_species.name,
          speciesUrl: entry.pokemon_species.url
        };
      })
    };

    if (!isValidDex(dex)) {
      throw new Error("A resposta da PokéAPI contém números ou espécies inválidos.");
    }

    dex.entries.sort((first, second) => first.regionalNumber - second.regionalNumber);
    return dex;
  }

  function readCache() {
    try {
      const saved = window.localStorage.getItem(CACHE_KEY);
      if (!saved) {
        return null;
      }

      const cached = JSON.parse(saved);
      if (
        !isRecord(cached) ||
        !Number.isFinite(cached.cachedAt) ||
        cached.cachedAt > Date.now() ||
        !isValidDex(cached.dex)
      ) {
        console.error("O cache da Pokédex de Unova é inválido e será ignorado.");
        return null;
      }

      return cached;
    } catch (error) {
      console.error("Não foi possível ler o cache da Pokédex de Unova:", error);
      return null;
    }
  }

  function writeCache(dex) {
    try {
      window.localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ cachedAt: Date.now(), dex })
      );
    } catch (error) {
      console.error("Não foi possível salvar o cache da Pokédex de Unova:", error);
    }
  }

  function getPokemonCache() {
    if (pokemonCache) {
      return pokemonCache;
    }

    try {
      const saved = window.localStorage.getItem(POKEMON_CACHE_KEY);
      if (!saved) {
        pokemonCache = { entries: {}, speciesNames: {} };
        return pokemonCache;
      }

      const parsed = JSON.parse(saved);
      if (!isRecord(parsed) || !isRecord(parsed.entries)) {
        throw new Error("O formato do cache de espécies é inválido.");
      }
      pokemonCache = {
        entries: parsed.entries,
        speciesNames: isRecord(parsed.speciesNames) ? parsed.speciesNames : {}
      };
    } catch (error) {
      console.error("Não foi possível ler o cache dos Pokémon de Unova:", error);
      pokemonCache = { entries: {}, speciesNames: {} };
    }

    return pokemonCache;
  }

  function isValidPokemonData(data, nationalNumber) {
    return (
      isRecord(data) &&
      data.nationalNumber === nationalNumber &&
      Array.isArray(data.types) &&
      data.types.length > 0 &&
      data.types.every((type) => typeof type === "string" && type.length > 0) &&
      (data.imageUrl === null ||
        (typeof data.imageUrl === "string" && data.imageUrl.startsWith("https://"))) &&
      (data.spriteUrl === null ||
        (typeof data.spriteUrl === "string" && data.spriteUrl.startsWith("https://")))
    );
  }

  function getCachedPokemon(nationalNumber) {
    const record = getPokemonCache().entries[String(nationalNumber)];
    if (
      !isRecord(record) ||
      !Number.isFinite(record.cachedAt) ||
      record.cachedAt > Date.now() ||
      !isValidPokemonData(record.data, nationalNumber)
    ) {
      return null;
    }
    return record;
  }

  function savePokemonCache() {
    if (pokemonCacheWriteTimer !== null) {
      window.clearTimeout(pokemonCacheWriteTimer);
    }

    pokemonCacheWriteTimer = window.setTimeout(() => {
      pokemonCacheWriteTimer = null;
      try {
        window.localStorage.setItem(POKEMON_CACHE_KEY, JSON.stringify(pokemonCache));
      } catch (error) {
        console.error("Não foi possível salvar o cache dos Pokémon de Unova:", error);
      }
    }, 250);
  }

  function normalizePokemonData(payload, nationalNumber) {
    if (
      !isRecord(payload) ||
      payload.id !== nationalNumber ||
      !Array.isArray(payload.types) ||
      payload.types.length === 0 ||
      !isRecord(payload.sprites)
    ) {
      throw new Error(`A PokéAPI retornou dados inválidos para o Pokémon #${nationalNumber}.`);
    }

    const types = payload.types
      .slice()
      .sort((first, second) => first.slot - second.slot)
      .map((entry) => {
        if (!isRecord(entry) || !isRecord(entry.type) || typeof entry.type.name !== "string") {
          throw new Error(`A PokéAPI retornou um tipo inválido para o Pokémon #${nationalNumber}.`);
        }
        return entry.type.name;
      });

    const sprites = payload.sprites;
    const officialArtwork =
      isRecord(sprites.other) &&
      isRecord(sprites.other["official-artwork"]) &&
      typeof sprites.other["official-artwork"].front_default === "string"
        ? sprites.other["official-artwork"].front_default
        : null;
    const spriteUrl =
      typeof sprites.front_default === "string" ? sprites.front_default : null;

    return {
      nationalNumber,
      types,
      imageUrl: officialArtwork || spriteUrl,
      spriteUrl
    };
  }

  function loadPokemonData(entry) {
    const nationalNumber = getNationalNumber(entry);
    const cacheKey = String(nationalNumber);
    if (inFlightPokemonRequests.has(cacheKey)) {
      return inFlightPokemonRequests.get(cacheKey);
    }

    const cached = getCachedPokemon(nationalNumber);
    if (
      cached &&
      Date.now() - cached.cachedAt < CACHE_MAX_AGE_MS
    ) {
      return Promise.resolve({ ...cached.data, source: "cache" });
    }

    const request = window
      .fetch(`${API_BASE_URL}/pokemon/${nationalNumber}/`, {
        headers: { Accept: "application/json" }
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`A PokéAPI respondeu com HTTP ${response.status}.`);
        }
        return response.json();
      })
      .then((payload) => {
        const data = normalizePokemonData(payload, nationalNumber);
        const cache = getPokemonCache();
        cache.entries[cacheKey] = { cachedAt: Date.now(), data };
        savePokemonCache();
        return { ...data, source: "network" };
      })
      .catch((error) => {
        if (cached) {
          console.warn(
            `A PokéAPI está indisponível para o Pokémon #${nationalNumber}; usando o cache salvo.`,
            error
          );
          return { ...cached.data, source: "stale-cache" };
        }
        throw error;
      })
      .finally(() => {
        inFlightPokemonRequests.delete(cacheKey);
      });

    inFlightPokemonRequests.set(cacheKey, request);
    return request;
  }

  function isValidSpeciesNameData(data, nationalNumber) {
    return (
      isRecord(data) &&
      data.nationalNumber === nationalNumber &&
      (data.portugueseName === null || typeof data.portugueseName === "string")
    );
  }

  function getCachedSpeciesName(nationalNumber) {
    const record = getPokemonCache().speciesNames[String(nationalNumber)];
    if (
      !isRecord(record) ||
      !Number.isFinite(record.cachedAt) ||
      record.cachedAt > Date.now() ||
      !isValidSpeciesNameData(record.data, nationalNumber)
    ) {
      return null;
    }
    return record;
  }

  function normalizeSpeciesName(payload, nationalNumber) {
    if (
      !isRecord(payload) ||
      payload.id !== nationalNumber ||
      !Array.isArray(payload.names)
    ) {
      throw new Error(`A PokéAPI retornou nomes inválidos para a espécie #${nationalNumber}.`);
    }

    const portugueseName = payload.names.find(
      (name) =>
        isRecord(name) &&
        isRecord(name.language) &&
        (name.language.name === "pt-br" || name.language.name === "pt")
    );
    if (portugueseName && typeof portugueseName.name !== "string") {
      throw new Error(`A PokéAPI retornou um nome em português inválido para a espécie #${nationalNumber}.`);
    }

    return {
      nationalNumber,
      portugueseName: portugueseName ? portugueseName.name : null
    };
  }

  function loadSpeciesName(entry) {
    const nationalNumber = getNationalNumber(entry);
    const cacheKey = String(nationalNumber);
    if (inFlightSpeciesNameRequests.has(cacheKey)) {
      return inFlightSpeciesNameRequests.get(cacheKey);
    }

    const cached = getCachedSpeciesName(nationalNumber);
    if (
      cached &&
      Date.now() - cached.cachedAt < CACHE_MAX_AGE_MS
    ) {
      return Promise.resolve({ ...cached.data, source: "cache" });
    }

    const request = window
      .fetch(entry.speciesUrl, {
        headers: { Accept: "application/json" }
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`A PokéAPI respondeu com HTTP ${response.status}.`);
        }
        return response.json();
      })
      .then((payload) => {
        const data = normalizeSpeciesName(payload, nationalNumber);
        const cache = getPokemonCache();
        cache.speciesNames[cacheKey] = { cachedAt: Date.now(), data };
        savePokemonCache();
        return { ...data, source: "network" };
      })
      .catch((error) => {
        if (cached) {
          console.warn(
            `A PokéAPI está indisponível para o nome da espécie #${nationalNumber}; usando o cache salvo.`,
            error
          );
          return { ...cached.data, source: "stale-cache" };
        }
        throw error;
      })
      .finally(() => {
        inFlightSpeciesNameRequests.delete(cacheKey);
      });

    inFlightSpeciesNameRequests.set(cacheKey, request);
    return request;
  }

  async function fetchUnovaDex() {
    const response = await window.fetch(POKEDEX_URL, {
      headers: { Accept: "application/json" }
    });
    if (!response.ok) {
      throw new Error(`A PokéAPI respondeu com HTTP ${response.status}.`);
    }

    const dex = normalizeDex(await response.json());
    writeCache(dex);
    return { ...dex, source: "network" };
  }

  function loadUnovaDex() {
    if (inFlightRequest) {
      return inFlightRequest;
    }

    const cached = readCache();
    if (
      cached &&
      Date.now() - cached.cachedAt < CACHE_MAX_AGE_MS
    ) {
      return Promise.resolve({ ...cached.dex, source: "cache" });
    }

    inFlightRequest = fetchUnovaDex()
      .catch((error) => {
        if (cached) {
          console.warn(
            "A PokéAPI está indisponível; usando o cache salvo da Pokédex de Unova.",
            error
          );
          return { ...cached.dex, source: "stale-cache" };
        }
        throw error;
      })
      .finally(() => {
        inFlightRequest = null;
      });

    return inFlightRequest;
  }

  window.PokemonBlackPokedex = Object.freeze({
    API_BASE_URL,
    CACHE_KEY,
    EXPECTED_ENTRY_COUNT,
    POKEMON_CACHE_KEY,
    POKEDEX_NAME,
    getNationalNumber,
    loadPokemonData,
    loadSpeciesName,
    loadUnovaDex
  });
})();
