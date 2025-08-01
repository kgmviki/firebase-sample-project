import Footer from "@/components/footer";
import Header from "@/components/header";
import { products } from "@/lib/products";
import OutfitFinderClient from "./outfit-finder-client";

export default function OutfitFinderPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <OutfitFinderClient allProducts={products} />
      </main>
      <Footer />
    </>
  );
}
