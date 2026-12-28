const IMG = {
  sajek: 'images/sajek.jpg',
  tanguar: 'images/tanguar.jpg',
  bandarban: 'images/bandarban.jpg',
  saintmartin: 'images/saintmartin.jpg',
  ratargul: 'images/ratargul.jpg',
  heritage: 'images/heritage.jpg',
};

/**
 * Hidden Bangladesh — Pure Domain Data & Business Logic (Framework-free ES Module)
 */

export const SCREENS = [
  { id: 'splash', num: 1, title: 'Splash', group: 'Onboarding & Auth', bottomNav: false },
  { id: 'onboarding', num: 2, title: 'Onboarding', group: 'Onboarding & Auth', bottomNav: false },
  { id: 'login', num: 3, title: 'Login', group: 'Onboarding & Auth', bottomNav: false },
  { id: 'registration', num: 4, title: 'Registration', group: 'Onboarding & Auth', bottomNav: false },
  { id: 'otp', num: 5, title: 'OTP Verification', group: 'Onboarding & Auth', bottomNav: false },
  { id: 'home', num: 6, title: 'Home', group: 'Discovery', bottomNav: true },
  { id: 'explore', num: 7, title: 'Explore', group: 'Discovery', bottomNav: true },
  { id: 'destination-details', num: 8, title: 'Destination Details', group: 'Discovery', bottomNav: false },
  { id: 'travel-packages', num: 9, title: 'Travel Packages', group: 'Discovery', bottomNav: false },
  { id: 'package-details', num: 10, title: 'Package Details', group: 'Discovery', bottomNav: false },
  { id: 'booking-info', num: 11, title: 'Booking Information', group: 'Booking Flow', bottomNav: false },
  { id: 'booking-summary', num: 12, title: 'Booking Summary', group: 'Booking Flow', bottomNav: false },
  { id: 'payment', num: 13, title: 'Payment', group: 'Booking Flow', bottomNav: false },
  { id: 'booking-confirmation', num: 14, title: 'Booking Confirmation', group: 'Booking Flow', bottomNav: false },
  { id: 'my-trips', num: 15, title: 'My Trips', group: 'Account & Support', bottomNav: true },
  { id: 'wishlist', num: 16, title: 'Wishlist', group: 'Account & Support', bottomNav: true },
  { id: 'profile', num: 17, title: 'Profile & Settings', group: 'Account & Support', bottomNav: true },
  { id: 'help-support', num: 18, title: 'Help & Support', group: 'Account & Support', bottomNav: false },
];

export const ONBOARDING_SLIDES = [
  {
    id: 'slide-1',
    title: 'Uncover Cloud Ridges & Hill Trails',
    description:
      'Wake above rolling morning clouds in Sajek Valley, hike to Boga Lake, and trace misty cascades across Bandarban.',
    image: IMG.sajek,
    location: 'Sajek Valley · Rangamati',
  },
  {
    id: 'slide-2',
    title: 'Sail Haor Wetlands & Swamp Canopies',
    description:
      'Drift on handcrafted houseboats across Tanguar Haor, glide through Ratargul Swamp Forest, and explore Barisal’s floating markets.',
    image: IMG.tanguar,
    location: 'Tanguar Haor · Sunamganj',
  },
  {
    id: 'slide-3',
    title: 'Explore Coral Shores & Living Heritage',
    description:
      'From Saint Martin’s turquoise reefs and Nijhum Dwip to Lalbagh Fort, Sonargaon, and Paharpur — curated journeys across Bangladesh.',
    image: IMG.saintmartin,
    location: "Saint Martin's Island · Cox's Bazar",
  },
];

