"use server";

import { getOutfitSuggestions } from "@/ai/flows/outfit-suggestions";
import { products } from "@/lib/products";
import { Product } from "@/types";

export async function generateOutfits(selectedProduct: Product) {
  try {
    const availableItems = products.map((p) => ({
      name: p.name,
      description: p.description,
      imageUrl: p.images[0],
    }));

    const result = await getOutfitSuggestions({
      clothingItemDescription: selectedProduct.description,
      availableItems: availableItems,
    });

    const suggestionDetails = result.suggestions.map(suggestion => {
        return products.find(p => p.name === suggestion.name);
    }).filter((p): p is Product => p !== undefined);

    return { success: true, suggestions: suggestionDetails };
  } catch (error) {
    console.error("Error generating outfit suggestions:", error);
    return { success: false, error: "Failed to generate outfit suggestions." };
  }
}
