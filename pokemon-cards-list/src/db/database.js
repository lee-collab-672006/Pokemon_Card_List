import { createRxDatabase } from "@rxdb/core";
import { getRxStorageDexie } from "@rxdb/dexie";

const cardSchema = {
  title: "pkmCardSchema",
  version: 0,
  primaryKey: "id",
  type: "object",
  properties: {
    id: { type: "string", maxLength: 10 },
    type: { type: "string" },
    evoStage: { type: "string" },
    isFaceUp: { type: "boolean" },
    isEX: { type: "boolean" },
    isGX: { type: "boolean" },
    isV: { type: "boolean" },
    isex2: { type: "boolean" },
    isTrainerCard: { type: "boolean" },
    trainerCardType: { type: "string", nullable: true },
    isEnergyCard: { type: "boolean" },
    energyCardType: { type: "string", nullable: true },
    setName: { type: "string" },
    cardNumber: { type: "string" },
  },
  required: [
    "id",
    "type",
    "evoStage",
    "setName",
    "cardNumber",
    "isTrainerCard",
    "isEnergyCard",
  ],
};

export async function initializeDatabase() {
  const db = await createRxDatabase({
    name: "pokemonCardListdb",
    storage: getRxStorageDexie(),
  });

  await db.addCollections({
    drawncards: {
      schema: cardSchema,
    },
  });

  return db;
}
