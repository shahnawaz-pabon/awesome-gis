import type { Place } from "@/types/geo";

/** Curated places of interest across Bangladesh. */
export const places: Place[] = [
  {
    id: "sonargaon",
    kind: "place",
    name: "Sonargaon",
    category: "Historical",
    subtitle: "Narayanganj",
    description:
      "One of the old capitals of the historic region of Bengal and an administrative centre of eastern Bengal. Its hinterland was the centre of the muslin trade, with a large population of weavers and artisans.",
    picture:
      "https://upload.wikimedia.org/wikipedia/commons/7/78/Sonargaon_Folk_Art_and_Craft_Museum_%2831000427270%29.jpg",
    position: [23.6475, 90.597778],
    link: "https://en.wikipedia.org/wiki/Sonargaon",
  },
  {
    id: "lalbagh-fort",
    kind: "place",
    name: "Lalbagh Fort",
    category: "Historical",
    subtitle: "Old Dhaka",
    description:
      "An incomplete 17th-century Mughal fort complex on the Buriganga river, begun by Prince Muhammad Azam and continued by Shaista Khan.",
    position: [23.7189, 90.3882],
    link: "https://en.wikipedia.org/wiki/Lalbagh_Fort",
  },
  {
    id: "ahsan-manzil",
    kind: "place",
    name: "Ahsan Manzil",
    category: "Cultural",
    subtitle: "Dhaka",
    description:
      "The 'Pink Palace' — former residence of the Nawabs of Dhaka, now a national museum on the banks of the Buriganga.",
    position: [23.7086, 90.406],
    link: "https://en.wikipedia.org/wiki/Ahsan_Manzil",
  },
  {
    id: "paharpur",
    kind: "place",
    name: "Somapura Mahavihara",
    category: "Historical",
    subtitle: "Paharpur, Naogaon",
    description:
      "A UNESCO World Heritage Site and one of the best-known Buddhist monasteries of the Indian subcontinent, built in the 8th century.",
    position: [25.0313, 88.9769],
    link: "https://en.wikipedia.org/wiki/Somapura_Mahavihara",
  },
  {
    id: "sixty-dome-mosque",
    kind: "place",
    name: "Sixty Dome Mosque",
    category: "Religious",
    subtitle: "Bagerhat",
    description:
      "The largest mosque in Bangladesh from the Sultanate period, part of the UNESCO-listed Historic Mosque City of Bagerhat.",
    position: [22.6744, 89.7419],
    link: "https://en.wikipedia.org/wiki/Sixty_Dome_Mosque",
  },
  {
    id: "mahasthangarh",
    kind: "place",
    name: "Mahasthangarh",
    category: "Historical",
    subtitle: "Bogura",
    description:
      "One of the earliest urban archaeological sites in Bangladesh, dating back to at least the 3rd century BC.",
    position: [24.9606, 89.3427],
    link: "https://en.wikipedia.org/wiki/Mahasthangarh",
  },
  {
    id: "sundarbans",
    kind: "place",
    name: "Sundarbans",
    category: "Natural",
    subtitle: "Khulna",
    description:
      "The largest mangrove forest in the world and home of the Royal Bengal tiger; a UNESCO World Heritage Site.",
    position: [21.9497, 89.1833],
    link: "https://en.wikipedia.org/wiki/Sundarbans",
  },
  {
    id: "coxs-bazar",
    kind: "place",
    name: "Cox's Bazar Beach",
    category: "Natural",
    subtitle: "Cox's Bazar",
    description: "One of the longest natural sandy sea beaches in the world, stretching about 120 km.",
    position: [21.4272, 92.0058],
    link: "https://en.wikipedia.org/wiki/Cox%27s_Bazar_Beach",
  },
  {
    id: "ratargul",
    kind: "place",
    name: "Ratargul Swamp Forest",
    category: "Natural",
    subtitle: "Sylhet",
    description: "A freshwater swamp forest that is submerged for several months each monsoon season.",
    position: [25.0, 91.9667],
    link: "https://en.wikipedia.org/wiki/Ratargul_Swamp_Forest",
  },
];
