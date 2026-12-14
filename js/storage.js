(function () {
  "use strict";

  const STORAGE_KEY = "pokemon-black-team-planner";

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

  window.PokemonBlackStorage = Object.freeze({
    STORAGE_KEY,
    createDefaultProgress,
    loadProgress,
    saveProgress
  });
})();
