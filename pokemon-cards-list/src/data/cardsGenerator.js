import { SetMappings, AVAILABLE_SET, CARD_SET } from "./setMapping";

function createDeck() {
  const deck = [];
  let globalIdCounter = 1;

  //loops through all sets
  for (const setName of AVAILABLE_SET) {
    const setMap = SetMappings[setName];
    const { cardKeys } = CARD_SET[setName];

    for (const cardKey of cardKeys) {
      const cardNumber = setMap[cardKey];

      //parsing
      const isTrainerCard = cardKey.startsWith("Trainer_");
      let type = null;
      let evoStages = null;
      if (!isTrainerCard) {
        [type, evoStages] = cardKey.split("_");
      }
    }
  }
}
