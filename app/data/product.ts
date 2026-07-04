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
        status: 'available'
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
        status: 'available'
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
        status: 'available'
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
        status: 'available'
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
        status: 'available'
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
        status: 'available'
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
        status: 'available'
    }


]

