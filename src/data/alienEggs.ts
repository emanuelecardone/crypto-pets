import { Eggs } from "../types/eggs";
import { alienPetSpecies } from "./alienPets";

export const alienEggs: Eggs = {
  common: {
    rarity: "common",
    price: 40,
    pets: alienPetSpecies.common,
  },
  uncommon: {
    rarity: "uncommon",
    price: 160,
    pets: alienPetSpecies.uncommon,
  },
  rare: {
    rarity: "rare",
    price: 640,
    pets: alienPetSpecies.rare,
  },
  epic: {
    rarity: "epic",
    price: 2560,
    pets: alienPetSpecies.epic,
  },
  legendary: {
    rarity: "legendary",
    price: 10240,
    pets: alienPetSpecies.legendary,
  },
  mythic: {
    rarity: "mythic",
    price: 40960,
    pets: alienPetSpecies.mythic,
  },
  astral: {
    rarity: "astral",
    price: 163840,
    pets: alienPetSpecies.astral,
  },
};
