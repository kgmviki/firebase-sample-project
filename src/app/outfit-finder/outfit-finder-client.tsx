"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Product } from "@/types";
import { generateOutfits } from "./actions";
import ProductCard from "@/components/product-card";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Image from "next/image";

export default function OutfitFinderClient({
  allProducts,
}: {
  allProducts: Product[];
}) {
  const [selectedProductId, setSelectedProductId] = useState<string | undefined>();
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedProduct = allProducts.find((p) => p.id === selectedProductId);

  const handleSubmit = async () => {
    if (!selectedProductId) {
      setError("Please select a clothing item first.");
      return;
    }
    if (!selectedProduct) {
      setError("Selected product not found.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuggestions([]);

    const result = await generateOutfits(selectedProduct);

    if (result.success) {
      setSuggestions(result.suggestions);
    } else {
      setError(result.error || "An unknown error occurred.");
    }
    setIsLoading(false);
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12 md:px-6 lg:py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
          AI-Powered Outfit Stylist
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
          Select a piece of clothing from your wardrobe, and our AI will suggest
          the perfect complementary items to complete your look.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto mt-10">
        <CardHeader>
          <CardTitle className="font-headline">Find Your Perfect Match</CardTitle>
          <CardDescription>
            Choose an item to get started.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {selectedProduct && (
            <div className="w-full aspect-square relative overflow-hidden rounded-lg mb-4">
               <Image
                src={selectedProduct.images[0]}
                alt={selectedProduct.name}
                fill
                className="object-contain"
              />
            </div>
          )}
          <div className="flex flex-col sm:flex-row gap-4">
            <Select onValueChange={setSelectedProductId} value={selectedProductId}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select a clothing item" />
              </SelectTrigger>
              <SelectContent>
                {allProducts.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={handleSubmit} disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Get Suggestions"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {error && (
        <Alert variant="destructive" className="mt-8 max-w-2xl mx-auto">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {isLoading && (
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="w-full max-w-sm overflow-hidden transition-all duration-300">
                    <Card>
                        <div className="w-full aspect-square bg-muted animate-pulse"></div>
                        <CardContent className="p-4 space-y-2">
                           <div className="h-6 w-3/4 bg-muted animate-pulse rounded-md"></div>
                           <div className="h-8 w-1/2 bg-muted animate-pulse rounded-md"></div>
                        </CardContent>
                        <CardContent className="p-4 pt-0">
                           <div className="h-10 w-full bg-muted animate-pulse rounded-md"></div>
                        </CardContent>
                    </Card>
                </div>
            ))}
        </div>
      )}


      {suggestions.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold tracking-tighter text-center sm:text-3xl font-headline mb-8">
            Here are your outfit suggestions!
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {suggestions.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
