import type {
  BudgetTier,
  CountryDestination,
  TravelInterest,
  TravelPace,
  TransportPref,
} from '../types/travel.ts';
import { getCountryCostProfile2026 } from './countryCosts2026.ts';
import { getCountryNationwideSummary } from './nationwideRegions.ts';
import { getScenicTrainsForCountry, getSignatureActivitiesForCountry } from './countryRailsAndActivities.ts';

export interface MonthSeasonRating {
  month: string;
  rating: 'Peak' | 'Shoulder' | 'Value';
  note: string;
}

export interface LocalDishGuide {
  name: string;
  type: 'Street Food' | 'Main Dish' | 'Sweet' | 'Drink';
  avgUsd2026: number;
  description: string;
}

export interface TravelerEssentials {
  languages: string;
  localGreeting: string;
  powerPlug: string;
  emergencyNumber: string;
  waterSafety: string;
  cardAcceptance: string;
  simGuidance: string;
  idealDuration: string;
}

export interface TransportPlaybook {
  railAndIntercity: string;
  rideHailingApps: string;
  tippingCulture: string;
}

export interface RouteBlueprint {
  id: string;
  title: string;
  days: number;
  style: string;
  routeSummary: string;
  highlights: string[];
  budgetTier: BudgetTier;
  pace: TravelPace;
  transportation: TransportPref;
  interests: TravelInterest[];
}

export interface CountryDeepIntel {
  essentials: TravelerEssentials;
  months: MonthSeasonRating[];
  mustTryDishes: LocalDishGuide[];
  transportPlaybook: TransportPlaybook;
  routeBlueprints: RouteBlueprint[];
}

