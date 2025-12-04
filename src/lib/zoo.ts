// Schema definitions using Zod for animals API
import { z } from "zod";

export const NeedSchema = z.object({
  hunger: z.number().min(0).max(100),
  thirst: z.number().min(0).max(100),
  hygiene: z.number().min(0).max(100),
});

export const AnimalSchema = z.object({
  id: z.string(),
  name: z.string(),
  species: z.string(),
  enclosure: z.string(),
  needs: NeedSchema,
  age: z.number().int().min(0).max(60),
  weightKg: z.number().min(1).max(10000),
  healthScore: z.number().min(0).max(100),
  diet: z.enum(["Carnivore", "Herbivore", "Omnivore"]),
  region: z.enum([
    "Africa",
    "Asia",
    "Europe",
    "North America",
    "South America",
    "Australia",
    "Antarctica",
  ]),
  activity: z.enum(["resting", "active", "sleeping"]),
  temperament: z.enum(["docile", "playful", "aggressive", "skittish"]),
  endangered: z.boolean(),
  caretaker: z.string(),
  lastFedMinutes: z.number().int().min(0).max(720),
  lastWaterMinutes: z.number().int().min(0).max(720),
  lastCleanedMinutes: z.number().int().min(0).max(720),
  bio: z.string(),
  info: z.object({
    scientificName: z.string(),
    habitat: z.string(),
    lifespanYears: z.number().min(1).max(100),
    conservationStatus: z.string(),
    funFact: z.string(),
    wikiUrl: z.string().url().optional(),
  }),
});

export const AnimalsResponseSchema = z.object({
  generatedAt: z.string(),
  animals: z.array(AnimalSchema),
});

export type Need = z.infer<typeof NeedSchema>;
export type Animal = z.infer<typeof AnimalSchema>;
export type AnimalsResponse = z.infer<typeof AnimalsResponseSchema>;

export function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomNeeds(): Need {
  return {
    hunger: randomInt(0, 100),
    thirst: randomInt(0, 100),
    hygiene: randomInt(0, 100),
  };
}

export const SPECIES = [
  "Lion",
  "Tiger",
  "Elephant",
  "Giraffe",
  "Zebra",
  "Penguin",
  "Kangaroo",
  "Panda",
  "Gorilla",
  "Flamingo",
];

export const ENCLOSURES = [
  "Savannah",
  "Rainforest",
  "Arctic",
  "Outback",
  "Mountain",
  "Wetlands",
];

const SPECIES_INFO: Record<
  string,
  {
    scientificName: string;
    habitat: string;
    lifespanYears: number;
    conservationStatus: string;
    funFact: string;
    wikiUrl: string;
  }
> = {
  Lion: {
    scientificName: "Panthera leo",
    habitat: "Grasslands and savannas",
    lifespanYears: 12,
    conservationStatus: "Vulnerable",
    funFact: "Lions are the only big cats that live in groups called prides.",
    wikiUrl: "https://en.wikipedia.org/wiki/Lion",
  },
  Tiger: {
    scientificName: "Panthera tigris",
    habitat: "Forests and grasslands",
    lifespanYears: 15,
    conservationStatus: "Endangered",
    funFact: "Tigers are powerful swimmers and enjoy water.",
    wikiUrl: "https://en.wikipedia.org/wiki/Tiger",
  },
  Elephant: {
    scientificName: "Loxodonta / Elephas",
    habitat: "Savannas, forests, and deserts",
    lifespanYears: 60,
    conservationStatus: "Vulnerable",
    funFact:
      "Elephants use their trunks for breathing, smelling, drinking, and grabbing.",
    wikiUrl: "https://en.wikipedia.org/wiki/Elephant",
  },
  Giraffe: {
    scientificName: "Giraffa camelopardalis",
    habitat: "Savannas and woodlands",
    lifespanYears: 25,
    conservationStatus: "Vulnerable",
    funFact:
      "Giraffes have the same number of neck vertebrae as humans: seven.",
    wikiUrl: "https://en.wikipedia.org/wiki/Giraffe",
  },
  Zebra: {
    scientificName: "Equus zebra / quagga / grevyi",
    habitat: "Grasslands and savannas",
    lifespanYears: 25,
    conservationStatus: "Near Threatened",
    funFact: "Each zebra's stripe pattern is unique like a fingerprint.",
    wikiUrl: "https://en.wikipedia.org/wiki/Zebra",
  },
  Penguin: {
    scientificName: "Spheniscidae",
    habitat: "Coastal regions and islands of the Southern Hemisphere",
    lifespanYears: 20,
    conservationStatus: "Varies by species",
    funFact: "Penguins 'fly' underwater using their wings like flippers.",
    wikiUrl: "https://en.wikipedia.org/wiki/Penguin",
  },
  Kangaroo: {
    scientificName: "Macropodidae",
    habitat: "Grasslands and open forests of Australia",
    lifespanYears: 20,
    conservationStatus: "Least Concern",
    funFact: "Kangaroos can't move backward easily due to their anatomy.",
    wikiUrl: "https://en.wikipedia.org/wiki/Kangaroo",
  },
  Panda: {
    scientificName: "Ailuropoda melanoleuca",
    habitat: "Temperate broadleaf forests",
    lifespanYears: 20,
    conservationStatus: "Vulnerable",
    funFact: "Pandas spend up to 12 hours a day eating bamboo.",
    wikiUrl: "https://en.wikipedia.org/wiki/Giant_panda",
  },
  Gorilla: {
    scientificName: "Gorilla gorilla / Gorilla beringei",
    habitat: "Tropical and subtropical forests",
    lifespanYears: 35,
    conservationStatus: "Endangered",
    funFact: "Gorillas share 98% of their DNA with humans.",
    wikiUrl: "https://en.wikipedia.org/wiki/Gorilla",
  },
  Flamingo: {
    scientificName: "Phoenicopteridae",
    habitat: "Lakes and lagoons",
    lifespanYears: 30,
    conservationStatus: "Least Concern",
    funFact: "Flamingos get their pink color from carotenoids in their diet.",
    wikiUrl: "https://en.wikipedia.org/wiki/Flamingo",
  },
};

