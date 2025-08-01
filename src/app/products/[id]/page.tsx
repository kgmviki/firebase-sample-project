"use client"

import { products } from "@/lib/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { cn } from "@/lib/utils";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useState } from "react";
import ProductCard from "@/components/product-card";

export default function ProductPage({ params }: { params: { id: string } }) {
  const { addItem: addToCart } = useCart();
  const { addItem: toggleWishlist, isWishlisted } = useWishlist();

  const product = products.find((p) => p.id === params.id);
  
  if (!product) {
    notFound();
  }

  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <>
      <Header />
      <main className="container mx-auto max-w-6xl px-4 py-12 md:px-6 lg:py-16">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <Carousel className="w-full">
              <CarouselContent>
                {product.images.map((img, index) => (
                  <CarouselItem key={index}>
                    <Card className="overflow-hidden">
                      <Image
                        src={img}
                        width={600}
                        height={600}
                        alt={`${product.name} image ${index + 1}`}
                        className="aspect-square object-cover"
                      />
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {product.images.length > 1 && (
                <>
                  <CarouselPrevious className="hidden sm:flex" />
                  <CarouselNext className="hidden sm:flex" />
                </>
              )}
            </Carousel>
          </div>
          <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold font-headline lg:text-4xl">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-sm">
                <Star className="w-5 h-5 fill-primary text-primary" />
                <span>{product.rating} ({product.reviews} reviews)</span>
              </div>
              <span className="text-sm text-muted-foreground">Category: {product.category}</span>
            </div>
            <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>
            <p className="text-foreground/80">{product.description}</p>
            
            <div>
              <Label className="text-lg font-medium mb-2 block">Size</Label>
              <RadioGroup value={selectedSize} onValueChange={setSelectedSize} className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <div key={size}>
                    <RadioGroupItem value={size} id={`size-${size}`} className="sr-only"/>
                    <Label htmlFor={`size-${size}`} className="flex cursor-pointer items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary [&:has([data-state=checked])]:bg-primary [&:has([data-state=checked])]:text-primary-foreground">
                      {size}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="flex gap-4">
              <Button onClick={() => addToCart(product)} size="lg" className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
                <ShoppingCart className="mr-2 h-5 w-5"/> Add to Cart
              </Button>
              <Button onClick={() => toggleWishlist(product)} variant="outline" size="lg">
                <Heart className={cn("mr-2 h-5 w-5", isWishlisted(product.id) && "fill-primary text-primary")}/> Wishlist
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
            <h2 className="text-2xl font-bold font-headline lg:text-3xl mb-8 text-center">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
