export interface NicheConfiguration {
    companyName: string; // Name of the company or brand
    tagline: string; // Short tagline or slogan for the company
    nicheType: string; // Type of niche (e.g., "Tech Gadgets", "Fashion Accessories")
    contactEmail: string; // Contact email address for inquiries
    heroImageUrl: string; // URL to the hero image for the landing page
    announcements: string [];
    them: {
        primaryColor: string; // Primary color for the website theme (e.g., "#FF5733")
        primaryHover: string; // Color for hover states of primary elements (e.g., "#FF6F61")
        secondaryColor: string; // Secondary color for the website theme (e.g., "#C70039")
        secondaryHover: string; // Color for hover states of secondary elements (e.g., "#900C3F")
        surfaceColor: string; // Background color for surfaces (e.g., "#F0F0F0")
        accent: string; // Accent color for highlights and call-to-action elements (e.g., "#FFC300")
        fontFamily: string; // Optional font family for the website (e.g., "Arial, sans-serif")
    }
    hero: {
        badgeText: string; // Text for the badge in the hero section (e.g., "New Arrival")
        firstPhrase: string; // First phrase of the hero section (e.g., "Discover the Future of Tech")
        secondPhrase: string;
        description: string; // Description text for the hero section (e.g., "Explore our latest gadgets and innovations.")
        button1Text: string; // Text for the call-to-action button in the hero section (e.g., "Shop Now")
        button1Link?: string; // Optional link for the call-to-action button (e.g., "/products")
        button2Text?: string; // Optional text for a second call-to-action button (e.g., "Learn More")
        button2Link?: string; // Optional link for the second call-to-action button (e.g., "/about")
        heroTopleftImage: string; // URL for the top-left image in the hero section
        heroToprightImage: string; // URL for the top-right image in the hero section
        heroBottomleftImage: string; // URL for the bottom-left image in the hero section
        heroBottomrightImage: string; // URL for the bottom-right image in the hero section
        heroMiddleleftImage: string; // URL for the middle-left image in the hero section
        heroMiddlerightImage: string; // URL for the middle-right image in the hero section
    }
}



export const siteConfig: NicheConfiguration = {
    companyName: "Crafts by Rai",
    tagline: "Woven with love, crafted for you.",
    nicheType: "Handmade Crafts",
    contactEmail: "handcrafts@gmail.com",
    heroImageUrl: "/images/logo_1.webp", // Replace with the actual path to your hero image
    announcements: [
    "Slow-made in small batches for exceptional quality.",
    "Handcrafted with care and attention to detail.",
    "Unique designs that reflect your personal style.",
    "Sustainable and eco-friendly materials used in every product.",
    "Custom orders available for a personalized touch."
    ],
    them: {
        primaryColor: "#3E4536",        
        primaryHover: "#DDDCBB",
        secondaryColor: "#706993",
        secondaryHover: "#aaa3ca",
        surfaceColor: "#F5F5F5",
        accent: "#9A96B0",
        fontFamily: "Arial, sans-serif", // Optional: Specify a font family
    },
    hero: {
        badgeText: "Freshly Crafted",
        firstPhrase: "Acquire Unique",
        secondPhrase: "Ready-to-Ship Handmade Crafts",
        description: "Explore our collection of unique, handcrafted items that bring warmth and character to your home.",
        button1Text: "Explore Products",
        button1Link: "/products",
        button2Text: "Request Custom Orders",
        button2Link: "/custom-orders",
        heroTopleftImage: "/images/hero/1.webp",
        heroToprightImage: "/images/hero/3.webp",
        heroBottomleftImage: "/images/hero/2.webp",
        heroBottomrightImage: "/images/hero/7.webp",
        heroMiddleleftImage: "/images/hero/4.webp",
        heroMiddlerightImage: "/images/hero/5.webp",

    }
}