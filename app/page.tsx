import Hero from "@/components/common/hero";
import FeaturedProducts from "@/components/common/featured-products";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-surface text-primary">
      <Hero />
      <FeaturedProducts />
    </div>
  );
}
