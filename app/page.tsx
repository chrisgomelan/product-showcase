import Image from "next/image";
import UpperNav from "@/components/layout/upper-nav";
import Navbar from "@/components/layout/navbar";
import Hero from "@/components/common/hero";
import FeaturedProducts from "@/components/common/featured-products";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-surface text-primary">
      <UpperNav />
      <Navbar />
      <Hero />
      <FeaturedProducts />
    </div>
  );
}
