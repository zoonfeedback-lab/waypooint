const globalAmenities = ['High-Speed WiFi', 'Smart TV', 'Luxury Kitchen', 'Premium Refrigerator', 'Washing Machine', 'Heating & Cooling'];
const globalFeatures  = ['Open-plan architecture', 'Fully Air-conditioned', 'Absolute Privacy', 'Modern interior details', 'Unobstructed scenic views'];
const globalGallery   = ['/gallery_1.png', '/gallery_2.png', '/gallery_3.png'];

// Rotating cover images for variety
const imgs = ['/swiss-cottage.png', '/luxury-rooms.png', '/family-suite.png'];
const img = (i) => imgs[i % imgs.length];

let _id = 1;
const mk = (title, desc, imgIdx = 0, extra = {}) => ({
  id: _id++,
  title,
  description: desc,
  image: img(imgIdx),
  bedrooms: extra.bedrooms ?? 1,
  bathrooms: extra.bathrooms ?? 1,
  features: globalFeatures,
  amenities: globalAmenities,
  gallery: [img(imgIdx), ...globalGallery],
});

export const resortsData = [
  // ─────────────────────────────────────────
  {
    name: 'Cedarwood',
    image: '/resort-bg.png',
    description: 'OUR RESIDENCES',
    listings: [
      mk('Swiss Cottage',  'Experience unparalleled privacy in our breathtaking cliffside residence, featuring a zero-edge infinity pool seamlessly blending with the horizon.', 0, { bedrooms: 2, bathrooms: 2 }),
      mk('Luxury Rooms',   'Wake up to the gentle sound of the ocean in this expansive villa, designed to blur the boundaries between indoor luxury and natural beauty.', 1),
      mk('Family Suite',   'Suspended among ancient trees, this private sanctuary offers total seclusion and panoramic views of the entire lush resort canopy.', 2, { bedrooms: 3, bathrooms: 2 }),
    ],
  },
  // ─────────────────────────────────────────
  {
    name: 'Glade Sprucewood Resort',
    image: '/resort-bg.png',
    description: 'FOREST RETREATS',
    listings: [
      mk('Luxury Cottage', 'A beautifully appointed cottage nestled deeply in the spruce woods, offering ultimate serenity.', 0, { bedrooms: 2, bathrooms: 2 }),
      mk('Luxury Suites',  'Spacious suites featuring modern amenities seamlessly integrated with breathtaking forest views.', 1, { bedrooms: 2 }),
      mk('Single Cottage', "Perfect for a solitary escape or a cozy couple's retreat, surrounded by rustling leaves.", 2),
      mk('Luxury Rooms',   'Elegant comfort meets rustic charm in these finely curated luxury spaces.', 1),
      mk('Deluxe Rooms',   'Experience top-tier resort comfort at wonderful value in our premium deluxe rooms.', 0),
      mk('Standard Room',  'All the essential comforts of the spruce wood retreat designed for the discerning traveler.', 2),
    ],
  },
  // ─────────────────────────────────────────
  {
    name: 'White Castle',
    image: '/resort-bg.png',
    description: 'ROYAL ELEGANCE',
    listings: [
      mk('Deluxe Rooms',    'Step into opulence with these deluxe rooms fit for royalty.', 1),
      mk('Executive Rooms', 'Exclusive spaces designed for premium executive comfort and absolute privacy.', 2, { bedrooms: 2, bathrooms: 2 }),
    ],
  },
  // ─────────────────────────────────────────
  {
    name: 'Riverview Khaniyan',
    image: '/resort-bg.png',
    description: 'WATERFRONT VILLAS',
    listings: [
      mk('Luxury Room',        'Soothing sounds of the river accompany these beautiful luxury accommodations.', 1),
      mk('Presidential Floor', 'The pinnacle of our waterfront offerings — a majestic floor dedicated to uncompromising luxury.', 0, { bedrooms: 4, bathrooms: 4 }),
      mk('Family Cottage',     'Create lifelong memories in this expansive cottage perfectly situated on the riverbank.', 2, { bedrooms: 3, bathrooms: 2 }),
      mk('Deluxe Room',        'Unwind and recharge in this delightfully appointed deluxe river-facing room.', 1),
      mk('Luxury Rooms',       'Impeccably designed interiors meeting the tranquility of moving waters.', 0, { bedrooms: 2 }),
    ],
  },
  // ─────────────────────────────────────────
  {
    name: 'Lalazar Hotel Shogran',
    image: '/resort-bg.png',
    description: 'MOUNTAIN ESCAPES',
    listings: [
      mk('Luxury Room Lalazar',   'A refined mountain retreat offering sweeping views of Shogran valley and verdant pine forests.', 0, { bedrooms: 1, bathrooms: 1 }),
      mk('Executive Room Lalazar','Thoughtfully designed executive spaces combining modern elegance with authentic mountain warmth.', 1, { bedrooms: 1, bathrooms: 1 }),
      mk('Deluxe Room Lalazar',   'Wake up to crisp mountain air and uninterrupted forest panoramas in our premium deluxe rooms.', 2, { bedrooms: 1, bathrooms: 1 }),
      mk('Standard Room Lalazar', 'Comfortable and cosy retreat for the discerning mountain traveler seeking peaceful seclusion.', 0, { bedrooms: 1, bathrooms: 1 }),
    ],
  },
  // ─────────────────────────────────────────
  {
    name: 'Naran Luxury',
    image: '/resort-bg.png',
    description: 'VALLEY LUXURY',
    listings: [
      mk('Luxury Room Naran',  'Immerse yourself in the serene beauty of Naran valley from a meticulously appointed luxury room.', 1, { bedrooms: 1, bathrooms: 1 }),
      mk('Family Suite Naran', 'A generous family suite framed by breathtaking views of Kaghan valley — comfort for everyone.', 2, { bedrooms: 3, bathrooms: 2 }),
    ],
  },
  // ─────────────────────────────────────────
  {
    name: 'Nathia Gali',
    image: '/resort-bg.png',
    description: 'PINE-SCENTED RETREATS',
    listings: [
      mk('Luxury Rooms Resort 99',                'Indulge in sheer elegance — resort-style luxury perched high in the tranquil Nathia Gali hills.', 0, { bedrooms: 1, bathrooms: 1 }),
      mk('Best View Luxury',                      'Aptly named — enjoy the most captivating panoramic views in Nathia Gali from every corner.', 1, { bedrooms: 2, bathrooms: 1 }),
      mk('Best View Deluxe',                      'A refined deluxe escape positioned to capture the finest vistas Nathia Gali has to offer.', 2, { bedrooms: 1, bathrooms: 1 }),
      mk('Cloud View Apartments',                 'Rise above the mist and live among the clouds in these architecturally stunning apartments.', 0, { bedrooms: 2, bathrooms: 2 }),
      mk('Misty Pines Retreat',                   'Nestled within a cathedral of ancient pines, this retreat offers absolute serenity and seclusion.', 1, { bedrooms: 2, bathrooms: 1 }),
      mk('Pine Crest Cottage',                    'A lovingly appointed cottage crowning a pine ridge — pure mountain magic at every turn.', 2, { bedrooms: 2, bathrooms: 1 }),
      mk('Oak Retreats',                          'Stately oak-framed accommodation blending rustic character with refined modern comforts.', 0, { bedrooms: 2, bathrooms: 1 }),
      mk('Pine Field Cottage',                    'Surrounded by sweeping pine meadows, this cottage is the perfect mountain hideaway.', 1, { bedrooms: 2, bathrooms: 1 }),
      mk('Best View Bungalow',                    'A handsome bungalow commanding exceptional sightlines across the Nathia Gali skyline.', 2, { bedrooms: 3, bathrooms: 2 }),
      mk('Hillside Comforts',                     'Warm, welcoming, and beautifully positioned — hillside living at its most comfortable best.', 0, { bedrooms: 1, bathrooms: 1 }),
      mk('Apartment in Main Nathia Gali Bazaar',  'Stay at the heart of the action — a premium apartment steps from the famous Nathia Gali Bazaar.', 1, { bedrooms: 2, bathrooms: 1 }),
    ],
  },
  // ─────────────────────────────────────────
  {
    name: 'Murree',
    image: '/resort-bg.png',
    description: 'HILLTOP RESIDENCES',
    listings: [
      mk('One Bedroom Apartment',                 'A charming, self-contained apartment offering intimate luxury in the heart of Murree.', 0, { bedrooms: 1, bathrooms: 1 }),
      mk('Three Bedroom Apartment (1st Floor)',   'Generously sized and elegantly furnished — ideal for families seeking Murree\'s magical hillside atmosphere.', 1, { bedrooms: 3, bathrooms: 2 }),
      mk('Three Bedroom Apartment (2nd Floor)',   'Elevated views and premium finishes on the second floor — a truly distinguished Murree escape.', 2, { bedrooms: 3, bathrooms: 2 }),
      mk('Three Bedroom Apartment (3rd Floor)',   'Rise above the clouds on the third floor for an unparalleled Murree panorama and luxurious stay.', 0, { bedrooms: 3, bathrooms: 2 }),
      mk('4 Bedroom Cottage',                     'A spacious four-bedroom cottage designed for large families — every detail considered for comfort.', 1, { bedrooms: 4, bathrooms: 3 }),
      mk('Three Bedroom Cottage',                 'A warm and inviting cottage combining classic Murree character with all modern amenities.', 2, { bedrooms: 3, bathrooms: 2 }),
    ],
  },
  // ─────────────────────────────────────────
  {
    name: 'Naran (Burwai)',
    image: '/resort-bg.png',
    description: 'RIVERSIDE STAYS',
    listings: [
      mk('Rooms in Naran', 'Perfectly positioned in Burwai Naran — wake up to the roar of the river and the majesty of towering peaks.', 1, { bedrooms: 1, bathrooms: 1 }),
    ],
  },
];

