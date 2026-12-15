// levels.js — the six Twinlight scenes, their differences and difficulty curve.
// Each difference is a hotspot in panel coordinates (608 x 456) plus a label the
// game reveals when it is found. The painters branch on the same ids.

import { paintSunnyHarbor, paintLanternMarket } from './scenes-coast-and-market.js';
import { paintGlasshouseGarden, paintAlpineDusk } from './scenes-garden-and-snow.js';
import { paintCoralReef, paintObservatory } from './scenes-reef-and-observatory.js';

const d = (id, x, y, r, label) => ({ id, x, y, r, label });

export const LEVELS = [
  {
    name: 'Sunny Harbor',
    tagline: 'Gulls, sails and one very patient cat',
    paint: paintSunnyHarbor,
    time: 150,
    hints: 3,
    accent: '#ffb703',
    differences: [
      d('sun-cloud', 104, 88, 40, 'A cloud drifts over the sun'),
      d('extra-gull', 392, 84, 32, 'An extra gull joins the flock'),
      d('lighthouse-stripes', 536, 186, 42, 'The lighthouse stripes change colour'),
      d('dark-window', 135, 222, 34, 'A cottage window goes dark'),
      d('sail-stripe', 284, 288, 36, 'The big sail loses its stripe'),
      d('pennant', 275, 228, 30, 'The pennant changes colour'),
      d('buoy-colour', 452, 356, 34, 'The buoy turns purple'),
      d('missing-barrel', 176, 384, 34, 'A barrel vanishes from the dock'),
      d('missing-cat', 547, 364, 38, 'The harbour cat slips away'),
    ],
  },
  {
    name: 'Lantern Market',
    tagline: 'Tea, jam, silk — and something is off',
    paint: paintLanternMarket,
    time: 160,
    hints: 3,
    accent: '#f15bb5',
    differences: [
      d('crescent-moon', 532, 62, 40, 'The moon becomes a crescent'),
      d('lantern-colour', 211, 158, 32, 'One lantern turns blue'),
      d('market-window', 458, 176, 30, 'A rooftop window goes dark'),
      d('sign-word', 106, 241, 38, 'The tea stall now sells pie'),
      d('fruit-colour', 104, 308, 38, 'The oranges become lemons'),
      d('awning-colour', 308, 220, 50, 'The jam stall awning changes colour'),
      d('missing-jar', 354, 304, 32, 'A jam jar is missing'),
      d('fabric-colour', 507, 302, 46, 'The silk rolls swap colours'),
      d('balloon-colour', 388, 338, 36, 'The balloon changes colour'),
      d('market-cat', 52, 320, 36, 'The market cat slips away'),
    ],
  },
  {
    name: 'Glasshouse Garden',
    tagline: 'Sunflowers, bees and a wandering snail',
    paint: paintGlasshouseGarden,
    time: 145,
    hints: 3,
    accent: '#57a773',
    differences: [
      d('extra-bird', 412, 122, 32, 'A second bird appears outside'),
      d('missing-planter', 304, 122, 44, 'A hanging planter is missing'),
      d('shelf-flower-colour', 248, 256, 42, 'The shelf flowers change colour'),
      d('missing-sunflower', 128, 300, 44, 'A sunflower head is gone'),
      d('butterfly-colour', 352, 196, 38, 'The butterfly changes colour'),
      d('extra-bee', 470, 214, 30, 'One bee more than before'),
      d('watering-can-colour', 452, 408, 46, 'The watering can turns red'),
      d('extra-mushroom', 262, 426, 32, 'An extra mushroom sprouts'),
      d('missing-snail', 322, 422, 40, 'The snail has wandered off'),
    ],
  },
  {
    name: 'Alpine Dusk',
    tagline: 'Aurora light, woodsmoke and a fox',
    paint: paintAlpineDusk,
    time: 145,
    hints: 3,
    accent: '#8ecae6',
    differences: [
      d('aurora-colour', 430, 108, 48, 'An aurora ribbon turns pink'),
      d('pine-star', 566, 208, 36, 'A star appears on the big pine'),
      d('missing-smoke', 368, 176, 46, 'The chimney smoke stops'),
      d('missing-icicles', 290, 310, 44, 'The icicles have melted'),
      d('missing-wreath', 292, 348, 32, 'The door wreath is gone'),
      d('scarf-colour', 462, 332, 36, 'The snowman swaps his scarf'),
      d('sled-colour', 196, 412, 46, 'The sled changes colour'),
      d('ski-colour', 400, 352, 42, 'The skis change colour'),
      d('missing-fox', 332, 414, 46, 'The fox has trotted away'),
    ],
  },
  {
    name: 'Coral Reef',
    tagline: 'A turtle, a treasure and a polite octopus',
    paint: paintCoralReef,
    time: 160,
    hints: 3,
    accent: '#4cc9f0',
    differences: [
      d('missing-turtle', 168, 104, 64, 'The turtle swims away'),
      d('coral-colour', 66, 356, 50, 'The coral turns blue'),
      d('gem-colour', 296, 368, 36, 'The treasure gem changes colour'),
      d('starfish-colour', 150, 438, 34, 'The starfish turns blue'),
      d('clownfish-stripes', 238, 392, 38, 'The clownfish loses a stripe'),
      d('seahorse-colour', 330, 262, 44, 'The seahorse turns pink'),
      d('octopus-hat', 532, 318, 34, 'The octopus loses his hat'),
      d('extra-jellyfish', 268, 182, 44, 'An extra jellyfish drifts in'),
      d('extra-bubbles', 356, 322, 42, 'A new column of bubbles rises'),
      d('crab-pearl', 140, 384, 36, 'The crab lifts a pearl'),
    ],
  },
  {
    name: 'The Observatory',
    tagline: 'Star charts, an owl and a sleeping cat',
    paint: paintObservatory,
    time: 160,
    hints: 3,
    accent: '#c77dff',
    differences: [
      d('clock-time', 84, 74, 46, 'The clock shows a different time'),
      d('extra-star', 372, 62, 32, 'A star joins the constellation'),
      d('missing-ring', 392, 172, 60, 'The planet loses its ring'),
      d('moon-phase', 212, 196, 38, 'The moon changes phase'),
      d('book-colour', 80, 228, 36, 'One book spine turns white'),
      d('missing-owl', 534, 104, 42, 'The owl flies off'),
      d('telescope-colour', 292, 284, 50, 'The telescope changes colour'),
      d('globe-colour', 112, 334, 44, 'The globe swaps land and sea'),
      d('candle-flame', 178, 324, 32, 'The candle has blown out'),
      d('missing-observatory-cat', 512, 398, 50, 'The sleeping cat is gone'),
    ],
  },
];

export const PANEL_W = 608;
export const PANEL_H = 456;
