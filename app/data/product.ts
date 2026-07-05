export interface Product {
    id: string;
    name: string;
    description: string;
    slug: string;
    price: number;
    imageUrl: string;
    badge?: string; // Optional badge property
    categoryId: string; // Reference to the category this product belongs to
    isFeatured?: boolean; // Optional property to indicate if the product is featured
    status?: 'available' | 'made-to-order' | 'out-of-stock'; // Optional status property
    details?: {
        dimensions: string;
        materials: string;
        careInstructions: string;
    },
    designStory?: string; // Optional property for the design story of the product
};

export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
}

export const categories: Category[] = [
    {
        id: 'category-1',
        name: 'Wearables & Accessories',
        slug: 'handcrafted-items',
        description: 'Functional fiber items made to adapt with your daily routines.',
    },
    {
        id: 'category-2',
        name: 'Botanical Elements',
        slug: 'botanical-elements',
        description: 'Hand-looped flora arrangements that bring permanent color into your life.', 
    },
    {
        id: 'category-3',
        name: 'Lifestyle & Accent Decor',
        slug: 'lifestyle-accent-decor',
        description: 'Tactile, cozy details stitched row by row.',
    }
];

export const products: Product[] = [
    {
        id: 'product-1',
        name: 'Sunflower Bouquet',
        description: 'A vibrant bouquet of sunflowers, perfect for brightening any space.',
        slug: 'sunflower-bouquet',
        price: 29.99,
        imageUrl: '/images/hero/1.webp',
        badge: 'New',
        categoryId: 'category-2',
        isFeatured: true,
        status: 'available',
        details: {
            dimensions: 'Height: 12 inches, Width: 8 inches',
            materials: 'Fresh sunflowers, floral foam, and a decorative vase',
            careInstructions: 'Keep in a cool place and change water every 2 days'
        },
        designStory: 'This sunflower bouquet was inspired by the warmth and positivity of summer. Each flower is carefully selected and arranged to create a cheerful display that brings joy to any room.'
    },
    {
        id: 'product-2',
        name: 'Handcrafted Wooden Bowl',
        description: 'A beautifully handcrafted wooden bowl made from sustainable materials.',
        slug: 'handcrafted-wooden-bowl',
        price: 49.99,
        imageUrl: '/images/hero/2.webp',
        categoryId: 'category-3',
        isFeatured: true,
        status: 'available',
        details: {
            dimensions: 'Diameter: 10 inches, Height: 4 inches',
            materials: 'Sustainably sourced hardwood',
            careInstructions: 'Wipe clean with a damp cloth and avoid direct sunlight'
        },
        designStory: 'This wooden bowl is a testament to the craftsmanship of our artisans. Each piece is hand-carved and finished to highlight the natural beauty of the wood, making it a unique addition to any home.'
    },
    {
        id: 'product-3',
        name: 'Checkered Tulip Mug Rug',
        description: 'A charming mug rug featuring a checkered tulip design, perfect for your morning coffee.',
        slug: 'checkered-tulip-mug-rug',
        price: 19.99,
        imageUrl: '/images/hero/3.webp',
        badge: 'Limited Edition',
        categoryId: 'category-1',
        isFeatured: true,
        status: 'available',
        details: {
            dimensions: 'Diameter: 12 inches, Height: 6 inches',
            materials: 'High-quality cotton and polyester',
            careInstructions: 'Machine washable, tumble dry low heat'
        },
        designStory: 'This checkered tulip mug rug is designed to add a touch of whimsy to your kitchen or living space. The vibrant colors and charming pattern make it a delightful conversation starter.'
    },
    {
        id: 'product-4',
        name: 'Botanical Wall Art',
        description: 'A stunning piece of wall art featuring hand-painted botanical illustrations.',
        slug: 'botanical-wall-art',
        price: 79.99,
        imageUrl: '/images/hero/4.webp',
        badge: 'Bestseller',
        categoryId: 'category-2',
        isFeatured: true,
        status: 'available',
        details: {
            dimensions: 'Height: 24 inches, Width: 18 inches',
            materials: 'Canvas, acrylic paints, and protective varnish',
            careInstructions: 'Dust with a soft cloth and avoid direct sunlight'
        },
        designStory: 'This botanical wall art piece captures the beauty of nature through intricate hand-painted illustrations. Each stroke is carefully applied to create a lifelike representation of flora, making it a perfect addition to any home decor.'
    },
    {
        id: 'product-5',
        name: 'Checkered Tulip Mug Rug',
        description: 'A charming mug rug featuring a checkered tulip design, perfect for your morning coffee.',
        slug: 'checkered-tulip-mug-rug-2',
        price: 19.99,
        imageUrl: '/images/hero/5.webp',
        badge: 'Limited Edition',
        categoryId: 'category-1',
        isFeatured: true,
        status: 'available',
        details: {
            dimensions: 'Diameter: 12 inches, Height: 6 inches',
            materials: 'High-quality cotton and polyester',
            careInstructions: 'Machine washable, tumble dry low heat'
        },
        designStory: 'This checkered tulip mug rug is designed to add a touch of whimsy to your kitchen or living space. The vibrant colors and charming pattern make it a delightful conversation starter.'
    },
    {
        id: 'product-6',
        name: 'Checkered Tulip Mug Rug',
        description: 'A charming mug rug featuring a checkered tulip design, perfect for your morning coffee.',
        slug: 'checkered-tulip-mug-rug-3',
        price: 19.99,
        imageUrl: '/images/hero/6.webp',
        badge: 'Limited Edition',
        categoryId: 'category-1',
        isFeatured: true,
        status: 'available',
        details: {
            dimensions: 'Diameter: 12 inches, Height: 6 inches',
            materials: 'High-quality cotton and polyester',
            careInstructions: 'Machine washable, tumble dry low heat'
        },
        designStory: 'This checkered tulip mug rug is designed to add a touch of whimsy to your kitchen or living space. The vibrant colors and charming pattern make it a delightful conversation starter.'
    },
    {
        id: 'product-7',
        name: 'Checkered Tulip Mug Rug',
        description: 'A charming mug rug featuring a checkered tulip design, perfect for your morning coffee.',
        slug: 'checkered-tulip-mug-rug-4',
        price: 19.99,
        imageUrl: '/images/hero/7.webp',
        badge: 'Limited Edition',
        categoryId: 'category-1',
        isFeatured: true,
        status: 'available',
        details: {
            dimensions: 'Diameter: 12 inches, Height: 6 inches',
            materials: 'High-quality cotton and polyester',
            careInstructions: 'Machine washable, tumble dry low heat'
        },
        designStory: 'This checkered tulip mug rug is designed to add a touch of whimsy to your kitchen or living space. The vibrant colors and charming pattern make it a delightful conversation starter.'
    },
    {
        id: 'product-8',
        name: 'Checkered Tulip Mug Rug',
        description: 'A charming mug rug featuring a checkered tulip design, perfect for your morning coffee.',
        slug: 'checkered-tulip-mug-rug-5',
        price: 19.99,
        imageUrl: '/images/hero/8.webp',
        badge: 'Limited Edition',
        categoryId: 'category-1',
        isFeatured: true,
        status: 'available',
        details: {
            dimensions: 'Diameter: 12 inches, Height: 6 inches',
            materials: 'High-quality cotton and polyester',
            careInstructions: 'Machine washable, tumble dry low heat'
        },
        designStory: 'This checkered tulip mug rug is designed to add a touch of whimsy to your kitchen or living space. The vibrant colors and charming pattern make it a delightful conversation starter.'
    }


]

