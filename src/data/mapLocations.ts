import { MapHotspot } from '../types';

export const MAP_HOTSPOTS: MapHotspot[] = [
  {
    id: 'colombo',
    name: 'Colombo',
    category: 'safe-zone',
    coords: { x: 30, y: 72 },
    latitude: 6.9271,
    longitude: 79.8612,
    description: 'Vibrant capital with colonial heritage hotels, oceanside promenade at Galle Face, luxury dining, and certified inclusive safe spaces.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcpIg5IfuOExhviOqkLBk5z7XUOuius00a-2KOHfOQKl_beb5gjtikPiZKiw6KYpTTlmF2rQQ8bSC0MjED6BTvuVS9NtOUqjsidrcueVpvlJve_xbgXFsPoOO3obo5IFLC1F57QzKJ_K2OWqnaHQR-dY2PlBbeEB-S1ZfMVLz0vMhW_QK4b5NvFyHiz0nIyOvuLUICtQIxAO_g8wAuuvSYUfOP3c0tpfRD6QOB3gGNzpXSY2JIXaV9QoAQSlKu0k0fshC9k8psFxbJ',
    tags: ['Safe Hub', '5-Star Dining', 'International Airport Gateway'],
    accessibilityScore: 'High',
    lgbtqSafe: true
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya Rock Citadel',
    category: 'heritage-site',
    coords: { x: 52, y: 38 },
    latitude: 7.957,
    longitude: 80.7603,
    description: 'UNESCO World Heritage 5th-century palace fortress towering over lush green emerald jungles and water gardens.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPs47DoYNM6ui5TdAZPRWd_ZRcLrMbYGT0p-juinWwhc87zVrQOLre7QyxF7ijSV1kBxPTN0PkN6efupim7Ax-hUOu4ptuAOc64nj0_EbWoDsaE7SGBFDuZxNW3dRelvPGF17kW8LEj6I1hTwo4V2kQxW_Ca9hwlVkcm8P-QuYarvdWFP5M4GrJzMpQddLiptT2q-XmtMicslGW1xVgTEHL2sMO8qsVcIkHPE2NURgUgvHljX7DaWaYnmIR-FTnf5xBZlkUo10QEwK',
    tags: ['UNESCO Heritage', 'Ancient Gardens', 'Epic Panorama'],
    accessibilityScore: 'Moderate',
    lgbtqSafe: true
  },
  {
    id: 'kandy',
    name: 'Kandy Sacred City',
    category: 'heritage-site',
    coords: { x: 48, y: 55 },
    latitude: 7.2906,
    longitude: 80.6337,
    description: 'The hill capital surrounding a serene lake, home to the Temple of the Sacred Tooth Relic and Royal Botanical Gardens.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD50E7iHK7CWbmhUTidZeiXrE331ZRcB46hQ0TZQ8T-U8EpyXw3lFGjOdUmcE-cPYrbrzTlSQmkvaT5HAyUrl2xaoK2XeWDSM7-ICVrhs31rSKi6xQWy4njodcY3GNHmBFOUePF40JrTczKZ7e_uMsVS-ok-metyoF8RWWsi5WgN0_Vl9T7E27gwYno9YiSSjxSeJgAVpiYLHDPMdYOOEuzzWLaWuprbgYgoTOr-Yx8p9DD4oWPKZAYcTfP_kgRAz9FzBxfEbua16fk',
    tags: ['Temple of Tooth', 'Botanical Gardens', 'Cultural Capital'],
    accessibilityScore: 'High',
    lgbtqSafe: true
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya Tea Country',
    category: 'inclusive-lodging',
    coords: { x: 55, y: 64 },
    latitude: 6.9497,
    longitude: 80.7891,
    description: 'Misty mountain valleys, heritage Ceylon tea factories, cascading waterfalls, and crisp pine forest air.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNJSvVRJuyGcdDKTraflbN5pZ6nv_vZzeOTIggPrluVruz_gb8o1zO_6s87NpurvcbppUldwDmrePOqEykio7NcoLL7EnV5iYaqu8OWbLsbValmX3Tk_uYnjrer0hyPt6hwgKUjBYM_UyuQUaBBVlrqtWbITBEUdvI2xlr2vIGM-i3Wg7Kd6secNhvf0w3K24uWeYXjVjUknGEfvA1Bxh-Sq3Ood-KhpRXvVwsn9vnYCEQfwIdwFpwQ9Ttqg11Ifeln7M8wHod3sWf',
    tags: ['Tea Estates', 'Cool Climate', 'Heritance Lodging'],
    accessibilityScore: 'High',
    lgbtqSafe: true
  },
  {
    id: 'yala',
    name: 'Yala Wildlife Park',
    category: 'nature',
    coords: { x: 75, y: 82 },
    latitude: 6.3713,
    longitude: 81.5173,
    description: 'Coastal wilderness park featuring the highest density of wild leopards in the world, sloth bears, and Asian elephants.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwbIT72jbpMzZibC0F2smYjrdHGwvrXzliWQAClMjJ4ER0_3rWR1g3mJCKSXY3WEKDSBOXt-_LAAHfsmvXMjM-Jqk1S-Z1bOtC71uNcH9JuSMTvir2eUvWNUICYcYSIU9f7H_NiTHxIjroRz86aDQri4jmrxXG1EjSTb1MDHoffl9TPJVhyLigeibDtmcivf1BARUl-BpsM5zUNI2FlRozx52JtAbKGAzNX_NucyRozaZDX1CAOxO5O9bFNIPsvDSaDlQDOvWgipu-',
    tags: ['Leopard Safari', 'Ecology', 'Tented Lodges'],
    accessibilityScore: 'Special Assistance Available',
    lgbtqSafe: true
  },
  {
    id: 'mirissa',
    name: 'Mirissa & Southern Coast',
    category: 'inclusive-lodging',
    coords: { x: 42, y: 90 },
    latitude: 5.9483,
    longitude: 80.4716,
    description: 'Golden palm-fringed beaches, blue whale watching excursions, coconut hills, and beachfront inclusive boutique villas.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkmREw0SShhd6En3E2ui3c4RR4xwNNILoLY8WmXhc5ZtpTfhJRPDHH8y-HCZfzKKfQc-UuluWsCLtIyOyUMOD0xoRuMrzwjhZva2aOvI82gjBGdlzSWUWZ2UzXLyaCytGV7aj9YsqFMtk3SjojmZONwdcez_R_KCz5zAadWDsZWBVQfbtYVNteH0duEQKXKfT3oNOZlEku81-RTcJPJWVngRNj7C_v8cZ3HXWpyfax2kXtT8qT_JNDIAUFpN457wlq0aZ1dUmlj1He',
    tags: ['Blue Whales', 'Boutique Villas', 'LGBTQ+ Safe Haven'],
    accessibilityScore: 'High',
    lgbtqSafe: true
  },
  {
    id: 'bentota',
    name: 'Bentota Accessible Beach',
    category: 'safe-zone',
    coords: { x: 32, y: 80 },
    latitude: 6.4239,
    longitude: 79.9961,
    description: 'Prime resort area with beach wheelchair paths, mangrove lagoons, turtle conservation, and Geoffrey Bawa architectural gardens.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArDd5qCkeEi8V8kg6y_RWBh85EixDSwm4s9WZ5J4GVISsoYh6yzbqCJqcyRiYrLiLumof9Mp7Ctvg-x9yAAaw-hoy6dzH5fd8IT0L7bV06Mrsod_bEK6k1IiKwB-b6GLTV8VGF45LS8v_lG-P5HziOPpywxiFiwWUktsOMpr-9jPd8oU-z1EYKtorqH2qeo_F6DqO4A5Ua128NwHidmHb_7BstRpy2cZ-AgqBX_hofEJiSVM17wmBa-EPoiCAt3uNEnfcE3C6cAhX6',
    tags: ['Wheelchair Friendly', 'Luxury Resorts', 'Lagoon Safari'],
    accessibilityScore: 'High',
    lgbtqSafe: true
  },
  {
    id: 'jaffna',
    name: 'Jaffna Cultural North',
    category: 'heritage-site',
    coords: { x: 42, y: 12 },
    latitude: 9.6615,
    longitude: 80.0255,
    description: 'Rich pluralistic cultural region with Nallur Kovil, vibrant bazaars, historic forts, and warm Tamil hospitality.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJdKPcp-i-vnA-P8EfycW8ut43WYA5YkOZaTahW-G2b6edi-HRINiMeDNjF17eQUwcETaHnsrP-Ch1ko_BsczzOpCCwg7Tsg9njxHQN0-xmpB6yDW-zH8syyxbsWdnZP6AT--vvJYNpbjjVkARHE01ZF44hotMQl1mMUv_MBSaonvDD65WQYh6wNBQIIX0MG-7Cc2gq9Y-KrNEjJSnk60JTOtzlS9KNIBD2DtXt-CSRAkny9Ukaewb7cMqLjT-JNM70gNRtlG6_6xL',
    tags: ['Northern Culture', 'Nallur Kovil', 'Local Unity'],
    accessibilityScore: 'High',
    lgbtqSafe: true
  }
];
