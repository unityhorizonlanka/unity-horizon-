import { TourPackage, AccommodationOption } from '../types';

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'grand-ceylon-odyssey',
    title: 'Grand Ceylon Odyssey',
    duration: '14 DAYS',
    daysCount: 14,
    price: 1850,
    pricePeriod: 'per person',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD50E7iHK7CWbmhUTidZeiXrE331ZRcB46hQ0TZQ8T-U8EpyXw3lFGjOdUmcE-cPYrbrzTlSQmkvaT5HAyUrl2xaoK2XeWDSM7-ICVrhs31rSKi6xQWy4njodcY3GNHmBFOUePF40JrTczKZ7e_uMsVS-ok-metyoF8RWWsi5WgN0_Vl9T7E27gwYno9YiSSjxSeJgAVpiYLHDPMdYOOEuzzWLaWuprbgYgoTOr-Yx8p9DD4oWPKZAYcTfP_kgRAz9FzBxfEbua16fk',
    shortDescription: 'A comprehensive journey through heritage sites, hill country, and southern beaches.',
    fullDescription: 'Experience the ultimate grand tour of Sri Lanka. From the UNESCO ancient kingdoms of Anuradhapura and Sigiriya to the cool tea highlands of Nuwara Eliya, wild elephant safaris in Minneriya, and relaxing sun-soaked days on southern golden beaches.',
    category: 'trending',
    highlights: [
      'UNESCO Ancient Triangle (Anuradhapura, Polonnaruwa & Sigiriya)',
      'Sacred Temple of the Tooth Relic in Kandy',
      'Scenic Nine Arch Bridge & Ella Train Experience',
      'Yala National Park Wildlife Safari',
      'Galle Dutch Fort Heritage Walking Tour',
      'Beachside Luxury Resort Stay in Tangalle'
    ],
    inclusiveBadges: ['SLTDA Certified', 'Insured Chauffeur', 'Inclusive Guides', 'Flexible Pace'],
    inclusions: [
      'Private air-conditioned luxury vehicle with English-speaking driver-guide',
      'Handpicked boutique & 5-star hotel accommodations with daily breakfast',
      'All entrance fees to UNESCO heritage sites & national parks',
      'Private 4x4 Jeep Safari in Yala National Park',
      'Scenic first-class train tickets (Kandy to Ella)',
      '24/7 Concierge & Safety Assistance',
      'All taxes and toll fees'
    ],
    exclusions: [
      'International airfare',
      'Travel insurance',
      'Personal expenses & alcoholic beverages',
      'Driver tips (discretionary)'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Colombo & Coastal Relaxation',
        description: 'Warm welcome by your personal Unity Horizon chauffeur at Bandaranaike International Airport. Private transfer to your luxury beachfront hotel in Negombo or Colombo.',
        location: 'ColomboNegombo',
        activities: ['Airport VIP Greeting', 'Sunset Coastal Walk', 'Welcome Dinner'],
        meals: 'Dinner Included',
        accommodation: 'Heritance NegomboJetwing Beach'
      },
      {
        day: 2,
        title: 'Ancient Citadel of Sigiriya & Village Cooking Class',
        description: 'Ascend the legendary 5th-century Sigiriya Rock Fortress. In the afternoon, enjoy an organic farm visit and traditional Sri Lankan cooking demonstration.',
        location: 'Sigiriya',
        activities: ['Sigiriya Fortress Climb', 'Authentic Village Cooking', 'Catamaran Lake Ride'],
        meals: 'Breakfast & Lunch',
        accommodation: 'Aliya Resort & SpaWater Garden Sigiriya'
      },
      {
        day: 3,
        title: 'Polonnaruwa Ancient Kingdom & Elephant Safari',
        description: 'Cycle through the sacred ruins of Polonnaruwa. Afternoon jeep safari in Minneriya National Park to observe herds of wild Asian elephants.',
        location: 'Polonnaruwa & Minneriya',
        activities: ['Ancient Ruins Cycling Tour', 'Wild Elephant Jeep Safari'],
        meals: 'Breakfast & Dinner',
        accommodation: 'Cinnamon Lodge Habarana'
      },
      {
        day: 4,
        title: 'Dambulla Cave Temple & Sacred Kandy Kingdom',
        description: 'Explore Dambulla Golden Rock Cave Temple. Drive scenic route to Kandy with stops at spice gardens. Evening visit to Temple of the Tooth.',
        location: 'Kandy',
        activities: ['Dambulla Cave Shrines', 'Kandy Lake Sunset Walk', 'Temple of Tooth Ceremony'],
        meals: 'Breakfast',
        accommodation: 'Grand KandyanEarl’s Regency'
      },
      {
        day: 5,
        title: 'Highland Tea Estates & Nuwara Eliya',
        description: 'Ascend into misty mountains. Tour an eco-friendly tea plantation and factory. Discover the colonial charm of Nuwara Eliya (Little England).',
        location: 'Nuwara Eliya',
        activities: ['Tea Harvesting Experience', 'High Tea at Grand Hotel', 'Gregory Lake stroll'],
        meals: 'Breakfast & Afternoon High Tea',
        accommodation: 'The Grand Hotel Nuwara Eliya'
      },
      {
        day: 6,
        title: 'Iconic Mountain Train Journey to Ella',
        description: 'Board the world-renowned blue train winding through tea carpets and mountain viaducts. Arrive in bohemian Ella.',
        location: 'Ella',
        activities: ['Highland Train Journey', 'Nine Arch Bridge Sunset View', 'Ravana Falls'],
        meals: 'Breakfast',
        accommodation: '98 Acres Resort & Spa'
      },
      {
        day: 7,
        title: 'Little Adam’s Peak & Ella Rock',
        description: 'Gentle morning trek up Little Adam’s Peak offering panoramic valley views. Relax in local artisanal cafes.',
        location: 'Ella',
        activities: ['Guided Mountain Hike', 'Ziplining Adventure (Optional)', 'Sunset Viewpoint'],
        meals: 'Breakfast',
        accommodation: '98 Acres Resort & Spa'
      },
      {
        day: 8,
        title: 'Wild Safari in Yala National Park',
        description: 'Descend to dry zone wildlife parks. Afternoon safari tracking Sri Lankan leopards, sloth bears, and endemic birds.',
        location: 'Yala',
        activities: ['Private 4x4 Wilderness Safari', 'Campfire Evening Dinner'],
        meals: 'Breakfast & Dinner',
        accommodation: 'Cinnamon Wild YalaWild Coast Tented Lodge'
      },
      {
        day: 9,
        title: 'Historic Galle Dutch Fort Walking Tour',
        description: 'Travel along the southern coastline. Explore 17th-century ramparts, boutique jeweler shops, and cafes in Galle Fort.',
        location: 'Galle',
        activities: ['Guided Fort Ramparts Tour', 'Artisanal Shopping', 'Seafood Sunset Dining'],
        meals: 'Breakfast',
        accommodation: 'AmangallaFort Bazaar'
      },
      {
        day: 10,
        title: 'Coastal Paradise in Bentota',
        description: 'Transfer to Bentota beach. Relax on soft golden sands or try luxury water sports.',
        location: 'Bentota',
        activities: ['Beach Relaxation', 'Madu River Boat Safari', 'Turtle Conservation Visit'],
        meals: 'Breakfast',
        accommodation: 'Taj Bentota ResortCinnamon Bentota Beach'
      },
      {
        day: 11,
        title: 'Bawa Architecture Tour & Lagoon Kayaking',
        description: 'Visit Lunuganga estate, home of architect Geoffrey Bawa. Peaceful afternoon kayaking in the mangroves.',
        location: 'Bentota',
        activities: ['Lunuganga Estate Tour', 'Lagoon Eco Kayaking'],
        meals: 'Breakfast',
        accommodation: 'Taj Bentota Resort'
      },
      {
        day: 12,
        title: 'Inclusive Spa & Wellness Day',
        description: 'Full day dedicated to relaxation. Rejuvenate with authentic Ayurvedic massage and yoga on the beach.',
        location: 'Bentota',
        activities: ['Ayurvedic Herbal Treatment', 'Beach Sunset Yoga'],
        meals: 'Breakfast',
        accommodation: 'Taj Bentota Resort'
      },
      {
        day: 13,
        title: 'Colombo City Culture & Culinary Discovery',
        description: 'Return to capital Colombo. Guided tour of Gangaramaya Temple, Independence Square, and Pettah vibrant bazaar.',
        location: 'Colombo',
        activities: ['Guided City Drive', 'Gangaramaya Floating Temple', 'Farewell Gourmet Dinner'],
        meals: 'Breakfast & Farewell Dinner',
        accommodation: 'Cinnamon Grand ColomboGalle Face Hotel'
      },
      {
        day: 14,
        title: 'Departure & Fond Memories',
        description: 'Private airport transfer according to your flight departure schedule. Farewell to paradise!',
        location: 'Airport',
        activities: ['Private Airport Transfer'],
        meals: 'Breakfast',
        accommodation: 'N/A'
      }
    ]
  },
  {
    id: 'hill-country-trails',
    title: 'Hill Country Trails',
    duration: '7 DAYS',
    daysCount: 7,
    price: 980,
    pricePeriod: 'per person',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNJSvVRJuyGcdDKTraflbN5pZ6nv_vZzeOTIggPrluVruz_gb8o1zO_6s87NpurvcbppUldwDmrePOqEykio7NcoLL7EnV5iYaqu8OWbLsbValmX3Tk_uYnjrer0hyPt6hwgKUjBYM_UyuQUaBBVlrqtWbITBEUdvI2xlr2vIGM-i3Wg7Kd6secNhvf0w3K24uWeYXjVjUknGEfvA1Bxh-Sq3Ood-KhpRXvVwsn9vnYCEQfwIdwFpwQ9Ttqg11Ifeln7M8wHod3sWf',
    shortDescription: 'Cool climates, cascading waterfalls, and the world\'s finest tea.',
    fullDescription: 'Immerse yourself in the emerald highlands of Sri Lanka. Ride scenic trains, stay in historic tea factory bungalows, hike through misty cloud forests, and sip freshly brewed Ceylon tea overlooking dramatic valleys.',
    category: 'trending',
    highlights: [
      'Royal Botanical Gardens in Peradeniya',
      'Authentic Tea Factory & Estate Experience',
      'World-famous Kandy-to-Ella Scenic Rail Journey',
      'Horton Plains & World\'s End Precipice Hike',
      'Nine Arch Viaduct Photography Session'
    ],
    inclusiveBadges: ['Eco Certified', 'Accessible Options', 'Solo Traveler Friendly'],
    inclusions: [
      'Chauffeur-driven private luxury air-conditioned vehicle',
      '6 nights in highland eco-lodges & tea bungalows',
      'First-class scenic train reservation',
      'National Park hiking guide & entry permits',
      'Daily breakfast & specialized tea tastings'
    ],
    exclusions: ['International flights', 'Personal travel insurance', 'Discretionary tips'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Scenic Journey to Kandy',
        description: 'Pickup from airport or hotel. Drive through scenic rubber and spice plantations to Kandy.',
        location: 'Kandy',
        activities: ['Scenic Hill Drive', 'Kandy Lake Walk'],
        meals: 'Dinner',
        accommodation: 'Aarunya Nature Resort & Spa'
      },
      {
        day: 2,
        title: 'Kandy Heritage & Peradeniya Botanical Gardens',
        description: 'Stroll among giant orchids and palm avenues at Peradeniya. Evening visit to Sacred Temple of Tooth.',
        location: 'Kandy',
        activities: ['Botanical Garden Walk', 'Temple of Tooth Relic'],
        meals: 'Breakfast',
        accommodation: 'Aarunya Nature Resort'
      },
      {
        day: 3,
        title: 'Misty Highlands of Nuwara Eliya',
        description: 'Drive along Ramboda Waterfall path. Tour tea plantations and learn organic picking.',
        location: 'Nuwara Eliya',
        activities: ['Ramboda Falls Viewpoint', 'Ceylon Tea Tasting Session'],
        meals: 'Breakfast',
        accommodation: 'Heritance Tea Factory'
      },
      {
        day: 4,
        title: 'Horton Plains & World’s End Cliff',
        description: 'Early morning hike across Horton Plains plateau to the stunning 880m drop at World’s End.',
        location: 'Horton Plains',
        activities: ['World’s End Plateau Hike', 'Baker’s Falls'],
        meals: 'Packed Breakfast & Lunch',
        accommodation: 'Heritance Tea Factory'
      },
      {
        day: 5,
        title: 'Highland Train Journey to Ella',
        description: 'Board scenic train winding through pine forests and valley cliffs to Ella.',
        location: 'Ella',
        activities: ['Scenic Mountain Train', 'Nine Arch Bridge Sunset'],
        meals: 'Breakfast',
        accommodation: '98 Acres Resort'
      },
      {
        day: 6,
        title: 'Little Adam’s Peak Trek & Diyaluma Falls',
        description: 'Gentle trek up Little Adam’s Peak followed by excursion to natural infinity pools at Diyaluma Falls.',
        location: 'Ella',
        activities: ['Little Adam’s Peak Trek', 'Diyaluma Natural Pools'],
        meals: 'Breakfast',
        accommodation: '98 Acres Resort'
      },
      {
        day: 7,
        title: 'Return to AirportColombo',
        description: 'Comfortable private transfer back to Colombo or airport with memories of highland bliss.',
        location: 'ColomboAirport',
        activities: ['Private Transfer'],
        meals: 'Breakfast',
        accommodation: 'N/A'
      }
    ]
  },
  {
    id: 'tropical-beach-escape',
    title: 'Tropical Beach Escape',
    duration: '10 DAYS',
    daysCount: 10,
    price: 1420,
    pricePeriod: 'per person',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkmREw0SShhd6En3E2ui3c4RR4xwNNILoLY8WmXhc5ZtpTfhJRPDHH8y-HCZfzKKfQc-UuluWsCLtIyOyUMOD0xoRuMrzwjhZva2aOvI82gjBGdlzSWUWZ2UzXLyaCytGV7aj9YsqFMtk3SjojmZONwdcez_R_KCz5zAadWDsZWBVQfbtYVNteH0duEQKXKfT3oNOZlEku81-RTcJPJWVngRNj7C_v8cZ3HXWpyfax2kXtT8qT_JNDIAUFpN457wlq0aZ1dUmlj1He',
    shortDescription: 'Sun-kissed shores, whale watching, and coastal luxury.',
    fullDescription: 'Unwind along Sri Lanka’s legendary southern palm-lined coastline. Experience luxury oceanfront villas, blue whale watching excursions in Mirissa, sunset cruises, stilt fishermen encounters, and UNESCO Galle Fort strolls.',
    category: 'trending',
    highlights: [
      'Mirissa Blue Whale & Dolphin Watching Expedition',
      'Unawatuna & Mirissa Secret Beach Days',
      'Galle Dutch Fort Ramparts Sunset Stroll',
      'Turtle Conservation & Hatchery Visit',
      'Private Lagoon Boat Safari in Bentota'
    ],
    inclusiveBadges: ['Safe Coastal Transport', 'LGBTQ+ Affirming Stay', 'Eco-Friendly'],
    inclusions: [
      'Private air-conditioned luxury vehicle throughout stay',
      '9 nights in beachfront boutique villas & resorts',
      'Private Blue Whale Watching Catamaran Charter',
      'Daily breakfast & fresh coconut refreshments',
      'All local taxes and private chauffeur service'
    ],
    exclusions: ['International flights', 'Personal travel insurance', 'Water sports rentals'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Welcome to Bentota Beach',
        description: 'Greeting at airport and smooth transfer to your luxury oceanfront resort in Bentota.',
        location: 'Bentota',
        activities: ['Beachside Sunset Drinks', 'Welcome Dinner'],
        meals: 'Dinner',
        accommodation: 'Cinnamon Bentota Beach'
      },
      {
        day: 2,
        title: 'Madu River Mangrove Safari & Turtle Hatchery',
        description: 'Explore 64 mangrove islands on Madu Ganga. Visit a ethical sea turtle sanctuary.',
        location: 'Bentota',
        activities: ['Mangrove Eco Boat Safari', 'Turtle Hatchery Tour'],
        meals: 'Breakfast',
        accommodation: 'Cinnamon Bentota Beach'
      },
      {
        day: 3,
        title: 'Southern Coast Transfer to Mirissa',
        description: 'Drive south along scenic coastal road. Check into cliffside boutique villa in Mirissa.',
        location: 'Mirissa',
        activities: ['Coconut Tree Hill Photo Spot', 'Sunset Beach Dinner'],
        meals: 'Breakfast',
        accommodation: 'Mandara Resort Mirissa'
      },
      {
        day: 4,
        title: 'Blue Whale & Dolphin Marine Expedition',
        description: 'Set sail in the deep Indian Ocean to observe blue whales, humpbacks, and playful dolphin pods.',
        location: 'Mirissa',
        activities: ['Catamaran Whale Cruise', 'Snorkeling in Mirissa Bay'],
        meals: 'Breakfast & On-board Snacks',
        accommodation: 'Mandara Resort Mirissa'
      },
      {
        day: 5,
        title: 'Stilt Fishermen & Tangalle Hidden Cove',
        description: 'Observe traditional stilt fishermen in Ahangama. Relax on secluded white beaches in Tangalle.',
        location: 'Tangalle',
        activities: ['Stilt Fishing Photography', 'Secluded Cove Swimming'],
        meals: 'Breakfast',
        accommodation: 'Anantara Peace Haven Tangalle'
      },
      {
        day: 6,
        title: 'Coastal Spa & Ayurvedic Retreat Day',
        description: 'Soothe your senses with ocean-sound massage therapy and tropical spa treatments.',
        location: 'Tangalle',
        activities: ['Ayurvedic Herbal Treatment', 'Sunset Beach Yoga'],
        meals: 'Breakfast',
        accommodation: 'Anantara Peace Haven Tangalle'
      },
      {
        day: 7,
        title: 'Galle Fort Heritage & Colonial Architecture',
        description: 'Visit 17th-century Galle Dutch Fort. Walk charming cobblestone alleys and lighthouse viewpoints.',
        location: 'Galle',
        activities: ['Guided Fort Walking Tour', 'Art & Gem Shopping'],
        meals: 'Breakfast',
        accommodation: 'Fort Bazaar Galle'
      },
      {
        day: 8,
        title: 'Unawatuna Beach & Jungle Beach Kayaking',
        description: 'Kayaking in clear turquoise waters near Japanese Peace Pagoda.',
        location: 'Unawatuna',
        activities: ['Clear Kayaking', 'Peace Pagoda Meditation Walk'],
        meals: 'Breakfast',
        accommodation: 'Fort Bazaar Galle'
      },
      {
        day: 9,
        title: 'Colombo Oceanfront Evening',
        description: 'Return to Colombo. Enjoy sunset drinks at Galle Face Green watching local kites fly.',
        location: 'Colombo',
        activities: ['Galle Face Promenade Walk', 'Seafood Farewell Feast'],
        meals: 'Breakfast & Dinner',
        accommodation: 'Galle Face Hotel Colombo'
      },
      {
        day: 10,
        title: 'Departure Transfer',
        description: 'Private transfer to airport for outbound journey.',
        location: 'Airport',
        activities: ['Airport Transfer'],
        meals: 'Breakfast',
        accommodation: 'N/A'
      }
    ]
  },
  {
    id: 'wild-ceylon-heritage',
    title: 'Wild Ceylon & Heritage',
    duration: '8 DAYS',
    daysCount: 8,
    price: 1250,
    pricePeriod: 'per person',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwbIT72jbpMzZibC0F2smYjrdHGwvrXzliWQAClMjJ4ER0_3rWR1g3mJCKSXY3WEKDSBOXt-_LAAHfsmvXMjM-Jqk1S-Z1bOtC71uNcH9JuSMTvir2eUvWNUICYcYSIU9f7H_NiTHxIjroRz86aDQri4jmrxXG1EjSTb1MDHoffl9TPJVhyLigeibDtmcivf1BARUl-BpsM5zUNI2FlRozx52JtAbKGAzNX_NucyRozaZDX1CAOxO5O9bFNIPsvDSaDlQDOvWgipu-',
    shortDescription: 'Ancient ruins and majestic wildlife safaris.',
    fullDescription: 'Delve into Sri Lanka’s untamed nature and timeless historical monuments. Combine UNESCO archaeological ruins in Anuradhapura with safari drives tracking leopards in Yala, Asian elephants in Wilpattu, and rare birds in Bundala.',
    category: 'trending',
    highlights: [
      'Wilpattu National Park Jeep Safari (Natural Lakes & Elephants)',
      'Anuradhapura Ancient Sacred City Tour',
      'Sigiriya Fortress Sunset View from Pidurangala',
      'Yala National Park Leopard Tracking Safari',
      'Udawalawe Elephant Transit Home'
    ],
    inclusiveBadges: ['Expert Wildlife Guides', 'Inclusive Vehicle Access', 'Certified Safe'],
    inclusions: [
      'Private 4x4 modified safari jeeps with expert trackers',
      'Chauffeur-guided air-conditioned travel between parks',
      '7 nights in luxury eco safari camps & heritage lodges',
      'All national park entry permits & ranger fees',
      'Daily breakfast & safari picnic hampers'
    ],
    exclusions: ['International airfare', 'Personal insurance', 'Gratuities'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Wilpattu Eco Lodge',
        description: 'Airport reception and direct journey to the serene forest borders of Wilpattu National Park.',
        location: 'Wilpattu',
        activities: ['Night Nature Trail Walk', 'Wilderness Dinner'],
        meals: 'Dinner',
        accommodation: 'Mahoora Tented Safari Camp'
      },
      {
        day: 2,
        title: 'Wilpattu Park Safari & Natural Villus',
        description: 'Full-day safari through Sri Lanka\'s largest park famous for natural rainwater lakes (Villus).',
        location: 'Wilpattu',
        activities: ['Full Day 4x4 Wildlife Safari'],
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Mahoora Tented Safari Camp'
      },
      {
        day: 3,
        title: 'Anuradhapura First Kingdom Exploration',
        description: 'Visit Sri Maha Bodhi (the oldest documented tree in the world) and massive stupas.',
        location: 'Anuradhapura',
        activities: ['Sacred Ruins Tour', 'Ruwanwelisaya Stupa Visit'],
        meals: 'Breakfast',
        accommodation: 'Ulagalla by Uga Escapes'
      },
      {
        day: 4,
        title: 'Pidurangala Sunset & Sigiriya Views',
        description: 'Climb Pidurangala Rock for breathtaking 360-degree panorama of Sigiriya Citadel.',
        location: 'Sigiriya',
        activities: ['Pidurangala Sunset Climb', 'Traditional Village Lunch'],
        meals: 'Breakfast & Lunch',
        accommodation: 'Ulagalla by Uga Escapes'
      },
      {
        day: 5,
        title: 'Udawalawe Elephant Sanctuary',
        description: 'Drive south to Udawalawe. Visit the Elephant Transit Home where orphaned calves are rehabilitated.',
        location: 'Udawalawe',
        activities: ['Elephant Transit Home Visit', 'Udawalawe Sunset Safari'],
        meals: 'Breakfast',
        accommodation: 'Kalu’s Hideaway'
      },
      {
        day: 6,
        title: 'Yala National Park Leopard Tracking',
        description: 'Early morning & late afternoon safari in Yala Block 1, highest leopard density in the world.',
        location: 'Yala',
        activities: ['Dual Safari Drives (Morning & Evening)'],
        meals: 'Breakfast & Dinner',
        accommodation: 'Cinnamon Wild Yala'
      },
      {
        day: 7,
        title: 'Bundala Waterbird Reserve & Coast',
        description: 'Morning bird watching safari in Bundala Ramsar wetland watching flamingos and pelicans.',
        location: 'BundalaMirissa',
        activities: ['Bundala Birding Safari', 'Coastal Highway Drive'],
        meals: 'Breakfast',
        accommodation: 'Galle Face Hotel'
      },
      {
        day: 8,
        title: 'Colombo City Tour & Airport Departure',
        description: 'Brief souvenir shopping in Colombo followed by airport transfer.',
        location: 'ColomboAirport',
        activities: ['City Souvenir Tour', 'Airport Departure'],
        meals: 'Breakfast',
        accommodation: 'N/A'
      }
    ]
  },
  {
    id: 'unity-diversity-island-experience',
    title: 'Unity & Diversity Island Experience',
    duration: '8 Days7 Nights',
    daysCount: 8,
    price: 2150,
    pricePeriod: 'all-inclusive luxury',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJdKPcp-i-vnA-P8EfycW8ut43WYA5YkOZaTahW-G2b6edi-HRINiMeDNjF17eQUwcETaHnsrP-Ch1ko_BsczzOpCCwg7Tsg9njxHQN0-xmpB6yDW-zH8syyxbsWdnZP6AT--vvJYNpbjjVkARHE01ZF44hotMQl1mMUv_MBSaonvDD65WQYh6wNBQIIX0MG-7Cc2gq9Y-KrNEjJSnk60JTOtzlS9KNIBD2DtXt-CSRAkny9Ukaewb7cMqLjT-JNM70gNRtlG6_6xL',
    shortDescription: 'Our flagship package designed for the conscious traveler. Experience a curated route through Minneriya\'s giants, Jaffna\'s vibrant culture, and the serene beaches of Bentota.',
    fullDescription: 'Our flagship signature tour designed for conscious travelers, LGBTQ+ couples, solo women, families, and travelers needing full accessibility. Experience safe spaces, inclusive vetted luxury hotels, driver-guides trained in respectful hospitality, and a deep exploration into Sri Lanka’s pluralistic heritage from Colombo to Jaffna, Kandy, and Bentota.',
    category: 'signature',
    isSignature: true,
    highlights: [
      'Specially Vetted LGBTQ+ Friendly & Inclusive Luxury Hotels',
      'Cultural Interchange Dinner with Jaffna Local Artisans',
      'Minneriya Wild Elephant Sanctuary Private Safari',
      'Kandy Temple of Tooth & Botanical Gardens Guided Experience',
      'Accessible Luxury Beach Resort Relaxation in Bentota',
      '24/7 Dedicated Concierge & Safe Passage Guarantee'
    ],
    inclusiveBadges: ['LGBTQ+ Friendly', 'Fully Accessible', 'Safe Passage', 'Local Unity'],
    inclusions: [
      'Dedicated certified driver-guide with inclusion training',
      '7 nights in premier inclusive luxury boutique properties',
      'Private air-conditioned luxury vehicle with ramp/accessibility support',
      'All gourmet meals (Breakfast, Lunch & Dinner)',
      'Community cultural exchange dinner in Jaffna',
      'All national park safaris, entrance tickets & permits',
      '24/7 WhatsApp Concierge & Medical Travel Insurance'
    ],
    exclusions: ['International flights', 'Personal shopping items'],
    itinerary: [
      {
        day: 1,
        title: 'Warm Inclusive Welcome in Colombo',
        description: 'Meet your dedicated inclusive chauffeur at airport with zero-judgment VIP welcome. Private transfer to Galle Face Hotel.',
        location: 'Colombo',
        activities: ['VIP Airport Pickup', 'Inclusive Orientation Briefing', 'Welcome Oceanside Dinner'],
        meals: 'Dinner Included',
        accommodation: 'Galle Face Hotel Colombo (Heritage Suite)'
      },
      {
        day: 2,
        title: 'Cultural Journey to Sigiriya & Minneriya Giants',
        description: 'Travel north toward the Cultural Triangle. Afternoon private jeep safari in Minneriya to witness wild elephant gatherings.',
        location: 'MinneriyaSigiriya',
        activities: ['Elephant Sanctuary Jeep Safari', 'Accessible Sunset Viewpoint'],
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Water Garden Sigiriya (Luxury Eco Villa)'
      },
      {
        day: 3,
        title: 'Ancient Fortress & Cultural Heritage',
        description: 'Guided tour of Sigiriya Citadel with custom assistance for all fitness levels. Afternoon organic culinary session with local women\'s collective.',
        location: 'Sigiriya',
        activities: ['Sigiriya Ancient Fortress Tour', 'Women’s Collective Culinary Class'],
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Water Garden Sigiriya'
      },
      {
        day: 4,
        title: 'Northern Cultural Discovery in Jaffna',
        description: 'Board express train or comfortable private drive to Jaffna. Visit Nallur Kandaswamy Kovil and Jaffna Public Library.',
        location: 'Jaffna',
        activities: ['Nallur Kovil Cultural Tour', 'Jaffna Fort Sunset Stroll', 'Artisan Interchange Dinner'],
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Jetwing Jaffna (Inclusive Executive Rooms)'
      },
      {
        day: 5,
        title: 'Casuarina Beach & Northern Islands',
        description: 'Relax at pristine Casuarina Beach on Karainagar Island. Enjoy fresh seafood crab curry prepared by local Tamil hosts.',
        location: 'Jaffna Islands',
        activities: ['Casuarina Beach Private Pavilion', 'Local Seafood Tasting'],
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Jetwing Jaffna'
      },
      {
        day: 6,
        title: 'Highland Sacred Kandy Kingdom',
        description: 'Travel south to Kandy. Evening evening candlelit visit to Sacred Temple of Tooth with VIP quiet seating.',
        location: 'Kandy',
        activities: ['Temple of Tooth Relic Ceremony', 'Kandy Lake Walk'],
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Kings Pavilion Kandy'
      },
      {
        day: 7,
        title: 'Bentota Accessible Beach Sanctuary',
        description: 'Transfer to Bentota coastal paradise. Enjoy beach wheelchair access, sunset catamaran sailing, and private beachfront dinner.',
        location: 'Bentota',
        activities: ['Accessible Beach Lounging', 'Sunset Catamaran Sailing', 'Farewell Candlelight Dinner'],
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Taj Bentota Resort (Oceanfront Accessible Suite)'
      },
      {
        day: 8,
        title: 'Farewell Paradise & Private Transfer',
        description: 'Relaxed morning breakfast and private transfer to airport. Farewell Sri Lanka with cherished memories!',
        location: 'Colombo Airport',
        activities: ['Private Airport Transfer'],
        meals: 'Breakfast Included',
        accommodation: 'N/A'
      }
    ]
  }
];

