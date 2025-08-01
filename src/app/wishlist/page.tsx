"use client";

import { useWishlist } from "@/hooks/use-wishlist";
import { useCart } from "@/hooks/use-cart";
import ProductCard from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { HeartCrack } from "lucide-react";

export default function WishlistPage() {
  const { items: wishlistItems, removeItem } = useWishlist();
  const { addItem: addToCart } = useCart();

  const handleMoveToCart = (product: (typeof wishlistItems)[0]) => {
    addToCart(product);
    removeItem(product.id);
  };

  return (
    <>
      <Header />
      <main className="container mx-auto max-w-6xl px-4 py-12 md:px-6 lg:py-16">
        <h1 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl mb-8">
          Your Wishlist
        </h1>
        {wishlistItems.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center flex flex-col items-center gap-4">
              <HeartCrack className="w-16 h-16 text-muted-foreground"/>
              <p className="text-lg text-muted-foreground">
                Your wishlist is empty.
              </p>
              <p className="text-sm text-muted-foreground">
                Browse our collections to find something you love!
              </p>
              <Button asChild>
                <Link href="/">Continue Shopping</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((product) => (
              <div key={product.id} className="flex flex-col gap-2">
                <ProductCard product={product} />
                <Button
                  onClick={() => handleMoveToCart(product)}
                  variant="outline"
                  className="w-full"
                >
                  Move to Cart
                </Button>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
