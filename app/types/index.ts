//TypeScript interfaces 

export interface ProductVariant {
    id: string;
    name: string;
    sku: string;
    stock: number;
    priceModifier?: number; // Optional Adds/Subtracts from the base price of the product
    attributes: {
        color?: string; // Optional Hex color code or color name
        size?: string;  // Optional Size description (e.g., "Small", "Medium", "Large")
        material?: string; // Optional Material description (e.g., "Cotton", "Leather")
    };

}

export interface Product {
    id: string;
    slug: string; // URL-friendly identifier for the product
    title: string;
    description: string;
    basePrice: number; // Base price of the product
    category: string; // Category to which the product belongs
    imageUrl: string; // URL to the product image
    variants: ProductVariant[]; // Array of product variants
    features?: string[]; // Optional list of product features
}

