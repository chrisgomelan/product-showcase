import { siteConfig } from "@/app/data/siteConfig";

export default function Navbar() {

    const {companyName, tagline, heroImageUrl, them} = siteConfig;

   return (
    <nav className="flex items-center justify-between p-4 bg-white shadow-md dark:bg-gray-800">
      <div className="flex items-center space-x-4">
        <img src={heroImageUrl} alt={`${companyName} Logo`} className="h-10 w-10 rounded-full" />
        <span className="text-xl font-bold">{companyName}</span>
        </div>

      <ul className="flex justify-center space-x-10">
        <li><a href="#" className="text-gray-700 hover:text-blue-500">Home</a></li>
        <li><a href="#" className="text-gray-700 hover:text-blue-500">Products</a></li>
        <li><a href="#" className="text-gray-700 hover:text-blue-500">About</a></li>
        <li><a href="#" className="text-gray-700 hover:text-blue-500">Contact</a></li>
      </ul>

      <div className="flex items-center space-x-4">
        <span className="text-gray-700">{tagline}</span>
      </div>
    </nav>
   )
}