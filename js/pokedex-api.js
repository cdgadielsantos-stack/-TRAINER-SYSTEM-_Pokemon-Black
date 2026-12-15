(function () {
  "use strict";

  const API_BASE_URL = "https://pokeapi.co/api/v2";
  const POKEDEX_NAME = "original-unova";
  const POKEDEX_URL = `${API_BASE_URL}/pokedex/${POKEDEX_NAME}/`;
  const CACHE_KEY = "pokemon-black-unova-dex-cache-v1";
  const POKEMON_CACHE_KEY = "pokemon-black-unova-pokemon-cache-v1";
  const DETAIL_CACHE_KEY = "pokemon-black-unova-detail-cache-v1";
  const CACHE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
  const EXPECTED_ENTRY_COUNT = 156;
  let inFlightRequest = null;
  let pokemonCache = null;
  let pokemonCacheWriteTimer = null;
  let detailCache = null;
  let detailCacheWriteTimer = null;
  const inFlightPokemonRequests = new Map();
  const inFlightSpeciesNameRequests = new Map();
  const inFlightDetailRequests = new Map();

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

  function loadPokemonDataByNumber(nationalNumber) {
    if (!Number.isInteger(nationalNumber) || nationalNumber < 1) {
      return Promise.reject(new Error("O número nacional do Pokémon é inválido."));
    }
    return loadPokemonData({
      speciesUrl: `${API_BASE_URL}/pokemon-species/${nationalNumber}/`
    });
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

  function getDetailCache() {
    if (detailCache) {
      return detailCache;
    }

    try {
      const saved = window.localStorage.getItem(DETAIL_CACHE_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      const sections = [
        "pokemonProfiles",
        "speciesProfiles",
        "abilities",
        "moves",
        "evolutionChains"
      ];
      detailCache = {};
      sections.forEach((section) => {
        detailCache[section] =
          isRecord(parsed) && isRecord(parsed[section]) ? parsed[section] : {};
      });
    } catch (error) {
      console.error("Não foi possível ler o cache das fichas da Pokédex:", error);
      detailCache = {
        pokemonProfiles: {},
        speciesProfiles: {},
        abilities: {},
        moves: {},
        evolutionChains: {}
      };
    }

    return detailCache;
  }

  function saveDetailCache() {
    if (detailCacheWriteTimer !== null) {
      window.clearTimeout(detailCacheWriteTimer);
    }

    detailCacheWriteTimer = window.setTimeout(() => {
      detailCacheWriteTimer = null;
      try {
        window.localStorage.setItem(DETAIL_CACHE_KEY, JSON.stringify(detailCache));
      } catch (error) {
        console.error("Não foi possível salvar o cache das fichas da Pokédex:", error);
      }
    }, 250);
  }

  function isValidResourceUrl(value, resource, identifierPattern) {
    return (
      typeof value === "string" &&
      new RegExp(
        `^${API_BASE_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/${resource}/${identifierPattern}/?$`
      ).test(value)
    );
  }

  function getLocalizedValue(entries, propertyName) {
    if (!Array.isArray(entries)) {
      return null;
    }
    const localized = entries.find(
      (entry) =>
        isRecord(entry) &&
        typeof entry[propertyName] === "string" &&
        isRecord(entry.language) &&
        (entry.language.name === "pt-br" || entry.language.name === "pt")
    );
    if (localized) {
      return localized[propertyName];
    }
    const english = entries.find(
      (entry) =>
        isRecord(entry) &&
        typeof entry[propertyName] === "string" &&
        isRecord(entry.language) &&
        entry.language.name === "en"
    );
    return english ? english[propertyName] : null;
  }

  function loadCachedDetail(category, cacheKey, url, normalize, isValid) {
    const inFlightKey = `${category}:${cacheKey}`;
    if (inFlightDetailRequests.has(inFlightKey)) {
      return inFlightDetailRequests.get(inFlightKey);
    }

    const section = getDetailCache()[category];
    const record = section[cacheKey];
    const cached =
      isRecord(record) &&
      Number.isFinite(record.cachedAt) &&
      record.cachedAt <= Date.now() &&
      isValid(record.data)
        ? record
        : null;
    if (cached && Date.now() - cached.cachedAt < CACHE_MAX_AGE_MS) {
      return Promise.resolve({ ...cached.data, source: "cache" });
    }

    const request = window
      .fetch(url, { headers: { Accept: "application/json" } })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`A PokéAPI respondeu com HTTP ${response.status}.`);
        }
        return response.json();
      })
      .then((payload) => {
        const data = normalize(payload);
        if (!isValid(data)) {
          throw new Error("A PokéAPI retornou detalhes em um formato inválido.");
        }
        section[cacheKey] = { cachedAt: Date.now(), data };
        saveDetailCache();
        return { ...data, source: "network" };
      })
      .catch((error) => {
        if (cached) {
          console.warn(
            `A PokéAPI está indisponível para os detalhes ${category}/${cacheKey}; usando o cache salvo.`,
            error
          );
          return { ...cached.data, source: "stale-cache" };
        }
        throw error;
      })
      .finally(() => {
        inFlightDetailRequests.delete(inFlightKey);
      });

    inFlightDetailRequests.set(inFlightKey, request);
    return request;
  }

  function normalizePokemonProfile(payload, nationalNumber) {
    if (
      !isRecord(payload) ||
      payload.id !== nationalNumber ||
      typeof payload.name !== "string" ||
      !Array.isArray(payload.stats) ||
      !Array.isArray(payload.abilities) ||
      !Array.isArray(payload.moves) ||
      !Array.isArray(payload.types) ||
      !isRecord(payload.sprites) ||
      !Number.isInteger(payload.height) ||
      !Number.isInteger(payload.weight)
    ) {
      throw new Error(`A PokéAPI retornou uma ficha inválida para o Pokémon #${nationalNumber}.`);
    }

    const stats = payload.stats.map((entry) => {
      if (
        !isRecord(entry) ||
        !isRecord(entry.stat) ||
        typeof entry.stat.name !== "string" ||
        !Number.isInteger(entry.base_stat)
      ) {
        throw new Error(`A PokéAPI retornou um atributo inválido para o Pokémon #${nationalNumber}.`);
      }
      return { name: entry.stat.name, value: entry.base_stat };
    });
    if (stats.length !== 6) {
      throw new Error(`A PokéAPI não retornou os seis atributos do Pokémon #${nationalNumber}.`);
    }

    const abilities = payload.abilities.map((entry) => {
      if (
        !isRecord(entry) ||
        !isRecord(entry.ability) ||
        typeof entry.ability.name !== "string" ||
        !isValidResourceUrl(entry.ability.url, "ability", "[a-z0-9-]+")
      ) {
        throw new Error(`A PokéAPI retornou uma habilidade inválida para o Pokémon #${nationalNumber}.`);
      }
      return {
        name: entry.ability.name,
        url: entry.ability.url,
        isHidden: entry.is_hidden === true
      };
    });

    const moves = payload.moves.reduce((result, entry) => {
      if (
        !isRecord(entry) ||
        !isRecord(entry.move) ||
        typeof entry.move.name !== "string" ||
        !isValidResourceUrl(entry.move.url, "move", "[a-z0-9-]+") ||
        !Array.isArray(entry.version_group_details)
      ) {
        throw new Error(`A PokéAPI retornou um golpe inválido para o Pokémon #${nationalNumber}.`);
      }

      const blackDetails = entry.version_group_details
        .filter(
          (detail) =>
            isRecord(detail) &&
            isRecord(detail.version_group) &&
            detail.version_group.name === "black-white" &&
            isRecord(detail.move_learn_method) &&
            typeof detail.move_learn_method.name === "string" &&
            Number.isInteger(detail.level_learned_at)
        )
        .map((detail) => ({
          method: detail.move_learn_method.name,
          level: detail.level_learned_at
        }));
      if (blackDetails.length > 0) {
        result.push({
          name: entry.move.name,
          url: entry.move.url,
          learnMethods: blackDetails
        });
      }
      return result;
    }, []);

    const types = Array.isArray(payload.types)
      ? payload.types
          .slice()
          .sort((first, second) => first.slot - second.slot)
          .map((entry) => {
            if (!isRecord(entry) || !isRecord(entry.type) || typeof entry.type.name !== "string") {
              throw new Error(`A PokéAPI retornou um tipo inválido para o Pokémon #${nationalNumber}.`);
            }
            return entry.type.name;
          })
      : [];

    return {
      nationalNumber,
      name: payload.name,
      types,
      height: payload.height,
      weight: payload.weight,
      imageUrl:
        isRecord(payload.sprites) &&
        isRecord(payload.sprites.other) &&
        isRecord(payload.sprites.other["official-artwork"]) &&
        typeof payload.sprites.other["official-artwork"].front_default === "string"
          ? payload.sprites.other["official-artwork"].front_default
          : null,
      stats,
      abilities,
      moves,
      versionGroup: "black-white"
    };
  }

  function loadPokemonProfile(entry) {
    const nationalNumber = getNationalNumber(entry);
    return loadCachedDetail(
      "pokemonProfiles",
      String(nationalNumber),
      `${API_BASE_URL}/pokemon/${nationalNumber}/`,
      (payload) => normalizePokemonProfile(payload, nationalNumber),
      (data) =>
        isRecord(data) &&
        data.nationalNumber === nationalNumber &&
        typeof data.name === "string" &&
        Array.isArray(data.types) &&
        data.types.length > 0 &&
        data.types.every((type) => typeof type === "string") &&
        Number.isInteger(data.height) &&
        Number.isInteger(data.weight) &&
        Array.isArray(data.stats) &&
        data.stats.length === 6 &&
        data.stats.every(
          (stat) =>
            isRecord(stat) &&
            typeof stat.name === "string" &&
            Number.isInteger(stat.value)
        ) &&
        Array.isArray(data.abilities) &&
        data.abilities.every(
          (ability) =>
            isRecord(ability) &&
            typeof ability.name === "string" &&
            typeof ability.url === "string" &&
            typeof ability.isHidden === "boolean"
        ) &&
        Array.isArray(data.moves) &&
        data.moves.every(
          (move) =>
            isRecord(move) &&
            typeof move.name === "string" &&
            typeof move.url === "string" &&
            Array.isArray(move.learnMethods) &&
            move.learnMethods.every(
              (method) =>
                isRecord(method) &&
                typeof method.method === "string" &&
                Number.isInteger(method.level)
            )
        )
    );
  }

  function normalizeSpeciesProfile(payload, nationalNumber) {
    if (
      !isRecord(payload) ||
      payload.id !== nationalNumber ||
      typeof payload.name !== "string" ||
      !Array.isArray(payload.names) ||
      !Array.isArray(payload.genera) ||
      !Array.isArray(payload.flavor_text_entries) ||
      !isRecord(payload.evolution_chain) ||
      !isValidResourceUrl(payload.evolution_chain.url, "evolution-chain", "\\d+")
    ) {
      throw new Error(`A PokéAPI retornou dados inválidos para a espécie #${nationalNumber}.`);
    }

    const blackDescriptions = payload.flavor_text_entries.filter(
      (entry) =>
        isRecord(entry) &&
        isRecord(entry.version) &&
        entry.version.name === "black" &&
        typeof entry.flavor_text === "string" &&
        isRecord(entry.language)
    );
    const descriptionEntry =
      blackDescriptions.find(
        (entry) =>
          entry.language.name === "pt-br" || entry.language.name === "pt"
      ) || blackDescriptions.find((entry) => entry.language.name === "en");
    const fallbackDescription =
      descriptionEntry ||
      payload.flavor_text_entries.find(
        (entry) =>
          isRecord(entry) &&
          isRecord(entry.language) &&
          entry.language.name === "en" &&
          typeof entry.flavor_text === "string" &&
          isRecord(entry.version)
      );
    const englishName = payload.names.find(
      (entry) =>
        isRecord(entry) &&
        typeof entry.name === "string" &&
        isRecord(entry.language) &&
        entry.language.name === "en"
    );
    const portugueseName = payload.names.find(
      (entry) =>
        isRecord(entry) &&
        typeof entry.name === "string" &&
        isRecord(entry.language) &&
        (entry.language.name === "pt-br" || entry.language.name === "pt")
    );

    return {
      nationalNumber,
      name: payload.name,
      englishName: englishName ? englishName.name : payload.name,
      portugueseName: portugueseName ? portugueseName.name : null,
      genus: getLocalizedValue(payload.genera, "genus"),
      description: fallbackDescription
        ? {
            text: fallbackDescription.flavor_text.replace(/\s+/g, " ").trim(),
            version: fallbackDescription.version.name
          }
        : null,
      evolutionChainUrl: payload.evolution_chain.url
    };
  }

  function loadSpeciesProfile(entry) {
    const nationalNumber = getNationalNumber(entry);
    return loadCachedDetail(
      "speciesProfiles",
      String(nationalNumber),
      entry.speciesUrl,
      (payload) => normalizeSpeciesProfile(payload, nationalNumber),
      (data) =>
        isRecord(data) &&
        data.nationalNumber === nationalNumber &&
        typeof data.name === "string" &&
        typeof data.evolutionChainUrl === "string"
    ).then((profile) => {
      if (profile.source !== "stale-cache") {
        const cacheKey = String(nationalNumber);
        getPokemonCache().speciesNames[cacheKey] = {
          cachedAt: Date.now(),
          data: {
            nationalNumber,
            portugueseName: profile.portugueseName
          }
        };
        savePokemonCache();
      }
      return profile;
    });
  }

  function normalizeAbility(payload, expectedName) {
    if (
      !isRecord(payload) ||
      payload.name !== expectedName ||
      !Array.isArray(payload.names) ||
      !Array.isArray(payload.effect_entries)
    ) {
      throw new Error(`A PokéAPI retornou dados inválidos para a habilidade ${expectedName}.`);
    }
    const effect = getLocalizedValue(payload.effect_entries, "short_effect");
    return {
      name: payload.name,
      displayName: getLocalizedValue(payload.names, "name") || payload.name,
      description: effect || "A PokéAPI não fornece uma descrição para esta habilidade."
    };
  }

  function loadAbilityData(ability) {
    if (
      !isRecord(ability) ||
      typeof ability.name !== "string" ||
      !isValidResourceUrl(ability.url, "ability", "[a-z0-9-]+")
    ) {
      return Promise.reject(new Error("A referência da habilidade é inválida."));
    }
    return loadCachedDetail(
      "abilities",
      ability.name,
      ability.url,
      (payload) => normalizeAbility(payload, ability.name),
      (data) =>
        isRecord(data) &&
        data.name === ability.name &&
        typeof data.displayName === "string" &&
        typeof data.description === "string"
    );
  }

  function normalizeMove(payload, expectedName) {
    if (
      !isRecord(payload) ||
      payload.name !== expectedName ||
      !isRecord(payload.type) ||
      typeof payload.type.name !== "string" ||
      !isRecord(payload.damage_class) ||
      typeof payload.damage_class.name !== "string" ||
      !Array.isArray(payload.names)
    ) {
      throw new Error(`A PokéAPI retornou dados inválidos para o golpe ${expectedName}.`);
    }
    return {
      name: payload.name,
      displayName: getLocalizedValue(payload.names, "name") || payload.name,
      type: payload.type.name,
      category: payload.damage_class.name,
      power: Number.isInteger(payload.power) ? payload.power : null,
      accuracy: Number.isInteger(payload.accuracy) ? payload.accuracy : null
    };
  }

  function loadMoveData(move) {
    if (
      !isRecord(move) ||
      typeof move.name !== "string" ||
      !isValidResourceUrl(move.url, "move", "[a-z0-9-]+")
    ) {
      return Promise.reject(new Error("A referência do golpe é inválida."));
    }
    return loadCachedDetail(
      "moves",
      move.name,
      move.url,
      (payload) => normalizeMove(payload, move.name),
      (data) =>
        isRecord(data) &&
        data.name === move.name &&
        typeof data.displayName === "string" &&
        typeof data.type === "string" &&
        typeof data.category === "string" &&
        (data.power === null || Number.isInteger(data.power)) &&
        (data.accuracy === null || Number.isInteger(data.accuracy))
    );
  }

  function normalizeEvolutionDetails(details) {
    return details.map((detail) => {
      if (!isRecord(detail) || !isRecord(detail.trigger) || typeof detail.trigger.name !== "string") {
        throw new Error("A PokéAPI retornou uma condição de evolução inválida.");
      }
      const referenceName = (value) =>
        isRecord(value) && typeof value.name === "string" ? value.name : null;
      return {
        trigger: detail.trigger.name,
        minLevel: Number.isInteger(detail.min_level) ? detail.min_level : null,
        item: referenceName(detail.item),
        heldItem: referenceName(detail.held_item),
        timeOfDay: typeof detail.time_of_day === "string" ? detail.time_of_day : null,
        minHappiness: Number.isInteger(detail.min_happiness) ? detail.min_happiness : null,
        location: referenceName(detail.location),
        knownMove: referenceName(detail.known_move),
        knownMoveType: referenceName(detail.known_move_type),
        partySpecies: referenceName(detail.party_species),
        partyType: referenceName(detail.party_type),
        tradeSpecies: referenceName(detail.trade_species),
        gender: Number.isInteger(detail.gender) ? detail.gender : null,
        needsOverworldRain: detail.needs_overworld_rain === true,
        turnUpsideDown: detail.turn_upside_down === true
      };
    });
  }

  function normalizeEvolutionNode(node) {
    if (
      !isRecord(node) ||
      !isRecord(node.species) ||
      typeof node.species.name !== "string" ||
      !isSpeciesUrl(node.species.url) ||
      !Array.isArray(node.evolves_to)
    ) {
      throw new Error("A PokéAPI retornou uma linha evolutiva inválida.");
    }

    const nationalNumber = getNationalNumber({ speciesUrl: node.species.url });
    return {
      nationalNumber,
      speciesName: node.species.name,
      evolvesTo: node.evolves_to.map((child) => ({
        details: normalizeEvolutionDetails(
          Array.isArray(child.evolution_details) ? child.evolution_details : []
        ),
        species: normalizeEvolutionNode(child)
      }))
    };
  }

  function isValidEvolutionNode(node) {
    return (
      isRecord(node) &&
      Number.isInteger(node.nationalNumber) &&
      typeof node.speciesName === "string" &&
      Array.isArray(node.evolvesTo) &&
      node.evolvesTo.every(
        (edge) =>
          isRecord(edge) &&
          Array.isArray(edge.details) &&
          edge.details.every((detail) => isRecord(detail)) &&
          isValidEvolutionNode(edge.species)
      )
    );
  }

  function loadEvolutionChain(url) {
    if (!isValidResourceUrl(url, "evolution-chain", "\\d+")) {
      return Promise.reject(new Error("A URL da linha evolutiva é inválida."));
    }
    const match = url.match(/\/evolution-chain\/(\d+)\/?$/);
    const chainId = match[1];
    return loadCachedDetail(
      "evolutionChains",
      chainId,
      url,
      (payload) => {
        if (!isRecord(payload) || !isRecord(payload.chain)) {
          throw new Error("A PokéAPI não retornou a linha evolutiva.");
        }
        return { id: payload.id, root: normalizeEvolutionNode(payload.chain) };
      },
      (data) =>
        isRecord(data) &&
        data.id === Number(chainId) &&
        isValidEvolutionNode(data.root)
    );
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
    DETAIL_CACHE_KEY,
    EXPECTED_ENTRY_COUNT,
    POKEMON_CACHE_KEY,
    POKEDEX_NAME,
    getNationalNumber,
    loadAbilityData,
    loadEvolutionChain,
    loadMoveData,
    loadPokemonData,
    loadPokemonDataByNumber,
    loadPokemonProfile,
    loadSpeciesName,
    loadSpeciesProfile,
    loadUnovaDex
  });
})();
