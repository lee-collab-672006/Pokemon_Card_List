//scans the entire card folder
const allCards = import.meta.glob("/src/assets/**/*.png");

export const cardMap = Object.keys(allCards).reduce((map, path) => {
  //extract a specific set
  const parts = path.split("/");
  const setName = parts[parts.length - 2];

  //extract card names/codes and remove the .png
  const cardNames = parts.pop().replace(".png", "");

  //combine the card name and set name
  const mapKey = "${setName}_${cardNames}";

  //stores the input function
  map[mapKey] = allCards[path];
  return map;
}, {});
