import type { StaticImageData } from "next/image";
import type { Localized } from "@/lib/i18n";
import lineup from "../../public/images/hero/las-flores-lineup.jpg";
import lineupPortrait from "../../public/images/hero/las-flores-lineup-portrait.jpg";
import waveBarrel from "../../public/images/hero/wave-barrel.jpg";
import sunset from "../../public/images/hero/sunset-low-tide.jpg";
import quadrupleRoom from "../../public/images/rooms/quadruple-room.jpg";
import roomExteriors from "../../public/images/rooms/room-exteriors.jpg";
import stonePath from "../../public/images/rooms/stone-path.jpg";
import privateBathroom from "../../public/images/rooms/private-bathroom.jpg";
import bathroomDetail from "../../public/images/rooms/bathroom-detail.jpg";
import diningTerrace from "../../public/images/restaurant/dining-terrace.jpg";
import boardRackClose from "../../public/images/surf/board-rack-close.jpg";
import boardRackThatch from "../../public/images/surf/board-rack-thatch.jpg";
import beach from "../../public/images/surf/las-flores-beach.jpg";
import poolHammocks from "../../public/images/experiences/pool-and-hammocks.jpg";
import poolUmbrella from "../../public/images/experiences/pool-umbrella.jpg";
import sunLoungers from "../../public/images/experiences/sun-loungers.jpg";
import shore from "../../public/images/gallery/las-flores-shore.jpg";
import paddlingOut from "../../public/images/surf/paddling-out.jpg";
import courtyard from "../../public/images/gallery/courtyard-dusk.jpg";

export type Photo = {
  src: StaticImageData;
  alt: Localized;
  caption: Localized;
  /** CSS object-position used whenever the photo is cropped. */
  focus?: string;
};

/**
 * Homepage hero. Not a resort photo: "Punta Mango (DJI 0927 (1))" by Casa Presidencial
 * El Salvador, released under CC0. Its GPS position is about 250 m from the resort.
 * https://commons.wikimedia.org/wiki/File:Punta_Mango_(DJI_0927_(1)).jpg
 */
export const heroPhoto = {
  wide: lineup,
  tall: lineupPortrait,
  alt: {
    es: "Surfistas esperando olas frente a la playa, con palmeras y colinas verdes al fondo",
    en: "Surfers waiting for waves off the beach, with palms and green hills behind",
  },
} satisfies { wide: StaticImageData; tall: StaticImageData; alt: Localized };

