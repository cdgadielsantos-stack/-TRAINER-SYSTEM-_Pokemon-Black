/*
 * Team data is scoped to the original Pokémon Black version.
 * Encounter entries and levels were checked against PokeAPI's Black-version
 * encounter data; evolution levels and dex numbers use its species records.
 */
(function () {
  "use strict";

  const imageBase =
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

  const pokemon = [
    {
      id: "emboar",
      nationalDex: 500,
      unovaDex: 6,
      names: { en: "Emboar", ptBr: "Emboar" },
      types: [
        { id: "fire", names: { en: "Fire", ptBr: "Fogo" } },
        { id: "fighting", names: { en: "Fighting", ptBr: "Lutador" } }
      ],
      abilities: [
        {
          id: "blaze",
          names: { en: "Blaze", ptBr: "Labareda" },
          kind: "standard",
          preferred: true
        },
        {
          id: "reckless",
          names: { en: "Reckless", ptBr: null },
          kind: "hidden",
          preferred: false
        }
      ],
      evolution: [
        { id: 498, names: { en: "Tepig", ptBr: "Tepig" }, level: null },
        { id: 499, names: { en: "Pignite", ptBr: "Pignite" }, level: 17 },
        { id: 500, names: { en: "Emboar", ptBr: "Emboar" }, level: 36 }
      ],
      capture: {
        baseSpeciesId: 498,
        baseSpecies: { en: "Tepig", ptBr: "Tepig" },
        method: { en: "Starter selection", ptBr: "Escolha do Pokémon inicial" },
        locations: [],
        levelRange: null,
        note: "Choose Tepig at the start of the game; it is not a wild encounter."
      }
    },
    {
      id: "krookodile",
      nationalDex: 553,
      unovaDex: 59,
      names: { en: "Krookodile", ptBr: "Krookodile" },
      types: [
        { id: "ground", names: { en: "Ground", ptBr: "Terra" } },
        { id: "dark", names: { en: "Dark", ptBr: "Sombrio" } }
      ],
      abilities: [
        {
          id: "intimidate",
          names: { en: "Intimidate", ptBr: "Intimidação" },
          kind: "standard",
          preferred: false
        },
        {
          id: "moxie",
          names: { en: "Moxie", ptBr: "Autoestima" },
          kind: "standard",
          preferred: true
        },
        {
          id: "anger-point",
          names: { en: "Anger Point", ptBr: null },
          kind: "hidden",
          preferred: false
        }
      ],
      evolution: [
        { id: 551, names: { en: "Sandile", ptBr: "Sandile" }, level: null },
        { id: 552, names: { en: "Krokorok", ptBr: "Krokorok" }, level: 29 },
        { id: 553, names: { en: "Krookodile", ptBr: "Krookodile" }, level: 40 }
      ],
      capture: {
        baseSpeciesId: 551,
        baseSpecies: { en: "Sandile", ptBr: "Sandile" },
        method: { en: "Walking encounter", ptBr: "Encontro caminhando" },
        locations: [
          { en: "Route 4", ptBr: "Rota 4", recommended: true },
          { en: "Desert Resort", ptBr: "Desert Resort", recommended: false },
          { en: "Relic Castle", ptBr: "Relic Castle", recommended: false }
        ],
        levelRange: { min: 15, max: 18 },
        note: "On Route 4, Sandile appears at levels 15–18."
      }
    },
    {
      id: "excadrill",
      nationalDex: 530,
      unovaDex: 36,
      names: { en: "Excadrill", ptBr: "Excadrill" },
      types: [
        { id: "ground", names: { en: "Ground", ptBr: "Terra" } },
        { id: "steel", names: { en: "Steel", ptBr: "Aço" } }
      ],
      abilities: [
        {
          id: "sand-rush",
          names: { en: "Sand Rush", ptBr: "Ímpeto de Areia" },
          kind: "standard",
          preferred: false
        },
        {
          id: "sand-force",
          names: { en: "Sand Force", ptBr: "Força da Areia" },
          kind: "standard",
          preferred: false
        },
        {
          id: "mold-breaker",
          names: { en: "Mold Breaker", ptBr: "Quebra-Moldes" },
          kind: "hidden",
          preferred: false
        }
      ],
      evolution: [
        { id: 529, names: { en: "Drilbur", ptBr: "Drilbur" }, level: null },
        { id: 530, names: { en: "Excadrill", ptBr: "Excadrill" }, level: 31 }
      ],
      capture: {
        baseSpeciesId: 529,
        baseSpecies: { en: "Drilbur", ptBr: "Drilbur" },
        method: { en: "Dust cloud", ptBr: "Nuvem de poeira" },
        locations: [
          { en: "Wellspring Cave", ptBr: "Wellspring Cave", recommended: true },
          { en: "Chargestone Cave", ptBr: "Chargestone Cave", recommended: false },
          { en: "Mistralton Cave", ptBr: "Mistralton Cave", recommended: false },
          { en: "Twist Mountain", ptBr: "Twist Mountain", recommended: false }
        ],
        levelRange: { min: 10, max: 13 },
        note: "In Wellspring Cave, find Drilbur in dust clouds at levels 10–13."
      }
    },
    {
      id: "jellicent",
      nationalDex: 593,
      unovaDex: 99,
      names: { en: "Jellicent", ptBr: "Jellicent" },
      types: [
        { id: "water", names: { en: "Water", ptBr: "Água" } },
        { id: "ghost", names: { en: "Ghost", ptBr: "Fantasma" } }
      ],
      abilities: [
        {
          id: "water-absorb",
          names: { en: "Water Absorb", ptBr: "Absorção de Água" },
          kind: "standard",
          preferred: true
        },
        {
          id: "cursed-body",
          names: { en: "Cursed Body", ptBr: null },
          kind: "standard",
          preferred: false
        },
        {
          id: "damp",
          names: { en: "Damp", ptBr: null },
          kind: "hidden",
          preferred: false
        }
      ],
      evolution: [
        { id: 592, names: { en: "Frillish", ptBr: "Frillish" }, level: null },
        { id: 593, names: { en: "Jellicent", ptBr: "Jellicent" }, level: 40 }
      ],
      capture: {
        baseSpeciesId: 592,
        baseSpecies: { en: "Frillish", ptBr: "Frillish" },
        method: { en: "Surf", ptBr: "Surfar" },
        locations: [
          { en: "Route 17", ptBr: "Rota 17", recommended: true },
          { en: "Route 18", ptBr: "Rota 18", recommended: true },
          { en: "Route 4", ptBr: "Rota 4", recommended: false },
          { en: "Driftveil City", ptBr: "Driftveil City", recommended: false },
          { en: "P2 Laboratory", ptBr: "P2 Laboratory", recommended: false }
        ],
        levelRange: { min: 5, max: 15 },
        note: "Surf encounters on Routes 17 and 18; Frillish appears at levels 5–15."
      }
    },
    {
      id: "galvantula",
      nationalDex: 596,
      unovaDex: 102,
      names: { en: "Galvantula", ptBr: "Galvantula" },
      types: [
        { id: "bug", names: { en: "Bug", ptBr: "Inseto" } },
        { id: "electric", names: { en: "Electric", ptBr: "Elétrico" } }
      ],
      abilities: [
        {
          id: "compound-eyes",
          names: { en: "Compound Eyes", ptBr: "Olhos Compostos" },
          kind: "standard",
          preferred: true
        },
        {
          id: "unnerve",
          names: { en: "Unnerve", ptBr: null },
          kind: "standard",
          preferred: false
        },
        {
          id: "swarm",
          names: { en: "Swarm", ptBr: null },
          kind: "hidden",
          preferred: false
        }
      ],
      evolution: [
        { id: 595, names: { en: "Joltik", ptBr: "Joltik" }, level: null },
        { id: 596, names: { en: "Galvantula", ptBr: "Galvantula" }, level: 36 }
      ],
      capture: {
        baseSpeciesId: 595,
        baseSpecies: { en: "Joltik", ptBr: "Joltik" },
        method: { en: "Walking encounter", ptBr: "Encontro caminhando" },
        locations: [
          { en: "Chargestone Cave", ptBr: "Chargestone Cave", recommended: true }
        ],
        levelRange: { min: 24, max: 27 },
        note: "Found walking through Chargestone Cave at levels 24–27."
      }
    },
    {
      id: "haxorus",
      nationalDex: 612,
      unovaDex: 118,
      names: { en: "Haxorus", ptBr: "Haxorus" },
      types: [{ id: "dragon", names: { en: "Dragon", ptBr: "Dragão" } }],
      abilities: [
        {
          id: "rivalry",
          names: { en: "Rivalry", ptBr: "Rivalidade" },
          kind: "standard",
          preferred: false
        },
        {
          id: "mold-breaker",
          names: { en: "Mold Breaker", ptBr: "Quebra-Moldes" },
          kind: "standard",
          preferred: false
        },
        {
          id: "unnerve",
          names: { en: "Unnerve", ptBr: null },
          kind: "hidden",
          preferred: false
        }
      ],
      evolution: [
        { id: 610, names: { en: "Axew", ptBr: "Axew" }, level: null },
        { id: 611, names: { en: "Fraxure", ptBr: "Fraxure" }, level: 38 },
        { id: 612, names: { en: "Haxorus", ptBr: "Haxorus" }, level: 48 }
      ],
      capture: {
        baseSpeciesId: 610,
        baseSpecies: { en: "Axew", ptBr: "Axew" },
        method: { en: "Walking encounter", ptBr: "Encontro caminhando" },
        locations: [
          { en: "Mistralton Cave", ptBr: "Mistralton Cave", recommended: true },
          { en: "Guidance Chamber", ptBr: "Guidance Chamber", recommended: false }
        ],
        levelRange: { min: 30, max: 31 },
        note: "Axew appears in Mistralton Cave at levels 30–31."
      }
    }
  ];

  const movePlans = [
    { pokemonId: "emboar", moveIds: ["heat-crash", "hammer-arm", "wild-charge", "rock-slide"] },
    { pokemonId: "krookodile", moveIds: ["earthquake", "crunch", "rock-slide", "brick-break"] },
    { pokemonId: "excadrill", moveIds: ["earthquake", "metal-claw", "rock-slide", "swords-dance"] },
    { pokemonId: "jellicent", moveIds: ["surf", "shadow-ball", "ice-beam", "recover"] },
    { pokemonId: "galvantula", moveIds: ["thunder", "bug-buzz", "volt-switch", "energy-ball"] },
    { pokemonId: "haxorus", moveIds: ["dragon-claw", "dragon-dance", "earthquake", "x-scissor"] }
  ];

  const moveDefinitions = [
    {
      id: "heat-crash",
      names: { en: "Heat Crash", ptBr: "Queda de Calor" },
      type: { en: "Fire", ptBr: "Fogo" },
      category: { en: "Physical", ptBr: "Físico" },
      power: "40–120 (varies by weight)",
      powerPtBr: "40–120 (varia conforme o peso)",
      accuracy: 100,
      pp: 10,
      users: {
        emboar: {
          method: "level",
          description: "Pignite/Emboar learns it at level 31.",
          descriptionPtBr: "Pignite ou Emboar aprende no nível 31.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "hammer-arm",
      names: { en: "Hammer Arm", ptBr: "Braço Martelo" },
      type: { en: "Fighting", ptBr: "Lutador" },
      category: { en: "Physical", ptBr: "Físico" },
      power: 100,
      accuracy: 90,
      pp: 10,
      users: {
        emboar: {
          method: "relearner",
          description: "Emboar's level-1 move; use the Move Reminder with a Heart Scale.",
          descriptionPtBr: "Golpe de nível 1 do Emboar; pode ser reaprendido com o lembrete de golpes e uma Heart Scale.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "wild-charge",
      names: { en: "Wild Charge", ptBr: "Investida Selvagem" },
      type: { en: "Electric", ptBr: "Elétrico" },
      category: { en: "Physical", ptBr: "Físico" },
      power: 90,
      accuracy: 100,
      pp: 15,
      users: {
        emboar: {
          method: "tm",
          item: "TM93",
          description: "TM93, found on Victory Road.",
          descriptionPtBr: "TM93, encontrada na Victory Road.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "rock-slide",
      names: { en: "Rock Slide", ptBr: "Deslizamento de Pedras" },
      type: { en: "Rock", ptBr: "Rocha" },
      category: { en: "Physical", ptBr: "Físico" },
      power: 75,
      accuracy: 90,
      pp: 10,
      users: {
        emboar: {
          method: "tm",
          item: "TM80",
          description: "TM80, found in Mistralton Cave.",
          descriptionPtBr: "TM80, encontrada na Mistralton Cave.",
          phase: "preLeague"
        },
        krookodile: {
          method: "tm",
          item: "TM80",
          description: "TM80, found in Mistralton Cave.",
          descriptionPtBr: "TM80, encontrada na Mistralton Cave.",
          phase: "preLeague"
        },
        excadrill: {
          method: "level",
          description: "Drilbur learns it at level 29; it is also compatible with TM80.",
          descriptionPtBr: "Drilbur aprende no nível 29; também pode aprender pela TM80.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "earthquake",
      names: { en: "Earthquake", ptBr: "Terremoto" },
      type: { en: "Ground", ptBr: "Terra" },
      category: { en: "Physical", ptBr: "Físico" },
      power: 100,
      accuracy: 100,
      pp: 10,
      users: {
        krookodile: {
          method: "level",
          description: "Krokorok learns it at level 48; Krookodile learns it at level 54.",
          descriptionPtBr: "Krokorok aprende no nível 48; Krookodile, no nível 54.",
          phase: "lateGame"
        },
        excadrill: {
          method: "level",
          description: "Drilbur learns it at level 33; Excadrill learns it at level 36.",
          descriptionPtBr: "Drilbur aprende no nível 33; Excadrill, no nível 36.",
          phase: "preLeague"
        },
        haxorus: {
          method: "tm",
          item: "TM26",
          description: "TM26 is in the post-game section of Relic Castle.",
          descriptionPtBr: "TM26 fica na área pós-jogo da Relic Castle.",
          phase: "postLeague"
        }
      }
    },
    {
      id: "crunch",
      names: { en: "Crunch", ptBr: "Triturar" },
      type: { en: "Dark", ptBr: "Sombrio" },
      category: { en: "Physical", ptBr: "Físico" },
      power: 80,
      accuracy: 100,
      pp: 15,
      users: {
        krookodile: {
          method: "level",
          description: "Sandile learns it at level 28.",
          descriptionPtBr: "Sandile aprende no nível 28.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "brick-break",
      names: { en: "Brick Break", ptBr: "Quebra-Telha" },
      type: { en: "Fighting", ptBr: "Lutador" },
      category: { en: "Physical", ptBr: "Físico" },
      power: 75,
      accuracy: 100,
      pp: 15,
      users: {
        krookodile: {
          method: "tm",
          item: "TM31",
          description: "TM31, found in Icirrus City.",
          descriptionPtBr: "TM31, encontrada em Icirrus City.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "metal-claw",
      names: { en: "Metal Claw", ptBr: "Garra de Metal" },
      type: { en: "Steel", ptBr: "Aço" },
      category: { en: "Physical", ptBr: "Físico" },
      power: 50,
      accuracy: 95,
      pp: 35,
      users: {
        excadrill: {
          method: "level",
          description: "Drilbur learns it at level 15.",
          descriptionPtBr: "Drilbur aprende no nível 15.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "swords-dance",
      names: { en: "Swords Dance", ptBr: "Dança das Espadas" },
      type: { en: "Normal", ptBr: "Normal" },
      category: { en: "Status", ptBr: "Status" },
      power: null,
      accuracy: null,
      pp: 30,
      users: {
        excadrill: {
          method: "tm",
          item: "TM75",
          description: "TM75, received from a Sage in the Dreamyard; Drilbur can also learn it at level 36.",
          descriptionPtBr: "TM75, recebida de um Sábio no Dreamyard; Drilbur também aprende no nível 36.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "surf",
      names: { en: "Surf", ptBr: "Surfar" },
      type: { en: "Water", ptBr: "Água" },
      category: { en: "Special", ptBr: "Especial" },
      power: 95,
      accuracy: 100,
      pp: 15,
      users: {
        jellicent: {
          method: "hm",
          item: "HM03",
          description: "HM03, received from Alder on Twist Mountain.",
          descriptionPtBr: "HM03, recebida de Alder na Twist Mountain.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "shadow-ball",
      names: { en: "Shadow Ball", ptBr: "Bola Sombria" },
      type: { en: "Ghost", ptBr: "Fantasma" },
      category: { en: "Special", ptBr: "Especial" },
      power: 80,
      accuracy: 100,
      pp: 15,
      users: {
        jellicent: {
          method: "tm",
          item: "TM30",
          description: "TM30 is on B2F of Relic Castle, accessible during the main story.",
          descriptionPtBr: "TM30 fica no B2F da Relic Castle, acessível durante a história principal.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "ice-beam",
      names: { en: "Ice Beam", ptBr: "Raio de Gelo" },
      type: { en: "Ice", ptBr: "Gelo" },
      category: { en: "Special", ptBr: "Especial" },
      power: 95,
      accuracy: 100,
      pp: 10,
      users: {
        jellicent: {
          method: "tm",
          item: "TM13",
          description: "TM13 is found in Giant Chasm after the main story.",
          descriptionPtBr: "TM13 fica na Giant Chasm, acessível após a história principal.",
          phase: "postLeague"
        }
      }
    },
    {
      id: "recover",
      names: { en: "Recover", ptBr: "Recuperação" },
      type: { en: "Normal", ptBr: "Normal" },
      category: { en: "Status", ptBr: "Status" },
      power: null,
      accuracy: null,
      pp: 10,
      users: {
        jellicent: {
          method: "level",
          description: "Frillish and Jellicent learn it at level 17.",
          descriptionPtBr: "Frillish e Jellicent aprendem no nível 17.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "thunder",
      names: { en: "Thunder", ptBr: "Trovão" },
      type: { en: "Electric", ptBr: "Elétrico" },
      category: { en: "Special", ptBr: "Especial" },
      power: 120,
      accuracy: 70,
      pp: 10,
      users: {
        galvantula: {
          method: "tm",
          item: "TM25",
          description: "TM25 is sold at the Icirrus City Poké Mart for ₽70,000.",
          descriptionPtBr: "TM25 é vendida no Poké Mart de Icirrus City por ₽70.000.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "bug-buzz",
      names: { en: "Bug Buzz", ptBr: "Zumbido de Inseto" },
      type: { en: "Bug", ptBr: "Inseto" },
      category: { en: "Special", ptBr: "Especial" },
      power: 90,
      accuracy: 100,
      pp: 10,
      users: {
        galvantula: {
          method: "level",
          description: "Joltik learns it at level 48; Galvantula learns it at level 60.",
          descriptionPtBr: "Joltik aprende no nível 48; Galvantula, no nível 60. É possível adiar a evolução para aprender antes.",
          phase: "lateGame"
        }
      }
    },
    {
      id: "volt-switch",
      names: { en: "Volt Switch", ptBr: "Volta Elétrica" },
      type: { en: "Electric", ptBr: "Elétrico" },
      category: { en: "Special", ptBr: "Especial" },
      power: 70,
      accuracy: 100,
      pp: 20,
      users: {
        galvantula: {
          method: "tm",
          item: "TM72",
          description: "TM72, received at Nimbasa City Gym.",
          descriptionPtBr: "TM72, recebida no Ginásio de Nimbasa City.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "energy-ball",
      names: { en: "Energy Ball", ptBr: "Energibola" },
      type: { en: "Grass", ptBr: "Grama" },
      category: { en: "Special", ptBr: "Especial" },
      power: 80,
      accuracy: 100,
      pp: 10,
      users: {
        galvantula: {
          method: "tm",
          item: "TM53",
          description: "TM53, found on Route 12.",
          descriptionPtBr: "TM53, encontrada na Route 12.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "dragon-claw",
      names: { en: "Dragon Claw", ptBr: "Garra de Dragão" },
      type: { en: "Dragon", ptBr: "Dragão" },
      category: { en: "Physical", ptBr: "Físico" },
      power: 80,
      accuracy: 100,
      pp: 15,
      users: {
        haxorus: {
          method: "tm",
          item: "TM02",
          description: "TM02 is found on Victory Road; Axew also learns the move at level 28.",
          descriptionPtBr: "TM02 fica na Victory Road; Axew também aprende o golpe no nível 28.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "dragon-dance",
      names: { en: "Dragon Dance", ptBr: "Dança do Dragão" },
      type: { en: "Dragon", ptBr: "Dragão" },
      category: { en: "Status", ptBr: "Status" },
      power: null,
      accuracy: null,
      pp: 20,
      users: {
        haxorus: {
          method: "level",
          description: "Axew learns it at level 32.",
          descriptionPtBr: "Axew aprende no nível 32.",
          phase: "preLeague"
        }
      }
    },
    {
      id: "x-scissor",
      names: { en: "X-Scissor", ptBr: "Corte X" },
      type: { en: "Bug", ptBr: "Inseto" },
      category: { en: "Physical", ptBr: "Físico" },
      power: 80,
      accuracy: 100,
      pp: 15,
      users: {
        haxorus: {
          method: "tm",
          item: "TM81",
          description: "TM81 is found on Route 7.",
          descriptionPtBr: "TM81 fica na Route 7.",
          phase: "preLeague"
        }
      }
    }
  ];

  const moveCorrections = [
    {
      pokemonId: "excadrill",
      removedMove: { en: "Iron Head", ptBr: "Cabeça de Ferro" },
      replacementMoveId: "metal-claw",
      reasonPtBr:
        "Iron Head não pode ser obtido em Pokémon Black; o tutor desse golpe está em Black 2/White 2. Metal Claw é uma alternativa disponível: Drilbur aprende no nível 15."
    }
  ];

  const natureCatalog = [
    { id: "hardy", en: "Hardy", raised: null, lowered: null },
    { id: "lonely", en: "Lonely", raised: "attack", lowered: "defense" },
    { id: "brave", en: "Brave", raised: "attack", lowered: "speed" },
    { id: "adamant", en: "Adamant", ptBr: "Firme", raised: "attack", lowered: "special-attack" },
    { id: "naughty", en: "Naughty", raised: "attack", lowered: "special-defense" },
    { id: "bold", en: "Bold", ptBr: "Ousada", raised: "defense", lowered: "attack" },
    { id: "docile", en: "Docile", raised: null, lowered: null },
    { id: "relaxed", en: "Relaxed", raised: "defense", lowered: "speed" },
    { id: "impish", en: "Impish", raised: "defense", lowered: "special-attack" },
    { id: "lax", en: "Lax", raised: "defense", lowered: "special-defense" },
    { id: "timid", en: "Timid", ptBr: "Medrosa", raised: "speed", lowered: "attack" },
    { id: "hasty", en: "Hasty", raised: "speed", lowered: "defense" },
    { id: "serious", en: "Serious", raised: null, lowered: null },
    { id: "jolly", en: "Jolly", ptBr: "Alegre", raised: "speed", lowered: "special-attack" },
    { id: "naive", en: "Naive", raised: "speed", lowered: "special-defense" },
    { id: "modest", en: "Modest", ptBr: "Modesta", raised: "special-attack", lowered: "attack" },
    { id: "mild", en: "Mild", raised: "special-attack", lowered: "defense" },
    { id: "quiet", en: "Quiet", raised: "special-attack", lowered: "speed" },
    { id: "bashful", en: "Bashful", raised: null, lowered: null },
    { id: "rash", en: "Rash", raised: "special-attack", lowered: "special-defense" },
    { id: "calm", en: "Calm", ptBr: "Calma", raised: "special-defense", lowered: "attack" },
    { id: "gentle", en: "Gentle", raised: "special-defense", lowered: "defense" },
    { id: "sassy", en: "Sassy", raised: "special-defense", lowered: "speed" },
    { id: "careful", en: "Careful", raised: "special-defense", lowered: "special-attack" },
    { id: "quirky", en: "Quirky", raised: null, lowered: null }
  ];

  const naturePlans = [
    {
      pokemonId: "emboar",
      recommended: "adamant",
      alternative: "jolly",
      reasons: {
        adamant: "Favorece os golpes físicos da build, aumentando Ataque.",
        jolly: "Prioriza Velocidade para agir antes, em troca de Ataque Especial."
      }
    },
    {
      pokemonId: "krookodile",
      recommended: "adamant",
      alternative: "jolly",
      reasons: {
        adamant: "Favorece os golpes físicos da build, aumentando Ataque.",
        jolly: "Prioriza Velocidade para agir antes, em troca de Ataque Especial."
      }
    },
    {
      pokemonId: "excadrill",
      recommended: "adamant",
      alternative: "jolly",
      reasons: {
        adamant: "Favorece os golpes físicos da build, aumentando Ataque.",
        jolly: "Prioriza Velocidade para agir antes, em troca de Ataque Especial."
      }
    },
    {
      pokemonId: "jellicent",
      recommended: "bold",
      alternative: "calm",
      reasons: {
        bold: "Aumenta Defesa para reforçar a resistência a golpes físicos.",
        calm: "Aumenta Defesa Especial para reforçar a resistência a golpes especiais."
      }
    },
    {
      pokemonId: "galvantula",
      recommended: "timid",
      alternative: "modest",
      reasons: {
        timid: "Aumenta Velocidade para favorecer ataques antes do oponente.",
        modest: "Aumenta Ataque Especial para priorizar dano em vez de Velocidade."
      }
    },
    {
      pokemonId: "haxorus",
      recommended: "adamant",
      alternative: "jolly",
      reasons: {
        adamant: "Favorece os golpes físicos da build, aumentando Ataque.",
        jolly: "Prioriza Velocidade para agir antes, em troca de Ataque Especial."
      }
    }
  ];

  const itemCatalog = [
    {
      id: "charcoal",
      name: "Charcoal",
      category: "held",
      effect: "Aumenta em 20% o poder dos golpes do tipo Fogo.",
      location: "Nacrene City (se respondeu Tepig ao receber o item inicial).",
      suggestedFor: ["emboar"],
      availability: "preLeague"
    },
    {
      id: "soft-sand",
      name: "Soft Sand",
      category: "held",
      effect: "Aumenta em 20% o poder dos golpes do tipo Terra.",
      location: "Desert Resort.",
      suggestedFor: ["krookodile", "excadrill"],
      availability: "preLeague"
    },
    {
      id: "metal-coat",
      name: "Metal Coat",
      category: "held",
      effect: "Aumenta em 20% o poder dos golpes do tipo Aço.",
      location: "Twist Mountain; também pode ser obtido com o Treasure Hunter na Route 13.",
      suggestedFor: ["excadrill"],
      availability: "preLeague"
    },
    {
      id: "mystic-water",
      name: "Mystic Water",
      category: "held",
      effect: "Aumenta em 20% o poder dos golpes do tipo Água.",
      location: "Wellspring Cave; também é oferecido em Nacrene City se respondeu Oshawott ao receber o item inicial.",
      suggestedFor: ["jellicent"],
      availability: "preLeague"
    },
    {
      id: "magnet",
      name: "Magnet",
      category: "held",
      effect: "Aumenta em 20% o poder dos golpes do tipo Elétrico.",
      location: "Chargestone Cave.",
      suggestedFor: ["galvantula"],
      availability: "preLeague"
    },
    {
      id: "dragon-fang",
      name: "Dragon Fang",
      category: "held",
      effect: "Aumenta em 20% o poder dos golpes do tipo Dragão.",
      location: "Dragonspiral Tower.",
      suggestedFor: ["haxorus"],
      availability: "preLeague"
    },
    {
      id: "leftovers",
      name: "Leftovers",
      category: "held",
      effect: "Recupera 1/16 do HP máximo ao fim de cada turno.",
      location: "Village Bridge; também pode vir com o Munchlax recebido por troca em Undella Town no verão.",
      suggestedFor: ["jellicent"],
      availability: "preLeague"
    },
    {
      id: "black-glasses",
      name: "Black Glasses",
      category: "held",
      effect: "Aumenta em 20% o poder dos golpes do tipo Sombrio.",
      location: "Desert Resort.",
      suggestedFor: ["krookodile"],
      availability: "preLeague"
    },
    {
      id: "never-melt-ice",
      name: "Never-Melt Ice",
      category: "held",
      effect: "Aumenta em 20% o poder dos golpes do tipo Gelo.",
      location: "Cold Storage.",
      suggestedFor: ["jellicent"],
      availability: "preLeague"
    },
    {
      id: "sitrus-berry",
      name: "Sitrus Berry",
      category: "berry",
      effect: "Quando o HP cai abaixo de 50%, restaura 25% do HP máximo e é consumida.",
      location: "A localização específica em Pokémon Black ainda não foi confirmada; não conte com ela no planejamento.",
      suggestedFor: [],
      availability: "unverified"
    },
    {
      id: "potion",
      name: "Potion",
      category: "recovery",
      effect: "Restaura 20 HP.",
      location: "Itens encontrados em Route 1 e Route 2; também vendidos em Poké Marts.",
      suggestedFor: [],
      availability: "preLeague"
    },
    {
      id: "super-potion",
      name: "Super Potion",
      category: "recovery",
      effect: "Restaura 50 HP.",
      location: "Route 2; Cheren também entrega uma em Route 3. Vendida em Poké Marts.",
      suggestedFor: [],
      availability: "preLeague"
    },
    {
      id: "hyper-potion",
      name: "Hyper Potion",
      category: "recovery",
      effect: "Restaura 200 HP.",
      location: "Encontrada em várias áreas a partir de Route 4; vendida em Poké Marts.",
      suggestedFor: [],
      availability: "preLeague"
    },
    {
      id: "revive",
      name: "Revive",
      category: "recovery",
      effect: "Revive um Pokémon desmaiado com metade do HP máximo.",
      location: "Encontrado em Route 5, Route 12, Dreamyard e outras áreas; vendido em Poké Marts.",
      suggestedFor: [],
      availability: "preLeague"
    },
    {
      id: "full-heal",
      name: "Full Heal",
      category: "recovery",
      effect: "Remove todos os problemas de status.",
      location: "Encontrado em Route 3, Route 8, Route 10, Route 12 e outras áreas; vendido em Poké Marts.",
      suggestedFor: [],
      availability: "preLeague"
    },
    {
      id: "full-restore",
      name: "Full Restore",
      category: "recovery",
      effect: "Restaura todo o HP e remove problemas de status.",
      location: "Route 8 (presente de Bianca); também encontrado em Route 9, Route 10 e N's Castle.",
      suggestedFor: [],
      availability: "preLeague"
    }
  ];

  const journeyStages = [
    {
      id: "striaton",
      title: "Início em Unova e Ginásio de Striaton",
      location: "Nuvema Town → Striaton City",
      milestone: "Insígnia Trio · Ginásio 1",
      story: "Escolha Tepig e vença Cress, o líder enfrentado por quem escolhe Tepig.",
      team: [
        "Tepig é o inicial; evolui para Pignite no nível 17 e Emboar no nível 36."
      ],
      phase: "preLeague"
    },
    {
      id: "wellspring-nacrene",
      title: "Wellspring Cave e Ginásio de Nacrene",
      location: "Route 3 → Wellspring Cave → Nacrene City",
      milestone: "Insígnia Básica · Ginásio 2",
      story: "Explore a Wellspring Cave e capture Drilbur nas nuvens de poeira antes de seguir a história até Nacrene.",
      team: [
        "Drilbur aparece nos níveis 10–13; evolui para Excadrill no nível 31.",
        "Mystic Water pode ser encontrada na Wellspring Cave; Charcoal pode ser recebido em Nacrene se Tepig foi escolhido."
      ],
      phase: "preLeague"
    },
    {
      id: "castelia",
      title: "Pinwheel Forest e Ginásio de Castelia",
      location: "Pinwheel Forest → Castelia City",
      milestone: "Insígnia Inseto · Ginásio 3",
      story: "Avance pela Pinwheel Forest e vença Burgh em Castelia City.",
      team: [
        "Treine Tepig/Pignite e Drilbur; a evolução de Pignite para Emboar ocorre no nível 36."
      ],
      phase: "preLeague"
    },
    {
      id: "route-four-nimbasa",
      title: "Route 4 e Ginásio de Nimbasa",
      location: "Route 4 → Desert Resort → Nimbasa City",
      milestone: "Insígnia Volt · Ginásio 4",
      story: "Atravesse Route 4 e vença Elesa em Nimbasa City.",
      team: [
        "Capture Sandile em Route 4, nos níveis 15–18; evolui para Krokorok no nível 29 e Krookodile no 40.",
        "Black Glasses e Soft Sand podem ser encontrados no Desert Resort."
      ],
      phase: "preLeague"
    },
    {
      id: "driftveil",
      title: "Cold Storage e Ginásio de Driftveil",
      location: "Cold Storage → Driftveil City",
      milestone: "Insígnia Quake · Ginásio 5",
      story: "Resolva o incidente da Team Plasma em Cold Storage e vença Clay em Driftveil City.",
      team: [
        "Treine Sandile/Krokorok rumo à evolução final no nível 40.",
        "Never-Melt Ice pode ser encontrado em Cold Storage."
      ],
      phase: "preLeague"
    },
    {
      id: "chargestone-mistralton",
      title: "Chargestone Cave e Ginásio de Mistralton",
      location: "Route 6 → Chargestone Cave → Mistralton City",
      milestone: "Insígnia Jet · Ginásio 6",
      story: "Atravesse Chargestone Cave e vença Skyla em Mistralton City.",
      team: [
        "Capture Joltik em Chargestone Cave, nos níveis 24–27; evolui para Galvantula no nível 36.",
        "Magnet pode ser encontrado em Chargestone Cave."
      ],
      phase: "preLeague"
    },
    {
      id: "surf-icirrus",
      title: "Twist Mountain, Surf e Ginásio de Icirrus",
      location: "Celestial Tower → Twist Mountain → Icirrus City",
      milestone: "Insígnia Icicle · Ginásio 7",
      story: "Após a Insígnia Jet, atravesse Twist Mountain; Alder entrega HM03 Surf no local. Depois, vença Brycen em Icirrus City.",
      team: [
        "Com Surf, alcance Mistralton Cave e capture Axew nos níveis 30–31; evolui nos níveis 38 e 48.",
        "Surf permite procurar Frillish nas Routes 17 e 18; evolui para Jellicent no nível 40."
      ],
      phase: "preLeague"
    },
    {
      id: "dragonspiral-opelucid",
      title: "Dragonspiral Tower e Ginásio de Opelucid",
      location: "Dragonspiral Tower → Opelucid City",
      milestone: "Insígnia Legend · Ginásio 8",
      story: "Avance pela Dragonspiral Tower e vença Drayden, o líder de Opelucid na versão Black.",
      team: [
        "Dragon Fang pode ser encontrado na Dragonspiral Tower.",
        "Continue treinando Axew/Fraxure até Haxorus no nível 48."
      ],
      phase: "preLeague"
    },
    {
      id: "victory-road-league",
      title: "Victory Road e a Liga Pokémon",
      location: "Victory Road → Pokémon League → N's Castle",
      milestone: "Elite dos Quatro → N → Ghetsis",
      story: "Prepare a equipe, atravesse Victory Road e conclua a sequência final da história principal.",
      team: [
        "TM93 Wild Charge, TM80 Rock Slide e TM02 Dragon Claw estão entre as máquinas planejadas antes da Liga.",
        "Os encontros e evoluções da equipe não exigem conteúdo de Black 2/White 2."
      ],
      phase: "preLeague"
    },
    {
      id: "postgame",
      title: "Pós-Liga: áreas liberadas após a história",
      location: "Relic Castle e Giant Chasm",
      milestone: "Conteúdo opcional pós-jogo",
      story: "Depois de concluir a história principal, volte às áreas liberadas para buscar as TMs que faltam ao conjunto planejado.",
      team: [
        "TM26 Earthquake: área pós-jogo da Relic Castle, planejada para Haxorus.",
        "TM13 Ice Beam: Giant Chasm após a história, planejada para Jellicent."
      ],
      phase: "postLeague"
    }
  ];

  const images = Object.fromEntries(
    pokemon.map((entry) => [
      entry.id,
      {
        artwork: `${imageBase}/other/official-artwork/${entry.nationalDex}.png`,
        sprite: `${imageBase}/${entry.nationalDex}.png`,
        captureSprite: `${imageBase}/${entry.capture.baseSpeciesId}.png`
      }
    ])
  );

  window.PokemonBlackData = Object.freeze({
    game: "Pokémon Black",
    versionId: "black",
    region: "Unova",
    trainer: "Gadiel",
    teamIds: pokemon.map((entry) => entry.nationalDex),
    pokemon,
    movePlans,
    moves: moveDefinitions,
    moveCorrections,
    natureCatalog,
    naturePlans,
    itemCatalog,
    journeyStages,
    images: Object.freeze(images),
    sources: Object.freeze({
      species: "https://pokeapi.co/api/v2/pokemon/{id}",
      encounter: "https://pokeapi.co/api/v2/pokemon/{id}/encounters (version: black)",
      evolution: "https://pokeapi.co/api/v2/evolution-chain/{id}",
      moveLearnsets: "https://pokeapi.co/api/v2/pokemon/{id} (version group: black-white)",
      moveStats: "https://www.serebii.net/attackdex-bw/{move}.shtml",
      tmLocations: "https://www.serebii.net/blackwhite/tmhm.shtml",
      natures: "https://bulbapedia.bulbagarden.net/wiki/Nature",
      items: "https://www.serebii.net/blackwhite/items.shtml",
      heldItemEffects: "https://bulbapedia.bulbagarden.net/wiki/Held_item",
      gymOrder: "https://www.serebii.net/blackwhite/gyms.shtml",
      twistMountain: "https://bulbapedia.bulbagarden.net/wiki/Twist_Mountain",
      relicCastle: "https://bulbapedia.bulbagarden.net/wiki/Relic_Castle",
      sprites: "https://github.com/PokeAPI/sprites"
    })
  });
})();
