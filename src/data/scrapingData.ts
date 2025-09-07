export interface ScrapedBusiness {
  id: string;
  name: string;
  address: string;
  phone: string;
  website: string | null;
  email: string | null;
  rating: number;
  reviews: number;
  category: string;
  scrapedAt: string;
}

export interface ScrapingStats {
  totalScraped: number;
  withEmail: number;
  withWebsite: number;
  averageRating: number;
  byCategory: { [key: string]: number };
  dailyScrapingData: Array<{ date: string; count: number }>;
  scrapingSuccessRate: number;
}

export const mockScrapedBusinesses: ScrapedBusiness[] = [
  {
    id: '1',
    name: 'FitnessPro Paris',
    address: '15 Rue de Rivoli, 75004 Paris',
    phone: '01 45 67 89 10',
    website: 'https://fitnessproparis.fr',
    email: 'contact@fitnessproparis.fr',
    rating: 4.8,
    reviews: 156,
    category: 'Club de fitness',
    scrapedAt: '2025-09-06T14:30:00Z'
  },
  {
    id: '2',
    name: 'PowerGym Lyon',
    address: '45 Avenue de Saxe, 69003 Lyon',
    phone: '04 72 34 56 78',
    website: 'https://powergym-lyon.com',
    email: 'info@powergym-lyon.com',
    rating: 4.6,
    reviews: 89,
    category: 'Club de fitness',
    scrapedAt: '2025-09-06T15:15:00Z'
  },
  {
    id: '3',
    name: 'MuscleMax Marseille',
    address: '78 Boulevard de la Canebière, 13001 Marseille',
    phone: '04 91 23 45 67',
    website: 'https://musclemax-marseille.fr',
    email: null,
    rating: 4.2,
    reviews: 67,
    category: 'Club de fitness',
    scrapedAt: '2025-09-06T16:00:00Z'
  },
  {
    id: '4',
    name: 'FitClub Bordeaux',
    address: '12 Cours du 30 Juillet, 33000 Bordeaux',
    phone: '05 56 78 90 12',
    website: null,
    email: null,
    rating: 4.5,
    reviews: 103,
    category: 'Club de fitness',
    scrapedAt: '2025-09-06T16:45:00Z'
  },
  {
    id: '5',
    name: 'Energie Fitness Lille',
    address: '56 Rue Nationale, 59000 Lille',
    phone: '03 20 45 67 89',
    website: 'https://energie-fitness-lille.fr',
    email: 'contact@energie-fitness-lille.fr',
    rating: 4.7,
    reviews: 121,
    category: 'Club de fitness',
    scrapedAt: '2025-09-06T17:30:00Z'
  },
  {
    id: '6',
    name: 'Flex Gym Strasbourg',
    address: '23 Place Kléber, 67000 Strasbourg',
    phone: '03 88 12 34 56',
    website: 'https://flexgym-strasbourg.com',
    email: 'info@flexgym-strasbourg.com',
    rating: 4.3,
    reviews: 76,
    category: 'Club de fitness',
    scrapedAt: '2025-09-07T09:15:00Z'
  },
  {
    id: '7',
    name: 'Perfect Body Nantes',
    address: '8 Rue Crébillon, 44000 Nantes',
    phone: '02 40 89 01 23',
    website: 'https://perfectbody-nantes.fr',
    email: null,
    rating: 4.4,
    reviews: 92,
    category: 'Club de fitness',
    scrapedAt: '2025-09-07T10:00:00Z'
  },
  {
    id: '8',
    name: 'SportZone Toulouse',
    address: '34 Rue d\'Alsace-Lorraine, 31000 Toulouse',
    phone: '05 61 23 45 67',
    website: 'https://sportzone-toulouse.fr',
    email: 'contact@sportzone-toulouse.fr',
    rating: 4.9,
    reviews: 178,
    category: 'Club de fitness',
    scrapedAt: '2025-09-07T10:45:00Z'
  },
  {
    id: '9',
    name: 'Fit & Go Nice',
    address: '12 Avenue Jean Médecin, 06000 Nice',
    phone: '04 93 12 34 56',
    website: null,
    email: 'info@fitandgo-nice.com',
    rating: 4.1,
    reviews: 54,
    category: 'Club de fitness',
    scrapedAt: '2025-09-07T11:30:00Z'
  },
  {
    id: '10',
    name: 'Iron Gym Rennes',
    address: '5 Rue de la Monnaie, 35000 Rennes',
    phone: '02 99 78 90 12',
    website: 'https://irongym-rennes.com',
    email: 'contact@irongym-rennes.com',
    rating: 4.6,
    reviews: 113,
    category: 'Club de fitness',
    scrapedAt: '2025-09-07T12:15:00Z'
  }
];

export const mockScrapingStats: ScrapingStats = {
  totalScraped: 1458,
  withEmail: 874,
  withWebsite: 1241,
  averageRating: 4.5,
  byCategory: {
    'Club de fitness': 873,
    'Centre de bien-être': 347,
    'Studio de yoga': 238
  },
  dailyScrapingData: [
    { date: '01/09', count: 156 },
    { date: '02/09', count: 203 },
    { date: '03/09', count: 187 },
    { date: '04/09', count: 231 },
    { date: '05/09', count: 259 },
    { date: '06/09', count: 275 },
    { date: '07/09', count: 147 }
  ],
  scrapingSuccessRate: 94.3
};
