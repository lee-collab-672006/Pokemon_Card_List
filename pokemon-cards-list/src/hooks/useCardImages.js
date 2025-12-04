import { useState, useEffect } from "react";
import { cardMap } from "../components/CardsMapping";

const CARD_BACK = "../assets/CardBack.png";

export function useCardImage(
  isFaceUp,
  setName,
  cardNumber,
  isTrainerCard,
  trainerCardType,
  isEnergyCard,
  energyCardType
) {
  const [imageSRC, setImageSRC] = useState(null);

  useEffect(() => {
    if (isFaceUp && cardNumber) {
      let key;

      if (isTrainerCard) {
        const cardKey = trainerCardType;
        key = `${setName}_${cardKey}`;
      } else if (isEnergyCard) {
        const cardKey = energyCardType;
        key = `${setName}_${cardKey}`;
      } else {
        key = `${setName}_${cardNumber}`;
      }

      const imageProm = cardMap[key];

      if (imageProm) {
        imageProm()
          .then((module) => {
            setImageSRC(module.default);
          })
          .catch((error) => {
            console.error(`${key}, error`);
            setImageSRC(null);
          });
      } else {
        setImageSRC(null);
      }
    } else {
      import(CARD_BACK).then((module) => {
        setImageSRC(module.default);
      });
    }
  }, [
    isFaceUp,
    setName,
    cardNumber,
    isTrainerCard,
    trainerCardType,
    isEnergyCard,
    energyCardType,
  ]);
  return imageSRC;
}
