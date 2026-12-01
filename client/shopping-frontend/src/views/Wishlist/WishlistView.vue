<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { SHOPNOW_PRODUCTS, type ProductItem } from '../../data/products';

const router = useRouter();
const toastMessage = ref('');

const wishlistIds = ref<string[]>(
    JSON.parse(
        localStorage.getItem('shopnow_wishlist') ||
        '["playstation-5-slim", "studio-anc-headphones", "xbox-wireless-controller"]'
    )
);

const cartCount = ref<number>(
    JSON.parse(
        localStorage.getItem('shopnow_cart') ||
        '[{"id":"playstation-5-slim","qty":1},{"id":"xbox-wireless-controller","qty":1}]'
    ).reduce((sum: number, item: { qty: number }) => sum + item.qty, 0)
);

const likedProducts = computed<ProductItem[]>(() =>
    SHOPNOW_PRODUCTS.filter((p) => wishlistIds.value.includes(p.id))
);

const recommendedProducts = computed<ProductItem[]>(() => {
    const nonLiked = SHOPNOW_PRODUCTS.filter((p) => !wishlistIds.value.includes(p.id));
    return (nonLiked.length >= 4 ? nonLiked : SHOPNOW_PRODUCTS).slice(0, 4);
});

const formatCurrency = (val: number) => `₱${val.toLocaleString('en-PH')}`;

const showToast = (msg: string) => {
    toastMessage.value = msg;
    setTimeout(() => {
        if (toastMessage.value === msg) toastMessage.value = '';
    }, 2600);
};

const openProductDetail = (product: ProductItem) => {
    localStorage.setItem('shopnow_selected_product', JSON.stringify(product));
    router.push({ path: '/product-detail', query: { id: product.id } });
};

const removeFromWishlist = (product: ProductItem) => {
    wishlistIds.value = wishlistIds.value.filter((id) => id !== product.id);
    localStorage.setItem('shopnow_wishlist', JSON.stringify(wishlistIds.value));
    showToast(`Removed ${product.name} from wishlist`);
};

const addToCart = (product: ProductItem, silent = false) => {
    const existingCart: { id: string; qty: number; edition?: string }[] = JSON.parse(
        localStorage.getItem('shopnow_cart') || '[]'
    );
    const found = existingCart.find((item) => item.id === product.id);
    if (found) {
        found.qty += 1;
    } else {
        existingCart.push({
            id: product.id,
            qty: 1,
            edition: product.editions[0],
        });
    }
    localStorage.setItem('shopnow_cart', JSON.stringify(existingCart));
    cartCount.value = existingCart.reduce((sum, item) => sum + item.qty, 0);

    if (!silent) {
        showToast(`Added ${product.name} to cart`);
    }
};

const moveAllToBag = () => {
    if (likedProducts.value.length === 0) return;
    likedProducts.value.forEach((product) => addToCart(product, true));
    showToast(`Moved ${likedProducts.value.length} items to your shopping cart`);
    router.push('/cart');
};
</script>

