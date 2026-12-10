import { Pets } from "../types/pets";

export const alienPetSpecies: Pets = {
  common: [
    {
      name: "Cosmic Microbe",
      emoji: "\u{1FAE5}",
      rarity: "common",
      baseValue: 80,
      earnings: 2,
    },
  ],
  uncommon: [
    {
      name: "Nebula Jelly",
      emoji: "\u{1F419}",
      rarity: "uncommon",
      baseValue: 320,
      earnings: 8,
    },
  ],
  rare: [
    {
      name: "Cyber Droid",
      emoji: "\u{1F916}",
      rarity: "rare",
      baseValue: 1280,
      earnings: 32,
    },
  ],
  epic: [
    {
      name: "Void Invader",
      emoji: "\u{1F47E}",
      rarity: "epic",
      baseValue: 5120,
      earnings: 128,
    },
  ],
  legendary: [
    {
      name: "Star Larson",
      emoji: "\u{1F47D}",
      rarity: "legendary",
      baseValue: 20480,
      earnings: 512,
    },
  ],
  mythic: [
    {
      name: "Quantum Probe",
      emoji: "\u{1F6F0}\u{FE0F}",
      rarity: "mythic",
      baseValue: 81920,
      earnings: 2048,
    },
  ],
  astral: [
    {
      name: "Galactic Overlord",
      emoji: "\u{1F6F8}",
      rarity: "astral",
      baseValue: 327680,
      earnings: 8192,
    },
  ],
};
