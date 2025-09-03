export interface Excursion {
  id: number;
  title: string;
  description: string;
  duration: string;
  price: number;
  capacity: number;
  image: string;
  departureTime: string[];
  rating: number;
  features: string[];
}

export const excursions: Excursion[] = [
  {
    id: 1,
    title: "Exploration des Calanques",
    description: "Découvrez les majestueuses calanques et leurs eaux cristallines lors d'une excursion inoubliable. Baignade et exploration de grottes marines au programme.",
    duration: "3 heures",
    price: 65,
    capacity: 12,
    image: "https://images.unsplash.com/photo-1584551882459-398d7013add7?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
    departureTime: ["09:00", "14:00", "17:00"],
    rating: 4.8,
    features: ["Guide local", "Équipement de snorkeling", "Boissons à bord", "Photos souvenirs"]
  },
  {
    id: 2,
    title: "Coucher de soleil en catamaran",
    description: "Profitez d'une soirée magique en mer avec un apéritif et des tapas, tout en admirant le soleil se coucher à l'horizon.",
    duration: "2 heures",
    price: 85,
    capacity: 20,
    image: "https://images.unsplash.com/photo-1527423460268-0b3795a97e28?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
    departureTime: ["18:30", "19:30"],
    rating: 4.9,
    features: ["Apéritif et tapas inclus", "Musique d'ambiance", "Équipage professionnel"]
  },
  {
    id: 3,
    title: "Journée îles paradisiaques",
    description: "Une journée complète à la découverte des îles les plus préservées de la région, avec déjeuner à bord et temps libre pour la baignade.",
    duration: "7 heures",
    price: 120,
    capacity: 15,
    image: "https://images.unsplash.com/photo-1534008757030-27299c4371b6?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
    departureTime: ["09:30"],
    rating: 4.7,
    features: ["Déjeuner complet", "Open bar", "Matériel de plongée", "Visite guidée des îles"]
  },
  {
    id: 4,
    title: "Aventure dauphins et baleines",
    description: "Partez à la rencontre des cétacés dans leur habitat naturel. Guidée par un biologiste marin, cette excursion est aussi éducative que spectaculaire.",
    duration: "4 heures",
    price: 95,
    capacity: 18,
    image: "https://images.unsplash.com/photo-1547038577-da80abbc4f19?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
    departureTime: ["08:00", "13:00"],
    rating: 4.6,
    features: ["Biologiste marin à bord", "Garantie d'observation", "Jumelles fournies", "Collation incluse"]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sophie Martin",
    comment: "Une expérience incroyable ! L'équipage était attentif et professionnel, et nous avons même pu voir des dauphins. Je recommande vivement !",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400"
  },
  {
    id: 2,
    name: "Thomas Dubois",
    comment: "Le coucher de soleil en catamaran était magique. Un moment romantique que nous n'oublierons jamais. Merci pour cette soirée parfaite !",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400"
  },
  {
    id: 3,
    name: "Emma Petit",
    comment: "Superbe journée en mer ! Le bateau était confortable, le déjeuner délicieux et les arrêts baignade bien choisis. À refaire sans hésiter.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400"
  }
];