interface CountrySpecificIntelOverride {
  languages?: string;
  localGreeting?: string;
  powerPlug?: string;
  emergencyNumber?: string;
  waterSafety?: string;
  cardAcceptance?: string;
  simGuidance?: string;
  idealDuration?: string;
  rideHailingApps?: string;
  tippingCulture?: string;
  dishes?: LocalDishGuide[];
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

const MONTH_LOOKUP: Record<string, number> = {
  jan: 0, january: 0,
  feb: 1, february: 1,
  mar: 2, march: 2,
  apr: 3, april: 3,
  may: 4,
  jun: 5, june: 5,
  jul: 6, july: 6,
  aug: 7, august: 7,
  sep: 8, sept: 8, september: 8,
  oct: 9, october: 9,
  nov: 10, november: 10,
  dec: 11, december: 11,
};

// Detailed country-specific culinary, language, socket, ride-app & tipping intelligence
const COUNTRY_INTEL_OVERRIDES: Record<string, CountrySpecificIntelOverride> = {
  // ==================== ASIA ====================
  JP: {
    languages: 'Japanese (English widely signed in stations)',
    localGreeting: 'Konnichiwa (Hello) · Arigatou (Thank you)',
    powerPlug: 'Type A / B · 100V',
    emergencyNumber: '110 (Police) · 119 (Ambulance)',
    waterSafety: 'Safe to drink straight from the tap nationwide',
    cardAcceptance: 'Cards & IC transit wallets (Suica/Pasmo) widely accepted; carry ¥5,000 cash for shrines',
    simGuidance: 'Pre-install a 5G Japan eSIM ($14–$22 / 10GB) or pick up pocket Wi-Fi at Haneda/Narita',
    idealDuration: '10 – 14 days',
    rideHailingApps: 'GO Taxi, Uber (dispatches licensed taxis), Suica / ICOCA Apple Wallet',
    tippingCulture: 'Do not tip — attentive hospitality is built into every bill.',
    dishes: [
      { name: 'Regional Tonkotsu or Yuzu Shio Ramen', type: 'Main Dish', avgUsd2026: 10, description: 'Slow-simmered broth with springy wheat noodles, chashu, and soft-boiled ajitama egg.' },
      { name: 'Edomae Omakase or Market Kaisendon', type: 'Main Dish', avgUsd2026: 26, description: 'Peak-season coastal nigiri or sashimi over warm seasoned sushi rice.' },
      { name: 'Osaka Takoyaki & Kyoto Matcha Parfait', type: 'Street Food', avgUsd2026: 6, description: 'Crisp griddled octopus spheres or ceremonial Uji green tea layered with mochi.' },
      { name: 'Uji Ceremonial Matcha & Craft Sake', type: 'Drink', avgUsd2026: 7, description: 'Whisked stone-ground tea or small-batch junmai daiginjo served chilled.' },
    ],
  },
  IN: {
    languages: 'Hindi, English & 20+ regional languages',
    localGreeting: 'Namaste (Hello) · Dhanyavaad (Thank you)',
    powerPlug: 'Type C / D / M · 230V',
    emergencyNumber: '112 (All-in-One Emergency)',
    waterSafety: 'Drink sealed bottled or UV-filtered water everywhere',
    cardAcceptance: 'Cards accepted at hotels/restaurants; UPI & INR cash essential for markets & rickshaws',
    simGuidance: 'Airtel / Jio airport SIM or travel eSIM (~$8–$14 for 20GB+ 5G data)',
    idealDuration: '10 – 16 days',
    rideHailingApps: 'Uber, Ola, Rapido, and Delhi/Mumbai Metro QR cards',
    tippingCulture: '10% at full-service restaurants (when service charge isn’t added) and ₹200–₹500/day for private drivers.',
    dishes: [
      { name: 'Old Delhi Chaat & Butter Chicken Thali', type: 'Main Dish', avgUsd2026: 9, description: 'Spiced tandoor curries, slow-cooked black dal, garlic naan, and cooling raita.' },
      { name: 'South Indian Crisp Masala Dosa', type: 'Street Food', avgUsd2026: 4, description: 'Fermented golden rice crepe filled with spiced potato, coconut chutney, and sambar.' },
      { name: 'Rajasthani Dal Baati Churma / Kerala Appam Stew', type: 'Main Dish', avgUsd2026: 11, description: 'Regional heritage comfort plates showcasing India’s vast culinary diversity.' },
      { name: 'Clay-Cup Kulhad Masala Chai & Mango Lassi', type: 'Drink', avgUsd2026: 2, description: 'Cardamom-ginger spiced tea brewed fresh at roadside stalls and palace cafes.' },
    ],
  },
  TH: {
    languages: 'Thai (English common in tourist hubs)',
    localGreeting: 'Sawasdee krab / ka (Hello) · Khob khun (Thanks)',
    powerPlug: 'Type A / B / C / O · 220V',
    emergencyNumber: '1155 (Tourist Police) · 1669 (Medical)',
    waterSafety: 'Drink sealed bottled water; ice in restaurants is commercially purified',
    cardAcceptance: 'Cards widely accepted at malls & hotels; carry THB cash for night markets & longtail boats',
    simGuidance: 'AIS or TrueMove 5G tourist eSIM (~$9–$16 for unlimited 8–15 days)',
    idealDuration: '8 – 14 days',
    rideHailingApps: 'Grab, Bolt, InDrive, plus Bangkok BTS Skytrain & MRT tap-to-ride',
    tippingCulture: 'Not mandatory, but rounding up bills or leaving ฿20–฿100 for great dining/massage service is appreciated.',
    dishes: [
      { name: 'Wok-Fired Pad Thai & Pad Kra Pao', type: 'Street Food', avgUsd2026: 4, description: 'Tamarind rice noodles with river prawns or fiery holy basil stir-fry topped with crispy egg.' },
      { name: 'Chiang Mai Khao Soi Curry Noodles', type: 'Main Dish', avgUsd2026: 5, description: 'Velvety northern coconut curry broth crowned with crispy golden egg noodles and pickled mustard.' },
      { name: 'Mango Sticky Rice (Khao Niew Mamuang)', type: 'Sweet', avgUsd2026: 3, description: 'Sweet ripe Nam Dok Mai mango over warm coconut-glazed glutinous rice.' },
      { name: 'Cha Yen Iced Thai Tea & Fresh Young Coconut', type: 'Drink', avgUsd2026: 2, description: 'Spiced black tea poured over crushed ice with sweet condensed milk.' },
    ],
  },
  SG: {
    languages: 'English, Mandarin, Malay, Tamil',
    localGreeting: 'Hello · Selamat pagi · Xie xie',
    powerPlug: 'Type G · 230V',
    emergencyNumber: '999 (Police) · 995 (Ambulance)',
    waterSafety: 'Safe, ultra-pure tap water island-wide',
    cardAcceptance: 'Contactless Visa/Mastercard/Apple Pay accepted virtually everywhere (incl. MRT & buses)',
    simGuidance: 'Singtel or StarHub 5G travel eSIM (~$10 for 100GB local data)',
    idealDuration: '3 – 5 days',
    rideHailingApps: 'Grab, Gojek, TADA, and seamless contactless MRT/bus tap-in',
    tippingCulture: 'No tipping expected — restaurants automatically include a 10% service charge.',
    dishes: [
      { name: 'Hainanese Chicken Rice (Maxwell / Tian Tian)', type: 'Street Food', avgUsd2026: 6, description: 'Silky poached chicken over fragrant pandan-ginger rice with chili-garlic sauce.' },
      { name: 'Singapore Chili Crab with Fried Mantou', type: 'Main Dish', avgUsd2026: 42, description: 'Iconic sweet-savory tomato-chili glaze paired with crisp golden dipping buns.' },
      { name: 'Kaya Butter Toast & Soft-Boiled Eggs', type: 'Sweet', avgUsd2026: 5, description: 'Charcoal-grilled toast spread with pandan coconut jam and cold butter.' },
      { name: 'Kopi-C Kosong & Classic Singapore Sling', type: 'Drink', avgUsd2026: 12, description: 'Robust local sock-brewed coffee by morning; gin-cherry cocktail at Raffles by dusk.' },
    ],
  },
  MY: {
    languages: 'Malay & English (widely spoken)',
    localGreeting: 'Selamat pagi · Terima kasih (Thank you)',
    powerPlug: 'Type G · 240V',
    emergencyNumber: '999 (Emergency)',
    waterSafety: 'Boiled or bottled water recommended outside upscale hotels',
    cardAcceptance: 'Cards accepted across KL & Penang hotels; carry RM cash for hawker lanes',
    simGuidance: 'CelcomDigi or Maxis 5G eSIM (~$8–$14 for 15 days)',
    idealDuration: '7 – 12 days',
    rideHailingApps: 'Grab (ubiquitous & affordable), AirAsia Ride, KLIA Ekspres',
    tippingCulture: 'Not expected; a 10% service charge is standard at sit-down restaurants.',
    dishes: [
      { name: 'Penang Char Kway Teow & Assam Laksa', type: 'Street Food', avgUsd2026: 4, description: 'Smoky wok-seared flat rice noodles with prawns or tangy tamarind mackerel soup.' },
      { name: 'Nasi Lemak with Slow-Cooked Beef Rendang', type: 'Main Dish', avgUsd2026: 5, description: 'Coconut-pandan rice served with spiced sambal, crispy anchovies, peanuts, and rich rendang.' },
      { name: 'Cendol Shaved Ice & Nyonya Kuih', type: 'Sweet', avgUsd2026: 3, description: 'Palm-sugar coconut shaved ice with green pandan jelly and red beans.' },
      { name: 'Pulled Teh Tarik & Ipoh White Coffee', type: 'Drink', avgUsd2026: 2, description: 'Frothy hand-poured spiced milk tea served hot or over ice.' },
    ],
  },
  ID: {
    languages: 'Indonesian (English widely spoken in Bali/Java)',
    localGreeting: 'Halo · Terima kasih (Thank you)',
    powerPlug: 'Type C / F · 230V',
    emergencyNumber: '112 (Emergency) · 110 (Police)',
    waterSafety: 'Drink sealed bottled or filtered refill water only',
    cardAcceptance: 'Cards accepted in resorts & beach clubs; IDR cash essential for warungs & temple entries',
    simGuidance: 'Telkomsel 5G eSIM or airport kiosk (~$10–$18 for 25GB)',
    idealDuration: '8 – 14 days',
    rideHailingApps: 'Grab, Gojek (cars & scooters), Bluebird licensed taxis',
    tippingCulture: 'Small tips (Rp 20,000–50,000) for spa therapists & private drivers are warmly appreciated.',
    dishes: [
      { name: 'Balinese Babi Guling or Nasi Campur', type: 'Main Dish', avgUsd2026: 6, description: 'Fragrant steamed rice encircled by spiced satay lilit, lawar greens, and crispy sambal matah.' },
      { name: 'Javanese Nasi Goreng & Satay Ayam', type: 'Street Food', avgUsd2026: 4, description: 'Sweet soy wok-fried rice paired with smoky charcoal peanut-glazed skewers.' },
      { name: 'Pisang Goreng & Dadar Gulung', type: 'Sweet', avgUsd2026: 3, description: 'Pandan crepes rolled with caramelized palm-sugar coconut.' },
      { name: 'Kintamani Single-Origin Coffee & Jamu Tonic', type: 'Drink', avgUsd2026: 4, description: 'Volcanic highland pour-over coffee or golden turmeric-tamarind wellness elixir.' },
    ],
  },
  KR: {
    languages: 'Korean (English signage across metros)',
    localGreeting: 'Annyeonghaseyo (Hello) · Gamsahamnida (Thanks)',
    powerPlug: 'Type C / F · 220V',
    emergencyNumber: '112 (Police) · 119 (Medical) · 1330 (Tourist Line)',
    waterSafety: 'Tap water is treated; filtered dispensers provided free in cafes/hotels',
    cardAcceptance: 'Virtually 100% card-friendly; keep a T-money card with modest KRW cash for transit & markets',
    simGuidance: 'KT / SKT / LG U+ eSIM (~$15–$24 unlimited 5G)',
    idealDuration: '7 – 12 days',
    rideHailingApps: 'Kakao T, Uber (UT), Naver Map (essential for walking/transit navigation)',
    tippingCulture: 'No tipping anywhere in South Korea.',
    dishes: [
      { name: 'Charcoal Korean BBQ (Samgyeopsal & Hanwoo)', type: 'Main Dish', avgUsd2026: 24, description: 'Table-grilled pork belly or marbled beef wrapped in crisp perilla leaves with banchan.' },
      { name: 'Jeonju Bibimbap & Gwangjang Bindaetteok', type: 'Street Food', avgUsd2026: 8, description: 'Sizzling stone-pot rice with seasonal mountain greens or golden mung-bean pancakes.' },
      { name: 'Hotteok Cinnamon Pancake & Injeolmi Bingsu', type: 'Sweet', avgUsd2026: 6, description: 'Brown-sugar walnut griddle cakes or snow-fine milk ice dusted with roasted soybean.' },
      { name: 'Artisanal Makgeolli Rice Wine & Jeju Hallabong Tea', type: 'Drink', avgUsd2026: 6, description: 'Lightly sparkling unfiltered rice brew or citrus honey infusion.' },
    ],
  },
  VN: {
    languages: 'Vietnamese (English common in hotels & tours)',
    localGreeting: 'Xin chào (Hello) · Cảm ơn (Thank you)',
    powerPlug: 'Type A / C / G · 220V',
    emergencyNumber: '113 (Police) · 115 (Ambulance)',
    waterSafety: 'Drink bottled or filtered water only',
    cardAcceptance: 'Cards accepted in boutique hotels & restaurants; VND cash essential for street stalls & markets',
    simGuidance: 'Viettel 5G eSIM (~$8–$14 for generous daily high-speed data)',
    idealDuration: '10 – 14 days',
    rideHailingApps: 'Grab, Xanh SM (quiet electric taxis), Be',
    tippingCulture: 'Not mandatory at street stalls; 10% or 50,000–150,000 VND for tour guides & drivers is standard.',
    dishes: [
      { name: 'Hanoi Phở Bò & Bún Chả', type: 'Street Food', avgUsd2026: 3, description: 'Aromatic star-anise beef broth or smoky grilled pork patties with herbs and rice noodles.' },
      { name: 'Hội An Cao Lầu & Bánh Mì Phượng', type: 'Street Food', avgUsd2026: 3, description: 'Crisp French-Vietnamese baguette packed with pâté, pickled radish, and fresh cilantro.' },
      { name: 'Chè Ba Màu & Crispy Bánh Xèo', type: 'Main Dish', avgUsd2026: 5, description: 'Turmeric-rice sizzling savory crepe stuffed with shrimp and bean sprouts.' },
      { name: 'Hanoi Egg Coffee (Cà Phê Trứng) & Iced Cà Phê Sữa Đá', type: 'Drink', avgUsd2026: 3, description: 'Velvety whipped custard cream layered over bold robusta phin-drip espresso.' },
    ],
  },
  CN: {
    languages: 'Mandarin Chinese (translation apps very helpful)',
    localGreeting: 'Nǐ hǎo (Hello) · Xièxie (Thank you)',
    powerPlug: 'Type A / C / I · 220V',
    emergencyNumber: '110 (Police) · 120 (Ambulance)',
    waterSafety: 'Drink boiled or bottled water nationwide',
    cardAcceptance: 'Link your Visa/Mastercard inside Alipay & WeChat Pay before landing — unlocks 99% of payments!',
    simGuidance: 'Use an international roaming eSIM (e.g. Hong Kong/Singapore routed) for seamless map & app access',
    idealDuration: '10 – 16 days',
    rideHailingApps: 'DiDi (built right inside Alipay mini-app in English) & Amap / Apple Maps',
    tippingCulture: 'No tipping expected in restaurants or taxis; private guides appreciate small discretionary tips.',
    dishes: [
      { name: 'Beijing Roast Peking Duck', type: 'Main Dish', avgUsd2026: 28, description: 'Lacquered crisp-skinned duck carved tableside with steamed pancakes and sweet bean sauce.' },
      { name: 'Shanghai Xiaolongbao Soup Dumplings', type: 'Street Food', avgUsd2026: 6, description: 'Delicate pleated parcels brimming with savory pork broth and black vinegar ginger.' },
      { name: 'Chengdu Sichuan Mapo Tofu & Hotpot', type: 'Main Dish', avgUsd2026: 16, description: 'Numbing-fragrant Sichuan peppercorn chili broth celebrating bold southwestern flavors.' },
      { name: 'Longjing Dragon Well Green Tea & Yunnan Pu-erh', type: 'Drink', avgUsd2026: 5, description: 'Single-estate hand-roasted Hangzhou tea steeped in glass vessels.' },
    ],
  },
  LK: {
    languages: 'Sinhala, Tamil & English (widely spoken)',
    localGreeting: 'Ayubowan (May you live long / Hello)',
    powerPlug: 'Type D / G · 230V',
    emergencyNumber: '119 (Police) · 1990 (Ambulance)',
    waterSafety: 'Drink sealed bottled or filtered water',
    cardAcceptance: 'Cards accepted at boutique stays & restaurants; carry LKR cash for tuk-tuks & local curry spots',
    simGuidance: 'Dialog 5G tourist SIM at Colombo Airport (~$8 for 30GB)',
    idealDuration: '10 – 14 days',
    rideHailingApps: 'PickMe (local Uber for tuk-tuks & cars) & Uber in Colombo/Kandy',
    tippingCulture: '10% at sit-down restaurants and LKR 2,000–4,000/day for dedicated tour drivers.',
    dishes: [
      { name: 'Sri Lankan Rice & 7-Curry Clay-Pot Feast', type: 'Main Dish', avgUsd2026: 7, description: 'Fragrant red rice with jackfruit curry, dhal, pol sambol coconut relish, and crisp papadam.' },
      { name: 'Egg Hoppers (Appa) & Kottu Roti', type: 'Street Food', avgUsd2026: 4, description: 'Bowl-shaped lacy coconut-fermented crepes or rhythmically chopped griddled roti.' },
      { name: 'Wattalappam Spiced Jaggery Custard', type: 'Sweet', avgUsd2026: 3, description: 'Cardamom, clove, and cashew-studded coconut palm-sugar pudding.' },
      { name: 'Ceylon Nuwara Eliya High-Grown Tea & King Coconut', type: 'Drink', avgUsd2026: 2, description: 'Crisp single-estate mountain tea or chilled golden Thambili coconut.' },
    ],
  },
  HK: {
    languages: 'Cantonese & English (widely spoken)',
    localGreeting: 'Néih hóu (Hello) · M̀h’gōi (Thank you / Excuse me)',
    powerPlug: 'Type G · 220V',
    emergencyNumber: '999 (All Emergencies)',
    waterSafety: 'Treated to WHO standards; locals boil or filter due to older building pipes',
    cardAcceptance: 'Octopus card (also on Apple Pay) + Visa/Mastercard accepted almost everywhere; light HKD cash for traditional bakeries',
    simGuidance: 'CSL / 3HK eSIM (~$10 for 10GB+ 5G)',
    idealDuration: '4 – 6 days',
    rideHailingApps: 'Uber, HK Taxi, plus iconic Star Ferry, Trams & MTR via Octopus',
    tippingCulture: '10% service charge is added at most sit-down restaurants; round up small change for taxis.',
    dishes: [
      { name: 'Artisanal Dim Sum (Har Gow, Siu Mai & Char Siu Bao)', type: 'Main Dish', avgUsd2026: 18, description: 'Bamboo-steamed crystal shrimp dumplings and fluffy roasted-pork buns served with pu-erh tea.' },
      { name: 'Crispy Roast Goose & Wonton Noodle Soup', type: 'Main Dish', avgUsd2026: 12, description: 'Plum-glazed caramelized goose or springy duck-egg noodles in dried-flounder broth.' },
      { name: 'Flaky Egg Tart (Dan Tat) & Pineapple Bun', type: 'Sweet', avgUsd2026: 3, description: 'Warm custard pastry or golden-crust bo lo bao sliced with cold salted butter.' },
      { name: 'Silk-Stocking Hong Kong Milk Tea & Yuanyang', type: 'Drink', avgUsd2026: 4, description: 'Ultra-smooth strong black tea blended with evaporated milk.' },
    ],
  },
  // ==================== MIDDLE EAST ====================
  AE: {
    languages: 'Arabic & English (universal in hospitality)',
    localGreeting: 'Marhaba / As-salamu alaykum · Shukran (Thank you)',
    powerPlug: 'Type G · 230V',
    emergencyNumber: '999 (Police) · 998 (Ambulance)',
    waterSafety: 'Desalinated tap water is safe; bottled mineral water is standard in restaurants',
    cardAcceptance: '99% contactless Apple Pay / Visa / Mastercard accepted everywhere, including taxis & metros',
    simGuidance: 'Free 1–10GB tourist eSIM often provided at DXB/AUH immigration, or Etisalat/du eSIM ($14)',
    idealDuration: '5 – 8 days',
    rideHailingApps: 'Careem (Hala Taxi & limos), Uber, RTA Nol card for Dubai Metro',
    tippingCulture: '10–15% at fine dining if service isn’t included; AED 5–20 for bellhops and desert guides.',
    dishes: [
      { name: 'Emirati Lamb Machboos & Al Machboos Rice', type: 'Main Dish', avgUsd2026: 18, description: 'Saffron and dried-lime (loomi) spiced rice slow-cooked with tender braised lamb.' },
      { name: 'Levantine Charcoal Shawarma & Crispy Falafel', type: 'Street Food', avgUsd2026: 6, description: 'Garlic-toum wrapped spit-roasted chicken or herb chickpea patties in warm saj bread.' },
      { name: 'Luqaimat Date-Syrup Dumplings & Kunafa', type: 'Sweet', avgUsd2026: 8, description: 'Golden crisp sweet dough pearls drizzled with dibs date syrup and toasted sesame.' },
      { name: 'Cardamom Gahwa Arabic Coffee & Spiced Karak Chai', type: 'Drink', avgUsd2026: 3, description: 'Light-roasted saffron coffee paired with Medjool dates or creamy street-side karak.' },
    ],
  },
  SA: {
    languages: 'Arabic & English (widely spoken in cities & tourism hubs)',
    localGreeting: 'Ahlan wa Sahlan (Welcome) · Shukran (Thank you)',
    powerPlug: 'Type G · 230V',
    emergencyNumber: '911 (Unified Emergency)',
    waterSafety: 'Bottled or filtered water recommended',
    cardAcceptance: 'Contactless Visa/Mastercard/Apple Pay/Mada accepted virtually everywhere, even in souqs',
    simGuidance: 'STC or Mobily 5G tourist eSIM (~$15 for 20GB)',
    idealDuration: '7 – 12 days',
    rideHailingApps: 'Uber, Careem, Jeeny, plus Riyadh Metro & Haramain High-Speed Rail',
    tippingCulture: 'Not mandatory; 10% at upscale dining or SAR 20–50 for private desert guides is generous.',
    dishes: [
      { name: 'Saudi National Kabsa & Najdi Jareesh', type: 'Main Dish', avgUsd2026: 14, description: 'Fragrant cardamom-clove long-grain rice topped with slow-roasted lamb or spiced chicken.' },
      { name: 'Jeddah Al-Baik Crispy Chicken & Mutabbaq', type: 'Street Food', avgUsd2026: 5, description: 'Flaky pan-griddled savory stuffed pastry from historic Al-Balad markets.' },
      { name: 'Sukkary Dates & Warm Masoub Honey-Banana Bread', type: 'Sweet', avgUsd2026: 6, description: 'Melt-in-the-mouth Qassim golden dates or layered flatbread with clotted cream and honey.' },
      { name: 'Saffron-Cardamom Saudi Qahwa', type: 'Drink', avgUsd2026: 4, description: 'Golden UNESCO-recognized ceremonial hospitality coffee poured from a brass dallah.' },
    ],
  },
  OM: {
    languages: 'Arabic & English (very widely spoken)',
    localGreeting: 'Marhaba · Shukran (Thank you)',
    powerPlug: 'Type G · 240V',
    emergencyNumber: '9999 (All Emergencies)',
    waterSafety: 'Bottled mineral water is standard for drinking',
    cardAcceptance: 'Cards widely accepted in Muscat & resorts; carry OMR cash for Muttrah Souq & Nizwa markets',
    simGuidance: 'Omantel or Ooredoo tourist eSIM (~$13–$18 for 15GB)',
    idealDuration: '7 – 10 days',
    rideHailingApps: 'OTaxi (local Uber), Marhaba Taxi, plus 4x4 rental for Jabal Akhdar/Wahiba',
    tippingCulture: '10% in restaurants if not billed; OMR 3–5/day for 4x4 desert/mountain guides.',
    dishes: [
      { name: 'Omani Shuwa Underground-Roasted Lamb', type: 'Main Dish', avgUsd2026: 16, description: 'Banana-leaf wrapped lamb marinated in aromatic spices and slow-roasted in sand pits.' },
      { name: 'Muttrah Grilled Kingfish & Mishkak Skewers', type: 'Street Food', avgUsd2026: 6, description: 'Tamarind-spiced charcoal meat skewers grilled along Muscat’s evening corniche.' },
      { name: 'Warm Omani Halwa with Saffron & Rosewater', type: 'Sweet', avgUsd2026: 5, description: 'Glossy gelatinous caramelized sweet studded with roasted almonds and cardamom.' },
      { name: 'Omani Kahwa & Fresh Lime-Mint Juice', type: 'Drink', avgUsd2026: 3, description: 'Spiced Arabic coffee served generously in every hotel lobby and mountain village.' },
    ],
  },
  JO: {
    languages: 'Arabic & English (widely spoken)',
    localGreeting: 'Ahlan (Hello) · Shukran (Thank you)',
    powerPlug: 'Type C / D / F / G / J · 230V',
    emergencyNumber: '911 (All Emergencies)',
    waterSafety: 'Drink sealed bottled water throughout Jordan',
    cardAcceptance: 'Cards accepted at hotels, Petra & restaurants; JOD cash needed for small shops & Bedouin camps',
    simGuidance: 'Zain or Orange Jordan airport eSIM (~$15 for 20GB+)',
    idealDuration: '6 – 9 days',
    rideHailingApps: 'Uber, Careem in Amman; JETT tourist buses or private driver along King’s Highway',
    tippingCulture: '10% in restaurants; JOD 5–10/day for drivers and Bedouin jeep guides.',
    dishes: [
      { name: 'Jordanian Mansaf (National Celebration Dish)', type: 'Main Dish', avgUsd2026: 15, description: 'Tender lamb simmered in tangy fermented jameed yogurt sauce over saffron rice and pine nuts.' },
      { name: 'Wadi Rum Bedouin Zarb Underground Feast', type: 'Main Dish', avgUsd2026: 18, description: 'Smoky desert-pit slow-roasted meats and root vegetables lifted straight from glowing embers.' },
      { name: 'Amman Habibah Warm Cheese Kunafa', type: 'Sweet', avgUsd2026: 4, description: 'Crisp shredded kataifi pastry over melted Nabulsi cheese bathed in orange-blossom syrup.' },
      { name: 'Bedouin Sage Tea (Shai bil Maramiya) & Mint Lemonade', type: 'Drink', avgUsd2026: 3, description: 'Fragrant wild desert sage brewed hot with sweet tea.' },
    ],
  },
  TR: {
    languages: 'Turkish (English widely spoken in Istanbul & coasts)',
    localGreeting: 'Merhaba (Hello) · Teşekkürler (Thank you)',
    powerPlug: 'Type C / F · 230V',
    emergencyNumber: '112 (Unified Emergency)',
    waterSafety: 'Drink bottled or filtered water nationwide',
    cardAcceptance: 'Contactless Visa/Mastercard accepted almost everywhere; keep TRY cash for ferries & bazaars',
    simGuidance: 'Pre-install a Turkey travel eSIM ($12–$20) before arrival — cheaper than airport SIM desks',
    idealDuration: '8 – 14 days',
    rideHailingApps: 'BiTaksi, Uber (yellow/turquoise taxis), Istanbulkart for trams, metro & Bosphorus ferries',
    tippingCulture: '10% in sit-down restaurants and rounding up taxi fares is customary.',
    dishes: [
      { name: 'Traditional Serpme Turkish Breakfast & Menemen', type: 'Main Dish', avgUsd2026: 14, description: 'Clotted kaymak cream, honeycomb, olives, simit, cheeses, and spiced tomato-egg skillet.' },
      { name: 'Iskender Kebap, Mantı & Bosphorus Balık Ekmek', type: 'Street Food', avgUsd2026: 9, description: 'Charcoal-grilled mackerel sandwich by Eminönü pier or yogurt-dressed Anatolian dumplings.' },
      { name: 'Gaziantep Pistachio Baklava & Saffron Künefe', type: 'Sweet', avgUsd2026: 6, description: 'Paper-thin 40-layer phyllo crisp with emerald pistachios and light syrup.' },
      { name: 'Tulip-Glass Çay, Sand-Brewed Türk Kahvesi & Ayran', type: 'Drink', avgUsd2026: 3, description: 'Strong velvety Turkish coffee served with lokum delight.' },
    ],
  },
  // ==================== EUROPE ====================
  IT: {
    languages: 'Italian (English widely spoken in cities & coasts)',
    localGreeting: 'Buongiorno / Ciao · Grazie (Thank you)',
    powerPlug: 'Type C / F / L · 230V',
    emergencyNumber: '112 (All Emergencies)',
    waterSafety: 'Safe, crisp tap water — refill free at Rome’s historic “nasoni” fountains',
    cardAcceptance: 'Cards legally accepted everywhere (even for €1.50 espresso); keep €20 cash for tiny markets',
    simGuidance: 'EU roaming or Europe 5G eSIM (~$12–$18 for 10–20GB)',
    idealDuration: '10 – 14 days',
    rideHailingApps: 'FreeNow, itTaxi, Uber Black in Rome/Milan, plus Trenitalia & Italo high-speed rail apps',
    tippingCulture: 'Not mandatory (coperto covers table service); leaving €2–€5 or 5–10% for special meals is appreciated.',
    dishes: [
      { name: 'Roman Cacio e Pepe & Florentine Bistecca', type: 'Main Dish', avgUsd2026: 20, description: 'Hand-rolled tonnarelli tossed with aged Pecorino Romano and cracked black pepper.' },
      { name: 'Neapolitan Wood-Fired Pizza Margherita DOP', type: 'Street Food', avgUsd2026: 11, description: 'Blistered sourdough crust topped with San Marzano tomatoes and buffalo mozzarella.' },
      { name: 'Artisanal Pistachio Gelato & Sicilian Cannoli', type: 'Sweet', avgUsd2026: 5, description: 'Small-batch Bronte pistachio gelato served from covered stainless pozzetti tubs.' },
      { name: 'Bar-Standing Espresso, Aperol Spritz & Chianti Classico', type: 'Drink', avgUsd2026: 6, description: 'Evening golden-hour aperitivo accompanied by olives and focaccia.' },
    ],
  },
  FR: {
    languages: 'French (always greet with Bonjour before switching to English)',
    localGreeting: 'Bonjour (Hello) · Merci beaucoup (Thank you)',
    powerPlug: 'Type C / E · 230V',
    emergencyNumber: '112 (All Emergencies)',
    waterSafety: 'Safe, delicious tap water (“une carafe d’eau” is free at restaurants)',
    cardAcceptance: 'Contactless cards accepted virtually everywhere including bakeries and markets',
    simGuidance: 'Orange Travel or Europe 5G eSIM (~$14–$20)',
    idealDuration: '8 – 14 days',
    rideHailingApps: 'Uber, G7 Taxi, Bolt, plus SNCF Connect for TGV high-speed trains',
    tippingCulture: '15% service is included by law (“service compris”); leave €2–€5 for exceptional hospitality.',
    dishes: [
      { name: 'Butter Croissant, Jambon-Beurre & Bistro Steak Frites', type: 'Main Dish', avgUsd2026: 22, description: 'Flaky Normandy-butter pastry by morning; classic Parisian bistro steak and shallots by dusk.' },
      { name: 'Provençal Bouillabaisse & Breton Buckwheat Galettes', type: 'Main Dish', avgUsd2026: 26, description: 'Saffron Mediterranean seafood stew or crisp savory crêpes from regional kitchens.' },
      { name: 'Macarons, Tarte Tatin & Crème Brûlée', type: 'Sweet', avgUsd2026: 8, description: 'Caramelized orchard apple tart or delicate patisserie confections.' },
      { name: 'Burgundy Pinot Noir, Champagne & Café Crème', type: 'Drink', avgUsd2026: 9, description: 'Terroir-driven regional vintages poured by the glass at neighborhood wine bars.' },
    ],
  },
  CH: {
    languages: 'German, French, Italian, Romansh (English near-universal)',
    localGreeting: 'Grüezi / Bonjour / Ciao · Merci / Danke',
    powerPlug: 'Type C / J · 230V',
    emergencyNumber: '112 (Emergency) · 1414 (Alpine Air Rescue)',
    waterSafety: 'Crystal-clear glacial tap & village fountain water everywhere',
    cardAcceptance: '99% cashless card & Apple Pay society; CHF cash rarely needed',
    simGuidance: 'Verify your Europe eSIM explicitly includes Switzerland (non-EU roaming zone!)',
    idealDuration: '6 – 10 days',
    rideHailingApps: 'SBB Mobile App (gold standard for trains, boats & cable cars), Uber in Zurich/Geneva',
    tippingCulture: 'Service is included in prices; rounding up to the nearest CHF 2–5 is polite.',
    dishes: [
      { name: 'Gruyère & Vacherin Alpine Cheese Fondue', type: 'Main Dish', avgUsd2026: 32, description: 'Bubbling white-wine mountain cheese dipped with crusty bread and boiled new potatoes.' },
      { name: 'Golden Bernese Rösti & Zürcher Geschnetzeltes', type: 'Main Dish', avgUsd2026: 29, description: 'Crisp pan-fried shredded potato cake paired with creamy mushroom veal ragout.' },
      { name: 'Artisanal Swiss Läderach / Sprüngli Pralines', type: 'Sweet', avgUsd2026: 9, description: 'Fresh hazelnut-gianduja bark chocolate and Luxemburgerli mini macarons.' },
      { name: 'Lavaux Chasselas White Wine & Rivella', type: 'Drink', avgUsd2026: 9, description: 'Crisp terraced-vineyard white wine overlooking Lake Geneva.' },
    ],
  },
  ES: {
    languages: 'Spanish & regional Catalan/Basque/Galician (English common in tourism)',
    localGreeting: '¡Hola! (Hello) · ¡Muchas gracias! (Thank you)',
    powerPlug: 'Type C / F · 230V',
    emergencyNumber: '112 (All Emergencies)',
    waterSafety: 'Safe tap water across Spain (Madrid’s mountain water is famous)',
    cardAcceptance: 'Tap-to-pay cards accepted nearly everywhere, even for small tapas',
    simGuidance: 'EU roaming or Spain/Europe 5G eSIM (~$12–$18)',
    idealDuration: '9 – 14 days',
    rideHailingApps: 'Cabify, Uber, FreeNow, plus Renfe / Iryo / Ouigo high-speed trains',
    tippingCulture: 'Not expected; leaving €1–€3 or 5% for standout sit-down dinners is generous.',
    dishes: [
      { name: 'Valencian Wood-Fired Paella & Jamón Ibérico de Bellota', type: 'Main Dish', avgUsd2026: 22, description: 'Saffron socarrat rice or acorn-fed cured ham sliced paper-thin.' },
      { name: 'San Sebastián Pintxos & Andalusian Salmorejo', type: 'Street Food', avgUsd2026: 12, description: 'Artful bar-top bites and velvety chilled Córdoba tomato soup.' },
      { name: 'Churros con Chocolate & Burnt Basque Cheesecake', type: 'Sweet', avgUsd2026: 7, description: 'Caramelized creamy cheesecake invented at La Viña in Donostia.' },
      { name: 'Rioja Reserva, Cava & Horchata de Chufa', type: 'Drink', avgUsd2026: 6, description: 'Crisp Catalan sparkling wine or sweet chilled tiger-nut milk in Valencia.' },
    ],
  },
  PT: {
    languages: 'Portuguese (English very widely spoken)',
    localGreeting: 'Olá (Hello) · Obrigado / Obrigada (Thank you)',
    powerPlug: 'Type C / F · 230V',
    emergencyNumber: '112 (All Emergencies)',
    waterSafety: 'Safe, clean tap water nationwide',
    cardAcceptance: 'Cards widely accepted; carry €20 cash for vintage Lisbon trams & tiny tascas',
    simGuidance: 'MEO / Vodafone PT or Europe 5G eSIM (~$12–$16)',
    idealDuration: '7 – 12 days',
    rideHailingApps: 'Bolt (very affordable), Uber, CP Comboios de Portugal rail',
    tippingCulture: '5–10% at sit-down restaurants is appreciated; skip cover starters (“couvert”) if untouched.',
    dishes: [
      { name: 'Bacalhau à Brás & Charcoal-Grilled Sardines', type: 'Main Dish', avgUsd2026: 17, description: 'Shredded salt cod with matchstick potatoes and olives, or smoky Atlantic sardines.' },
      { name: 'Porto Francesinha & Bifana Pork Sandwich', type: 'Street Food', avgUsd2026: 8, description: 'Garlic-marinated warm pork roll enjoyed standing at classic Lisbon tascas.' },
      { name: 'Warm Pastéis de Nata Custard Tarts', type: 'Sweet', avgUsd2026: 2, description: 'Blistered puff pastry filled with cinnamon-dusted egg custard fresh from the oven.' },
      { name: 'Douro Valley Tawny Port, Vinho Verde & Ginjinha', type: 'Drink', avgUsd2026: 6, description: 'Crisp lightly effervescent northern white wine or sour-cherry liqueur.' },
    ],
  },
  GR: {
    languages: 'Greek (English near-universal in cities & islands)',
    localGreeting: 'Yassas (Hello) · Efcharistó (Thank you)',
    powerPlug: 'Type C / F · 230V',
    emergencyNumber: '112 (All Emergencies)',
    waterSafety: 'Safe in Athens & mainland; drink bottled water on arid Cycladic islands',
    cardAcceptance: 'Cards legally required everywhere; carry light EUR cash for island ferries & small bakeries',
    simGuidance: 'Cosmote or Europe 5G eSIM (~$14–$18)',
    idealDuration: '8 – 12 days',
    rideHailingApps: 'FreeNow, Uber Taxi in Athens, Ferryhopper app for all Aegean islands',
    tippingCulture: '5–10% in tavernas and rounding up taxi fares is customary.',
    dishes: [
      { name: 'Aegean Grilled Octopus, Moussaka & Cretan Dakos', type: 'Main Dish', avgUsd2026: 18, description: 'Sun-dried sea octopus drizzled with cold-pressed olive oil and wild mountain oregano.' },
      { name: 'Warm Pita Souvlaki & Flaky Spanakopita', type: 'Street Food', avgUsd2026: 5, description: 'Charcoal-grilled skewers with cool tzatziki or crisp spinach-feta phyllo pie.' },
      { name: 'Thyme-Honey Loukoumades & Orange Portokalopita', type: 'Sweet', avgUsd2026: 6, description: 'Golden honey-drenched dough puffs dusted with cinnamon and crushed walnuts.' },
      { name: 'Freddo Espresso, Assyrtiko White Wine & Ouzo', type: 'Drink', avgUsd2026: 5, description: 'Volcanic Santorini mineral white wine or iced whipped double espresso.' },
    ],
  },
  GB: {
    languages: 'English (plus Welsh & Scottish Gaelic)',
    localGreeting: 'Hello · Cheers / Thank you',
    powerPlug: 'Type G · 230V',
    emergencyNumber: '999 or 112',
    waterSafety: 'Safe, clean tap water nationwide',
    cardAcceptance: 'Almost 100% contactless card/Apple Pay (including London Tube & buses)',
    simGuidance: 'UK / Europe 5G eSIM (~$12–$18); check UK roaming inclusion separately from EU',
    idealDuration: '8 – 14 days',
    rideHailingApps: 'Uber, Bolt, FreeNow (Black Cabs), Trainline & contactless Oyster/card',
    tippingCulture: '12.5% optional service charge is usually added to restaurant bills; no tipping needed at pub bars.',
    dishes: [
      { name: 'Sunday Roast with Yorkshire Pudding & Sticky Toffee', type: 'Main Dish', avgUsd2026: 26, description: 'Slow-roasted heritage beef or lamb with crispy roasties and rich gravy in a historic pub.' },
      { name: 'Borough Market Fish & Chips & Scottish Cullen Skink', type: 'Street Food', avgUsd2026: 14, description: 'Beer-battered sustainable haddock with mushy peas or creamy smoked-haddock chowder.' },
      { name: 'Traditional Afternoon Tea Scones & Clotted Cream', type: 'Sweet', avgUsd2026: 16, description: 'Warm buttermilk scones layered with Cornish clotted cream and berry preserve.' },
      { name: 'Single-Malt Speyside Whisky & Real Cask Ale', type: 'Drink', avgUsd2026: 10, description: 'Smooth Highland malt or crisp English sparkling wine from Sussex.' },
    ],
  },
  DE: {
    languages: 'German (English widely spoken)',
    localGreeting: 'Hallo / Guten Tag · Danke (Thank you)',
    powerPlug: 'Type C / F · 230V',
    emergencyNumber: '112 (Medical/Fire) · 110 (Police)',
    waterSafety: 'Pure, regulated tap water nationwide',
    cardAcceptance: 'Cards widely accepted in cities; carry €30–€50 cash for traditional bakeries & beer gardens',
    simGuidance: 'Europe 5G eSIM (~$12–$18)',
    idealDuration: '8 – 12 days',
    rideHailingApps: 'FreeNow, Uber, Bolt, plus DB Navigator for ICE rail & Deutschland-Ticket',
    tippingCulture: 'Round up 5–10% directly when paying the server (say the total you wish to pay).',
    dishes: [
      { name: 'Bavarian Schweinshaxe, Käsespätzle & Sauerbraten', type: 'Main Dish', avgUsd2026: 19, description: 'Caramelized onion cheese egg noodles or slow-braised Rhine roast.' },
      { name: 'Berlin Currywurst, Döner Kebap & Warm Brezel', type: 'Street Food', avgUsd2026: 6, description: 'Soft lye-crusted Bavarian pretzel fresh from the oven or iconic street currywurst.' },
      { name: 'Black Forest Gateau (Schwarzwälder Kirschtorte)', type: 'Sweet', avgUsd2026: 7, description: 'Layered chocolate sponge, sour cherries, and Kirschwasser cream.' },
      { name: 'Mosel Riesling, Munich Helles & Apfelschorle', type: 'Drink', avgUsd2026: 6, description: 'Crisp slate-grown white wine or refreshing sparkling apple spritzer.' },
    ],
  },
  GE: {
    languages: 'Georgian (English common among youth & hospitality)',
    localGreeting: 'Gamarjoba (Hello) · Madloba (Thank you)',
    powerPlug: 'Type C / F · 220V',
    emergencyNumber: '112 (All Emergencies)',
    waterSafety: 'Mountain tap water in Tbilisi & Kazbegi is generally safe and crisp',
    cardAcceptance: 'Tap-to-pay cards work across Tbilisi/Batumi; carry GEL cash for rural guesthouses & wineries',
    simGuidance: 'MagtiCom 5G airport SIM or eSIM (~$6–$12 unlimited week)',
    idealDuration: '7 – 12 days',
    rideHailingApps: 'Bolt (super affordable), Yandex Go, Georgian Railway app',
    tippingCulture: '10% service charge is often included on menus; tip 10% otherwise.',
    dishes: [
      { name: 'Adjaruli Khachapuri Cheese-Filled Bread Boat', type: 'Main Dish', avgUsd2026: 7, description: 'Wood-fired golden bread filled with bubbling Sulguni cheese, farm butter, and egg yolk.' },
      { name: 'Spiced Mountain Khinkali Soup Dumplings', type: 'Main Dish', avgUsd2026: 6, description: 'Twisted juicy dumplings eaten by hand—bite, sip the aromatic broth, leave the dough knot.' },
      { name: 'Walnut-Pomegranate Badrijani & Churchkhela', type: 'Sweet', avgUsd2026: 4, description: 'Grape-must dipped walnut strings and roasted eggplant with garlic-walnut paste.' },
      { name: '8,000-Year Qvevri Amber Wine & Tarragon Lemonade', type: 'Drink', avgUsd2026: 5, description: 'Natural clay-amphora Kakheti wines poured generously at supra feasts.' },
    ],
  },
  // ==================== AFRICA ====================
  EG: {
    languages: 'Arabic (English widely spoken in tourism)',
    localGreeting: 'Ahlan / Salam Alaykum · Shukran (Thank you)',
    powerPlug: 'Type C / F · 220V',
    emergencyNumber: '126 (Tourist Police) · 123 (Ambulance)',
    waterSafety: 'Drink sealed bottled water only',
    cardAcceptance: 'Major monuments (Giza, GEM, Luxor) are now CARD-ONLY; carry EGP cash for souqs & tips',
    simGuidance: 'Orange / Vodafone Egypt airport SIM (~$8–$14 for 20GB+)',
    idealDuration: '8 – 12 days',
    rideHailingApps: 'Uber, Careem, InDrive in Cairo/Alexandria; private drivers & Nile dahabiyas in Upper Egypt',
    tippingCulture: 'Baksheesh (10% in dining, EGP 50–200 for guides/drivers/porters) is a standard part of service.',
    dishes: [
      { name: 'Koshary (Egypt’s Beloved Comfort Bowl)', type: 'Street Food', avgUsd2026: 3, description: 'Layered lentils, rice, pasta, crispy fried onions, chickpeas, and spiced tomato-garlic vinegar.' },
      { name: 'Ta’ameya Fava Falafel & Ful Medames', type: 'Street Food', avgUsd2026: 2, description: 'Emerald herb-packed fava bean patties crisp on the outside, airy inside.' },
      { name: 'Warm Om Ali Pistachio Bread Pudding', type: 'Sweet', avgUsd2026: 4, description: 'Flaky pastry baked in sweet spiced milk with raisins, coconut, and roasted nuts.' },
      { name: 'Iced Karkadeh Hibiscus Tea & Fresh Sugarcane Juice', type: 'Drink', avgUsd2026: 2, description: 'Ruby-red Nubian hibiscus infusion served chilled along the Nile.' },
    ],
  },
  MA: {
    languages: 'Arabic, Amazigh (Berber) & French (English growing fast)',
    localGreeting: 'Salam Alaykum · Shukran (Thank you)',
    powerPlug: 'Type C / E · 220V',
    emergencyNumber: '19 (Police) · 15 (Ambulance)',
    waterSafety: 'Drink sealed bottled or filtered water',
    cardAcceptance: 'Cards accepted at riads, ONCF trains & fine dining; MAD cash essential inside medina souqs',
    simGuidance: 'Maroc Telecom or Orange airport SIM/eSIM (~$10–$15 for 20GB)',
    idealDuration: '8 – 12 days',
    rideHailingApps: 'InDrive, Careem (Casablanca/Rabat), petit taxis (agree/insist on meter), ONCF Al Boraq Rail',
    tippingCulture: '10% in restaurants and MAD 20–50 for riad porters & medina guides.',
    dishes: [
      { name: 'Slow-Simmered Preserved Lemon Chicken or Lamb Tagine', type: 'Main Dish', avgUsd2026: 10, description: 'Conical clay-pot stew fragrant with saffron, olives, apricots, and warm khobz bread.' },
      { name: 'Fes Pastilla & Friday Seven-Vegetable Couscous', type: 'Main Dish', avgUsd2026: 12, description: 'Crisp flaky warqa pastry dusted with cinnamon and roasted almonds.' },
      { name: 'Kaab el Ghazal Almond Pastries & Warm Msemen', type: 'Sweet', avgUsd2026: 3, description: 'Orange-blossom almond crescents and flaky honey-drizzled flatbread.' },
      { name: 'Fresh Marrakech Mint Tea (Atay) & Pomegranate Juice', type: 'Drink', avgUsd2026: 2, description: 'High-poured sweet gunpowder green tea infused with fresh spearmint.' },
    ],
  },
  ZA: {
    languages: 'English, Zulu, Xhosa, Afrikaans & 7 official tongues',
    localGreeting: 'Sawubona / Hello · Enkosi / Dankie',
    powerPlug: 'Type M / N / C · 230V',
    emergencyNumber: '10111 (Police) · 10177 (Ambulance)',
    waterSafety: 'Tap water is safe to drink in Cape Town, Winelands & major cities',
    cardAcceptance: '98% tap-to-pay card & Apple Pay society across cities, wineries & SANParks',
    simGuidance: 'Vodacom or MTN 5G eSIM (~$12–$18 for 15GB)',
    idealDuration: '10 – 14 days',
    rideHailingApps: 'Uber (excellent & affordable across Cape Town/Joburg), Bolt, Gautrain',
    tippingCulture: '10–15% is standard at restaurants; ZAR 150–250/day for safari rangers and trackers.',
    dishes: [
      { name: 'Cape Malay Bobotie & Braai Flame-Grilled Feast', type: 'Main Dish', avgUsd2026: 15, description: 'Fragrant spiced bake with golden custard topping, yellow raisin rice, and peach chutney.' },
      { name: 'Durban Bunny Chow & Artisan Biltong', type: 'Street Food', avgUsd2026: 6, description: 'Hollowed soft bread loaf brimming with aromatic curry or coriander-cured dried beef.' },
      { name: 'Warm Malva Pudding with Amarula Custard', type: 'Sweet', avgUsd2026: 6, description: 'Caramelized apricot-jam sponge cake drenched in warm vanilla cream sauce.' },
      { name: 'Stellenbosch Pinotage, Chenin Blanc & Red Rooibos Tea', type: 'Drink', avgUsd2026: 7, description: 'World-class Cape Winelands pours and naturally caffeine-free Cederberg tea.' },
    ],
  },
  KE: {
    languages: 'Swahili & English (widely spoken)',
    localGreeting: 'Jambo / Habari · Asante sana (Thank you)',
    powerPlug: 'Type G · 240V',
    emergencyNumber: '999 or 112',
    waterSafety: 'Drink bottled or filtered water nationwide',
    cardAcceptance: 'Cards accepted at lodges & Nairobi spots; M-Pesa mobile money & KES cash rule local purchases',
    simGuidance: 'Safaricom SIM/eSIM (~$10–$16; best signal even across savanna reserves)',
    idealDuration: '8 – 12 days',
    rideHailingApps: 'Uber, Bolt, Little Cab in Nairobi/Mombasa; Madaraka Express rail & bush flights',
    tippingCulture: '10% in restaurants; $15–$25/day per guest for safari driver-guides and camp staff boxes.',
    dishes: [
      { name: 'Nyama Choma Charcoal-Roasted Meat & Ugali', type: 'Main Dish', avgUsd2026: 11, description: 'Slow-grilled goat or beef served with tangy kachumbari tomato-onion relish.' },
      { name: 'Swahili Coconut Fish Curry & Crispy Samosas', type: 'Street Food', avgUsd2026: 6, description: 'Tamarind-cardamom coastal stew paired with fluffy mahamri cardamom doughnuts.' },
      { name: 'Warm Mandazi & Coastal Halwa', type: 'Sweet', avgUsd2026: 3, description: 'Light coconut-scented Swahili breakfast puffs.' },
      { name: 'Single-Origin Kenyan AA Coffee & Dawa Cocktail', type: 'Drink', avgUsd2026: 5, description: 'Bright berry-noted highland brew or honey-lime-ginger sundowner.' },
    ],
  },
  // ==================== AMERICAS & OCEANIA ====================
  US: {
    languages: 'English (Spanish widely spoken across Southwest/South)',
    localGreeting: 'Hello / Hi there · Thank you',
    powerPlug: 'Type A / B · 120V',
    emergencyNumber: '911 (All Emergencies)',
    waterSafety: 'Safe tap water nationwide',
    cardAcceptance: '99% card & Apple Pay / Google Pay acceptance everywhere',
    simGuidance: 'T-Mobile / AT&T / Verizon 5G travel eSIM (~$18–$28 for 15–30 days)',
    idealDuration: '10 – 16 days',
    rideHailingApps: 'Uber, Lyft, Waymo (Phoenix/SF/LA), Amtrak Scenic Rail & contactless city metros',
    tippingCulture: '18–20% is expected at sit-down restaurants, bars, and guided tours (note: sales tax adds at checkout).',
    dishes: [
      { name: 'Regional Wood-Smoked BBQ & Maine Lobster Roll', type: 'Main Dish', avgUsd2026: 24, description: 'Oak-smoked Texas brisket or warm buttered New England lobster on toasted brioche.' },
      { name: 'New York Wood-Fired Slice & New Orleans Beignets', type: 'Street Food', avgUsd2026: 8, description: 'Crisp foldable thin-crust pizza or powdered-sugar French Quarter pastries.' },
      { name: 'Key Lime Pie & Pacific Northwest Marionberry Cobbler', type: 'Sweet', avgUsd2026: 9, description: 'Tart citrus-graham classic or warm wild-berry orchard bake.' },
      { name: 'Napa Cabernet, Craft IPA & Third-Wave Pour-Over', type: 'Drink', avgUsd2026: 10, description: 'Celebrated West Coast vineyards and independent coffee roasters.' },
    ],
  },
  MX: {
    languages: 'Spanish (English common in resorts & CDMX neighborhoods)',
    localGreeting: '¡Hola! · ¡Muchas gracias! (Thank you)',
    powerPlug: 'Type A / B · 127V',
    emergencyNumber: '911 (All Emergencies)',
    waterSafety: 'Drink purified/bottled water (restaurants serve purified ice)',
    cardAcceptance: 'Cards widely accepted in restaurants & hotels; MXN cash essential for street tacos & markets',
    simGuidance: 'Telcel 5G eSIM (~$12–$18; best coverage outside cities)',
    idealDuration: '8 – 14 days',
    rideHailingApps: 'Uber, DiDi (very affordable in CDMX/Oaxaca/Guadalajara), ADO luxury intercity coaches',
    tippingCulture: '10–15% is standard at sit-down restaurants and MX$20–50 for baggage/guides.',
    dishes: [
      { name: 'Tacos al Pastor & Oaxacan Mole Negro', type: 'Street Food', avgUsd2026: 5, description: 'Spit-roasted achiote pork with charred pineapple or 30-ingredient velvety chocolate-chili mole.' },
      { name: 'Yucatán Cochinita Pibil & Baja Fish Tacos', type: 'Main Dish', avgUsd2026: 11, description: 'Citrus-marinated slow-roasted pork with pickled red onions on fresh heirloom masa.' },
      { name: 'Warm Churros, Pan Dulce & Oaxacan Hot Chocolate', type: 'Sweet', avgUsd2026: 4, description: 'Stone-ground cinnamon cacao whisked to a rich foam.' },
      { name: 'Artisanal Espadín Mezcal & Agua Fresca de Jamaica', type: 'Drink', avgUsd2026: 7, description: 'Small-batch smoky palenque mezcal sipped slowly with orange slices and sal de gusano.' },
    ],
  },
  PE: {
    languages: 'Spanish & Quechua (English common in Lima/Cusco)',
    localGreeting: '¡Hola! · ¡Gracias! · Sulpayki (Quechua)',
    powerPlug: 'Type A / C · 220V',
    emergencyNumber: '105 (Police) · 106 (Medical)',
    waterSafety: 'Drink bottled or boiled water everywhere',
    cardAcceptance: 'Cards widely accepted in Lima, Cusco & Sacred Valley; carry PEN cash for artisan markets',
    simGuidance: 'Claro or Entel Peru eSIM (~$12–$18)',
    idealDuration: '9 – 14 days',
    rideHailingApps: 'Uber, Cabify in Lima/Cusco; PeruRail & Inca Rail for Machu Picchu',
    tippingCulture: '10% at upscale restaurants; S/20–S/50/day for Andean trekking guides & porters.',
    dishes: [
      { name: 'Lima Classic Ceviche with Leche de Tigre', type: 'Main Dish', avgUsd2026: 14, description: 'Line-caught sea bass cured fresh in key lime, ají limo chili, sweet potato, and giant choclo corn.' },
      { name: 'Wok-Seared Lomo Saltado & Causa Limeña', type: 'Main Dish', avgUsd2026: 13, description: 'Peruvian-Chinese soy-flamed beef stir-fry served over crisp Andean potatoes.' },
      { name: 'Warm Picarones with Fig-Spiced Chancaca Syrup', type: 'Sweet', avgUsd2026: 4, description: 'Golden squash-and-sweet-potato rings drizzled with warm cane syrup.' },
      { name: 'Pisco Sour, Chicha Morada & Andean Coca Tea', type: 'Drink', avgUsd2026: 7, description: 'Frothy grape-brandy lime cocktail or soothing high-altitude herbal infusion.' },
    ],
  },
  BR: {
    languages: 'Portuguese (English in major hotels & Rio/São Paulo)',
    localGreeting: 'Olá / Tudo bem? · Obrigado / Obrigada',
    powerPlug: 'Type N / C · 127V / 220V',
    emergencyNumber: '190 (Police) · 192 (Ambulance)',
    waterSafety: 'Drink filtered or bottled water',
    cardAcceptance: 'Tap-to-pay cards work even with beach vendors; carry modest BRL cash for small kiosks',
    simGuidance: 'Vivo or Claro Brazil eSIM (~$12–$20)',
    idealDuration: '9 – 14 days',
    rideHailingApps: 'Uber & 99 (ubiquitous, safe & very inexpensive across Brazil)',
    tippingCulture: '10% (“serviço”) is usually included automatically on restaurant bills.',
    dishes: [
      { name: 'Churrasco Picanha & Saturday Feijoada', type: 'Main Dish', avgUsd2026: 20, description: 'Rock-salt flame-grilled top sirloin or rich black-bean stew with farofa and orange slices.' },
      { name: 'Bahian Moqueca & Warm Pão de Queijo', type: 'Street Food', avgUsd2026: 8, description: 'Coconut-dendê seafood clay stew or chewy Minas Gerais cheese bread.' },
      { name: 'Amazonian Açaí Bowl & Brigadeiro Truffles', type: 'Sweet', avgUsd2026: 5, description: 'Pure antioxidant-rich berry sorbet topped with granola and fresh banana.' },
      { name: 'Fresh Lime Caipirinha & Iced Água de Coco', type: 'Drink', avgUsd2026: 6, description: 'Muddled Tahitian lime and artisanal cachaça enjoyed watching Ipanema sunset.' },
    ],
  },
  AU: {
    languages: 'English',
    localGreeting: 'G’day / Hello · Cheers / Thanks',
    powerPlug: 'Type I · 230V',
    emergencyNumber: '000 (All Emergencies)',
    waterSafety: 'Safe, clean tap water nationwide',
    cardAcceptance: 'Nearly 100% contactless tap-to-pay (note: 10–15% public-holiday restaurant surcharges)',
    simGuidance: 'Telstra or Optus 5G travel eSIM (~$15–$22; Telstra has widest Outback coverage)',
    idealDuration: '12 – 18 days',
    rideHailingApps: 'Uber, DiDi, contactless Opal (Sydney) / Myki (Melbourne) transit',
    tippingCulture: 'Not expected — hospitality wages are built into menu prices; 10% optional for fine dining.',
    dishes: [
      { name: 'Sydney Rock Oysters & Barramundi Coastal Grill', type: 'Main Dish', avgUsd2026: 28, description: 'Briny mineral harbor oysters or crisp-skinned native barramundi with finger lime.' },
      { name: 'Melbourne Smashed Avo Brunch & Artisan Meat Pie', type: 'Street Food', avgUsd2026: 14, description: 'Sourdough topped with heirloom tomatoes, whipped feta, dukkah, and poached farm eggs.' },
      { name: 'Crisp-Shell Berry Pavlova & Lamingtons', type: 'Sweet', avgUsd2026: 8, description: 'Marshmallow-centered meringue crowned with passionfruit and fresh whipped cream.' },
      { name: 'Melbourne Flat White & Barossa Shiraz', type: 'Drink', avgUsd2026: 6, description: 'Velvety microfoam espresso crafted by world-leading specialty baristas.' },
    ],
  },
  NZ: {
    languages: 'English & Te Reo Māori',
    localGreeting: 'Kia ora (Hello / Be well / Thank you)',
    powerPlug: 'Type I · 230V',
    emergencyNumber: '111 (All Emergencies)',
    waterSafety: 'Pure alpine tap water nationwide',
    cardAcceptance: '99% cashless card & Apple Pay society across both islands',
    simGuidance: 'One NZ or Spark 5G travel eSIM (~$16–$24)',
    idealDuration: '10 – 16 days',
    rideHailingApps: 'Uber in cities; InterCity coaches, Great Journeys NZ rail & campervan/car rentals',
    tippingCulture: 'No tipping expected anywhere in New Zealand.',
    dishes: [
      { name: 'Marlborough Green-Lipped Mussels & High-Country Lamb', type: 'Main Dish', avgUsd2026: 26, description: 'Steamed in crisp local Sauvignon Blanc, garlic, and coastal herbs.' },
      { name: 'Traditional Māori Hāngī & Bluff Oysters', type: 'Main Dish', avgUsd2026: 24, description: 'Earth-oven slow-steamed meats and kumara sweet potato rich with subtle woodsmoke.' },
      { name: 'Hokey Pokey Ice Cream & Kiwifruit Pavlova', type: 'Sweet', avgUsd2026: 6, description: 'Creamy vanilla swirled with crunchy golden honeycomb toffee.' },
      { name: 'Marlborough Sauvignon Blanc, Central Otago Pinot & Flat White', type: 'Drink', avgUsd2026: 8, description: 'Zesty gooseberry-noted white wines and velvety artisan coffee.' },
    ],
  },
};

// Continent-level fallbacks so all 105 countries have accurate, realistic specs & culinary profiles
interface RegionalBaseline {
  plug: string;
  emergency: string;
  water: string;
  cards: string;
  sim: string;
  rideApps: string;
  tipping: string;
  greeting: string;
  dishes: LocalDishGuide[];
}

const REGIONAL_BASELINES: Record<string, RegionalBaseline> = {
  Europe: {
    plug: 'Type C / F · 230V',
    emergency: '112 (Pan-European Emergency)',
    water: 'Safe, clean tap water across cities & alpine towns',
    cards: 'Contactless Visa/Mastercard/Apple Pay accepted almost everywhere; keep light local cash for markets',
    sim: 'Pan-European 5G travel eSIM (~$12–$20 for 10–20GB across borders)',
    rideApps: 'Bolt, Uber, FreeNow, plus national rail & contactless metro passes',
    tipping: '5–10% at sit-down restaurants for attentive service; rounding up at cafes is appreciated.',
    greeting: 'Warm local greeting ("Hello" & "Thank you") always opens doors',
    dishes: [
      { name: 'Regional Heritage Slow-Braised Main', type: 'Main Dish', avgUsd2026: 18, description: 'Time-honored local specialty prepared with seasonal regional produce and herbs.' },
      { name: 'Old-Town Bakery Pastry & Artisan Market Bite', type: 'Street Food', avgUsd2026: 6, description: 'Oven-warm savory pastry or charcuterie plate from historic central squares.' },
      { name: 'Traditional Café Cake or Custard Tart', type: 'Sweet', avgUsd2026: 6, description: 'Classic European patisserie slice paired with afternoon coffee.' },
      { name: 'Local Estate Wine or Craft Beer', type: 'Drink', avgUsd2026: 7, description: 'Indigenous varietal vintage or small-batch brew from nearby valleys.' },
    ],
  },
  Asia: {
    plug: 'Type A / C / G · 220–240V',
    emergency: '112 / Local Tourist Police',
    water: 'Drink sealed bottled or filtered water outside Japan/Singapore/Korea',
    cards: 'Cards accepted at boutique stays & restaurants; keep local currency cash for night markets',
    sim: 'Regional Asia 5G travel eSIM (~$10–$18 for 10–20GB)',
    rideApps: 'Grab, Bolt, Yandex Go (Central Asia), Uber, and modern intercity rail',
    tipping: 'Not mandatory in most local eateries; 10% or modest tips for private guides & drivers are appreciated.',
    greeting: 'Friendly smile with local hello & thank you',
    dishes: [
      { name: 'Signature Aromatic Noodle or Rice Platter', type: 'Main Dish', avgUsd2026: 9, description: 'Fragrant national classic balancing fresh herbs, slow-simmered broth, or wok-seared spices.' },
      { name: 'Night Market Skewers & Hand-Folded Dumplings', type: 'Street Food', avgUsd2026: 4, description: 'Freshly grilled street bites enjoyed along lively lantern-lit evening lanes.' },
      { name: 'Tropical Fruit & Spiced Local Sweet', type: 'Sweet', avgUsd2026: 4, description: 'Regional sticky rice, honey pastry, or chilled coconut confection.' },
      { name: 'Single-Origin Regional Tea or Spiced Coffee', type: 'Drink', avgUsd2026: 3, description: 'Highland leaf brew or sweet chilled local café favorite.' },
    ],
  },
  'Middle East': {
    plug: 'Type G / C · 230V',
    emergency: '999 / 911 / 112',
    water: 'Bottled or filtered mineral water recommended',
    cards: 'Contactless cards accepted widely across hotels, malls & cafes; carry cash for traditional souqs',
    sim: 'Middle East / local 5G tourist eSIM (~$12–$18 for 15GB)',
    rideApps: 'Careem, Uber, OTaxi, plus clean urban metro & intercity coaches',
    tipping: '10% in sit-down dining (if service isn’t included) and modest tips for desert/heritage guides.',
    greeting: 'Marhaba (Hello) · Shukran (Thank you)',
    dishes: [
      { name: 'Spiced Saffron Rice & Slow-Roasted Lamb', type: 'Main Dish', avgUsd2026: 16, description: 'Festive regional centerpiece perfumed with cardamom, cinnamon, and toasted nuts.' },
      { name: 'Warm Mezzeh Spread, Hummus & Charcoal Kebabs', type: 'Street Food', avgUsd2026: 8, description: 'Silky chickpea tahini, smoky baba ganoush, and pillowy oven-baked flatbread.' },
      { name: 'Pistachio Baklava, Halwa or Warm Kunafa', type: 'Sweet', avgUsd2026: 6, description: 'Honeyed rosewater pastries served generously alongside evening tea.' },
      { name: 'Cardamom Arabic Coffee & Fresh Mint Lemonade', type: 'Drink', avgUsd2026: 4, description: 'Timeless Arabian welcome ritual poured with sweet Medjool dates.' },
    ],
  },
  Africa: {
    plug: 'Type G / C / M · 220–240V',
    emergency: '112 / 999',
    water: 'Drink sealed bottled or lodge-filtered water everywhere',
    cards: 'Cards accepted at safari lodges & city hotels; carry clean local currency or USD cash for parks & crafts',
    sim: 'Local airport 4G/5G SIM (Safaricom/MTN/Orange/Vodacom ~$10–$18) gives best park coverage',
    rideApps: 'Uber, Bolt, InDrive in capitals; private 4x4 safari guides & bush hops in reserves',
    tipping: '10% at restaurants; $10–$20/day per traveler for safari guides & camp staff is customary.',
    greeting: 'Warm local welcome ("Jambo", "Salam", or "Sawubona")',
    dishes: [
      { name: 'Flame-Grilled Coastal Seafood or Spiced Stew', type: 'Main Dish', avgUsd2026: 14, description: 'Rich slow-simmered regional dish infused with aromatic spices, coconut, or tomato relish.' },
      { name: 'Charcoal Market Skewers & Crisp Savory Pastries', type: 'Street Food', avgUsd2026: 5, description: 'Freshly grilled local bites paired with tangy chili-lime salsa.' },
      { name: 'Tropical Fruit Platter & Honeyed Pastries', type: 'Sweet', avgUsd2026: 5, description: 'Sun-ripened mango, passionfruit, and warm spiced dough treats.' },
      { name: 'Highland Arabica Coffee, Hibiscus or Rooibos Tea', type: 'Drink', avgUsd2026: 4, description: 'Freshly roasted single-origin African brew or refreshing botanical infusion.' },
    ],
  },
  'North America': {
    plug: 'Type A / B · 110–120V',
    emergency: '911 (Unified Emergency)',
    water: 'Safe tap water in US/Canada/Costa Rica/Barbados; bottled water recommended on smaller islands & Mexico',
    cards: 'Visa/Mastercard/Apple Pay widely accepted; carry modest USD/local bills for markets & beaches',
    sim: 'North America / Caribbean 5G eSIM (~$14–$24)',
    rideApps: 'Uber, Lyft, DiDi, plus scenic regional rail, ferries & island catamarans',
    tipping: '15–20% in US/Canada; 10–15% across Mexico, Central America & the Caribbean.',
    greeting: 'Friendly "Hello" / "¡Hola!" · "Thank you" / "Gracias"',
    dishes: [
      { name: 'Fresh-Caught Coastal Seafood & Grilled Specialties', type: 'Main Dish', avgUsd2026: 20, description: 'Local reef fish, citrus ceviche, or slow-smoked island spice grill.' },
      { name: 'Artisan Street Tacos, Jerk Grill or Fish Fry', type: 'Street Food', avgUsd2026: 8, description: 'Vibrant open-air grill plates full of lime, herbs, and smoky flavor.' },
      { name: 'Warm Tropical Fruit Tart or Spiced Rum Cake', type: 'Sweet', avgUsd2026: 6, description: 'Island cacao, coconut, or caramelized plantain sweet.' },
      { name: 'Highland Estate Coffee & Fresh Citrus Punch', type: 'Drink', avgUsd2026: 7, description: 'Volcanic-grown Arabica coffee or chilled rum-and-lime sunset cocktail.' },
    ],
  },
  'South America': {
    plug: 'Type A / C / I / N · 110–220V',
    emergency: '911 / 105 / 190',
    water: 'Safe in Chile/Uruguay/Argentina cities; drink bottled/filtered water in Andean highlands & Amazon',
    cards: 'Contactless cards accepted widely in cities & wineries; carry local cash for artisan markets & buses',
    sim: 'Claro / Entel / Movistar Latin America eSIM (~$12–$18)',
    rideApps: 'Uber, Cabify, DiDi in major cities; scenic Andean rail & luxury sleeper buses intercity',
    tipping: '10% (“propina”) is customary at sit-down restaurants across South America.',
    greeting: '¡Hola! / Olá · ¡Muchas gracias!',
    dishes: [
      { name: 'Wood-Fired Parrilla Asado or Coastal Ceviche', type: 'Main Dish', avgUsd2026: 18, description: 'Celebrated grass-fed flame grill or crisp lime-cured Pacific catch.' },
      { name: 'Oven-Baked Empanadas & Arepas / Salteñas', type: 'Street Food', avgUsd2026: 4, description: 'Golden flaky handheld pockets filled with spiced beef, melted cheese, or herbs.' },
      { name: 'Dulce de Leche Alfajores & Andean Cacao', type: 'Sweet', avgUsd2026: 4, description: 'Melt-in-the-mouth caramel shortbread cookies or single-origin dark chocolate.' },
      { name: 'Andean Malbec / Tannat, Pisco & Yerba Mate', type: 'Drink', avgUsd2026: 7, description: 'High-altitude red wines and iconic South American herbal tea.' },
    ],
  },
  Oceania: {
    plug: 'Type I · 230–240V',
    emergency: '000 (AU) · 111 (NZ) · 911 (Pacific)',
    water: 'Safe tap water in Australia & NZ; bottled/filtered water on remote outer coral islands',
    cards: 'Contactless cards accepted nearly everywhere; carry light local cash for island village markets',
    sim: 'Oceania / Pacific travel eSIM (~$16–$24)',
    rideApps: 'Uber in cities; scenic ferries, lagoon transfers & regional flights across islands',
    tipping: 'Not customary across Oceania — genuine warm hospitality is never transactional.',
    greeting: 'Bula / Kia Ora / Ia Orana / G’day',
    dishes: [
      { name: 'Pacific Kokoda / Poisson Cru Coconut Ceviche', type: 'Main Dish', avgUsd2026: 22, description: 'Fresh lagoon tuna marinated in lime juice, crisp vegetables, and pressed coconut cream.' },
      { name: 'Harbor Seafood Grill & Artisan Bakery Pie', type: 'Street Food', avgUsd2026: 12, description: 'Ocean-fresh local catch or flaky golden savory pastry.' },
      { name: 'Passionfruit Pavlova & Tropical Fruit Bowl', type: 'Sweet', avgUsd2026: 8, description: 'Crisp meringue with whipped cream and sun-sweetened island fruit.' },
      { name: 'Specialty Flat White & Ceremonial Kava / Local Wine', type: 'Drink', avgUsd2026: 7, description: 'World-class espresso culture and cool-climate Southern Hemisphere vintages.' },
    ],
  },
  Antarctica: {
    plug: 'Type C / E / F (Ship Cabins · 220V + USB-C)',
    emergency: 'Expedition Ship Bridge & IAATO Polar Rescue',
    water: 'Purified onboard desalination drinking water',
    cards: 'Onboard shipfolio settled via Visa/Mastercard in USD/EUR',
    sim: 'Shipboard Starlink satellite Wi-Fi packages (no cellular towers)',
    rideApps: 'Zodiac landing craft, expedition kayaks & ice-class polar vessel',
    tipping: 'Customary onboard expedition crew & hotel staff gratuity ($15–$20/day total).',
    greeting: 'Warm polar camaraderie aboard your expedition vessel',
    dishes: [
      { name: 'Patagonian King Crab & Polar Expedition Fine Dining', type: 'Main Dish', avgUsd2026: 0, description: 'All-inclusive chef-prepared multi-course meals aboard your ice-class vessel.' },
      { name: 'Post-Zodiac Spiced Hot Chocolate & Warm Broths', type: 'Drink', avgUsd2026: 0, description: 'Welcoming hot mugs served right on the mudroom deck after glacial landings.' },
      { name: 'Ushuaia Lamb Asado (Pre-Embarkation)', type: 'Main Dish', avgUsd2026: 28, description: 'Classic Tierra del Fuego slow-roasted lamb before crossing the Drake Passage.' },
      { name: 'Artisanal Glühwein & Glacial Horizon Sundowner', type: 'Drink', avgUsd2026: 12, description: 'Warm mulled wine enjoyed on the observation deck amidst sapphire icebergs.' },
    ],
  },
};

// Extra lightweight language/greeting map for countries without full override objects
const QUICK_LANGUAGE_MAP: Record<string, { languages: string; greeting: string; idealDuration?: string }> = {
  FI: { languages: 'Finnish & Swedish (English fluent nationwide)', greeting: 'Moi / Hei (Hello) · Kiitos (Thank you)', idealDuration: '6 – 10 days' },
  RO: { languages: 'Romanian (English widely spoken)', greeting: 'Bună ziua (Hello) · Mulțumesc (Thank you)', idealDuration: '7 – 11 days' },
  BG: { languages: 'Bulgarian (English common in cities)', greeting: 'Zdraveite (Hello) · Blagodarya (Thanks)', idealDuration: '7 – 10 days' },
  SI: { languages: 'Slovenian (English very widely spoken)', greeting: 'Živjo / Dober dan · Hvala (Thank you)', idealDuration: '5 – 8 days' },
  MT: { languages: 'Maltese & English (official)', greeting: 'Bonġu (Good morning) · Grazzi (Thanks)', idealDuration: '4 – 6 days' },
  CY: { languages: 'Greek & Turkish (English near-universal)', greeting: 'Yassas (Hello) · Efcharistó (Thanks)', idealDuration: '6 – 9 days' },
  EE: { languages: 'Estonian (English fluent nationwide)', greeting: 'Tere (Hello) · Aitäh (Thank you)', idealDuration: '4 – 6 days' },
  ME: { languages: 'Montenegrin (English widely spoken on coast)', greeting: 'Zdravo (Hello) · Hvala (Thank you)', idealDuration: '5 – 8 days' },
  LA: { languages: 'Lao (English common in Luang Prabang/Vientiane)', greeting: 'Sabaidee (Hello) · Khob chai (Thanks)', idealDuration: '7 – 10 days' },
  MN: { languages: 'Mongolian (English with tour guides & UB)', greeting: 'Sain bainuu (Hello) · Bayarlalaa (Thanks)', idealDuration: '9 – 14 days' },
  KZ: { languages: 'Kazakh & Russian (English growing in Almaty/Astana)', greeting: 'Sälem (Hello) · Rahmet (Thank you)', idealDuration: '7 – 12 days' },
  AM: { languages: 'Armenian (English widely spoken in Yerevan)', greeting: 'Barev dzez (Hello) · Shnorhakalutyun', idealDuration: '6 – 9 days' },
  AZ: { languages: 'Azerbaijani (English common in Baku)', greeting: 'Salam (Hello) · Çox sağ olun (Thanks)', idealDuration: '5 – 8 days' },
  BN: { languages: 'Malay & English (widely spoken)', greeting: 'Selamat pagi · Terima kasih (Thanks)', idealDuration: '3 – 5 days' },
  UG: { languages: 'English & Swahili (Luganda widely spoken)', greeting: 'Oli otya / Jambo · Webale (Thank you)', idealDuration: '8 – 12 days' },
  ZW: { languages: 'English, Shona & Ndebele', greeting: 'Mhoro / Hello · Tatenda (Thank you)', idealDuration: '7 – 11 days' },
  ZM: { languages: 'English, Bemba & Nyanja', greeting: 'Muli bwanji (Hello) · Zikomo (Thanks)', idealDuration: '7 – 12 days' },
  SN: { languages: 'French & Wolof (English in tourist hubs)', greeting: 'Salaam Aleekum · Jërëjëf (Thank you)', idealDuration: '7 – 10 days' },
  PA: { languages: 'Spanish (English widely spoken in Panama City)', greeting: '¡Hola! · ¡Muchas gracias!', idealDuration: '7 – 10 days' },
  BB: { languages: 'English & Bajan', greeting: 'Good morning · Blessings / Thanks', idealDuration: '5 – 8 days' },
  LC: { languages: 'English & Saint Lucian Creole', greeting: 'Hello / Bonjou · Mèsi (Thank you)', idealDuration: '5 – 8 days' },
  BO: { languages: 'Spanish, Quechua & Aymara', greeting: '¡Hola! · ¡Gracias!', idealDuration: '8 – 12 days' },
  UY: { languages: 'Spanish (English common in Punta del Este/Montevideo)', greeting: '¡Hola! · ¡Muchas gracias!', idealDuration: '6 – 9 days' },
  AT: { languages: 'German (English widely spoken)', greeting: 'Grüß Gott / Servus · Danke', idealDuration: '7 – 10 days' },
  CZ: { languages: 'Czech (English widely spoken)', greeting: 'Dobrý den (Hello) · Děkuji (Thanks)', idealDuration: '5 – 8 days' },
  NL: { languages: 'Dutch (English near-universal)', greeting: 'Hallo · Dank je wel (Thank you)', idealDuration: '5 – 8 days' },
  NO: { languages: 'Norwegian (English fluent nationwide)', greeting: 'Hei (Hello) · Tusen takk (Thank you)', idealDuration: '8 – 12 days' },
  IS: { languages: 'Icelandic (English fluent nationwide)', greeting: 'Halló / Góðan dag · Takk (Thanks)', idealDuration: '7 – 10 days' },
  SE: { languages: 'Swedish (English fluent nationwide)', greeting: 'Hej (Hello) · Tack (Thank you)', idealDuration: '6 – 10 days' },
  DK: { languages: 'Danish (English fluent nationwide)', greeting: 'Hej (Hello) · Tak (Thank you)', idealDuration: '5 – 8 days' },
  HR: { languages: 'Croatian (English very widely spoken)', greeting: 'Bok / Dobar dan · Hvala (Thanks)', idealDuration: '7 – 11 days' },
  HU: { languages: 'Hungarian (English common in Budapest)', greeting: 'Szia / Jó napot · Köszönöm (Thanks)', idealDuration: '5 – 8 days' },
  PL: { languages: 'Polish (English widely spoken)', greeting: 'Dzień dobry · Dziękuję (Thank you)', idealDuration: '7 – 10 days' },
  IE: { languages: 'English & Irish (Gaeilge)', greeting: 'Dia duit / Hello · Go raibh maith agat', idealDuration: '7 – 10 days' },
  BE: { languages: 'Dutch, French & German (English fluent)', greeting: 'Hallo / Bonjour · Dank u / Merci', idealDuration: '4 – 7 days' },
  TW: { languages: 'Mandarin Chinese (English widely signed)', greeting: 'Nǐ hǎo · Xièxie (Thank you)', idealDuration: '7 – 10 days' },
  PH: { languages: 'Filipino & English (fluent nationwide)', greeting: 'Kamusta (Hello) · Salamat (Thank you)', idealDuration: '9 – 14 days' },
  KH: { languages: 'Khmer (English common in Siem Reap/Phnom Penh)', greeting: 'Choum reap suor · Arkoun (Thank you)', idealDuration: '6 – 9 days' },
  NP: { languages: 'Nepali (English widely spoken on trek routes)', greeting: 'Namaste · Dhanyavaad (Thank you)', idealDuration: '9 – 14 days' },
  BT: { languages: 'Dzongkha & English (widely spoken)', greeting: 'Kuzuzangpo la (Hello) · Kadrinchey la', idealDuration: '6 – 9 days' },
  UZ: { languages: 'Uzbek & Russian (English in Silk Road hubs)', greeting: 'Assalomu alaykum · Rahmat (Thanks)', idealDuration: '7 – 10 days' },
  MV: { languages: 'Dhivehi & English (universal at resorts)', greeting: 'Assalaamu Alaikum · Shukuriyaa', idealDuration: '5 – 7 days' },
  CA: { languages: 'English & French', greeting: 'Hello / Bonjour · Thank you / Merci', idealDuration: '10 – 14 days' },
  CR: { languages: 'Spanish (English widely spoken in eco-regions)', greeting: '¡Pura Vida! (Hello / All good / Thanks)', idealDuration: '8 – 12 days' },
  AR: { languages: 'Spanish (English common in Buenos Aires/Patagonia)', greeting: '¡Hola! · ¡Muchas gracias!', idealDuration: '10 – 16 days' },
  CL: { languages: 'Spanish (English common in Santiago/Patagonia)', greeting: '¡Hola! · ¡Gracias!', idealDuration: '10 – 15 days' },
  CO: { languages: 'Spanish (English in Cartagena/Medellín/Bogotá)', greeting: '¡Hola! · ¡Con mucho gusto!', idealDuration: '8 – 12 days' },
  EC: { languages: 'Spanish & Kichwa (English in Galápagos/Quito)', greeting: '¡Hola! · ¡Muchas gracias!', idealDuration: '8 – 12 days' },
  TZ: { languages: 'Swahili & English', greeting: 'Jambo / Mambo · Asante sana', idealDuration: '8 – 12 days' },
  NA: { languages: 'English (official), Afrikaans & German', greeting: 'Hello / Wa lalapo · Thank you', idealDuration: '10 – 14 days' },
  BW: { languages: 'English & Setswana', greeting: 'Dumela (Hello) · Ke a leboga (Thanks)', idealDuration: '7 – 10 days' },
  RW: { languages: 'Kinyarwanda, English & French', greeting: 'Muraho (Hello) · Murakoze (Thank you)', idealDuration: '5 – 8 days' },
  QA: { languages: 'Arabic & English (universal)', greeting: 'Marhaba · Shukran (Thank you)', idealDuration: '3 – 5 days' },
  BH: { languages: 'Arabic & English (universal)', greeting: 'Marhaba · Shukran (Thank you)', idealDuration: '3 – 5 days' },
  KW: { languages: 'Arabic & English (widely spoken)', greeting: 'Marhaba · Shukran (Thank you)', idealDuration: '3 – 4 days' },
  LB: { languages: 'Arabic, French & English', greeting: 'Marhaba / Bonjour · Shukran', idealDuration: '5 – 7 days' },
  MU: { languages: 'English, French & Mauritian Creole', greeting: 'Bonjour / Hello · Mersi (Thank you)', idealDuration: '6 – 9 days' },
  SC: { languages: 'Seychellois Creole, English & French', greeting: 'Bonzour · Mersi bokou (Thank you)', idealDuration: '6 – 9 days' },
  ET: { languages: 'Amharic (English common in tourism)', greeting: 'Selam (Hello) · Ameseginalehu (Thanks)', idealDuration: '8 – 12 days' },
  GH: { languages: 'English (official) & Twi', greeting: 'Akwaaba (Welcome) · Medaase (Thanks)', idealDuration: '7 – 10 days' },
  NG: { languages: 'English (official), Yoruba, Igbo & Hausa', greeting: 'Hello / E kaaro · Thank you', idealDuration: '6 – 9 days' },
  TN: { languages: 'Arabic & French (English in resorts)', greeting: 'Aslema (Hello) · Aychek (Thank you)', idealDuration: '7 – 10 days' },
  MG: { languages: 'Malagasy & French', greeting: 'Salama (Hello) · Misaotra (Thank you)', idealDuration: '10 – 14 days' },
  JM: { languages: 'English & Jamaican Patois', greeting: 'Wah gwaan / Hello · Respect / Thanks', idealDuration: '5 – 8 days' },
  DO: { languages: 'Spanish (English widely spoken in resorts)', greeting: '¡Hola! · ¡Gracias!', idealDuration: '6 – 9 days' },
  BS: { languages: 'English', greeting: 'Good morning · Thank you', idealDuration: '5 – 7 days' },
  CU: { languages: 'Spanish', greeting: '¡Hola! · ¡Muchas gracias!', idealDuration: '7 – 10 days' },
  FJ: { languages: 'English, Fijian & Fiji Hindi', greeting: 'Bula! (Hello / Life) · Vinaka (Thanks)', idealDuration: '6 – 9 days' },
  PF: { languages: 'French & Tahitian (English in resorts)', greeting: 'Ia Orana (Hello) · Mauruuru (Thanks)', idealDuration: '7 – 10 days' },
};

function parsePeakMonths(bestTimeText: string): Set<number> {
  const peak = new Set<number>();
  const lower = bestTimeText.toLowerCase();
  if (lower.includes('year-round') || lower.includes('year round')) {
    [2, 3, 4, 8, 9, 10].forEach((m) => peak.add(m));
    return peak;
  }

  // Match ranges like "March – May" or "Nov - Mar"
  const rangeRegex = /([a-z]{3,9})\s*(?:–|-|to)\s*([a-z]{3,9})/g;
  let match: RegExpExecArray | null;
  while ((match = rangeRegex.exec(lower)) !== null) {
    const start = MONTH_LOOKUP[match[1]];
    const end = MONTH_LOOKUP[match[2]];
    if (start !== undefined && end !== undefined) {
      let curr = start;
      let guard = 0;
      while (guard < 12) {
        peak.add(curr);
        if (curr === end) break;
        curr = (curr + 1) % 12;
        guard++;
      }
    }
  }

  // Also check single named months if no range matched
  if (peak.size === 0) {
    Object.entries(MONTH_LOOKUP).forEach(([name, idx]) => {
      if (new RegExp(`\\b${name}\\b`).test(lower)) {
        peak.add(idx);
      }
    });
  }
  if (peak.size === 0) {
    [3, 4, 5, 8, 9].forEach((m) => peak.add(m));
  }
  return peak;
}

function buildMonthSeasonMatrix(country: CountryDestination): MonthSeasonRating[] {
  const peakSet = parsePeakMonths(country.bestTimeToVisit);
  const shoulderSet = new Set<number>();
  peakSet.forEach((m) => {
    const prev = (m + 11) % 12;
    const next = (m + 1) % 12;
    if (!peakSet.has(prev)) shoulderSet.add(prev);
    if (!peakSet.has(next)) shoulderSet.add(next);
  });

  const isArctic = ['IS', 'NO', 'FI', 'SE', 'CA'].includes(country.code);
  const isGulf = country.continent === 'Middle East' || ['EG', 'MA', 'TN'].includes(country.code);
  const isAntarctica = country.code === 'AQ';

  return MONTH_NAMES.map((month, idx) => {
    if (isAntarctica) {
      if (peakSet.has(idx)) {
        return {
          month,
          rating: 'Peak',
          note: idx <= 1 ? 'Penguin chicks & whales' : 'Pristine sea ice & wildlife',
        };
      }
      return { month, rating: 'Value', note: 'Austral winter · No voyages' };
    }

    if (peakSet.has(idx)) {
      let note = 'Ideal weather & views';
      if (isArctic && (idx === 11 || idx <= 2)) note = 'Aurora & snowy magic';
      else if (isArctic && idx >= 5 && idx <= 7) note = 'Midnight sun & trails';
      else if (isGulf) note = 'Warm sun & crisp nights';
      else if (country.continent === 'Africa') note = 'Dry skies & clear wildlife';
      return { month, rating: 'Peak', note };
    }

    if (shoulderSet.has(idx)) {
      return {
        month,
        rating: 'Shoulder',
        note: 'Fewer crowds & great rates',
      };
    }

    let valueNote = 'Quiet season · Best hotel deals';
    if (isGulf && idx >= 5 && idx <= 8) valueNote = 'Hot summer · Indoor luxury';
    else if (country.continent === 'Asia' && idx >= 5 && idx <= 8) valueNote = 'Lush green & value deals';
    else if (country.continent === 'Europe' && (idx <= 1 || idx === 11)) valueNote = 'Cozy winter · Low fares';
    return { month, rating: 'Value', note: valueNote };
  });
}

function buildDishesForCountry(country: CountryDestination, baseline: RegionalBaseline): LocalDishGuide[] {
  const override = COUNTRY_INTEL_OVERRIDES[country.code];
  if (override?.dishes && override.dishes.length >= 4) {
    return override.dishes;
  }

  // Harvest authentic signature dishes directly from the country's curated cities
  const harvested: LocalDishGuide[] = [];
  const seen = new Set<string>();
  for (const city of country.cities) {
    for (const r of city.restaurants) {
      const key = r.signatureDish.toLowerCase();
      if (!seen.has(key) && harvested.length < 3) {
        seen.add(key);
        harvested.push({
          name: r.signatureDish,
          type: r.mealType === 'Breakfast' ? 'Street Food' : 'Main Dish',
          avgUsd2026: Math.max(4, Math.round(r.estimatedCostPerPersonUsd)),
          description: `Celebrated ${r.cuisine.toLowerCase()} specialty served in ${r.neighborhood}, ${city.name} (featured at ${r.name}).`,
        });
      }
    }
  }

  const combined = [...harvested];
  for (const fallbackDish of baseline.dishes) {
    if (combined.length >= 4) break;
    if (!combined.some((d) => d.type === fallbackDish.type)) {
      combined.push(fallbackDish);
    }
  }
  while (combined.length < 4 && baseline.dishes[combined.length]) {
    combined.push(baseline.dishes[combined.length]);
  }
  return combined.slice(0, 4);
}

function buildRouteBlueprints(country: CountryDestination): RouteBlueprint[] {
  const summaryParts = getCountryNationwideSummary(country)
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
  const trains = getScenicTrainsForCountry(country);
  const activities = getSignatureActivitiesForCountry(country);
  const cost = getCountryCostProfile2026(country.code);

  const firstRegion = summaryParts[0] || country.cities[0]?.name || `${country.name} Capital`;
  const secondRegion = summaryParts[1] || country.cities[1]?.name || 'Scenic Highlands';
  const thirdRegion = summaryParts[2] || 'Coastal & Heritage Corridor';
  const fourthRegion = summaryParts[3] || 'Hidden-Gem Finale';

  const hasTrueRail = trains.some((t) => t.journeyType !== 'Scenic Coastal / Island Corridor');
  const railLabel = trains[0]?.name || `${country.name} Panoramic Corridor`;
  const act1 = activities[0]?.title || `${firstRegion} Cultural Immersion`;
  const act2 = activities[1]?.title || `${secondRegion} Scenic Discovery`;

  const classicTier: BudgetTier =
    cost.costLevel2026 === 'Ultra-Luxury' ? 'Premium' : 'Moderate';

  const primaryInterests: TravelInterest[] =
    country.popularInterests.length >= 3
      ? country.popularInterests.slice(0, 4)
      : ['Culture', 'Food', 'Nature', 'Photography'];

  return [
    {
      id: `${country.code.toLowerCase()}-classic-5`,
      title: `Classic ${country.name} Express`,
      days: 5,
      style: 'First-Timer Highlights',
      routeSummary: `${firstRegion} → ${secondRegion}`,
      highlights: [
        `Iconic landmarks & local dining across ${firstRegion}`,
        `Curated half-day experience: ${act1}`,
        `Balanced pace with zero wasted transit time`,
      ],
      budgetTier: classicTier,
      pace: 'Balanced',
      transportation: hasTrueRail ? 'Trains' : 'Public transportation',
      interests: primaryInterests,
    },
    {
      id: `${country.code.toLowerCase()}-rail-culture-8`,
      title: `${country.name} Scenic Rail & Culture Loop`,
      days: 8,
      style: 'Rail, Cuisine & Heritage',
      routeSummary: `${firstRegion} → ${secondRegion} → ${thirdRegion}`,
      highlights: [
        `Includes ${railLabel}`,
        `Signature activities: ${act1} & ${act2}`,
        `Regional culinary stops & boutique neighborhood stays`,
      ],
      budgetTier: classicTier,
      pace: 'Balanced',
      transportation: hasTrueRail ? 'Trains' : 'Rental car',
      interests: Array.from(new Set([...primaryInterests.slice(0, 3), 'Food', 'Culture'])).slice(0, 5) as TravelInterest[],
    },
    {
      id: `${country.code.toLowerCase()}-grand-12`,
      title: `Grand Nationwide ${country.name} Expedition`,
      days: 12,
      style: 'Complete Whole-Country Journey',
      routeSummary: `${firstRegion} → ${secondRegion} → ${thirdRegion} → ${fourthRegion}`,
      highlights: [
        `Full coast-to-highlands sweep covering all 4 national corridors`,
        `Scenic rail/coastal passage + deep hidden-gem detours`,
        `Relaxed recovery evenings & authentic regional feasts`,
      ],
      budgetTier: cost.costLevel2026 === 'Value' ? 'Moderate' : 'Premium',
      pace: 'Relaxed',
      transportation: hasTrueRail ? 'Trains' : 'Flights',
      interests: Array.from(new Set([...primaryInterests, 'Hidden gems', 'Relaxation'])).slice(0, 5) as TravelInterest[],
    },
  ];
}

export function getCountryDeepIntel(country: CountryDestination): CountryDeepIntel {
  const baseline = REGIONAL_BASELINES[country.continent] || REGIONAL_BASELINES.Europe;
  const override = COUNTRY_INTEL_OVERRIDES[country.code];
  const quickLang = QUICK_LANGUAGE_MAP[country.code];
  const trains = getScenicTrainsForCountry(country);

  const railAndIntercity =
    trains.length > 0
      ? `Anchor intercity travel around the ${trains[0].name} (${trains[0].route} · ${trains[0].duration}). ${country.cities[0]?.localTransportTip || ''}`
      : country.cities[0]?.localTransportTip ||
        `Connect nationwide regions of ${country.name} via regional express trains, domestic hops, or private highway transfers.`;

  return {
    essentials: {
      languages: override?.languages || quickLang?.languages || 'Local official language (English common in hospitality)',
      localGreeting: override?.localGreeting || quickLang?.greeting || baseline.greeting,
      powerPlug: override?.powerPlug || baseline.plug,
      emergencyNumber: override?.emergencyNumber || baseline.emergency,
      waterSafety: override?.waterSafety || baseline.water,
      cardAcceptance: override?.cardAcceptance || baseline.cards,
      simGuidance: override?.simGuidance || baseline.sim,
      idealDuration: override?.idealDuration || quickLang?.idealDuration || '7 – 12 days',
    },
    months: buildMonthSeasonMatrix(country),
    mustTryDishes: buildDishesForCountry(country, baseline),
    transportPlaybook: {
      railAndIntercity,
      rideHailingApps: override?.rideHailingApps || baseline.rideApps,
      tippingCulture: override?.tippingCulture || baseline.tipping,
    },
    routeBlueprints: buildRouteBlueprints(country),
  };
}