export const DESTINATIONS = [
  {
    id: 'dest-sajek',
    name: 'Sajek Valley & Konglak',
    district: 'Rangamati District',
    division: 'Chattogram',
    category: 'Hills',
    rating: 4.9,
    reviews: 642,
    startingPrice: 6800,
    bestSeason: 'Oct – Mar',
    climate: '18°C · Cloud Ridge',
    language: 'Bangla / Chakma',
    image: IMG.sajek,
    tagline: 'Ruilui & Konglak ridges floating above sea-of-cloud sunrises',
    overview:
      'Set at 1,800 feet in the Kasalong range of Rangamati, Sajek Valley opens onto sweeping bamboo-deck cottages, Lusai hill hamlets, and golden sunrises emerging straight through the valley clouds.',
    highlights: [
      'Dawn ascent to Konglak Para summit viewpoint',
      'Traditional bamboo-cooked chicken & hill cuisine',
      'Golden hour over Mizoram border ridges & Kaptai views',
    ],
  },
  {
    id: 'dest-tanguar',
    name: 'Tanguar Haor & Niladri',
    district: 'Sunamganj District',
    division: 'Sylhet',
    category: 'Haors & Coast',
    rating: 4.9,
    reviews: 518,
    startingPrice: 7400,
    bestSeason: 'Jun – Oct',
    climate: '27°C · Monsoon Basin',
    language: 'Bangla / Sylheti',
    image: IMG.tanguar,
    tagline: 'Glass-calm wetland basin framed by the Meghalaya foothills',
    overview:
      'Stay aboard a bespoke wooden houseboat anchored at Watch Tower and Tekerghat, waking to lotus fields, migratory flocks, and limestone cliffs glowing across Shaheed Siraj (Niladri) Lake.',
    highlights: [
      'Overnight private houseboat stay with rooftop stargazing',
      'Niladri Lake limestone quarry & Jadukata river sandbars',
      'Shimul Bagan red silk-cotton grove & Barikka Tila ridge',
    ],
  },
  {
    id: 'dest-ratargul',
    name: 'Ratargul Swamp & Jaflong',
    district: 'Sylhet District',
    division: 'Sylhet',
    category: 'Forests',
    rating: 4.8,
    reviews: 475,
    startingPrice: 5200,
    bestSeason: 'Jul – Nov',
    climate: '26°C · Rainforest',
    language: 'Bangla / Sylheti',
    image: IMG.ratargul,
    tagline: 'Submerged emerald koroch canopy & Piyain stone rivers',
    overview:
      'Glide silently by wooden country dinghy through Bangladesh’s rare freshwater swamp forest in Gowainghat, paired with turquoise Lala Khal waters and Jaflong’s boulder-strewn foothills.',
    highlights: [
      'Early morning silent boat ride beneath koroch & hijol trees',
      'Ratargul watchtower panorama above the flooded canopy',
      'Lala Khal turquoise river cruise & Jaflong Zero Point',
    ],
  },
  {
    id: 'dest-saint-martin',
    name: "Saint Martin's & Chera Dwip",
    district: "Cox's Bazar District",
    division: 'Chattogram',
    category: 'Haors & Coast',
    rating: 5.0,
    reviews: 784,
    startingPrice: 8900,
    bestSeason: 'Nov – Mar',
    climate: '25°C · Coral Reef',
    language: 'Bangla',
    image: IMG.saintmartin,
    tagline: 'Narikel Jinjira coral shoals & coconut palms in the Bay of Bengal',
    overview:
      'Bangladesh’s only coral island invites slow coastal walks at Dakshin Para, tidal cycling along coconut groves, and low-tide kayaking out to the quiet reef pools of Chera Dwip.',
    highlights: [
      'Sunrise & sunset from the coral boulders of Chera Dwip',
      'Freshly grilled Bay of Bengal snapper on the western beach',
      'Marine Drive coastal stopovers from Cox’s Bazar to Teknaf',
    ],
  },
  {
    id: 'dest-bandarban',
    name: 'Bandarban: Nafakhum & Boga Lake',
    district: 'Bandarban District',
    division: 'Chattogram',
    category: 'Hills',
    rating: 4.9,
    reviews: 460,
    startingPrice: 9500,
    bestSeason: 'Oct – Feb',
    climate: '20°C · High Peaks',
    language: 'Bangla / Marma / Bawm',
    image: IMG.bandarban,
    tagline: 'Terraced Sangu river cascades, Nilgiri mist & crater lake',
    overview:
      'Journey upriver by wooden boat from Thanchi through Remakri’s dramatic stone gorge to Nafakhum Waterfall, and ascend past Keokradong foothills to tranquil Boga Lake and Nilgiri.',
    highlights: [
      'Sangu River engine-boat expedition through Raja Pathor gorge',
      'Nafakhum & Amiakhum terraced waterfall trail with local guides',
      'Stargazing beside Boga Lake & sunrise at Nilgiri ridge',
    ],
  },
  {
    id: 'dest-heritage',
    name: 'Lalbagh Fort, Ahsan Manzil & Sonargaon',
    district: 'Dhaka & Narayanganj',
    division: 'Dhaka',
    category: 'Heritage',
    rating: 4.8,
    reviews: 530,
    startingPrice: 3600,
    bestSeason: 'Nov – Feb',
    climate: '23°C · Riverine',
    language: 'Bangla',
    image: IMG.heritage,
    tagline: 'Mughal gardens, Pink Palace riverfront & Panam Nagar',
    overview:
      'Trace four centuries of Bengal’s architectural soul from the sandstone arches of Lalbagh Fort and Buriganga’s Ahsan Manzil to the hauntingly preserved merchant street of Panam Nagar in Sonargaon.',
    highlights: [
      'Twilight heritage walk inside Lalbagh Fort & Pari Bibi Tomb',
      'Old Dhaka Buriganga wooden boat crossing & Star Mosque',
      'Panam Nagar abandoned colonial boulevard & Goaldi Mosque',
    ],
  },
  {
    id: 'dest-sreemangal',
    name: 'Sreemangal, Lawachara & Rema-Kalenga',
    district: 'Moulvibazar & Habiganj',
    division: 'Sylhet',
    category: 'Forests',
    rating: 4.8,
    reviews: 392,
    startingPrice: 5600,
    bestSeason: 'Oct – Apr',
    climate: '22°C · Tea Highlands',
    language: 'Bangla / Monipuri',
    image: IMG.ratargul,
    tagline: 'Misty tea terraces, hoolock gibbons & Hakaluki bird marshes',
    overview:
      'Cycle along emerald tea estates in Sreemangal, track western hoolock gibbons at dawn in Lawachara National Park, and explore the untouched old-growth trails of Rema-Kalenga & Baikka Beel.',
    highlights: [
      'Dawn primate & birdwatching walk in Lawachara & Rema-Kalenga',
      'Baikka Beel & Hakaluki Haor migratory wetland watchtower',
      'Authentic seven-layer tea & Monipuri handloom village visit',
    ],
  },
  {
    id: 'dest-sundarbans',
    name: 'Sundarbans, Nijhum Dwip & Char Kukri Mukri',
    district: 'Khulna, Noakhali & Bhola',
    division: 'Khulna / Barishal',
    category: 'Forests',
    rating: 4.9,
    reviews: 412,
    startingPrice: 11200,
    bestSeason: 'Nov – Mar',
    climate: '24°C · Mangrove Delta',
    language: 'Bangla',
    image: IMG.tanguar,
    tagline: 'Tidal mangrove creeks, spotted deer islands & Padma chars',
    overview:
      'Navigate quiet mangrove channels toward Kotka and Jamtola beach in the Sundarbans, or venture off the beaten path to the tranquil deer sanctuary of Nijhum Dwip and Char Kukri Mukri.',
    highlights: [
      'Silent rowboat creek safari at Kotka & Harbaria sanctuaries',
      'Spotted deer trails & golden mangrove beaches at Nijhum Dwip',
      'Bhola’s Char Kukri Mukri & Padma/Jamuna seasonal char islands',
    ],
  },
  {
    id: 'dest-barisal-kuakata',
    name: 'Barisal Guava Market & Kuakata',
    district: 'Jhalokathi & Patuakhali',
    division: 'Barishal',
    category: 'Haors & Coast',
    rating: 4.8,
    reviews: 338,
    startingPrice: 5900,
    bestSeason: 'Jul – Sep (Market) / Nov – Mar (Coast)',
    climate: '26°C · Delta Coast',
    language: 'Bangla',
    image: IMG.saintmartin,
    tagline: 'Vimruli floating canals & Kuakata’s sunrise-sunset panorama',
    overview:
      'Row alongside hundreds of wooden boats brimming with fresh guavas at Barisal’s Vimruli and Kuriana canals, then continue south to Kuakata — the Daughter of the Sea — and Fatrar Char.',
    highlights: [
      'Early morning boat cruise through Vimruli Floating Guava Market',
      'Sunrise and sunset from Kuakata’s uninterrupted 18 km shore',
      'Rakhaine weaving village & Keramotpur Fatrar Char mangroves',
    ],
  },
  {
    id: 'dest-birishiri-paharpur',
    name: 'Birishiri, Paharpur & Mahasthangarh',
    district: 'Netrokona, Naogaon & Bogura',
    division: 'Mymensingh / Rajshahi',
    category: 'Heritage',
    rating: 4.7,
    reviews: 289,
    startingPrice: 6200,
    bestSeason: 'Oct – Mar',
    climate: '21°C · Northland',
    language: 'Bangla / Garo',
    image: IMG.heritage,
    tagline: 'Turquoise china-clay hills & ancient Pala terracotta citadels',
    overview:
      'Discover Birishiri’s surreal turquoise lakes beside the Someshwari River, then journey westward to the UNESCO terracotta monastery of Somapura Mahavihara in Paharpur and ancient Mahasthangarh.',
    highlights: [
      'Birishiri White Clay Hills & Someshwari River ferry crossing',
      'Paharpur 8th-century Buddhist Vihara terracotta plaques',
      'Mahasthangarh citadel & Govinda Bhita beside the Karatoya',
    ],
  },
  {
    id: 'dest-sitakunda-kaptai',
    name: 'Sitakunda Chandranath & Kaptai Lake',
    district: 'Chattogram & Rangamati',
    division: 'Chattogram',
    category: 'Hills',
    rating: 4.8,
    reviews: 445,
    startingPrice: 4900,
    bestSeason: 'Aug – Feb',
    climate: '23°C · Coastal Hills',
    language: 'Bangla / Chakma',
    image: IMG.bandarban,
    tagline: 'Sacred Chandranath summit steps, waterfalls & Kaptai islands',
    overview:
      'Climb misty stone steps to Chandranath Peak overlooking the Bay of Bengal, cool off beneath Khoiyachora and Napittachora cascades, and kayak across emerald coves on Kaptai Lake.',
    highlights: [
      'Chandranath Hill summit sunrise & Guliakhali tidal meadow',
      'Multi-tier Khoiyachora & Ruposhi waterfall canyon hike',
      'Kaptai Lake houseboat loop & Hanging Bridge sunset',
    ],
  },
];