export const photos = {
  waveBarrel: {
    src: waveBarrel,
    focus: "44% 50%",
    alt: {
      es: "Surfista dentro de un tubo en una ola de Playa Las Flores",
      en: "Surfer inside a barrelling wave at Playa Las Flores",
    },
    caption: { es: "Dentro del tubo", en: "Inside the barrel" },
  },
  sunset: {
    src: sunset,
    focus: "50% 62%",
    alt: {
      es: "Atardecer dorado reflejado en la arena mojada de Playa Las Flores",
      en: "Golden sunset reflected on the wet sand at Playa Las Flores",
    },
    caption: { es: "Atardecer en Playa Las Flores", en: "Sunset at Playa Las Flores" },
  },
  quadrupleRoom: {
    src: quadrupleRoom,
    focus: "60% 55%",
    alt: {
      es: "Habitación con dos camas, litera de madera, cortinas rojas y aire acondicionado",
      en: "Room with two beds, a wooden bunk, red curtains and air conditioning",
    },
    caption: {
      es: "Habitación con A/C, lista para descansar",
      en: "An air-conditioned room, ready for rest",
    },
  },
  roomExteriors: {
    src: roomExteriors,
    focus: "50% 40%",
    alt: {
      es: "Habitaciones amarillas y naranjas junto a un muro de piedra y palmeras",
      en: "Yellow and orange guest rooms beside a stone wall and palms",
    },
    caption: {
      es: "Caminos entre palmeras que conectan las habitaciones",
      en: "Palm-lined paths connect the rooms",
    },
  },
  stonePath: {
    src: stonePath,
    focus: "50% 85%",
    alt: {
      es: "Sendero de piedras rojas redondas entre las habitaciones",
      en: "Path of round red stepping stones between the rooms",
    },
    caption: { es: "Senderos de piedra entre las habitaciones", en: "Stone paths between the rooms" },
  },
  privateBathroom: {
    src: privateBathroom,
    alt: {
      es: "Baño privado con pared de azulejo oscuro, lavamanos y toallas blancas",
      en: "Private bathroom with dark tiled wall, basin and white towels",
    },
    caption: { es: "Baño privado en cada habitación", en: "A private bathroom in every room" },
  },
  bathroomDetail: {
    src: bathroomDetail,
    alt: {
      es: "Lavamanos blanco y toallas enrolladas frente a una pared de azulejo oscuro",
      en: "White basin and rolled towels against a dark tiled wall",
    },
    caption: { es: "Baño privado en cada habitación", en: "A private bathroom in every room" },
  },
  diningTerrace: {
    src: diningTerrace,
    focus: "50% 60%",
    alt: {
      es: "Terraza techada del restaurante con piso rojo brillante y lámparas tejidas",
      en: "Covered restaurant terrace with a polished red floor and woven lamps",
    },
    caption: {
      es: "La terraza del restaurante después de la lluvia",
      en: "The restaurant terrace after the rain",
    },
  },
  boardRackClose: {
    src: boardRackClose,
    focus: "50% 38%",
    alt: {
      es: "Fila de tablas de surf apoyadas en un estante de madera, con luz de tarde",
      en: "Row of surfboards leaning on a wooden rack in afternoon light",
    },
    caption: { es: "Tablas listas para salir a surfear", en: "Boards ready for the water" },
  },
  boardRackThatch: {
    src: boardRackThatch,
    focus: "50% 80%",
    alt: {
      es: "Decenas de tablas de surf bajo un rancho con techo de palma",
      en: "Dozens of surfboards under a palm-thatched roof",
    },
    caption: { es: "Cada tabla lista para tomar y salir", en: "Every board ready to grab and go" },
  },
  beach: {
    src: beach,
    focus: "50% 30%",
    alt: {
      es: "Huellas en la arena amplia y vacía de Playa Las Flores en marea baja",
      en: "Footprints across the wide, empty sand of Playa Las Flores at low tide",
    },
    caption: { es: "Marea baja en Playa Las Flores", en: "Low tide at Playa Las Flores" },
  },
  poolHammocks: {
    src: poolHammocks,
    focus: "50% 62%",
    alt: {
      es: "Piscina con el emblema de Atlakamani en el fondo, hamacas azules y sombrillas",
      en: "Pool with the Atlakamani emblem on its floor, blue hammocks and umbrellas",
    },
    caption: {
      es: "Hamacas y sombrillas alrededor de la piscina",
      en: "Hammocks and umbrellas around the pool",
    },
  },
  poolUmbrella: {
    src: poolUmbrella,
    focus: "50% 45%",
    alt: {
      es: "Dos camastros bajo una sombrilla frente a la piscina",
      en: "Two loungers under an umbrella facing the pool",
    },
    caption: { es: "La piscina, a la sombra de los mangos", en: "The pool, in the shade of the mango trees" },
  },
  sunLoungers: {
    src: sunLoungers,
    focus: "50% 38%",
    alt: {
      es: "Camastros de madera sobre el patio, con la piscina y los árboles al fondo",
      en: "Wooden loungers on the patio with the pool and trees behind",
    },
    caption: { es: "Camastros esperando una tarde tranquila", en: "Loungers waiting for a quiet afternoon" },
  },
  courtyard: {
    src: courtyard,
    focus: "50% 38%",
    alt: {
      es: "Patio de Atlakamani al anochecer, con el rancho de tablas iluminado",
      en: "The Atlakamani courtyard at nightfall, with the board hut lit up",
    },
    caption: { es: "El rancho de tablas, al caer la noche", en: "The board hut at nightfall" },
  },
  /* Two details of the homepage hero, cut from the same CC0 original. */
  shore: {
    src: shore,
    focus: "30% 30%",
    alt: {
      es: "Palmeras, ranchos de palma y una ola rompiendo en la orilla de Playa Las Flores",
      en: "Palms, thatched roofs and a wave breaking on the shore at Playa Las Flores",
    },
    caption: { es: "La orilla de Playa Las Flores", en: "The shore at Playa Las Flores" },
  },
  paddlingOut: {
    src: paddlingOut,
    focus: "50% 45%",
    alt: {
      es: "Surfistas remando sobre agua verde y espuma, vistos desde el aire",
      en: "Surfers paddling over green water and foam, seen from above",
    },
    caption: { es: "Remando hacia la ola", en: "Paddling out" },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const galleryCategories = ["surf", "rooms", "pool", "restaurant", "grounds", "sunset"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

/** Order here is the order in the gallery and in the lightbox. */
export const gallery: { photo: PhotoKey; category: GalleryCategory }[] = [
  { photo: "waveBarrel", category: "surf" },
  { photo: "courtyard", category: "grounds" },
  { photo: "boardRackClose", category: "surf" },
  { photo: "stonePath", category: "grounds" },
  { photo: "sunset", category: "sunset" },
  { photo: "quadrupleRoom", category: "rooms" },
  { photo: "poolHammocks", category: "pool" },
  { photo: "diningTerrace", category: "restaurant" },
  { photo: "beach", category: "surf" },
  { photo: "roomExteriors", category: "grounds" },
  { photo: "poolUmbrella", category: "pool" },
  { photo: "privateBathroom", category: "rooms" },
  { photo: "boardRackThatch", category: "surf" },
  { photo: "sunLoungers", category: "pool" },
];
