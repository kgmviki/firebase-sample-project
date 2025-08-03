import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { products } from "@/lib/products";
import ProductCard from "@/components/product-card";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from 'next/link';
import { Button } from "@/components/ui/button";

export default function Home() {
  const trendingProducts = products.slice(0, 8);
  const menProducts = products.filter((p) => p.category === "Men").slice(0, 4);
  const womenProducts = products
    .filter((p) => p.category === "Women")
    .slice(0, 4);
  const kidsProducts = products
    .filter((p) => p.category === "Kids")
    .slice(0, 4);

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-accent">
                    Draped in Tradition, Styled for Today
                  </h1>
                  <p className="max-w-[600px] text-foreground/80 md:text-xl">
                    Discover the timeless elegance of South Indian attire. Handwoven sarees, vibrant silks, and classic dhotis for every occasion.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href="/#men">Shop Now</Link>
                  </Button>
                </div>
              </div>
              <img
                src="https://placehold.co/600x400.png"
                width="600"
                height="400"
                alt="Hero"
                data-ai-hint="indian clothing"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-center mb-10">
              Trending Collections
            </h2>
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {trendingProducts.map((product) => (
                  <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <div className="p-1">
                      <ProductCard product={product} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex" />
              <CarouselNext className="hidden sm:flex" />
            </Carousel>
          </div>
        </section>

        <section id="men" className="w-full py-12 md:py-24 bg-secondary/50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                    For Men
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {menProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
              </div>
               <img
                src="https://placehold.co/600x600.png"
                width="600"
                height="600"
                alt="For Men"
                data-ai-hint="indian men clothing"
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
              />
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24">
          <div className="container px-4 md:px-6">
             <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
                <img
                    src="https://placehold.co/600x600.png"
                    width="600"
                    height="600"
                    alt="For Women"
                    data-ai-hint="indian women clothing"
                    className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
                />
                <div className="space-y-4">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-right">
                        For Women
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {womenProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24 bg-secondary/50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
                <div className="space-y-4">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                        For Kids
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {kidsProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
                 <img
                    src="https://placehold.co/600x600.png"
                    width="600"
                    height="600"
                    alt="For Kids"
                    data-ai-hint="indian kids clothing"
                    className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
                />
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