export const PACKAGES = [
  {
    id: 'pkg-sajek-cloud',
    destinationId: 'dest-sajek',
    title: 'Sajek Cloud Ridge & Kaptai Escape',
    location: 'Sajek Valley & Rangamati, Chattogram',
    category: 'Hills',
    durationDays: 3,
    nights: 2,
    maxGuests: 10,
    rating: 4.9,
    reviews: 284,
    pricePerGuest: 6800,
    image: IMG.sajek,
    gallery: [
      { image: IMG.sajek, caption: 'Ruilui Valley Sunrise', pos: '50% 45%' },
      { image: IMG.sajek, caption: 'Konglak Ridge Cottages', pos: '35% 70%' },
      { image: IMG.bandarban, caption: 'Hill Tracts Cascades', pos: '60% 50%' },
    ],
    inclusions: [
      'Dhaka–Khagrachari AC coach & private Chander Gari 4x4 jeep',
      '2 nights in cliffside wooden eco-cottage facing the clouds',
      'All hill-style meals including bamboo biryani dinner',
      'Konglak Para trek, Alutila Cave & Risang Waterfall stops',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Chander Gari Ascent to Ruilui', detail: 'Morning pickup in Khagrachari, scenic convoy drive through Dighinala, sunset from Helipad ridge.' },
      { day: 'Day 2', title: 'Sea of Clouds & Konglak Trek', detail: 'Wake before dawn at 1,800 ft, hike to Konglak Para summit, evening Lusai heritage tea & campfire.' },
      { day: 'Day 3', title: 'Risang Falls & Kaptai Views', detail: 'Descend via Hazachora & Risang Waterfall before evening return toward Dhaka.' },
    ],
  },
  {
    id: 'pkg-tanguar-houseboat',
    destinationId: 'dest-tanguar',
    title: 'Tanguar Haor Luxury Houseboat Cruise',
    location: 'Tanguar Haor & Niladri Lake, Sunamganj',
    category: 'Haors & Coast',
    durationDays: 2,
    nights: 1,
    maxGuests: 12,
    rating: 4.9,
    reviews: 236,
    pricePerGuest: 7400,
    image: IMG.tanguar,
    gallery: [
      { image: IMG.tanguar, caption: 'Tanguar Tori Houseboat', pos: '45% 55%' },
      { image: IMG.tanguar, caption: 'Meghalaya Foothills Dusk', pos: '75% 40%' },
      { image: IMG.ratargul, caption: 'Swamp & Reed Channels', pos: '40% 50%' },
    ],
    inclusions: [
      'Private twin-cabin wooden houseboat with en-suite washroom',
      '5 freshly prepared haor fish & local Sylheti meals',
      'Dinghy boat excursion to Watch Tower & Tekerghat',
      'Guided tour of Niladri Lake, Shimul Bagan & Jadukata',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Sahib Bari Ghat to Watch Tower', detail: 'Board your wooden houseboat, sail across flooded koroch groves, sunset lantern dinner at Tekerghat.' },
      { day: 'Day 2', title: 'Niladri Lake & Jadukata River', detail: 'Morning stroll beside turquoise Niladri limestone cliffs, Barikka Tila viewpoint, and afternoon return.' },
    ],
  },
  {
    id: 'pkg-bandarban-nafakhum',
    destinationId: 'dest-bandarban',
    title: 'Nafakhum, Remakri & Boga Lake Expedition',
    location: 'Thanchi & Ruma, Bandarban',
    category: 'Hills',
    durationDays: 4,
    nights: 3,
    maxGuests: 8,
    rating: 4.9,
    reviews: 198,
    pricePerGuest: 9500,
    image: IMG.bandarban,
    gallery: [
      { image: IMG.bandarban, caption: 'Nafakhum Limestone Falls', pos: '45% 50%' },
      { image: IMG.bandarban, caption: 'Sangu Canyon Trail', pos: '75% 60%' },
      { image: IMG.sajek, caption: 'Nilgiri Dawn Mist', pos: '50% 35%' },
    ],
    inclusions: [
      'Reserved Chander Gari jeeps & Sangu River engine boats',
      'Certified local Marma & Bawm hill-tract trekking guides',
      '3 nights in riverside Remakri & hillside Boga Lake cottages',
      'All trail permits, meals & Nilgiri ridge sunrise stop',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Sangu Boat to Remakri Falls', detail: 'Scenic river ascent past Tindu and Raja Pathor boulders to Remakri village.' },
      { day: 'Day 2', title: 'Nafakhum Cascade Trail', detail: 'Guided riverside trek through bamboo bridges to Nafakhum’s roaring emerald pool.' },
      { day: 'Day 3', title: 'Nilgiri Mist & Boga Lake', detail: 'Jeep transfer via Chimbuk road to Nilgiri viewpoint and evening beside Boga Lake.' },
      { day: 'Day 4', title: 'Chingri Jhiri & Bandarban Return', detail: 'Morning ridge walk before descending to Bandarban town for onward coach.' },
    ],
  },
  {
    id: 'pkg-saint-martins',
    destinationId: 'dest-saint-martin',
    title: "Saint Martin's Coral Island & Chera Dwip",
    location: "Narikel Jinjira & Cox's Bazar",
    category: 'Haors & Coast',
    durationDays: 3,
    nights: 2,
    maxGuests: 10,
    rating: 5.0,
    reviews: 312,
    pricePerGuest: 8900,
    image: IMG.saintmartin,
    gallery: [
      { image: IMG.saintmartin, caption: 'Narikel Jinjira Sunset', pos: '55% 55%' },
      { image: IMG.saintmartin, caption: 'Chera Dwip Coral Pools', pos: '20% 60%' },
      { image: IMG.tanguar, caption: 'Wooden Boat Crossing', pos: '35% 55%' },
    ],
    inclusions: [
      'Round-trip Teknaf cruise vessel tickets & island rickshaw',
      '2 nights in beachfront eco-cottages at West Beach',
      'Fresh Bay of Bengal coral fish BBQ & coconut refreshments',
      'Low-tide guided walk & wooden boat trip to Chera Dwip',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Naf River Crossing & West Beach', detail: 'Sail past coastal hills into Saint Martin’s jetty; sunset walk along quiet West Beach.' },
      { day: 'Day 2', title: 'Chera Dwip Coral Sanctuary', detail: 'Morning boat & tide walk to Chera Dwip coral pools, bicycle loop through palm lanes, beach BBQ.' },
      { day: 'Day 3', title: 'Marine Drive & Cox’s Bazar', detail: 'Return ferry to Teknaf and scenic Marine Drive journey past Inani & Himchari cliffs.' },
    ],
  },
  {
    id: 'pkg-sylhet-green',
    destinationId: 'dest-ratargul',
    title: 'Ratargul, Sreemangal & Lawachara Trail',
    location: 'Sylhet & Moulvibazar',
    category: 'Forests',
    durationDays: 3,
    nights: 2,
    maxGuests: 10,
    rating: 4.8,
    reviews: 205,
    pricePerGuest: 5800,
    image: IMG.ratargul,
    gallery: [
      { image: IMG.ratargul, caption: 'Ratargul Swamp Boat', pos: '55% 55%' },
      { image: IMG.ratargul, caption: 'Koroch Forest Sunbeams', pos: '30% 45%' },
      { image: IMG.sajek, caption: 'Tea Garden Ridges', pos: '60% 60%' },
    ],
    inclusions: [
      'Private Sylhet–Sreemangal hybrid car & local boatmen',
      '2 nights in tea-estate boutique eco-resort',
      'Lawachara forest guide, Baikka Beel & Jaflong visits',
      'Daily breakfast & traditional Monipuri lunch',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Ratargul Swamp & Lala Khal', detail: 'Morning country boat through submerged koroch trees followed by turquoise Lala Khal cruise.' },
      { day: 'Day 2', title: 'Lawachara Gibbon Trail & Tea Estates', detail: 'Dawn rainforest trek in Lawachara National Park, tea garden cycling, and seven-layer tea.' },
      { day: 'Day 3', title: 'Baikka Beel & Rema-Kalenga', detail: 'Migratory bird watchtower at Baikka Beel before evening express train back to Dhaka.' },
    ],
  },
  {
    id: 'pkg-bengal-heritage',
    destinationId: 'dest-heritage',
    title: 'Old Dhaka, Sonargaon & Paharpur Circuit',
    location: 'Dhaka, Narayanganj, Bogura & Naogaon',
    category: 'Heritage',
    durationDays: 3,
    nights: 2,
    maxGuests: 12,
    rating: 4.8,
    reviews: 174,
    pricePerGuest: 6400,
    image: IMG.heritage,
    gallery: [
      { image: IMG.heritage, caption: 'Lalbagh Fort Twilight', pos: '45% 50%' },
      { image: IMG.heritage, caption: 'Mughal Lotus Courtyard', pos: '30% 70%' },
      { image: IMG.tanguar, caption: 'Buriganga River Crossing', pos: '35% 60%' },
    ],
    inclusions: [
      'Air-conditioned private transport & heritage historian guide',
      'Entry passes for Lalbagh Fort, Ahsan Manzil, Sonargaon & Paharpur',
      '2 nights in boutique heritage stays (Dhaka & Bogura)',
      'Authentic Old Dhaka culinary walk & Buriganga boat ride',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Lalbagh Fort & Ahsan Manzil', detail: 'Explore Mughal gardens, Buriganga Pink Palace, Armenian Church, and Old Dhaka biryani supper.' },
      { day: 'Day 2', title: 'Panam Nagar & Somapura Mahavihara', detail: 'Morning walk along Sonargaon’s historic merchant street before travelling north to Bogura.' },
      { day: 'Day 3', title: 'Paharpur & Mahasthangarh', detail: 'Marvel at 8th-century Paharpur terracotta reliefs and ancient Karatoya citadel walls.' },
    ],
  },
];