<template>
    <div class="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
        <!-- Toast Feedback -->
        <div v-if="toastMessage" role="status"
            class="fixed bottom-5 right-5 z-50 rounded-md bg-light-inverse-surface text-light-inverse-on-surface px-4 py-3 shadow-lg border border-dark-outline-variant text-label-lg flex items-center gap-2">
            <span class="material-symbols-outlined text-[18px] text-light-inverse-primary">check_circle</span>
            <span>{{ toastMessage }}</span>
        </div>

        <!-- Announcement Bar -->
        <div class="bg-light-inverse-surface text-light-inverse-on-surface py-2 px-4 sm:px-page-margin">
            <div class="max-w-[1280px] mx-auto flex items-center justify-center gap-gutter-sm text-center">
                <span class="text-label-md text-light-inverse-on-surface">
                    Flash Sale: Up to 35% off electronics &amp; home essentials — Free express delivery over ₱2,500
                </span>
                <router-link to="/home#flash-sales"
                    class="font-label text-label-md text-light-inverse-primary underline underline-offset-4 whitespace-nowrap">
                    Shop Now
                </router-link>
            </div>
        </div>

        <!-- Shared Header -->
        <header class="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
            <div
                class="max-w-[1280px] mx-auto px-4 sm:px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
                <router-link to="/home" class="flex items-center gap-gutter-xs shrink-0">
                    <span class="w-2.5 h-2.5 rounded-full bg-light-primary inline-block" aria-hidden="true"></span>
                    <span class="font-display text-title-lg font-extrabold text-light-on-surface tracking-tight">
                        ShopNow
                    </span>
                </router-link>

                <nav aria-label="Primary" class="hidden md:flex items-center gap-gutter-xl">
                    <router-link to="/home"
                        class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap">
                        Home
                    </router-link>
                    <router-link to="/contact"
                        class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap">
                        Contact
                    </router-link>
                    <router-link to="/about"
                        class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap">
                        About
                    </router-link>
                    <router-link to="/auth/sign-up"
                        class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap">
                        Sign Up
                    </router-link>
                    <router-link to="/auth/login"
                        class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap">
                        Login
                    </router-link>
                </nav>

                <div class="flex items-center gap-gutter-md">
                    <div class="relative hidden sm:flex items-center">
                        <input type="search" placeholder="What are you looking for?" aria-label="Search products"
                            class="w-56 lg:w-64 pl-3.5 pr-9 py-2 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none" />
                        <span
                            class="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3 pointer-events-none"
                            aria-hidden="true">
                            search
                        </span>
                    </div>

                    <router-link to="/wishlist" :aria-label="`Wishlist (${likedProducts.length} items)`"
                        class="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-primary transition-colors">
                        <span class="material-symbols-outlined text-[22px]" style="font-variation-settings:'FILL' 1;">
                            favorite
                        </span>
                        <span aria-hidden="true"
                            class="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary text-label-sm tabular-nums">
                            {{ likedProducts.length }}
                        </span>
                    </router-link>

                    <router-link to="/cart" :aria-label="`Shopping cart (${cartCount} items)`"
                        class="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-light-surface-container-low text-light-on-surface transition-colors">
                        <span class="material-symbols-outlined text-[22px]">shopping_cart</span>
                        <span aria-hidden="true"
                            class="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary text-label-sm tabular-nums">
                            {{ cartCount }}
                        </span>
                    </router-link>
                </div>
            </div>
        </header>

        <!-- Main Content -->
        <main class="flex-1">
            <div class="max-w-[1280px] mx-auto px-4 sm:px-page-margin py-gutter-xl flex flex-col gap-section">
                <!-- Wishlist Header & Liked Products -->
                <section class="flex flex-col gap-gutter-lg">
                    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
                        <div class="flex items-baseline gap-gutter-sm">
                            <h1 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                                Wishlist
                            </h1>
                            <span class="text-title-md text-light-on-surface-variant tabular-nums">
                                ({{ likedProducts.length }} liked products)
                            </span>
                        </div>

                        <button v-if="likedProducts.length > 0" type="button" @click="moveAllToBag"
                            class="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer">
                            Move All to Bag
                        </button>
                    </div>

                    <!-- Empty State -->
                    <div v-if="likedProducts.length === 0"
                        class="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-12 text-center flex flex-col items-center gap-gutter-md">
                        <span class="material-symbols-outlined text-[40px] text-light-outline">favorite_border</span>
                        <h2 class="font-title text-title-lg text-light-on-surface">Your wishlist is empty</h2>
                        <p class="text-body-md text-light-on-surface-variant max-w-md">
                            Save your favorite electronics, gaming gear, and home essentials here for quick checkout
                            later.
                        </p>
                        <router-link to="/home"
                            class="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors">
                            Explore Products
                        </router-link>
                    </div>

                    <!-- Liked Products Grid -->
                    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                        <article v-for="product in likedProducts" :key="product.id"
                            class="rounded-md bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col justify-between h-full">
                            <div class="relative bg-light-surface-container-low aspect-[4/3] overflow-hidden">
                                <span v-if="product.discountBadge"
                                    class="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">
                                    {{ product.discountBadge }}
                                </span>
                                <button type="button" :aria-label="`Remove ${product.name} from wishlist`"
                                    @click="removeFromWishlist(product)"
                                    class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-light-surface border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer">
                                    <span class="material-symbols-outlined text-[18px]">delete</span>
                                </button>
                                <button type="button" @click="openProductDetail(product)"
                                    class="block w-full h-full p-0 border-0 bg-transparent cursor-pointer">
                                    <img :src="product.image" :alt="product.name"
                                        class="w-full h-full object-cover hover:scale-105 transition-transform duration-200" />
                                </button>
                            </div>

                            <div class="p-4 flex flex-col gap-gutter-sm flex-1 justify-between">
                                <div class="flex flex-col gap-gutter-xs">
                                    <button type="button" @click="openProductDetail(product)"
                                        class="text-left font-title text-title-md text-light-on-surface hover:text-light-primary bg-transparent border-0 p-0 cursor-pointer">
                                        {{ product.name }}
                                    </button>
                                    <div class="flex items-center gap-gutter-sm tabular-nums">
                                        <span class="font-label text-label-lg text-light-primary">
                                            {{ formatCurrency(product.price) }}
                                        </span>
                                        <span class="text-body-md text-light-on-surface-variant line-through">
                                            {{ formatCurrency(product.prevPrice) }}
                                        </span>
                                    </div>
                                </div>

                                <button type="button" @click="addToCart(product)"
                                    class="w-full py-2.5 px-4 rounded bg-light-secondary text-light-on-secondary text-center font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer">
                                    Add to Cart
                                </button>
                            </div>
                        </article>
                    </div>
                </section>

                <!-- Just For You -->
                <section class="pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-lg">
                    <div class="flex items-center justify-between gap-gutter-md">
                        <div class="flex items-center gap-gutter-sm">
                            <span class="w-4 h-8 rounded-sm bg-light-primary-container inline-block"
                                aria-hidden="true"></span>
                            <h2 class="font-headline text-headline-md text-light-on-surface">Just For You</h2>
                        </div>
                        <router-link to="/home"
                            class="px-4 py-2 rounded border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors">
                            See All
                        </router-link>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
                        <article v-for="item in recommendedProducts" :key="`rec-${item.id}`"
                            @click="openProductDetail(item)"
                            class="group rounded-md bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col cursor-pointer hover:border-light-outline transition-colors">
                            <div class="bg-light-surface-container-low aspect-[4/3] overflow-hidden">
                                <img :src="item.image" :alt="item.name"
                                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" />
                            </div>
                            <div class="p-4 flex flex-col gap-gutter-xs">
                                <h3
                                    class="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                                    {{ item.name }}
                                </h3>
                                <span class="font-label text-label-lg text-light-primary tabular-nums">
                                    {{ formatCurrency(item.price) }}
                                </span>
                            </div>
                        </article>
                    </div>
                </section>
            </div>
        </main>

        <!-- Shared Dark Footer -->
        <footer class="bg-light-inverse-surface text-light-inverse-on-surface mt-auto">
            <div
                class="max-w-[1280px] mx-auto px-4 sm:px-page-margin py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-xl">
                <div class="flex flex-col gap-gutter-md">
                    <span
                        class="font-display text-title-lg font-extrabold text-light-inverse-on-surface">Exclusive</span>
                    <p class="font-title text-title-md text-light-inverse-on-surface">Subscribe</p>
                    <p class="text-body-md text-light-inverse-on-surface/75">Get 10% off your first order</p>
                    <form @submit.prevent class="flex items-center border border-light-outline rounded overflow-hidden">
                        <input type="email" placeholder="Enter your email" aria-label="Newsletter email"
                            class="w-full bg-transparent px-3 py-2 text-body-md text-light-inverse-on-surface placeholder:text-light-outline focus:ring-2 focus:ring-light-inverse-primary border-0 focus:outline-none" />
                        <button type="submit" aria-label="Subscribe"
                            class="px-3 py-2 text-light-inverse-on-surface hover:text-light-inverse-primary">
                            <span class="material-symbols-outlined text-[18px]">send</span>
                        </button>
                    </form>
                </div>

                <div class="flex flex-col gap-gutter-sm">
                    <h3 class="font-title text-title-md text-light-inverse-on-surface">Support</h3>
                    <p class="text-body-md text-light-inverse-on-surface/75">142 Ayala Ave, Makati, Metro Manila</p>
                    <p class="text-body-md text-light-inverse-on-surface/75">support@shopnow.ph</p>
                    <p class="text-body-md text-light-inverse-on-surface/75 tabular-nums">+63 2 8812 4900</p>
                </div>

                <div class="flex flex-col gap-gutter-sm">
                    <h3 class="font-title text-title-md text-light-inverse-on-surface">Account</h3>
                    <router-link to="/auth/login"
                        class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
                        My Account
                    </router-link>
                    <router-link to="/auth/login"
                        class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
                        Login / Register
                    </router-link>
                    <router-link to="/cart"
                        class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
                        Cart
                    </router-link>
                    <router-link to="/wishlist"
                        class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
                        Wishlist
                    </router-link>
                    <router-link to="/home"
                        class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
                        Shop
                    </router-link>
                </div>

                <div class="flex flex-col gap-gutter-sm">
                    <h3 class="font-title text-title-md text-light-inverse-on-surface">Quick Link</h3>
                    <a href="#privacy"
                        class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">Privacy
                        Policy</a>
                    <a href="#terms"
                        class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">Terms
                        Of Use</a>
                    <a href="#faq"
                        class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">FAQ</a>
                    <router-link to="/contact"
                        class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
                        Contact
                    </router-link>
                </div>

                <div class="flex flex-col gap-gutter-sm">
                    <h3 class="font-title text-title-md text-light-inverse-on-surface">Download App</h3>
                    <p class="text-label-sm text-light-inverse-on-surface/70">Save ₱150 with App New User Only</p>
                    <div class="flex flex-col gap-gutter-xs pt-1">
                        <a href="#app-store"
                            class="inline-flex items-center gap-gutter-sm px-3 py-2 rounded border border-light-outline text-light-inverse-on-surface hover:border-light-inverse-on-surface transition-colors">
                            <span class="material-symbols-outlined text-[20px]">phone_iphone</span>
                            <span class="font-label text-label-md">App Store</span>
                        </a>
                        <a href="#google-play"
                            class="inline-flex items-center gap-gutter-sm px-3 py-2 rounded border border-light-outline text-light-inverse-on-surface hover:border-light-inverse-on-surface transition-colors">
                            <span class="material-symbols-outlined text-[20px]">shop</span>
                            <span class="font-label text-label-md">Google Play</span>
                        </a>
                    </div>
                </div>
            </div>

            <div class="border-t border-dark-outline-variant py-4 px-4 sm:px-page-margin text-center">
                <p class="text-label-sm text-light-inverse-on-surface/60">© 2026 ShopNow Commerce. All rights reserved.
                </p>
            </div>
        </footer>
    </div>
</template>
