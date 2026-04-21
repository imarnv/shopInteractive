// AI Recommendation Engine - Product matching logic

export interface Product {
  id: string
  name: string
  price: number
  specs: {
    budget: string
    ram: string
    storage: string
    display: string
    processor: string
    gpu?: string
  }
  image: string
  reason: string
  rating: number
  bestFor: string[]
}

export const PRODUCT_DATABASE: Product[] = [
  {
    id: "1",
    name: 'MacBook Pro 16" M3 Max',
    price: 2499,
    specs: {
      budget: "₹1.6L+",
      ram: "36GB",
      storage: "1TB SSD",
      display: '16" Retina XDR',
      processor: "Apple M3 Max",
      gpu: "16-core GPU",
    },
    image: "/macbook-pro.png",
    reason: "Best for professional video editing with exceptional performance and portability",
    rating: 4.9,
    bestFor: ["Video Editing", "3D Editing", "AI Development"],
  },
  {
    id: "2",
    name: "Dell XPS 15",
    price: 1899,
    specs: {
      budget: "₹1L-₹1.6L",
      ram: "32GB",
      storage: "1TB SSD",
      display: '15.6" OLED 4K',
      processor: "Intel Core i9",
      gpu: "RTX 4070",
    },
    image: "/dell-xps-laptop.jpg",
    reason: "Excellent value for creative professionals with stunning display and solid GPU",
    rating: 4.7,
    bestFor: ["Video Editing", "Office Work", "Gaming"],
  },
  {
    id: "3",
    name: "ASUS ROG Zephyrus G16",
    price: 1799,
    specs: {
      budget: "₹1L-₹1.6L",
      ram: "32GB",
      storage: "1TB SSD",
      display: '16" 240Hz QHD',
      processor: "Intel Core i9",
      gpu: "RTX 4090",
    },
    image: "/asus-gaming-laptop.jpg",
    reason: "Top-tier gaming performance with premium cooling and high refresh rate display",
    rating: 4.8,
    bestFor: ["Gaming", "Video Editing"],
  },
  {
    id: "4",
    name: "ThinkPad X1 Carbon Gen 11",
    price: 1299,
    specs: {
      budget: "₹65k-₹1L",
      ram: "16GB",
      storage: "512GB SSD",
      display: '14" 2.8K OLED',
      processor: "Intel Core i7",
    },
    image: "/placeholder.svg",
    reason: "Perfect for professionals needing portability and build quality",
    rating: 4.6,
    bestFor: ["Office Work", "Student"],
  },
  {
    id: "5",
    name: "HP Pavilion 15",
    price: 699,
    specs: {
      budget: "₹40k-₹65k",
      ram: "16GB",
      storage: "512GB SSD",
      display: '15.6" IPS 1080p',
      processor: "AMD Ryzen 7",
    },
    image: "/placeholder.svg",
    reason: "Great budget option for everyday computing and student workloads",
    rating: 4.4,
    bestFor: ["Student", "Office Work"],
  },
  {
    id: "6",
    name: "ASUS TUF Gaming F15",
    price: 899,
    specs: {
      budget: "₹65k-₹1L",
      ram: "16GB",
      storage: "512GB SSD",
      display: '15.6" 144Hz IPS',
      processor: "Intel Core i7",
      gpu: "RTX 4050",
    },
    image: "/placeholder.svg",
    reason: "Excellent gaming value with reliable build quality",
    rating: 4.5,
    bestFor: ["Gaming", "Student"],
  },
]

interface UserPreferences {
  budget?: string
  ram?: string
  storage?: string
  display?: string
  usage?: string
}

// Score products based on user preferences
export function scoreProducts(preferences: UserPreferences): Product[] {
  const scores: Record<string, number> = {}

  PRODUCT_DATABASE.forEach((product) => {
    let score = 100

    // Budget matching (weight: 30%)
    if (preferences.budget) {
      const budgetMap: Record<string, number> = {
        "₹40k-₹65k": 50000,
        "₹65k-₹1L": 80000,
        "₹1L-₹1.6L": 150000,
        "₹1.6L+": 250000,
      }
      const userBudget =
        Object.values(budgetMap).find((b) => preferences.budget?.toLowerCase().includes(b.toString())) ||
        Number.parseInt(preferences.budget?.replace(/\D/g, "") || "1000")

      const priceDiff = Math.abs(product.price - userBudget)
      const budgetScore = Math.max(0, 30 - (priceDiff / userBudget) * 30)
      score += budgetScore

      // Extra points for under budget
      if (product.price <= userBudget) {
        score += 10
      }
    }

    // RAM matching (weight: 20%)
    if (preferences.ram) {
      const ramMatch = product.specs.ram.toLowerCase().includes(preferences.ram.toLowerCase())
      score += ramMatch ? 20 : Math.max(0, 10 - Math.random() * 5)
    }

    // Storage matching (weight: 15%)
    if (preferences.storage) {
      const storageMatch = product.specs.storage.toLowerCase().includes(preferences.storage.toLowerCase())
      score += storageMatch ? 15 : 5
    }

    // Use case matching (weight: 25%)
    if (preferences.usage) {
      const usageType = preferences.usage.toLowerCase()
      const matchingUseCase = product.bestFor.some((use) => usageType.includes(use.toLowerCase()))
      score += matchingUseCase ? 25 : 10
    }

    // Display preference matching (weight: 10%)
    if (preferences.display) {
      const displayMatch = product.specs.display.toLowerCase().includes(preferences.display.toLowerCase())
      score += displayMatch ? 10 : Math.max(0, 5 - Math.random() * 3)
    }

    scores[product.id] = score
  })

  // Sort by score and return top 3
  return PRODUCT_DATABASE.sort((a, b) => (scores[b.id] || 0) - (scores[a.id] || 0)).slice(0, 3)
}

// Generate personalized recommendation reasons
export function generateRecommendationReason(product: Product, preferences: UserPreferences): string {
  const reasons: string[] = []

  if (preferences.budget && product.price <= Number.parseInt(preferences.budget.replace(/\D/g, ""))) {
    reasons.push("within your budget")
  }

  if (preferences.ram && product.specs.ram.toLowerCase().includes(preferences.ram.toLowerCase())) {
    reasons.push(`has the ${preferences.ram} RAM you requested`)
  }

  if (preferences.usage) {
    product.bestFor.forEach((use) => {
      if (preferences.usage?.toLowerCase().includes(use.toLowerCase())) {
        reasons.push(`optimized for ${use}`)
      }
    })
  }

  if (reasons.length === 0) {
    reasons.push("matches your profile well")
  }

  return reasons.join(", ")
}
