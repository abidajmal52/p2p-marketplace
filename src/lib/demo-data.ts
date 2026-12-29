export type DemoListing = {
  id: string;
  name: string;
  category: string;
  area: string;
  dailyRentTk: number;
  depositTk: number;
  itemValueTk: number;
  rating: number;
  reviews: number;
  owner: string;
  verified: boolean;
  icon: string;
  color: string;
  description: string;
  includes: string[];
};

export const demoListings: DemoListing[] = [
  {
    id: "sony-a7-iii",
    name: "Sony A7 III",
    category: "Cameras",
    area: "Mirpur, Dhaka",
    dailyRentTk: 2000,
    depositTk: 5000,
    itemValueTk: 138500,
    rating: 4.9,
    reviews: 28,
    owner: "Karim Hossain",
    verified: true,
    icon: "📷",
    color: "lavender",
    description:
      "A full-frame mirrorless camera for portraits, events, and video. Includes two batteries and a travel case.",
    includes: ["Sony A7 III camera body", "2 batteries + charger", "Padded camera bag"]
  },
  {
    id: "canon-eos-r",
    name: "Canon EOS R",
    category: "Cameras",
    area: "Dhanmondi, Dhaka",
    dailyRentTk: 1800,
    depositTk: 4500,
    itemValueTk: 124000,
    rating: 4.8,
    reviews: 16,
    owner: "Nusrat Jahan",
    verified: true,
    icon: "📸",
    color: "peach",
    description: "A versatile mirrorless camera, ready for a day of photography around the city.",
    includes: ["Canon EOS R camera body", "Battery + charger", "Camera strap"]
  },
  {
    id: "sigma-24-70",
    name: "Sigma 24–70mm f/2.8",
    category: "Lenses",
    area: "Uttara, Dhaka",
    dailyRentTk: 1200,
    depositTk: 3000,
    itemValueTk: 95000,
    rating: 5.0,
    reviews: 11,
    owner: "Rafi Ahmed",
    verified: true,
    icon: "🔭",
    color: "mint",
    description: "A sharp, bright zoom lens for portraits, events, and everyday shooting.",
    includes: ["Sigma 24–70mm lens", "Front and rear caps", "Padded lens pouch"]
  },
  {
    id: "dji-mini-3",
    name: "DJI Mini 3 Pro",
    category: "Drones",
    area: "Banani, Dhaka",
    dailyRentTk: 2500,
    depositTk: 7000,
    itemValueTk: 98000,
    rating: 4.9,
    reviews: 19,
    owner: "Tanim Rahman",
    verified: true,
    icon: "🛸",
    color: "blue",
    description: "A compact camera drone for smooth aerial footage. Please check local flight rules before use.",
    includes: ["DJI Mini 3 Pro drone", "Controller", "3 batteries"]
  },
  {
    id: "rode-wireless-go",
    name: "RØDE Wireless GO II",
    category: "Audio",
    area: "Mohammadpur, Dhaka",
    dailyRentTk: 800,
    depositTk: 2000,
    itemValueTk: 32000,
    rating: 4.7,
    reviews: 8,
    owner: "Maliha Chowdhury",
    verified: false,
    icon: "🎙️",
    color: "pink",
    description: "A portable dual-channel wireless microphone kit for interviews and video.",
    includes: ["2 transmitters", "1 receiver", "USB charging cable"]
  },
  {
    id: "amaran-200d",
    name: "Amaran 200d light",
    category: "Lighting",
    area: "Gulshan, Dhaka",
    dailyRentTk: 1500,
    depositTk: 4000,
    itemValueTk: 42000,
    rating: 4.8,
    reviews: 13,
    owner: "Sajid Karim",
    verified: true,
    icon: "💡",
    color: "yellow",
    description: "A powerful daylight-balanced LED light for studio shoots and interviews.",
    includes: ["Amaran 200d light", "Power cable", "Reflector"]
  },
  {
    id: "tripod-pro",
    name: "Manfrotto video tripod",
    category: "Accessories",
    area: "Bashundhara, Dhaka",
    dailyRentTk: 600,
    depositTk: 1500,
    itemValueTk: 18000,
    rating: 4.6,
    reviews: 6,
    owner: "Imran Kabir",
    verified: true,
    icon: "🎥",
    color: "lavender",
    description: "A sturdy fluid-head tripod for steady video recording and smooth pans.",
    includes: ["Video tripod", "Quick-release plate", "Carry bag"]
  },
  {
    id: "zoom-h6",
    name: "Zoom H6 recorder",
    category: "Audio",
    area: "Lalmatia, Dhaka",
    dailyRentTk: 1000,
    depositTk: 2500,
    itemValueTk: 27000,
    rating: 4.9,
    reviews: 9,
    owner: "Farhan Mahmud",
    verified: true,
    icon: "🎚️",
    color: "mint",
    description: "A portable multi-track recorder for podcasts, field recordings, and film sound.",
    includes: ["Zoom H6 recorder", "XY microphone capsule", "SD card"]
  }
];

export const categories = [
  { name: "All gear", icon: "✦" },
  { name: "Cameras", icon: "📷" },
  { name: "Lenses", icon: "🔭" },
  { name: "Drones", icon: "🛸" },
  { name: "Audio", icon: "🎙️" },
  { name: "Lighting", icon: "💡" },
  { name: "Accessories", icon: "🎥" }
];
