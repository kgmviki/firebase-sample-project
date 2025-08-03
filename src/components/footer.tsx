import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Shirt, Twitter, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground border-t">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center space-x-2 mb-2">
              <Shirt className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline">Threads of South</span>
            </Link>
            <p className="text-sm text-accent-foreground/70">
              Authentic South Indian apparel for the modern world.
            </p>
          </div>
          <div className="grid gap-2 text-sm">
            <h3 className="font-semibold font-headline">Shop</h3>
            <Link href="#" className="hover:text-primary">Men</Link>
            <Link href="#" className="hover:text-primary">Women</Link>
            <Link href="#" className="hover:text-primary">Kids</Link>
            <Link href="#" className="hover:text-primary">New Arrivals</Link>
          </div>
          <div className="grid gap-2 text-sm">
            <h3 className="font-semibold font-headline">Support</h3>
            <Link href="#" className="hover:text-primary">Contact Us</Link>
            <Link href="#" className="hover:text-primary">FAQ</Link>
            <Link href="#" className="hover:text-primary">Shipping & Returns</Link>
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
          </div>
          <div className="grid gap-4">
            <h3 className="font-semibold font-headline">Stay Connected</h3>
            <p className="text-sm text-accent-foreground/70">
              Subscribe to our newsletter for the latest updates and offers.
            </p>
            <form className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-background text-foreground"
              />
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between border-t border-accent-foreground/20 pt-6">
          <p className="text-sm text-accent-foreground/70">
            © {new Date().getFullYear()} Threads of South. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="text-accent-foreground/70 hover:text-primary">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="text-accent-foreground/70 hover:text-primary">
              <Facebook className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="text-accent-foreground/70 hover:text-primary">
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