// Transport section — kept separate so Resorts.jsx can render it distinctly
export const transportData = {
  name: 'Transport',
  image: '/transport-bg.png',
  description: 'PRIVATE TRANSFERS',
  isTransport: true,
  listings: [
    { id: 900, title: 'Jeep Booking',  description: 'Tackle every mountain trail in style — our 4×4 jeeps handle the toughest terrain with ease.',                      image: '/jeep.png', features: [], amenities: [], gallery: ['/jeep.png', ...globalGallery] },
    { id: 901, title: 'Coaster',       description: 'Group travel made comfortable — our spacious coasters are perfect for large families and tour groups.',               image: '/coaster.png',  features: [], amenities: [], gallery: ['/coaster.png',  ...globalGallery] },
    { id: 902, title: 'Honda BRV',     description: 'A smooth and reliable ride for smaller groups — comfortable seating and ample luggage space for mountain journeys.', image: '/brv.png',  features: [], amenities: [], gallery: ['/brv.png',  ...globalGallery] },
    { id: 903, title: 'Land Cruiser',  description: 'The ultimate luxury off-road experience — incomparable comfort across any terrain, day or night.',                   image: '/land-cruiser.png', features: [], amenities: [], gallery: ['/land-cruiser.png', ...globalGallery] },
    { id: 904, title: 'Hi Roof',       description: 'Maximum headroom and passenger comfort — ideal for long-distance group trips through scenic mountain routes.',        image: '/hi-roof.png',  features: [], amenities: [], gallery: ['/hi-roof.png',  ...globalGallery] },
  ],
};
