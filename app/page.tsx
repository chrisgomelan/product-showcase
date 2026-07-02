import Image from "next/image";
import UpperNav from "@/components/common/upper-nav";
import Navbar from "@/components/common/navbar";
import Hero from "@/components/common/hero";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-surface text-primary">
      <UpperNav />
      <Navbar />
      <Hero />
    </div>
  );
}
