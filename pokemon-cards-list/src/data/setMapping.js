const TYPES = [
  "Colorless",
  "Fire",
  "Water",
  "Grass",
  "Lighting",
  "Fighting",
  "Psychic",
  "Darkness",
  "Dragon",
  "Fairy",
  "TrainerCard",
];
const EVO_STAGES = ["Basic", "Stage1", "Stage2"];

const ALL_SETS = ["baseSet", "jungle", "fossil", "teamRocket", "baseSet2"];

const DEFAULT_STANDARD_KEYS = [];
for (const type of TYPES) {
  for (const stage of EVO_STAGES) {
    DEFAULT_STANDARD_KEYS.push(`${stage}_${type}`);
  }
}

//sets defination
export const CARD_SET = {
  baseSet: {
    type: TYPES,
    stage: EVO_STAGES,
    cardKeys: [
      ...generatePkmKeys(TYPES, EVO_STAGES),
      ...generateTrainerCards(26),
    ],
  },
  jungle: {
    cardKeys: [
      ...generatePkmKeys(TYPES, EVO_STAGES),
      ...generateTrainerCards(1),
    ],
  },
  fossil: {
    cardKeys: [
      ...generatePkmKeys(TYPES, EVO_STAGES),
      ...generateTrainerCards(5),
    ],
  },
  teamRocket: {
    cardKeys: [
      ...generatePkmKeys(TYPES, EVO_STAGES),
      ...generateTrainerCards(11),
    ],
  },
};

//generaate an array of pokemon cards
function generatePkmKeys(type, stage) {
  const pkmKeys = [];
  for (const type of TYPES) {
    for (const stage of EVO_STAGES) {
      keys.push(`${stage}_${type}`);
    }
  }
  return pkmKeys;
}

//generaate an array of trainer cards
function generateTrainerKeys(count) {
  const keys = [];
  for (let i = 0; i <= count; i++) {
    const suffix = i < 10 ? `0${i}` : String(i);
    keys.push(`Trainer_${suffix}`);
  }
  return keys;

  //generaate an array of energy cards
  function generateEnergyKeys(type, count) {
    const eKeys = [];
    for (const type of TYPES) {
      for (let i = 0; i <= count; i++) {
        const suffix = i < 10 ? `0${i}` : String(i);
        keys.push(`Energy_${suffix}_${type}`);
      }
      return eKeys;
    }
  }
}

//function for randomization
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function generaateRandomMapping(setName) {
  const mapping = {};
  const inventory = CARD_SET[setName];
  if (!inventory) return {};

  const cardKeys = inventory.cardKeys;
  const totalCards = cardKeys.length;

  let fileNumbers = Array.from({ length: totalCards }, (_, i) => String(i + 1));
  fileNumbers = shuffleArray(fileNumbers);

  for (let i = 0; i < totalCards; i++) {
    mapping[cardKeys[i]] = fileNumbers[i];
  }
  return mapping;
}

export const SetMappings = {};
export const AVAILABLE_SET = Object.keys(CARD_SET);

AVAILABLE_SET.forEach((setName) => {
  SetMappings[setName] = generaateRandomMapping(setName);
});
