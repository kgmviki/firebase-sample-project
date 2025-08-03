"use client";

import Link from "next/link";
import {
  Heart,
  Menu,
  Search,
  ShoppingCart,
  Shirt,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { useEffect, useState } from "react";

const categories = ["Men", "Women", "Kids", "Senior", "Baby"];

export default function Header() {
  const { items: cartItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const totalCartItems = isMounted
    ? cartItems.reduce((total, item) => total + item.quantity, 0)
    : 0;
  const totalWishlistItems = isMounted ? wishlistItems.length : 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-accent text-accent-foreground">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Shirt className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              Threads of South
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="hover:bg-accent/80">Categories</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Shop By</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {categories.map((cat) => (
                  <DropdownMenuItem key={cat}>
                    <Link href={`/category/${cat.toLowerCase()}`}>{cat}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link
              href="/outfit-finder"
              className="transition-colors hover:text-primary"
            >
              AI Outfit Tool
            </Link>
          </nav>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="md:hidden flex-shrink-0"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="bg-accent text-accent-foreground">
            <SheetHeader>
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            </SheetHeader>
            <nav className="grid gap-6 text-lg font-medium mt-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-lg font-semibold"
              >
                <Shirt className="h-6 w-6 text-primary" />
                <span className="sr-only">Threads of South</span>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="justify-start hover:bg-accent/80">Categories</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                   <DropdownMenuLabel>Shop By</DropdownMenuLabel>
                   <DropdownMenuSeparator />
                  {categories.map((cat) => (
                    <DropdownMenuItem key={cat}>
                      <Link href={`/category/${cat.toLowerCase()}`}>{cat}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Link href="/outfit-finder" className="hover:text-primary">
                AI Outfit Tool
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
        
        <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
          <form className="ml-auto flex-1 sm:flex-initial">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px] bg-background text-foreground"
              />
            </div>
          </form>
          <div className="flex items-center gap-2">
             <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative hover:bg-accent/80">
                <Heart className="h-5 w-5" />
                {totalWishlistItems > 0 && (
                  <Badge variant="destructive" className="absolute -top-1 -right-2 h-5 w-5 p-0 justify-center text-xs">
                    {totalWishlistItems}
                  </Badge>
                )}
                <span className="sr-only">Wishlist</span>
              </Button>
            </Link>
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative hover:bg-accent/80">
                <ShoppingCart className="h-5 w-5" />
                 {totalCartItems > 0 && (
                  <Badge variant="destructive" className="absolute -top-1 -right-2 h-5 w-5 p-0 justify-center text-xs">
                    {totalCartItems}
                  </Badge>
                )}
                <span className="sr-only">Shopping Cart</span>
              </Button>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-accent/80">
                  <User className="h-5 w-5" />
                  <span className="sr-only">My Account</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/account">Profile</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/login">Login</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/signup">Sign Up</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}