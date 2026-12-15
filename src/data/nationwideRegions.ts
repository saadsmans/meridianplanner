import type { CityInfo, CountryDestination } from '../types/travel.ts';

export interface NationwideCountryProfile {
  summary: string;
  regions: CityInfo[];
}

function makeRegion(
  name: string,
  lat: number,
  lng: number,
  tagline: string,
  localTransportTip: string,
  places: {
    placeName: string;
    location: string;
    description: string;
    whyVisit: string;
    durationMinutes: number;
    feeUsd: number;
    slot: 'morning' | 'afternoon' | 'evening';
  }[],
  dining: { name: string; cuisine: string; mealType: 'Breakfast' | 'Lunch' | 'Dinner'; dish: string; area: string; cost: number }[],
  stay: { name: string; neighborhood: string; nightly: number; highlight: string },
): CityInfo {
  return {
    name,
    lat,
    lng,
    tagline,
    localTransportTip,
    attractions: places.map((p) => ({
      placeName: p.placeName,
      location: p.location,
      description: p.description,
      whyVisit: p.whyVisit,
      durationMinutes: p.durationMinutes,
      entryFeeEstimateUsd: p.feeUsd,
      interests: ['Culture', 'Historical places', 'Photography', 'Nature', 'Food', 'Hidden gems'],
      preferredSlot: p.slot,
    })),
    restaurants: dining.map((d) => ({
      name: d.name,
      cuisine: d.cuisine,
      mealType: d.mealType,
      neighborhood: d.area,
      signatureDish: d.dish,
      estimatedCostPerPersonUsd: d.cost,
      tier: 'Moderate',
    })),
    stays: [
      {
        name: stay.name,
        style: 'Boutique hotels',
        neighborhood: stay.neighborhood,
        nightlyEstimateUsd: stay.nightly,
        highlight: stay.highlight,
      },
    ],
  };
}

