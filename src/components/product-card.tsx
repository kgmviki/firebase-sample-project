"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem: addToCart } = useCart();
  const { addItem: toggleWishlist, isWishlisted } = useWishlist();

  const handleWishlistClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    toggleWishlist(product);
  };
  
  const handleCartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Card className="w-full max-w-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link href={`/products/${product.id}`}>
        <CardHeader className="p-0">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={600}
            height={600}
            data-ai-hint="south indian clothing"
            className="aspect-square object-cover w-full"
          />
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg font-headline tracking-tight line-clamp-1">{product.name}</CardTitle>
          <div className="flex items-center justify-between mt-2">
            <span className="text-2xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span>{product.rating} ({product.reviews})</span>
            </div>
          </div>
        </CardContent>
      </Link>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button onClick={handleCartClick} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
        </Button>
        <Button onClick={handleWishlistClick} variant="outline" size="icon" aria-label="Add to wishlist">
          <Heart className={cn("h-4 w-4", isWishlisted(product.id) && "fill-primary text-primary")} />
        </Button>
      </CardFooter>
    </Card>
  );
}
