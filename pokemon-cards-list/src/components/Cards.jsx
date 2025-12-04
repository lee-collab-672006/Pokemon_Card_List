//src/component/Cards.jsx

import React from "react";
import { useCardImage } from "../hooks/useCardImages";

/**
 @param {object} props
 @param {string} <props className="type"></props> - the type of the pkm cards (e.g fire, water, grass, ground,...)
 @param {string} <props className="evoStage"></props> - evolution stages of the cards (e.g basic, stage 1, stage 2)
 @param {boolean} <props className="isEx/Gx/V"></props> - check if the card is a gx/ex/v card
 @param {boolean} <props className="isTrainer"></props> - check if the card is a Trainer card
 @param {boolean} <props className="isFaceUp"></props> - whether to show the front or back of the card
 */

function Card({
  type,
  evoStage,
  id,
  isFaceUp = true,
  isEX = false,
  isGX = false,
  isV = false,
  isex2 = false,
  isTrainerCard = false,
  isEnergyCard = false,
  setName,
  cardNumber,
  trainerCardType,
  energyCardType,
  onCardClick,
}) {
  const imageSRC = useCardImage(
    isFaceUp,
    setName,
    cardNumber,
    isTrainerCard,
    trainerCardType,
    isEnergyCard,
    energyCardType
  );
  // default card (base styles)
  const baseCardStyle = {
    width: "238px",
    height: "332px",
    borderRadius: "15px",
    padding: "15px",
    margin: "5px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
    boxShadow: "2px 2px 5px rgba(0,0,0,0.2)",
  };

  const cardFaceStyle = { boxShadow: "0 0 8px black" };

  // indicate the style for each ex/gx/v cards
  const EXStyle = { boxShadow: "0 0 8px #4A4644" };

  const GXStyle = { boxShadow: "0 0 10px #30B8F0" };

  const VStyle = { boxShadow: "0 0 12px silver, 0 0 6px grey" };

  const ex2Style = { boxShadow: "0 0 12px silver" };
}

const specialCards = isEX
  ? EXStyle
  : isGX
  ? GXStyle
  : isV
  ? VStyle
  : isex2
  ? ex2Style
  : cardFaceStyle;

const finalStyle = { ...baseCardStyle, ...specialCards };

const handleClick = () => {
  if (onCardClick && id) {
    onCardClick(id);
  }
};
const imageStyle = { width: "100%", height: "100%", display: "block" };

return (
  <div onClick={handleClick} style={finalStyle}>
    <img
      src={imageSRC}
      alt={`${evoStage} of ${type} (${setName})`}
      style={imageStyle}
    />
  </div>
);
export default Card;
