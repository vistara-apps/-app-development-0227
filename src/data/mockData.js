export const mockUser = {
  userId: "user_123",
  farcasterId: "fid_456",
  ecoCoinsBalance: 250,
  badges: ["First Recycle", "Week Warrior", "Plastic Hero"],
  recyclingHistory: [
    {
      logId: "log_1",
      timestamp: new Date().toISOString(),
      itemType: "Plastic",
      quantity: 5,
      pointsEarned: 25
    },
    {
      logId: "log_2", 
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      itemType: "Paper",
      quantity: 3,
      pointsEarned: 15
    },
    {
      logId: "log_3",
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      itemType: "Glass",
      quantity: 2,
      pointsEarned: 20
    }
  ]
};

export const mockRewards = [
  {
    rewardId: "reward_1",
    name: "10% Off Eco Store",
    description: "Get 10% discount on sustainable products",
    costInEcoCoins: 50,
    type: "discount",
    partnerLogo: "🌱",
    category: "Shopping"
  },
  {
    rewardId: "reward_2", 
    name: "Plant a Tree NFT",
    description: "Unique NFT representing a tree planted in your name",
    costInEcoCoins: 100,
    type: "digital",
    partnerLogo: "🌳",
    category: "NFT"
  },
  {
    rewardId: "reward_3",
    name: "Eco Warrior Badge",
    description: "Exclusive digital badge for your profile",
    costInEcoCoins: 75,
    type: "digital", 
    partnerLogo: "🏆",
    category: "Badge"
  },
  {
    rewardId: "reward_4",
    name: "Carbon Offset Credits",
    description: "Offset 10kg of CO2 emissions",
    costInEcoCoins: 150,
    type: "environmental",
    partnerLogo: "🌍",
    category: "Impact"
  }
];

export const recyclingTypes = [
  { type: "Plastic", emoji: "♻️", pointsPerItem: 5, color: "bg-blue-500" },
  { type: "Paper", emoji: "📄", pointsPerItem: 3, color: "bg-yellow-500" },
  { type: "Glass", emoji: "🥃", pointsPerItem: 8, color: "bg-green-500" },
  { type: "Metal", emoji: "🥫", pointsPerItem: 10, color: "bg-gray-500" },
  { type: "Electronic", emoji: "📱", pointsPerItem: 20, color: "bg-purple-500" }
];

export const leaderboardData = [
  { rank: 1, name: "EcoChampion", points: 1250, avatar: "🌟" },
  { rank: 2, name: "GreenHero", points: 1100, avatar: "🌿" },
  { rank: 3, name: "You", points: 250, avatar: "👤", isCurrentUser: true },
  { rank: 4, name: "RecycleKing", points: 200, avatar: "♻️" },
  { rank: 5, name: "EarthSaver", points: 150, avatar: "🌍" }
];