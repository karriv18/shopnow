export interface ProductItem {
    id: string;
    sku: string;
    name: string;
    category: string;
    price: number;
    prevPrice: number;
    discountBadge?: string;
    rating: number;
    reviewsCount: number;
    image: string;
    gallery: string[];
    description: string;
    editions: string[];
    warranty: string;
    isFlashSale?: boolean;
    isBestSelling?: boolean;
}

export const SHOPNOW_PRODUCTS: ProductItem[] = [
    {
        id: 'kingdom-velvet-chair',
        sku: 'SN-CHR-KNG-01',
        name: 'Kingdom Velvet Chair',
        category: 'Home & Lifestyle',
        price: 1200,
        prevPrice: 2000,
        discountBadge: '-40%',
        rating: 4.5,
        reviewsCount: 100,
        image:
            'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        ],
        description:
            'Ergonomic modern accent chair upholstered in stain-resistant brushed velvet with solid oak legs—built for home offices and lounge corners.',
        editions: ['Emerald Velvet', 'Charcoal Gray'],
        warranty: '1-Year Structural Frame Warranty',
        isFlashSale: true,
        isBestSelling: true,
    },
    {
        id: 'playstation-5-slim',
        sku: 'SN-PS5-SLIM-1TB',
        name: 'PlayStation 5 Slim (1TB)',
        category: 'Gaming',
        price: 29000,
        prevPrice: 40000,
        discountBadge: '-28%',
        rating: 5.0,
        reviewsCount: 20,
        image:
            'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=900&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1622297845775-5ff3fef71d13?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=900&q=80',
        ],
        description:
            'Experience ultra-high-speed SSD loading, 4K ray-traced gaming up to 120fps, and haptic feedback with the included DualSense Wireless Controller in a slimmer chassis.',
        editions: ['Disc Edition (1TB)', 'Digital Edition (1TB)'],
        warranty: 'Official 1-Year Sony Philippines Warranty',
        isFlashSale: true,
        isBestSelling: true,
    },
    {
        id: 'yamaha-rydeen-drums',
        sku: 'SN-DRM-YMH-05',
        name: 'Yamaha Rydeen Drum Kit',
        category: 'Electronics',
        price: 12200,
        prevPrice: 18000,
        discountBadge: '-32%',
        rating: 4.0,
        reviewsCount: 30,
        image:
            'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=900&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1543443258-92b04ad5ec6b?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=900&q=80',
        ],
        description:
            'Complete 5-piece acoustic drum shell pack featuring 6-ply poplar shells, genuine Yamaha tom clamps, and studio-ready hardware.',
        editions: ['5-Piece Standard', '5-Piece + Cymbal Pack'],
        warranty: '1-Year Authorized Music Distributor Warranty',
        isFlashSale: true,
    },
    {
        id: 'xbox-wireless-controller',
        sku: 'SN-XBX-CTRL-CB',
        name: 'Xbox Wireless Controller',
        category: 'Gaming',
        price: 2450,
        prevPrice: 2890,
        discountBadge: '-15%',
        rating: 4.5,
        reviewsCount: 40,
        image:
            'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=900&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=900&q=80',
        ],
        description:
            'Sculpted surfaces and refined geometry for enhanced comfort during gameplay with textured grip, hybrid D-pad, and seamless PC/console Bluetooth pairing.',
        editions: ['Carbon Black', 'Robot White'],
        warranty: '1-Year Hardware Replacement Warranty',
        isFlashSale: true,
    },
    {
        id: 'studio-anc-headphones',
        sku: 'SN-AUD-ANC-90',
        name: 'Studio ANC Headphones',
        category: 'Headphones',
        price: 4850,
        prevPrice: 6200,
        rating: 4.9,
        reviewsCount: 88,
        image:
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80',
        ],
        description:
            'Adaptive hybrid active noise cancellation with 40mm custom acoustic drivers, multipoint Bluetooth 5.3, and 45-hour battery life.',
        editions: ['Matte Obsidian', 'Silver Frost'],
        warranty: '1-Year Audio Care Warranty',
        isBestSelling: true,
    },
    {
        id: 'titanium-smartwatch-pro',
        sku: 'SN-WCH-TI-45',
        name: 'Titanium SmartWatch Pro',
        category: 'SmartWatch',
        price: 8490,
        prevPrice: 10990,
        rating: 4.8,
        reviewsCount: 64,
        image:
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80',
        ],
        description:
            'Aerospace-grade titanium bezel with sapphire crystal display, dual-frequency GPS, 10ATM water resistance, and 14-day battery endurance.',
        editions: ['45mm Titanium', '49mm Ultra'],
        warranty: '1-Year Official Device Warranty',
        isBestSelling: true,
    },
];