export const INITIAL_TRIPS = [
  {
    id: 'trip-101',
    packageId: 'pkg-tanguar-houseboat',
    title: 'Tanguar Haor Luxury Houseboat Cruise',
    location: 'Tanguar Haor, Sunamganj',
    dates: 'Jul 18 – Jul 19, 2027',
    guests: 2,
    totalPaid: 16816,
    bookingRef: 'HBD-734192',
    status: 'upcoming',
    image: IMG.tanguar,
  },
  {
    id: 'trip-102',
    packageId: 'pkg-sajek-cloud',
    title: 'Sajek Cloud Ridge & Kaptai Escape',
    location: 'Sajek Valley, Rangamati',
    dates: 'Nov 14 – Nov 16, 2026',
    guests: 3,
    totalPaid: 22032,
    bookingRef: 'HBD-519044',
    status: 'past',
    image: IMG.sajek,
  },
  {
    id: 'trip-103',
    packageId: 'pkg-bengal-heritage',
    title: 'Old Dhaka, Sonargaon & Paharpur Circuit',
    location: 'Dhaka & Sonargaon',
    dates: 'Jan 22 – Jan 24, 2026',
    guests: 2,
    totalPaid: 13824,
    bookingRef: 'HBD-382910',
    status: 'past',
    image: IMG.heritage,
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'Are hill-tract permits included for Sajek and Bandarban?',
    answer:
      'Yes. For Sajek Valley, Nafakhum, Remakri, and Boga Lake packages, our local coordinators arrange all Baghaihat, Thanchi, and Ruma entry clearances and registered Chander Gari drivers.',
  },
  {
    id: 'faq-2',
    question: 'When is the best season to visit Tanguar Haor vs Saint Martin’s?',
    answer:
      'Tanguar Haor and Ratargul Swamp Forest are at full lush floodwaters from June to October. Saint Martin’s Island, Cox’s Bazar, Sajek, and Sundarbans shine clearest from November through March.',
  },
  {
    id: 'faq-3',
    question: 'Can I modify my departure date or add travellers?',
    answer:
      'Yes. Complimentary date and guest adjustments are supported up to 10 days before departure directly from My Trips or via our Dhaka concierge desk.',
  },
  {
    id: 'faq-4',
    question: 'How do promo codes like BANGLA10 work at checkout?',
    answer:
      'Enter BANGLA10 (10% off) or HIDDEN15 (15% off) on the Booking Summary screen before payment; the discount deducts immediately from your BDT package subtotal.',
  },
  {
    id: 'faq-5',
    question: 'Are bKash, Nagad, and local cards supported in this prototype?',
    answer:
      'This UI prototype simulates Visa/Mastercard, bKash, and Nagad checkout flows so you can preview the full booking experience without any real transaction.',
  },
];