export const ACCOMMODATIONS_SHOWCASE: AccommodationOption[] = [
  {
    id: 'eco-lodges',
    title: 'Eco Lodges',
    type: 'Eco Lodges',
    tagline: 'Sustainability meets serene wildness.',
    description: 'Treehouses, bamboo pavilions, and solar-powered sanctuaries hidden in cloud forest canopies overlooking misty mountain valleys.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAN0zXiMZi6MkQOcO4Lc6DJHifUJpaLDWnL05Lx9T52h63AW0_v-IITaXC6_yVI_SS7AP_BE_trkAz_EpNzC5cSJkIudK7R5Z2qqLy9ljFwdQ-TnDujRntvPzaR56-D8DFnvC1vSCRS5zQ2BR883gqCqB5c2NMJq1noHEKfCrMMp7vnDvS6-KiHLDha0JxfA0cuTmNowLZFLfo4KTfkdGx_WN1PD35CymoZ62BEzQ6MZeFP7XEdCzRVUJwtFOGsQP1L21AdoCxvjD9q',
    features: ['100% Solar & Rain Harvesting', 'Organic Farm-to-Table Dining', 'Bird Watching Decks', 'Zero Plastic Policy'],
    location: 'Ella, Sigiriya & Sinharaja',
    sustainabilityRating: '100% Certified Eco-Friendly',
    inclusivityRating: 'Safe & Welcoming Staff'
  },
  {
    id: 'boutique-villas',
    title: 'Boutique Villas',
    type: 'Boutique Villas',
    tagline: 'Intimate luxury for the discerning soul.',
    description: 'Private infinity pools overlooking the Indian Ocean at sunset, minimal white walls, tropical courtyards, and dedicated private butler service.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArDd5qCkeEi8V8kg6y_RWBh85EixDSwm4s9WZ5J4GVISsoYh6yzbqCJqcyRiYrLiLumof9Mp7Ctvg-x9yAAaw-hoy6dzH5fd8IT0L7bV06Mrsod_bEK6k1IiKwB-b6GLTV8VGF45LS8v_lG-P5HziOPpywxiFiwWUktsOMpr-9jPd8oU-z1EYKtorqH2qeo_F6DqO4A5Ua128NwHidmHb_7BstRpy2cZ-AgqBX_hofEJiSVM17wmBa-EPoiCAt3uNEnfcE3C6cAhX6',
    features: ['Private Infinity Pool', 'Personal Chef & Butler', 'Secluded Ocean View', 'LGBTQ+ Affirming Vetted'],
    location: 'Mirissa, Tangalle & Galle Fort',
    sustainabilityRating: 'High Local Sourcing',
    inclusivityRating: 'Inclusive Excellence Verified'
  },
  {
    id: 'luxury-resorts',
    title: 'Luxury Resorts',
    type: 'Luxury Resorts',
    tagline: 'World-class amenities in paradise.',
    description: 'Grand colonial lobbies, expansive gardens, oceanfront wellness spas, and world-class accessibility infrastructure across the island.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_5qneD82dhXPxw5yONd5TaIke1bKwFh8amtqS6YAsZI3US65YpBjKdorfhZ8LHYjcoJcztGIFwVibaNnVt9xQ8aaVsmlSew6XAyTr8T1b-q5l91JLeZkzEC7fWSgygwNOctN04v4L2HcVIMEeuDpz1h36VgKydjW_nELLL_AiWRlxj5oZzsNq7tQCKGv7oNHgEWO8tn8yLcvvgB6KobPN5atV2fXlE71uHJ7WtpUl1JUy-EuAU_yib2HOx8c0RvYH4o8p7v72iqUR',
    features: ['Wheelchair Ramp & Elevator Access', 'Ayurvedic Spa Center', 'Multi-cuisine Fine Dining', '24/7 Medical Concierge'],
    location: 'Colombo, Bentota & Kandy',
    sustainabilityRating: 'SLTDA Green Certified',
    inclusivityRating: 'Full Accessibility Compliant'
  }
];
