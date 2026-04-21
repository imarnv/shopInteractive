import { products } from "./products"

interface ShoppingPreferences {
  budget?: string
  ram?: string
  storage?: string
  usage?: string
  compatibility?: string
}

export function scoreProductsForShopping(preferences: ShoppingPreferences): typeof products {
  let matches = [...products]

  // Filter by budget
  if (preferences.budget) {
    const budgetText = preferences.budget.toLowerCase()
    let maxPrice = 3000

    if (budgetText.includes("₹40,000") || budgetText.includes("40k")) maxPrice = 65000
    else if (budgetText.includes("₹80,000") || budgetText.includes("80k")) maxPrice = 100000
    else if (budgetText.includes("₹1.5L") || budgetText.includes("1.5L")) maxPrice = 160000
    else if (budgetText.includes("₹2,50,000") || budgetText.includes("2.5L")) maxPrice = 300000

    matches = matches.filter((p) => p.price <= maxPrice)
  }

  // Filter by usage type
  if (preferences.usage) {
    const usageText = preferences.usage.toLowerCase()
    matches = matches.sort((a, b) => {
      let scoreA = 0
      let scoreB = 0

      if (usageText.includes("gaming")) {
        if (a.category === "GPU") scoreA += 50
        if (a.category === "CPU") scoreA += 30
        if (b.category === "GPU") scoreB += 50
        if (b.category === "CPU") scoreB += 30
      } else if (usageText.includes("office") || usageText.includes("student")) {
        if (a.category === "CPU") scoreA += 30
        if (a.category === "RAM") scoreA += 20
        if (b.category === "CPU") scoreB += 30
        if (b.category === "RAM") scoreB += 20
      } else if (usageText.includes("editing") || usageText.includes("video")) {
        if (a.category === "GPU") scoreA += 40
        if (a.category === "RAM") scoreA += 40
        if (a.category === "SSD") scoreA += 20
        if (b.category === "GPU") scoreB += 40
        if (b.category === "RAM") scoreB += 40
        if (b.category === "SSD") scoreB += 20
      } else if (usageText.includes("ai") || usageText.includes("ml")) {
        if (a.category === "GPU") scoreA += 50
        if (a.category === "RAM") scoreA += 40
        if (b.category === "GPU") scoreB += 50
        if (b.category === "RAM") scoreB += 40
      }

      return scoreB - scoreA
    })
  }

  // Filter by RAM requirement
  if (preferences.ram) {
    const ramText = preferences.ram.toLowerCase()
    if (ramText.includes("32") || ramText.includes("64")) {
      matches = matches.filter((p) => p.category !== "HDD" && p.category !== "Motherboard")
    }
  }

  // Filter by storage preference
  if (preferences.storage) {
    const storageText = preferences.storage.toLowerCase()
    if (storageText.includes("ssd")) {
      matches = matches.filter((p) => p.category === "SSD" || p.category !== "HDD")
    }
  }

  return matches.slice(0, 6)
}
