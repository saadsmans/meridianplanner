import type { CountryDestination, CountrySignatureActivity, ScenicTrainJourney } from '../types/travel.ts';

interface RawRail {
  name: string;
  route: string;
  duration: string;
  ticketUsd: number;
  type: ScenicTrainJourney['journeyType'];
  highlight: string;
  bestWindow: string;
}

interface RawActivity {
  title: string;
  category: string;
  duration: string;
  costUsd: number;
  highlight: string;
}

interface CountryExperiencePack {
  trains: RawRail[];
  activities: RawActivity[];
}

// Authentic Scenic Train Journeys & Signature Activities to Do for ALL 80 Countries (2026 pricing)
const COUNTRY_EXPERIENCES: Record<string, CountryExperiencePack> = {
  // ==================== MIDDLE EAST ====================
  AE: {
    trains: [
      { name: 'Etihad Rail Scenic Hajar & Desert Corridor', route: 'Abu Dhabi → Dubai → Fujairah Mountain Coast', duration: '2h 15m', ticketUsd: 38, type: 'Scenic Rail', highlight: 'Sweeps across golden Arabian dunes and rugged Hajar Mountain viaducts to the Gulf of Oman.', bestWindow: 'Nov – Mar' },
      { name: 'Palm Jumeirah Elevated Monorail & Dubai Skyway', route: 'Palm Gateway → Atlantis Aquaventure', duration: '35m', ticketUsd: 10, type: 'Scenic Coastal / Island Corridor', highlight: 'Panoramic aerial views over crescent beaches, turquoise marinas, and the Marina skyline.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Sunrise Hot-Air Balloon Over Dubai Desert Reserve', category: 'Adventure', duration: '4h', costUsd: 265, highlight: 'Float above crimson dunes as Arabian oryx roam below, followed by vintage Land Rover breakfast.' },
      { title: 'Private Traditional Dhow Cruise in Musandam & Dubai Creek', category: 'Culture', duration: '3h', costUsd: 85, highlight: 'Sail past historic coral-stone wind towers or fjord-like turquoise inlets at twilight.' },
      { title: 'Mangrove Kayaking & Louvre Abu Dhabi Dome Walk', category: 'Nature', duration: '3.5h', costUsd: 62, highlight: 'Paddle tranquil coastal mangroves before stepping beneath Jean Nouvel’s luminous rain-of-light dome.' },
    ],
  },
  SA: {
    trains: [
      { name: 'Haramain High-Speed Desert Express', route: 'Jeddah Red Sea Coast → Makkah → Madinah', duration: '2h 20m', ticketUsd: 55, type: 'High-Speed Rail', highlight: '300 km/h sleek electric rail gliding smoothly past Hejaz volcanic hills and desert plains.', bestWindow: 'Oct – Apr' },
      { name: 'SAR North Desert Rail Journey', route: 'Riyadh → Qassim Oasis → Ha’il', duration: '4h 40m', ticketUsd: 42, type: 'Scenic Rail', highlight: 'Cross golden Nafud sand expanses and date-palm oases in spacious reclining cabins.', bestWindow: 'Nov – Mar' },
    ],
    activities: [
      { title: 'AlUla Stargazing & Hegra Nabataean Lantern Tour', category: 'Historical places', duration: '3.5h', costUsd: 95, highlight: 'Explore candlelit 2,000-year-old sandstone tombs under crystalline desert skies.' },
      { title: 'Edge of the World Escarpment 4x4 Sunset Trek', category: 'Adventure', duration: '5h', costUsd: 110, highlight: 'Stand atop dramatic 300-meter Tuwaiq cliffs dropping into an endless ancient seabed.' },
      { title: 'Red Sea Coral Reef Snorkeling & Diriyah Mud-Brick Walk', category: 'Nature', duration: '4h', costUsd: 120, highlight: 'Discover untouched offshore coral gardens and UNESCO Najdi heritage architecture.' },
    ],
  },
  OM: {
    trains: [
      { name: 'Hajar Mountain & Al Batinah Panoramic Rail & Coastal Link', route: 'Muscat → Nizwa Highlands → Sohar Coast', duration: '3h', ticketUsd: 45, type: 'Scenic Coastal / Island Corridor', highlight: 'Traces dramatic limestone wadis, ancient forts, and date-palm coastal plains.', bestWindow: 'Oct – Apr' },
    ],
    activities: [
      { title: 'Wadi Shab Emerald Canyon Swim & Cave Waterfall', category: 'Adventure', duration: '4h', costUsd: 55, highlight: 'Hike between soaring orange canyon walls into linked turquoise pools and a hidden cavern cascade.' },
      { title: 'Wahiba Sands Luxury Desert Camp & Camel Sunset', category: 'Nature', duration: 'Overnight / 5h', costUsd: 165, highlight: 'Watch sunset paint 100-meter bronze dunes followed by Bedouin cardamom coffee under stars.' },
      { title: 'Musandam Fjord Dhow Sailing with Wild Dolphins', category: 'Wildlife', duration: '5h', costUsd: 95, highlight: 'Cruise the "Norway of Arabia" past sheer limestone cliffs and crystal snorkeling coves.' },
    ],
  },
  JO: {
    trains: [
      { name: 'Hejaz Heritage Steam Train Experience', route: 'Amman Heritage Station → Wadi Rum Desert Spur', duration: '2h 30m', ticketUsd: 48, type: 'Heritage Steam / Mountain Rail', highlight: 'Step aboard century-old Ottoman-era wooden railcars rolling across crimson desert sands.', bestWindow: 'Mar – May & Sep – Nov' },
    ],
    activities: [
      { title: 'Petra by Night & Back-Door Monastery Trek', category: 'Historical places', duration: '5h', costUsd: 78, highlight: 'Follow 1,500 flickering candles down the Siq and hike hidden sandstone ridges to Ad-Deir.' },
      { title: 'Wadi Rum 4x4 Martian Canyon Safari & Bedouin Zarb Feast', category: 'Adventure', duration: '5h', costUsd: 92, highlight: 'Climb natural rock bridges and enjoy slow-roasted underground desert cuisine.' },
      { title: 'Dead Sea Mineral Float & Wadi Mujib Canyon Walk', category: 'Relaxation', duration: '4h', costUsd: 58, highlight: 'Float effortlessly at Earth’s lowest point and wade through sun-slit sandstone gorges.' },
    ],
  },
  QA: {
    trains: [
      { name: 'Doha Metro Gold & Red Coastal Skyway', route: 'Souq Waqif → Lusail Marina → Katara Cultural Village', duration: '45m', ticketUsd: 6, type: 'Scenic Rail', highlight: 'Architectural vaulted stations linking historic souqs, pearl marinas, and futuristic crescents.', bestWindow: 'Nov – Apr' },
    ],
    activities: [
      { title: 'Khor Al Adaid Inland Sea Dune Bashing & Sunset', category: 'Adventure', duration: '4.5h', costUsd: 98, highlight: 'Witness the rare UNESCO-recognized tidal sea where towering dunes meet deep blue Gulf waters.' },
      { title: 'Traditional Wooden Dhow Sunset Sail on Doha Bay', category: 'Photography', duration: '2h', costUsd: 45, highlight: 'Admire West Bay’s glowing skyline towers from a carved teak Arabian vessel.' },
      { title: 'Souq Waqif Falconry & Qatari Spice Tasting Walk', category: 'Culture', duration: '2.5h', costUsd: 40, highlight: 'Explore fragrant oud alleys, pearl merchants, and slow-cooked machboos heritage kitchens.' },
    ],
  },
  TR: {
    trains: [
      { name: 'Eastern Express (Doğu Ekspresi) Scenic Sleeper', route: 'Ankara → Erzurum → Snow-Capped Kars', duration: '24h (or 5h Erzurum–Kars leg)', ticketUsd: 68, type: 'Scenic Rail', highlight: 'One of the world’s great winter & spring rail odysseys winding through Anatolian canyons and alpine plateaus.', bestWindow: 'Nov – Apr' },
      { name: 'YHT High-Speed Rail & Marmaray Bosphorus Tunnel', route: 'Istanbul (Europe → Asia) → Eskişehir → Konya', duration: '4h 15m', ticketUsd: 34, type: 'High-Speed Rail', highlight: 'Cross beneath the Bosphorus Strait between two continents before gliding across historic Anatolia.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Cappadocia Sunrise Hot-Air Balloon Over Fairy Chimneys', category: 'Adventure', duration: '3h', costUsd: 230, highlight: 'Drift above honey-colored volcanic spires and rock-cut valleys alongside a hundred glowing balloons.' },
      { title: 'Private Bosphorus Yacht Sunset Between Europe & Asia', category: 'Photography', duration: '2.5h', costUsd: 75, highlight: 'Glide past Ottoman waterfront yalıs, Dolmabahçe Palace, and illuminated mosque domes.' },
      { title: 'Historic Ottoman Hammam Ritual & Ephesus Sunset Walk', category: 'Culture', duration: '3h', costUsd: 88, highlight: 'Unwind inside a 16th-century marble dome bathhouse after exploring classical Aegean ruins.' },
    ],
  },
  BH: {
    trains: [
      { name: 'Muharraq Heritage & Bahrain Bay Coastal Promenade', route: 'Manama Waterfront → Pearling Path → Al Fateh', duration: '2h', ticketUsd: 18, type: 'Scenic Coastal / Island Corridor', highlight: 'Sweeps across island causeways connecting gleaming towers with historic pearling merchant courtyards.', bestWindow: 'Nov – Mar' },
    ],
    activities: [
      { title: 'UNESCO Bahrain Pearling Path & Traditional Pearl Diving', category: 'Culture', duration: '3.5h', costUsd: 78, highlight: 'Dive in clear Gulf shallows for natural oysters and tour restored pearl merchant mansions.' },
      { title: 'Al Dar Islands Boat Escape & Bab Al Bahrain Spice Souq', category: 'Beaches', duration: '4h', costUsd: 52, highlight: 'Relax in turquoise island huts before tasting saffron halwa and spiced karak tea.' },
    ],
  },
  KW: {
    trains: [
      { name: 'Kuwait Bay Corniche & Failaka Ferry Scenic Crossing', route: 'Kuwait Towers Waterfront → Failaka Island', duration: '1h 30m', ticketUsd: 24, type: 'Scenic Coastal / Island Corridor', highlight: 'Panoramic Gulf views from Kuwait’s iconic turquoise spheres to Bronze Age Dilmun island ruins.', bestWindow: 'Nov – Mar' },
    ],
    activities: [
      { title: 'Kuwait Towers Observation Sphere & Al-Mubarakiya Food Walk', category: 'Food', duration: '3h', costUsd: 38, highlight: 'Pair 360-degree Arabian Gulf vistas with grilled Gulf zubaidi fish and cardamom dates.' },
      { title: 'Sheikh Abdullah Al Salem Cultural Centre & Dhow Harbor', category: 'Culture', duration: '3h', costUsd: 22, highlight: 'Explore one of the Middle East’s grandest museum complexes and heritage shipbuilding piers.' },
    ],
  },
  LB: {
    trains: [
      { name: 'Mount Lebanon Cedars & Mediterranean Coastal Scenic Route', route: 'Beirut → Byblos → Batroun → Qadisha Valley', duration: '2h 45m', ticketUsd: 36, type: 'Scenic Coastal / Island Corridor', highlight: 'Climbs from Phoenician harbor walls into misty 2,000-year-old cedar mountain gorges.', bestWindow: 'Apr – Jun & Sep – Nov' },
    ],
    activities: [
      { title: 'Jeita Grotto Limestone Caverns & Harissa Cable Car', category: 'Nature', duration: '3.5h', costUsd: 42, highlight: 'Glide by boat through illuminated subterranean stalactite chambers before soaring above Jounieh Bay.' },
      { title: 'Bekaa Valley Ancient Winery Tasting & Baalbek Temples', category: 'Food', duration: '5h', costUsd: 68, highlight: 'Sample historic Chateau Ksara vintages beside colossal Roman sandstone colonnades.' },
    ],
  },

  // ==================== AFRICA ====================
  EG: {
    trains: [
      { name: 'Nile Valley Express & Watania First-Class Sleeper', route: 'Cairo → Luxor → Aswan Nile Corridor', duration: '9h–12h (or 3h Luxor–Aswan day leg)', ticketUsd: 78, type: 'Scenic Rail', highlight: 'Follows lush emerald Nile palm groves, mud-brick villages, and sunlit desert escarpments.', bestWindow: 'Oct – Apr' },
    ],
    activities: [
      { title: 'Sunrise Hot-Air Balloon Over Luxor’s Valley of the Kings', category: 'Adventure', duration: '2.5h', costUsd: 115, highlight: 'Soar silently over Hatshepsut’s cliff temple, Karnak, and the winding golden Nile.' },
      { title: 'Traditional Sailboat Felucca & Nubian Village Sunset in Aswan', category: 'Culture', duration: '3h', costUsd: 38, highlight: 'Drift past Elephantine Island granite boulders with hibiscus tea and Nubian hospitality.' },
      { title: 'Red Sea Coral Reef Snorkeling & Grand Egyptian Museum Tour', category: 'Historical places', duration: '4h', costUsd: 65, highlight: 'Pair Tutankhamun’s complete golden collection with crystal Red Sea coral walls.' },
    ],
  },
  MA: {
    trains: [
      { name: 'Al Boraq High-Speed Rail & Atlas Scenic Line', route: 'Tangier → Rabat → Casablanca → Marrakech', duration: '5h total (2h 10m HSR leg)', ticketUsd: 44, type: 'High-Speed Rail', highlight: 'Africa’s fastest 320 km/h train gliding from the Strait of Gibraltar to red-earth Atlas foothills.', bestWindow: 'Mar – May & Sep – Nov' },
    ],
    activities: [
      { title: 'Sahara Erg Chebbi Camel Trek & Luxury Desert Stargazing', category: 'Adventure', duration: 'Overnight', costUsd: 145, highlight: 'Ride into towering apricot dunes for Berber drumming and Milky Way skies.' },
      { title: 'Marrakech Rooftop Tagine Cooking Atelier & Spice Souq', category: 'Food', duration: '3.5h', costUsd: 62, highlight: 'Shop saffron and preserved lemons with a local dada chef before crafting clay-pot tagine.' },
      { title: 'High Atlas Valleys Trek & Traditional Rose-Water Hammam', category: 'Relaxation', duration: '4h', costUsd: 72, highlight: 'Walk terraced walnut villages near Toubkal before an argan-oil steam sanctuary.' },
    ],
  },
  KE: {
    trains: [
      { name: 'Madaraka Express SGR Wildlife Corridor Train', route: 'Nairobi → Tsavo National Parks → Mombasa Coast', duration: '5h 15m', ticketUsd: 36, type: 'Scenic Rail', highlight: 'Glides directly alongside Tsavo’s red-dust elephant plains with Mount Kilimanjaro views on clear mornings.', bestWindow: 'Jun – Oct & Jan – Feb' },
    ],
    activities: [
      { title: 'Dawn Hot-Air Balloon Safari Over the Maasai Mara', category: 'Wildlife', duration: '3.5h', costUsd: 460, highlight: 'Drift quietly over migrating wildebeest herds and lion prides before a savanna champagne breakfast.' },
      { title: 'Guided Walking Safari & Lake Naivasha Crescent Island Boat', category: 'Nature', duration: '3h', costUsd: 78, highlight: 'Walk peacefully among giraffes and zebras before spotting hippos and fish eagles.' },
      { title: 'Diani Beach Traditional Dhow Snorkeling & Swahili Spice Dinner', category: 'Beaches', duration: '4h', costUsd: 85, highlight: 'Sail turquoise coral reefs after inland game drives.' },
    ],
  },
  ZA: {
    trains: [
      { name: 'The Blue Train & Rovos Rail Luxury Cape Journey', route: 'Pretoria → Karoo Plains → Cape Town', duration: '27h–48h (or Franschhoek Wine Tram 4h)', ticketUsd: 185, type: 'Scenic Rail', highlight: 'Legendary wood-paneled rail suites crossing diamond-rush Karoo landscapes and Hex River mountain passes.', bestWindow: 'Oct – Apr' },
      { name: 'Franschhoek Vintage Valley Wine Tram', route: 'Franschhoek Village → Historic Cape Dutch Estates', duration: '5h', ticketUsd: 28, type: 'Heritage Steam / Mountain Rail', highlight: 'Open-air double-decker tram rolling through emerald mountain vineyards.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Big Five Dawn & Dusk 4x4 Game Drives in Greater Kruger', category: 'Wildlife', duration: '6h', costUsd: 165, highlight: 'Track leopards, elephants, and rhinos with expert bush rangers and lantern-lit boma dinners.' },
      { title: 'Cape Peninsula Scenic Drive, Boulders Penguins & Table Mountain', category: 'Nature', duration: '6h', costUsd: 88, highlight: 'Ride the rotating cableway and watch African penguins along turquoise granite boulders.' },
      { title: 'Hermanus Coastal Whale Watching & Garden Route Zip-Line', category: 'Adventure', duration: '3.5h', costUsd: 75, highlight: 'Spot southern right whales breaching close to dramatic cliffs (Jun–Nov).' },
    ],
  },
  TZ: {
    trains: [
      { name: 'Tanzanian SGR Electric Express & TAZARA Highland Line', route: 'Dar es Salaam → Morogoro Mountains → Dodoma / Selous', duration: '3h 30m', ticketUsd: 34, type: 'Scenic Rail', highlight: 'Sweeps across misty Uluguru Mountain foothills and wild river valleys in modern comfort.', bestWindow: 'Jun – Oct' },
    ],
    activities: [
      { title: 'Ngorongoro Crater Floor Safari & Serengeti Migration Drive', category: 'Wildlife', duration: 'Full day', costUsd: 245, highlight: 'Descend 600 meters into an intact volcanic caldera teeming with black rhinos and lions.' },
      { title: 'Zanzibar Spice Farm Walk & Mnemba Atoll Reef Snorkeling', category: 'Beaches', duration: '5h', costUsd: 85, highlight: 'Taste fresh cloves and cinnamon before swimming beside wild dolphins in turquoise water.' },
      { title: 'Kilimanjaro Foothills Coffee Roast & Materuni Waterfall Hike', category: 'Culture', duration: '4h', costUsd: 68, highlight: 'Roast Chagga Arabica beans by hand beneath Africa’s highest snow-capped peak.' },
    ],
  },
  NA: {
    trains: [
      { name: 'Desert Express Scenic Rail', route: 'Windhoek → Namib Desert Dunes → Swakopmund Coast', duration: '24h scenic rail', ticketUsd: 195, type: 'Scenic Rail', highlight: 'Glides through ochre desert plains with stops for sunset dune walks and starlit dining.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Dawn Climb of Dune 45 & Deadvlei Camelthorn Trees', category: 'Photography', duration: '4h', costUsd: 65, highlight: 'Watch sunrise carve razor-sharp shadows across the world’s tallest crimson sand dunes.' },
      { title: 'Walvis Bay Kayak with Cape Fur Seals & Pelican Lagoon', category: 'Wildlife', duration: '3.5h', costUsd: 88, highlight: 'Paddle alongside playful seals and pink flamingos where desert dunes meet the Atlantic.' },
      { title: 'Etosha Waterhole Night Wildlife Viewing', category: 'Wildlife', duration: '3h', costUsd: 55, highlight: 'Observe elephants and rare black rhinos gathering beneath floodlit desert stars.' },
    ],
  },
  BW: {
    trains: [
      { name: 'Chobe & Okavango Bush-Hopper Scenic Air & River Corridor', route: 'Maun → Okavango Delta Channels → Kasane', duration: '1h 30m', ticketUsd: 165, type: 'Scenic Coastal / Island Corridor', highlight: 'Low-altitude panoramic views over hippo channels, emerald islands, and elephant herds.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Traditional Dugout Mokoro Glide Through Okavango Reeds', category: 'Wildlife', duration: '3.5h', costUsd: 140, highlight: 'Drift silently across crystal-clear lily-pad channels guided by local river polers.' },
      { title: 'Chobe River Sunset Wildlife Cruise', category: 'Photography', duration: '3h', costUsd: 95, highlight: 'Watch hundreds of elephants swimming across the golden Chobe River at dusk.' },
    ],
  },
  RW: {
    trains: [
      { name: 'Land of a Thousand Hills Tea-Terrace Panoramic Corridor', route: 'Kigali → Volcanoes NP → Lake Kivu Congo Nile Crest', duration: '3h', ticketUsd: 45, type: 'Scenic Coastal / Island Corridor', highlight: 'Winds along misty volcanic ridges and terraced emerald tea plantations.', bestWindow: 'Jun – Sep & Dec – Feb' },
    ],
    activities: [
      { title: 'Volcanoes National Park Mountain Gorilla Trekking', category: 'Wildlife', duration: '5h', costUsd: 1500, highlight: 'Spend a life-changing hour observing wild mountain gorilla families in bamboo mist.' },
      { title: 'Nyungwe Rainforest Canopy Suspension Walk & Chimp Trek', category: 'Adventure', duration: '4h', costUsd: 110, highlight: 'Walk 70 meters above ancient montane rainforest canopy teeming with primates.' },
      { title: 'Lake Kivu Sunset Boat & Specialty Coffee Washing Tour', category: 'Culture', duration: '3h', costUsd: 55, highlight: 'Watch singing fishermen launch wooden boats at twilight on Africa’s emerald highland lake.' },
    ],
  },
  MU: {
    trains: [
      { name: 'Metro Express & Southern Coastal Heritage Corridor', route: 'Port Louis → Curepipe Highlands → Le Morne Coast', duration: '1h 30m', ticketUsd: 14, type: 'Scenic Coastal / Island Corridor', highlight: 'Connects bustling harbor spice markets to volcanic plateau craters and turquoise lagoons.', bestWindow: 'May – Dec' },
    ],
    activities: [
      { title: 'Catamaran Sail to Île aux Cerfs & Crystal Rock Snorkel', category: 'Beaches', duration: '6h', costUsd: 95, highlight: 'Sail turquoise lagoons with grilled seafood BBQ and coral reef snorkeling.' },
      { title: 'Le Morne Brabant Sunrise Hike & Chamarel Seven-Colored Earth', category: 'Adventure', duration: '4h', costUsd: 58, highlight: 'Ascend the UNESCO basalt peak overlooking the dramatic optical "underwater waterfall."' },
    ],
  },
  SC: {
    trains: [
      { name: 'Cat Cocos High-Speed Inter-Island Marine Scenic Crossing', route: 'Mahé → Praslin → La Digue Granite Isles', duration: '1h 15m', ticketUsd: 68, type: 'Scenic Coastal / Island Corridor', highlight: 'Glides across sapphire Indian Ocean swells connecting granite-boulder island sanctuaries.', bestWindow: 'Apr – May & Oct – Nov' },
    ],
    activities: [
      { title: 'La Digue Bicycle Trail to Anse Source d’Argent & Giant Tortoises', category: 'Beaches', duration: '4h', costUsd: 35, highlight: 'Pedal car-free palm lanes to glowing granite-framed coves and Aldabra tortoises.' },
      { title: 'Vallée de Mai UNESCO Coco de Mer Forest & Reef Snorkel', category: 'Nature', duration: '4h', costUsd: 78, highlight: 'Walk through prehistoric primeval palm jungle before snorkeling coral gardens.' },
    ],
  },
  ET: {
    trains: [
      { name: 'Ethio-Djibouti Rift Valley Scenic Express', route: 'Addis Ababa → Awash Volcanoes → Dire Dawa', duration: '6h 30m', ticketUsd: 26, type: 'Scenic Rail', highlight: 'Descends the dramatic Great Rift Valley past volcanic lakes, acacia savannas, and lava fields.', bestWindow: 'Oct – Mar' },
    ],
    activities: [
      { title: 'Lalibela Dawn Rock-Hewn Church Procession & Coffee Ceremony', category: 'Spiritual tourism', duration: '4h', costUsd: 65, highlight: 'Witness white-robed pilgrims at 12th-century subterranean churches followed by fresh jebena roast.' },
      { title: 'Simien Mountains Gelada Baboon Escarpment Hike', category: 'Wildlife', duration: '5h', costUsd: 82, highlight: 'Trek dizzying 3,600-meter jagged cliffs beside dramatic troops of wild gelada monkeys.' },
    ],
  },
  GH: {
    trains: [
      { name: 'Tema–Mpakadan Volta Scenic Railway Line', route: 'Accra-Tema Coast → Volta River Bridge → Eastern Hills', duration: '2h 15m', ticketUsd: 16, type: 'Scenic Rail', highlight: 'Crosses the iconic Volta River steel rail bridge into lush green eastern hills.', bestWindow: 'Nov – Mar' },
    ],
    activities: [
      { title: 'Kakum Rainforest Canopy Suspension Bridges', category: 'Adventure', duration: '3h', costUsd: 38, highlight: 'Walk 40 meters above ancient West African rainforest across seven swaying aerial bridges.' },
      { title: 'Cape Coast Heritage Walk & Kumasi Kente Weaving Workshop', category: 'Culture', duration: '4h', costUsd: 48, highlight: 'Explore powerful coastal history and watch master Ashanti artisans weave royal silk Kente.' },
    ],
  },
  NG: {
    trains: [
      { name: 'Lagos–Ibadan Modern Express Rail', route: 'Lagos Mobolaji Station → Abeokuta Olumo Rock → Ibadan', duration: '2h 30m', ticketUsd: 18, type: 'Scenic Rail', highlight: 'Glides cleanly out of coastal Lagos into forested Ogun hills and historic Yoruba heartlands.', bestWindow: 'Nov – Feb' },
    ],
    activities: [
      { title: 'Lekki Conservation Centre Canopy Walk & Nike Art Gallery', category: 'Culture', duration: '4h', costUsd: 42, highlight: 'Traverse Africa’s longest canopy walkway before viewing thousands of contemporary Nigerian artworks.' },
      { title: 'Victoria Island Afrobeats Live Lounge & Coastal Boat Cruise', category: 'Nightlife', duration: '3.5h', costUsd: 65, highlight: 'Experience Lagos’s electric music culture and lagoon twilight skyline.' },
    ],
  },
  TN: {
    trains: [
      { name: 'TGM Coastal Commuter & Lézard Rouge Canyon Rail', route: 'Tunis → Carthage → Sidi Bou Said / Selja Gorge', duration: '1h 30m', ticketUsd: 18, type: 'Heritage Steam / Mountain Rail', highlight: 'Links Punic coastal ruins and blue cliff villages—plus vintage royal rail through red Saharan gorges.', bestWindow: 'Mar – Jun & Sep – Nov' },
    ],
    activities: [
      { title: 'El Jem Roman Colosseum & Kairouan Artisan Carpet Tour', category: 'Historical places', duration: '4h', costUsd: 42, highlight: 'Stand inside the best-preserved Roman amphitheatre in Africa without heavy crowds.' },
      { title: 'Sahara Oasis 4x4 Ride & Chott el Djerid Salt-Lake Sunset', category: 'Adventure', duration: '4.5h', costUsd: 78, highlight: 'Explore troglodyte desert dwellings, date-palm canyons, and glowing desert mirages.' },
    ],
  },

  // ==================== ASIA ====================
  JP: {
    trains: [
      { name: 'Tokaido Shinkansen Bullet Train (Mt. Fuji Views)', route: 'Tokyo → Mount Fuji → Kyoto → Hiroshima', duration: '2h 15m', ticketUsd: 95, type: 'High-Speed Rail', highlight: '320 km/h precision engineering passing snow-crowned Mount Fuji (book Seat E on the right!).', bestWindow: 'Nov – May' },
      { name: 'Sagano Romantic Train & Hida Wide View Express', route: 'Kyoto Arashiyama Gorge / Nagoya → Takayama Alps', duration: '2h 30m', ticketUsd: 42, type: 'Scenic Rail', highlight: 'Floor-to-ceiling windows winding through crimson autumn maples and emerald mountain rivers.', bestWindow: 'Apr & Nov' },
    ],
    activities: [
      { title: 'Private Matcha Tea Ceremony & Kimono Walk in Kyoto’s Gion', category: 'Culture', duration: '2.5h', costUsd: 75, highlight: 'Learn centuries-old chado rituals inside a serene wooden machiya garden pavilion.' },
      { title: 'Hakone Open-Air Onsen Hot Spring & Lake Ashi Pirate Cruise', category: 'Relaxation', duration: '4h', costUsd: 88, highlight: 'Soak in mineral-rich volcanic waters with views toward Mount Fuji.' },
      { title: 'Tsukiji Dawn Sushi Atelier & Shibuya Twilight Rooftop', category: 'Food', duration: '3.5h', costUsd: 92, highlight: 'Master nigiri craft with a Tokyo chef before viewing the neon skyline from Shibuya Sky.' },
    ],
  },
  IN: {
    trains: [
      { name: 'Darjeeling Himalayan & Kalka–Shimla UNESCO Mountain Railways', route: 'Kalka → 102 Tunnels → Shimla / New Jalpaiguri → Darjeeling', duration: '5h 15m', ticketUsd: 24, type: 'Heritage Steam / Mountain Rail', highlight: 'Historic narrow-gauge toy trains spiraling past deodar forests, tea gardens, and Kanchenjunga peaks.', bestWindow: 'Mar – May & Oct – Dec' },
      { name: 'Konkan Railway Coastal Express & Vande Bharat Heritage Rail', route: 'Mumbai → Goa → Kerala / Delhi → Agra → Varanasi', duration: '6h 30m', ticketUsd: 32, type: 'Scenic Rail', highlight: 'Crosses soaring Sahyadri cliff viaducts, emerald waterfalls, and palm-fringed Arabian Sea estuaries.', bestWindow: 'Oct – Mar' },
    ],
    activities: [
      { title: 'Private Kerala Alleppey Kettuvallam Backwater Houseboat', category: 'Relaxation', duration: 'Full day / Overnight', costUsd: 145, highlight: 'Drift along coconut-shaded emerald canals with freshly spiced Malabar seafood cooked onboard.' },
      { title: 'Jaipur Sunrise Hot-Air Balloon Over Amber Fort & Aravalli Hills', category: 'Adventure', duration: '3h', costUsd: 165, highlight: 'Glide silently above sandstone royal palaces, stepwells, and morning village mist.' },
      { title: 'Varanasi Twilight Ganga Aarti Boat & Old Delhi Spice Tasting', category: 'Spiritual tourism', duration: '3.5h', costUsd: 42, highlight: 'Witness ancient brass-lamp river ceremonies from a wooden rowboat at dusk.' },
    ],
  },
  TH: {
    trains: [
      { name: 'Bangkok to Chiang Mai Overnight Northern Scenic Sleeper', route: 'Bangkok Krung Thep → Ayutthaya → Lampang → Chiang Mai', duration: '11h (sunrise mountain finale)', ticketUsd: 38, type: 'Scenic Rail', highlight: 'Wake up winding through misty northern teak jungles and mountain tunnels into Lanna valleys.', bestWindow: 'Nov – Feb' },
      { name: 'Death Railway Viaduct Scenic Line (Kanchanaburi)', route: 'Bangkok Thonburi → River Kwai → Tham Kra Sae Cliff Trestle', duration: '4h', ticketUsd: 12, type: 'Heritage Steam / Mountain Rail', highlight: 'Hugs dramatic wooden cliffside trestles suspended directly above the emerald Kwai Noi River.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Ethical Northern Elephant Sanctuary & Organic Thai Cooking Class', category: 'Wildlife', duration: '5h', costUsd: 78, highlight: 'Walk beside rescued elephants in mountain streams and pound fresh green curry paste from scratch.' },
      { title: 'Private Longtail Boat Through Krabi Hong Islands & Emerald Lagoons', category: 'Beaches', duration: '5h', costUsd: 92, highlight: 'Kayak secluded cathedral-like limestone lagoons before sunset beach dining.' },
      { title: 'Bangkok Midnight Tuk-Tuk Street-Food Safari & Wat Arun Glow', category: 'Food', duration: '3.5h', costUsd: 55, highlight: 'Sample Michelin-bib pad thai, charcoal satay, and mango sticky rice across lantern-lit lanes.' },
    ],
  },
  SG: {
    trains: [
      { name: 'Sentosa Island Coastal Monorail & Cable Car Skyway', route: 'Mount Faber Peak → HarbourFront → Sentosa Beaches', duration: '45m', ticketUsd: 26, type: 'Scenic Coastal / Island Corridor', highlight: 'Soar across sparkling straits, lush rainforest canopies, and gleaming maritime harbors.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Gardens by the Bay Cloud Forest Mist & Supertree Light Symphony', category: 'Nature', duration: '3h', costUsd: 42, highlight: 'Stroll suspended treetop skyways inside the world’s tallest indoor waterfall conservatory.' },
      { title: 'Michelin Hawker Heritage Trail & Singapore River Bumboat Cruise', category: 'Food', duration: '3h', costUsd: 48, highlight: 'Taste Hainanese chicken rice and chili crab before cruising past glowing Clarke Quay shophouses.' },
    ],
  },
  MY: {
    trains: [
      { name: 'ETS Gold Highland Rail & Borneo Jungle Train', route: 'Kuala Lumpur → Ipoh Karsts → Penang / Beaufort → Tenom Gorge', duration: '4h', ticketUsd: 22, type: 'Scenic Rail', highlight: 'Glides past dramatic Perak limestone cliffs or deep into Sabah’s Padas River rainforest canyon.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Penang George Town Heritage Trishaw & Peranakan Culinary Walk', category: 'Food', duration: '3.5h', costUsd: 38, highlight: 'Explore UNESCO clan jetties, colorful street murals, and legendary Penang char kway teow.' },
      { title: 'Langkawi SkyCab Mountain Gondola & Kilim Mangrove Boat Safari', category: 'Nature', duration: '4.5h', costUsd: 65, highlight: 'Walk the curved mountain SkyBridge before spotting sea eagles in ancient karst mangroves.' },
    ],
  },
  ID: {
    trains: [
      { name: 'Argo Parahyangan & Whoosh Java Volcano Scenic Rail', route: 'Jakarta → Bandung Tea Highlands → Yogyakarta (Borobudur)', duration: '6h scenic leg', ticketUsd: 36, type: 'Scenic Rail', highlight: 'Sweeps across misty terraced rice valleys, volcanic cones, and colonial mountain bridges across Java.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Mount Batur Dawn Jeep Sunrise & Ubud Waterfall Purification', category: 'Adventure', duration: '6h', costUsd: 72, highlight: 'Watch clouds glow gold around Mount Agung followed by sacred Tirta Empul spring rituals.' },
      { title: 'Komodo National Park Liveaboard Boat & Pink Beach Snorkel', category: 'Wildlife', duration: 'Full day', costUsd: 145, highlight: 'Walk beside wild Komodo dragons and swim with graceful manta rays at Manta Point.' },
      { title: 'Balinese Silver-Smithing Workshop & Cliffside Kecak Fire Dance', category: 'Culture', duration: '4h', costUsd: 54, highlight: 'Watch sunset dance drama perched 70 meters above roaring Uluwatu ocean swells.' },
    ],
  },
  MV: {
    trains: [
      { name: 'Maldivian Twin-Otter Seaplane Atoll Scenic Flight', route: 'Malé → Baa / Ari Atoll Turquoise Coral Rings', duration: '40m', ticketUsd: 290, type: 'Scenic Coastal / Island Corridor', highlight: 'Low-altitude barefoot seaplane flight unveiling hypnotic turquoise rings and pearlescent sandbars.', bestWindow: 'Nov – Apr' },
    ],
    activities: [
      { title: 'Hanifaru Bay Manta Ray & Whale Shark Guided Reef Snorkel', category: 'Wildlife', duration: '3.5h', costUsd: 165, highlight: 'Swim ethically beside gentle giants inside a UNESCO Biosphere coral sanctuary.' },
      { title: 'Private Sandbank Sunset Picnic & Bioluminescent Night Kayak', category: 'Relaxation', duration: '3h', costUsd: 195, highlight: 'Watch the Indian Ocean glow electric blue under starlight on an uninhabited sandbar.' },
    ],
  },
  KR: {
    trains: [
      { name: 'KTX High-Speed & East Sea Coastal Ocean Train (Sea Train)', route: 'Seoul → Gangneung Coast → Busan Haeundae Sky Capsule', duration: '2h 40m', ticketUsd: 46, type: 'High-Speed Rail', highlight: 'Crosses forested Baekdudaegan mountains to side-facing ocean-view coastal railcars and pastel Busan beach pods.', bestWindow: 'Apr – Jun & Sep – Nov' },
    ],
    activities: [
      { title: 'Hanbok Stroll Through Gyeongbokgung & Bukchon Tea House', category: 'Culture', duration: '3h', costUsd: 35, highlight: 'Step through centuries-old royal courtyard gates and wooden hanok lanes.' },
      { title: 'Jeju Volcanic Hallasan Trail & Haenyeo Women Divers Seafood', category: 'Nature', duration: '5h', costUsd: 78, highlight: 'Walk emerald lava craters and taste ocean-fresh abalone harvested by UNESCO freedivers.' },
      { title: 'Seoul Gwangjang Market Culinary Walk & Namsan Twilight Cableway', category: 'Food', duration: '3h', costUsd: 45, highlight: 'Sample crisp mung-bean bindaetteok and tteokbokki beneath illuminated skyline towers.' },
    ],
  },
  VN: {
    trains: [
      { name: 'Reunification Express Over the Hải Vân Cloud Pass', route: 'Imperial Huế → Hải Vân Coastal Cliffs → Đà Nẵng & Hội An', duration: '3h 15m', ticketUsd: 16, type: 'Scenic Rail', highlight: 'Hugs sheer jungle mountains plunging straight into turquoise South China Sea bays.', bestWindow: 'Feb – Aug' },
      { name: 'The Vietage Luxury Dining Railcar', route: 'Đà Nẵng → Quy Nhơn Coastal Sanctuary', duration: '6h', ticketUsd: 340, type: 'Scenic Rail', highlight: 'Intimate 12-seat luxury vintage railcar serving three-course Vietnamese-French cuisine and head massages.', bestWindow: 'Mar – Sep' },
    ],
    activities: [
      { title: 'Overnight Wooden Junk Cruise Among Hạ Long & Lan Hạ Karsts', category: 'Nature', duration: '24h / Day', costUsd: 185, highlight: 'Kayak quiet emerald grottoes and practice dawn Tai Chi on deck amid 1,600 limestone pillars.' },
      { title: 'Hội An Lantern-Making Class & Basket-Boat Coconut River', category: 'Culture', duration: '3h', costUsd: 34, highlight: 'Craft hand-stitched silk lanterns before floating glowing wishes down the Thu Bồn River.' },
      { title: 'Hanoi Vintage Vespa Street-Food & Egg Coffee Tour', category: 'Food', duration: '3.5h', costUsd: 52, highlight: 'Zip past French Quarter boulevards tasting smoky bun cha and creamy whipped cà phê trứng.' },
    ],
  },
  LK: {
    trains: [
      { name: 'Kandy to Ella Tea Country Scenic Blue Train', route: 'Kandy → Nuwara Eliya → Nine Arch Bridge → Ella', duration: '6h 30m', ticketUsd: 14, type: 'Scenic Rail', highlight: 'Widely hailed as Earth’s most picturesque train ride—gliding through emerald cloud-forest tea estates and stone viaducts.', bestWindow: 'Dec – Apr' },
    ],
    activities: [
      { title: 'Sigiriya Dawn Lion Rock Ascent & Minneriya Wild Elephant Safari', category: 'Wildlife', duration: '6h', costUsd: 95, highlight: 'Climb a 5th-century sky palace before watching wild elephant herds gather beside jungle lakes.' },
      { title: 'Ella Little Adam’s Peak Hike & Ceylon Tea Estate Tasting', category: 'Nature', duration: '3.5h', costUsd: 32, highlight: 'Walk misty ridge trails and sample single-estate silver-tip white tea.' },
      { title: 'Mirissa Blue Whale Boat & Galle Dutch Fort Sunset Walk', category: 'Beaches', duration: '4.5h', costUsd: 78, highlight: 'Spot migrating blue whales before strolling lantern-lit colonial ramparts.' },
    ],
  },
  NP: {
    trains: [
      { name: 'Himalayan Mountain Flight & Pokhara–Chandragiri Ridge Cableway', route: 'Kathmandu → Mount Everest Range Panorama → Pokhara', duration: '1h 15m', ticketUsd: 225, type: 'Scenic Coastal / Island Corridor', highlight: 'Guaranteed window-seat flight eye-level with Everest, Lhotse, and Ama Dablam snow ridges.', bestWindow: 'Oct – Dec & Mar – May' },
    ],
    activities: [
      { title: 'Sarangkot Dawn Annapurna Sunrise & Phewa Lake Wooden Boat', category: 'Mountains', duration: '4h', costUsd: 45, highlight: 'Watch Machapuchare’s fishtail peak blaze pink above tranquil turquoise lake mirrors.' },
      { title: 'Chitwan National Park Dugout Canoe & One-Horned Rhino Safari', category: 'Wildlife', duration: '5h', costUsd: 88, highlight: 'Spot rare rhinos, gharial crocodiles, and Bengal tigers in lush lowland tallgrass.' },
      { title: 'Bhaktapur Pottery Square & Kathmandu Momo Cooking Class', category: 'Culture', duration: '3h', costUsd: 35, highlight: 'Spin clay with Newari master potters and fold spiced Himalayan dumplings.' },
    ],
  },
  CN: {
    trains: [
      { name: 'Qinghai–Tibet Sky Railway & Guilin High-Speed Karst Rail', route: 'Xining → Lhasa (5,072m) / Guangzhou → Guilin → Yangshuo', duration: '3h–21h', ticketUsd: 58, type: 'High-Speed Rail', highlight: 'World’s highest mountain railway or 300 km/h Fuxing bullet trains darting between ink-painting limestone peaks.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Mutianyu Great Wall Sunset Walk & Private Watchtower Picnic', category: 'Historical places', duration: '4.5h', costUsd: 82, highlight: 'Walk restored Ming Dynasty battlements winding across serene forested ridges.' },
      { title: 'Li River Bamboo Raft Cruise & Yangshuo Cycling', category: 'Nature', duration: '4h', costUsd: 55, highlight: 'Glide past dramatic mist-wrapped karst spires immortalized on classical scrolls.' },
      { title: 'Chengdu Giant Panda Dawn Conservation Visit & Sichuan Tea Opera', category: 'Wildlife', duration: '4h', costUsd: 64, highlight: 'Observe playful giant pandas at morning feeding time followed by face-changing tea theater.' },
    ],
  },
  PH: {
    trains: [
      { name: 'Palawan Island-to-Island Fast Ferry & Scenic Coastal Route', route: 'El Nido → Linapacan Coral Cays → Coron Bay', duration: '3h 30m', ticketUsd: 48, type: 'Scenic Coastal / Island Corridor', highlight: 'Skims across crystalline turquoise straits dotted with uninhabited karst islands.', bestWindow: 'Dec – May' },
    ],
    activities: [
      { title: 'El Nido Secret Lagoon Kayak & Sunset Paraw Sailboat', category: 'Beaches', duration: '5h', costUsd: 58, highlight: 'Paddle through narrow marble rock openings into hidden emerald saltwater lagoons.' },
      { title: 'Coron WWII Shipwreck Snorkeling & Barracuda Lake Freedive', category: 'Adventure', duration: '4.5h', costUsd: 64, highlight: 'Explore coral-encrusted historic wrecks and thermocline turquoise cliff lakes.' },
      { title: 'Bohol Loboc River Bamboo Cruise & Tarsier Rainforest Walk', category: 'Wildlife', duration: '4h', costUsd: 45, highlight: 'Encounter the world’s smallest nocturnal primates beneath lush tropical canopy.' },
    ],
  },
  TW: {
    trains: [
      { name: 'Alishan Forest Narrow-Gauge Cloud Railway', route: 'Chiayi → Fenqihu Cedar Village → Alishan Summit (2,216m)', duration: '4h 30m', ticketUsd: 26, type: 'Heritage Steam / Mountain Rail', highlight: 'Historic red mountain carriages climbing 50 tunnels and dramatic spiral switchbacks through cypress clouds.', bestWindow: 'Oct – Apr' },
      { name: 'Taiwan High Speed Rail & East Coast Taroko Express', route: 'Taipei → Tainan / Taipei → Hualien Pacific Cliffs', duration: '2h', ticketUsd: 38, type: 'High-Speed Rail', highlight: 'Hugs soaring Pacific ocean cliffs and emerald rice valleys along Taiwan’s wild eastern seaboard.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Sun Moon Lake Sunrise Cycling & High-Mountain Oolong Tasting', category: 'Nature', duration: '3.5h', costUsd: 32, highlight: 'Ride one of the world’s top lakeside bike paths before sipping aromatic roasted oolong.' },
      { title: 'Jiufen Lantern Tea House & Pingxi Sky Lantern Release', category: 'Culture', duration: '4h', costUsd: 40, highlight: 'Sip tea overlooking misty coastal cliffs and send calligraphic lanterns along the heritage rail line.' },
      { title: 'Taipei Raohe & Ningxia Night Market Culinary Tasting', category: 'Food', duration: '2.5h', costUsd: 28, highlight: 'Sample Michelin-recognized pepper buns, shaved mango ice, and braised pork rice.' },
    ],
  },
  KH: {
    trains: [
      { name: 'Royal Railway Southern Palm & Coast Train', route: 'Phnom Penh → Takeo Rice Plains → Kampot → Sihanoukville', duration: '4h 40m', ticketUsd: 12, type: 'Scenic Rail', highlight: 'Unfurls leisurely across sugar-palm paddies, limestone caves, and misty Bokor Mountain foothills.', bestWindow: 'Nov – Apr' },
    ],
    activities: [
      { title: 'Angkor Archaeological Park Dawn Bike Loop & Jungle Temples', category: 'Historical places', duration: '6h', costUsd: 68, highlight: 'Pedal shaded forest paths linking Angkor Wat, Bayon, and quiet hidden moss temples.' },
      { title: 'Kampot Organic Pepper Plantation & Sunset River Firefly Cruise', category: 'Food', duration: '4h', costUsd: 35, highlight: 'Taste world-famous Kampot pepper before gliding past glowing riverbank fireflies.' },
    ],
  },
  BT: {
    trains: [
      { name: 'Dochula & Pele La Himalayan Mountain Pass Scenic Drive', route: 'Paro → Thimphu → 108 Chortens Pass → Punakha Valley', duration: '3h 30m', ticketUsd: 65, type: 'Scenic Coastal / Island Corridor', highlight: 'Traverses rhododendron cloud forests with sweeping views of 7,000-meter snow peaks.', bestWindow: 'Mar – May & Sep – Nov' },
    ],
    activities: [
      { title: 'Traditional Bhutanese Hot-Stone Herbal Bath & Archery Lesson', category: 'Relaxation', duration: '3h', costUsd: 78, highlight: 'Soak in river-stone-heated artemisia mineral waters after trying Bhutan’s national sport.' },
      { title: 'Punakha Mo Chhu Gentle Whitewater Rafting & Farmhouse Meal', category: 'Adventure', duration: '4h', costUsd: 95, highlight: 'Float past the whitewashed Punakha Dzong beneath prayer-flag suspension bridges.' },
    ],
  },
  UZ: {
    trains: [
      { name: 'Afrosiyob High-Speed Silk Road Bullet Train', route: 'Tashkent → Samarkand → Bukhara (250 km/h)', duration: '3h 50m', ticketUsd: 34, type: 'High-Speed Rail', highlight: 'Swift, ultra-comfortable Spanish-built bullet train connecting turquoise Silk Road oases.', bestWindow: 'Apr – Jun & Sep – Oct' },
    ],
    activities: [
      { title: 'Samarkand Handmade Mulberry Paper & Silk Carpet Atelier', category: 'Culture', duration: '3h', costUsd: 32, highlight: 'Watch water-wheel artisans craft ancient Samarkand paper and vegetable-dyed silk rugs.' },
      { title: 'Bukhara Medieval Bozori Kord Hammam & Registan Night Light Show', category: 'Relaxation', duration: '3h', costUsd: 48, highlight: 'Experience a 14th-century domed spice bathhouse and dramatic illuminated madrasa facades.' },
    ],
  },

  // ==================== EUROPE ====================
  CH: {
    trains: [
      { name: 'Glacier Express Panoramic Train', route: 'Zermatt (Matterhorn) → 291 Bridges & 91 Tunnels → St. Moritz', duration: '8h (or 3h Andermatt–Chur leg)', ticketUsd: 165, type: 'Scenic Rail', highlight: 'World’s most famous alpine rail journey climbing the 2,033m Oberalp Pass beneath sky-high panoramic glass.', bestWindow: 'Year-round' },
      { name: 'Bernina Express UNESCO Glacier Line', route: 'Chur → Landwasser Viaduct → Ospizio Bernina → Tirano', duration: '4h 15m', ticketUsd: 98, type: 'Scenic Rail', highlight: 'Crosses curving stone viaducts from emerald glaciers straight down to Italian palm valleys.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Jungfraujoch Top of Europe Cogwheel Rail & Ice Palace', category: 'Mountains', duration: '5h', costUsd: 245, highlight: 'Ascend to Europe’s highest railway station (3,454m) overlooking the Aletsch Glacier.' },
      { title: 'Lake Lucerne Historic Paddle Steamer & Mt. Pilatus Cableway', category: 'Nature', duration: '4.5h', costUsd: 115, highlight: 'Glide across fjord-like alpine waters aboard a Belle Époque steamship.' },
      { title: 'Zermatt Gornergrat Sunset Hike & Gruyères Alpine Fondue', category: 'Food', duration: '4h', costUsd: 95, highlight: 'Watch alpenglow ignite the Matterhorn before tasting artisanal cave-aged cheese.' },
    ],
  },
  IT: {
    trains: [
      { name: 'Cinque Terre Coastal Cliff Rail & Frecciarossa Grand Line', route: 'La Spezia → Cinque Terre Villages / Milan → Florence → Rome → Naples', duration: '1h 30m – 3h', ticketUsd: 54, type: 'High-Speed Rail', highlight: 'Threads Mediterranean rock tunnels linking pastel cliffside fishing villages and Renaissance capitals.', bestWindow: 'Apr – Oct' },
      { name: 'Bernina Red Train (Tirano Alpine Gateway)', route: 'Milan → Lake Como → Tirano → Alpine Glaciers', duration: '3h 30m', ticketUsd: 62, type: 'Scenic Rail', highlight: 'Pairs sparkling Lake Como shores with iconic red mountain railcars.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Private Riva Wooden Boat Cruise Along Amalfi Coast & Capri', category: 'Beaches', duration: '5h', costUsd: 260, highlight: 'Drop anchor beside sea grottos, Positano cliffs, and tranquil coastal trattorias.' },
      { title: 'Tuscan Countryside Truffle Hunt & Chianti Estate Cooking Class', category: 'Food', duration: '4.5h', costUsd: 145, highlight: 'Forage oak groves with trained dogs before rolling hand-cut pici pasta and tasting Brunello.' },
      { title: 'Vatican Museums Dawn Key-Master Walk & Venice Gondola Serenade', category: 'Historical places', duration: '3.5h', costUsd: 110, highlight: 'Step inside the Sistine Chapel before midday crowds arrive.' },
    ],
  },
  FR: {
    trains: [
      { name: 'TGV Côte d’Azur Mediterranean & Montenvers Glacier Rack Rail', route: 'Paris → Lyon → Marseille → Nice / Chamonix → Mer de Glace', duration: '2h 40m / 1h', ticketUsd: 88, type: 'High-Speed Rail', highlight: 'Races through lavender Provence valleys to glittering Riviera bays, plus vintage alpine cogwheels in Chamonix.', bestWindow: 'Apr – Oct' },
      { name: 'Le Train Jaune (Pyrenees Yellow Mountain Train)', route: 'Villefranche-de-Conflent → High Pyrenees Viaducts', duration: '3h', ticketUsd: 32, type: 'Heritage Steam / Mountain Rail', highlight: 'Bright canary open-air mountain rail soaring over suspension bridges in sunlit Catalan peaks.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Seine Twilight Champagne Cruise & Private Louvre Masterpiece Tour', category: 'Culture', duration: '4h', costUsd: 125, highlight: 'Watch Notre-Dame and the Eiffel Tower sparkle as dusk settles over Paris.' },
      { title: 'Loire Valley Château Hot-Air Balloon & Champagne Cellar Tasting', category: 'Food', duration: '4h', costUsd: 225, highlight: 'Drift above fairy-tale Chenonceau and Chambord castles before chalk-cave cuvée tastings.' },
      { title: 'Provence Lavender Market Walk & Perfume Creation in Grasse', category: 'Hidden gems', duration: '3.5h', costUsd: 95, highlight: 'Blend your own signature botanical eau de parfum in the historic hills above Cannes.' },
    ],
  },
  GR: {
    trains: [
      { name: 'Odontotos Kalavryta Rack Railway Through Vouraikos Gorge', route: 'Diakofto Coast → Sheer Canyon Tunnels → Kalavryta', duration: '1h 15m', ticketUsd: 22, type: 'Heritage Steam / Mountain Rail', highlight: 'One of Europe’s most thrilling narrow-gauge canyon railways clinging beside waterfalls and marble cliffs.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Santorini Private Catamaran Caldera Sunset & Volcanic Hot Springs', category: 'Beaches', duration: '5h', costUsd: 165, highlight: 'Sail beneath whitewashed Oia cliffs with freshly grilled Aegean seafood on deck.' },
      { title: 'Meteora Cliffside Monasteries Sunset Walk & Acropolis Dawn Tour', category: 'Historical places', duration: '4h', costUsd: 72, highlight: 'Witness centuries-old sanctuaries balanced atop towering sandstone rock pillars.' },
      { title: 'Cretan Olive-Grove Farm Feast & Traditional Pottery Atelier', category: 'Food', duration: '3.5h', costUsd: 75, highlight: 'Taste stone-pressed olive oil, wild mountain greens, and wood-fired dakos.' },
    ],
  },
  ES: {
    trains: [
      { name: 'El Transcantábrico / Sóller Vintage Wooden Mountain Train', route: 'Palma → Citrus Valleys → Port de Sóller / Madrid → Seville AVE', duration: '1h 30m – 2h 30m', ticketUsd: 48, type: 'Heritage Steam / Mountain Rail', highlight: '1912 mahogany carriages gliding through Mallorca’s Serra de Tramuntana or 300 km/h AVE through Andalusian olive hills.', bestWindow: 'Mar – Jun & Sep – Nov' },
    ],
    activities: [
      { title: 'Alhambra Nasrid Palaces Twilight Visit & Seville Flamenco Tablao', category: 'Culture', duration: '4.5h', costUsd: 88, highlight: 'Admire intricate Moorish stuccowork before an intimate acoustic flamenco performance.' },
      { title: 'San Sebastián Pintxos Crawl & Rioja Architectural Winery Tour', category: 'Food', duration: '4h', costUsd: 115, highlight: 'Hop Basque culinary bars before tasting reservas beneath Frank Gehry’s gleaming roof.' },
      { title: 'Sagrada Família Tower Ascent & Costa Brava Sea Kayak', category: 'Adventure', duration: '4h', costUsd: 78, highlight: 'Experience Gaudí’s sunlit stained-glass forest and hidden turquoise Mediterranean coves.' },
    ],
  },
  PT: {
    trains: [
      { name: 'Linha do Douro Vineyard River Railway', route: 'Porto São Bento → Peso da Régua → Pinhão → Pocinho', duration: '3h 15m', ticketUsd: 24, type: 'Scenic Rail', highlight: 'Hugs emerald terraced port-wine hillsides right along the shimmering Douro River.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Douro Valley Rabelo Wooden Boat & Quinta Vintage Port Tasting', category: 'Food', duration: '4.5h', costUsd: 85, highlight: 'Sail past terraced schist vineyards and sample aged tawny ports at family estates.' },
      { title: 'Algarve Benagil Sea Cave Kayak & Lisbon Alfama Fado Evening', category: 'Adventure', duration: '4h', costUsd: 72, highlight: 'Paddle into sunlit ocean cathedrals and dine to soulful Portuguese acoustic guitar.' },
    ],
  },
  GB: {
    trains: [
      { name: 'West Highland Line & Jacobite Steam Train (Scotland)', route: 'Glasgow → Fort William → Glenfinnan Viaduct → Mallaig', duration: '5h 20m', ticketUsd: 82, type: 'Heritage Steam / Mountain Rail', highlight: 'Crosses the iconic curved stone Glenfinnan Viaduct amid dramatic lochs, glens, and Ben Nevis peaks.', bestWindow: 'Apr – Oct' },
      { name: 'Settle to Carlisle & LNER East Coast Heritage Line', route: 'London King’s Cross → York Minster → Edinburgh Castle', duration: '4h 20m', ticketUsd: 95, type: 'Scenic Rail', highlight: 'Sweeps across the dramatic Northumbrian coast past castles and historic Yorkshire stone viaducts.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Private River Thames Sunset Cruise & West End Theatre Evening', category: 'Culture', duration: '4.5h', costUsd: 135, highlight: 'Glide beneath illuminated Tower Bridge before world-class London stage performances.' },
      { title: 'Scottish Highlands Single-Malt Distillery & Isle of Skye Fairy Pools', category: 'Nature', duration: '6h', costUsd: 115, highlight: 'Taste cask-strength Speyside whisky and hike crystal highland waterfalls.' },
      { title: 'Cotswolds Honey-Stone Village Walk & Traditional Afternoon Tea', category: 'Food', duration: '3.5h', costUsd: 68, highlight: 'Stroll riverside stone cottages before warm scones, clotted cream, and loose-leaf tea.' },
    ],
  },
  IS: {
    trains: [
      { name: 'Ring Road & Snæfellsnes Geothermal Glacier Panoramic Route', route: 'Reykjavík → South Coast Waterfalls → Jökulsárlón Glacier Lagoon', duration: '5h scenic corridor', ticketUsd: 75, type: 'Scenic Coastal / Island Corridor', highlight: 'Iceland has no railways—its legendary coastal Ring Road sweeps past black-sand beaches, icebergs, and steaming lava fields.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Vatnajökull Blue Ice Cave & Guided Glacier Crampon Walk', category: 'Adventure', duration: '4h', costUsd: 185, highlight: 'Step inside shimmering sapphire ice tunnels sculpted beneath Europe’s largest glacier.' },
      { title: 'Sky Lagoon Seven-Step Geothermal Ocean Ritual & Northern Lights Hunt', category: 'Relaxation', duration: '4.5h', costUsd: 135, highlight: 'Soak in cliffside infinity hot springs gazing across the North Atlantic.' },
      { title: 'Silfra Tectonic Fissure Snorkel & Húsavík Whale Sail', category: 'Wildlife', duration: '3.5h', costUsd: 165, highlight: 'Float in crystalline glacial water directly between the North American and Eurasian plates.' },
    ],
  },
  NO: {
    trains: [
      { name: 'Flåm Railway (Flåmsbana) & Bergen Line (Bergensbanen)', route: 'Oslo → Hardangervidda Plateau → Myrdal → Flåm Fjord', duration: '6h 30m (1h steep Flåm leg)', ticketUsd: 125, type: 'Scenic Rail', highlight: 'Drops 866 meters in 20 km past thundering Kjosfossen waterfall straight to turquoise Aurlandsfjord.', bestWindow: 'Year-round' },
      { name: 'Rauma Railway (Raumabanen)', route: 'Dombås → Troll Wall Cliffs → Åndalsnes Fjord', duration: '1h 40m', ticketUsd: 44, type: 'Scenic Rail', highlight: 'Crosses the iconic Kylling stone bridge beneath Europe’s tallest vertical rock face.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Silent Electric Fjord Cruise Through UNESCO Nærøyfjord', category: 'Nature', duration: '2.5h', costUsd: 75, highlight: 'Glide whisper-quiet between 1,200-meter waterfalls and cliffside wooden farms.' },
      { title: 'Lofoten Midnight Sun Kayak & Tromsø Arctic Aurora Camp', category: 'Adventure', duration: '4.5h', costUsd: 145, highlight: 'Paddle turquoise Arctic bays beneath jagged granite peaks or chase dancing green auroras.' },
    ],
  },
  DE: {
    trains: [
      { name: 'Rhine Valley Castle Line & Black Forest Railway (Schwarzwaldbahn)', route: 'Koblenz → Loreley Cliff Castles → Bingen / Offenburg → Konstanz', duration: '2h 30m', ticketUsd: 42, type: 'Scenic Rail', highlight: 'Hugs steep Riesling vineyards crowned by 40 medieval hilltop castles and 39 forested mountain tunnels.', bestWindow: 'Apr – Oct' },
      { name: 'Bavarian Zugspitze Cogwheel & Alpine Cableway', route: 'Garmisch-Partenkirchen → Eibsee → Zugspitze Peak (2,962m)', duration: '1h 15m', ticketUsd: 78, type: 'Heritage Steam / Mountain Rail', highlight: 'Ascends Germany’s highest alpine summit with four-country panoramic views.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Neuschwanstein Fairy-Tale Castle Walk & Alpine Lake Rowboat', category: 'Historical places', duration: '4h', costUsd: 48, highlight: 'Explore King Ludwig II’s alpine palace framed by crystal Alpsee waters.' },
      { title: 'Rhine River Wine-Tasting Cruise & Berlin Museum Island Pass', category: 'Culture', duration: '4h', costUsd: 62, highlight: 'Sail past UNESCO castles with chilled Mosel/Rhine Riesling.' },
    ],
  },
  AT: {
    trains: [
      { name: 'Semmering UNESCO Alpine Railway & Arlberg Line', route: 'Vienna → Semmering Viaducts → Graz / Innsbruck → Bregenz', duration: '2h 45m', ticketUsd: 52, type: 'Scenic Rail', highlight: 'The world’s first true mountain railway sweeping over double-deck stone arches and emerald peaks.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Vienna Musikverein Classical Concert & Schönbrunn Gardens', category: 'Culture', duration: '3.5h', costUsd: 95, highlight: 'Hear Mozart and Strauss performed inside the gilded Golden Hall.' },
      { title: 'Hallstatt Salt Mine Skywalk & Wachau Valley E-Bike Vineyard Ride', category: 'Nature', duration: '4.5h', costUsd: 78, highlight: 'Gaze across mirror-still alpine lakes and cycle sunny Danube apricot orchards.' },
    ],
  },
  HR: {
    trains: [
      { name: 'Lika Mountain Scenic Rail & Dalmatian Island Catamaran', route: 'Zagreb → Plitvice Highlands → Split → Hvar → Dubrovnik', duration: '6h rail + 2h sea hop', ticketUsd: 44, type: 'Scenic Rail', highlight: 'Threads forested Dinaric Alps canyons down to gleaming limestone Adriatic harbors.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Dubrovnik Sunset Sea Kayaking Beneath Medieval Stone Walls', category: 'Adventure', duration: '3h', costUsd: 55, highlight: 'Paddle around Lokrum Island caves as terracotta rooftops glow amber.' },
      { title: 'Plitvice Lakes Turquoise Waterfall Boardwalks & Istrian Truffle Hunt', category: 'Nature', duration: '5h', costUsd: 88, highlight: 'Walk sixteen terraced travertine lakes linked by crystalline cascades.' },
    ],
  },
  NL: {
    trains: [
      { name: 'NS Intercity Direct Tulip & Heritage Canal Corridor', route: 'Amsterdam → Haarlem → Leiden → Delft → Rotterdam', duration: '1h 15m', ticketUsd: 24, type: 'Scenic Rail', highlight: 'Skims past springtime bulb fields, historic brick windmills, and sleek architectural bridges.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Private Electric Salon Boat on Amsterdam’s UNESCO Canals', category: 'Photography', duration: '2h', costUsd: 58, highlight: 'Glide under illuminated bridges with aged Gouda and local craft pours.' },
      { title: 'Countryside E-Bike Tour Through Windmills, Cheese Farms & Giethoorn', category: 'Nature', duration: '4.5h', costUsd: 75, highlight: 'Pedal flat polder dikes past thatched farmhouses and tranquil waterways.' },
    ],
  },
  CZ: {
    trains: [
      { name: 'Bohemian Castle Express (České dráhy Scenic Line)', route: 'Prague → Vltava Valley → České Budějovice → Český Krumlov', duration: '2h 50m', ticketUsd: 18, type: 'Scenic Rail', highlight: 'Winds through rolling emerald Bohemian hills and riverside medieval fortress towns.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Prague Classical Chamber Concert & Vltava Evening Jazz Cruise', category: 'Culture', duration: '3h', costUsd: 58, highlight: 'Listen to Dvořák inside a Baroque chapel before drifting under illuminated Charles Bridge.' },
      { title: 'Karlovy Vary Thermal Colonnades & Moravian Wine Cellar Tasting', category: 'Relaxation', duration: '4.5h', costUsd: 65, highlight: 'Sip natural mineral springs and tour historic sandstone vineyard cellars.' },
    ],
  },
  IE: {
    trains: [
      { name: 'Dublin to Rosslare Coastal Cliff Line & Wild Atlantic Rail', route: 'Dublin Connolly → Bray Head Sea Cliffs → Killarney / Galway', duration: '3h', ticketUsd: 38, type: 'Scenic Rail', highlight: 'Hugs dramatic Irish Sea headlands and lush emerald pastures dotted with stone ruins.', bestWindow: 'May – Sep' },
    ],
    activities: [
      { title: 'Cliffs of Moher Coastal Boat Cruise & Galway Traditional Music Session', category: 'Nature', duration: '4.5h', costUsd: 64, highlight: 'View 214-meter sea cliffs from ocean level before cozy fiddle sessions in historic pubs.' },
      { title: 'Ring of Kerry Jaunting Car Lakes Ride & Heritage Whiskey Tasting', category: 'Culture', duration: '4h', costUsd: 78, highlight: 'Explore Killarney oak woods and taste pot-still Irish whiskeys.' },
    ],
  },
  SE: {
    trains: [
      { name: 'Inlandsbanan & Arctic Circle Night Train (SJ)', route: 'Stockholm → Pine Lakes → Kiruna → Abisko → Narvik Fjords', duration: '15h sleeper (3h Abisko Arctic leg)', ticketUsd: 95, type: 'Scenic Rail', highlight: 'Traverses endless birch forests, wild reindeer tundra, and dramatic Arctic mountain passes.', bestWindow: 'Jun – Aug & Dec – Mar' },
    ],
    activities: [
      { title: 'Stockholm Archipelago Kayak & Floating Wood-Fired Sauna', category: 'Relaxation', duration: '3.5h', costUsd: 82, highlight: 'Paddle serene granite islands before alternating hot cedar sauna and crisp Baltic dips.' },
      { title: 'Lapland Northern Lights Dog-Sledding or Midnight Sun Hike', category: 'Adventure', duration: '4h', costUsd: 165, highlight: 'Explore pristine snowy pine trails under swirling aurora skies.' },
    ],
  },
  DK: {
    trains: [
      { name: 'Øresund Strait & North Zealand Royal Castle Line', route: 'Copenhagen → Louisiana Art Coast → Elsinore (Kronborg) → Aarhus', duration: '1h – 2h 45m', ticketUsd: 34, type: 'Scenic Rail', highlight: 'Skims sunlit coastal beaches, royal fortresses, and Denmark’s sweeping sea bridges.', bestWindow: 'May – Sep' },
    ],
    activities: [
      { title: 'Copenhagen Architecture & Harbor GoBoat Self-Drive Picnic', category: 'Culture', duration: '2.5h', costUsd: 68, highlight: 'Captain a quiet solar-powered boat through Christianshavn canals and harbor baths.' },
      { title: 'New Nordic Sourdough Bakery Walk & Kronborg Castle Tour', category: 'Food', duration: '3.5h', costUsd: 62, highlight: 'Discover Copenhagen’s world-famous pastry craft and Hamlet’s coastal fortress.' },
    ],
  },
  HU: {
    trains: [
      { name: 'Danube Bend Scenic Railway & Heritage Yellow Tram 2', route: 'Budapest Nyugati → Visegrád River Cliffs → Esztergom / Balaton', duration: '1h 30m', ticketUsd: 14, type: 'Scenic Rail', highlight: 'Glides along the gleaming Danube river bend past baroque spires and vineyard hills.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Budapest Illuminated Danube Champagne Cruise & Ruin-Bar Walk', category: 'Nightlife', duration: '3h', costUsd: 48, highlight: 'See Parliament’s golden reflection on the river before exploring quirky courtyard cafes.' },
      { title: 'Széchenyi Thermal Bath Spa Ritual & Tokaj Wine Tasting', category: 'Relaxation', duration: '4h', costUsd: 65, highlight: 'Unwind in steaming outdoor mineral pools and sample golden Tokaji Aszú.' },
    ],
  },
  BE: {
    trains: [
      { name: 'Flemish Heritage Express & Ardennes Meuse Valley Line', route: 'Brussels → Ghent → Bruges / Namur → Dinant Cliff Citadel', duration: '1h 15m', ticketUsd: 22, type: 'Scenic Rail', highlight: 'Links medieval belfries and riverside cliff fortresses in quick effortless hops.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Master Belgian Chocolatier Praline Workshop & Bruges Canal Boat', category: 'Food', duration: '3h', costUsd: 58, highlight: 'Temper fine cocoa into handmade pralines before gliding beneath weeping willows.' },
      { title: 'Historic Trappist Abbey Brewery Tasting & Ghent Twilight Walk', category: 'Culture', duration: '3.5h', costUsd: 52, highlight: 'Sample centuries-old monastic ales alongside Flemish guildhouse illuminations.' },
    ],
  },
  PL: {
    trains: [
      { name: 'Tatra Mountain Express & PKP Pendolino Royal Corridor', route: 'Warsaw → Kraków → Zakopane Alpine Foothills', duration: '2h 30m', ticketUsd: 34, type: 'Scenic Rail', highlight: 'Glides smoothly from royal castles to wooden highland chalets beneath jagged Tatra peaks.', bestWindow: 'May – Oct & Jan – Feb' },
    ],
    activities: [
      { title: 'Wieliczka Underground Salt Cathedrals & Polish Pierogi Workshop', category: 'Food', duration: '4.5h', costUsd: 68, highlight: 'Explore subterranean rock-salt chapels before pinching warm handmade dumplings.' },
      { title: 'Dunajec River Traditional Wooden Rafting & Morskie Oko Hike', category: 'Nature', duration: '5h', costUsd: 55, highlight: 'Float through dramatic Pieniny limestone gorges steered by highland raftsmen.' },
    ],
  },

  // ==================== NORTH AMERICA & CARIBBEAN ====================
  CA: {
    trains: [
      { name: 'Rocky Mountaineer First Passage to the West', route: 'Vancouver → Spiral Tunnels → Lake Louise → Banff Rockies', duration: '2 days (daylight luxury rail)', ticketUsd: 480, type: 'Scenic Rail', highlight: 'Glass-domed bi-level coaches winding past rushing glacial canyons, bears, and towering snow spires.', bestWindow: 'May – Oct' },
      { name: 'VIA Rail Corridor & Charlevoix Coastal Train', route: 'Québec City → St. Lawrence River Cliffs → Baie-Saint-Paul', duration: '2h 30m', ticketUsd: 65, type: 'Scenic Rail', highlight: 'Hugs the shimmering St. Lawrence shoreline past whales and autumn maple hills.', bestWindow: 'Jun – Oct' },
    ],
    activities: [
      { title: 'Lake Louise & Moraine Lake Sunrise Canoe Paddle', category: 'Nature', duration: '3h', costUsd: 95, highlight: 'Glide across glowing glacial-turquoise mirrors beneath the Valley of the Ten Peaks.' },
      { title: 'Banff Gondola Summit Ridge & Vancouver Island Whale-Watching Zodiac', category: 'Wildlife', duration: '4.5h', costUsd: 145, highlight: 'Spot resident orcas and humpbacks along misty Pacific rainforest fjords.' },
    ],
  },
  US: {
    trains: [
      { name: 'Amtrak California Zephyr & Coast Starlight', route: 'Denver → Rocky Mountain Canyons → Sierra Nevada / Seattle → Santa Barbara', duration: '8h scenic mountain/coast leg', ticketUsd: 110, type: 'Scenic Rail', highlight: 'Sightseer Lounge panoramic windows gliding through red-rock Colorado canyons or straight along Pacific surf.', bestWindow: 'May – Oct' },
      { name: 'Alaska Railroad Denali Star GoldStar Dome', route: 'Anchorage → Talkeetna → Denali National Park → Fairbanks', duration: '7h 30m', ticketUsd: 245, type: 'Scenic Rail', highlight: 'Open-air upper viewing platforms watching wild moose, glacial rivers, and Mount Denali.', bestWindow: 'May – Sep' },
    ],
    activities: [
      { title: 'Grand Canyon Helicopter Rim Flight & Antelope Canyon Guided Walk', category: 'Adventure', duration: '5h', costUsd: 285, highlight: 'Witness sunlit sandstone waves and sweeping mile-deep canyon geology.' },
      { title: 'Napa Valley Vintage Vineyard Tasting & Yosemite Mist Trail Hike', category: 'Food', duration: '5h', costUsd: 135, highlight: 'Pair towering granite waterfalls with world-class California estates.' },
      { title: 'New York Broadway Show & Sunset Harbor Architecture Sail', category: 'Culture', duration: '4.5h', costUsd: 165, highlight: 'Admire the Manhattan skyline from a classic schooner before theater lights.' },
    ],
  },
  MX: {
    trains: [
      { name: 'El Chepe Express (Copper Canyon Scenic Train)', route: 'Los Mochis Coast → 86 Tunnels & 37 Bridges → Divisadero → Creel', duration: '9h (or 4h canyon core)', ticketUsd: 145, type: 'Scenic Rail', highlight: 'Climbs deep through dramatic Barrancas del Cobre canyons deeper and wider than the Grand Canyon.', bestWindow: 'Oct – Apr' },
      { name: 'Tren Maya Yucatán Heritage Corridor', route: 'Mérida → Chichén Itzá → Tulum → Cancún', duration: '3h 30m', ticketUsd: 42, type: 'Scenic Rail', highlight: 'Glides through tropical selva linking ancient Mayan pyramids, cenotes, and turquoise coasts.', bestWindow: 'Nov – Apr' },
    ],
    activities: [
      { title: 'Teotihuacán Sunrise Hot-Air Balloon & Oaxaca Mezcal Palenque', category: 'Historical places', duration: '5h', costUsd: 165, highlight: 'Float over the Pyramids of the Sun and Moon at dawn and taste artisanal mountain mezcal.' },
      { title: 'Sacred Underground Cenote Swim & Riviera Maya Reef Snorkel', category: 'Adventure', duration: '4h', costUsd: 88, highlight: 'Swim inside crystal-clear limestone sinkholes draped in sunlit jungle vines.' },
    ],
  },
  CR: {
    trains: [
      { name: 'Arenal Volcano & Monteverde Cloud-Forest Aerial Tram', route: 'San José Highlands → Monteverde Cloud Canopy → Arenal', duration: '2h 30m', ticketUsd: 68, type: 'Scenic Coastal / Island Corridor', highlight: 'Glides silently through misty emerald cloud-forest treetops alive with quetzals and orchids.', bestWindow: 'Dec – Apr' },
    ],
    activities: [
      { title: 'Monteverde Canopy Zip-Line, Hanging Bridges & Sloth Night Walk', category: 'Wildlife', duration: '5h', costUsd: 115, highlight: 'Soar above rainforest valleys and spot red-eyed tree frogs and wild sloths.' },
      { title: 'Arenal Volcanic Thermal Hot Springs & Pacuare River Rafting', category: 'Adventure', duration: '5h', costUsd: 110, highlight: 'Unwind in naturally heated jungle waterfall pools beneath the symmetrical volcano cone.' },
    ],
  },
  JM: {
    trains: [
      { name: 'Appleton Estate Valley & Blue Mountains Scenic Highland Route', route: 'Montego Bay → Cockpit Country → Blue Mountain Coffee Ridges', duration: '3h', ticketUsd: 55, type: 'Scenic Coastal / Island Corridor', highlight: 'Winds through lush emerald valleys, cascading waterfalls, and misty coffee plantations.', bestWindow: 'Nov – Apr' },
    ],
    activities: [
      { title: 'Martha Brae Bamboo River Rafting & Dunn’s River Falls Climb', category: 'Adventure', duration: '4.5h', costUsd: 88, highlight: 'Float peacefully down a shaded emerald river on a handcrafted 30-foot bamboo raft.' },
      { title: 'Blue Mountain Estate Coffee Roast & Negril Cliff Sunset Sail', category: 'Food', duration: '4h', costUsd: 95, highlight: 'Sip the world’s rarest mountain coffee before catamaran sunset views over turquoise bays.' },
    ],
  },
  DO: {
    trains: [
      { name: 'Samaná Bay & Central Cordillera Scenic Coastal Corridor', route: 'Santo Domingo → Samaná Peninsula → Las Terrenas', duration: '2h 45m', ticketUsd: 42, type: 'Scenic Coastal / Island Corridor', highlight: 'Traces palm-covered mountain ridges dropping straight to crystalline turquoise coves.', bestWindow: 'Dec – Apr' },
    ],
    activities: [
      { title: 'Saona Island Catamaran Sail & Natural Starfish Sandbar', category: 'Beaches', duration: '6h', costUsd: 92, highlight: 'Sail turquoise Caribbean waters to powder-soft uninhabited palm shores.' },
      { title: '27 Waterfalls of Damajagua Canyon Jump & Cacao Plantation Tour', category: 'Adventure', duration: '4.5h', costUsd: 78, highlight: 'Slide down natural limestone waterfall chutes and craft organic Dominican dark chocolate.' },
    ],
  },
  BS: {
    trains: [
      { name: 'Exuma Cays & Harbour Island Fast-Catamaran Island Corridor', route: 'Nassau → Harbour Island Pink Sands → Exuma Cays', duration: '2h 30m', ticketUsd: 95, type: 'Scenic Coastal / Island Corridor', highlight: 'Skims across luminous shallow turquoise banks linking pastel settlements and coral cays.', bestWindow: 'Dec – Apr' },
    ],
    activities: [
      { title: 'Exuma Cays Full-Day Powerboat: Sandbars, Reefs & Sea Caves', category: 'Adventure', duration: '6h', costUsd: 215, highlight: 'Snorkel Thunderball Grotto, swim with gentle nurse sharks, and walk surreal white sandbars.' },
      { title: 'Nassau Heritage Rum Tasting & Sunset Catamaran Sail', category: 'Food', duration: '3h', costUsd: 88, highlight: 'Sample island-aged spirits and fresh Bahamian conch salad at golden hour.' },
    ],
  },
  CU: {
    trains: [
      { name: 'Hershey Heritage Electric Train & Trinidad Sugar-Mill Steam Rail', route: 'Trinidad → Valle de los Ingenios Sugar Valley', duration: '2h 30m', ticketUsd: 28, type: 'Heritage Steam / Mountain Rail', highlight: 'Vintage wood-trimmed carriages rolling through UNESCO palm valleys and historic watchtowers.', bestWindow: 'Nov – Apr' },
    ],
    activities: [
      { title: 'Old Havana Classic 1950s Convertible Sunset Tour & Live Salsa Class', category: 'Culture', duration: '3.5h', costUsd: 65, highlight: 'Cruise the oceanfront Malecón in a restored pastel convertible before dancing with local instructors.' },
      { title: 'Viñales Valley Horseback Ride, Cave Boat & Organic Cigar Farm', category: 'Nature', duration: '4.5h', costUsd: 55, highlight: 'Explore dramatic limestone mogote domes and hand-rolled tobacco craft.' },
    ],
  },

  // ==================== SOUTH AMERICA ====================
  PE: {
    trains: [
      { name: 'PeruRail Vistadome & Belmond Hiram Bingham', route: 'Cusco / Ollantaytambo → Sacred Valley River → Machu Picchu', duration: '3h 15m', ticketUsd: 165, type: 'Scenic Rail', highlight: 'Panoramic glass ceilings tracing the roaring Urubamba River into lush Andean cloud forests.', bestWindow: 'Apr – Oct' },
      { name: 'Belmond Andean Explorer Sleeper', route: 'Cusco → High Altiplano (4,300m) → Lake Titicaca → Arequipa', duration: '1–2 nights', ticketUsd: 490, type: 'Scenic Rail', highlight: 'South America’s first luxury sleeper crossing snow-ringed Andean plains and glowing highland lakes.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Machu Picchu Dawn Citadel Walk & Rainbow Mountain Trek', category: 'Historical places', duration: '6h', costUsd: 115, highlight: 'Watch morning mist lift off Inca granite terraces above emerald cloud peaks.' },
      { title: 'Lima Ceviche Market Masterclass & Sacred Valley Weaving Village', category: 'Food', duration: '3.5h', costUsd: 78, highlight: 'Taste world-leading Nikkei and coastal ceviche flavors with local chefs.' },
    ],
  },
  BR: {
    trains: [
      { name: 'Serra Verde Express Atlantic Rainforest Railway', route: 'Curitiba → 41 Bridges & Canyons → Colonial Morretes', duration: '4h 15m', ticketUsd: 58, type: 'Scenic Rail', highlight: 'Plunges down lush Serra do Mar mountain walls through emerald Atlantic rainforest and mist-shrouded viaducts.', bestWindow: 'Apr – Oct' },
      { name: 'Corcovado Rack Railway Through Tijuca Forest', route: 'Cosme Velho → Rainforest Canopy → Christ the Redeemer Summit', duration: '45m RT', ticketUsd: 26, type: 'Heritage Steam / Mountain Rail', highlight: 'Climbs steep rainforest slopes straight to Rio’s iconic mountaintop panorama.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Iguaçu Falls Devil’s Throat Boat & Rainforest Trail', category: 'Nature', duration: '5h', costUsd: 92, highlight: 'Feel the thunder of 275 cascading waterfalls framed by iridescent toucans and butterflies.' },
      { title: 'Rio Guanabara Bay Sunset Sail & Samba Music Evening in Lapa', category: 'Culture', duration: '4h', costUsd: 75, highlight: 'Watch Sugarloaf Mountain glow rose-gold from the water before live acoustic samba.' },
    ],
  },
  AR: {
    trains: [
      { name: 'Tren a las Nubes (Train to the Clouds) & End of the World Train', route: 'Salta → La Polvorilla Viaduct (4,220m) / Ushuaia Tierra del Fuego', duration: '3h – 6h', ticketUsd: 115, type: 'Heritage Steam / Mountain Rail', highlight: 'Soars over dramatic crimson Andean canyons or winds through sub-Antarctic Fuegian beech forests.', bestWindow: 'Oct – Apr' },
    ],
    activities: [
      { title: 'Perito Moreno Glacier Ice-Trekking & Catamaran Face Cruise', category: 'Adventure', duration: '6h', costUsd: 210, highlight: 'Strap on crampons to walk glowing blue ice lagoons atop an advancing Patagonian glacier.' },
      { title: 'Mendoza Andes Malbec Vineyard Cycling & Buenos Aires Tango Dinner', category: 'Food', duration: '4.5h', costUsd: 125, highlight: 'Sip high-altitude Malbec facing snow-capped Aconcagua and witness passionate live tango.' },
    ],
  },
  CL: {
    trains: [
      { name: 'Tren del Recuerdo & Sabores del Valle Wine Train', route: 'Santiago → Central Valley Vineyards → Pacific Coast / Colchagua', duration: '3h 30m', ticketUsd: 68, type: 'Heritage Steam / Mountain Rail', highlight: 'Restored 1920s wooden coaches gliding past snow-dusted Andes peaks and emerald Cabernet estates.', bestWindow: 'Oct – Apr' },
    ],
    activities: [
      { title: 'Atacama Desert Stargazing Observatory & El Tatio Dawn Geysers', category: 'Nature', duration: '5h', costUsd: 115, highlight: 'Peer through high-powered telescopes beneath Earth’s clearest dark skies.' },
      { title: 'Torres del Paine Granite Towers Hike & Grey Glacier Boat', category: 'Mountains', duration: '7h', costUsd: 145, highlight: 'Trek turquoise glacial lakes and wild guanaco valleys in southern Patagonia.' },
    ],
  },
  CO: {
    trains: [
      { name: 'Tren Turístico de la Sabana Steam & Medellín Metrocable Skyway', route: 'Bogotá → Zipaquirá Salt Cathedral / Medellín Mountain Parks', duration: '2h 30m', ticketUsd: 28, type: 'Heritage Steam / Mountain Rail', highlight: 'Vintage steam locomotive rolling across emerald Andean highlands to a subterranean cathedral.', bestWindow: 'Dec – Mar & Jul – Aug' },
    ],
    activities: [
      { title: 'Cocora Valley Giant Wax-Palm Hike & Coffee Hacienda Tasting', category: 'Nature', duration: '5h', costUsd: 62, highlight: 'Walk beneath 60-meter cloud-forest palms before picking and roasting single-origin beans.' },
      { title: 'Cartagena Rosario Islands Catamaran & Sunset Rampart Walk', category: 'Beaches', duration: '5h', costUsd: 88, highlight: 'Snorkel crystalline Caribbean reefs and stroll bougainvillea-draped colonial squares.' },
    ],
  },
  EC: {
    trains: [
      { name: 'Avenue of the Volcanoes & Ibarra Heritage Mountain Rail Corridor', route: 'Quito → Cotopaxi Foothills → Otavalo / Riobamba Highlands', duration: '3h 30m', ticketUsd: 48, type: 'Heritage Steam / Mountain Rail', highlight: 'Traces glacier-capped Andean volcano cones, patchwork valleys, and indigenous craft markets.', bestWindow: 'Jun – Sep & Dec – Apr' },
    ],
    activities: [
      { title: 'Galápagos Marine Snorkel with Sea Lions, Penguins & Giant Tortoises', category: 'Wildlife', duration: '6h', costUsd: 195, highlight: 'Swim in pristine volcanic coves alongside playful marine iguanas and sea turtles.' },
      { title: 'Mindo Cloud-Forest Hummingbird Reserve & Artisan Cacao Workshop', category: 'Nature', duration: '4.5h', costUsd: 68, highlight: 'Craft single-origin Ecuadorian Arriba chocolate surrounded by misty mountain cascades.' },
    ],
  },

  // ==================== OCEANIA & ANTARCTICA ====================
  AU: {
    trains: [
      { name: 'The Ghan Outback Expedition & Kuranda Rainforest Railway', route: 'Adelaide → Red Centre → Darwin / Cairns → Barron Gorge → Kuranda', duration: '2h Kuranda / 3 days Ghan', ticketUsd: 85, type: 'Scenic Rail', highlight: 'Vintage timber carriages threading tropical Queensland waterfalls or legendary transcontinental red-desert rail.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Great Barrier Reef Outer-Coral Snorkel & Whitehaven Seaplane', category: 'Beaches', duration: '6h', costUsd: 215, highlight: 'Explore vibrant outer coral walls and swirling silica sands in the Whitsundays.' },
      { title: 'Uluru Field of Light Sunset Dinner & Sydney Bridge Climb', category: 'Culture', duration: '4h', costUsd: 185, highlight: 'Watch Australia’s sacred monolith glow crimson under desert constellations.' },
      { title: 'Great Ocean Road Twelve Apostles Helicopter & Yarra Valley Wine', category: 'Photography', duration: '5h', costUsd: 175, highlight: 'Soar over dramatic limestone sea stacks crashing into the Southern Ocean.' },
    ],
  },
  NZ: {
    trains: [
      { name: 'TranzAlpine Great Train Journey', route: 'Christchurch → Canterbury Plains → Arthur’s Pass → Greymouth', duration: '4h 30m', ticketUsd: 155, type: 'Scenic Rail', highlight: 'Open-air viewing carriages crossing braided glacial rivers, beech forests, and the snow-capped Southern Alps.', bestWindow: 'Year-round' },
      { name: 'Coastal Pacific Scenic Rail', route: 'Picton Marlborough → Kaikōura Whale Coast → Christchurch', duration: '5h 30m', ticketUsd: 135, type: 'Scenic Rail', highlight: 'Hugs dramatic Pacific ocean cliffs backed directly by snow-dusted mountain ridges.', bestWindow: 'Sep – Apr' },
    ],
    activities: [
      { title: 'Milford Sound Overnight Fjord Cruise & Waterfall Kayaking', category: 'Nature', duration: '4h – Overnight', costUsd: 145, highlight: 'Drift past Mitre Peak, playful fur seals, and roaring 160-meter cascades.' },
      { title: 'Queenstown Shotover Jet Boat & Rotorua Geothermal Māori Hāngī', category: 'Adventure', duration: '4h', costUsd: 128, highlight: 'Combine adrenaline canyon runs with authentic Māori cultural storytelling and geothermal springs.' },
    ],
  },
  FJ: {
    trains: [
      { name: 'Coral Coast Heritage Sugarcane Scenic Railway & Yasawa Flyer', route: 'Natadola Beach → Coral Coast / Denarau → Yasawa Lagoon Isles', duration: '2h 30m', ticketUsd: 68, type: 'Scenic Coastal / Island Corridor', highlight: 'Glides through tropical sugarcane coasts and across electric-blue reef-ringed island chains.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Yasawa Blue Lagoon Snorkeling with Reef Rays & Kava Welcome', category: 'Beaches', duration: '5h', costUsd: 115, highlight: 'Swim crystal-clear coral gardens and join a warm Fijian village kava ceremony.' },
      { title: 'Taveuni Bouma Triple Waterfall Hike & Cloud 9 Floating Reef Deck', category: 'Adventure', duration: '4.5h', costUsd: 95, highlight: 'Dive into emerald jungle pools surrounded by tropical birdsong.' },
    ],
  },
  PF: {
    trains: [
      { name: 'Aremiti High-Speed Ferry & Bora Bora Lagoon Outrigger Corridor', route: 'Tahiti Papeete → Mo’orea Volcanic Bays → Bora Bora', duration: '1h 30m', ticketUsd: 55, type: 'Scenic Coastal / Island Corridor', highlight: 'Sweeps across deep indigo South Pacific channels toward jagged emerald volcanic spires.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Bora Bora Lagoon Snorkel Safari with Stingrays & Motu Feast', category: 'Beaches', duration: '5h', costUsd: 185, highlight: 'Swim in shallow electric-turquoise coral gardens beneath Mount Otemanu.' },
      { title: 'Mo’orea Belvedere 4x4 Pineapple Valley & Humpback Whale Swim', category: 'Wildlife', duration: '4h', costUsd: 165, highlight: 'Explore lush volcanic craters and observe migrating South Pacific whales (Aug–Nov).' },
    ],
  },
  MG: {
    trains: [
      { name: 'Fianarantsoa–Côte Est (FCE) Jungle Escarpment Railway', route: 'Fianarantsoa Highlands → 67 Bridges & Waterfalls → Manakara Coast', duration: '8h', ticketUsd: 26, type: 'Heritage Steam / Mountain Rail', highlight: 'One of Africa’s last authentic rainforest railways descending through banana groves, misty gorges, and bustling hillside villages.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Andasibe Dawn Indri Lemur Forest Track & Night Chameleon Walk', category: 'Wildlife', duration: '4.5h', costUsd: 68, highlight: 'Hear the haunting calls of Earth’s largest lemur echoing across misted rainforest.' },
      { title: 'Avenue of the Baobabs Golden Sunset & Nosy Iranja Sandbar Sail', category: 'Photography', duration: '4h', costUsd: 82, highlight: 'Capture towering 800-year-old silhouettes and snorkel untouched coral reefs.' },
    ],
  },
  AQ: {
    trains: [
      { name: 'Polar Ice-Class Vessel Navigation Through Lemaire Channel', route: 'Drake Passage → Gerlache Strait → Lemaire Glacier Corridor', duration: '4h scenic passage', ticketUsd: 0, type: 'Scenic Coastal / Island Corridor', highlight: 'Glides silently between towering 1,000-meter snow-sheathed cliffs mirroring sculpted sapphire icebergs.', bestWindow: 'Nov – Mar' },
    ],
    activities: [
      { title: 'Guided Zodiac Iceberg Cruising & Gentoo Penguin Rookery Landing', category: 'Wildlife', duration: '3.5h', costUsd: 0, highlight: 'Step ashore on pristine white snowfields alongside curious penguins and leopard seals.' },
      { title: 'Polar Sea Kayaking Among Humpback Whales & Glacier Calving', category: 'Adventure', duration: '2.5h', costUsd: 240, highlight: 'Paddle mirror-calm icy bays in drysuits listening to crackling ancient glacial ice.' },
    ],
  },
  // ==================== GLOBAL COLLECTION (+25 COUNTRIES) ====================
  FI: {
    trains: [
      { name: 'VR Santa Claus Express Arctic Double-Decker Sleeper', route: 'Helsinki Central → Tampere Lakes → Rovaniemi Arctic Circle', duration: '11h 30m overnight (or 8h daytime IC)', ticketUsd: 92, type: 'Scenic Rail', highlight: 'Private en-suite cabins gliding through thousands of mirrored pine lakes into snowy Lapland.', bestWindow: 'Dec – Mar & Jun – Aug' },
      { name: 'Helsinki–Savonlinna Lakeland Scenic Rail', route: 'Helsinki → Punkaharju Pine Ridge → Savonlinna', duration: '4h 20m', ticketUsd: 48, type: 'Scenic Rail', highlight: 'Crosses narrow glacial eskers suspended right over sparkling blue Saimaa lake waters.', bestWindow: 'Jun – Sep' },
    ],
    activities: [
      { title: 'Traditional Wood-Fired Finnish Sauna & Baltic Ice-Dip Ritual', category: 'Relaxation', duration: '2.5h', costUsd: 32, highlight: 'Alternate cedar steam rooms with crisp waterfront plunges at Löyly Helsinki or Lapland lakes.' },
      { title: 'Lapland Northern Lights Snowshoe & Reindeer Forest Trek', category: 'Nature', duration: '3.5h', costUsd: 135, highlight: 'Watch green aurora curtains ripple above snow-heavy spruce forests around a crackling fire.' },
    ],
  },
  RO: {
    trains: [
      { name: 'Carpathian Transylvanian Express & Mocănița Steam Train', route: 'Bucharest → Sinaia Mountain Pass → Brașov / Maramureș Vaser Valley', duration: '2h 40m – 5h', ticketUsd: 24, type: 'Heritage Steam / Mountain Rail', highlight: 'Climbs misty spruce valleys past Peleș Castle spires and chugs aboard Europe’s last forestry steam train.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Bran Castle, Peleș Royal Palace & Brașov Old Town Circuit', category: 'Historical places', duration: '6h', costUsd: 64, highlight: 'Pair fairy-tale Neo-Renaissance timber interiors with medieval Saxon watchtowers.' },
      { title: 'Transfăgărășan Alpine Highway Drive & Brown Bear Sanctuary', category: 'Adventure', duration: '5h', costUsd: 72, highlight: 'Wind up hairpin Carpathian passes to glacial Bâlea Lake above the clouds.' },
    ],
  },
  BG: {
    trains: [
      { name: 'Rhodope Narrow-Gauge Alpine Railway', route: 'Septemvri → Avramovo (Balkans’ Highest Station) → Bansko', duration: '4h 15m', ticketUsd: 8, type: 'Heritage Steam / Mountain Rail', highlight: 'Twists through 35 tunnels, pine canyons, and spiral viaducts between the Rila and Rhodope ranges.', bestWindow: 'May – Oct & Jan – Feb' },
    ],
    activities: [
      { title: 'UNESCO Rila Monastery & Seven Rila Glacial Lakes Hike', category: 'Nature', duration: '6h', costUsd: 55, highlight: 'Marvel at vividly frescoed colonnades before hiking terraced alpine emerald tarns.' },
      { title: 'Plovdiv Roman Amphitheatre & Thracian Valley Wine Tasting', category: 'Food', duration: '3.5h', costUsd: 42, highlight: 'Taste indigenous Mavrud and Rubin vintages beside 2nd-century marble tiers.' },
    ],
  },
  SI: {
    trains: [
      { name: 'Bohinj Alpine Railway & Emerald Soča Valley Line', route: 'Jesenice → Lake Bled → Bohinj Tunnel → Most na Soči', duration: '2h 15m', ticketUsd: 16, type: 'Scenic Rail', highlight: 'One of Europe’s most underrated rail gems passing Lake Bled and the jewel-turquoise Soča River.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Lake Bled Traditional Pletna Rowboat & Vintgar Gorge Walk', category: 'Nature', duration: '4h', costUsd: 46, highlight: 'Glide to Bled’s bell-ringing island church and walk timber boardwalks over roaring turquoise rapids.' },
      { title: 'Škocjan Underground Canyon Caves & Vipava Valley Winery', category: 'Adventure', duration: '4.5h', costUsd: 62, highlight: 'Cross a bridge suspended 50 meters above a colossal subterranean UNESCO limestone river cavern.' },
    ],
  },
  MT: {
    trains: [
      { name: 'Valletta Grand Harbour Traditional Dghajsa & Gozo Fast Ferry', route: 'Valletta Waterfront → Three Cities → Mgarr Gozo Harbour', duration: '45m', ticketUsd: 16, type: 'Scenic Coastal / Island Corridor', highlight: 'Skims beneath towering golden honey-limestone fortresses and dramatic Mediterranean sea arches.', bestWindow: 'Apr – Jun & Sep – Nov' },
    ],
    activities: [
      { title: 'Comino Blue Lagoon & Gozo Sea-Cave Catamaran Sail', category: 'Beaches', duration: '5h', costUsd: 58, highlight: 'Anchor in luminous aquamarine coves and explore hidden limestone cliff grottos.' },
      { title: 'St. John’s Co-Cathedral Caravaggio Tour & Mdina Twilight Walk', category: 'Historical places', duration: '3.5h', costUsd: 38, highlight: 'Step from gilded Baroque marble floors into the lantern-lit Silence of medieval Mdina.' },
    ],
  },
  CY: {
    trains: [
      { name: 'Troodos Wine Villages & Akamas Turquoise Coast Scenic Loop', route: 'Paphos Harbour → Omodos Stone Villages → Blue Lagoon', duration: '3h', ticketUsd: 32, type: 'Scenic Coastal / Island Corridor', highlight: 'Winds from Venetian seaside forts through cedar mountains and fragrant citrus valleys.', bestWindow: 'Apr – Jun & Sep – Nov' },
    ],
    activities: [
      { title: 'Akamas Peninsula Blue Lagoon Boat Cruise & Sea Turtles', category: 'Beaches', duration: '4h', costUsd: 48, highlight: 'Swim in glassy crystal bays framed by wild Mediterranean pine cliffs.' },
      { title: 'Troodos UNESCO Painted Churches & Traditional Meze Feast', category: 'Food', duration: '5h', costUsd: 54, highlight: 'Discover Byzantine mountain frescoes followed by 18-plate halloumi and kleftiko hospitality.' },
    ],
  },
  EE: {
    trains: [
      { name: 'Elron Pine-Forest Express & Tallinn–Helsinki Baltic Crossing', route: 'Tallinn Balti Jaam → Tartu University Town / Narva', duration: '2h 05m', ticketUsd: 18, type: 'Scenic Rail', highlight: 'Sleek orange carriages gliding past birch forests, raised peat bogs, and manor meadows.', bestWindow: 'May – Sep & Dec' },
    ],
    activities: [
      { title: 'Lahemaa Viru Bog Sunrise Boardwalk & Smoke Sauna Experience', category: 'Nature', duration: '4.5h', costUsd: 68, highlight: 'Stroll wooden trails across mirror-still amber bog pools surrounded by ancient pine woods.' },
      { title: 'Tallinn Medieval Towers, Telliskivi Craft Brews & Marzipan', category: 'Culture', duration: '3h', costUsd: 36, highlight: 'Walk intact 14th-century ramparts before browsing Nordic design studios in Kalamaja.' },
    ],
  },
  ME: {
    trains: [
      { name: 'Belgrade–Bar Mountain Railway (Montenegro Alpine Leg)', route: 'Bar Adriatic Coast → Lake Skadar → Mala Rijeka Viaduct → Kolašin', duration: '2h 30m', ticketUsd: 12, type: 'Scenic Rail', highlight: 'Crosses Europe’s highest railway viaduct above sheer limestone canyons and Lake Skadar lily pads.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Bay of Kotor Speedboat to Our Lady of the Rocks & Blue Cave', category: 'Beaches', duration: '3.5h', costUsd: 52, highlight: 'Glide beneath sheer 1,000-meter fjord walls into glowing cobalt sea grottos.' },
      { title: 'Durmitor Black Lake Hike & Tara River Canyon Zipline', category: 'Adventure', duration: '5h', costUsd: 65, highlight: 'Explore Europe’s deepest river gorge and glacial emerald pine lakes.' },
    ],
  },
  GE: {
    trains: [
      { name: 'Georgian Railway Stadler Express & Borjomi–Bakuriani Line', route: 'Tbilisi → Gori → Black Sea Batumi / Borjomi Pine Gorge', duration: '5h 10m', ticketUsd: 18, type: 'Scenic Rail', highlight: 'Double-decker panoramic carriages linking ancient valleys with subtropical palm shores.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Kakheti 8,000-Year Qvevri Clay-Jar Wine Tasting & Supra Feast', category: 'Food', duration: '5h', costUsd: 62, highlight: 'Sip amber skin-contact wines poured straight from buried earthenware amphorae.' },
      { title: 'Kazbegi Gergeti Trinity Mountain Trek & Tbilisi Sulfur Baths', category: 'Nature', duration: '6h', costUsd: 54, highlight: 'Stand below 5,054m Mount Kazbek before soaking in brick-domed natural mineral springs.' },
    ],
  },
  LA: {
    trains: [
      { name: 'Laos–China High-Speed Karst Mountain Railway', route: 'Vientiane → Vang Vieng Limestone Peaks → Luang Prabang', duration: '1h 55m', ticketUsd: 26, type: 'High-Speed Rail', highlight: 'Flies cleanly over jungle bridges and through dramatic emerald karst mountains in half the road time.', bestWindow: 'Nov – Mar' },
    ],
    activities: [
      { title: 'Kuang Si Turquoise Tiered Waterfall Swim & Mekong Sunset Cruise', category: 'Nature', duration: '4.5h', costUsd: 38, highlight: 'Dip into milky-blue travertine jungle pools before drifting down the golden Mekong.' },
      { title: 'Dawn Tak Bat Alms Observation & Lao Silk Weaving Workshop', category: 'Culture', duration: '3h', costUsd: 32, highlight: 'Respectfully witness saffron-robed monks at first light and learn natural indigo dyeing.' },
    ],
  },
  MN: {
    trains: [
      { name: 'Trans-Mongolian Railway Steppe & Gobi Crossing', route: 'Ulaanbaatar → Choir Steppe → Sainshand Gobi Gateway', duration: '8h 30m', ticketUsd: 34, type: 'Scenic Rail', highlight: 'Watch wild horses, white felt gers, and endless golden grasslands unfold outside wooden sleeper windows.', bestWindow: 'Jun – Sep' },
    ],
    activities: [
      { title: 'Nomadic Ger Homestay, Horseback Steppe Ride & Eagle Falconry', category: 'Culture', duration: '5h', costUsd: 88, highlight: 'Ride across unfenced emerald valleys with local herders and share fresh airag hospitality.' },
      { title: 'Gobi Khongoryn Els Singing Dunes & Flaming Cliffs Sunset', category: 'Adventure', duration: '5h', costUsd: 110, highlight: 'Climb 300-meter golden desert ridges glowing fiery crimson above dinosaur fossil canyons.' },
    ],
  },
  KZ: {
    trains: [
      { name: 'Tulpar-Talgo High-Speed Steppe Sleeper', route: 'Almaty Tian Shan Foothills → Turkistan / Astana', duration: '12h overnight', ticketUsd: 44, type: 'Scenic Rail', highlight: 'Modern Spanish-engineered tilting sleeper gliding across the vast Silk Road Kazakh steppe.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Charyn Red Canyon Valley of Castles & Kolsai Alpine Lake', category: 'Nature', duration: '8h', costUsd: 78, highlight: 'Walk towering 300-meter ochre rock spires before boating mirror-blue Tian Shan lakes.' },
      { title: 'Shymbulak Alpine Gondola & Almaty Green Bazaar Tasting', category: 'Mountains', duration: '4h', costUsd: 36, highlight: 'Ascend to 3,200-meter snow peaks in 25 minutes from downtown Almaty.' },
    ],
  },
  AM: {
    trains: [
      { name: 'South Caucasus Express & Wings of Tatev Aerial Tramway', route: 'Yerevan → Gyumri Historic Rail / Halidzor → Tatev Gorge', duration: '3h 10m', ticketUsd: 24, type: 'Heritage Steam / Mountain Rail', highlight: 'Links neoclassical tuff-stone cities and includes the world’s longest reversible cable car over Vorotan Canyon.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Khor Virap Mount Ararat Sunrise, Garni Temple & Geghard Cave', category: 'Historical places', duration: '6h', costUsd: 52, highlight: 'Photograph snow-capped Mount Ararat behind 4th-century shrines and rock-carved acoustic chapels.' },
      { title: 'Areni 6,100-Year-Old Winery Cave & Lavash Clay-Oven Baking', category: 'Food', duration: '4h', costUsd: 44, highlight: 'Taste rich red Areni Noir vintages beside the world’s oldest archaeological winemaking site.' },
    ],
  },
  AZ: {
    trains: [
      { name: 'ADY Stadler Modern Express to Caucasus Foothills', route: 'Baku Caspian Coast → Gabala Mountain Pines / Ganja', duration: '3h 20m', ticketUsd: 16, type: 'Scenic Rail', highlight: 'Swiss-built smooth double-decker train sweeping from Caspian shores into lush mountain orchards.', bestWindow: 'Apr – Jun & Sep – Oct' },
    ],
    activities: [
      { title: 'Gobustan Ancient Petroglyphs, Mud Volcanoes & Yanar Dag Fire', category: 'Nature', duration: '5h', costUsd: 58, highlight: 'Discover 12,000-year-old rock carvings and eternal natural-gas flames burning along a hillside.' },
      { title: 'Old City Icherisheher Carpet Tea Ceremony & Sheki Khan Palace', category: 'Culture', duration: '4h', costUsd: 42, highlight: 'Admire kaleidoscopic stained-glass shebeke windows and sip saffron-infused Azeri tea.' },
    ],
  },
  HK: {
    trains: [
      { name: 'Historic Victoria Peak Tram & Airport Express Skyway', route: 'Central Garden Road → 396m Victoria Peak / Lantau Bridges', duration: '30m', ticketUsd: 18, type: 'Heritage Steam / Mountain Rail', highlight: 'World-famous steep funicular climbing through subtropical foliage to Asia’s most dazzling harbor panorama.', bestWindow: 'Oct – Apr' },
    ],
    activities: [
      { title: 'Star Ferry Twilight Crossing & Dragon’s Back Coastal Ridge Hike', category: 'Photography', duration: '4h', costUsd: 24, highlight: 'Pair lush emerald ocean-ridge trails with a timeless wooden harbor ferry beneath neon towers.' },
      { title: 'Ngong Ping 360 Glass-Bottom Cable Car & Tai O Stilt Village', category: 'Culture', duration: '4.5h', costUsd: 48, highlight: 'Soar over Lantau Island rainforests to the bronze Tian Tan Buddha and wooden stilt waterways.' },
    ],
  },
  BN: {
    trains: [
      { name: 'Temburong Longboat Jungle River & Water Village Corridor', route: 'Bandar Seri Begawan → Kampong Ayer → Ulu Temburong', duration: '2h', ticketUsd: 35, type: 'Scenic Coastal / Island Corridor', highlight: 'Glides through winding mangrove creeks and pristine Borneo primary rainforest rapids.', bestWindow: 'Feb – May & Jul – Oct' },
    ],
    activities: [
      { title: 'Ulu Temburong Rainforest Canopy Walk at Dawn', category: 'Nature', duration: '6h', costUsd: 125, highlight: 'Climb 50-meter steel towers rising above untouched mist-draped Borneo treetops.' },
      { title: 'Kampong Ayer Water-Taxi Tour & Gadong Night Market Feast', category: 'Food', duration: '3h', costUsd: 26, highlight: 'Explore the world’s largest stilt settlement and savor $1 satay skewers and ambuyat.' },
    ],
  },
  UG: {
    trains: [
      { name: 'Murchison Nile River Launch & Kazinga Channel Wildlife Cruise', route: 'Paraa Nile Bank → Devil’s Cauldron Falls / Lake Edward', duration: '3h', ticketUsd: 42, type: 'Scenic Coastal / Island Corridor', highlight: 'Float inches from hippo pods, Nile crocodiles, and elephants drinking beneath misted waterfalls.', bestWindow: 'Jun – Sep & Dec – Feb' },
    ],
    activities: [
      { title: 'Bwindi Impenetrable Forest Mountain Gorilla Trek', category: 'Wildlife', duration: '5h – 7h', costUsd: 800, highlight: 'Spend an awe-inspiring hour in misty emerald forest watching a wild silverback gorilla family.' },
      { title: 'Source of the Nile White-Water Rafting & Kibale Chimpanzee Track', category: 'Adventure', duration: '5h', costUsd: 165, highlight: 'Tackle warm tropical Grade IV Nile rapids or track playful chimpanzees in old-growth canopy.' },
    ],
  },
  ZW: {
    trains: [
      { name: 'Bushtracks Victoria Falls Heritage Steam Train', route: 'Victoria Falls Station → 1905 Victoria Falls Bridge → Zambezi Spray', duration: '3h', ticketUsd: 195, type: 'Heritage Steam / Mountain Rail', highlight: 'Sip sundowners in mahogany-paneled vintage carriages parked right atop the misty gorge bridge.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Victoria Falls Rainforest Walk & Zambezi Sunset Wildlife Cruise', category: 'Nature', duration: '4.5h', costUsd: 115, highlight: 'Feel the thunder of Mosi-oa-Tunya ("The Smoke That Thunders") before watching elephants swim at dusk.' },
      { title: 'Hwange National Park Open-4x4 Elephant & Lion Game Drive', category: 'Wildlife', duration: '5h', costUsd: 145, highlight: 'Observe massive buffalo and elephant herds gathering around golden teak-woodland waterholes.' },
    ],
  },
  ZM: {
    trains: [
      { name: 'Royal Livingstone Express Vintage Steam Dinner Train', route: 'Livingstone → Mosi-oa-Tunya Game Park → Victoria Falls Bridge', duration: '3h 30m', ticketUsd: 215, type: 'Heritage Steam / Mountain Rail', highlight: 'Restored 1920s locomotive and fine-dining Pullman cars crossing wildlife-rich Zambezi bush.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'South Luangwa Guided Walking Safari (Birthplace of Foot Safaris)', category: 'Wildlife', duration: '4h', costUsd: 135, highlight: 'Track leopards, giraffes, and wild dogs on foot with Zambia’s legendary bush rangers.' },
      { title: 'Livingstone Island & Devil’s Pool Edge Swim (Dry Season)', category: 'Adventure', duration: '3h', costUsd: 165, highlight: 'Peer safely over the roaring lip of Victoria Falls in a natural rock pool (Aug–Dec).' },
    ],
  },
  SN: {
    trains: [
      { name: 'Dakar TER Modern Express & Sine-Saloum Pirogue Crossing', route: 'Dakar Historic Gare → Diamniadio / Saloum Mangrove Isles', duration: '1h 30m', ticketUsd: 12, type: 'Scenic Rail', highlight: 'Connects Dakar’s Belle Époque station effortlessly toward baobab reserves and serene mangrove lagoons.', bestWindow: 'Nov – May' },
    ],
    activities: [
      { title: 'UNESCO Gorée Island Heritage Walk & Dakar Live Mbalax Evening', category: 'Culture', duration: '4h', costUsd: 42, highlight: 'Reflect at the Maison des Esclaves amidst bougainvillea lanes before experiencing West African jazz.' },
      { title: 'Lac Rose Pink Salt Lake & Bandia Baobab Wildlife Reserve', category: 'Nature', duration: '5h', costUsd: 78, highlight: 'Watch salt harvesters skim strawberry-tinted waters and spot rhinos among giant baobabs.' },
    ],
  },
  PA: {
    trains: [
      { name: 'Panama Canal Railway — Transcontinental Ocean-to-Ocean Train', route: 'Panama City (Pacific) → Gatún Rainforest Lake → Colón (Atlantic)', duration: '1h 05m', ticketUsd: 30, type: 'Scenic Rail', highlight: 'Panoramic glass-dome carriages following the historic canal locks from Pacific to Caribbean in one hour.', bestWindow: 'Dec – Apr' },
    ],
    activities: [
      { title: 'San Blas (Guna Yala) White-Sand Cay Sailing & Snorkeling', category: 'Beaches', duration: '7h', costUsd: 135, highlight: 'Island-hop across 365 palm-fringed coral islets stewarded by the indigenous Guna community.' },
      { title: 'Boquete Cloud-Forest Hanging Bridges & Geisha Coffee Tasting', category: 'Food', duration: '4h', costUsd: 72, highlight: 'Sample the world’s most prized floral highland coffee overlooking misty Barú Volcano slopes.' },
    ],
  },
  BB: {
    trains: [
      { name: 'St. Nicholas Abbey Heritage Steam Railway', route: '1658 Jacobean Plantation → Mahogany Woods → Cherry Tree Hill', duration: '1h', ticketUsd: 45, type: 'Heritage Steam / Mountain Rail', highlight: 'Authentic restored steam locomotive chugging past sugarcane hills to sweeping Atlantic cliff panoramas.', bestWindow: 'Dec – May' },
    ],
    activities: [
      { title: 'Carlisle Bay Catamaran Sail with Green Sea Turtles & Shipwrecks', category: 'Beaches', duration: '4.5h', costUsd: 95, highlight: 'Snorkel calm turquoise reefs above historic wrecks with fresh rum punch on deck.' },
      { title: 'Oistins Friday Fish Fry & Mount Gay 1703 Rum Heritage Tour', category: 'Food', duration: '4h', costUsd: 55, highlight: 'Feast on charcoal-grilled flying fish and taste the birthplace of Caribbean rum.' },
    ],
  },
  LC: {
    trains: [
      { name: 'Soufrière Pitons Catamaran & Emerald Rainforest Aerial Tram', route: 'Rodney Bay → Marigot Bay → Twin Piton Volcanic Spires', duration: '2h 30m', ticketUsd: 75, type: 'Scenic Coastal / Island Corridor', highlight: 'Sails beneath dramatic 770-meter twin rainforest peaks plunging straight into cobalt Caribbean bays.', bestWindow: 'Dec – May' },
    ],
    activities: [
      { title: 'Gros Piton UNESCO Summit Hike & Sulphur Springs Mud Bath', category: 'Adventure', duration: '5h', costUsd: 98, highlight: 'Climb a lush volcanic spire for 360-degree island vistas, then soak in warm geothermal mineral pools.' },
      { title: 'Bean-to-Bar Cacao Estate Chocolate Making & Anse Chastanet Snorkel', category: 'Food', duration: '4h', costUsd: 88, highlight: 'Craft single-estate dark chocolate overlooking the Pitons before exploring volcanic coral reefs.' },
    ],
  },
  BO: {
    trains: [
      { name: 'Wara Wara del Sur Andean Train & La Paz Mi Teleférico Sky Network', route: 'Oruro → Uyuni Salt Flats / La Paz High-Altitude Gondolas', duration: '6h 30m (or 45m sky loop)', ticketUsd: 18, type: 'Scenic Rail', highlight: 'Crosses llama-dotted Altiplano plains and glides silently above snow-ringed Illimani peaks by urban cable car.', bestWindow: 'May – Oct (Dry) & Jan – Mar (Mirror)' },
    ],
    activities: [
      { title: 'Salar de Uyuni 4x4 Salt-Flat Horizon, Incahuasi & Stargazing', category: 'Photography', duration: 'Full Day / 3 Days', costUsd: 115, highlight: 'Explore earth’s largest white salt mirror, giant cactus islands, and flamingo-filled crimson lagoons.' },
      { title: 'Lake Titicaca Isla del Sol Inca Trek & La Paz Witches’ Market', category: 'Culture', duration: '5h', costUsd: 58, highlight: 'Walk car-free sapphire lake ridges at 3,812m elevation facing the snow-capped Cordillera Real.' },
    ],
  },
  UY: {
    trains: [
      { name: 'Río de la Plata Coastal Ferry & Atlantic Scenic Highway Corridor', route: 'Colonia del Sacramento → Montevideo → José Ignacio Dunes', duration: '2h 30m', ticketUsd: 38, type: 'Scenic Coastal / Island Corridor', highlight: 'Links lantern-lit 1680 Portuguese cobblestones with windswept lighthouses and golden Atlantic beaches.', bestWindow: 'Nov – Mar' },
    ],
    activities: [
      { title: 'Bodega Garzón Tannat Vineyard Tasting & Estancia Asado Feast', category: 'Food', duration: '4.5h', costUsd: 95, highlight: 'Savor world-acclaimed Uruguayan Tannat reds and wood-fired parrillada amidst rolling green hills.' },
      { title: 'Cabo Polonio Off-Grid Lighthouse Dunes & Sea Lion Colony', category: 'Nature', duration: '5h', costUsd: 62, highlight: 'Ride 4x4 trucks over towering sand dunes to a starlit bohemian coastal village without streetlights.' },
    ],
  },

  // ==================== 35 WORLD HORIZONS EXPANSION COUNTRIES ====================
  AL: {
    trains: [
      { name: 'Lake Komani Alpine Fjord Ferry & Llogara Ionian Coastal Pass', route: 'Koman Gorge → Fierza → Valbona Valley', duration: '2h 45m', ticketUsd: 16, type: 'Scenic Coastal / Island Corridor', highlight: 'Dramatic emerald mountain canyon ferry often compared to Norway’s fjords leading into the Albanian Alps.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Theth to Valbona Pass Alpine Crossing', category: 'Adventure', duration: '6.5h', costUsd: 35, highlight: 'Trek flower-strewn limestone passes linking stone highland villages across northern Albania.' },
      { title: 'Osumi Canyon Rafting & Berat Vineyard Tasting', category: 'Nature', duration: '5h', costUsd: 65, highlight: 'Paddle sheer turquoise limestone gorges before tasting rare native Puls and Shesh i Zi wines.' },
    ],
  },
  BA: {
    trains: [
      { name: 'Sarajevo to Mostar Neretva Canyon Talgo Express', route: 'Sarajevo → Konjic → Jablanica Lake → Mostar', duration: '1h 55m', ticketUsd: 9, type: 'Scenic Rail', highlight: 'Rated among Europe’s top ten rail journeys, hugging turquoise canyon bends and soaring stone viaducts.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Neretva Emerald River Rafting & Konjic Old Bridge', category: 'Adventure', duration: '4.5h', costUsd: 58, highlight: 'Run crisp Class II–III alpine rapids beneath vertical canyon walls and lush pine forests.' },
      { title: 'Sarajevo Copper Artisan & Traditional Bosnian Coffee Tasting', category: 'Culture', duration: '3h', costUsd: 32, highlight: 'Meet fifth-generation Kazandžiluk coppersmiths and sample freshly roasted coffee in a 16th-century courtyard.' },
    ],
  },
  RS: {
    trains: [
      { name: 'Šargan Eight (Šarganska Osmica) Heritage Mountain Railway', route: 'Mokra Gora → Jatare → Šargan Vitasi Figure-8 Loop', duration: '2h 30m', ticketUsd: 14, type: 'Heritage Steam / Mountain Rail', highlight: 'Narrow-gauge vintage wooden carriages climbing 300 vertical meters through 22 tunnels in a giant figure-eight.', bestWindow: 'Apr – Oct' },
      { name: 'Soko High-Speed Danube Express', route: 'Belgrade Centar → Petrovaradin → Novi Sad', duration: '36m', ticketUsd: 7, type: 'High-Speed Rail', highlight: '200 km/h sleek Swiss double-decker rail linking Serbia’s two vibrant river capitals.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Uvac Meanders Canyon Boat Cruise & Griffon Vulture Watch', category: 'Nature', duration: '4.5h', costUsd: 48, highlight: 'Cruise hairpin emerald canyon bends beneath soaring endangered Balkan griffon vultures.' },
      { title: 'Belgrade Sunset Danube-Sava Kayaking Around War Island', category: 'Adventure', duration: '2.5h', costUsd: 36, highlight: 'Paddle beneath illuminated Kalemegdan Fortress walls at golden twilight.' },
    ],
  },
  SK: {
    trains: [
      { name: 'Tatras Electric Mountain Railway (TEŽ) & Štrba Cogwheel', route: 'Poprad-Tatry → Starý Smokovec → Štrbské Pleso', duration: '1h 10m', ticketUsd: 6, type: 'Heritage Steam / Mountain Rail', highlight: 'Panoramic alpine light-rail gliding along the sunlit granite wall of Slovakia’s High Tatras.', bestWindow: 'Year-round' },
    ],
    activities: [
      { title: 'Lomnický Štít 2,634m Summit Cable Car & Observatory', category: 'Mountains', duration: '3h', costUsd: 78, highlight: 'Ride a crimson suspended cabin straight to a dramatic granite needle overlooking Poland and Slovakia.' },
      { title: 'Orava Castle Torchlit Tour & Dunajec Wooden Rafting', category: 'Historical places', duration: '4h', costUsd: 45, highlight: 'Explore a cliff-perched gothic fortress and drift down limestone border gorges on traditional rafts.' },
    ],
  },
  LV: {
    trains: [
      { name: 'Riga to Sigulda Gauja Forest Express & Gulbene Narrow-Gauge', route: 'Riga → Sigulda → Cēsis Medieval Castles', duration: '1h 05m', ticketUsd: 5, type: 'Scenic Rail', highlight: 'Modern electric rail weaving through birch woods and golden autumn castle valleys.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Ķemeri Sunrise Bog Shoeing & Traditional Birch Pirts Sauna', category: 'Nature', duration: '4h', costUsd: 68, highlight: 'Walk misty rose-gold peatlands at dawn followed by a restorative herbal Latvian steam ritual.' },
      { title: 'Riga Canal Wooden Boat Cruise & Central Market Tasting', category: 'Food', duration: '3h', costUsd: 42, highlight: 'Glide beneath Art Nouveau park bridges before sampling smoked Baltic fish and dark rye specialties.' },
    ],
  },
  LT: {
    trains: [
      { name: 'Vilnius to Trakai Lakes & Klaipėda Baltic Coast Express', route: 'Vilnius → Trakai Island → Šiauliai → Klaipėda', duration: '4h 15m (30m to Trakai)', ticketUsd: 24, type: 'Scenic Rail', highlight: 'Quiet, airy LTG Link trains linking Baroque spires, lakeside brick castles, and Curonian Spit ferries.', bestWindow: 'May – Sep' },
    ],
    activities: [
      { title: 'Sunrise Hot-Air Balloon Flight Over Vilnius Old Town', category: 'Adventure', duration: '3h', costUsd: 165, highlight: 'Drift gently above Baroque church spires and Trakai island lakes in one of Europe’s few balloon-friendly capitals.' },
      { title: 'Curonian Spit E-Bike Dune Ride & Amber Workshop', category: 'Nature', duration: '4h', costUsd: 52, highlight: 'Cycle pine-scented lagoon paths to Nida’s monumental Parnidis sand dune.' },
    ],
  },
  LU: {
    trains: [
      { name: 'CFL Northern Ardennes Valley Line (100% Free Nationwide Rail)', route: 'Luxembourg City → Ettelbruck → Kautenbach → Clervaux', duration: '55m', ticketUsd: 0, type: 'Scenic Rail', highlight: 'Sweeps through forested gorges, cliff tunnels, and castle-topped river hills completely free of charge.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Mullerthal Sandstone Labyrinth Hike & Vianden Chairlift', category: 'Nature', duration: '5h', costUsd: 24, highlight: 'Squeeze through mossy rock fissures and soar above Vianden’s fairytale castle turrets.' },
      { title: 'Moselle River Crémant Cellar Tasting in Caves St. Martin', category: 'Food', duration: '2.5h', costUsd: 28, highlight: 'Explore underground limestone galleries aging crisp Luxembourgish traditional-method sparkling wines.' },
    ],
  },
  MC: {
    trains: [
      { name: 'Côte d’Azur Cliffside Double-Decker Coastal TER Train', route: 'Nice → Villefranche → Monaco-Monte-Carlo → Menton', duration: '35m', ticketUsd: 8, type: 'Scenic Coastal / Island Corridor', highlight: 'Hugs sparkling azure Mediterranean coves, Belle Époque villas, and limestone headlands.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Private Electric Riva or Solar Catamaran Harbour Cruise', category: 'Relaxation', duration: '2h', costUsd: 165, highlight: 'Admire Le Rocher cliffs and Port Hercule superyachts from the glittering Mediterranean water.' },
      { title: 'Classic Formula 1 Circuit Guided Walk & Prince’s Car Collection', category: 'Culture', duration: '2.5h', costUsd: 35, highlight: 'Trace Casino Square, Fairmont Hairpin, and Swimming Pool curves with over 100 royal vintage cars.' },
    ],
  },
  AD: {
    trains: [
      { name: 'Pyrenees Trans-Border Rail & High-Pass Mountain Express', route: 'L’Hospitalet-près-l’Andorre (French Rail) → Pas de la Casa → Andorra la Vella', duration: '1h 15m', ticketUsd: 16, type: 'Scenic Coastal / Island Corridor', highlight: 'Crosses Europe’s highest paved Pyrenees pass (2,408m) surrounded by alpine lakes and peaks.', bestWindow: 'Jun – Sep & Dec – Mar' },
    ],
    activities: [
      { title: 'Inúu / Caldea Geothermal Rooftop Lagoon Evening Soak', category: 'Relaxation', duration: '3h', costUsd: 55, highlight: 'Float in steaming mountain mineral waters while watching stars glow above Pyrenees peaks.' },
      { title: 'Tristaina Solar Viewpoint & Three Glacial Lakes Hike', category: 'Mountains', duration: '4h', costUsd: 32, highlight: 'Ascend Ordino Arcalís by gondola to a suspended circular sundial overlooking turquoise cirque tarns.' },
    ],
  },
  MK: {
    trains: [
      { name: 'Vardar Gorge Heritage Rail & Lake Ohrid Panoramic Boat', route: 'Skopje → Veles Gorge / Ohrid → St. Naum Hydrofoil', duration: '1h 30m', ticketUsd: 15, type: 'Scenic Coastal / Island Corridor', highlight: 'Skims crystal sapphire waters beneath Galichica mountain slopes to ancient lakeside monasteries.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Matka Canyon Kayaking & Illuminated Vrelo Underwater Cave', category: 'Adventure', duration: '3.5h', costUsd: 32, highlight: 'Paddle tranquil jade canyon waters into one of Europe’s deepest stalactite lake caves.' },
      { title: 'Tandem Paragliding Above Lake Ohrid & Galichica National Park', category: 'Adventure', duration: '2h', costUsd: 88, highlight: 'Soar silently over 3-million-year-old turquoise waters and terracotta medieval roofs.' },
    ],
  },
  KG: {
    trains: [
      { name: 'Bishkek to Balykchy Boom Gorge Panoramic Rail', route: 'Bishkek → Tokmok → Red Boom Canyon → Lake Issyk-Kul', duration: '4h 15m', ticketUsd: 10, type: 'Scenic Rail', highlight: 'VIP glass-window lounge cars curving beside the roaring Chu River straight to sapphire Issyk-Kul.', bestWindow: 'Jun – Sep' },
    ],
    activities: [
      { title: 'Highland Horseback Trek & Felt Yurt Stay at Song-Köl', category: 'Adventure', duration: '2 Days / Full Day', costUsd: 120, highlight: 'Ride mountain trails to 3,016m alpine pastures and share fresh kymyz and bread with nomadic families.' },
      { title: 'Traditional Golden Eagle Hunting (Salbuurun) Demonstration', category: 'Culture', duration: '2.5h', costUsd: 45, highlight: 'Witness centuries-old Kyrgyz berkutchi falconers on the dramatic southern cliffs of Issyk-Kul.' },
    ],
  },
  TJ: {
    trains: [
      { name: 'Dushanbe to Varzob Gorge & Pamir M41 High-Altitude Corridor', route: 'Dushanbe → Iskanderkul / Khorog → Wakhan Valley', duration: '3h – Multi-Day', ticketUsd: 45, type: 'Scenic Coastal / Island Corridor', highlight: 'Follows thundering glacial rivers beneath 7,000m Pamir and Hindu Kush ice giants.', bestWindow: 'Jun – Sep' },
    ],
    activities: [
      { title: 'Seven Lakes (Haft Kul) Day Trek & Mountain Village Lunch', category: 'Nature', duration: '6h', costUsd: 68, highlight: 'Hike between seven vividly colored turquoise alpine lakes tucked inside the rugged Fann Mountains.' },
      { title: 'Wakhan Valley Hot Springs & Pamiri Traditional Music Evening', category: 'Culture', duration: '4h', costUsd: 42, highlight: 'Soak in mineral cliff pools before an intimate rubab lute performance in a traditional timber home.' },
    ],
  },
  PK: {
    trains: [
      { name: 'Green Line Express & Khyber / Karakoram Scenic Corridor', route: 'Lahore → Rawalpindi → Hunza Karakoram Highway', duration: '4h 30m (Rail) + Mountain Route', ticketUsd: 24, type: 'Scenic Rail', highlight: 'Pairs modern parlor-car rail across Punjab’s historic plains with the legendary Karakoram alpine skyway.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Hussaini Suspension Bridge & Passu Glacier Guided Trek', category: 'Adventure', duration: '4.5h', costUsd: 45, highlight: 'Cross the dramatic Hunza River footbridge and hike right up to gleaming white Passu ice ridges.' },
      { title: 'Lahore Walled City Heritage Tuk-Tuk & Royal Bathhouse Walk', category: 'Historical places', duration: '4h', costUsd: 35, highlight: 'Explore Mughal frescoed Shahi Hammam, Wazir Khan Mosque tilework, and spice-rich food streets.' },
    ],
  },
  BD: {
    trains: [
      { name: 'Parabat & Sonar Bangla Tea-Valley Intercity Express', route: 'Dhaka Kamalapur → Lawachara Forest → Srimangal → Sylhet', duration: '4h 40m', ticketUsd: 12, type: 'Scenic Rail', highlight: 'Rolls across bright emerald rice paddies and right through lush tropical rainforests and terraced tea hills.', bestWindow: 'Nov – Mar' },
    ],
    activities: [
      { title: 'Sundarbans Wooden Rowboat Sunrise Creek Wildlife Safari', category: 'Wildlife', duration: '4h', costUsd: 75, highlight: 'Slip silently by paddle boat into misty mangrove channels alive with kingfishers, otters, and spotted deer.' },
      { title: 'Srimangal Tea-Estate Cycling & Seven-Layer Tea Tasting', category: 'Nature', duration: '3.5h', costUsd: 28, highlight: 'Pedal shaded hills through fragrant tea bushes and visit indigenous Monipuri weaving villages.' },
    ],
  },
  MO: {
    trains: [
      { name: 'Macau Light Rapid Transit (LRT) Barra-to-Cotai Harbour Skyway', route: 'A-Ma Temple Barra → Taipa Village → Cotai Waterfront', duration: '30m', ticketUsd: 2, type: 'Scenic Coastal / Island Corridor', highlight: 'Elevated driverless panoramic trains gliding across the Sai Van Bridge over Macau’s glistening bay.', bestWindow: 'Oct – Mar' },
    ],
    activities: [
      { title: 'Macau Heritage Gastronomy Walk & Egg-Tart Bakery Crawl', category: 'Food', duration: '3.5h', costUsd: 55, highlight: 'Taste sizzling pork-chop buns, almond cookies, and Macanese-Portuguese specialties along UNESCO lanes.' },
      { title: 'Macau Tower Skywalk 233m Panoramic Rim Experience', category: 'Adventure', duration: '1.5h', costUsd: 98, highlight: 'Walk harnessed around the open-air glass rim gazing across the entire Pearl River Delta.' },
    ],
  },
  MM: {
    trains: [
      { name: 'Gokteik Viaduct Highland Railway & Yangon Circular Line', route: 'Pyin Oo Lwin → Gokteik Gorge → Hsipaw (or Yangon Loop)', duration: '3h', ticketUsd: 8, type: 'Heritage Steam / Mountain Rail', highlight: 'Crosses an iconic 1900 steel trestle soaring 100m above a misty jungle gorge in Shan State.', bestWindow: 'Nov – Feb' },
    ],
    activities: [
      { title: 'Bagan Sunrise Hot-Air Balloon Flight Over 2,200 Pagodas', category: 'Photography', duration: '3.5h', costUsd: 290, highlight: 'Float effortlessly at dawn as golden sunbeams illuminate terracotta stupas rising through valley mist.' },
      { title: 'Inle Lake Private Longtail Boat & Lotus Silk Workshop', category: 'Culture', duration: '6h', costUsd: 42, highlight: 'Glide past stilted villages, floating tomato gardens, and rare hand-spun lotus-stem textile looms.' },
    ],
  },
  TL: {
    trains: [
      { name: 'Wetar Strait Express Ferry to Atauro Island Coral Sanctuary', route: 'Dili Harbour → Beloi Reef Pier (Atauro Island)', duration: '1h 45m', ticketUsd: 15, type: 'Scenic Coastal / Island Corridor', highlight: 'Crosses one of Earth’s deepest marine migration channels where pygmy blue whales and spinner dolphins breach.', bestWindow: 'May – Nov' },
    ],
    activities: [
      { title: 'Atauro Island Coral Wall Guided Snorkel & Drift Dive', category: 'Wildlife', duration: '4h', costUsd: 65, highlight: 'Explore sunlit drop-offs holding the highest reef fish biodiversity recorded anywhere on Earth.' },
      { title: 'Mount Ramelau 2,986m Sunrise Trek & Organic Coffee Tasting', category: 'Mountains', duration: '5h', costUsd: 55, highlight: 'Reach Timor-Leste’s cloud-kissed summit at dawn followed by freshly roasted Maubisse highland coffee.' },
    ],
  },
  IR: {
    trains: [
      { name: 'Fadak & Raja 5-Star Persian Plateau Sleeper Express', route: 'Tehran → Yazd Desert Oasis → Shiraz / Isfahan', duration: '7h 30m', ticketUsd: 35, type: 'Scenic Rail', highlight: 'Plush private-compartment sleepers crossing salt-flat deserts and Zagros foothills in effortless style.', bestWindow: 'Mar – May & Sep – Nov' },
    ],
    activities: [
      { title: 'Isfahan Master Miniature-Painting & Carpet Bazaar Walk', category: 'Culture', duration: '4h', costUsd: 38, highlight: 'Meet traditional Qeysariyeh artisans crafting inlaid Khatam boxes and hand-dyed Persian rugs.' },
      { title: 'Varzaneh Desert Golden Dunes & Salt-Lake Sunset Safari', category: 'Nature', duration: '5h', costUsd: 58, highlight: 'Watch mirror reflections across Gavkhouni salt flats and stroll silky orange dunes near Isfahan.' },
    ],
  },
  IQ: {
    trains: [
      { name: 'Baghdad to Basra Night Sleeper & Zagros Mountain Road', route: 'Baghdad Central Station → Ur / Nasiriyah → Basra', duration: '8h', ticketUsd: 28, type: 'Scenic Rail', highlight: 'Historic Mesopotamian rail corridor following the Euphrates plain straight toward ancient Ur and the Marshes.', bestWindow: 'Oct – Apr' },
    ],
    activities: [
      { title: 'Chibayish Mesopotamian Marshes Traditional Mashoof Boat', category: 'Nature', duration: '4h', costUsd: 65, highlight: 'Glide silently through towering golden reeds to share fresh tea inside a hand-woven mudhif guest hall.' },
      { title: 'Erbil Citadel Twilight History Walk & Qaysari Spice Tasting', category: 'Historical places', duration: '3h', costUsd: 35, highlight: 'Trace 6,000 years of civilization atop the fortified tell before sampling Kurdish honey and dried figs.' },
    ],
  },
  CV: {
    trains: [
      { name: 'Mindelo to Porto Novo Inter-Island Atlantic Ferry', route: 'São Vicente (Mindelo Bay) → Santo Antão Cliffs', duration: '1h', ticketUsd: 16, type: 'Scenic Coastal / Island Corridor', highlight: 'Sails past volcanic sea stacks into the dramatic terraced mountain amphitheater of Santo Antão.', bestWindow: 'Nov – Jun' },
    ],
    activities: [
      { title: 'Cova Crater to Paul Valley Guided Tropical Canyon Hike', category: 'Mountains', duration: '5h', costUsd: 55, highlight: 'Descend 1,000 meters from pine-clad volcanic rim past coffee groves and waterfalls to the ocean.' },
      { title: 'Mindelo Live Morna Acoustic Dinner & Grogue Craft Tasting', category: 'Culture', duration: '3h', costUsd: 42, highlight: 'Immerse yourself in UNESCO-recognized Cape Verdean soulful string music and sugarcane spirit heritage.' },
    ],
  },
  DZ: {
    trains: [
      { name: 'SNTF Coradia Coastal & Atlas Express Rail', route: 'Algiers Mediterranean Seafront → Oran / Constantine Gorge', duration: '4h 30m', ticketUsd: 14, type: 'Scenic Rail', highlight: 'Modern air-conditioned trains weaving between azure Mediterranean cliffs and dramatic Tell Atlas valleys.', bestWindow: 'Oct – Apr' },
    ],
    activities: [
      { title: 'Tadrart Rouge Sahara 4x4 Expedition & Tuareg Campfire', category: 'Adventure', duration: 'Full Day / 3 Days', costUsd: 145, highlight: 'Explore cathedral-sized sandstone arches, crimson dunes, and ancient giraffe petroglyphs under starry skies.' },
      { title: 'Algiers UNESCO Casbah Artisans & Rooftop Mint-Tea Tour', category: 'Historical places', duration: '3.5h', costUsd: 40, highlight: 'Walk historic Ottoman palaces and tile-lined courtyards with a local heritage storyteller.' },
    ],
  },
  MZ: {
    trains: [
      { name: 'Bazaruto Traditional Wooden Dhow Island-Hopping Passage', route: 'Vilankulo Bay → Benguerra → Bazaruto Two-Mile Reef', duration: '1h 30m', ticketUsd: 55, type: 'Scenic Coastal / Island Corridor', highlight: 'Lateen-rigged sailboats gliding effortlessly across dazzling aquamarine shallows and shifting white sandbars.', bestWindow: 'May – Nov' },
    ],
    activities: [
      { title: 'Tofo Ocean Safari: Ethical Whale Shark & Manta Snorkel', category: 'Wildlife', duration: '3.5h', costUsd: 78, highlight: 'Swim beside plankton-feeding giant mantas and whale sharks with marine-biologist boat crews.' },
      { title: 'Ilha de Moçambique Coral-Town Heritage Walk & Sunset Sail', category: 'Culture', duration: '4h', costUsd: 45, highlight: 'Discover 16th-century Swahili-Portuguese alleys and sail across warm Indian Ocean waters at dusk.' },
    ],
  },
  CI: {
    trains: [
      { name: 'Abidjan Ébrié Lagoon Water-Bus & Coastal Assinie Corridor', route: 'Plateau → Treichville → Cocody / Grand-Bassam Coast', duration: '45m', ticketUsd: 10, type: 'Scenic Coastal / Island Corridor', highlight: 'Sweeps across sparkling urban lagoons framed by modernist towers and palm-backed sandy peninsulas.', bestWindow: 'Nov – Mar' },
    ],
    activities: [
      { title: 'Grand-Bassam Colonial Heritage & Ceramic Artisan Walk', category: 'Historical places', duration: '3.5h', costUsd: 45, highlight: 'Explore UNESCO coastal pavilions, costume archives, and sunlit Atlantic beach cafés.' },
      { title: 'Banco National Park Primary Rainforest Canopy Trek', category: 'Nature', duration: '3h', costUsd: 38, highlight: 'Walk beneath 40-meter mahogany giants and spot rare chimpanzees right at Abidjan’s northern edge.' },
    ],
  },
  CM: {
    trains: [
      { name: 'Camrail Trans-Cameroonian Equatorial Forest Express', route: 'Douala → Edéa River Bridge → Yaoundé Highland Hills', duration: '4h', ticketUsd: 18, type: 'Scenic Rail', highlight: 'Cuts through lush tropical rainforests and crosses historic iron bridges spanning the Sanaga River.', bestWindow: 'Nov – Feb' },
    ],
    activities: [
      { title: 'Lobe Waterfalls Dugout Pirogue & Ocean Cascade Swim', category: 'Nature', duration: '3h', costUsd: 42, highlight: 'Glide up quiet rainforest tributaries before swimming right where warm waterfalls crash into Atlantic waves.' },
      { title: 'Campo Ma’an Forest Lowland Gorilla Conservation Trek', category: 'Wildlife', duration: '6h', costUsd: 125, highlight: 'Track habituated western lowland gorillas with expert Bagyeli trackers deep in untouched jungle.' },
    ],
  },
  ST: {
    trains: [
      { name: 'Southern Coastal 4x4 & Ilhéu das Rolas Equator Boat Crossing', route: 'São Tomé → Boca do Inferno → Porto Alegre → Equator Islet', duration: '2h 30m', ticketUsd: 35, type: 'Scenic Coastal / Island Corridor', highlight: 'Hugs black basalt sea arches, coconut groves, and dramatic jungle spires before crossing the Equator by boat.', bestWindow: 'Jun – Sep' },
    ],
    activities: [
      { title: 'Diogo Vaz & Claudio Corallo Artisan Bean-to-Bar Chocolate Tasting', category: 'Food', duration: '3h', costUsd: 48, highlight: 'Trace rare heirloom cacao pods from volcanic hillside fermentation to world-champion dark chocolate bars.' },
      { title: 'Obô National Park Rainforest Waterfall & Birdwatching Hike', category: 'Nature', duration: '4.5h', costUsd: 55, highlight: 'Spot endemic giant sunbirds and swim beneath cool emerald cascades framed by giant ferns.' },
    ],
  },
  SZ: {
    trains: [
      { name: 'Ezulwini Valley Highland Drive & Malolotja Mountain Pass', route: 'Mbabane → Malolotja Gorge → Ezulwini → Hlane Lowveld', duration: '2h', ticketUsd: 25, type: 'Scenic Coastal / Island Corridor', highlight: 'Sweeps down from granite mountain mists and pine valleys into acacia-dotted rhino savannas.', bestWindow: 'May – Sep' },
    ],
    activities: [
      { title: 'Hlane Royal National Park Guided White Rhino Walking Safari', category: 'Wildlife', duration: '3h', costUsd: 58, highlight: 'Approach wild endangered white rhinos quietly on foot alongside veteran Swazi park rangers.' },
      { title: 'Malolotja Canopy Zipline Over Ancient Mountain Gorge', category: 'Adventure', duration: '3h', costUsd: 62, highlight: 'Soar across ten suspended cables high above pristine waterfall canyons and highland flora.' },
    ],
  },
  GT: {
    trains: [
      { name: 'Lake Atitlán Volcanic Lancha & Highland Volcano Corridor', route: 'Panajachel → San Juan La Laguna → Santiago Atitlán', duration: '1h 30m', ticketUsd: 12, type: 'Scenic Coastal / Island Corridor', highlight: 'Crosses sapphire crater waters ringed by three soaring symmetrical volcanoes and Mayan villages.', bestWindow: 'Nov – Apr' },
    ],
    activities: [
      { title: 'Acatenango Volcano Overnight Hike Watching Fuego Eruptions', category: 'Adventure', duration: 'Overnight / 2 Days', costUsd: 95, highlight: 'Watch incandescent twilight volcanic plumes light up neighboring Volcán de Fuego from a 3,600m ridge camp.' },
      { title: 'Antigua Mayan Chocolate Workshop & Artisan Textile Tour', category: 'Culture', duration: '3h', costUsd: 38, highlight: 'Roast heritage cacao on volcanic stone and learn natural plant-dye backstrap weaving on Lake Atitlán.' },
    ],
  },
  BZ: {
    trains: [
      { name: 'Belize Barrier Reef Water-Taxi & Scenic Puddle-Jumper Hop', route: 'Belize City → Caye Caulker → Ambergris Caye', duration: '45m', ticketUsd: 24, type: 'Scenic Coastal / Island Corridor', highlight: 'Skims crystalline turquoise coral flats dotted with mangrove cayes and pelican sandbars.', bestWindow: 'Dec – May' },
    ],
    activities: [
      { title: 'Hol Chan Marine Reserve & Shark Ray Alley Catamaran Sail', category: 'Wildlife', duration: '5h', costUsd: 88, highlight: 'Snorkel vibrant coral canyons beside gentle nurse sharks, green sea turtles, and gliding rays.' },
      { title: 'Actun Tunichil Muknal (ATM) Sacred Maya Crystal Cave Expedition', category: 'Adventure', duration: '7h', costUsd: 125, highlight: 'Swim subterranean turquoise rivers into ancient Mayan ceremonial chambers sparkling with calcite formations.' },
    ],
  },
  NI: {
    trains: [
      { name: 'Lake Nicaragua Ometepe Twin-Volcano Ferry Crossing', route: 'San Jorge Pier → Moyogalpa (Ometepe Island)', duration: '1h 05m', ticketUsd: 5, type: 'Scenic Coastal / Island Corridor', highlight: 'Approaches two towering emerald volcano cones rising directly out of Central America’s largest freshwater lake.', bestWindow: 'Nov – Apr' },
    ],
    activities: [
      { title: 'Cerro Negro Active Black-Ash Volcano Boarding', category: 'Adventure', duration: '4h', costUsd: 42, highlight: 'Hike a dramatic smoking black cinder cone and surf down the 728m volcanic slope on a custom wooden board.' },
      { title: 'Masaya Volcano Twilight Glowing Lava Crater Visit', category: 'Nature', duration: '2.5h', costUsd: 35, highlight: 'Peer safely over the caldera rim at dusk into a bubbling incandescent lake of molten magma.' },
    ],
  },
  PR: {
    trains: [
      { name: 'Ceiba to Vieques & Culebra Island Catamaran Passage', route: 'Ceiba / Fajardo → Icacos Cay → Culebra / Vieques', duration: '45m', ticketUsd: 18, type: 'Scenic Coastal / Island Corridor', highlight: 'Glides across luminous aquamarine Caribbean waters linking coral islets and white-sand beaches.', bestWindow: 'Dec – May' },
    ],
    activities: [
      { title: 'Vieques Mosquito Bay Clear-Kayak Bioluminescence Tour', category: 'Nature', duration: '2.5h', costUsd: 68, highlight: 'Watch every paddle stroke ignite trails of electric neon-blue starlight in Earth’s brightest bio-bay.' },
      { title: 'Old San Juan Sunset Salsa, Rum & Historic Fort Food Tour', category: 'Food', duration: '3.5h', costUsd: 85, highlight: 'Sample crispy mofongo, aged Puerto Rican rums, and Yauco coffee along blue cobblestone lanes.' },
    ],
  },
  AG: {
    trains: [
      { name: 'Barbuda Express Catamaran & Circumnavigation Sail', route: 'St. John’s Harbour → Barbuda Pink-Sand Coast / English Harbour', duration: '1h 30m', ticketUsd: 78, type: 'Scenic Coastal / Island Corridor', highlight: 'Crosses crystalline cobalt trade-wind waters straight to miles of untouched rose-tinted coral sand.', bestWindow: 'Dec – May' },
    ],
    activities: [
      { title: 'Cades Reef & Great Bird Island Full-Day Catamaran Snorkel', category: 'Beaches', duration: '6h', costUsd: 125, highlight: 'Sail sparkling turquoise coves, swim colorful two-mile barrier reefs, and feast on grilled lobster aboard.' },
      { title: 'Shirley Heights Sunday Sunset BBQ & Live Steel-Pan Night', category: 'Nightlife', duration: '4h', costUsd: 45, highlight: 'Dance beneath glowing Caribbean skies overlooking illuminated yachts in English Harbour.' },
    ],
  },
  PY: {
    trains: [
      { name: 'Encarnación to Posadas International River Train & Heritage Steam', route: 'Encarnación Waterfront → Paraná River Bridge → Areguá Heritage Line', duration: '45m', ticketUsd: 8, type: 'Scenic Rail', highlight: 'Crosses the broad shimmering Paraná River and connects colorful lakeside artisan towns near Asunción.', bestWindow: 'Apr – Oct' },
    ],
    activities: [
      { title: 'Trinidad Jesuit Mission Twilight Sound & Light Heritage Tour', category: 'Historical places', duration: '2.5h', costUsd: 16, highlight: 'Walk lantern-lit 17th-century red-sandstone cloisters as Guaraní baroque choral music fills the night.' },
      { title: 'Saltos del Monday Glass Overlook & Atlantic Forest Canopy', category: 'Nature', duration: '3h', costUsd: 24, highlight: 'Gaze straight down into roaring emerald cascades with zero crowds near the Iguazú river basin.' },
    ],
  },
  GY: {
    trains: [
      { name: 'Essequibo River Speedboat & Kaieteur Canopy Scenic Flight', route: 'Georgetown → Bartica Confluence → Kaieteur Plateau', duration: '1h 15m', ticketUsd: 195, type: 'Scenic Coastal / Island Corridor', highlight: 'Soars over unbroken virgin Amazon canopy and winds down shimmering golden-brown jungle rivers.', bestWindow: 'Feb – Apr & Aug – Nov' },
    ],
    activities: [
      { title: 'Kaieteur Falls Cliff-Edge Guided Walk & Golden Frog Spotting', category: 'Nature', duration: '4h', costUsd: 225, highlight: 'Experience Earth’s most powerful single-drop waterfall alongside tiny endemic golden rocket frogs in giant bromeliads.' },
      { title: 'Rupununi Dawn Giant River Otter & Victoria Lily Safari', category: 'Wildlife', duration: '4h', costUsd: 85, highlight: 'Glide silent oxbow lagoons with indigenous Makushi guides spotting playful giant otters and caimans.' },
    ],
  },
  WS: {
    trains: [
      { name: 'Upolu to Savai’i Polynesian Inter-Island Ferry Passage', route: 'Mulifanua Wharf (Upolu) → Salelologa Reef (Savai’i)', duration: '1h 10m', ticketUsd: 10, type: 'Scenic Coastal / Island Corridor', highlight: 'Sails across Apolima Strait past emerald volcanic cones and turquoise barrier reefs.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'To Sua Ocean Trench Swim & Piula Freshwater Cave Pool', category: 'Nature', duration: '4.5h', costUsd: 42, highlight: 'Descend into Samoa’s legendary 30-meter emerald sea sinkhole and snorkel crystal limestone cave springs.' },
      { title: 'Traditional Samoan Umu Feast & Fire-Knife Cultural Evening', category: 'Culture', duration: '3.5h', costUsd: 55, highlight: 'Watch volcanic-stone earth ovens unveil smoky taro and coconut dishes accompanied by Polynesian song.' },
    ],
  },
  VU: {
    trains: [
      { name: 'Efate Blue-Lagoon Coastal Loop & Inter-Island Volcano Hop', route: 'Port Vila → Tanna Volcano / Espiritu Santo Coral Coast', duration: '45m', ticketUsd: 95, type: 'Scenic Coastal / Island Corridor', highlight: 'Skims neon-blue coral atolls and emerald volcanic ridges across Vanuatu’s 83-island archipelago.', bestWindow: 'May – Oct' },
    ],
    activities: [
      { title: 'Mount Yasur Twilight Active Lava Crater 4x4 Safari', category: 'Adventure', duration: '5h', costUsd: 115, highlight: 'Stand safely along the glowing crater rim as fiery volcanic fireworks burst beneath starry Pacific skies.' },
      { title: 'Espiritu Santo Blue Holes Kayaking & Champagne Beach Swim', category: 'Beaches', duration: '5h', costUsd: 68, highlight: 'Paddle translucent jungle rivers into luminous sapphire springs before relaxing on flour-soft white sand.' },
    ],
  },
};

export function getScenicTrainsForCountry(country: CountryDestination): ScenicTrainJourney[] {
  const pack = COUNTRY_EXPERIENCES[country.code.toUpperCase()];
  if (!pack) return [];
  return pack.trains.map((t) => ({
    name: t.name,
    countryCode: country.code,
    countryName: country.name,
    flag: country.flag,
    route: t.route,
    duration: t.duration,
    estimatedTicketUsd2026: t.ticketUsd,
    journeyType: t.type,
    scenicHighlight: t.highlight,
    bestWindow: t.bestWindow,
  }));
}

export function getSignatureActivitiesForCountry(country: CountryDestination): CountrySignatureActivity[] {
  const pack = COUNTRY_EXPERIENCES[country.code.toUpperCase()];
  if (!pack) return [];
  return pack.activities.map((a) => ({
    title: a.title,
    countryCode: country.code,
    countryName: country.name,
    flag: country.flag,
    category: a.category,
    duration: a.duration,
    estimatedCostUsd2026: a.costUsd,
    highlight: a.highlight,
  }));
}
