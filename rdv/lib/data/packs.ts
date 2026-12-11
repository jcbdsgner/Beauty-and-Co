import { bookingServices, prestationLabel } from "@/lib/data/booking-services";

export type Pack = {
  id: string;
  label: string;
  /** Poster de la vidéo, et vignette dans la réservation et « Mes Packs ». */
  image: string;
  /** Vidéo de fond en boucle pour la card — `image` reste le poster/fallback. */
  video?: string;
  /** Prix fixe du Pack, en FCFA. */
  price: number;
  durationMinutes: number;
  /** Ce que comprend la séance, dans l'ordre. */
  contents: string[];
  /** Identifiant du Pack sur le site carte cadeau (paramètre `pack` de son parcours « Offrir »). */
  giftCardSlug: string;
  /** Ids de BookingSubService (catégorie « packs-seances »), résolus dans bookingServices — une seule séance par Pack. */
  prestationIds: string[];
};

export const packs: Pack[] = [
  {
    id: "all-inclusive-sleepy-services",
    label: "All Inclusive Sleepy Services",
    image: "/images/packs/all-inclusive-sleepy-poster.jpg",
    video: "/videos/packs/all-inclusive-sleepy.mp4",
    price: 169000,
    durationMinutes: 90,
    contents: [
      "Sleepy Manucure",
      "Sleepy Pédicure",
      "Sleepy Soin du visage",
      "Le tout en 90 minutes, dans notre salle de relaxation",
    ],
    giftCardSlug: "all-inclusive-sleepy",
    prestationIds: ["pack-all-inclusive-sleepy-services"],
  },
  {
    id: "magic-vip-rituel-repair-and-reset",
    label: "Magic VIP Rituel Repair and Reset",
    image: "/images/packs/magic-vip-poster.jpg",
    video: "/videos/packs/magic-vip.mp4",
    price: 140000,
    durationMinutes: 190,
    contents: [
      "Gommage corporel au café",
      "Enveloppement aux algues",
      "20 minutes de hammam",
      "Massage relaxant de 60 minutes",
      "Mini soin du visage de 50 minutes avec massage facial",
    ],
    giftCardSlug: "magic-vip",
    prestationIds: ["pack-magic-vip-rituel-repair-and-reset"],
  },
  {
    id: "pure-delice",
    label: "Pure Délice",
    image: "/images/packs/pure-delice-poster.jpg",
    video: "/videos/packs/pure-delice.mp4",
    price: 90000,
    durationMinutes: 130,
    contents: ["Gommage au savon noir", "20 minutes de hammam", "Massage relaxant de 50 minutes"],
    giftCardSlug: "pure-delice",
    prestationIds: ["pack-pure-delice"],
  },
  {
    id: "sleepy-head-spa",
    label: "Sleepy Head Spa",
    image: "/images/packs/sleepy-head-spa-poster.jpg",
    video: "/videos/packs/sleepy-head-spa.mp4",
    price: 84000,
    durationMinutes: 70,
    contents: [
      "Gommage du cuir chevelu",
      "Shampoing apaisant spécifique",
      "Masque hydratant profond",
      "Rinçage à l'eau de rose et aux huiles aromatiques",
    ],
    giftCardSlug: "head-spa",
    prestationIds: ["pack-sleepy-head-spa"],
  },
];

export type PackPrestation = {
  id: string;
  label: string;
  categoryId: string;
  categoryLabel: string;
  price: number;
  duration: string;
  durationMinutes: number;
};

/** Résout les prestationIds d'un Pack dans le catalogue, dans l'ordre du catalogue. */
export function getPackPrestations(pack: Pack): PackPrestation[] {
  const prestations: PackPrestation[] = [];

  for (const category of bookingServices) {
    for (const sub of category.subServices) {
      if (!pack.prestationIds.includes(sub.id)) continue;
      prestations.push({
        id: sub.id,
        label: prestationLabel(sub),
        categoryId: category.id,
        categoryLabel: category.label,
        price: sub.price,
        duration: sub.duration,
        durationMinutes: sub.durationMinutes,
      });
    }
  }

  return prestations;
}

/** Prix du Pack, fixé par le salon. */
export function getPackPrice(pack: Pack): number {
  return pack.price;
}