export function generateAnimals(count = 8): Animal[] {
  return Array.from({ length: count }).map((_, i) => {
    const species = SPECIES[randomInt(0, SPECIES.length - 1)];
    const name = `${species} ${i + 1}`;
    const enclosure = ENCLOSURES[randomInt(0, ENCLOSURES.length - 1)];
    const diets = ["Carnivore", "Herbivore", "Omnivore"] as const;
    const regions = [
      "Africa",
      "Asia",
      "Europe",
      "North America",
      "South America",
      "Australia",
      "Antarctica",
    ] as const;
    const activities = ["resting", "active", "sleeping"] as const;
    const temperaments = [
      "docile",
      "playful",
      "aggressive",
      "skittish",
    ] as const;
    const caretakerNames = [
      "Alex",
      "Jamie",
      "Taylor",
      "Jordan",
      "Morgan",
      "Riley",
    ];
    const diet = diets[randomInt(0, diets.length - 1)];
    const region = regions[randomInt(0, regions.length - 1)];
    const activity = activities[randomInt(0, activities.length - 1)];
    const temperament = temperaments[randomInt(0, temperaments.length - 1)];
    const caretaker = caretakerNames[randomInt(0, caretakerNames.length - 1)];
    const info = SPECIES_INFO[species] ?? {
      scientificName: species,
      habitat: enclosure,
      lifespanYears: 20,
      conservationStatus: "Data Deficient",
      funFact: `${species} is a fascinating animal found worldwide.`,
      wikiUrl: "https://en.wikipedia.org/wiki/Animal",
    };
    return {
      id: `${species}-${i + 1}`.toLowerCase().replace(/\s+/g, "-"),
      name,
      species,
      enclosure,
      needs: randomNeeds(),
      age: randomInt(1, 25),
      weightKg: randomInt(20, 800),
      healthScore: randomInt(50, 100),
      diet,
      region,
      activity,
      temperament,
      endangered: Math.random() < 0.3,
      caretaker,
      lastFedMinutes: randomInt(10, 360),
      lastWaterMinutes: randomInt(5, 240),
      lastCleanedMinutes: randomInt(30, 720),
      bio: `${name} is a ${diet.toLowerCase()} ${species.toLowerCase()} native to ${region.toLowerCase()}. Currently ${activity}, with a ${temperament} temperament. Lives in the ${enclosure.toLowerCase()} and is cared for by ${caretaker}.`,
      info,
    };
  });
}

// Simple emoji icon mapping to visually represent species in the UI
export function speciesIcon(species: string): string {
  const map: Record<string, string> = {
    Lion: "🦁",
    Tiger: "🐯",
    Elephant: "🐘",
    Giraffe: "🦒",
    Zebra: "🦓",
    Penguin: "🐧",
    Kangaroo: "🦘",
    Panda: "🐼",
    Gorilla: "🦍",
    Flamingo: "🦩",
  };
  return map[species] ?? "🐾";
}

// Theme mapping to style cards with vibrant gradients per species
export function speciesTheme(species: string): {
  gradient: string;
  badge: string;
} {
  const themes: Record<string, { gradient: string; badge: string }> = {
    Lion: {
      gradient: "from-amber-300 via-orange-400 to-red-500",
      badge: "bg-amber-100 text-amber-700",
    },
    Tiger: {
      gradient: "from-orange-300 via-amber-400 to-red-500",
      badge: "bg-orange-100 text-orange-700",
    },
    Elephant: {
      gradient: "from-slate-300 via-slate-400 to-gray-500",
      badge: "bg-slate-100 text-slate-700",
    },
    Giraffe: {
      gradient: "from-yellow-200 via-amber-300 to-orange-400",
      badge: "bg-yellow-100 text-yellow-700",
    },
    Zebra: {
      gradient: "from-zinc-200 via-slate-400 to-zinc-600",
      badge: "bg-zinc-100 text-zinc-700",
    },
    Penguin: {
      gradient: "from-cyan-300 via-sky-400 to-blue-500",
      badge: "bg-sky-100 text-sky-700",
    },
    Kangaroo: {
      gradient: "from-amber-200 via-orange-300 to-rose-400",
      badge: "bg-rose-100 text-rose-700",
    },
    Panda: {
      gradient: "from-emerald-300 via-green-400 to-teal-500",
      badge: "bg-emerald-100 text-emerald-700",
    },
    Gorilla: {
      gradient: "from-purple-300 via-violet-400 to-fuchsia-500",
      badge: "bg-violet-100 text-violet-700",
    },
    Flamingo: {
      gradient: "from-pink-300 via-rose-400 to-fuchsia-500",
      badge: "bg-pink-100 text-pink-700",
    },
  };
  return (
    themes[species] ?? {
      gradient: "from-slate-300 via-slate-400 to-slate-500",
      badge: "bg-slate-100 text-slate-700",
    }
  );
}