export const NATIONWIDE_ATLAS: Record<string, NationwideCountryProfile> = {
  IN: {
    summary: 'Himalayas · Rajasthan · Taj & Varanasi · Mumbai & Goa · Kerala & South · East',
    regions: [
      makeRegion(
        'Northern Heritage & Taj Corridor',
        27.1751,
        78.0421,
        'Imperial Mughal architecture, the Taj Mahal at sunrise, and the timeless Ganges ghats of Varanasi.',
        'Connect Delhi, Agra, and Varanasi via Gatimaan Express, Vande Bharat rail, or quick domestic flights.',
        [
          {
            placeName: 'Taj Mahal Dawn Entry & Agra Fort',
            location: 'Agra, Uttar Pradesh',
            description: 'Witness white marble inlaid with semi-precious stones glowing rose-gold above the Yamuna River before touring the red sandstone Agra Fort.',
            whyVisit: 'India’s defining architectural masterpiece experienced in serene first light.',
            durationMinutes: 180,
            feeUsd: 18,
            slot: 'morning',
          },
          {
            placeName: 'Old Delhi Heritage Walk & Humayun’s Tomb',
            location: 'Delhi NCR',
            description: 'Explore Mughal garden tombs, Qutub Minar, and spice-filled lanes around Jama Masjid.',
            whyVisit: 'Traces centuries of Indian dynastic history in one sweeping capital circuit.',
            durationMinutes: 150,
            feeUsd: 10,
            slot: 'afternoon',
          },
          {
            placeName: 'Varanasi Dashashwamedh Ghat Evening Aarti',
            location: 'Varanasi, Uttar Pradesh',
            description: 'Glide past illuminated riverside steps by wooden rowboat as brass lamps and chants echo across the sacred Ganges.',
            whyVisit: 'One of the oldest continuously inhabited spiritual centers on Earth.',
            durationMinutes: 120,
            feeUsd: 8,
            slot: 'evening',
          },
        ],
        [
          { name: 'Karim’s & Old Delhi Spice Kitchen', cuisine: 'Mughlai & North Indian', mealType: 'Breakfast', dish: 'Bedmi poori & masala chai', area: 'Old Delhi', cost: 8 },
          { name: 'Pinch of Spice', cuisine: 'Awadhi & Mughlai', mealType: 'Lunch', dish: 'Dal Makhani & Saffron Pulao', area: 'Agra', cost: 16 },
          { name: 'BrijRama Riverfront Dining', cuisine: 'Banarasi Heritage', mealType: 'Dinner', dish: 'Royal Banarasi Thali', area: 'Varanasi Ghats', cost: 24 },
        ],
        { name: 'Heritage Haveli & Riverfront Sanctuary', neighborhood: 'Agra / Varanasi Heritage Quarter', nightly: 115, highlight: 'Courtyard suites with sunrise monument and river access.' },
      ),
      makeRegion(
        'Royal Rajasthan & Thar Desert',
        26.9124,
        75.7873,
        'Hilltop Rajput forts, Udaipur’s marble lake palaces, and Jaisalmer’s golden sand dunes.',
        'Travel smoothly across Jaipur, Jodhpur, Udaipur, and Jaisalmer via private highway car or Palace-route trains.',
        [
          {
            placeName: 'Amber Fort & Hawa Mahal Architecture',
            location: 'Jaipur, Rajasthan',
            description: 'Tour mirrored palace halls overlooking Maota Lake and photograph the honeycomb sandstone facade of the Pink City.',
            whyVisit: 'Showcases royal Rajput artistry and hilltop desert fortifications.',
            durationMinutes: 160,
            feeUsd: 12,
            slot: 'morning',
          },
          {
            placeName: 'Udaipur City Palace & Lake Pichola Cruise',
            location: 'Udaipur, Rajasthan',
            description: 'Wander ornate courtyard balconies above Lake Pichola before drifting past Jag Mandir island palace.',
            whyVisit: 'Known across India as the City of Lakes for its serene marble vistas.',
            durationMinutes: 150,
            feeUsd: 14,
            slot: 'afternoon',
          },
          {
            placeName: 'Jaisalmer Golden Fort & Sam Sand Dunes Sunset',
            location: 'Jaisalmer, Rajasthan',
            description: 'Explore carved yellow sandstone havelis followed by an acoustic folk sunset in the rolling Thar Desert.',
            whyVisit: 'Unforgettable living desert citadel and starlit desert horizon.',
            durationMinutes: 150,
            feeUsd: 15,
            slot: 'evening',
          },
        ],
        [
          { name: 'Tapri Courtyard Cafe', cuisine: 'Rajasthani Tea House', mealType: 'Breakfast', dish: 'Poha, kachori & kulhad chai', area: 'Jaipur', cost: 7 },
          { name: 'Ambrai Lakeside Terrace', cuisine: 'Mewari Royal', mealType: 'Lunch', dish: 'Gatte ki sabzi & ker sangri', area: 'Udaipur Lakefront', cost: 18 },
          { name: 'Suvarna Mahal & Desert Pavilion', cuisine: 'Royal Rajasthani', mealType: 'Dinner', dish: 'Dal Baati Churma & Laal Maas', area: 'Rajasthan Heritage', cost: 28 },
        ],
        { name: 'Restored Rajput Palace Haveli', neighborhood: 'Udaipur & Jaipur Historic Quarters', nightly: 140, highlight: 'Carved sandstone jharokhas, courtyard pools, and rooftop sunset dining.' },
      ),
      makeRegion(
        'Himalayan Valleys & Mountain Sanctuaries',
        30.1033,
        78.2948,
        'Snow-dusted Himalayan passes, sacred rivers in Rishikesh, and cedar monasteries of Himachal & Ladakh.',
        'Reach Dehradun, Kullu, or Leh by short domestic flights and explore valleys with an experienced mountain driver.',
        [
          {
            placeName: 'Himalayan Monastery & High-Altitude Ridge Overlook',
            location: 'Leh-Ladakh / Dharamshala',
            description: 'Visit hilltop Buddhist gompas draped in prayer flags with sweeping views across glacial valleys.',
            whyVisit: 'Experiences the dramatic spiritual stillness of India’s Himalayan frontier.',
            durationMinutes: 150,
            feeUsd: 6,
            slot: 'morning',
          },
          {
            placeName: 'Cedar Forest Trail & Mountain Tea Village',
            location: 'Shimla / Manali, Himachal Pradesh',
            description: 'Walk shaded deodar pine trails linking timber villages, apple orchards, and alpine waterfalls.',
            whyVisit: 'Cool mountain air and postcard Himalayan village culture.',
            durationMinutes: 140,
            feeUsd: 0,
            slot: 'afternoon',
          },
          {
            placeName: 'Rishikesh Triveni Ghat Twilight Ceremony',
            location: 'Rishikesh, Uttarakhand',
            description: 'Sit beside the emerald mountain Ganges as devotional hymns and floating flower lamps greet dusk.',
            whyVisit: 'Combines Himalayan river scenery with India’s yoga and wellness heritage.',
            durationMinutes: 90,
            feeUsd: 0,
            slot: 'evening',
          },
        ],
        [
          { name: 'Himalayan Bakery & Roastery', cuisine: 'Mountain Cafe', mealType: 'Breakfast', dish: 'Buckwheat pancakes & Kangra tea', area: 'Himachal Ridge', cost: 8 },
          { name: 'Tibetan Kitchen & Momos House', cuisine: 'Himalayan & Tibetan', mealType: 'Lunch', dish: 'Hand-folded thukpa & steamed momos', area: 'McLeod Ganj / Leh', cost: 11 },
          { name: 'Ganga Kinare Terrace', cuisine: 'Garhwali & Sattvic', mealType: 'Dinner', dish: 'Slow-cooked Himalayan lentils & millet rotis', area: 'Rishikesh', cost: 18 },
        ],
        { name: 'Cedar & Stone Himalayan Retreat', neighborhood: 'Mountain Valley Overlook', nightly: 125, highlight: 'Panoramic snow-peak balconies, warm hearth lounges, and wellness decks.' },
      ),
      makeRegion(
        'Western Coast, Mumbai & Goa',
        15.4909,
        73.8278,
        'Art Deco boulevards of Mumbai, ancient island rock caves, and palm-fringed beaches of Goa.',
        'Connect Mumbai and Goa via the scenic Konkan Railway or a 1-hour coastal flight.',
        [
          {
            placeName: 'Gateway of India, Elephanta Caves & Kala Ghoda',
            location: 'Mumbai, Maharashtra',
            description: 'Sail across Mumbai harbor to UNESCO rock-cut temple sculptures before strolling Victorian Gothic and Art Deco avenues.',
            whyVisit: 'Blends ancient carved heritage with India’s vibrant coastal metropolis.',
            durationMinutes: 180,
            feeUsd: 12,
            slot: 'morning',
          },
          {
            placeName: 'Old Goa Heritage Basilica & Fontainhas Latin Quarter',
            location: 'Panaji & Old Goa',
            description: 'Stroll ochre and indigo tiled lanes in Fontainhas and step inside 16th-century UNESCO cathedrals.',
            whyVisit: 'Unique Indo-Portuguese coastal architecture and relaxed artistry.',
            durationMinutes: 130,
            feeUsd: 4,
            slot: 'afternoon',
          },
          {
            placeName: 'South Goa Palm Cove & Arabian Sea Sunset',
            location: 'Palolem & Agonda, Goa',
            description: 'Unwind along golden crescent beaches lined with swaying palms and lantern-lit coastal seafood tables.',
            whyVisit: 'Offers an effortless tropical coastal interlude in your nationwide journey.',
            durationMinutes: 120,
            feeUsd: 0,
            slot: 'evening',
          },
        ],
        [
          { name: 'Irani Heritage Bakery', cuisine: 'Bombay Irani Cafe', mealType: 'Breakfast', dish: 'Bun maska & cardamom chai', area: 'South Mumbai', cost: 7 },
          { name: 'Konkan Spice Kitchen', cuisine: 'Goan & Malvani', mealType: 'Lunch', dish: 'Goan coconut fish curry & kokum solkadhi', area: 'Fontainhas, Goa', cost: 15 },
          { name: 'Arabian Sea Beachfront Grill', cuisine: 'Coastal Indian', mealType: 'Dinner', dish: 'Tandoori coastal prawns & appam', area: 'South Goa', cost: 24 },
        ],
        { name: 'Portuguese-Style Coastal Villa Resort', neighborhood: 'South Goa / South Mumbai', nightly: 135, highlight: 'Tropical garden courtyards steps from calm Arabian Sea shores.' },
      ),
      makeRegion(
        'Southern Backwaters, Temples & Hills',
        9.4981,
        76.3388,
        'Emerald Kerala backwaters, misty Munnar tea hills, Mysore palaces, and Hampi’s boulder-strewn temples.',
        'Combine short regional flights into Kochi or Bengaluru with scenic private drives through the Western Ghats.',
        [
          {
            placeName: 'Alleppey & Kumarakom Backwater Houseboat Cruise',
            location: 'Kerala Backwaters',
            description: 'Drift quietly through palm-shaded lagoons, paddy fields, and canal villages aboard a traditional Kettuvallam boat.',
            whyVisit: 'One of the most tranquil and iconic waterways anywhere in Asia.',
            durationMinutes: 190,
            feeUsd: 35,
            slot: 'morning',
          },
          {
            placeName: 'Munnar Tea Plantations & Hampi / Madurai Temple Heritage',
            location: 'Western Ghats & South India',
            description: 'Walk emerald terraced tea estates in the misty hills and marvel at towering Dravidian temple gopurams and carved stone chariots.',
            whyVisit: 'Captures the lush greenery and millennia-old architectural splendor of Southern India.',
            durationMinutes: 160,
            feeUsd: 10,
            slot: 'afternoon',
          },
          {
            placeName: 'Fort Kochi Chinese Fishing Nets & Kathakali Performance',
            location: 'Fort Kochi, Kerala',
            description: 'Watch sunset silhouettes over historic cantilevered fishing nets followed by classical Kerala dance-drama.',
            whyVisit: 'Rich spice-route history paired with coastal charm and living arts.',
            durationMinutes: 120,
            feeUsd: 10,
            slot: 'evening',
          },
        ],
        [
          { name: 'Malabar Filter Coffee House', cuisine: 'South Indian Classic', mealType: 'Breakfast', dish: 'Crisp masala dosa, idli & brass filter coffee', area: 'Kochi / Mysore', cost: 6 },
          { name: 'Kerala Sadya Leaf Kitchen', cuisine: 'Traditional Keralan', mealType: 'Lunch', dish: '20-dish banana-leaf Sadya feast', area: 'Alleppey', cost: 14 },
          { name: 'Fort Kochi Harbour Table', cuisine: 'Malabar Coastal', mealType: 'Dinner', dish: 'Moilee coconut stew & Malabar parotta', area: 'Fort Kochi', cost: 22 },
        ],
        { name: 'Backwater Lagoon Heritage Sanctuary', neighborhood: 'Kumarakom / Fort Kochi', nightly: 145, highlight: 'Private timber verandas overlooking calm emerald canals and spice gardens.' },
      ),
      makeRegion(
        'Eastern Heritage & Northeast Wonders',
        27.041,
        88.2663,
        'Darjeeling Himalayan tea gardens, Kolkata’s literary heritage, and Meghalaya’s mist-draped living root bridges.',
        'Fly into Kolkata, Bagdogra, or Guwahati to explore Eastern India’s culture and cloud-forest hills.',
        [
          {
            placeName: 'Darjeeling Tiger Hill Sunrise & Himalayan Toy Train',
            location: 'Darjeeling, West Bengal',
            description: 'Watch dawn illuminate Kanchenjunga’s snow peaks before riding the UNESCO narrow-gauge mountain railway past terraced tea estates.',
            whyVisit: 'Breathtaking Himalayan vistas paired with world-renowned first-flush tea heritage.',
            durationMinutes: 160,
            feeUsd: 12,
            slot: 'morning',
          },
          {
            placeName: 'Meghalaya Living Root Bridges & Shillong Waterfalls',
            location: 'Cherrapunji, Meghalaya',
            description: 'Descend lush forest trails to centuries-old bio-engineered root bridges spanning turquoise canyon streams.',
            whyVisit: 'A truly extraordinary natural and cultural wonder unique to Northeast India.',
            durationMinutes: 170,
            feeUsd: 8,
            slot: 'afternoon',
          },
          {
            placeName: 'Kolkata Victoria Memorial & Park Street Cultural Evening',
            location: 'Kolkata, West Bengal',
            description: 'Admire illuminated marble domes, historic bookstalls, and Bengal’s celebrated artistic and culinary salons.',
            whyVisit: 'India’s cultural and literary capital filled with warmth and grand heritage.',
            durationMinutes: 120,
            feeUsd: 6,
            slot: 'evening',
          },
        ],
        [
          { name: 'Glenary’s Heritage Tea Room', cuisine: 'Darjeeling Bakery & Tea', mealType: 'Breakfast', dish: 'First-flush Darjeeling tea & warm pastries', area: 'Darjeeling Mall', cost: 9 },
          { name: 'Bhojohori Manna', cuisine: 'Authentic Bengali', mealType: 'Lunch', dish: 'Shorshe fish & mishti doi', area: 'Kolkata', cost: 14 },
          { name: 'Tea Estate Bungalow Table', cuisine: 'Eastern Indian', mealType: 'Dinner', dish: 'Smoked bamboo-shoot curry & spiced tea infusion', area: 'Darjeeling / Shillong', cost: 20 },
        ],
        { name: 'Colonial Tea Estate Heritage Bungalow', neighborhood: 'Darjeeling Hills / Shillong', nightly: 130, highlight: 'Historic fireplace verandas set amidst sweeping mist-covered tea slopes.' },
      ),
    ],
  },

  JP: {
    summary: 'Tokyo & Mt. Fuji · Japanese Alps · Kyoto & Nara · Osaka & Hiroshima · Hokkaido & Islands',
    regions: [
      makeRegion(
        'Eastern Japan, Tokyo & Mount Fuji',
        35.6762,
        139.6503,
        'Imperial gardens, neon culinary districts, and serene reflections of snow-capped Mount Fuji.',
        'Glide effortlessly across the Kanto region via JR rail and express trains to Hakone & Kawaguchiko.',
        [
          { placeName: 'Meiji Jingu Cedar Forest & Shibuya Sky Panorama', location: 'Tokyo', description: 'Walk beneath towering forest torii gates before taking in sweeping city horizons toward Mount Fuji.', whyVisit: 'Captures Tokyo’s effortless harmony of ancient stillness and modern precision.', durationMinutes: 150, feeUsd: 16, slot: 'morning' },
          { placeName: 'Mount Fuji Five Lakes & Hakone Open-Air Sanctuary', location: 'Yamanashi & Hakone', description: 'Admire Mount Fuji across Lake Kawaguchiko and glide over volcanic valleys by mountain ropeway.', whyVisit: 'Iconic volcanic silhouette framed by hot-spring cedar forests.', durationMinutes: 180, feeUsd: 20, slot: 'afternoon' },
          { placeName: 'Ginza Lantern Alleys & Omoide Yokocho Tasting', location: 'Central Tokyo', description: 'Sample charcoal-grilled yakitori, seasonal sashimi, and craft cocktails in intimate timber-lined alleys.', whyVisit: 'Unmatched culinary craft across every price tier.', durationMinutes: 120, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Tsukiji Outer Market Counter', cuisine: 'Japanese Seafood', mealType: 'Breakfast', dish: 'Fresh uni & tamagoyaki', area: 'Tsukiji', cost: 18 },
          { name: 'Hakone Soba Atelier', cuisine: 'Handmade Soba', mealType: 'Lunch', dish: 'Cold mountain soba & crisp tempura', area: 'Hakone', cost: 22 },
          { name: 'Ginza Kaiseki Counter', cuisine: 'Seasonal Kaiseki', mealType: 'Dinner', dish: 'Chef’s seasonal multi-course tasting', area: 'Ginza', cost: 65 },
        ],
        { name: 'Minimalist Cedar Ryokan & City Sanctuary', neighborhood: 'Tokyo / Hakone Onsen', nightly: 240, highlight: 'Private hinoki soaking tubs and serene minimalist design.' },
      ),
      makeRegion(
        'Japanese Alps, Kanazawa & Takayama',
        36.5613,
        136.6562,
        'Samurai districts, Kenroku-en gardens, and thatched mountain villages in Shirakawa-go.',
        'Ride the Hokuriku Shinkansen directly into Kanazawa and connect via scenic alpine bus to Takayama.',
        [
          { placeName: 'Kenroku-en Garden & Kanazawa Samurai Quarter', location: 'Kanazawa, Ishikawa', description: 'Stroll one of Japan’s three great landscape gardens and historic gold-leaf artisan streets.', whyVisit: 'Preserved Edo-era refinement far from main crowds.', durationMinutes: 150, feeUsd: 5, slot: 'morning' },
          { placeName: 'Shirakawa-go Thatched Alpine Village', location: 'Gifu Prefecture', description: 'Walk among steep-roofed gassho-zukuri farmhouses nestled inside a dramatic river valley.', whyVisit: 'UNESCO mountain architecture surrounded by crisp alpine peaks.', durationMinutes: 150, feeUsd: 6, slot: 'afternoon' },
          { placeName: 'Takayama Old Town Sake Breweries', location: 'Takayama', description: 'Taste cedar-aged mountain sake along preserved dark-wood merchant lanes at dusk.', whyVisit: 'Intimate mountain craftsmanship and warm local hospitality.', durationMinutes: 110, feeUsd: 10, slot: 'evening' },
        ],
        [
          { name: 'Omicho Market Morning Bowl', cuisine: 'Sea of Japan Seafood', mealType: 'Breakfast', dish: 'Kaisendon seafood rice bowl', area: 'Kanazawa', cost: 16 },
          { name: 'Hida Beef Hearth Grill', cuisine: 'Alpine Japanese', mealType: 'Lunch', dish: 'Seared Hida wagyu over magnolia leaf', area: 'Takayama', cost: 34 },
          { name: 'Higashi Chaya Teahouse Dining', cuisine: 'Kaga Kaiseki', mealType: 'Dinner', dish: 'Seasonal Kaga vegetables & sake pairing', area: 'Kanazawa', cost: 48 },
        ],
        { name: 'Alpine Hot-Spring Ryokan', neighborhood: 'Takayama / Kanazawa', nightly: 220, highlight: 'Open-air mountain onsen baths and tatami garden suites.' },
      ),
      makeRegion(
        'Kansai Heartland: Kyoto, Nara & Osaka',
        35.0116,
        135.7681,
        'Vermilion mountain shrines, ancient Nara temples, and Osaka’s lively culinary canals.',
        'Base along the Kansai rail network—Kyoto, Nara, and Osaka sit within 30–45 minutes of one another.',
        [
          { placeName: 'Fushimi Inari Dawn Ascent & Arashiyama Bamboo Grove', location: 'Kyoto', description: 'Hike quiet cedar trails lined with thousands of vermilion torii gates and riverside Zen temples.', whyVisit: 'Spiritual heart of traditional Japanese architecture and gardens.', durationMinutes: 170, feeUsd: 6, slot: 'morning' },
          { placeName: 'Nara Todai-ji Great Buddha & Sacred Deer Park', location: 'Nara', description: 'Step inside one of the world’s largest wooden temple halls framed by ancient moss lanterns.', whyVisit: 'Japan’s first permanent capital rich in eighth-century heritage.', durationMinutes: 140, feeUsd: 8, slot: 'afternoon' },
          { placeName: 'Gion Lantern Stroll & Osaka Dotonbori Culinary Walk', location: 'Kyoto & Osaka', description: 'Admire wooden machiya teahouses before feasting on sizzling okonomiyaki and takoyaki.', whyVisit: 'Pairs serene heritage twilight with Japan’s liveliest food culture.', durationMinutes: 130, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Kyoto Matcha & Wagashi Parlor', cuisine: 'Traditional Tea House', mealType: 'Breakfast', dish: 'Uji matcha & handmade seasonal sweet', area: 'Higashiyama', cost: 12 },
          { name: 'Nishiki Market Tasting Trail', cuisine: 'Kyoto Specialties', mealType: 'Lunch', dish: 'Yuba tofu & grilled unagi', area: 'Central Kyoto', cost: 20 },
          { name: 'Pontocho Riverside Dining', cuisine: 'Kansai Cuisine', mealType: 'Dinner', dish: 'Obanzai seasonal plates & sake', area: 'Kamogawa River', cost: 42 },
        ],
        { name: 'Restored Machiya Courtyard Sanctuary', neighborhood: 'Kyoto Higashiyama', nightly: 235, highlight: 'Private moss-garden views and quiet lantern-lit stone lanes.' },
      ),
      makeRegion(
        'Western Japan: Hiroshima, Miyajima & Seto Inland Sea',
        34.296,
        132.3198,
        'Floating island torii gates, poignant peace memorials, and contemporary art islands across calm seas.',
        'Ride the Sanyo Shinkansen west to Hiroshima and board scenic Seto Inland ferries.',
        [
          { placeName: 'Miyajima Island Floating Torii & Mount Misen', location: 'Itsukushima, Hiroshima', description: 'Cross by ferry to the iconic crimson sea shrine and ascend forested peaks overlooking island bays.', whyVisit: 'Celebrated for centuries as one of Japan’s three most scenic views.', durationMinutes: 180, feeUsd: 12, slot: 'morning' },
          { placeName: 'Hiroshima Peace Memorial Park & Naoshima Art Trail', location: 'Hiroshima & Seto Sea', description: 'Reflect at the moving Peace Park museum and explore serene seaside contemporary architecture.', whyVisit: 'Deep historical resonance balanced with extraordinary island tranquility.', durationMinutes: 150, feeUsd: 10, slot: 'afternoon' },
          { placeName: 'Hiroshima Waterfront Oyster & Okonomiyaki Evening', location: 'Hiroshima', description: 'Savor freshly harvested Seto Inland oysters and layered Hiroshima-style savory pancakes.', whyVisit: 'Distinct regional culinary pride along calm harbor waters.', durationMinutes: 110, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Miyajima Momiji Bakery', cuisine: 'Island Bakery', mealType: 'Breakfast', dish: 'Warm maple-leaf pastries & drip coffee', area: 'Miyajima Pier', cost: 10 },
          { name: 'Seto Inland Oyster House', cuisine: 'Coastal Seafood', mealType: 'Lunch', dish: 'Grilled Miyajima oysters & conger eel rice', area: 'Miyajima', cost: 24 },
          { name: 'Okonomimura Counter', cuisine: 'Hiroshima Regional', mealType: 'Dinner', dish: 'Layered Hiroshima okonomiyaki', area: 'Central Hiroshima', cost: 18 },
        ],
        { name: 'Inland Sea Island Pavilion', neighborhood: 'Miyajima Waterfront', nightly: 230, highlight: 'Tidal shrine views at dawn before day ferries arrive.' },
      ),
      makeRegion(
        'Northern Wilderness: Hokkaido National Parks & Sapporo',
        43.0618,
        141.3545,
        'Volcanic calderas, alpine flower fields, crisp powder snow, and fresh northern seafood markets.',
        'Fly direct to New Chitose or ride the Hokkaido Shinkansen north for wide-open coastal and mountain drives.',
        [
          { placeName: 'Furano Lavender Ridges & Biei Blue Pond', location: 'Central Hokkaido', description: 'Explore luminous mineral-blue forest ponds and sweeping patchwork valleys beneath volcanic peaks.', whyVisit: 'Showcases Japan’s untamed northern wilderness and seasonal drama.', durationMinutes: 160, feeUsd: 5, slot: 'morning' },
          { placeName: 'Otaru Historic Canal & Glassblowing Studios', location: 'Otaru, Hokkaido', description: 'Stroll stone-warehouse canals lit by oil lamps and artisan glassware ateliers.', whyVisit: 'Romantic maritime port heritage with exceptional sushi.', durationMinutes: 140, feeUsd: 0, slot: 'afternoon' },
          { placeName: 'Sapporo Ramen Alley & Soup Curry Dining', location: 'Sapporo', description: 'Warm up with rich miso ramen and aromatic Hokkaido spice curries.', whyVisit: 'Japan’s northern culinary capital famed for dairy, seafood, and broths.', durationMinutes: 110, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Nijo Morning Market', cuisine: 'Hokkaido Seafood', mealType: 'Breakfast', dish: 'Hokkaido crab & sea urchin bowl', area: 'Sapporo', cost: 22 },
          { name: 'Otaru Canal Sushi Counter', cuisine: 'Northern Edomae', mealType: 'Lunch', dish: 'Seasonal northern nigiri set', area: 'Otaru', cost: 32 },
          { name: 'Susukino Miso Hearth', cuisine: 'Hokkaido Classic', mealType: 'Dinner', dish: 'Rich Sapporo miso ramen & grilled scallops', area: 'Sapporo', cost: 20 },
        ],
        { name: 'Northern Forest Onsen Lodge', neighborhood: 'Jozankei / Sapporo', nightly: 215, highlight: 'Steaming cedar mineral springs overlooking birch forests.' },
      ),
    ],
  },

  IT: {
    summary: 'Northern Lakes & Dolomites · Venice · Tuscany & Florence · Rome · Amalfi & Sicily',
    regions: [
      makeRegion(
        'Northern Lakes & Dolomites Peaks',
        45.984,
        9.257,
        'Lake Como stone villas, wooden Riva boats, and rose-gold Dolomites limestone spires.',
        'Connect Milan, Lake Como, and the Dolomites effortlessly via Trenitalia rail and scenic alpine drives.',
        [
          { placeName: 'Villa del Balbianello & Lake Como Wooden Boat Cruise', location: 'Bellagio & Lenno, Lombardy', description: 'Glide across mirror-calm indigo waters between botanical lakeside estates and cypress promontories.', whyVisit: 'Timeless Italian lake elegance framed by misty Alpine ridges.', durationMinutes: 170, feeUsd: 26, slot: 'morning' },
          { placeName: 'Dolomites Seceda Ridge & Alpine Meadow Walk', location: 'South Tyrol', description: 'Ascend by panoramic cableway to jagged cathedral-like peaks above emerald meadows.', whyVisit: 'Among Europe’s most dramatic mountain panoramas.', durationMinutes: 160, feeUsd: 32, slot: 'afternoon' },
          { placeName: 'Bellagio Candlelit Lakeside Aperitivo', location: 'Lake Como', description: 'Unwind on a carved stone terrace with Franciacorta sparkling wine as Alpine dusk settles.', whyVisit: 'Effortless northern Italian evening grace.', durationMinutes: 100, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Pasticceria Bellagio', cuisine: 'Lombard Cafe', mealType: 'Breakfast', dish: 'Cornetto al pistacchio & cappuccino', area: 'Bellagio', cost: 10 },
          { name: 'Rifugio Alpine Kitchen', cuisine: 'Alto Adige', mealType: 'Lunch', dish: 'Canederli & speck alpine board', area: 'Dolomites', cost: 26 },
          { name: 'Terrazza Lago', cuisine: 'Northern Italian', mealType: 'Dinner', dish: 'Perch risotto & Franciacorta', area: 'Lake Como', cost: 52 },
        ],
        { name: 'Historic Lake Como Stone Villa', neighborhood: 'Bellagio / Tremezzo', nightly: 295, highlight: 'Terraced cypress gardens and private lakeside mooring.' },
      ),
      makeRegion(
        'Venice Lagoon & Veneto Heritage',
        45.4408,
        12.3155,
        'Marble Grand Canal palazzi, Murano glass ateliers, and quiet twilight bridges.',
        'Arrive directly at Santa Lucia station by high-speed Frecciarossa rail and explore entirely by foot and vaporetto.',
        [
          { placeName: 'St. Mark’s Basilica Dawn & Doge’s Palace', location: 'San Marco, Venice', description: 'Admire golden Byzantine mosaics and cross the Bridge of Sighs before midday crowds gather.', whyVisit: 'Unrivaled maritime republic splendor floating over the lagoon.', durationMinutes: 160, feeUsd: 30, slot: 'morning' },
          { placeName: 'Murano Glassblowers & Burano Painted Canals', location: 'Venetian Lagoon', description: 'Sail across serene lagoon waters to master glass furnaces and brightly painted fishermen’s islands.', whyVisit: 'Living Venetian craft traditions beyond the main piazza.', durationMinutes: 160, feeUsd: 12, slot: 'afternoon' },
          { placeName: 'Dorsoduro Cicchetti & Sunset Gondola Drift', location: 'Venice', description: 'Sample Venetian small plates along quiet canals before drifting beneath arched stone bridges.', whyVisit: 'Captures Venice at its most atmospheric and intimate.', durationMinutes: 120, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Caffè Florian Salon', cuisine: 'Historic Venetian', mealType: 'Breakfast', dish: 'Espresso & Venetian brioche', area: 'San Marco', cost: 14 },
          { name: 'Osteria alle Testiere', cuisine: 'Lagoon Seafood', mealType: 'Lunch', dish: 'Sarde in saor & Adriatic sea bass', area: 'Castello', cost: 38 },
          { name: 'Cantina Do Spade', cuisine: 'Venetian Cicchetti', mealType: 'Dinner', dish: 'Baccalà mantecato & lagoon risotto', area: 'Rialto', cost: 34 },
        ],
        { name: 'Canal-Front Venetian Palazzo', neighborhood: 'Dorsoduro / San Marco', nightly: 270, highlight: 'Murano chandeliers and private water-taxi pier.' },
      ),
      makeRegion(
        'Florence & Tuscan Cypress Valleys',
        43.7696,
        11.2558,
        'Renaissance domes, Chianti hilltop vineyards, and sun-washed Val d’Orcia stone roads.',
        'Base in Florence via high-speed train and weave through Siena, San Gimignano, and Val d’Orcia by scenic drive.',
        [
          { placeName: 'Uffizi Gallery & Florence Duomo Terraces', location: 'Florence, Tuscany', description: 'Stand before Botticelli masterpieces and climb Brunelleschi’s terracotta dome.', whyVisit: 'Cradle of the Italian Renaissance in walkable perfection.', durationMinutes: 170, feeUsd: 28, slot: 'morning' },
          { placeName: 'Val d’Orcia Cypress Estates & Siena Piazza del Campo', location: 'Southern Tuscany', description: 'Taste Brunello vintages at a hilltop stone cellar overlooking rolling olive groves.', whyVisit: 'Postcard Tuscan countryside and living medieval hill towns.', durationMinutes: 180, feeUsd: 24, slot: 'afternoon' },
          { placeName: 'Oltrarno Artisan Quarter & Piazzale Michelangelo Sunset', location: 'Florence', description: 'Watch warm sunset light wash over the Arno bridges before an authentic Tuscan supper.', whyVisit: 'Unforgettable golden-hour panorama over Florence.', durationMinutes: 120, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Ditta Artigianale', cuisine: 'Florentine Roastery', mealType: 'Breakfast', dish: 'Artisan pastry & single-origin espresso', area: 'Oltrarno', cost: 10 },
          { name: 'Pienza Hilltop Osteria', cuisine: 'Tuscan Farmhouse', mealType: 'Lunch', dish: 'Pici cacio e pepe & aged pecorino', area: 'Val d’Orcia', cost: 28 },
          { name: 'Trattoria Cammillo', cuisine: 'Classic Florentine', mealType: 'Dinner', dish: 'Ribollita & truffle tagliolini', area: 'Santo Spirito', cost: 48 },
        ],
        { name: 'Restored Tuscan Vineyard Estate', neighborhood: 'Oltrarno / Val d’Orcia', nightly: 255, highlight: 'Stone courtyard pools surrounded by ancient olive groves.' },
      ),
      makeRegion(
        'Rome & Eternal Antiquities',
        41.9028,
        12.4964,
        'Ancient imperial amphitheaters, Baroque marble fountains, and lantern-lit Trastevere trattorias.',
        'Reach Rome Termini in 90 minutes from Florence by high-speed rail and explore historic quarters on foot.',
        [
          { placeName: 'Colosseum Arena Floor & Roman Forum Walk', location: 'Historic Center, Rome', description: 'Trace two millennia of imperial civic life across marble triumphal arches and Palatine Hill gardens.', whyVisit: 'Unmatched open-air museum of classical civilization.', durationMinutes: 170, feeUsd: 26, slot: 'morning' },
          { placeName: 'Vatican Museums, Sistine Chapel & Pantheon', location: 'Rome', description: 'Gaze up at Michelangelo’s frescoed ceiling and the Pantheon’s sunlit ancient oculus.', whyVisit: 'Pinnacle of human art and engineering in one walking loop.', durationMinutes: 170, feeUsd: 28, slot: 'afternoon' },
          { placeName: 'Trastevere Cobblestone Promenade & Roman Supper', location: 'Trastevere, Rome', description: 'Stroll ivy-draped alleys and lively piazzas for classic cacio e pepe and gelato.', whyVisit: 'Warm, neighborhood soul of the Eternal City after dusk.', durationMinutes: 120, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Sant’Eustachio Il Caffè', cuisine: 'Roman Espresso Bar', mealType: 'Breakfast', dish: 'Maritozzo cream bun & gran caffè', area: 'Pantheon', cost: 9 },
          { name: 'Roscioli Salumeria', cuisine: 'Roman Deli & Kitchen', mealType: 'Lunch', dish: 'Carbonara & burrata with heirloom tomatoes', area: 'Campo de’ Fiori', cost: 34 },
          { name: 'Armando al Pantheon', cuisine: 'Traditional Roman', mealType: 'Dinner', dish: 'Artichokes alla Romana & amatriciana', area: 'Centro Storico', cost: 46 },
        ],
        { name: 'Boutique Roman Palazzo Suite', neighborhood: 'Monti / Piazza Navona', nightly: 260, highlight: 'Rooftop bell-tower views and marble-columned salons.' },
      ),
      makeRegion(
        'Amalfi Coast, Capri & Southern Sicily',
        40.6333,
        14.6029,
        'Cliffside lemon terraces, Tyrrhenian sea caves, and sunlit Baroque towns of Taormina & Noto.',
        'Ride south to Naples by high-speed train, ferry along Positano & Capri, and connect easily to Sicily.',
        [
          { placeName: 'Path of the Gods Cliff Trail & Positano Ferry', location: 'Amalfi Coast, Campania', description: 'Walk high Mediterranean terraces fragrant with wild thyme before sailing beneath sheer coastal cliffs.', whyVisit: 'Dramatic meeting of vertical limestone cliffs and sapphire sea.', durationMinutes: 170, feeUsd: 16, slot: 'morning' },
          { placeName: 'Ravello Villa Cimbrone & Capri Sea Caves', location: 'Ravello & Capri', description: 'Stand on the Terrace of Infinity overlooking the gulf and cruise past towering Faraglioni sea stacks.', whyVisit: 'Iconic southern Italian glamour and botanical splendor.', durationMinutes: 160, feeUsd: 22, slot: 'afternoon' },
          { placeName: 'Taormina Greek Theatre & Sicilian Coastal Dinner', location: 'Sicily / Amalfi', description: 'Take in twilight coastal vistas framed by Mount Etna before dining on fresh citrus seafood.', whyVisit: 'Rich Mediterranean warmth across Italy’s sunlit south.', durationMinutes: 120, feeUsd: 14, slot: 'evening' },
        ],
        [
          { name: 'Pasticceria Sal De Riso', cuisine: 'Amalfi Pastry', mealType: 'Breakfast', dish: 'Delizia al limone & espresso', area: 'Amalfi Coast', cost: 11 },
          { name: 'Da Adolfo Cove Kitchen', cuisine: 'Campanian Coastal', mealType: 'Lunch', dish: 'Lemon-leaf grilled mozzarella & seafood pasta', area: 'Positano Cove', cost: 32 },
          { name: 'Terrazza Ravello', cuisine: 'Southern Italian', mealType: 'Dinner', dish: 'Scialatielli ai frutti di mare & local white wine', area: 'Ravello', cost: 50 },
        ],
        { name: 'Cliffside Lemon-Grove Sanctuary', neighborhood: 'Ravello / Positano', nightly: 290, highlight: 'Sea-facing stone infinity terraces perched above the Tyrrhenian.' },
      ),
    ],
  },

  TH: {
    summary: 'Bangkok & Ayutthaya · Northern Chiang Mai & Chiang Rai · Krabi & Andaman · Gulf Islands',
    regions: [
      makeRegion(
        'Central Plains: Bangkok & Ancient Ayutthaya',
        13.7563,
        100.5018,
        'Gilded riverfront palaces, ancient brick temple ruins, and celebrated street-food night markets.',
        'Glide along the Chao Phraya river ferries and take a 1-hour scenic train north to Ayutthaya.',
        [
          { placeName: 'Grand Palace, Wat Pho & Chao Phraya Longtail Boat', location: 'Bangkok', description: 'Marvel at emerald spires and reclining gold Buddhas before winding through quiet historic khlong canals.', whyVisit: 'Royal architectural brilliance pulsing with riverfront life.', durationMinutes: 170, feeUsd: 18, slot: 'morning' },
          { placeName: 'Ayutthaya Ancient Kingdom Temple Ruins', location: 'Ayutthaya', description: 'Cycle among fourteenth-century UNESCO prangs and banyan-entwined sandstone sanctuaries.', whyVisit: 'Evocative former royal capital of Siam.', durationMinutes: 160, feeUsd: 8, slot: 'afternoon' },
          { placeName: 'Yaowarat Lantern Street Food & River Rooftop', location: 'Bangkok', description: 'Taste sizzling wok classics followed by serene river views above Wat Arun.', whyVisit: 'World-renowned culinary energy from street stalls to sky-high lounges.', durationMinutes: 120, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Old Town Boat Noodle & Coffee House', cuisine: 'Thai Heritage', mealType: 'Breakfast', dish: 'Jok rice porridge & Thai iced coffee', area: 'Rattanakosin', cost: 5 },
          { name: 'Supanniga Riverfront', cuisine: 'Eastern Thai', mealType: 'Lunch', dish: 'Crab omelet & Massaman curry', area: 'Chao Phraya', cost: 18 },
          { name: 'Yaowarat Tasting Walk', cuisine: 'Bangkok Street Classics', mealType: 'Dinner', dish: 'Charcoal pad see ew & mango sticky rice', area: 'Chinatown', cost: 14 },
        ],
        { name: 'Chao Phraya Riverfront Sanctuary', neighborhood: 'Bangkok Riverside', nightly: 135, highlight: 'Private river shuttle piers and teak-clad garden suites.' },
      ),
      makeRegion(
        'Northern Lanna: Chiang Mai, Pai & Chiang Rai',
        18.7883,
        98.9853,
        'Misty mountain temples, ethical elephant highlands, and lantern-lit northern night bazaars.',
        'Fly 1 hour north from Bangkok or take the sleeper train into Chiang Mai’s mountain valley.',
        [
          { placeName: 'Doi Suthep Golden Mountain Temple & Old Moat Quarter', location: 'Chiang Mai', description: 'Climb the Naga serpent stairs at morning chant hour overlooking misty northern valleys.', whyVisit: 'Soulful Lanna artistry and tranquil mountain spirituality.', durationMinutes: 160, feeUsd: 5, slot: 'morning' },
          { placeName: 'Ethical Elephant Highland Sanctuary & Tea Hills', location: 'Northern Highlands', description: 'Spend an unhurried afternoon observing rescued elephants roaming forested streams.', whyVisit: 'Deeply meaningful wildlife conservation in lush northern valleys.', durationMinutes: 180, feeUsd: 45, slot: 'afternoon' },
          { placeName: 'Chiang Mai Night Bazaar & Lanna Craft Stroll', location: 'Chiang Mai', description: 'Browse handwoven textiles, lacquerware, and steaming bowls of northern Khao Soi.', whyVisit: 'Warm community charm and artisanal craftsmanship.', durationMinutes: 120, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Nimman Specialty Roasters', cuisine: 'Northern Thai Coffee', mealType: 'Breakfast', dish: 'Doi Chang pour-over & coconut waffles', area: 'Chiang Mai', cost: 7 },
          { name: 'Khao Soi Khun Yai', cuisine: 'Lanna Northern', mealType: 'Lunch', dish: 'Golden coconut curry Khao Soi noodles', area: 'Old City', cost: 6 },
          { name: 'Huen Muan Jai Courtyard', cuisine: 'Authentic Lanna', mealType: 'Dinner', dish: 'Northern herb platter & grilled river fish', area: 'Chiang Mai', cost: 16 },
        ],
        { name: 'Teak Courtyard Lanna Retreat', neighborhood: 'Chiang Mai Old Quarter', nightly: 115, highlight: 'Frangipani garden pools and handcrafted northern timber interiors.' },
      ),
      makeRegion(
        'Andaman Coast: Krabi, Railay & Phi Phi Islands',
        8.0863,
        98.9063,
        'Soaring limestone karsts, emerald coral lagoons, and secluded longtail boat beaches.',
        'Fly direct into Krabi or Phuket and glide between islands via early-morning private longtail boats.',
        [
          { placeName: 'Railay Peninsula Cliffs & Phra Nang Lagoon', location: 'Krabi, Andaman Sea', description: 'Arrive by boat beneath towering karst pillars to swim in clear turquoise coves.', whyVisit: 'Thailand’s most dramatic limestone coastline.', durationMinutes: 180, feeUsd: 12, slot: 'morning' },
          { placeName: 'Hong Islands Emerald Lagoon Kayak', location: 'Andaman Marine Park', description: 'Paddle gently through sheltered cliff-ringed lagoons teeming with tropical reef fish.', whyVisit: 'Pristine marine sanctuary away from busy piers.', durationMinutes: 170, feeUsd: 24, slot: 'afternoon' },
          { placeName: 'Andaman Sunset Beachfront Dining', location: 'Ao Nang / Koh Lanta', description: 'Watch fiery tropical skies melt into the Andaman Sea over freshly grilled lime seafood.', whyVisit: 'Pure tropical serenity at day’s end.', durationMinutes: 110, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Seaside Tropical Fruit Pavilion', cuisine: 'Island Fresh', mealType: 'Breakfast', dish: 'Fresh mango, passionfruit & coconut pancakes', area: 'Railay', cost: 8 },
          { name: 'Beachside Longtail Kitchen', cuisine: 'Southern Thai', mealType: 'Lunch', dish: 'Green papaya som tum & grilled seabass', area: 'Krabi Coast', cost: 14 },
          { name: 'The Grotto Limestone Dining', cuisine: 'Coastal Thai', mealType: 'Dinner', dish: 'Red curry tiger prawns & lemongrass soup', area: 'Railay Beach', cost: 28 },
        ],
        { name: 'Limestone Cliffside Tropical Pavilion', neighborhood: 'Railay / Koh Lanta', nightly: 165, highlight: 'Private plunge pools tucked inside lush jungle palms.' },
      ),
      makeRegion(
        'Gulf Islands & Khao Sok Rainforest',
        9.512,
        100.0136,
        'Ancient floating rainforest lakes and tranquil palm bays across Koh Samui and Koh Tao.',
        'Connect seamlessly from Krabi overland through Khao Sok National Park to Gulf ferries.',
        [
          { placeName: 'Cheow Lan Lake Floating Rafts & Jungle Mist', location: 'Khao Sok National Park', description: 'Wake amid one of the world’s oldest evergreen rainforests as gibbons call across emerald cliffs.', whyVisit: 'Extraordinary wilderness contrast to Thailand’s beaches and cities.', durationMinutes: 180, feeUsd: 20, slot: 'morning' },
          { placeName: 'Koh Samui & Ang Thong Marine Archipelago Cruise', location: 'Gulf of Thailand', description: 'Sail past 42 emerald islets, hidden inland lagoons, and white-sand coral coves.', whyVisit: 'Sun-drenched island hopping in calm Gulf waters.', durationMinutes: 170, feeUsd: 28, slot: 'afternoon' },
          { placeName: 'Fisherman’s Village Lantern Night Promenade', location: 'Bophut, Koh Samui', description: 'Dine feet-in-the-sand along historic wooden shophouses glowing with warm paper lanterns.', whyVisit: 'Relaxed coastal hospitality with memorable island flavors.', durationMinutes: 110, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Rainforest Lake Deck', cuisine: 'Southern Thai', mealType: 'Breakfast', dish: 'Warm banana roti & jungle coffee', area: 'Khao Sok', cost: 7 },
          { name: 'Island Coconut Grill', cuisine: 'Gulf Seafood', mealType: 'Lunch', dish: 'Chargrilled snapper with chili-lime sauce', area: 'Koh Samui', cost: 16 },
          { name: 'Bophut Seaside Table', cuisine: 'Contemporary Thai', mealType: 'Dinner', dish: 'Tom kha gai & roasted duck red curry', area: 'Fisherman’s Village', cost: 26 },
        ],
        { name: 'Palm Cove Oceanfront Villa', neighborhood: 'Bophut / Koh Samui', nightly: 175, highlight: 'Quiet beachfront suites with sunset horizon decks.' },
      ),
    ],
  },

  AE: {
    summary: 'Dubai Skyline & Old Creek · Abu Dhabi Cultural Island · Liwa Empty Quarter · Ras Al Khaimah & Hajar Peaks · Fujairah Reef Coast',
    regions: [
      makeRegion(
        'Dubai Skyline, Old Creek & Desert Conservation',
        25.2048,
        55.2708,
        'Historic wind-tower alleys along Dubai Creek, visionary skyline landmarks, and red-dune gazelle reserves.',
        'Glide seamlessly across Dubai via the driverless Metro and cross the Creek by traditional wooden abra.',
        [
          { placeName: 'Al Fahidi Wind-Tower Quarter & Dubai Creek Abra', location: 'Old Dubai', description: 'Stroll shaded coral-stone courtyards and spice souks before crossing the water by heritage wooden boat.', whyVisit: 'Reveals the warm maritime heritage behind Dubai’s modern skyline.', durationMinutes: 140, feeUsd: 4, slot: 'morning' },
          { placeName: 'Museum of the Future & Burj Khalifa Panorama', location: 'Downtown Dubai', description: 'Step inside calligraphic architectural curves before taking in sweeping Gulf and desert vistas from above.', whyVisit: 'World-defining contemporary architecture and skyline spectacle.', durationMinutes: 150, feeUsd: 48, slot: 'afternoon' },
          { placeName: 'Dubai Desert Conservation Reserve Lantern Dinner', location: 'Arabian Desert', description: 'Traverse crimson dunes watching Arabian oryx before a tranquil starlit Emirati feast.', whyVisit: 'Unforgettable desert silence just 45 minutes from the city.', durationMinutes: 160, feeUsd: 85, slot: 'evening' },
        ],
        [
          { name: 'Arabian Tea House', cuisine: 'Emirati Heritage', mealType: 'Breakfast', dish: 'Emirati breakfast tray & cardamom karak', area: 'Al Fahidi', cost: 18 },
          { name: 'Orfali Bros Bistro', cuisine: 'Modern Levantine-Gulf', mealType: 'Lunch', dish: 'Corn bomb & spiced lamb flatbread', area: 'Jumeirah', cost: 42 },
          { name: 'Al Maha Desert Terrace', cuisine: 'Arabian Fine Dining', mealType: 'Dinner', dish: 'Slow-cooked lamb ouzi & saffron dates', area: 'Desert Reserve', cost: 68 },
        ],
        { name: 'Arabian Desert & Gulf Sanctuary', neighborhood: 'Downtown / Dubai Conservation Reserve', nightly: 360, highlight: 'Private desert infinity pools and sweeping skyline views.' },
      ),
      makeRegion(
        'Abu Dhabi Cultural District & Liwa Empty Quarter',
        24.4539,
        54.3773,
        'Grand white marble domes, Louvre Abu Dhabi galleries, Saadiyat beaches, and towering Liwa dunes.',
        'Reach Abu Dhabi in 90 minutes along Sheikh Zayed Road and explore Saadiyat Island and Al Ain oasis.',
        [
          { placeName: 'Sheikh Zayed Grand Mosque Morning Light', location: 'Abu Dhabi', description: 'Walk across inlaid floral marble courtyards framed by reflective emerald pools and 82 white domes.', whyVisit: 'One of the grandest architectural monuments of the modern world.', durationMinutes: 135, feeUsd: 0, slot: 'morning' },
          { placeName: 'Louvre Abu Dhabi & Qasr Al Watan Palace', location: 'Saadiyat & Corniche', description: 'Experience rain-of-light galleries overlooking turquoise waters and the carved halls of the Presidential Palace.', whyVisit: 'Unrivaled cultural dialogue between East and West.', durationMinutes: 170, feeUsd: 32, slot: 'afternoon' },
          { placeName: 'Liwa Oasis & Rub’ al Khali Towering Dunes', location: 'Al Dhafra Desert', description: 'Watch sunset paint 300-meter golden dunes of the Empty Quarter in deep amber glow.', whyVisit: 'True monumental Arabian desert wilderness.', durationMinutes: 150, feeUsd: 40, slot: 'evening' },
        ],
        [
          { name: 'Erth & Saadiyat Roastery', cuisine: 'Contemporary Emirati', mealType: 'Breakfast', dish: 'Chebab saffron pancakes & Arabic coffee', area: 'Saadiyat Island', cost: 19 },
          { name: 'Fouquet’s Louvre Terrace', cuisine: 'Franco-Arabian', mealType: 'Lunch', dish: 'Gulf sea bass & citrus herb salad', area: 'Louvre Abu Dhabi', cost: 48 },
          { name: 'Qasr Al Sarab Dune Pavilion', cuisine: 'Desert Heritage Grill', mealType: 'Dinner', dish: 'Chargrilled Gulf prawns & smoked lamb', area: 'Liwa Desert', cost: 72 },
        ],
        { name: 'Qasr Al Sarab / Saadiyat Beach Sanctuary', neighborhood: 'Saadiyat Island / Liwa', nightly: 395, highlight: 'Fortress-style desert sanctuary amidst soaring Empty Quarter sands.' },
      ),
      makeRegion(
        'Northern Emirates: Ras Al Khaimah, Sharjah & Fujairah',
        25.7895,
        55.9432,
        'Soaring Jebel Jais mountain ridges, Sharjah art foundations, and Fujairah’s Indian Ocean coral reefs.',
        'Drive the scenic Hajar Mountain highways looping Sharjah, Ras Al Khaimah, and east-coast Fujairah.',
        [
          { placeName: 'Jebel Jais Mountain Ridge & Viewing Deck', location: 'Ras Al Khaimah', description: 'Ascend the UAE’s highest Hajar peak for cool mountain air and dramatic craggy desert canyons.', whyVisit: 'Unexpected alpine desert topography overlooking the Gulf.', durationMinutes: 160, feeUsd: 12, slot: 'morning' },
          { placeName: 'Sharjah Art Foundation & Rain Room', location: 'Heart of Sharjah', description: 'Explore restored coral-stone heritage alleys housing acclaimed Middle Eastern contemporary art.', whyVisit: 'UNESCO-recognized cultural capital of the Arab world.', durationMinutes: 140, feeUsd: 14, slot: 'afternoon' },
          { placeName: 'Fujairah Snoopy Island Reef & East Coast Twilight', location: 'Fujairah, Gulf of Oman', description: 'Snorkel beside sea turtles along the tranquil Indian Ocean shore before coastal seafood dining.', whyVisit: 'Relaxed mountainous oceanfront contrasting the western Gulf.', durationMinutes: 140, feeUsd: 20, slot: 'evening' },
        ],
        [
          { name: '1484 by Puro Mountain Terrace', cuisine: 'Highland Bistro', mealType: 'Breakfast', dish: 'Shakshuka & flatbread at 1,484m elevation', area: 'Jebel Jais', cost: 22 },
          { name: 'Fen Courtyard Cafe', cuisine: 'Levantine-Emirati', mealType: 'Lunch', dish: 'Spiced pomegranate salad & grilled halloumi', area: 'Sharjah', cost: 20 },
          { name: 'East Coast Marine Grill', cuisine: 'Gulf of Oman Seafood', mealType: 'Dinner', dish: 'Whole roasted local hammour & saffron rice', area: 'Fujairah', cost: 38 },
        ],
        { name: 'Ritz-Carlton Al Wadi / Fujairah Coastal Retreat', neighborhood: 'Ras Al Khaimah / Al Aqah Coast', nightly: 310, highlight: 'Private pool villas tucked between terracotta dunes and Indian Ocean reefs.' },
      ),
    ],
  },

  SA: {
    summary: 'AlUla & Hegra Canyons · Riyadh & Diriyah · Jeddah Al-Balad & Red Sea · Asir Misty Highlands',
    regions: [
      makeRegion(
        'AlUla Sandstone Canyons & Hegra Heritage',
        26.6174,
        37.9232,
        'Monumental Nabataean rock-cut tombs, Maraya mirrored canyon hall, and lush date-palm oasis trails.',
        'Fly direct into AlUla International Airport and explore heritage reserves via electric eco-shuttles.',
        [
          { placeName: 'Hegra UNESCO Nabataean Tombs & Jabal Ikmah', location: 'AlUla', description: 'Stand before colossal carved sandstone monuments and open-air libraries of ancient desert inscriptions.', whyVisit: 'Extraordinary archaeological preservation set in serene golden canyons.', durationMinutes: 180, feeUsd: 28, slot: 'morning' },
          { placeName: 'AlUla Old Town Oasis Trail & Maraya Hall', location: 'Ashar Valley', description: 'Stroll fragrant citrus and date-palm groves before admiring the mirrored architectural marvel nestled in canyon walls.', whyVisit: 'Seamless union of ancient caravan oasis and contemporary design.', durationMinutes: 150, feeUsd: 16, slot: 'afternoon' },
          { placeName: 'Elephant Rock Twilight & Gharameel Stargazing', location: 'AlUla Desert', description: 'Lounge beside candle-lit desert seating around a towering monolith before watching the Milky Way ignite.', whyVisit: 'Unforgettable celestial clarity over sculpted sandstone spires.', durationMinutes: 140, feeUsd: 35, slot: 'evening' },
        ],
        [
          { name: 'Pink Camel Pastry & Oasis Cafe', cuisine: 'Oasis Artisan', mealType: 'Breakfast', dish: 'AlUla citrus pastries & cardamom Arabic coffee', area: 'AlUla Oasis', cost: 16 },
          { name: 'Suhail AlUla Old Town', cuisine: 'Elevated Saudi', mealType: 'Lunch', dish: 'Lamb kabsa & spiced pumpkin jareesh', area: 'AlUla Old Town', cost: 38 },
          { name: 'Maraya Social Rooftop', cuisine: 'Arabian-Mediterranean', mealType: 'Dinner', dish: 'Canyon-harvest tasting plates under starlight', area: 'Ashar Valley', cost: 64 },
        ],
        { name: 'Habitas AlUla / Banyan Tree Canyon Villas', neighborhood: 'Ashar Valley, AlUla', nightly: 380, highlight: 'Private sandstone villas framed directly by monumental red-gold cliffs.' },
      ),
      makeRegion(
        'Riyadh, Historic Diriyah & Edge of the World',
        24.7136,
        46.6753,
        'UNESCO Najdi mudbrick palaces, sweeping Tuwaiq desert escarpments, and cosmopolitan galleries.',
        'Explore Riyadh by private car or metro and join a 4WD guide out to the dramatic Jebel Fihrayn cliffs.',
        [
          { placeName: 'At-Turaif Diriyah UNESCO Citadel', location: 'Diriyah, Riyadh', description: 'Wander beautifully restored Najdi clay-brick courtyards and palm-lined Wadi Hanifah terraces.', whyVisit: 'Historic birthplace of the Saudi state glowing warm terracotta.', durationMinutes: 160, feeUsd: 18, slot: 'morning' },
          { placeName: 'Edge of the World (Jebel Fihrayn) Escarpment', location: 'Tuwaiq Cliffs', description: 'Gaze across an endless ancient seabed from sheer 300-meter limestone desert cliffs.', whyVisit: 'One of Arabia’s most awe-inspiring natural geological horizons.', durationMinutes: 190, feeUsd: 55, slot: 'afternoon' },
          { placeName: 'Bujairi Terrace & Kingdom Centre Sky Bridge', location: 'Riyadh', description: 'Dine overlooking illuminated Diriyah mudbrick walls in Riyadh’s premier open-air culinary square.', whyVisit: 'Refined Arabian hospitality and world-class dining atmosphere.', durationMinutes: 120, feeUsd: 18, slot: 'evening' },
        ],
        [
          { name: 'Maiz Heritage Morning Salon', cuisine: 'Najdi Classic', mealType: 'Breakfast', dish: 'Masoub, shakshuka & saffron tea', area: 'Bujairi Terrace', cost: 20 },
          { name: 'Najd Village Courtyard', cuisine: 'Traditional Saudi', mealType: 'Lunch', dish: 'Hasawi rice, matazeez & date pastries', area: 'Central Riyadh', cost: 28 },
          { name: 'Takya Contemporary Saudi', cuisine: 'Modern Saudi', mealType: 'Dinner', dish: 'Artisan regional Saudi tasting menu', area: 'Diriyah', cost: 54 },
        ],
        { name: 'Bab Samhan Heritage Sanctuary', neighborhood: 'Diriyah, Riyadh', nightly: 310, highlight: 'Authentic Najdi architectural luxury overlooking Wadi Hanifah palms.' },
      ),
      makeRegion(
        'Jeddah Historic Al-Balad & Red Sea Coral Coast',
        21.4858,
        39.1925,
        'Carved coral-stone merchant houses, vibrant Red Sea turquoise islands, and coastal Hejazi spice cuisine.',
        'Glide effortlessly along the coast or connect north to pristine Red Sea archipelago resorts.',
        [
          { placeName: 'Historic Al-Balad UNESCO Coral Houses', location: 'Old Jeddah', description: 'Meander shaded souk alleys beneath intricate wooden roshan balconies and seventh-century heritage mosques.', whyVisit: 'Living Red Sea maritime architecture full of fragrance and artistry.', durationMinutes: 150, feeUsd: 0, slot: 'morning' },
          { placeName: 'Red Sea Pristine Coral Reef Sail & Snorkel', location: 'Red Sea Coast / Umluj', description: 'Drift above untouched kaleidoscopic coral gardens teeming with reef fish and turquoise sandbanks.', whyVisit: 'Among the healthiest and clearest coral reefs anywhere on Earth.', durationMinutes: 180, feeUsd: 65, slot: 'afternoon' },
          { placeName: 'Jeddah Waterfront Sculpture Promenade & Hejazi Supper', location: 'Jeddah Corniche', description: 'Stroll coastal breezes past monumental sculptures before feasting on spiced Red Sea sayadiyah fish.', whyVisit: 'Warm, relaxed maritime energy unique to Saudi Arabia’s west coast.', durationMinutes: 120, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Al-Balad Historic Coffee House', cuisine: 'Hejazi Heritage', mealType: 'Breakfast', dish: 'Fresh mutabbaq, tamees bread & mint tea', area: 'Al-Balad', cost: 10 },
          { name: 'Twina Seafood Pavilion', cuisine: 'Red Sea Catch', mealType: 'Lunch', dish: 'Spiced sayadiyah fish & tamarind sauce', area: 'North Obhur', cost: 34 },
          { name: 'Niyyali Red Sea Terrace', cuisine: 'Levantine-Coastal', mealType: 'Dinner', dish: 'Grilled Red Sea lobster & saffron mezze', area: 'Jeddah Waterfront', cost: 52 },
        ],
        { name: 'St. Regis Red Sea / Al-Balad Heritage House', neighborhood: 'Red Sea Coast / Historic Jeddah', nightly: 360, highlight: 'Overwater turquoise coral villas and restored historic coral-stone residences.' },
      ),
    ],
  },

  EG: {
    summary: 'Cairo & Giza Pyramids · Luxor Valley of the Kings · Aswan & Abu Simbel · Red Sea Coral Coast',
    regions: [
      makeRegion(
        'Cairo, Giza Pyramids & Islamic Heritage',
        30.0444,
        31.2357,
        'Colossal 4,500-year-old Giza pyramids, Grand Egyptian Museum treasures, and lantern-lit Khan el-Khalili.',
        'Pair a licensed Egyptologist guide with private car transfers between Giza, Saqqara, and Historic Cairo.',
        [
          { placeName: 'Great Pyramids of Giza, Sphinx & Saqqara Step Pyramid', location: 'Giza Plateau', description: 'Walk beneath ancient limestone monoliths at morning light and explore the earliest stone pyramid at Saqqara.', whyVisit: 'Humanity’s most iconic ancient architectural legacy.', durationMinutes: 190, feeUsd: 32, slot: 'morning' },
          { placeName: 'Grand Egyptian Museum Golden Galleries', location: 'Giza', description: 'Admire Tutankhamun’s complete royal collection inside a soaring sunlit architectural atrium.', whyVisit: 'World’s premier archaeological museum overlooking the pyramids.', durationMinutes: 160, feeUsd: 26, slot: 'afternoon' },
          { placeName: 'Al-Muizz Street & Khan el-Khalili Tea Evening', location: 'Historic Cairo', description: 'Wander medieval brass-lantern bazaars and carved Mamluk domes before mint tea at a 200-year-old coffeehouse.', whyVisit: 'Intoxicating atmosphere of living medieval Cairo.', durationMinutes: 120, feeUsd: 6, slot: 'evening' },
        ],
        [
          { name: 'Mena House Pyramid View Terrace', cuisine: 'Egyptian & Continental', mealType: 'Breakfast', dish: 'Fresh feteer, honey & spiced Egyptian coffee facing the Great Pyramid', area: 'Giza', cost: 22 },
          { name: 'Abou El Sid Heritage Salon', cuisine: 'Traditional Egyptian', mealType: 'Lunch', dish: 'Molokhia, stuffed vine leaves & spiced rice', area: 'Zamalek', cost: 20 },
          { name: 'Khufu’s Pyramid Plateau Table', cuisine: 'Contemporary Egyptian', mealType: 'Dinner', dish: 'Elevated Egyptian tasting plates under twilight pyramids', area: 'Giza Plateau', cost: 36 },
        ],
        { name: 'Marriott Mena House / Zamalek Nile Palace', neighborhood: 'Giza / Zamalek', nightly: 265, highlight: 'Lush garden balconies looking directly onto the Great Pyramid of Khufu.' },
      ),
      makeRegion(
        'Luxor Temples & Nile Valley of the Kings',
        25.6872,
        32.6396,
        'Monumental Karnak columns, painted royal desert tombs, and sunrise hot-air balloons over ancient Thebes.',
        'Fly 1 hour south from Cairo into Luxor and explore East & West Banks smoothly by private river launch.',
        [
          { placeName: 'Valley of the Kings & Queen Hatshepsut Temple', location: 'Luxor West Bank', description: 'Descend into richly painted pharaonic burial chambers and admire terraced colonnades carved into sheer cliffs.', whyVisit: 'Unparalleled royal necropolis preserved beneath desert stone.', durationMinutes: 180, feeUsd: 38, slot: 'morning' },
          { placeName: 'Karnak Temple Hypostyle Hall & Avenue of Sphinxes', location: 'Luxor East Bank', description: 'Walk beneath 134 towering carved sandstone columns built across two millennia of pharaohs.', whyVisit: 'Largest ancient temple complex ever constructed.', durationMinutes: 150, feeUsd: 22, slot: 'afternoon' },
          { placeName: 'Luxor Temple Floodlit Dusk & Nile Felucca', location: 'Luxor Corniche', description: 'Experience ancient granite obelisks glowing warm gold at twilight beside the silent river.', whyVisit: 'Breathtaking atmospheric contrast between ancient stone and evening sky.', durationMinutes: 110, feeUsd: 18, slot: 'evening' },
        ],
        [
          { name: 'Al Moudira Courtyard Terrace', cuisine: 'Upper Egyptian', mealType: 'Breakfast', dish: 'Warm baladi bread, farm cheese & hibiscus tea', area: 'Luxor West Bank', cost: 14 },
          { name: 'Sofra Heritage House', cuisine: 'Authentic Luxor', mealType: 'Lunch', dish: 'Clay-pot lamb tagine & roasted eggplant', area: 'East Bank', cost: 18 },
          { name: '1886 Winter Palace Dining Room', cuisine: 'Classic Nile Elegance', mealType: 'Dinner', dish: 'Nile perch with saffron citrus & Egyptian spices', area: 'Luxor Corniche', cost: 44 },
        ],
        { name: 'Al Moudira Palace / Nile Dahabiya Sailboat', neighborhood: 'Luxor West Bank / Nile', nightly: 245, highlight: 'Domed Moorish-Egyptian courtyards surrounded by mango orchards.' },
      ),
      makeRegion(
        'Aswan Granite Islands, Abu Simbel & Red Sea Reefs',
        24.0889,
        32.8998,
        'Painted Nubian river villages, Philae island temple, colossal Abu Simbel statues, and turquoise Red Sea bays.',
        'Sail gracefully south from Luxor to Aswan by Dahabiya or train, then connect east to Red Sea lagoons.',
        [
          { placeName: 'Abu Simbel Sun Temples & Philae Island Sanctuary', location: 'Aswan & Nubia', description: 'Marvel at Ramesses II’s colossal rock-cut cliff statues and reach Isis’s island temple by wooden boat.', whyVisit: 'Monumental Nubian triumph overlooking sparkling Lake Nasser.', durationMinutes: 200, feeUsd: 42, slot: 'morning' },
          { placeName: 'Nubian Village Spice Lanes & Elephantine Island', location: 'Aswan', description: 'Stroll indigo-and-ochre painted riverside homes and sample fragrant hibiscus and spice blends.', whyVisit: 'Heartwarming Nubian hospitality in Egypt’s calmest river town.', durationMinutes: 140, feeUsd: 10, slot: 'afternoon' },
          { placeName: 'Aswan Golden Hour Felucca Sail & Red Sea Coral Finale', location: 'Upper Nile / Red Sea', description: 'Drift silently past sculpted granite boulders and sand dunes glowing fiery gold at dusk.', whyVisit: 'Timeless poetic beauty that defines Egypt’s southern soul.', durationMinutes: 120, feeUsd: 18, slot: 'evening' },
        ],
        [
          { name: 'Old Cataract Promenade', cuisine: 'Nubian-French', mealType: 'Breakfast', dish: 'Dates, fresh figs & sunlit Nile coffee', area: 'Aswan Bluffs', cost: 24 },
          { name: 'Solaih Nubian Island Table', cuisine: 'Traditional Nubian', mealType: 'Lunch', dish: 'Slow-braised okra stew & grilled river fish', area: 'Bigeh Island', cost: 16 },
          { name: '1902 Historic Dome Salon', cuisine: 'Egyptian-Mediterranean', mealType: 'Dinner', dish: 'Spiced duck & caramelized fig tart', area: 'Aswan', cost: 48 },
        ],
        { name: 'Sofitel Legend Old Cataract / Red Sea Sanctuary', neighborhood: 'Aswan / El Gouna', nightly: 295, highlight: 'Iconic granite cliff terraces overlooking white-sailed feluccas.' },
      ),
    ],
  },

  TZ: {
    summary: 'Serengeti Plains · Ngorongoro Crater & Tarangire · Kilimanjaro Foothills · Zanzibar Spice Island',
    regions: [
      makeRegion(
        'Serengeti Endless Plains & Great Migration',
        -2.3333,
        34.8333,
        'Golden acacia savannas, granite kopje lion prides, and dramatic river crossings under vast skies.',
        'Fly direct bush hops from Arusha straight to Seronera or Northern Serengeti airstrips.',
        [
          { placeName: 'Serengeti Sunrise Game Drive & Kopjes', location: 'Central & Northern Serengeti', description: 'Track lions, leopards, and elephants through dewy golden grass as hot-air balloons drift on the horizon.', whyVisit: 'Earth’s quintessential wild savanna ecosystem.', durationMinutes: 210, feeUsd: 95, slot: 'morning' },
          { placeName: 'Mara River / Grumeti Wildlife Corridor', location: 'Serengeti National Park', description: 'Observe vast herds of wildebeest and zebra alongside hippo pools and crowned cranes.', whyVisit: 'Unforgettable raw rhythm of nature at continental scale.', durationMinutes: 170, feeUsd: 0, slot: 'afternoon' },
          { placeName: 'Savanna Sundowner & Starlit Bush Campfire', location: 'Serengeti Kopjes', description: 'Listen to distant hyenas and cicadas under an blazing equatorial Milky Way.', whyVisit: 'Deep stillness and luxury tented hospitality in the wild.', durationMinutes: 110, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Acacia Tree Bush Breakfast', cuisine: 'Safari Hearth', mealType: 'Breakfast', dish: 'Kilimanjaro AA brew, fresh mango & warm griddle bread', area: 'Serengeti Plains', cost: 24 },
          { name: 'Picnic Kopje Lunch', cuisine: 'East African Fresh', mealType: 'Lunch', dish: 'Grilled spiced chicken wraps & passionfruit salad', area: 'Serengeti', cost: 22 },
          { name: 'Canvas Pavilion Lantern Dinner', cuisine: 'Contemporary Safari', mealType: 'Dinner', dish: 'Chargrilled local tenderloin & spiced sweet potato', area: 'Tented Camp', cost: 48 },
        ],
        { name: 'Serengeti Luxury Tented Sanctuary', neighborhood: 'Central / Northern Serengeti', nightly: 460, highlight: 'Canvas veranda suites surrounded by uninterrupted wildlife plains.' },
      ),
      makeRegion(
        'Ngorongoro Crater, Tarangire & Kilimanjaro Foothills',
        -3.1618,
        35.5877,
        'Lush volcanic caldera packed with black rhinos, ancient Tarangire baobabs, and coffee highland estates.',
        'Link Tarangire, Lake Manyara, and Ngorongoro seamlessly by 4x4 safari cruiser through the Rift Valley.',
        [
          { placeName: 'Ngorongoro Volcanic Crater Floor Safari', location: 'Ngorongoro Conservation Area', description: 'Descend into a natural emerald amphitheater teeming with elephants, flamingos, lions, and endangered black rhinos.', whyVisit: 'Highest wildlife concentration in Africa inside a breathtaking caldera.', durationMinutes: 220, feeUsd: 90, slot: 'morning' },
          { placeName: 'Tarangire Giant Baobab & Elephant Valley', location: 'Tarangire / Karatu', description: 'Marvel at thousand-year-old silver baobab trees sheltering massive multi-generational elephant families.', whyVisit: 'Iconic silhouette of East Africa paired with emerald highland coffee farms.', durationMinutes: 160, feeUsd: 55, slot: 'afternoon' },
          { placeName: 'Crater Rim Fireplace & Coffee Estate Tasting', location: 'Ngorongoro Highlands', description: 'Warm beside crackling mountain hearths savoring freshly roasted Kilimanjaro Arabica coffee.', whyVisit: 'Crisp highland serenity overlooking misty volcanic forests.', durationMinutes: 100, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Highland Coffee Plantation Terrace', cuisine: 'Tanzanian Farm-to-Table', mealType: 'Breakfast', dish: 'Estate roast coffee, avocado toast & tropical fruit', area: 'Karatu Highlands', cost: 18 },
          { name: 'Crater Hippo Pool Picnic', cuisine: 'Safari Basket', mealType: 'Lunch', dish: 'Warm samosas, roasted vegetables & chilled hibiscus', area: 'Ngorongoro Floor', cost: 20 },
          { name: 'Crater Lodge Dining Hall', cuisine: 'Highland Fine Dining', mealType: 'Dinner', dish: 'Spiced lamb shank & roasted plantain mash', area: 'Ngorongoro Rim', cost: 52 },
        ],
        { name: 'Ngorongoro Crater Rim Sanctuary', neighborhood: 'Crater Rim / Karatu', nightly: 420, highlight: 'Panoramic floor-to-ceiling caldera views draped in silver morning mist.' },
      ),
      makeRegion(
        'Zanzibar Archipelago: Stone Town & Turquoise Reefs',
        -6.1659,
        39.2026,
        'UNESCO coral-stone alleys, fragrant clove plantations, and luminous powdery turquoise lagoons.',
        'Fly direct from Serengeti or Arusha straight into Zanzibar Airport in under 90 minutes.',
        [
          { placeName: 'Stone Town Carved Doors & Spice Farm Walk', location: 'Zanzibar Island', description: 'Explore centuries-old Swahili-Omani coral mansions and taste fresh nutmeg, vanilla, and cinnamon straight from the vine.', whyVisit: 'Rich Indian Ocean spice-trade heritage bursting with color and aroma.', durationMinutes: 170, feeUsd: 24, slot: 'morning' },
          { placeName: 'Mnemba Atoll Coral Reef & Sandbank Sail', location: 'Northeast Zanzibar', description: 'Sail a traditional wooden dhow across glowing aquamarine lagoons to snorkel beside dolphins and reef fish.', whyVisit: 'Pure tropical barefoot perfection after dusty safari trails.', durationMinutes: 180, feeUsd: 55, slot: 'afternoon' },
          { placeName: 'Forodhani Sunset & Rooftop Swahili Tasting', location: 'Stone Town / Nungwi', description: 'Watch crimson dhows cross the horizon before a fragrant cardamom-and-coconut seafood feast.', whyVisit: 'Unforgettable fusion of African, Arab, and Indian island flavors.', durationMinutes: 120, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Zanzibar Coffee House', cuisine: 'Swahili Heritage', mealType: 'Breakfast', dish: 'Spiced ginger coffee & warm coconut mandazi', area: 'Stone Town', cost: 10 },
          { name: 'The Rock / Reef Pavilion', cuisine: 'Indian Ocean Seafood', mealType: 'Lunch', dish: 'Chargrilled lobster with lime-coconut glaze', area: 'Michamvi / Nungwi', cost: 36 },
          { name: 'Emerson on Hurumzi Tea House', cuisine: 'Zanzibari Royal', mealType: 'Dinner', dish: 'Multi-course Swahili spice feast with panoramic sunset views', area: 'Stone Town', cost: 42 },
        ],
        { name: 'Zuri Zanzibar / Stone Town Heritage Palace', neighborhood: 'Kendwa / Stone Town', nightly: 340, highlight: 'Spice-garden beachfront bungalows steps from calm turquoise tide.' },
      ),
    ],
  },

  TR: {
    summary: 'Istanbul Two Continents · Cappadocia Cave Valleys · Ephesus & Aegean · Turquoise Coast & Antalya',
    regions: [
      makeRegion(
        'Istanbul: Bosphorus, Sultanahmet & Creative Quarters',
        41.0082,
        28.9784,
        'Soaring Byzantine domes, bustling spice bazaars, and ferries crossing effortlessly between Europe and Asia.',
        'Explore historic hills on foot, ride the T1 tram, and cross to Kadıköy by classic wooden Bosphorus ferry.',
        [
          { placeName: 'Hagia Sophia, Blue Mosque & Basilica Cistern', location: 'Sultanahmet, Istanbul', description: 'Stand beneath timeless golden mosaics and wander softly lit underground Roman marble columns.', whyVisit: 'Architectural marvels spanning 1,500 years of empires.', durationMinutes: 180, feeUsd: 35, slot: 'morning' },
          { placeName: 'Topkapi Palace Harem & Spice Bazaar Aromas', location: 'Eminönü, Istanbul', description: 'Explore Ottoman jewel pavilions overlooking the Golden Horn before tasting saffron lokum and sumac.', whyVisit: 'Captures the opulence and sensory joy of imperial Constantinople.', durationMinutes: 160, feeUsd: 30, slot: 'afternoon' },
          { placeName: 'Bosphorus Sunset Ferry & Karaköy / Kadıköy Meze', location: 'Bosphorus Strait', description: 'Drift past illuminated waterside yalı mansions before sharing fresh Aegean meze and grilled sea bass.', whyVisit: 'Bridging two continents in one unforgettable twilight hour.', durationMinutes: 130, feeUsd: 12, slot: 'evening' },
        ],
        [
          { name: 'Privato & Van Kahvaltı Salon', cuisine: 'Turkish Breakfast', mealType: 'Breakfast', dish: 'Honeycomb kaymak, warm simit & spiced menemen', area: 'Galata / Cihangir', cost: 14 },
          { name: 'Çiya Sofrası', cuisine: 'Regional Anatolian', mealType: 'Lunch', dish: 'Rare heritage stews from across Anatolia', area: 'Kadıköy (Asian Side)', cost: 20 },
          { name: 'Mikla Rooftop Terrace', cuisine: 'New Anatolian', mealType: 'Dinner', dish: 'Anatolian tasting menu overlooking glowing minarets', area: 'Beyoğlu', cost: 58 },
        ],
        { name: 'Four Seasons Bosphorus / Galata Mansion', neighborhood: 'Karaköy / Bosphorus', nightly: 280, highlight: 'Restored Ottoman palace terraces right along the sparkling strait.' },
      ),
      makeRegion(
        'Cappadocia Fairy Chimneys & Rock Sanctuaries',
        38.6431,
        34.8289,
        'Volcanic rose-gold valleys, dawn hot-air balloons, Byzantine cave frescoes, and carved stone hotels.',
        'Fly 75 minutes from Istanbul to Kayseri or Nevşehir and tour rock valleys with a local driver.',
        [
          { placeName: 'Cappadocia Dawn Balloon Lift & Love Valley Overlook', location: 'Göreme & Uçhisar', description: 'Watch hundreds of colorful balloons float silently over honeycombed tuff spires at rose-gold sunrise.', whyVisit: 'One of the world’s signature bucket-list visual moments.', durationMinutes: 170, feeUsd: 85, slot: 'morning' },
          { placeName: 'Göreme Open-Air Museum & Kaymakli Underground City', location: 'Central Cappadocia', description: 'Step inside tenth-century rock-cut chapels and multi-level subterranean stone corridors.', whyVisit: 'Astonishing human ingenuity carved directly into volcanic landscape.', durationMinutes: 160, feeUsd: 26, slot: 'afternoon' },
          { placeName: 'Red Valley Sunset Ridge & Cave Wine Terrace', location: 'Uçhisar / Ortahisar', description: 'Watch sculpted canyons blaze fiery apricot before sipping local Emir wines beside a stone hearth.', whyVisit: 'Intimate, poetic desert-valley romance under starry Anatolian skies.', durationMinutes: 120, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Uçhisar Canyon Terrace', cuisine: 'Anatolian Morning', mealType: 'Breakfast', dish: 'Gözleme flatbread, apricot jam & Turkish tea', area: 'Uçhisar', cost: 12 },
          { name: 'Dibek Stone House', cuisine: 'Cappadocian Home', mealType: 'Lunch', dish: 'Clay-pot testi kebab & handmade manti dumplings', area: 'Göreme', cost: 18 },
          { name: 'Seki Cave Restaurant', cuisine: 'Elevated Anatolian', mealType: 'Dinner', dish: 'Slow-braised lamb with Cappadocian valley vintages', area: 'Uçhisar', cost: 42 },
        ],
        { name: 'Museum Hotel / Argos Cave Sanctuary', neighborhood: 'Uçhisar Ridge', nightly: 260, highlight: 'Authentic carved ancient stone suites overlooking Pigeon Valley.' },
      ),
      makeRegion(
        'Aegean Antiquities: Ephesus & Turquoise Coast',
        37.939,
        27.341,
        'Marble Greco-Roman streets, travertine Pamukkale pools, and pine-shaded turquoise Mediterranean bays.',
        'Fly smoothly to Izmir or Dalaman to connect Ephesus, Bodrum, Kaş, and Fethiye gulet coves.',
        [
          { placeName: 'Ancient City of Ephesus & Library of Celsus', location: 'Selçuk, Aegean Coast', description: 'Walk gleaming marble colonnades, ancient terrace houses, and the grand 25,000-seat amphitheater.', whyVisit: 'Best-preserved classical Mediterranean metropolis in the eastern basin.', durationMinutes: 170, feeUsd: 38, slot: 'morning' },
          { placeName: 'Turquoise Coast Private Wooden Gulet Cove Sail', location: 'Kaş / Göcek / Bodrum', description: 'Anchor in luminous sapphire bays reachable only by wooden boat, swimming above sunken Lycian ruins.', whyVisit: 'Effortless sunlit Mediterranean paradise.', durationMinutes: 190, feeUsd: 55, slot: 'afternoon' },
          { placeName: 'Aegean Stone Harbor Sunset & Seafood Meyhane', location: 'Alaçatı / Kaş', description: 'Dine beneath bougainvillea arches on olive-oil artichokes, charred octopus, and crisp Aegean whites.', whyVisit: 'Warm coastal lifestyle brimming with flavor and charm.', durationMinutes: 120, feeUsd: 0, slot: 'evening' },
        ],
        [
          { name: 'Alaçatı Stone Courtyard Bakery', cuisine: 'Aegean Morning', mealType: 'Breakfast', dish: 'Warm boyoz pastry, fig jam & Aegean olives', area: 'Alaçatı / Kaş', cost: 11 },
          { name: 'Gulet Deck Mediterranean Kitchen', cuisine: 'Coastal Turkish', mealType: 'Lunch', dish: 'Grilled sea bream, crisp shepherd salad & lemon olive oil', area: 'Turquoise Bay', cost: 24 },
          { name: 'Orfoz / Bodrum Marina Table', cuisine: 'Aegean Seafood', mealType: 'Dinner', dish: 'Artisan coastal meze & fresh Mediterranean shellfish', area: 'Bodrum / Kaş', cost: 46 },
        ],
        { name: 'Macakizi / Lycian Cliffside Villa', neighborhood: 'Bodrum / Kaş Coast', nightly: 290, highlight: 'Pine-shaded stone decks floating directly above crystalline Aegean water.' },
      ),
    ],
  },
};

function buildGenericNationwideRegions(country: CountryDestination): CityInfo[] {
  const baseCities = country.cities;
  const primary = baseCities[0];
  const secondary = baseCities[1] || baseCities[0];

  const templates: {
    suffix: string;
    latOffset: number;
    lngOffset: number;
    tagline: string;
    tip: string;
    sourceCity: CityInfo;
  }[] = [
    {
      suffix: `Northern & Heartland ${country.name}`,
      latOffset: 0,
      lngOffset: 0,
      tagline: `Iconic national landmarks, historic quarters, and cultural heritage across ${country.name}.`,
      tip: primary.localTransportTip,
      sourceCity: primary,
    },
    {
      suffix: `Scenic Highlands & Countryside of ${country.name}`,
      latOffset: 1.35,
      lngOffset: 0.9,
      tagline: `Panoramic landscapes, nature reserves, and artisan villages across ${country.name}’s interior.`,
      tip: `Explore ${country.name}’s scenic countryside by regional train or private scenic highway transfer.`,
      sourceCity: secondary,
    },
    {
      suffix: `Coastal & Waterfront Regions of ${country.name}`,
      latOffset: -1.15,
      lngOffset: -0.85,
      tagline: `Sunlit harbors, culinary markets, and unhurried twilight horizons across ${country.name}.`,
      tip: `Combine scenic coastal ferries or regional rail links to connect waterfront towns smoothly.`,
      sourceCity: primary,
    },
    {
      suffix: `Southern & Hidden-Gem Trails of ${country.name}`,
      latOffset: -1.8,
      lngOffset: 1.15,
      tagline: `Off-the-beaten-path valleys, regional cuisine, and quiet luxury retreats across ${country.name}.`,
      tip: `Allow generous travel buffers between regions to savor local stops along the way.`,
      sourceCity: secondary,
    },
  ];

  return templates.map((t, idx) => ({
    name: t.suffix,
    lat: Number((t.sourceCity.lat + t.latOffset).toFixed(4)),
    lng: Number((t.sourceCity.lng + t.lngOffset).toFixed(4)),
    tagline: t.tagline,
    localTransportTip: t.tip,
    attractions:
      t.sourceCity.attractions.length > 0
        ? t.sourceCity.attractions.map((a, aIdx) => ({
            ...a,
            location: `${a.location}, ${country.name}`,
            preferredSlot: aIdx === 0 ? 'morning' : aIdx === 1 ? 'afternoon' : 'evening',
          }))
        : [
            {
              placeName: `${t.suffix} Signature Discovery`,
              description: `Curated exploration of ${country.name}’s celebrated natural and cultural treasures.`,
              location: country.name,
              durationMinutes: 150,
              entryFeeEstimateUsd: 15,
              whyVisit: `Captures the defining atmosphere of ${country.name}.`,
              interests: country.popularInterests.slice(0, 3),
              preferredSlot: idx % 2 === 0 ? 'morning' : 'afternoon',
            },
          ],
    restaurants: t.sourceCity.restaurants,
    stays: t.sourceCity.stays,
  }));
}

export function getNationwideRegionsForCountry(country: CountryDestination): CityInfo[] {
  const custom = NATIONWIDE_ATLAS[country.code];
  if (custom && custom.regions.length > 0) {
    return custom.regions;
  }
  return buildGenericNationwideRegions(country);
}

const CUSTOM_SUMMARIES: Record<string, string> = {
  CH: 'Zurich & Lucerne · Bernese Alps · Zermatt & Matterhorn · Engadin & Geneva Lake',
  FR: 'Paris · Loire Châteaux · Provence & Riviera · Alps & Normandy',
  GR: 'Athens & Delphi · Santorini & Cyclades · Crete · Peloponnese & Meteora',
  ID: 'Bali Highlands & Coast · Java Temples · Komodo Islands · Lombok & Raja Ampat',
  MY: 'Kuala Lumpur · Penang Heritage · Cameron Highlands · Langkawi & Borneo',
  SG: 'Marina Bay · Historic Civic & Chinatown · Sentosa Coast · Botanical Reserves',
  US: 'East Coast Heritage · National Parks · Rockies & Southwest · Pacific Coast',
  CA: 'Canadian Rockies · Vancouver & Pacific · Quebec Heritage · Atlantic Coast',
  MX: 'Mexico City · Oaxaca Craft · Yucatán & Mayan Coast · Baja & Pacific',
  BR: 'Rio Coast · Amazon Basin · Iguazu Falls · Salvador & Bahia Heritage',
  PE: 'Lima Culinary Coast · Sacred Valley & Machu Picchu · Lake Titicaca · Amazon',
  AR: 'Buenos Aires · Mendoza Vineyards · Patagonia Glaciers · Iguazu Falls',
  MA: 'Marrakech & Atlas Mountains · Sahara Dunes · Fes Medina · Chefchaouen & Coast',
  KE: 'Masai Mara Savanna · Amboseli Kilimanjaro · Rift Valley Lakes · Swahili Coast',
  ZA: 'Cape Town & Winelands · Garden Route Coast · Kruger Safari · Drakensberg',
  AU: 'Sydney & Coast · Great Barrier Reef · Red Centre Uluru · Melbourne & Tasmania',
  NZ: 'North Island Geothermal · Southern Alps · Fiordland Sounds · Coastal Bays',
  AQ: 'Antarctic Peninsula · Lemaire Channel · Glacial Bays · Wildlife Rookeries',
  OM: 'Muscat & Muttrah · Jebel Akhdar Mountains · Wahiba Sands · Musandam Fjords & Salalah',
  JO: 'Amman & Jerash · Dead Sea · Petra Rose City · Wadi Rum Desert & Aqaba',
  QA: 'Doha Museum District · Souq Waqif & Pearl · Khor Al Adaid Inland Sea · Al Zubarah',
  BH: 'Manama Bay · Muharraq UNESCO Pearling Path · Dilmun Sea Fort · Southern Desert',
  KW: 'Kuwait City Corniche · Souq Al-Mubarakiya · Cultural Centres · Failaka Island',
  LB: 'Beirut Coast · Ancient Byblos & Batroun · Baalbek Temples · Qadisha Cedar Mountains',
  NA: 'Sossusvlei Red Dunes · Swakopmund Skeleton Coast · Damaraland · Etosha Salt Pan',
  BW: 'Okavango Delta Channels · Moremi Wildlife Reserve · Chobe River · Makgadikgadi Pans',
  RW: 'Volcanoes National Park · Kigali Creative Hills · Nyungwe Rainforest · Lake Kivu',
  MU: 'Le Morne Lagoon · Chamarel & Black River Gorges · Port Louis · Northern Reef Bays',
  SC: 'Mahé Granite Coast · Praslin Vallée de Mai · La Digue Coves · Outer Coral Islands',
  ET: 'Lalibela Rock Churches · Simien Mountains · Gondar Castles · Lake Tana & Addis Ababa',
  GH: 'Accra Cultural Coast · Cape Coast Heritage · Kakum Rainforest · Kumasi Ashanti Heartland',
  NG: 'Lagos Island Art & Coast · Osun-Osogbo Sacred Grove · Abuja Monoliths · Yankari Reserve',
  TN: 'Tunis Medina & Carthage · Sidi Bou Said · El Jem Amphitheatre · Sahara Oasis & Djerba',
  MV: 'Baa Atoll Biosphere · North & South Malé Lagoons · Ari Atoll Reefs · Secluded Sandbanks',
  KR: 'Seoul Palaces & Design · Gyeongju Silla Heritage · Busan Coast · Volcanic Jeju Island',
  VN: 'Hanoi & Ha Long Bay · Sapa Terraces · Imperial Hue & Hoi An · Saigon & Mekong Delta',
  LK: 'Sigiriya Cultural Triangle · Kandy & Ella Tea Hills · Yala Safari · Galle Southern Coast',
  NP: 'Kathmandu Valley · Pokhara & Annapurna Lakes · Everest Panorama · Chitwan Jungle',
  CN: 'Beijing Great Wall · Xi’an Terracotta · Guilin Li River Karsts · Chengdu & Shanghai',
  GB: 'London Heritage · Honey-Stone Cotswolds · Edinburgh Old Town · Scottish Highlands & Skye',
  IS: 'Reykjavik & Golden Circle · South Coast Glaciers · Snæfellsnes · North Geothermal Fjordlands',
  NO: 'Oslo Waterfront · Western Fjords & Flåm · Bergen Bryggen · Arctic Lofoten & Tromsø',
  DE: 'Munich & Bavarian Castles · Romantic Road · Rhine Vineyard Gorge · Black Forest & Berlin',
  AT: 'Imperial Vienna · Wachau Vineyards · Salzburg Baroque · Hallstatt & Tyrol Alps',
  HR: 'Dubrovnik Stone Walls · Hvar & Dalmatian Islands · Split Palace · Plitvice Lakes & Istria',
  CR: 'Arenal Volcano & Springs · Monteverde Cloud Forest · Manuel Antonio · Guanacaste Coast',
  JM: 'Blue Mountain Peaks · Port Antonio Lagoon · Ocho Rios Cascades · Negril Sunset Cliffs',
  CL: 'Atacama Desert Skies · Santiago & Valparaíso · Lake District · Torres del Paine Patagonia',
  CO: 'Cartagena Walled City · Cocora Coffee Triangle · Medellín Valley · Tayrona Caribbean Coast',
  FJ: 'Mamanuca Turquoise Bays · Yasawa Soft-Coral Reefs · Taveuni Waterfalls · Coral Coast',
  PF: 'Bora Bora Lagoon · Moorea Volcanic Bays · Tahiti · Rangiroa Coral Atoll',
  NL: 'Amsterdam Canal Ring · Delft & Rotterdam · Utrecht & Haarlem · Giethoorn & Tulip Fields',
  CZ: 'Prague Historic Quarters · Český Krumlov · Karlovy Vary Spas · Moravian Vineyards',
  IE: 'Dublin Heritage · Cliffs of Moher & Galway · Ring of Kerry · Connemara & Northern Coast',
  SE: 'Stockholm Archipelago · Gothenburg West Coast · Dalarna Lakes · Arctic Swedish Lapland',
  DK: 'Copenhagen Harbor · North Zealand Castles · Aarhus Design Coast · Skagen Dunes',
  HU: 'Budapest Danube & Spas · Danube Bend Castles · Lake Balaton · Tokaj Wine Hills',
  BE: 'Brussels Grand-Place · Bruges Medieval Canals · Ghent Guildhalls · Antwerp & Ardennes',
  PL: 'Kraków Royal Quarter · Warsaw Boulevards · Zakopane Tatra Peaks · Gdańsk Amber Coast',
  PH: 'El Nido & Coron Palawan · Bohol Chocolate Hills · Boracay & Cebu · Manila Heritage',
  TW: 'Taipei & Jiufen · Alishan Cloud Forest · Sun Moon Lake · Tainan & East Coast',
  KH: 'Angkor Wat & Siem Reap · Phnom Penh Riverfront · Kampot Pepper Hills · Koh Rong Islands',
  BT: 'Paro Tiger’s Nest Valley · Thimphu Highlands · Punakha Riverside Dzong · Phobjikha Cranes',
  UZ: 'Samarkand Registan · Bukhara Trading Domes · Walled Khiva Oasis · Tashkent & Fergana',
  DO: 'Santo Domingo Zona Colonial · Punta Cana Reefs · Samaná Whale Bay · Central Cascades',
  BS: 'Exuma Cays Sandbars · Harbour Island Pink Sands · Nassau Heritage · Andros Blue Holes',
  CU: 'Old Havana Plazas · Viñales Tobacco Valley · Colonial Trinidad · Caribbean Cays',
  EC: 'Galápagos Wildlife Islands · Colonial Quito · Cotopaxi Volcanoes · Amazon Cloud Forest',
  MG: 'Avenue of the Baobabs · Andasibe Lemur Rainforest · Tsingy Spires · Nosy Be Reefs',
  FI: 'Helsinki Design Coast · Finnish Lakeland · Rovaniemi & Lapland · Turku Archipelago',
  RO: 'Transylvania Castles · Brașov & Sighișoara · Bucharest Boulevards · Danube Delta',
  BG: 'Sofia Heritage · Rila Mountain Monastery · Plovdiv Old Town · Black Sea Coast',
  SI: 'Ljubljana Riverfront · Lake Bled & Bohinj · Soča Emerald Valley · Piran Adriatic Coast',
  MT: 'Valletta Bastions · Silent City Mdina · Gozo Red Cliffs · Comino Blue Lagoon',
  CY: 'Paphos Ancient Mosaics · Troodos Mountain Villages · Limassol Coast · Cape Greco',
  EE: 'Tallinn Medieval Old Town · Lahemaa Bog Forests · Tartu University · Saaremaa Island',
  ME: 'Bay of Kotor Fjord · Budva Riviera · Lovćen Mountain Pass · Durmitor Tara Canyon',
  GE: 'Old Tbilisi Sulfur Quarter · Kazbegi Caucasus Peaks · Kakheti Wine Valley · Batumi Coast',
  LA: 'Luang Prabang Temples · Vang Vieng Karst Peaks · Vientiane Mekong · Si Phan Don',
  MN: 'Ulaanbaatar Steppe · Gobi Singing Dunes · Terelj National Park · Khövsgöl Lake',
  KZ: 'Almaty Tian Shan Peaks · Charyn Red Canyon · Kolsai Alpine Lakes · Futuristic Astana',
  AM: 'Pink-Tuff Yerevan · Lake Sevan Peninsula · Dilijan Forests · Tatev Canyon Monastery',
  AZ: 'Baku Caspian Promenade · Gobustan Petroglyphs · Sheki Silk Road Palace · Shahdag Peaks',
  HK: 'Victoria Peak & Central · Kowloon Heritage · Lantau Big Buddha · Sai Kung Geopark',
  BN: 'Bandar Seri Begawan Mosques · Kampong Ayer Water Village · Ulu Temburong Canopy',
  UG: 'Bwindi Gorilla Rainforest · Murchison Falls Nile · Queen Elizabeth Savanna · Jinja Rapids',
  ZW: 'Victoria Falls Rainforest · Hwange Elephant Plains · Matobo Hills · Mana Pools',
  ZM: 'Livingstone Victoria Falls · South Luangwa Walking Safari · Lower Zambezi River',
  SN: 'Dakar Art Coast · UNESCO Gorée Island · Saint-Louis Colonial Quarter · Saloum Delta',
  PA: 'Panama City Casco Viejo · Panama Canal Locks · San Blas Islands · Boquete Cloud Forest',
  BB: 'Historic Bridgetown · Platinum West Coast · Bathsheba Atlantic Surf · St. Nicholas Abbey',
  LC: 'Twin Pitons Soufrière · Sulphur Springs & Rainforest · Marigot Bay · Rodney Bay Coast',
  BO: 'Salar de Uyuni Salt Flats · La Paz Cable-Car Basin · Lake Titicaca · Colonial Sucre',
  UY: 'Montevideo Rambla · UNESCO Colonia del Sacramento · Carmelo Wine · Punta del Este',
};

export function getCountryNationwideSummary(country: CountryDestination): string {
  if (NATIONWIDE_ATLAS[country.code]) {
    return NATIONWIDE_ATLAS[country.code].summary;
  }
  if (CUSTOM_SUMMARIES[country.code]) {
    return CUSTOM_SUMMARIES[country.code];
  }
  return `Whole Country · Nationwide exploration across all regions of ${country.name}`;
}
