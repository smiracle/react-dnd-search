import { useEffect } from "react";

const importAllImages = (r: any) => {
  let images: any = {};
  r.keys().map((item: any) => {
    return (images[item.replace("./", "")] = r(item));
  });
  return images;
};

export const itemImages = importAllImages(
  require.context("../images/items", false, /\.(gif|jpe?g|svg)$/)
);

export const spellImages = importAllImages(
  require.context("../images/spells", false, /\.(gif|jpe?g|svg)$/)
);

export const monsterImages = importAllImages(
  require.context("../images/monsters", false, /\.(gif|jpe?g|svg)$/)
);

const enum sizes {
  Tiny = 1,
  Small,
  Medium,
  Large,
  Huge,
  Gargantuan,
}

export const sizeAbbreviationMap = new Map<string, sizes>([
  ["T", sizes.Tiny],
  ["S", sizes.Small],
  ["M", sizes.Medium],
  ["L", sizes.Large],
  ["H", sizes.Huge],
  ["G", sizes.Gargantuan],
]);

export const sizeStringMap = new Map<sizes, string>([
  [sizes.Tiny, "Tiny"],
  [sizes.Small, "Small"],
  [sizes.Medium, "Medium"],
  [sizes.Large, "Large"],
  [sizes.Huge, "Huge"],
  [sizes.Gargantuan, "Gargantuan"],
]);

const itemRarityOrder = [
  "None",
  "Common",
  "Unknown",
  "Uncommon",
  "Rare",
  "Very Rare",
  "Legendary",
  "Artifact",
];

export const getNearestCr = (crNum: number) => {
  if (crNum < 0.0625) {
    return 0;
  } else if (crNum < 0.1875) {
    return 0.125;
  } else if (crNum < 0.3125) {
    return 0.25;
  } else if (crNum < 0.75) {
    return 0.5;
  } else if (crNum < 30) {
    return Math.floor(crNum);
  } else {
    return 30;
  }
};

export const getHigherCr = (crNum: number) => {
  if (crNum === 30) {
    return 30;
  }
  switch (crNum) {
    case 0:
      return 0.125;
    case 0.125:
      return 0.25;
    case 0.25:
      return 0.5;
    case 0.5:
      return 1;
    default:
      return crNum + 1;
  }
};

export const getLowerCr = (crNum: number) => {
  if (crNum === 0) {
    return 0;
  }
  switch (crNum) {
    case 0.125:
      return 0;
    case 0.25:
      return 0.125;
    case 0.5:
      return 0.25;
    case 1:
      return 0.5;
    default:
      return crNum - 1;
  }
};

export const getProficiencyBonus = (level: number) => {
  if (level === 0 || level > 30) {
    throw new Error("Invalid level " + level);
  }
  return Math.floor(level / 4) + 2;
};

export const getRandom = (array: Array<any>) => {
  return array[Math.floor(Math.random() * array.length)];
};

export const getRandomNumber = (maxNumber: number) => {
  return Math.floor(Math.random() * maxNumber);
};

export const getStatModifier = (stat: number) => {
  const num = Math.round((stat - 10) / 2);
  return num;
};

export const getStatModifierString = (stat: number) => {
  const num = Math.round((stat - 10) / 2);
  if (num >= 0) {
    return "+" + num;
  } else {
    return num;
  }
};

export const getStringRecursive = (
  s: string,
  iterationIndex: number,
  obj: any
) => {
  if (typeof obj == "object") {
    let index = 0;
    for (const [key, value] of Object.entries(obj)) {
      if (Array.isArray(value)) {
        s = getStringRecursive(s, iterationIndex++, value);
      } else if (typeof value == "object") {
        s = getStringRecursive(s, iterationIndex++, value);
      } else {
        s +=
          (Array.isArray(obj) || obj.name ? "" : key) +
          (String(value).length < 20 && obj.name && iterationIndex > 0
            ? "<br/>"
            : "") +
          (String(value).length < 20 && obj.name ? " <b>" : " ") +
          value +
          (String(value).length < 20 && obj.name ? ".</b>" : "") +
          (!obj.name && index < Object.entries(obj).length - 1 ? ", " : "");
      }
      index++;
    }
  } else {
    s += obj;
  }
  return String(s);
};

export const getSortFunction = (sortType: string) => {
  if (sortType === "value") {
    return (a: any, b: any) => {
      if (a == null || a.value == null) {
        return 1;
      } else if (b == null || b.value == null) {
        return -1;
      }
      return a.value - b.value;
    };
  } else if (sortType === "value-desc") {
    return (a: any, b: any) => {
      if (a == null || a.value == null) {
        return 1;
      } else if (b == null || b.value == null) {
        return -1;
      }
      return b.value - a.value;
    };
  } else if (sortType === "rarity") {
    return (a: any, b: any) => {
      if (a == null || b == null || a.rarity == null || b.rarity == null) {
        return 0;
      }
      return (
        itemRarityOrder.indexOf(a.rarity) - itemRarityOrder.indexOf(b.rarity)
      );
    };
  } else if (sortType === "rarity-desc") {
    return (a: any, b: any) => {
      if (a == null || b == null || a.rarity == null || b.rarity == null) {
        return 0;
      }
      return (
        itemRarityOrder.indexOf(b.rarity) - itemRarityOrder.indexOf(a.rarity)
      );
    };
  } else if (sortType.includes("desc")) {
    const sortTypeSansDesc = sortType.substring(0, sortType.indexOf("-"));
    return (a: any, b: any) => {
      if (a == null || b == null) {
        return 0;
      }
      if (a[sortTypeSansDesc] > b[sortTypeSansDesc]) {
        return -1;
      } else if (a[sortTypeSansDesc] < b[sortTypeSansDesc]) {
        return 1;
      } else {
        return 0;
      }
    };
  } else {
    return (a: any, b: any) => {
      if (a == null || b == null) {
        return 0;
      }
      if (a[sortType] < b[sortType]) {
        return -1;
      } else if (a[sortType] > b[sortType]) {
        return 1;
      } else {
        return 0;
      }
    };
  }
};

export const useOnClickOutside = (ref: any, handler: any) => {
  useEffect(() => {
    const listener = (event: any) => {
      // Do nothing if clicking ref's element or descendent elements
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }

      handler(event);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
};
