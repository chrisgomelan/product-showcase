export interface NicheConfiguration {
    companyName: string; // Name of the company or brand
    tagline: string; // Short tagline or slogan for the company
    nicheType: string; // Type of niche (e.g., "Tech Gadgets", "Fashion Accessories")
    contactEmail: string; // Contact email address for inquiries
    heroImageUrl: string; // URL to the hero image for the landing page

    them: {
        primaryColor: string; // Primary color for the website theme (e.g., "#FF5733")
        primaryHover: string; // Color for hover states of primary elements (e.g., "#FF6F61")
        secondaryColor: string; // Secondary color for the website theme (e.g., "#C70039")
        secondaryHover: string; // Color for hover states of secondary elements (e.g., "#900C3F")
        surfaceColor: string; // Background color for surfaces (e.g., "#F0F0F0")
        accent: string; // Accent color for highlights and call-to-action elements (e.g., "#FFC300")
    }
}



export const siteConfig: NicheConfiguration = {
    companyName: "Crafts by Rai",
    tagline: "Handmade with love, delivered with care.",
    nicheType: "Handmade Crafts",
    contactEmail: "handcrafts@gmail.com",
    heroImageUrl: "/images/hero.jpg", // Replace with the actual path to your hero image
    them: {
        primaryColor: "#FF5733",        
        primaryHover: "#FF6F61",
        secondaryColor: "#C70039",
        secondaryHover: "#900C3F",
        surfaceColor: "#e0bd48",
        accent: "#fcc512",
    }
}