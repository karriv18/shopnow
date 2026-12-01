<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { SHOPNOW_PRODUCTS, type ProductItem } from '../../data/products';

const router = useRouter();

const searchQuery = ref('');
const selectedCategory = ref<string>('All');
const activeSlide = ref(0);
const toastMessage = ref('');

const wishlistIds = ref<string[]>(
  JSON.parse(localStorage.getItem('shopnow_wishlist') || '["playstation-5-slim", "xbox-wireless-controller"]')
);
const cartCount = ref<number>(
  JSON.parse(localStorage.getItem('shopnow_cart') || '[{"id":"playstation-5-slim","qty":1},{"id":"xbox-wireless-controller","qty":1}]').reduce(
    (sum: number, item: { qty: number }) => sum + item.qty,
    0
  )
);

const sidebarCategories = [
  "Women's Fashion",
  "Men's Fashion",
  'Electronics',
  'Home & Lifestyle',
  'Medicine & Wellness',
  'Sports & Outdoor',
  "Baby's & Toys",
  'Groceries & Pets',
  'Health & Beauty',
];

const categoryTiles = [
  { name: 'Phones', icon: 'smartphone' },
  { name: 'Computers', icon: 'laptop_mac' },
  { name: 'SmartWatch', icon: 'watch' },
  { name: 'Camera', icon: 'photo_camera' },
  { name: 'Headphones', icon: 'headphones' },
  { name: 'Gaming', icon: 'sports_esports' },
];

const heroSlides = [
  {
    badge: 'New Arrival',
    eyebrow: 'Next-Gen Gaming Drop',
    title: 'Up to 28% Off Console & Audio Gear',
    subtitle:
      'Upgrade your setup with verified hardware, studio acoustics, and same-day Metro Manila dispatch.',
    image:
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1400&q=80',
    alt: 'Gaming setup with wireless controller and studio headset',
    productId: 'playstation-5-slim',
  },
  {
    badge: 'Flash Deal',
    eyebrow: 'Studio Sound Series',
    title: 'Flagship ANC Headphones & Wearables',
    subtitle:
      'Crystal-clear wireless audio and titanium smartwatches engineered for all-day performance.',
    image:
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1400&q=80',
    alt: 'Studio wireless headphones on minimalist dark background',
    productId: 'studio-anc-headphones',
  },
  {
    badge: 'Home Picks',
    eyebrow: 'Modern Workspace',
    title: '40% Off Ergonomic Seating & Decor',
    subtitle:
      'Curated comfort pieces crafted for remote setups and modern living spaces.',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80',
    alt: 'Modern velvet lounge chair in minimalist interior',
    productId: 'kingdom-velvet-chair',
  },
];

const flashSaleProducts = computed(() => {
  return SHOPNOW_PRODUCTS.filter((p) => {
    const matchesFlash = p.isFlashSale;
    const matchesSearch =
      !searchQuery.value.trim() ||
      p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.value.toLowerCase());
    return matchesFlash && matchesSearch;
  });
});