/**
 * Filter destinations & packages for the Explore screen.
 */
export function filterExploreItems(
  destinations,
  packages,
  { query = '', category = 'All', maxPrice = 15000, minRating = 0 } = {}
) {
  const q = String(query).trim().toLowerCase();

  const matchedDestinations = destinations.filter((dest) => {
    const matchesCategory = category === 'All' || dest.category === category;
    const matchesPrice = dest.startingPrice <= maxPrice;
    const matchesRating = dest.rating >= minRating;
    const matchesQuery =
      !q ||
      dest.name.toLowerCase().includes(q) ||
      dest.district.toLowerCase().includes(q) ||
      dest.division.toLowerCase().includes(q) ||
      dest.category.toLowerCase().includes(q) ||
      dest.tagline.toLowerCase().includes(q);
    return matchesCategory && matchesPrice && matchesRating && matchesQuery;
  });

  const matchedPackages = packages.filter((pkg) => {
    const matchesCategory = category === 'All' || pkg.category === category;
    const matchesPrice = pkg.pricePerGuest <= maxPrice;
    const matchesRating = pkg.rating >= minRating;
    const matchesQuery =
      !q ||
      pkg.title.toLowerCase().includes(q) ||
      pkg.location.toLowerCase().includes(q) ||
      pkg.category.toLowerCase().includes(q);
    return matchesCategory && matchesPrice && matchesRating && matchesQuery;
  });

  return { destinations: matchedDestinations, packages: matchedPackages };
}

