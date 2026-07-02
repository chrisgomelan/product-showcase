import Image from "next/image";
import UpperNav from "@/components/common/upper-nav";
import Navbar from "@/components/common/navbar";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-surface text-primary">
      <UpperNav />
      <Navbar />
      
    </div>
  );
}