const bestSellingProducts = computed(() => {
  return SHOPNOW_PRODUCTS.filter((p) => {
    const matchesBest = p.isBestSelling;
    const matchesCategory =
      selectedCategory.value === 'All' ||
      p.category.toLowerCase() === selectedCategory.value.toLowerCase();
    const matchesSearch =
      !searchQuery.value.trim() ||
      p.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    return matchesBest && matchesCategory && matchesSearch;
  });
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

const toggleWishlist = (product: ProductItem) => {
  if (wishlistIds.value.includes(product.id)) {
    wishlistIds.value = wishlistIds.value.filter((id) => id !== product.id);
    showToast(`Removed ${product.name} from wishlist`);
  } else {
    wishlistIds.value.push(product.id);
    showToast(`Saved ${product.name} to wishlist`);
  }
  localStorage.setItem('shopnow_wishlist', JSON.stringify(wishlistIds.value));
};

const addToCart = (product: ProductItem) => {
  const existingCart: { id: string; qty: number; edition?: string }[] = JSON.parse(
    localStorage.getItem('shopnow_cart') || '[]'
  );
  const found = existingCart.find((item) => item.id === product.id);
  if (found) {
    found.qty += 1;
  } else {
    existingCart.push({ id: product.id, qty: 1, edition: product.editions[0] });
  }
  localStorage.setItem('shopnow_cart', JSON.stringify(existingCart));
  cartCount.value = existingCart.reduce((sum, item) => sum + item.qty, 0);
  showToast(`Added ${product.name} to cart`);
};
</script>

<template>
  <div class="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
    <!-- Toast Feedback -->
    <div
      v-if="toastMessage"
      role="status"
      class="fixed bottom-5 right-5 z-50 rounded-md bg-light-inverse-surface text-light-inverse-on-surface px-4 py-3 shadow-lg border border-dark-outline-variant text-label-lg flex items-center gap-2"
    >
      <span class="material-symbols-outlined text-[18px] text-light-inverse-primary">check_circle</span>
      <span>{{ toastMessage }}</span>
    </div>

    <!-- Announcement Bar -->
    <div class="bg-light-inverse-surface text-light-inverse-on-surface py-2 px-4 sm:px-page-margin">
      <div class="max-w-[1280px] mx-auto flex items-center justify-center gap-gutter-sm text-center">
        <span class="text-label-md text-light-inverse-on-surface">
          Flash Sale: Up to 35% off electronics &amp; home essentials — Free express delivery over ₱2,500
        </span>
        <a
          href="#flash-sales"
          class="font-label text-label-md text-light-inverse-primary underline underline-offset-4 whitespace-nowrap"
        >
          Shop Now
        </a>
      </div>
    </div>

    <!-- Shared Header -->
    <header class="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
        <router-link to="/home" class="flex items-center gap-gutter-xs shrink-0">
          <span class="w-2.5 h-2.5 rounded-full bg-light-primary inline-block" aria-hidden="true"></span>
          <span class="font-display text-title-lg font-extrabold text-light-on-surface tracking-tight">
            ShopNow
          </span>
        </router-link>

        <nav aria-label="Primary" class="hidden md:flex items-center gap-gutter-xl">
          <router-link
            to="/home"
            class="font-label text-label-lg text-light-on-surface border-b-2 border-light-primary py-1 whitespace-nowrap"
          >
            Home
          </router-link>
          <router-link
            to="/contact"
            class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap"
          >
            Contact
          </router-link>
          <router-link
            to="/about"
            class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap"
          >
            About
          </router-link>
          <router-link
            to="/auth/sign-up"
            class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap"
          >
            Sign Up
          </router-link>
          <router-link
            to="/auth/login"
            class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap"
          >
            Login
          </router-link>
        </nav>

        <div class="flex items-center gap-gutter-md">
          <div class="relative hidden sm:flex items-center">
            <input
              v-model="searchQuery"
              type="search"
              placeholder="What are you looking for?"
              aria-label="Search products"
              class="w-56 lg:w-64 pl-3.5 pr-9 py-2 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
            <span
              class="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
          </div>

          <router-link
            to="/wishlist"
            :aria-label="`Wishlist (${wishlistIds.length} items)`"
            class="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-light-surface-container-low text-light-on-surface transition-colors"
          >
            <span class="material-symbols-outlined text-[22px]">favorite</span>
            <span
              aria-hidden="true"
              class="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary text-label-sm tabular-nums"
            >
              {{ wishlistIds.length }}
            </span>
          </router-link>

          <router-link
            to="/cart"
            :aria-label="`Shopping cart (${cartCount} items)`"
            class="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-light-surface-container-low text-light-on-surface transition-colors"
          >
            <span class="material-symbols-outlined text-[22px]">shopping_cart</span>
            <span
              aria-hidden="true"
              class="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary text-label-sm tabular-nums"
            >
              {{ cartCount }}
            </span>
          </router-link>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-page-margin py-gutter-xl flex flex-col gap-section">
        <!-- Hero & Category Sidebar -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <aside
            aria-label="Categories"
            class="lg:col-span-3 lg:border-r lg:border-light-outline-variant lg:pr-gutter-lg flex flex-col justify-between"
          >
            <ul class="flex flex-col gap-gutter-xs">
              <li v-for="(cat, idx) in sidebarCategories" :key="cat">
                <a
                  href="#categories"
                  @click="selectedCategory = 'All'"
                  class="flex items-center justify-between py-2 px-2.5 rounded text-body-md text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                >
                  <span>{{ cat }}</span>
                  <span
                    v-if="idx < 3"
                    class="material-symbols-outlined text-[18px] text-light-outline"
                  >
                    chevron_right
                  </span>
                </a>
              </li>
            </ul>
          </aside>

          <div class="lg:col-span-9 relative rounded-lg overflow-hidden bg-light-inverse-surface min-h-[340px] flex items-center">
            <img
              :src="heroSlides[activeSlide].image"
              :alt="heroSlides[activeSlide].alt"
              class="absolute inset-0 w-full h-full object-cover opacity-85 transition-opacity duration-300"
            />
            <div
              class="absolute inset-0 bg-gradient-to-r from-light-inverse-surface via-light-inverse-surface/75 to-transparent"
              aria-hidden="true"
            ></div>
            <div class="relative z-10 p-8 md:p-12 max-w-lg flex flex-col gap-gutter-md">
              <div class="flex items-center gap-gutter-sm">
                <span class="px-2.5 py-1 rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-md">
                  {{ heroSlides[activeSlide].badge }}
                </span>
                <span class="text-body-md text-light-inverse-on-surface/80">
                  {{ heroSlides[activeSlide].eyebrow }}
                </span>
              </div>
              <h1 class="font-display text-display-lg-mobile md:text-display-lg text-light-inverse-on-surface text-balance">
                {{ heroSlides[activeSlide].title }}
              </h1>
              <p class="text-body-lg text-light-inverse-on-surface/85 text-pretty">
                {{ heroSlides[activeSlide].subtitle }}
              </p>
              <div class="flex items-center gap-gutter-md pt-2">
                <router-link
                  :to="{ path: '/product-detail', query: { id: heroSlides[activeSlide].productId } }"
                  class="inline-flex items-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
                >
                  <span>Shop Featured Drop</span>
                  <span class="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                </router-link>
              </div>
            </div>

            <!-- Interactive Carousel Dots -->
            <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-gutter-sm z-10">
              <button
                v-for="(slide, idx) in heroSlides"
                :key="slide.title"
                type="button"
                :aria-label="`Slide ${idx + 1}`"
                @click="activeSlide = idx"
                :class="[
                  'rounded-full transition-all cursor-pointer',
                  activeSlide === idx
                    ? 'w-2.5 h-2.5 bg-light-primary-container ring-2 ring-light-inverse-on-surface'
                    : 'w-2 h-2 bg-light-inverse-on-surface/40 hover:bg-light-inverse-on-surface/70',
                ]"
              ></button>
            </div>
          </div>
        </section>

        <!-- Today's Flash Sales -->
        <section id="flash-sales" class="flex flex-col gap-gutter-lg">
          <div class="flex flex-wrap items-end justify-between gap-gutter-md">
            <div class="flex flex-col gap-gutter-sm">
              <div class="flex items-center gap-gutter-sm">
                <span class="w-4 h-8 rounded-sm bg-light-primary-container inline-block" aria-hidden="true"></span>
                <span class="font-label text-label-lg text-light-primary">Today's</span>
              </div>
              <div class="flex flex-wrap items-center gap-gutter-xl">
                <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  Flash Sales
                </h2>
                <div class="flex items-center gap-gutter-md tabular-nums">
                  <div class="flex flex-col">
                    <span class="font-label text-label-sm text-light-on-surface-variant">Days</span>
                    <span class="font-headline text-headline-md text-light-on-surface">03</span>
                  </div>
                  <span class="font-headline text-headline-md text-light-primary">:</span>
                  <div class="flex flex-col">
                    <span class="font-label text-label-sm text-light-on-surface-variant">Hours</span>
                    <span class="font-headline text-headline-md text-light-on-surface">23</span>
                  </div>
                  <span class="font-headline text-headline-md text-light-primary">:</span>
                  <div class="flex flex-col">
                    <span class="font-label text-label-sm text-light-on-surface-variant">Minutes</span>
                    <span class="font-headline text-headline-md text-light-on-surface">19</span>
                  </div>
                  <span class="font-headline text-headline-md text-light-primary">:</span>
                  <div class="flex flex-col">
                    <span class="font-label text-label-sm text-light-on-surface-variant">Seconds</span>
                    <span class="font-headline text-headline-md text-light-on-surface">56</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-gutter-sm">
              <button
                type="button"
                aria-label="Previous flash sale items"
                @click="activeSlide = (activeSlide - 1 + heroSlides.length) % heroSlides.length"
                class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <span class="material-symbols-outlined text-[20px]">arrow_back</span>
              </button>
              <button
                type="button"
                aria-label="Next flash sale items"
                @click="activeSlide = (activeSlide + 1) % heroSlides.length"
                class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <article
              v-for="product in flashSaleProducts"
              :key="product.id"
              class="group rounded-md bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col justify-between h-full hover:border-light-outline transition-colors"
            >
              <div class="relative bg-light-surface-container-low aspect-[4/3] overflow-hidden">
                <span
                  v-if="product.discountBadge"
                  class="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums"
                >
                  {{ product.discountBadge }}
                </span>
                <div class="absolute top-3 right-3 z-10 flex flex-col gap-gutter-xs">
                  <button
                    type="button"
                    :aria-label="`Save ${product.name} to wishlist`"
                    @click="toggleWishlist(product)"
                    :class="[
                      'w-8 h-8 rounded-full bg-light-surface border border-light-outline-variant flex items-center justify-center transition-colors cursor-pointer',
                      wishlistIds.includes(product.id)
                        ? 'text-light-primary'
                        : 'text-light-on-surface hover:text-light-primary',
                    ]"
                  >
                    <span
                      class="material-symbols-outlined text-[18px]"
                      :style="wishlistIds.includes(product.id) ? 'font-variation-settings:\'FILL\' 1;' : ''"
                    >
                      favorite
                    </span>
                  </button>
                  <button
                    type="button"
                    :aria-label="`Inspect ${product.name}`"
                    @click="openProductDetail(product)"
                    class="w-8 h-8 rounded-full bg-light-surface border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:text-light-primary transition-colors cursor-pointer"
                  >
                    <span class="material-symbols-outlined text-[18px]">visibility</span>
                  </button>
                </div>
                <button
                  type="button"
                  @click="openProductDetail(product)"
                  class="block w-full h-full p-0 border-0 bg-transparent cursor-pointer"
                >
                  <img
                    :src="product.image"
                    :alt="product.name"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </button>
              </div>

              <div class="p-4 flex flex-col gap-gutter-sm flex-1 justify-between">
                <div class="flex flex-col gap-gutter-xs">
                  <button
                    type="button"
                    @click="openProductDetail(product)"
                    class="text-left font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors bg-transparent border-0 p-0 cursor-pointer"
                  >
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
                  <div class="flex items-center gap-gutter-xs">
                    <div class="flex items-center text-star-gold" :aria-label="`${product.rating} out of 5 stars`">
                      <span
                        v-for="star in 5"
                        :key="star"
                        class="material-symbols-outlined text-[16px]"
                        :style="star <= Math.round(product.rating) ? 'font-variation-settings:\'FILL\' 1;' : ''"
                      >
                        star
                      </span>
                    </div>
                    <span class="text-label-sm text-light-on-surface-variant tabular-nums">
                      ({{ product.reviewsCount }})
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  @click="addToCart(product)"
                  class="w-full py-2.5 px-4 rounded bg-light-secondary text-light-on-secondary text-center font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          </div>
        </section>

        <!-- Browse By Category -->
        <section id="categories" class="pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-lg">
          <div class="flex flex-wrap items-end justify-between gap-gutter-md">
            <div class="flex flex-col gap-gutter-sm">
              <div class="flex items-center gap-gutter-sm">
                <span class="w-4 h-8 rounded-sm bg-light-primary-container inline-block" aria-hidden="true"></span>
                <span class="font-label text-label-lg text-light-primary">Categories</span>
              </div>
              <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Browse By Category
              </h2>
            </div>

            <button
              v-if="selectedCategory !== 'All'"
              type="button"
              @click="selectedCategory = 'All'"
              class="font-label text-label-lg text-light-primary hover:underline cursor-pointer"
            >
              Reset Filter ({{ selectedCategory }})
            </button>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md">
            <button
              v-for="cat in categoryTiles"
              :key="cat.name"
              type="button"
              @click="selectedCategory = selectedCategory === cat.name ? 'All' : cat.name"
              :class="[
                'p-6 rounded-md border flex flex-col items-center justify-center gap-gutter-sm transition-colors cursor-pointer',
                selectedCategory === cat.name
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary',
              ]"
            >
              <span class="material-symbols-outlined text-[32px]">{{ cat.icon }}</span>
              <h3 class="font-title text-title-md">{{ cat.name }}</h3>
            </button>
          </div>
        </section>

        <!-- Best Selling Products -->
        <section id="best-selling" class="pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-lg">
          <div class="flex flex-wrap items-end justify-between gap-gutter-md">
            <div class="flex flex-col gap-gutter-sm">
              <div class="flex items-center gap-gutter-sm">
                <span class="w-4 h-8 rounded-sm bg-light-primary-container inline-block" aria-hidden="true"></span>
                <span class="font-label text-label-lg text-light-primary">This Month</span>
              </div>
              <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Best Selling Products
              </h2>
            </div>

            <button
              type="button"
              @click="selectedCategory = 'All'"
              class="inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              View All
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <article
              v-for="product in bestSellingProducts"
              :key="`best-${product.id}`"
              class="group rounded-md bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col justify-between h-full hover:border-light-outline transition-colors"
            >
              <div class="relative bg-light-surface-container-low aspect-[4/3] overflow-hidden">
                <button
                  type="button"
                  @click="openProductDetail(product)"
                  class="block w-full h-full p-0 border-0 bg-transparent cursor-pointer"
                >
                  <img
                    :src="product.image"
                    :alt="product.name"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </button>
              </div>
              <div class="p-4 flex flex-col gap-gutter-xs">
                <button
                  type="button"
                  @click="openProductDetail(product)"
                  class="text-left font-title text-title-md text-light-on-surface hover:text-light-primary bg-transparent border-0 p-0 cursor-pointer"
                >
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
                <span class="text-label-sm text-light-on-surface-variant tabular-nums">
                  {{ product.rating.toFixed(1) }} ★ ({{ product.reviewsCount }} reviews)
                </span>
              </div>
            </article>
          </div>
        </section>

        <!-- Trust Promises -->
        <section class="py-gutter-lg border-t border-light-outline-variant grid grid-cols-1 md:grid-cols-3 gap-gutter-xl text-center">
          <div class="flex flex-col items-center gap-gutter-sm">
            <div class="w-14 h-14 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface">
              <span class="material-symbols-outlined text-[26px]">local_shipping</span>
            </div>
            <h3 class="font-title text-title-md text-light-on-surface">Free &amp; Fast Delivery</h3>
            <p class="text-body-md text-light-on-surface-variant">
              Free express shipping on all orders over ₱2,500
            </p>
          </div>
          <div class="flex flex-col items-center gap-gutter-sm">
            <div class="w-14 h-14 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface">
              <span class="material-symbols-outlined text-[26px]">support_agent</span>
            </div>
            <h3 class="font-title text-title-md text-light-on-surface">24/7 Customer Support</h3>
            <p class="text-body-md text-light-on-surface-variant">
              Friendly live chat &amp; phone help whenever you need
            </p>
          </div>
          <div class="flex flex-col items-center gap-gutter-sm">
            <div class="w-14 h-14 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface">
              <span class="material-symbols-outlined text-[26px]">verified_user</span>
            </div>
            <h3 class="font-title text-title-md text-light-on-surface">30-Day Money-Back</h3>
            <p class="text-body-md text-light-on-surface-variant">
              Hassle-free returns and verified warranty coverage
            </p>
          </div>
        </section>
      </div>
    </main>

    <!-- Shared Dark Footer -->
    <footer class="bg-light-inverse-surface text-light-inverse-on-surface mt-auto">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-page-margin py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-xl">
        <div class="flex flex-col gap-gutter-md">
          <span class="font-display text-title-lg font-extrabold text-light-inverse-on-surface">Exclusive</span>
          <p class="font-title text-title-md text-light-inverse-on-surface">Subscribe</p>
          <p class="text-body-md text-light-inverse-on-surface/75">Get 10% off your first order</p>
          <form @submit.prevent class="flex items-center border border-light-outline rounded overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Newsletter email"
              class="w-full bg-transparent px-3 py-2 text-body-md text-light-inverse-on-surface placeholder:text-light-outline focus:ring-2 focus:ring-light-inverse-primary border-0 focus:outline-none"
            />
            <button type="submit" aria-label="Subscribe" class="px-3 py-2 text-light-inverse-on-surface hover:text-light-inverse-primary">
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
          <router-link to="/auth/login" class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
            My Account
          </router-link>
          <router-link to="/auth/login" class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
            Login / Register
          </router-link>
          <router-link to="/cart" class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
            Cart
          </router-link>
          <router-link to="/wishlist" class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
            Wishlist
          </router-link>
          <router-link to="/home" class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
            Shop
          </router-link>
        </div>

        <div class="flex flex-col gap-gutter-sm">
          <h3 class="font-title text-title-md text-light-inverse-on-surface">Quick Link</h3>
          <a href="#privacy" class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">Privacy Policy</a>
          <a href="#terms" class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">Terms Of Use</a>
          <a href="#faq" class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">FAQ</a>
          <router-link to="/contact" class="text-body-md text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface">
            Contact
          </router-link>
        </div>

        <div class="flex flex-col gap-gutter-sm">
          <h3 class="font-title text-title-md text-light-inverse-on-surface">Download App</h3>
          <p class="text-label-sm text-light-inverse-on-surface/70">Save ₱150 with App New User Only</p>
          <div class="flex flex-col gap-gutter-xs pt-1">
            <a
              href="#app-store"
              class="inline-flex items-center gap-gutter-sm px-3 py-2 rounded border border-light-outline text-light-inverse-on-surface hover:border-light-inverse-on-surface transition-colors"
            >
              <span class="material-symbols-outlined text-[20px]">phone_iphone</span>
              <span class="font-label text-label-md">App Store</span>
            </a>
            <a
              href="#google-play"
              class="inline-flex items-center gap-gutter-sm px-3 py-2 rounded border border-light-outline text-light-inverse-on-surface hover:border-light-inverse-on-surface transition-colors"
            >
              <span class="material-symbols-outlined text-[20px]">shop</span>
              <span class="font-label text-label-md">Google Play</span>
            </a>
          </div>
        </div>
      </div>

      <div class="border-t border-dark-outline-variant py-4 px-4 sm:px-page-margin text-center">
        <p class="text-label-sm text-light-inverse-on-surface/60">© 2026 ShopNow Commerce. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>
