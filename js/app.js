(function () {
  "use strict";

  const navItems = Array.from(document.querySelectorAll(".nav-item"));
  const views = Array.from(document.querySelectorAll(".view"));
  const sidebar = document.querySelector(".sidebar");
  const menuButton = document.getElementById("menu-button");
  const toastRegion = document.getElementById("toast-region");
  const pokedexApiStatus = document.getElementById("pokedex-api-status");
  const pokedexApiStatusText = document.getElementById("pokedex-api-status-text");
  const pokedexSearch = document.getElementById("pokedex-search");
  const pokedexTypeFilter = document.getElementById("pokedex-type-filter");
  const pokedexSort = document.getElementById("pokedex-sort");
  const pokedexLoadStatus = document.getElementById("pokedex-load-status");
  const pokedexRetryButton = document.getElementById("pokedex-retry");
  const pokedexResultCount = document.getElementById("pokedex-result-count");
  const pokedexGrid = document.getElementById("pokedex-grid");
  const pokedexEmpty = document.getElementById("pokedex-empty");
  const pokedexLoadMoreButton = document.getElementById("pokedex-load-more");
  const exportButton = document.getElementById("export-button");
  const importButton = document.getElementById("import-button");
  const importFile = document.getElementById("import-file");
  const resetButton = document.getElementById("reset-button");
  const teamGrid = document.getElementById("team-grid");
  const trainerNameDisplay = document.getElementById("trainer-name");
  const trainerFooterName = document.getElementById("trainer-footer-name");
  const trainerBallIcon = document.getElementById("trainer-ball-icon");
  const trainerEditButton = document.getElementById("trainer-edit-button");
  const trainerDialog = document.getElementById("trainer-dialog");
  const trainerForm = document.getElementById("trainer-form");
  const trainerNameInput = document.getElementById("trainer-name-input");
  const trainerBallOptionsElement = document.getElementById("trainer-ball-options");
  const trainerFormError = document.getElementById("trainer-form-error");
  const trainerDialogClose = document.getElementById("trainer-dialog-close");
  const trainerDialogCancel = document.getElementById("trainer-dialog-cancel");
  const moveFilters = document.getElementById("move-filters");
  const moveGrid = document.getElementById("move-grid");
  const moveSummary = document.getElementById("move-summary");
  const moveCorrection = document.getElementById("move-correction");
  const natureGrid = document.getElementById("nature-grid");
  const itemFilters = document.getElementById("item-filters");
  const itemGrid = document.getElementById("item-grid");
  const itemSummary = document.getElementById("item-summary");
  const checklistFilters = document.getElementById("checklist-filters");
  const checklistGroups = document.getElementById("checklist-groups");
  const checklistCount = document.getElementById("checklist-count");
  const checklistProgress = document.getElementById("checklist-progress");
  const checklistProgressFill = document.getElementById("checklist-progress-fill");
  const checklistPercent = document.getElementById("checklist-percent");
  const checklistSummary = document.getElementById("checklist-summary");
  const journeyTimeline = document.getElementById("journey-timeline");
  const journeyCheckpointCount = document.getElementById("journey-checkpoint-count");
  const journeyCheckpointProgress = document.getElementById("journey-checkpoint-progress");
  const journeyCheckpointFill = document.getElementById("journey-checkpoint-fill");
  const journeyCheckpointPercent = document.getElementById("journey-checkpoint-percent");
  const dashboardJourneyProgress = document.getElementById("journey-progress");
  const dashboardJourneyFill = document.getElementById("journey-progress-fill");
  const dashboardJourneyPercent = document.getElementById("journey-percent");
  const dashboardTeamSlots = document.getElementById("dashboard-team-slots");
  const dashboardCaptureCount = document.getElementById("dashboard-capture-count");
  const dashboardCaptureProgress = document.getElementById("dashboard-capture-progress");
  const dashboardCaptureFill = document.getElementById("dashboard-capture-fill");
  const dashboardObjectiveNumber = document.getElementById("dashboard-objective-number");
  const dashboardObjectiveLabel = document.getElementById("dashboard-objective-label");
  const dashboardObjectiveTitle = document.getElementById("dashboard-objective-title");
  const dashboardObjectiveLocation = document.getElementById("dashboard-objective-location");
  const dashboardObjectiveDescription = document.getElementById("dashboard-objective-description");
  const dashboardChecklistCount = document.getElementById("dashboard-checklist-count");
  const dashboardChecklistProgress = document.getElementById("dashboard-checklist-progress");
  const dashboardChecklistFill = document.getElementById("dashboard-checklist-fill");
  const dashboardChecklistPercent = document.getElementById("dashboard-checklist-percent");
  const captureGrid = document.getElementById("capture-grid");
  const captureCount = document.getElementById("capture-count");
  const captureProgress = document.getElementById("capture-progress");
  const captureProgressFill = document.getElementById("capture-progress-fill");
  const capturePercent = document.getElementById("capture-percent");
  const evolutionGrid = document.getElementById("evolution-grid");
  const evolutionCount = document.getElementById("evolution-count");
  const evolutionProgress = document.getElementById("evolution-progress");
  const evolutionProgressFill = document.getElementById("evolution-progress-fill");
  const evolutionPercent = document.getElementById("evolution-percent");
  const trainerBallChoices = [
    { id: "poke", name: "Poké Ball" },
    { id: "great", name: "Great Ball" },
    { id: "ultra", name: "Ultra Ball" },
    { id: "master", name: "Master Ball" },
    { id: "premier", name: "Premier Ball" },
    { id: "luxury", name: "Luxury Ball" },
    { id: "heal", name: "Heal Ball" },
    { id: "quick", name: "Quick Ball" },
    { id: "dusk", name: "Dusk Ball" },
    { id: "dive", name: "Dive Ball" },
    { id: "net", name: "Net Ball" },
    { id: "timer", name: "Timer Ball" }
  ];
  const pokedexTypeNames = {
    normal: "Normal",
    fighting: "Lutador",
    flying: "Voador",
    poison: "Veneno",
    ground: "Terra",
    rock: "Pedra",
    bug: "Inseto",
    ghost: "Fantasma",
    steel: "Aço",
    fire: "Fogo",
    water: "Água",
    grass: "Grama",
    electric: "Elétrico",
    psychic: "Psíquico",
    ice: "Gelo",
    dragon: "Dragão",
    dark: "Sombrio"
  };
  const pokedexPageSize = 24;

  let progress = window.PokemonBlackStorage.loadProgress();
  let selectedMoveFilter = "all";
  let selectedItemFilter = "all";
  let selectedChecklistFilter = "all";
  let selectedTrainerBall = "poke";
  let dashboardChecklistTotals = { completed: 0, total: 0 };
  let pokedexEntries = null;
  let pokedexDetailsByNationalNumber = new Map();
  let pokedexPortugueseNames = new Map();
  let pokedexLoadedSpeciesNames = new Set();
  let pokedexFailedNumbers = new Set();
  let pokedexStalePokemonNumbers = new Set();
  let pokedexStaleNameNumbers = new Set();
  let pokedexViewPromise = null;
  let pokedexRenderVersion = 0;
  let pokedexSearchTimer = null;
  let pokedexVisibleCount = pokedexPageSize;
  let pokedexAllTypesLoaded = false;

  function createTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    element.textContent = text;
    return element;
  }

  function renderDashboard() {
    const pokemon = window.PokemonBlackData.pokemon;
    const capturedCount = pokemon.filter(
      (entry) => isRecord(progress.captured) && progress.captured[entry.id] === true
    ).length;
    dashboardCaptureCount.textContent =
      `${capturedCount} / ${pokemon.length} CAPTURADOS`;
    dashboardCaptureProgress.setAttribute("aria-valuemax", String(pokemon.length));
    dashboardCaptureProgress.setAttribute("aria-valuenow", String(capturedCount));
    dashboardCaptureFill.style.width =
      `${pokemon.length === 0 ? 0 : Math.round((capturedCount / pokemon.length) * 100)}%`;
    dashboardTeamSlots.replaceChildren(
      ...pokemon.map((entry) => {
        const captured = isRecord(progress.captured) && progress.captured[entry.id] === true;
        const captureName = entry.capture.baseSpecies.en;
        const slot = document.createElement("button");
        slot.type = "button";
        slot.className = `team-slot${captured ? " team-slot-captured" : ""}`;
        slot.setAttribute(
          "aria-label",
          `${captureName}, parceiro planejado ${entry.names.en}: ${captured ? "capturado" : "ainda não capturado"}. Abrir fichas da equipe.`
        );
        slot.title =
          `${captureName} → ${entry.names.en} · ${captured ? "Capturado" : "Pendente"}`;

        const image = document.createElement("img");
        image.src = window.PokemonBlackData.images[entry.id].captureSprite;
        image.alt = "";
        image.loading = "lazy";
        image.addEventListener("error", () => {
          image.hidden = true;
        });
        slot.append(
          image,
          createTextElement("span", "team-slot-name", captureName)
        );
        slot.addEventListener("click", () => setActiveView("team"));
        return slot;
      })
    );

    const stages = window.PokemonBlackData.journeyStages;
    const nextStageIndex = stages.findIndex(
      (stage) => !isRecord(progress.journey) || progress.journey[stage.id] !== true
    );
    if (nextStageIndex === -1) {
      dashboardObjectiveNumber.textContent = "✓";
      dashboardObjectiveLabel.textContent = "JORNADA CONCLUÍDA";
      dashboardObjectiveTitle.textContent = "A aventura está completa";
      dashboardObjectiveLocation.textContent = "Todos os marcos do roteiro foram concluídos.";
      dashboardObjectiveDescription.textContent =
        "Você concluiu a história principal e o trecho pós-Liga planejado.";
    } else {
      const nextStage = stages[nextStageIndex];
      dashboardObjectiveNumber.textContent = String(nextStageIndex + 1).padStart(2, "0");
      dashboardObjectiveLabel.textContent =
        `PRÓXIMO MARCO · ${nextStageIndex + 1} / ${stages.length}`;
      dashboardObjectiveTitle.textContent = nextStage.title;
      dashboardObjectiveLocation.textContent = nextStage.location;
      dashboardObjectiveDescription.textContent = nextStage.story;
    }

    const { completed, total } = dashboardChecklistTotals;
    const checklistPercent = total === 0 ? 0 : Math.round((completed / total) * 100);
    dashboardChecklistCount.textContent = `${completed} / ${total} tarefas concluídas`;
    dashboardChecklistPercent.textContent = `${checklistPercent}%`;
    dashboardChecklistProgress.setAttribute("aria-valuenow", String(checklistPercent));
    dashboardChecklistFill.style.width = `${checklistPercent}%`;
  }

  function formatPokemonName(name) {
    if (name.ptBr && name.ptBr !== name.en) {
      return `${name.en} — ${name.ptBr}`;
    }
    return name.en;
  }

  function formatLocation(location) {
    if (location.ptBr && location.ptBr !== location.en) {
      return `${location.ptBr} (${location.en})`;
    }
    return location.en;
  }

  function renderEvolution(evolution) {
    const track = createTextElement("div", "evolution-track", "");

    evolution.forEach((stage, index) => {
      if (index > 0) {
        const transition = document.createElement("span");
        transition.className = "evolution-transition";
        transition.append(
          createTextElement("span", "evolution-level", `Nv. ${stage.level}`),
          createTextElement("span", "evolution-arrow", "→")
        );
        track.appendChild(transition);
      }

      const stageName = createTextElement(
        "span",
        "evolution-stage",
        formatPokemonName(stage.names)
      );
      if (index === evolution.length - 1) {
        stageName.classList.add("final-stage");
      }
      track.appendChild(stageName);
    });

    return track;
  }

  function renderAbilities(abilities) {
    const group = createTextElement("div", "pokemon-detail-group", "");
    group.appendChild(createTextElement("h4", "", "Habilidades"));

    const abilityList = createTextElement("div", "ability-list", "");
    abilities.forEach((ability) => {
      const abilityChip = createTextElement(
        "div",
        `ability-chip${ability.preferred ? " preferred" : ""}`,
        ""
      );
      const abilityName = ability.names.ptBr
        ? `${ability.names.en} — ${ability.names.ptBr}`
        : ability.names.en;
      abilityChip.appendChild(createTextElement("strong", "", abilityName));

      const tags = createTextElement("span", "ability-tags", "");
      tags.appendChild(
        createTextElement(
          "span",
          "ability-kind",
          ability.kind === "hidden" ? "OCULTA" : "PADRÃO"
        )
      );
      if (ability.preferred) {
        tags.appendChild(createTextElement("span", "preferred-tag", "PREFERIDA"));
      }
      if (!ability.names.ptBr) {
        tags.appendChild(
          createTextElement("span", "translation-note", "PT-BR não verificada")
        );
      }
      abilityChip.appendChild(tags);
      abilityList.appendChild(abilityChip);
    });

    group.appendChild(abilityList);
    return group;
  }

  function renderCapture(capture) {
    const group = createTextElement("div", "pokemon-detail-group", "");
    group.appendChild(createTextElement("h4", "", "Captura"));
    group.appendChild(
      createTextElement(
        "p",
        "capture-method",
        `${capture.baseSpecies.en} · ${capture.method.ptBr || capture.method.en}`
      )
    );

    if (capture.locations.length > 0) {
      const recommended = capture.locations.filter((location) => location.recommended);
      const otherLocations = capture.locations.filter((location) => !location.recommended);
      const locationLabel =
        recommended.length > 1 ? "Locais recomendados" : "Local recomendado";
      const locationSummary = createTextElement(
        "p",
        "capture-location",
        `${locationLabel}: ${recommended.map(formatLocation).join(", ")}`
      );
      group.appendChild(locationSummary);

      if (capture.levelRange) {
        const levels = createTextElement(
          "p",
          "capture-levels",
          `Níveis no local recomendado: ${capture.levelRange.min}–${capture.levelRange.max}`
        );
        group.appendChild(levels);
      }

      if (otherLocations.length > 0) {
        group.appendChild(
          createTextElement(
            "p",
            "capture-alternatives",
            `Também encontrado em: ${otherLocations.map(formatLocation).join(", ")}`
          )
        );
      }
    } else {
      group.appendChild(
        createTextElement(
          "p",
          "capture-location",
          "Tepig é escolhido como inicial; não é um encontro selvagem."
        )
      );
    }

    return group;
  }

  function createPokemonCard(pokemon) {
    const card = document.createElement("details");
    card.className = "pokemon-card";

    const summary = document.createElement("summary");
    summary.className = "pokemon-card-summary";

    const imagePanel = createTextElement("div", "pokemon-image-panel", "");
    const image = document.createElement("img");
    image.className = "pokemon-artwork";
    image.src = window.PokemonBlackData.images[pokemon.id].artwork;
    image.alt = `${pokemon.names.en} official artwork`;
    image.loading = "lazy";
    image.dataset.fallbackSrc = window.PokemonBlackData.images[pokemon.id].sprite;

    const imageFallback = createTextElement(
      "span",
      "pokemon-image-fallback",
      "SPRITE INDISPONÍVEL"
    );
    imageFallback.hidden = true;

    image.addEventListener("error", () => {
      if (!image.dataset.fallbackAttempted) {
        image.dataset.fallbackAttempted = "true";
        image.src = image.dataset.fallbackSrc;
        return;
      }

      image.hidden = true;
      imageFallback.hidden = false;
    });

    imagePanel.append(image, imageFallback);

    const cardSummary = createTextElement("div", "pokemon-card-copy", "");
    cardSummary.appendChild(
      createTextElement(
        "span",
        "pokemon-dex-number",
        `UNOVA #${String(pokemon.unovaDex).padStart(3, "0")} · NATIONAL #${pokemon.nationalDex}`
      )
    );
    cardSummary.appendChild(
      createTextElement("h3", "pokemon-name", formatPokemonName(pokemon.names))
    );

    const typeList = createTextElement("div", "pokemon-type-list", "");
    pokemon.types.forEach((type) => {
      typeList.appendChild(
        createTextElement(
          "span",
          `pokemon-type type-${type.id}`,
          `${type.names.en} · ${type.names.ptBr}`
        )
      );
    });
    cardSummary.appendChild(typeList);
    const openLabel = createTextElement("span", "open-card-label", "ABRIR FICHA");
    cardSummary.appendChild(openLabel);

    summary.append(imagePanel, cardSummary);
    card.appendChild(summary);
    card.addEventListener("toggle", () => {
      openLabel.textContent = card.open ? "FECHAR FICHA" : "ABRIR FICHA";
    });

    const body = createTextElement("div", "pokemon-card-body", "");
    const evolutionGroup = createTextElement("div", "pokemon-detail-group", "");
    evolutionGroup.appendChild(createTextElement("h4", "", "Linha evolutiva"));
    evolutionGroup.appendChild(renderEvolution(pokemon.evolution));

    body.append(evolutionGroup, renderCapture(pokemon.capture), renderAbilities(pokemon.abilities));
    card.appendChild(body);

    return card;
  }

  function renderTeam() {
    teamGrid.replaceChildren(
      ...window.PokemonBlackData.pokemon.map(createPokemonCard)
    );
  }

  function renderCaptureCard(pokemon) {
    const capture = pokemon.capture;
    const captured = isRecord(progress.captured) && progress.captured[pokemon.id] === true;
    const card = createTextElement(
      "article",
      `capture-card${captured ? " capture-card-complete" : ""}`,
      ""
    );
    const heading = createTextElement("div", "capture-card-heading", "");
    const image = document.createElement("img");
    image.src = window.PokemonBlackData.images[pokemon.id].captureSprite;
    image.alt = "";
    image.loading = "lazy";
    image.addEventListener("error", () => {
      image.hidden = true;
    });

    const headingCopy = createTextElement("div", "capture-card-copy", "");
    headingCopy.append(
      createTextElement("h3", "", capture.baseSpecies.en),
      createTextElement(
        "p",
        "",
        capture.baseSpecies.en === pokemon.names.en
          ? "Pokémon inicial planejado"
          : `Evolui para ${pokemon.names.en}`
      )
    );
    heading.append(
      image,
      headingCopy,
      createTextElement(
        "span",
        "capture-card-status",
        captured ? "CAPTURADO" : "PENDENTE"
      )
    );

    const status = document.createElement("label");
    status.className = "capture-status-toggle";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = captured;
    checkbox.setAttribute("aria-label", `Marcar ${capture.baseSpecies.en} como capturado`);
    checkbox.addEventListener("change", () => {
      persistCapture(pokemon, checkbox.checked);
    });
    status.append(
      checkbox,
      createTextElement(
        "span",
        "",
        captured ? "Captura concluída" : "Marcar captura como concluída"
      )
    );

    const details = renderCapture(capture);
    details.classList.add("capture-card-details");
    card.append(heading, details, status);
    return card;
  }

  function renderCaptures() {
    const pokemon = window.PokemonBlackData.pokemon;
    const captured = pokemon.filter(
      (entry) => isRecord(progress.captured) && progress.captured[entry.id] === true
    ).length;
    const percent = pokemon.length === 0
      ? 0
      : Math.round((captured / pokemon.length) * 100);

    captureCount.textContent = `${captured} / ${pokemon.length} capturados`;
    captureProgress.setAttribute("aria-valuemax", String(pokemon.length));
    captureProgress.setAttribute("aria-valuenow", String(captured));
    captureProgressFill.style.width = `${percent}%`;
    capturePercent.textContent = `${percent}%`;
    captureGrid.replaceChildren(...pokemon.map(renderCaptureCard));
  }

  function renderEvolutionCard(pokemon) {
    const card = createTextElement("article", "evolution-card", "");
    const heading = createTextElement("div", "evolution-card-heading", "");
    heading.append(
      createTextElement("span", "evolution-card-kicker", "LINHA EVOLUTIVA"),
      createTextElement("h3", "", pokemon.names.en)
    );
    const milestones = createTextElement("div", "evolution-milestones", "");

    pokemon.evolution.slice(1).forEach((stage, index) => {
      const previousStage = pokemon.evolution[index];
      const completed =
        isRecord(progress.evolutions) &&
        isRecord(progress.evolutions[pokemon.id]) &&
        progress.evolutions[pokemon.id][stage.id] === true;
      const row = createTextElement(
        "label",
        `evolution-milestone${completed ? " evolution-milestone-complete" : ""}`,
        ""
      );
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = completed;
      checkbox.setAttribute(
        "aria-label",
        `Marcar evolução para ${stage.names.en} como concluída`
      );
      checkbox.addEventListener("change", () => {
        updateChecklistMap(
          "evolutions",
          pokemon.id,
          String(stage.id),
          checkbox.checked,
          checkbox.checked
            ? `${stage.names.en} marcado como evolução concluída.`
            : "Evolução desmarcada."
        );
      });
      row.append(
        checkbox,
        createTextElement(
          "span",
          "",
          `${previousStage.names.en} → ${stage.names.en}${stage.level ? ` · Nv. ${stage.level}` : ""}`
        )
      );
      milestones.appendChild(row);
    });

    card.append(
      heading,
      renderEvolution(pokemon.evolution),
      milestones
    );
    return card;
  }

  function renderEvolutions() {
    const pokemon = window.PokemonBlackData.pokemon;
    const total = pokemon.reduce(
      (sum, entry) => sum + Math.max(entry.evolution.length - 1, 0),
      0
    );
    const completed = pokemon.reduce(
      (sum, entry) =>
        sum +
        entry.evolution.slice(1).filter(
          (stage) =>
            isRecord(progress.evolutions) &&
            isRecord(progress.evolutions[entry.id]) &&
            progress.evolutions[entry.id][stage.id] === true
        ).length,
      0
    );
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    evolutionCount.textContent = `${completed} / ${total} concluídas`;
    evolutionProgress.setAttribute("aria-valuenow", String(percent));
    evolutionProgressFill.style.width = `${percent}%`;
    evolutionPercent.textContent = `${percent}%`;
    evolutionGrid.replaceChildren(...pokemon.map(renderEvolutionCard));
  }

  function getMovePhaseLabel(phase) {
    const labels = {
      preLeague: "PRÉ-LIGA",
      lateGame: "FIM DE JOGO",
      postLeague: "PÓS-LIGA"
    };
    return labels[phase];
  }

  function createMoveCard(pokemon, move) {
    const acquisition = move.users[pokemon.id];
    if (!acquisition) {
      throw new Error(`Missing ${move.id} acquisition data for ${pokemon.id}.`);
    }

    const card = createTextElement("article", "move-card", "");
    const heading = createTextElement("div", "move-card-heading", "");
    const title = createTextElement(
      "h3",
      "move-name",
      `${move.names.en} — ${move.names.ptBr}`
    );
    const badges = createTextElement("div", "move-badges", "");
    badges.append(
      createTextElement(
        "span",
        `move-type type-${move.type.en.toLowerCase()}`,
        `${move.type.en} · ${move.type.ptBr}`
      ),
      createTextElement(
        "span",
        `move-phase availability-${acquisition.phase}`,
        getMovePhaseLabel(acquisition.phase)
      )
    );
    heading.append(title, badges);

    const statistics = createTextElement("div", "move-stat-grid", "");
    const statEntries = [
      ["Categoria", move.category.ptBr],
      [
        "Potência",
        typeof move.power === "string" ? move.powerPtBr : move.power === null ? "—" : move.power
      ],
      ["Precisão", move.accuracy === null ? "—" : `${move.accuracy}%`],
      ["PP", move.pp]
    ];
    statEntries.forEach(([label, value]) => {
      const stat = createTextElement("div", "move-stat", "");
      stat.append(
        createTextElement("span", "", label),
        createTextElement("strong", "", String(value))
      );
      statistics.appendChild(stat);
    });

    const obtaining = createTextElement("div", "move-obtaining", "");
    const obtainingLabel = createTextElement("span", "move-detail-label", "COMO OBTER");
    const itemLabel = acquisition.item
      ? createTextElement("span", "move-item-label", acquisition.item)
      : null;
    const details = createTextElement(
      "p",
      "move-obtaining-description",
      acquisition.descriptionPtBr
    );
    obtaining.appendChild(obtainingLabel);
    if (itemLabel) {
      obtaining.appendChild(itemLabel);
    }
    obtaining.appendChild(details);

    const user = createTextElement(
      "span",
      "move-user-label",
      `USUÁRIO · ${pokemon.names.en}`
    );
    card.append(heading, statistics, obtaining, user);
    return card;
  }

  function renderMoveCards() {
    const movesById = new Map(
      window.PokemonBlackData.moves.map((move) => [move.id, move])
    );
    const selectedPlans =
      selectedMoveFilter === "all"
        ? window.PokemonBlackData.movePlans
        : window.PokemonBlackData.movePlans.filter(
            (plan) => plan.pokemonId === selectedMoveFilter
          );
    const pokemonById = new Map(
      window.PokemonBlackData.pokemon.map((pokemon) => [pokemon.id, pokemon])
    );
    const cards = [];

    selectedPlans.forEach((plan) => {
      const pokemon = pokemonById.get(plan.pokemonId);
      if (!pokemon) {
        throw new Error(`Missing Pokémon data for move plan ${plan.pokemonId}.`);
      }

      plan.moveIds.forEach((moveId) => {
        const move = movesById.get(moveId);
        if (!move) {
          throw new Error(`Missing move definition for ${moveId}.`);
        }
        cards.push(createMoveCard(pokemon, move));
      });
    });

    moveGrid.replaceChildren(...cards);
    const moveCount = cards.length;
    if (selectedMoveFilter === "all") {
      const uniqueMoveCount = new Set(
        window.PokemonBlackData.movePlans.flatMap((plan) => plan.moveIds)
      ).size;
      moveSummary.textContent =
        `${moveCount} golpes planejados · ${uniqueMoveCount} diferentes`;
    } else {
      const pokemon = pokemonById.get(selectedMoveFilter);
      moveSummary.textContent = `${moveCount} golpes para ${pokemon.names.en}`;
    }
  }

  function renderMoveCorrection() {
    const correction = window.PokemonBlackData.moveCorrections[0];
    if (!correction) {
      moveCorrection.hidden = true;
      return;
    }

    const pokemon = window.PokemonBlackData.pokemon.find(
      (entry) => entry.id === correction.pokemonId
    );
    const replacement = window.PokemonBlackData.moves.find(
      (entry) => entry.id === correction.replacementMoveId
    );
    if (!pokemon || !replacement) {
      throw new Error("Move correction references unknown Pokémon or move data.");
    }

    moveCorrection.append(
      createTextElement("strong", "", "Ajuste de compatibilidade"),
      createTextElement(
        "p",
        "",
        `${pokemon.names.en}: ${correction.reasonPtBr} Substituído por ${replacement.names.en} — ${replacement.names.ptBr}.`
      )
    );
  }

  function renderMoves() {
    const totalMoveCount = window.PokemonBlackData.movePlans.reduce(
      (sum, plan) => sum + plan.moveIds.length,
      0
    );
    const filters = [
      {
        id: "all",
        label: `Todos · ${totalMoveCount}`
      },
      ...window.PokemonBlackData.movePlans.map((plan) => {
        const pokemon = window.PokemonBlackData.pokemon.find(
          (entry) => entry.id === plan.pokemonId
        );
        return {
          id: plan.pokemonId,
          label: `${pokemon.names.en} · ${plan.moveIds.length}`
        };
      })
    ];

    moveFilters.replaceChildren(
      ...filters.map((filter) => {
        const button = createTextElement(
          "button",
          "move-filter",
          filter.label
        );
        button.type = "button";
        button.dataset.filter = filter.id;
        button.setAttribute(
          "aria-pressed",
          String(filter.id === selectedMoveFilter)
        );
        button.addEventListener("click", () => {
          selectedMoveFilter = filter.id;
          moveFilters.querySelectorAll(".move-filter").forEach((item) => {
            item.setAttribute(
              "aria-pressed",
              String(item.dataset.filter === selectedMoveFilter)
            );
          });
          renderMoveCards();
        });
        return button;
      })
    );

    renderMoveCorrection();
    renderMoveCards();
  }

  function getNatureName(nature) {
    return nature.ptBr ? `${nature.en} — ${nature.ptBr}` : nature.en;
  }

  function getNatureStatLabel(stat) {
    const labels = {
      attack: "Ataque",
      defense: "Defesa",
      speed: "Velocidade",
      "special-attack": "Ataque Especial",
      "special-defense": "Defesa Especial"
    };
    return labels[stat];
  }

  function getNatureSelection(pokemonId) {
    if (!progress.natures || typeof progress.natures !== "object") {
      return "";
    }

    const natureId = progress.natures[pokemonId];
    return window.PokemonBlackData.natureCatalog.some(
      (nature) => nature.id === natureId
    )
      ? natureId
      : "";
  }

  function persistNatureSelection(pokemonId, natureId) {
    const previousNatures = progress.natures;
    const nextNatures =
      previousNatures &&
      typeof previousNatures === "object" &&
      !Array.isArray(previousNatures)
        ? { ...previousNatures }
        : {};

    if (natureId) {
      nextNatures[pokemonId] = natureId;
    } else {
      delete nextNatures[pokemonId];
    }
    progress.natures = nextNatures;

    if (!window.PokemonBlackStorage.saveProgress(progress)) {
      progress.natures = previousNatures;
      showToast("Não foi possível salvar a Nature. Verifique o armazenamento do navegador.");
      renderNatures();
      return;
    }

    renderNatures();
    renderChecklist();
    showToast(natureId ? "Nature salva neste dispositivo." : "Seleção de Nature removida.");
  }

  function renderNatureCard(pokemon, plan, naturesById) {
    const card = createTextElement("article", "nature-card", "");
    const heading = createTextElement("div", "nature-card-heading", "");
    heading.append(
      createTextElement("span", "nature-pokemon-label", "POKÉMON DA EQUIPE"),
      createTextElement("h3", "nature-pokemon-name", formatPokemonName(pokemon.names))
    );

    const recommendations = createTextElement("div", "nature-recommendations", "");
    [
      { id: plan.recommended, label: "RECOMENDADA", className: "recommended" },
      { id: plan.alternative, label: "ALTERNATIVA", className: "alternative" }
    ].forEach((recommendation) => {
      const nature = naturesById.get(recommendation.id);
      if (!nature) {
        throw new Error(`Missing nature definition for ${recommendation.id}.`);
      }

      const item = createTextElement(
        "div",
        `nature-recommendation ${recommendation.className}`,
        ""
      );
      item.append(
        createTextElement("span", "nature-recommendation-label", recommendation.label),
        createTextElement("strong", "", getNatureName(nature)),
        createTextElement("p", "", plan.reasons[recommendation.id])
      );
      recommendations.appendChild(item);
    });

    const selection = createTextElement("div", "nature-selection", "");
    const label = createTextElement(
      "label",
      "nature-select-label",
      "Nature do seu Pokémon"
    );
    const select = document.createElement("select");
    select.className = "nature-select";
    select.setAttribute("aria-label", `Nature de ${pokemon.names.en}`);
    select.appendChild(
      createTextElement("option", "", "Selecione uma Nature")
    );
    select.options[0].value = "";

    window.PokemonBlackData.natureCatalog.forEach((nature) => {
      const option = createTextElement("option", "", getNatureName(nature));
      option.value = nature.id;
      select.appendChild(option);
    });

    const selectedNatureId = getNatureSelection(pokemon.id);
    select.value = selectedNatureId;
    select.addEventListener("change", () => {
      persistNatureSelection(pokemon.id, select.value);
    });
    label.appendChild(select);

    const status = createTextElement("div", "nature-status", "");
    if (!selectedNatureId) {
      status.appendChild(
        createTextElement(
          "p",
          "nature-effect",
          "Escolha a Nature atual para comparar seus efeitos com a recomendação."
        )
      );
    } else {
      const nature = naturesById.get(selectedNatureId);
      const isNeutral = nature.raised === null;
      const match = selectedNatureId === plan.recommended
        ? { label: "RECOMENDADA", className: "recommended" }
        : selectedNatureId === plan.alternative
          ? { label: "ALTERNATIVA", className: "alternative" }
          : {
              label: isNeutral ? "NEUTRA" : "FORA DA RECOMENDAÇÃO",
              className: "unrecommended"
            };
      status.appendChild(
        createTextElement(
          "span",
          `nature-status-tag ${match.className}`,
          match.label
        )
      );

      const effect = isNeutral
        ? "Nature neutra: não altera os atributos."
        : `Aumenta ${getNatureStatLabel(nature.raised)} · reduz ${getNatureStatLabel(nature.lowered)}.`;
      status.appendChild(createTextElement("p", "nature-effect", effect));

      if (plan.reasons[selectedNatureId]) {
        status.appendChild(
          createTextElement("p", "nature-selected-reason", plan.reasons[selectedNatureId])
        );
      } else if (!isNeutral) {
        status.appendChild(
          createTextElement(
            "p",
            "nature-selected-reason",
            "Esta Nature é válida, mas não está entre as recomendações da build."
          )
        );
      }
    }

    selection.append(label, status);
    card.append(heading, recommendations, selection);
    return card;
  }

  function renderNatures() {
    const pokemonById = new Map(
      window.PokemonBlackData.pokemon.map((pokemon) => [pokemon.id, pokemon])
    );
    const naturesById = new Map(
      window.PokemonBlackData.natureCatalog.map((nature) => [nature.id, nature])
    );

    natureGrid.replaceChildren(
      ...window.PokemonBlackData.naturePlans.map((plan) => {
        const pokemon = pokemonById.get(plan.pokemonId);
        if (!pokemon) {
          throw new Error(`Missing Pokémon data for nature plan ${plan.pokemonId}.`);
        }
        return renderNatureCard(pokemon, plan, naturesById);
      })
    );
  }

  function getPlannedMachineItems() {
    const machines = new Map();
    const pokemonById = new Map(
      window.PokemonBlackData.pokemon.map((pokemon) => [pokemon.id, pokemon])
    );

    window.PokemonBlackData.moves.forEach((move) => {
      Object.entries(move.users).forEach(([pokemonId, acquisition]) => {
        if (
          !acquisition.item ||
          (acquisition.method !== "tm" && acquisition.method !== "hm")
        ) {
          return;
        }

        const kind = acquisition.method;
        const machine = machines.get(acquisition.item) || {
          id: `machine-${acquisition.item.toLowerCase()}`,
          name: acquisition.item,
          category: "machine",
          machineKind: kind,
          effect: `Ensina ${move.names.en} — ${move.names.ptBr}.`,
          location: acquisition.descriptionPtBr,
          suggestedFor: [],
          users: [],
          availability: acquisition.phase
        };
        const pokemon = pokemonById.get(pokemonId);
        if (!pokemon) {
          throw new Error(`Missing Pokémon data for machine user ${pokemonId}.`);
        }
        if (!machine.suggestedFor.includes(pokemonId)) {
          machine.suggestedFor.push(pokemonId);
          machine.users.push(pokemon.names.en);
        }
        if (acquisition.phase === "preLeague") {
          machine.availability = "preLeague";
        } else if (
          machine.availability !== "preLeague" &&
          acquisition.phase === "lateGame"
        ) {
          machine.availability = "lateGame";
        }
        machines.set(acquisition.item, machine);
      });
    });

    return Array.from(machines.values());
  }

  function getItemCategoryLabel(item) {
    if (item.category === "machine") {
      return item.machineKind.toUpperCase();
    }
    const labels = {
      held: "EQUIPÁVEL",
      recovery: "CURA",
      berry: "BERRY"
    };
    return labels[item.category];
  }

  function getItemAvailability(item) {
    const labels = {
      preLeague: "PRÉ-LIGA",
      lateGame: "FIM DE JOGO",
      postLeague: "PÓS-LIGA",
      unverified: "LOCAL A CONFIRMAR"
    };
    return labels[item.availability] || "DISPONIBILIDADE A CONFIRMAR";
  }

  function renderItemCard(item, pokemonById) {
    const card = createTextElement("article", "item-card", "");
    const heading = createTextElement("div", "item-card-heading", "");
    const title = createTextElement("h3", "item-name", item.name);
    const badges = createTextElement("div", "item-badges", "");
    badges.append(
      createTextElement(
        "span",
        `item-category item-category-${item.machineKind || item.category}`,
        getItemCategoryLabel(item)
      ),
      createTextElement(
        "span",
        `item-availability${item.availability === "unverified" ? " item-unverified" : ""}`,
        getItemAvailability(item)
      )
    );
    heading.append(title, badges);

    const details = createTextElement("div", "item-details", "");
    details.append(
      createTextElement("span", "item-detail-label", "EFEITO"),
      createTextElement("p", "item-effect", item.effect),
      createTextElement("span", "item-detail-label", "ONDE OBTER"),
      createTextElement("p", "item-location", item.location)
    );

    if (item.suggestedFor.length > 0) {
      const suggestedPokemon = item.suggestedFor.map((pokemonId) => {
        const pokemon = pokemonById.get(pokemonId);
        if (!pokemon) {
          throw new Error(`Missing Pokémon data for item suggestion ${pokemonId}.`);
        }
        return pokemon.names.en;
      });
      details.append(
        createTextElement(
          "p",
          "item-suggestion",
          `Sugestão de uso: ${suggestedPokemon.join(", ")}.`
        )
      );
    }

    if (item.category === "machine") {
      details.append(
        createTextElement(
          "p",
          "item-suggestion",
          `Golpe planejado para: ${item.users.join(", ")}.`
        )
      );
    } else {
      details.append(
        createTextElement("span", "item-optional-label", "RECOMENDAÇÃO OPCIONAL")
      );
    }

    card.append(heading, details);
    return card;
  }

  function renderItemCards() {
    const pokemonById = new Map(
      window.PokemonBlackData.pokemon.map((pokemon) => [pokemon.id, pokemon])
    );
    const allItems = [
      ...window.PokemonBlackData.itemCatalog,
      ...getPlannedMachineItems()
    ];
    const filteredItems =
      selectedItemFilter === "all"
        ? allItems
        : allItems.filter((item) =>
            item.category === "machine"
              ? item.machineKind === selectedItemFilter
              : item.category === selectedItemFilter
          );

    itemGrid.replaceChildren(
      ...filteredItems.map((item) => renderItemCard(item, pokemonById))
    );
    const filterLabels = {
      held: "itens equipáveis",
      recovery: "itens de cura",
      berry: "berries",
      tm: "TMs",
      hm: "HMs"
    };
    itemSummary.textContent =
      selectedItemFilter === "all"
        ? `${allItems.length} itens e máquinas`
        : `${filteredItems.length} ${filterLabels[selectedItemFilter]}`;
  }

  function renderItems() {
    const allItems = [
      ...window.PokemonBlackData.itemCatalog,
      ...getPlannedMachineItems()
    ];
    const filterDefinitions = [
      { id: "all", label: `Todos · ${allItems.length}` },
      {
        id: "held",
        label: `Equipáveis · ${window.PokemonBlackData.itemCatalog.filter((item) => item.category === "held").length}`
      },
      {
        id: "recovery",
        label: `Cura · ${window.PokemonBlackData.itemCatalog.filter((item) => item.category === "recovery").length}`
      },
      {
        id: "berry",
        label: `Berries · ${window.PokemonBlackData.itemCatalog.filter((item) => item.category === "berry").length}`
      },
      {
        id: "tm",
        label: `TMs · ${allItems.filter((item) => item.machineKind === "tm").length}`
      },
      {
        id: "hm",
        label: `HMs · ${allItems.filter((item) => item.machineKind === "hm").length}`
      }
    ];

    itemFilters.replaceChildren(
      ...filterDefinitions.map((filter) => {
        const button = createTextElement("button", "item-filter", filter.label);
        button.type = "button";
        button.dataset.filter = filter.id;
        button.setAttribute(
          "aria-pressed",
          String(filter.id === selectedItemFilter)
        );
        button.addEventListener("click", () => {
          selectedItemFilter = filter.id;
          itemFilters.querySelectorAll(".item-filter").forEach((item) => {
            item.setAttribute(
              "aria-pressed",
              String(item.dataset.filter === selectedItemFilter)
            );
          });
          renderItemCards();
        });
        return button;
      })
    );
    renderItemCards();
  }

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function getTrainerProfile() {
    const savedProfile = isRecord(progress.profile) ? progress.profile : {};
    const name =
      typeof savedProfile.name === "string" && savedProfile.name.trim()
        ? savedProfile.name.trim()
        : window.PokemonBlackData.trainer;
    const ball = trainerBallChoices.some((choice) => choice.id === savedProfile.ball)
      ? savedProfile.ball
      : "poke";
    return { name, ball };
  }

  function renderTrainerProfile() {
    const profile = getTrainerProfile();
    trainerNameDisplay.textContent = profile.name;
    trainerFooterName.textContent = profile.name;
    trainerBallIcon.className = `pokeball-icon ball-${profile.ball}`;
  }

  function renderTrainerBallOptions(selectedBall) {
    selectedTrainerBall = selectedBall;
    trainerBallOptionsElement.replaceChildren(
      ...trainerBallChoices.map((choice) => {
        const label = createTextElement(
          "label",
          `trainer-ball-option${choice.id === selectedBall ? " trainer-ball-option-selected" : ""}`,
          ""
        );
        label.dataset.ballId = choice.id;
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "trainerBall";
        radio.value = choice.id;
        radio.checked = choice.id === selectedBall;
        radio.addEventListener("change", () => {
          selectedTrainerBall = choice.id;
          trainerBallOptionsElement
            .querySelectorAll(".trainer-ball-option")
            .forEach((option) => {
              option.classList.toggle(
                "trainer-ball-option-selected",
                option.dataset.ballId === choice.id
              );
            });
          trainerFormError.hidden = true;
        });

        const icon = document.createElement("span");
        icon.className = `pokeball-icon ball-${choice.id}`;
        icon.setAttribute("aria-hidden", "true");
        label.append(radio, icon, createTextElement("span", "", choice.name));
        return label;
      })
    );
  }

  function openTrainerDialog() {
    const profile = getTrainerProfile();
    trainerNameInput.value = profile.name;
    trainerFormError.hidden = true;
    trainerFormError.textContent = "";
    renderTrainerBallOptions(profile.ball);
    trainerDialog.showModal();
  }

  function saveChecklistSection(section, value, successMessage) {
    const previousValue = progress[section];
    progress[section] = value;
    if (!window.PokemonBlackStorage.saveProgress(progress)) {
      progress[section] = previousValue;
      showToast("Não foi possível salvar o checklist. Verifique o armazenamento do navegador.");
      renderChecklist();
      refreshProgressView(section);
      return;
    }

    renderChecklist();
    refreshProgressView(section);
    showToast(successMessage);
  }

  function refreshProgressView(section) {
    if (section === "captured") {
      renderCaptures();
    } else if (section === "evolutions") {
      renderEvolutions();
    }
  }

  function persistCapture(pokemon, captured) {
    const current = isRecord(progress.captured) ? progress.captured : {};
    const next = { ...current };
    if (captured) {
      next[pokemon.id] = true;
    } else {
      delete next[pokemon.id];
    }

    saveChecklistSection(
      "captured",
      next,
      captured
        ? `${pokemon.capture.baseSpecies.en} marcado como capturado.`
        : "Captura desmarcada."
    );
  }

  function updateChecklistMap(section, pokemonId, entryId, checked, successMessage) {
    const currentSection = isRecord(progress[section]) ? progress[section] : {};
    const nextSection = { ...currentSection };
    const currentPokemon = isRecord(currentSection[pokemonId])
      ? currentSection[pokemonId]
      : {};
    const nextPokemon = { ...currentPokemon };

    if (checked) {
      nextPokemon[entryId] = true;
    } else {
      delete nextPokemon[entryId];
    }

    if (Object.keys(nextPokemon).length > 0) {
      nextSection[pokemonId] = nextPokemon;
    } else {
      delete nextSection[pokemonId];
    }
    saveChecklistSection(section, nextSection, successMessage);
  }

  function createChecklistTask(title, description, checked) {
    const row = createTextElement("label", "checklist-task", "");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = checked;
    checkbox.setAttribute("aria-label", title);
    row.append(
      checkbox,
      createTextElement("span", "checklist-task-check", ""),
      createTextElement("span", "checklist-task-copy", "")
    );

    const copy = row.lastElementChild;
    copy.append(
      createTextElement("strong", "checklist-task-title", title),
      createTextElement("span", "checklist-task-description", description)
    );
    return { element: row, checkbox, checked };
  }

  function createChecklistGroup(id, title, entries) {
    const completed = entries.reduce(
      (sum, entry) => sum + Number(entry.checked),
      0
    );
    const total = entries.reduce((sum, entry) => sum + (entry.total || 1), 0);
    const section = createTextElement("section", "checklist-group", "");
    section.dataset.category = id;

    const heading = createTextElement("div", "checklist-group-heading", "");
    heading.append(
      createTextElement("h3", "", title),
      createTextElement("span", "checklist-group-count", `${completed} / ${total}`)
    );
    const list = createTextElement("div", "checklist-task-list", "");
    list.replaceChildren(...entries.map((entry) => entry.element));
    section.append(heading, list);

    return {
      id,
      title,
      completed,
      total,
      element: section
    };
  }

  function renderAbilityChecklistEntry(pokemon, abilities) {
    const row = createTextElement("div", "checklist-ability-row", "");
    const label = createTextElement(
      "label",
      "checklist-ability-label",
      `Habilidade de ${pokemon.names.en}`
    );
    const select = document.createElement("select");
    select.className = "checklist-ability-select";
    select.setAttribute("aria-label", `Habilidade de ${pokemon.names.en}`);

    const emptyOption = createTextElement("option", "", "Ainda não conferida");
    emptyOption.value = "";
    select.appendChild(emptyOption);

    abilities.forEach((ability) => {
      const option = createTextElement(
        "option",
        "",
        ability.names.ptBr
          ? `${ability.names.en} — ${ability.names.ptBr}`
          : ability.names.en
      );
      option.value = ability.id;
      select.appendChild(option);
    });

    const currentAbility = isRecord(progress.abilities)
      ? progress.abilities[pokemon.id]
      : "";
    select.value = abilities.some((ability) => ability.id === currentAbility)
      ? currentAbility
      : "";
    select.addEventListener("change", () => {
      const current = isRecord(progress.abilities) ? progress.abilities : {};
      const next = { ...current };
      if (select.value) {
        next[pokemon.id] = select.value;
      } else {
        delete next[pokemon.id];
      }
      saveChecklistSection(
        "abilities",
        next,
        select.value ? "Habilidade atual salva." : "Habilidade removida do checklist."
      );
    });

    label.appendChild(select);
    row.append(
      label,
      createTextElement(
        "span",
        "checklist-ability-hint",
        "Selecione a habilidade padrão observada no jogo."
      )
    );
    return {
      element: row,
      checked: Boolean(select.value)
    };
  }

  function renderNatureChecklistEntry(pokemon) {
    const natureId = getNatureSelection(pokemon.id);
    const nature = window.PokemonBlackData.natureCatalog.find(
      (entry) => entry.id === natureId
    );
    const row = createTextElement("div", "checklist-nature-row", "");
    const status = nature
      ? `Definida: ${getNatureName(nature)}`
      : "Pendente · escolha a Nature na aba Natures.";
    row.append(
      createTextElement("span", "checklist-nature-status", status),
      createTextElement(
        "span",
        `checklist-nature-tag${nature ? " complete" : ""}`,
        nature ? "DEFINIDA" : "PENDENTE"
      )
    );

    if (!nature) {
      const button = createTextElement("button", "checklist-nature-link", "Abrir Natures");
      button.type = "button";
      button.addEventListener("click", () => setActiveView("natures"));
      row.appendChild(button);
    }

    return {
      element: row,
      checked: Boolean(nature)
    };
  }

  function getChecklistItemState(itemId) {
    if (!isRecord(progress.items) || !isRecord(progress.items[itemId])) {
      return { obtained: false, equipped: false, holderId: "" };
    }
    const state = progress.items[itemId];
    return {
      obtained: state.obtained === true,
      equipped: state.equipped === true,
      holderId: typeof state.holderId === "string" ? state.holderId : ""
    };
  }

  function updateChecklistItem(itemId, updates, successMessage) {
    const currentItems = isRecord(progress.items) ? progress.items : {};
    const nextItems = { ...currentItems };
    const currentItem = isRecord(currentItems[itemId]) ? currentItems[itemId] : {};
    const nextItem = { ...currentItem, ...updates };

    if (nextItem.obtained !== true) {
      nextItem.equipped = false;
    }
    nextItems[itemId] = nextItem;
    saveChecklistSection("items", nextItems, successMessage);
  }

  function renderChecklistItemEntry(item, pokemonById) {
    const state = getChecklistItemState(item.id);
    const card = createTextElement("article", "checklist-item-card", "");
    const heading = createTextElement("div", "checklist-item-heading", "");
    heading.append(
      createTextElement("strong", "", item.name),
      createTextElement("span", "checklist-item-optional", "OPCIONAL")
    );

    const statuses = createTextElement("div", "checklist-item-statuses", "");
    const obtained = createChecklistTask("Obtido", item.location, state.obtained);
    obtained.element.classList.add("checklist-item-task");
    obtained.checkbox.setAttribute("aria-label", `${item.name}: obtido`);
    obtained.checkbox.addEventListener("change", () => {
      updateChecklistItem(
        item.id,
        { obtained: obtained.checkbox.checked },
        obtained.checkbox.checked ? `${item.name} marcado como obtido.` : `${item.name} desmarcado como obtido.`
      );
    });

    const equipped = createChecklistTask(
      "Equipado",
      "Marque quando este item estiver equipado em um Pokémon.",
      state.equipped
    );
    equipped.element.classList.add("checklist-item-task");
    equipped.checkbox.disabled = !state.obtained;
    equipped.checkbox.setAttribute("aria-label", `${item.name}: equipado`);
    equipped.checkbox.addEventListener("change", () => {
      const suggestedHolder = item.suggestedFor[0] || "";
      updateChecklistItem(
        item.id,
        {
          equipped: equipped.checkbox.checked,
          holderId: state.holderId || suggestedHolder
        },
        equipped.checkbox.checked ? `${item.name} marcado como equipado.` : `${item.name} desmarcado como equipado.`
      );
    });
    statuses.append(obtained.element, equipped.element);

    const holderLabel = createTextElement("label", "checklist-holder-label", "Equipado em");
    const holderSelect = document.createElement("select");
    holderSelect.className = "checklist-holder-select";
    holderSelect.setAttribute("aria-label", `Pokémon que está equipado com ${item.name}`);
    const emptyHolder = createTextElement("option", "", "Selecione um Pokémon");
    emptyHolder.value = "";
    holderSelect.appendChild(emptyHolder);
    window.PokemonBlackData.pokemon.forEach((pokemon) => {
      const option = createTextElement("option", "", pokemon.names.en);
      option.value = pokemon.id;
      holderSelect.appendChild(option);
    });
    holderSelect.value = state.holderId;
    holderSelect.disabled = !state.obtained || !state.equipped;
    holderSelect.addEventListener("change", () => {
      updateChecklistItem(
        item.id,
        { holderId: holderSelect.value },
        `Portador de ${item.name} atualizado.`
      );
    });
    holderLabel.appendChild(holderSelect);

    if (state.holderId && !pokemonById.has(state.holderId)) {
      holderSelect.value = "";
    }
    card.append(heading, statuses, holderLabel);
    return {
      element: card,
      checked: Number(state.obtained) + Number(state.equipped),
      total: 2
    };
  }

  function renderChecklist() {
    const pokemonById = new Map(
      window.PokemonBlackData.pokemon.map((pokemon) => [pokemon.id, pokemon])
    );
    const moveById = new Map(
      window.PokemonBlackData.moves.map((move) => [move.id, move])
    );
    const capturedEntries = window.PokemonBlackData.pokemon.map((pokemon) => {
      const locations = pokemon.capture.locations
        .filter((location) => location.recommended)
        .map(formatLocation)
        .join(", ");
      const description = locations
        ? `Local recomendado: ${locations}.`
        : "Pokémon inicial: escolhido no começo da campanha.";
      const entry = createChecklistTask(
        `Capturar ${pokemon.capture.baseSpecies.en}`,
        description,
        isRecord(progress.captured) && progress.captured[pokemon.id] === true
      );
      entry.checkbox.addEventListener("change", () => {
        persistCapture(pokemon, entry.checkbox.checked);
      });
      return entry;
    });

    const evolutionEntries = window.PokemonBlackData.pokemon.flatMap((pokemon) => {
      const milestones = pokemon.evolution.slice(1);
      return milestones.map((stage, index) => {
        const previousStage = pokemon.evolution[index];
        const description = stage.level
          ? `${formatPokemonName(previousStage.names)} → ${formatPokemonName(stage.names)} · nível ${stage.level}.`
          : `${formatPokemonName(previousStage.names)} → ${formatPokemonName(stage.names)}.`;
        const entry = createChecklistTask(
          `Evoluir para ${stage.names.en}`,
          description,
          isRecord(progress.evolutions) &&
            isRecord(progress.evolutions[pokemon.id]) &&
            progress.evolutions[pokemon.id][stage.id] === true
        );
        entry.checkbox.addEventListener("change", () => {
          updateChecklistMap(
            "evolutions",
            pokemon.id,
            String(stage.id),
            entry.checkbox.checked,
            entry.checkbox.checked ? `${stage.names.en} marcado como evolução concluída.` : "Evolução desmarcada."
          );
        });
        return entry;
      });
    });

    const abilityEntries = window.PokemonBlackData.pokemon.map((pokemon) => {
      const standardAbilities = pokemon.abilities.filter(
        (ability) => ability.kind === "standard"
      );
      return renderAbilityChecklistEntry(pokemon, standardAbilities);
    });
    const natureEntries = window.PokemonBlackData.pokemon.map(
      renderNatureChecklistEntry
    );

    const moveEntries = window.PokemonBlackData.movePlans.flatMap((plan) => {
      const pokemon = pokemonById.get(plan.pokemonId);
      if (!pokemon) {
        throw new Error(`Missing Pokémon data for checklist move plan ${plan.pokemonId}.`);
      }
      return plan.moveIds.map((moveId) => {
        const move = moveById.get(moveId);
        const acquisition = move && move.users[pokemon.id];
        if (!move || !acquisition) {
          throw new Error(`Missing ${moveId} move data for checklist Pokémon ${pokemon.id}.`);
        }
        const entry = createChecklistTask(
          `${pokemon.names.en}: ${move.names.en} — ${move.names.ptBr}`,
          acquisition.descriptionPtBr,
          isRecord(progress.moves) &&
            isRecord(progress.moves[pokemon.id]) &&
            progress.moves[pokemon.id][move.id] === true
        );
        entry.checkbox.addEventListener("change", () => {
          updateChecklistMap(
            "moves",
            pokemon.id,
            move.id,
            entry.checkbox.checked,
            entry.checkbox.checked ? `${move.names.en} marcado como aprendido.` : "Golpe desmarcado."
          );
        });
        return entry;
      });
    });

    const heldItems = window.PokemonBlackData.itemCatalog.filter(
      (item) => item.category === "held"
    );
    const itemEntries = heldItems.map((item) =>
      renderChecklistItemEntry(item, pokemonById)
    );

    const groups = [
      createChecklistGroup("captures", "Capturas", capturedEntries),
      createChecklistGroup("evolutions", "Evoluções", evolutionEntries),
      createChecklistGroup("abilities", "Habilidades", abilityEntries),
      createChecklistGroup("natures", "Natures", natureEntries),
      createChecklistGroup("moves", "Golpes planejados", moveEntries),
      createChecklistGroup("items", "Itens equipáveis", itemEntries)
    ];

    const totalTasks = groups.reduce((sum, group) => sum + group.total, 0);
    const completedTasks = groups.reduce((sum, group) => sum + group.completed, 0);
    const percent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
    dashboardChecklistTotals = {
      completed: completedTasks,
      total: totalTasks
    };
    renderDashboard();
    checklistCount.textContent = `${completedTasks} / ${totalTasks} concluídas`;
    checklistPercent.textContent = `${percent}%`;
    checklistProgress.setAttribute("aria-valuenow", String(percent));
    checklistProgressFill.style.width = `${percent}%`;

    const groupCounts = new Map(groups.map((group) => [group.id, group]));
    const filters = [
      { id: "all", label: `Tudo · ${totalTasks}` },
      ...groups.map((group) => ({
        id: group.id,
        label: `${group.title} · ${group.total}`
      }))
    ];
    checklistFilters.replaceChildren(
      ...filters.map((filter) => {
        const button = createTextElement("button", "checklist-filter", filter.label);
        button.type = "button";
        button.dataset.filter = filter.id;
        button.setAttribute(
          "aria-pressed",
          String(filter.id === selectedChecklistFilter)
        );
        button.addEventListener("click", () => {
          selectedChecklistFilter = filter.id;
          renderChecklist();
        });
        return button;
      })
    );

    const visibleGroups =
      selectedChecklistFilter === "all"
        ? groups
        : groups.filter((group) => group.id === selectedChecklistFilter);
    checklistGroups.replaceChildren(...visibleGroups.map((group) => group.element));
    const visibleTotal = visibleGroups.reduce((sum, group) => sum + group.total, 0);
    const visibleCompleted = visibleGroups.reduce(
      (sum, group) => sum + group.completed,
      0
    );
    checklistSummary.textContent =
      selectedChecklistFilter === "all"
        ? `${visibleCompleted} de ${visibleTotal} tarefas concluídas`
        : `${groupCounts.get(selectedChecklistFilter).title}: ${visibleCompleted} de ${visibleTotal} concluídas`;
  }

  function renderJourneyStage(stage, index) {
    const complete =
        isRecord(progress.journey) && progress.journey[stage.id] === true;
    const entry = createTextElement("article", "journey-step", "");
    const marker = createTextElement("span", "journey-step-marker", String(index + 1).padStart(2, "0"));
    const card = createTextElement("div", "journey-step-card", "");
    const heading = createTextElement("div", "journey-step-heading", "");
    const eyebrow = createTextElement("div", "journey-step-eyebrow", "");
    const phase = createTextElement(
        "span",
        `journey-phase${stage.phase === "postLeague" ? " journey-phase-postgame" : ""}`,
        stage.phase === "postLeague" ? "PÓS-LIGA" : "HISTÓRIA PRINCIPAL"
    );
    eyebrow.append(
        phase,
        createTextElement("span", "journey-step-location", stage.location)
    );
    heading.append(
        createTextElement("h3", "journey-step-title", stage.title),
        createTextElement("span", "journey-step-milestone", stage.milestone)
    );

    const objectives = createTextElement("div", "journey-step-details", "");
    objectives.append(
        createTextElement("span", "journey-detail-label", "MARCO DA JORNADA"),
        createTextElement("p", "journey-step-story", stage.story),
        createTextElement("span", "journey-detail-label", "EQUIPE E RECURSOS"),
        createTextElement("ul", "journey-team-notes", "")
    );
    const notes = objectives.lastElementChild;
    stage.team.forEach((note) => {
        notes.appendChild(createTextElement("li", "", note));
    });

    const completedLabel = createTextElement("label", "journey-complete-label", "");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = complete;
    checkbox.setAttribute("aria-label", `Etapa concluída: ${stage.title}`);
    checkbox.addEventListener("change", () => {
        const previousJourney = progress.journey;
        const nextJourney = isRecord(previousJourney) ? { ...previousJourney } : {};
        if (checkbox.checked) {
          nextJourney[stage.id] = true;
        } else {
          delete nextJourney[stage.id];
        }
        progress.journey = nextJourney;
        if (!window.PokemonBlackStorage.saveProgress(progress)) {
          progress.journey = previousJourney;
          showToast("Não foi possível salvar o progresso da jornada. Verifique o armazenamento do navegador.");
          renderJourney();
          return;
        }

        renderJourney();
        showToast(
          checkbox.checked
            ? "Etapa da jornada marcada como concluída."
            : "Etapa da jornada desmarcada."
        );
    });
    completedLabel.append(
        checkbox,
        createTextElement("span", "", complete ? "ETAPA CONCLUÍDA" : "MARCAR COMO CONCLUÍDA")
    );

    card.append(eyebrow, heading, objectives, completedLabel);
    entry.append(marker, card);
    if (complete) {
        entry.classList.add("journey-step-complete");
    }
    return entry;
  }

  function renderJourney() {
    const stages = window.PokemonBlackData.journeyStages;
    const completed = stages.filter(
        (stage) => isRecord(progress.journey) && progress.journey[stage.id] === true
    ).length;
    const percent = stages.length === 0
        ? 0
        : Math.round((completed / stages.length) * 100);

    journeyCheckpointCount.textContent =
        `${completed} / ${stages.length} etapas concluídas`;
    journeyCheckpointPercent.textContent = `${percent}%`;
    journeyCheckpointProgress.setAttribute("aria-valuenow", String(percent));
    journeyCheckpointFill.style.width = `${percent}%`;
    dashboardJourneyPercent.textContent = `${percent}%`;
    dashboardJourneyProgress.setAttribute("aria-valuenow", String(percent));
    dashboardJourneyFill.style.width = `${percent}%`;
    journeyTimeline.replaceChildren(
        ...stages.map((stage, index) => renderJourneyStage(stage, index))
    );
    renderDashboard();
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastRegion.appendChild(toast);

    window.setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function initializeUnovaDex() {
    window.PokemonBlackPokedex.loadUnovaDex()
      .then((dex) => {
        const status =
          dex.source === "stale-cache"
            ? "Unova em cache · API indisponível"
            : `Unova carregada · ${dex.entries.length} Pokémon`;
        pokedexApiStatus.dataset.state =
          dex.source === "stale-cache" ? "offline" : "ready";
        pokedexApiStatusText.textContent = status;

        if (dex.source === "stale-cache") {
          showToast("PokéAPI indisponível. Usando os dados regionais salvos neste navegador.");
        }
      })
      .catch((error) => {
        console.error("Não foi possível carregar a Pokédex regional de Unova:", error);
        pokedexApiStatus.dataset.state = "error";
        pokedexApiStatusText.textContent = "Pokédex regional indisponível";
        showToast("Não foi possível carregar os dados de Unova. Verifique sua conexão e atualize a página.");
      });
  }

  function getPokedexPortugueseName(nationalNumber) {
    const apiName = pokedexPortugueseNames.get(nationalNumber);
    if (apiName) {
      return apiName;
    }
    const plannedPokemon = window.PokemonBlackData.pokemon.find(
      (pokemon) => pokemon.nationalDex === nationalNumber
    );
    if (
      !plannedPokemon ||
      !plannedPokemon.names.ptBr ||
      plannedPokemon.names.ptBr === plannedPokemon.names.en
    ) {
      return "";
    }
    return plannedPokemon.names.ptBr;
  }

  function normalizePokedexSearch(value) {
    return value
      .trim()
      .toLocaleLowerCase("pt-BR")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function getFilteredPokedexEntries() {
    const query = normalizePokedexSearch(pokedexSearch.value);
    const numberQuery = query.replace(/^#/, "");
    const selectedType = pokedexTypeFilter.value;
    const direction = pokedexSort.value === "desc" ? -1 : 1;

    return pokedexEntries
      .filter((entry) => {
        const nationalNumber = window.PokemonBlackPokedex.getNationalNumber(entry);
        const details = pokedexDetailsByNationalNumber.get(nationalNumber);
        if (
          selectedType !== "all" &&
          (!details || !details.types.includes(selectedType))
        ) {
          return false;
        }

        if (!query) {
          return true;
        }

        const englishName = normalizePokedexSearch(entry.speciesName.replace(/-/g, " "));
        const portugueseName = normalizePokedexSearch(
          getPokedexPortugueseName(nationalNumber)
        );
        const regionalNumber = String(entry.regionalNumber).padStart(3, "0");
        const nationalNumberText = String(nationalNumber);
        const paddedNationalNumber = nationalNumberText.padStart(4, "0");

        return (
          englishName.includes(query) ||
          (portugueseName && portugueseName.includes(query)) ||
          regionalNumber.includes(numberQuery) ||
          nationalNumberText.includes(numberQuery) ||
          paddedNationalNumber.includes(numberQuery)
        );
      })
      .sort((first, second) => direction * (first.regionalNumber - second.regionalNumber));
  }

  function renderPokedexCard(entry) {
    const nationalNumber = window.PokemonBlackPokedex.getNationalNumber(entry);
    const details = pokedexDetailsByNationalNumber.get(nationalNumber);
    const card = createTextElement("article", "pokedex-card", "");
    const numberLine = createTextElement("div", "pokedex-card-numberline", "");
    numberLine.append(
      createTextElement(
        "span",
        "",
        `UNOVA #${String(entry.regionalNumber).padStart(3, "0")}`
      ),
      createTextElement(
        "span",
        "",
        `NACIONAL #${String(nationalNumber).padStart(4, "0")}`
      )
    );

    const imagePanel = createTextElement("div", "pokedex-card-art", "");
    const image = document.createElement("img");
    image.className = "pokedex-card-image";
    image.alt = "";
    image.loading = "lazy";
    const fallback = createTextElement(
      "span",
      "pokedex-card-fallback",
      pokedexFailedNumbers.has(nationalNumber)
        ? "Imagem indisponível"
        : "Carregando arte..."
    );
    fallback.hidden = true;
    if (details && details.imageUrl) {
      image.src = details.imageUrl;
      image.addEventListener("error", () => {
        image.hidden = true;
        fallback.textContent = "Imagem indisponível";
        fallback.hidden = false;
      });
    } else {
      image.hidden = true;
      fallback.hidden = false;
      if (details) {
        fallback.textContent = "Imagem indisponível";
      }
    }
    imagePanel.append(image, fallback);

    const copy = createTextElement("div", "pokedex-card-copy", "");
    const englishName = entry.speciesName
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
    copy.appendChild(createTextElement("h3", "", englishName));
    const portugueseName = getPokedexPortugueseName(nationalNumber);
    if (
      portugueseName &&
      normalizePokedexSearch(portugueseName) !== normalizePokedexSearch(englishName)
    ) {
      copy.appendChild(
        createTextElement("span", "pokedex-card-local-name", portugueseName)
      );
    }

    const typeList = createTextElement("div", "pokedex-card-types", "");
    if (details) {
      details.types.forEach((typeId) => {
        const type = createTextElement(
          "span",
          "pokedex-type",
          pokedexTypeNames[typeId] || typeId
        );
        type.dataset.type = typeId;
        typeList.appendChild(type);
      });
    } else {
      typeList.appendChild(
        createTextElement(
          "span",
          "pokedex-type",
          pokedexFailedNumbers.has(nationalNumber)
            ? "Tipo indisponível"
            : "Carregando tipo..."
        )
      );
    }

    copy.appendChild(typeList);
    card.append(numberLine, imagePanel, copy);
    return card;
  }

  function renderPokedexCards(entries) {
    pokedexGrid.replaceChildren(...entries.map((entry) => renderPokedexCard(entry)));
  }

  async function loadPokedexPokemonData(entries, includePortugueseNames) {
    let nextIndex = 0;
    const pokemonFailures = [];
    const nameFailures = [];
    const workerCount = Math.min(8, entries.length);

    async function worker() {
      while (nextIndex < entries.length) {
        const entry = entries[nextIndex];
        nextIndex += 1;
        const nationalNumber = window.PokemonBlackPokedex.getNationalNumber(entry);
        const needsPokemonData =
          !pokedexDetailsByNationalNumber.has(nationalNumber);
        const needsPortugueseName =
          includePortugueseNames && !pokedexLoadedSpeciesNames.has(nationalNumber);
        if (!needsPokemonData && !needsPortugueseName) {
          continue;
        }

        const requests = [];
        if (needsPokemonData) {
          requests.push(
            window.PokemonBlackPokedex.loadPokemonData(entry).then(
              (data) => ({ kind: "pokemon", data }),
              (error) => ({ kind: "pokemon", error })
            )
          );
        }
        if (needsPortugueseName) {
          requests.push(
            window.PokemonBlackPokedex.loadSpeciesName(entry).then(
              (data) => ({ kind: "name", data }),
              (error) => ({ kind: "name", error })
            )
          );
        }

        const results = await Promise.all(requests);
        results.forEach((result) => {
          if (result.error) {
            const failure = { nationalNumber, error: result.error };
            if (result.kind === "pokemon") {
              pokedexFailedNumbers.add(nationalNumber);
              pokemonFailures.push(failure);
            } else {
              nameFailures.push(failure);
            }
            return;
          }

          if (result.kind === "pokemon") {
            pokedexDetailsByNationalNumber.set(nationalNumber, result.data);
            pokedexFailedNumbers.delete(nationalNumber);
          } else {
            pokedexPortugueseNames.set(
              nationalNumber,
              result.data.portugueseName || ""
            );
            pokedexLoadedSpeciesNames.add(nationalNumber);
          }
          const staleNumbers =
            result.kind === "pokemon"
              ? pokedexStalePokemonNumbers
              : pokedexStaleNameNumbers;
          if (result.data.source === "stale-cache") {
            staleNumbers.add(nationalNumber);
          } else {
            staleNumbers.delete(nationalNumber);
          }
        });
      }
    }

    await Promise.all(
      Array.from({ length: workerCount }, () => worker())
    );
    if (pokemonFailures.length > 0) {
      console.error("Não foi possível carregar tipos ou imagens de alguns Pokémon:", pokemonFailures);
    }
    if (nameFailures.length > 0) {
      console.error("Não foi possível verificar alguns nomes em português:", nameFailures);
    }
    return { pokemonFailures, nameFailures };
  }

  async function renderPokedexView() {
    if (!pokedexEntries) {
      return;
    }

    const renderVersion = ++pokedexRenderVersion;
    pokedexRetryButton.hidden = true;

    if (pokedexTypeFilter.value !== "all" && !pokedexAllTypesLoaded) {
      pokedexLoadStatus.dataset.state = "loading";
      pokedexLoadStatus.textContent =
        "Carregando tipos para filtrar toda a Pokédex; os resultados serão armazenados em cache...";
      const allPokemonResult = await loadPokedexPokemonData(pokedexEntries, false);
      if (renderVersion !== pokedexRenderVersion) {
        return;
      }
      pokedexAllTypesLoaded = allPokemonResult.pokemonFailures.length === 0;
    }

    const filteredEntries = getFilteredPokedexEntries();
    const visibleEntries = filteredEntries.slice(0, pokedexVisibleCount);
    pokedexResultCount.textContent =
      `Mostrando ${visibleEntries.length} de ${filteredEntries.length} Pokémon`;
    pokedexEmpty.hidden = filteredEntries.length > 0;
    pokedexLoadMoreButton.hidden = filteredEntries.length <= visibleEntries.length;
    renderPokedexCards(visibleEntries);

    if (visibleEntries.length === 0) {
      if (pokedexTypeFilter.value !== "all" && !pokedexAllTypesLoaded) {
        pokedexLoadStatus.dataset.state = "error";
        pokedexLoadStatus.textContent =
          "Não foi possível verificar todos os tipos. Os resultados podem estar incompletos.";
        pokedexRetryButton.hidden = false;
      } else {
        pokedexLoadStatus.dataset.state = "ready";
        pokedexLoadStatus.textContent = "Nenhum Pokémon encontrado com esses critérios.";
      }
      return;
    }

    const visibleResult = await loadPokedexPokemonData(visibleEntries, true);
    if (renderVersion !== pokedexRenderVersion) {
      return;
    }

    renderPokedexCards(visibleEntries);
    if (visibleResult.pokemonFailures.length > 0) {
      pokedexLoadStatus.dataset.state = "error";
      pokedexLoadStatus.textContent =
        `${visibleResult.pokemonFailures.length} Pokémon não puderam carregar os tipos ou a imagem. Verifique a conexão e tente novamente.`;
      pokedexRetryButton.hidden = false;
    } else if (visibleResult.nameFailures.length > 0) {
      pokedexLoadStatus.dataset.state = "error";
      pokedexLoadStatus.textContent =
        `${visibleResult.nameFailures.length} nomes em português não puderam ser verificados; os nomes em inglês continuam disponíveis.`;
      pokedexRetryButton.hidden = false;
    } else if (
      visibleEntries.some((entry) =>
        pokedexStalePokemonNumbers.has(
          window.PokemonBlackPokedex.getNationalNumber(entry)
        ) ||
        pokedexStaleNameNumbers.has(
          window.PokemonBlackPokedex.getNationalNumber(entry)
        )
      )
    ) {
      pokedexLoadStatus.dataset.state = "offline";
      pokedexLoadStatus.textContent =
        "A PokéAPI está indisponível; alguns dados vieram do cache local.";
    } else if (pokedexTypeFilter.value !== "all" && !pokedexAllTypesLoaded) {
      pokedexLoadStatus.dataset.state = "error";
      pokedexLoadStatus.textContent =
        "Não foi possível verificar todos os tipos. Os resultados podem estar incompletos.";
      pokedexRetryButton.hidden = false;
    } else {
      pokedexLoadStatus.dataset.state = "ready";
      pokedexLoadStatus.textContent =
        `${visibleEntries.length} Pokémon carregados. A Pokédex mantém a ordem regional de Unova.`;
    }
  }

  function requestPokedexRender() {
    renderPokedexView().catch((error) => {
      console.error("Não foi possível renderizar a Pokédex de Unova:", error);
      pokedexLoadStatus.dataset.state = "error";
      pokedexLoadStatus.textContent =
        "A Pokédex não pôde ser atualizada. Tente novamente.";
      pokedexRetryButton.hidden = false;
    });
  }

  function initializePokedexView() {
    if (pokedexEntries) {
      requestPokedexRender();
      return;
    }
    if (pokedexViewPromise) {
      return;
    }

    pokedexLoadStatus.dataset.state = "loading";
    pokedexLoadStatus.textContent = "Carregando o índice regional de Unova...";
    pokedexRetryButton.hidden = true;
    pokedexViewPromise = window.PokemonBlackPokedex.loadUnovaDex()
      .then((dex) => {
        if (
          dex.name !== "original-unova" ||
          dex.versionGroup !== "black-white" ||
          dex.entries.length !== 156
        ) {
          throw new Error("Os dados carregados não correspondem à Pokédex de Black.");
        }
        pokedexEntries = dex.entries;
        return renderPokedexView();
      })
      .catch((error) => {
        console.error("Não foi possível abrir a Pokédex de Unova:", error);
        pokedexLoadStatus.dataset.state = "error";
        pokedexLoadStatus.textContent =
          "Não foi possível carregar a Pokédex regional. Verifique a conexão e tente novamente.";
        pokedexRetryButton.hidden = false;
        pokedexViewPromise = null;
      });
  }

  function setActiveView(viewId) {
    views.forEach((view) => {
      view.classList.toggle("active", view.id === viewId);
    });

    navItems.forEach((item) => {
      const active = item.dataset.view === viewId;
      item.classList.toggle("active", active);
      item.setAttribute("aria-current", active ? "page" : "false");
    });

    sidebar.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      setActiveView(item.dataset.view);
      if (item.dataset.view === "pokedex") {
        initializePokedexView();
      }
    });
  });

  document.querySelectorAll("[data-dashboard-view]").forEach((button) => {
    button.addEventListener("click", () => {
      setActiveView(button.dataset.dashboardView);
    });
  });

  pokedexSearch.addEventListener("input", () => {
    pokedexVisibleCount = pokedexPageSize;
    if (pokedexSearchTimer !== null) {
      window.clearTimeout(pokedexSearchTimer);
    }
    pokedexSearchTimer = window.setTimeout(() => {
      pokedexSearchTimer = null;
      requestPokedexRender();
    }, 180);
  });
  pokedexTypeFilter.addEventListener("change", () => {
    pokedexVisibleCount = pokedexPageSize;
    requestPokedexRender();
  });
  pokedexSort.addEventListener("change", () => {
    requestPokedexRender();
  });
  pokedexLoadMoreButton.addEventListener("click", () => {
    pokedexVisibleCount += pokedexPageSize;
    requestPokedexRender();
  });
  pokedexRetryButton.addEventListener("click", () => {
    if (!pokedexEntries) {
      pokedexViewPromise = null;
      initializePokedexView();
    } else {
      requestPokedexRender();
    }
  });

  trainerEditButton.addEventListener("click", openTrainerDialog);
  trainerDialogClose.addEventListener("click", () => trainerDialog.close());
  trainerDialogCancel.addEventListener("click", () => trainerDialog.close());
  trainerNameInput.addEventListener("input", () => {
    trainerFormError.hidden = true;
  });
  trainerDialog.addEventListener("click", (event) => {
    if (event.target === trainerDialog) {
      trainerDialog.close();
    }
  });
  trainerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = trainerNameInput.value.trim();
    if (!name) {
      trainerFormError.textContent = "Informe um nome para o treinador.";
      trainerFormError.hidden = false;
      trainerNameInput.focus();
      return;
    }

    const previousProfile = progress.profile;
    progress.profile = { name, ball: selectedTrainerBall };
    if (!window.PokemonBlackStorage.saveProgress(progress)) {
      progress.profile = previousProfile;
      trainerFormError.textContent =
        "Não foi possível salvar o perfil. Verifique o armazenamento do navegador.";
      trainerFormError.hidden = false;
      return;
    }

    renderTrainerProfile();
    trainerDialog.close();
    showToast("Perfil do treinador salvo neste dispositivo.");
  });

  menuButton.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  exportButton.addEventListener("click", () => {
    const data = JSON.stringify(progress, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "pokemon-black-planner-progress.json";
    link.click();
    URL.revokeObjectURL(url);
    showToast("Progresso exportado em JSON.");
  });

  importButton.addEventListener("click", () => {
    importFile.click();
  });

  importFile.addEventListener("change", () => {
    const file = importFile.files[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        progress = {
          ...window.PokemonBlackStorage.createDefaultProgress(),
          ...imported
        };

        if (!window.PokemonBlackStorage.saveProgress(progress)) {
          throw new Error("Falha ao salvar o arquivo importado.");
        }

        renderNatures();
        renderItems();
        renderChecklist();
        renderJourney();
        renderCaptures();
        renderEvolutions();
        renderTrainerProfile();
        showToast("Progresso importado com sucesso.");
      } catch (error) {
        console.error("Falha ao importar progresso:", error);
        showToast("Arquivo JSON inválido.");
      } finally {
        importFile.value = "";
      }
    };
    reader.readAsText(file);
  });

  resetButton.addEventListener("click", () => {
    const confirmed = window.confirm(
      "Deseja apagar todo o progresso deste planejamento?"
    );

    if (!confirmed) {
      return;
    }

    const resetProgress = window.PokemonBlackStorage.createDefaultProgress();
    if (!window.PokemonBlackStorage.saveProgress(resetProgress)) {
      showToast("Não foi possível reiniciar o planejamento. Verifique o armazenamento do navegador.");
      return;
    }

    progress = resetProgress;
    renderNatures();
    renderItems();
    renderChecklist();
    renderJourney();
    renderCaptures();
    renderEvolutions();
    renderTrainerProfile();
    showToast("Planejamento reiniciado.");
  });

  renderTrainerProfile();
  renderTeam();
  renderMoves();
  renderNatures();
  renderItems();
  renderChecklist();
  renderJourney();
  renderCaptures();
  renderEvolutions();
  setActiveView("dashboard");
  initializeUnovaDex();
})();
