(function () {
  "use strict";

  const STORAGE_KEY = "pokemon-black-team-planner";
  const TEAM_BUILDER_STORAGE_KEY = "pokemon-black-team-builder-v1";
  const TEAM_BUILDER_SCHEMA_VERSION = 1;

  function createDefaultProgress() {
    return {
      captured: {},
      evolutions: {},
      natures: {},
      abilities: {},
      moves: {},
      items: {},
      journey: {},
      profile: {
        name: "",
        ball: "poke"
      }
    };
  }

  function loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        return createDefaultProgress();
      }

      const parsed = JSON.parse(saved);
      return {
        ...createDefaultProgress(),
        ...parsed
      };
    } catch (error) {
      console.error("Não foi possível carregar o progresso:", error);
      return createDefaultProgress();
    }
  }

  function saveProgress(progress) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      return true;
    } catch (error) {
      console.error("Não foi possível salvar o progresso:", error);
      return false;
    }
  }

  function createDefaultTeamBuilderState() {
    return {
      nextTeamNumber: 2,
      activeTeamId: "team-1",
      teams: [{ id: "team-1", name: "Equipe 1", pokemonNumbers: [] }]
    };
  }

  function isValidTeamBuilderState(state) {
    if (
      !state ||
      typeof state !== "object" ||
      state.version !== TEAM_BUILDER_SCHEMA_VERSION ||
      !Number.isSafeInteger(state.nextTeamNumber) ||
      state.nextTeamNumber < 2 ||
      typeof state.activeTeamId !== "string" ||
      !Array.isArray(state.teams) ||
      state.teams.length === 0
    ) {
      return false;
    }

    const teamIds = new Set();
    const teamExists = state.teams.every((team) => {
      if (
        !team ||
        typeof team !== "object" ||
        typeof team.id !== "string" ||
        !team.id ||
        teamIds.has(team.id) ||
        typeof team.name !== "string" ||
        !team.name.trim() ||
        team.name.length > 24 ||
        !Array.isArray(team.pokemonNumbers) ||
        team.pokemonNumbers.length > 6
      ) {
        return false;
      }

      teamIds.add(team.id);
      return (
        team.pokemonNumbers.every(
          (number) => Number.isSafeInteger(number) && number > 0
        ) &&
        new Set(team.pokemonNumbers).size === team.pokemonNumbers.length
      );
    });

    return teamExists && teamIds.has(state.activeTeamId);
  }

  function loadTeamBuilderState() {
    try {
      const saved = localStorage.getItem(TEAM_BUILDER_STORAGE_KEY);
      if (saved === null) {
        return {
          state: createDefaultTeamBuilderState(),
          persistenceAvailable: true
        };
      }

      const parsed = JSON.parse(saved);
      if (!isValidTeamBuilderState(parsed)) {
        console.error(
          "Os dados salvos do Team Builder são inválidos; eles não foram alterados."
        );
        return {
          state: createDefaultTeamBuilderState(),
          persistenceAvailable: false
        };
      }

      return {
        state: {
          nextTeamNumber: parsed.nextTeamNumber,
          activeTeamId: parsed.activeTeamId,
          teams: parsed.teams.map((team) => ({
            id: team.id,
            name: team.name,
            pokemonNumbers: [...team.pokemonNumbers]
          }))
        },
        persistenceAvailable: true
      };
    } catch (error) {
      console.error("Não foi possível carregar as equipes do Team Builder:", error);
      return {
        state: createDefaultTeamBuilderState(),
        persistenceAvailable: false
      };
    }
  }

  function saveTeamBuilderState(state) {
    if (
      !state ||
      typeof state !== "object" ||
      !Array.isArray(state.teams)
    ) {
      console.error("Não foi possível salvar: o estado do Team Builder é inválido.");
      return false;
    }

    const payload = {
      version: TEAM_BUILDER_SCHEMA_VERSION,
      nextTeamNumber: state.nextTeamNumber,
      activeTeamId: state.activeTeamId,
      teams: state.teams.map((team) => ({
        id: team.id,
        name: team.name,
        pokemonNumbers: [...team.pokemonNumbers]
      }))
    };

    if (!isValidTeamBuilderState(payload)) {
      console.error("Não foi possível salvar: o estado do Team Builder é inválido.");
      return false;
    }

    try {
      localStorage.setItem(TEAM_BUILDER_STORAGE_KEY, JSON.stringify(payload));
      return true;
    } catch (error) {
      console.error("Não foi possível salvar as equipes do Team Builder:", error);
      return false;
    }
  }

  window.PokemonBlackStorage = Object.freeze({
    STORAGE_KEY,
    TEAM_BUILDER_STORAGE_KEY,
    createDefaultProgress,
    loadProgress,
    saveProgress,
    createDefaultTeamBuilderState,
    loadTeamBuilderState,
    saveTeamBuilderState
  });
})();