/**
 * Sort packages list on Travel Packages screen.
 */
export function sortPackages(packages, sortBy = 'recommended') {
  const copy = [...packages];
  if (sortBy === 'price-asc') {
    return copy.sort((a, b) => a.pricePerGuest - b.pricePerGuest);
  }
  if (sortBy === 'price-desc') {
    return copy.sort((a, b) => b.pricePerGuest - a.pricePerGuest);
  }
  if (sortBy === 'rating') {
    return copy.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  }
  return copy;
}

/**
 * Calculate dynamic booking totals in BDT (৳) for Booking Info & Summary.
 */
export function calculateBookingTotals({
  pricePerGuest = 0,
  guests = 1,
  roomTier = 'scenic',
  insuranceSelected = false,
  transferSelected = false,
  promoCode = '',
} = {}) {
  const safeGuests = Math.max(1, Math.min(12, Number(guests) || 1));
  const baseSubtotal = Math.round(pricePerGuest * safeGuests);
  const roomUpgrade = roomTier === 'pool-villa' ? 2400 : roomTier === 'garden' ? 0 : 900;
  const insuranceFee = insuranceSelected ? 650 : 0;
  const transferFee = transferSelected ? 1200 : 0;
  const preDiscount = baseSubtotal + roomUpgrade + insuranceFee + transferFee;

  const normalizedPromo = String(promoCode).trim().toUpperCase();
  const discountRate = normalizedPromo === 'BANGLA10' ? 0.1 : normalizedPromo === 'HIDDEN15' ? 0.15 : 0;
  const discountAmount = Math.round(baseSubtotal * discountRate);
  const taxable = Math.max(0, preDiscount - discountAmount);
  const taxesAndFees = Math.round(taxable * 0.05);
  const total = taxable + taxesAndFees;

  return {
    guests: safeGuests,
    baseSubtotal,
    roomUpgrade,
    insuranceFee,
    transferFee,
    discountRate,
    discountAmount,
    taxesAndFees,
    total,
    promoApplied: discountRate > 0,
  };
}

