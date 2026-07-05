import { siteConfig } from "@/app/data/siteConfig";

export default function Navbar() {

    const {companyName, heroImageUrl} = siteConfig;

   return (
    
    <nav className="flex sticky top-0 z-20 items-center px-10 justify-between p-4 bg-white shadow-md dark:bg-gray-800">
   
      <ul className="flex justify-center space-x-10">
        <li><a href="/" className="text-primary outline-none uppercase tracking-widest font-extrabold hover:text-primary-hover transition duration-300">Home</a></li>
        <li><a href="/products" className="text-primary outline-none uppercase tracking-widest font-extrabold hover:text-primary-hover transition duration-300">Products</a></li>
      </ul>

      <div className="flex items-center space-x-4">
        <a href="/">
          <img src={heroImageUrl} alt={`${companyName} Logo`} className="h-20 " />
        </a>
      </div>


     <ul className="flex justify-center space-x-10">
        <li><a href="/about" className="text-primary outline-none uppercase tracking-widest font-extrabold hover:text-primary-hover transition duration-300">About</a></li>
        <li><a href="/contact" className="text-primary outline-none uppercase tracking-widest font-extrabold hover:text-primary-hover transition duration-300">Contact</a></li>
      </ul>
    </nav>
   )
}