/**
 * Toggle an ID inside a wishlist array immutably.
 */
export function toggleWishlistId(wishlistIds, id) {
  if (!id) return [...wishlistIds];
  if (wishlistIds.includes(id)) {
    return wishlistIds.filter((item) => item !== id);
  }
  return [...wishlistIds, id];
}

/**
 * Format card number into 4-digit groups and detect brand.
 */
export function formatCardNumber(raw) {
  const digits = String(raw || '')
    .replace(/\D/g, '')
    .slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

export function detectCardBrand(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.startsWith('4')) return 'VISA';
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return 'MASTERCARD';
  if (/^3[47]/.test(digits)) return 'AMEX';
  return 'CARD';
}

/**
 * Validate Booking Information form inputs.
 */
export function validateBookingInfo(info = {}) {
  const errors = {};
  if (!String(info.fullName || '').trim() || String(info.fullName).trim().length < 2) {
    errors.fullName = 'Please enter the lead traveller full name.';
  }
  const email = String(info.email || '').trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!String(info.checkInDate || '').trim()) {
    errors.checkInDate = 'Please select a departure date.';
  }
  const guests = Number(info.guests);
  if (!Number.isFinite(guests) || guests < 1 || guests > 12) {
    errors.guests = 'Guests must be between 1 and 12.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Validate Payment form inputs (prototype only).
 */
export function validatePaymentForm(payment = {}) {
  if (payment.method && payment.method !== 'card') {
    return { valid: true, errors: {} };
  }
  const errors = {};
  const digits = String(payment.cardNumber || '').replace(/\D/g, '');
  if (digits.length < 12) {
    errors.cardNumber = 'Enter at least 12 card digits for this prototype.';
  }
  if (!/^\d{2}\s*\/\s*\d{2}$/.test(String(payment.expiry || '').trim())) {
    errors.expiry = 'Use MM/YY format.';
  }
  const cvv = String(payment.cvv || '').replace(/\D/g, '');
  if (cvv.length < 3 || cvv.length > 4) {
    errors.cvv = 'Enter a 3 or 4 digit CVV.';
  }
  if (!String(payment.cardHolder || '').trim()) {
    errors.cardHolder = 'Enter the cardholder name.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Generate a deterministic-format Hidden Bangladesh booking reference.
 */
export function generateBookingRef(seed = Date.now()) {
  const num = Math.abs(Math.floor(Number(seed) || 100000)) % 900000;
  return `HBD-${String(100000 + num).slice(0, 6)}`;
}

/**
 * Screen navigation history helpers.
 */
export function pushScreenHistory(history, screenId) {
  if (!screenId) return [...history];
  const last = history[history.length - 1];
  if (last === screenId) return [...history];
  return [...history, screenId];
}

export function popScreenHistory(history) {
  if (history.length <= 1) {
    return { previousScreen: 'home', nextHistory: ['home'] };
  }
  const nextHistory = history.slice(0, -1);
  return {
    previousScreen: nextHistory[nextHistory.length - 1],
    nextHistory,
  };
}
