 <script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { SHOPNOW_PRODUCTS, type ProductItem } from '../../data/products';

const route = useRoute();
const router = useRouter();

const selectedImageIndex = ref(0);
const selectedEditionIndex = ref(0);
const quantity = ref(1);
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

const currentProduct = computed<ProductItem>(() => {
  const queryId = route.query.id as string | undefined;
  if (queryId) {
    const found = SHOPNOW_PRODUCTS.find((p) => p.id === queryId);
    if (found) return found;
  }
  const saved = localStorage.getItem('shopnow_selected_product');
  if (saved) {
    try {
      return JSON.parse(saved) as ProductItem;
    } catch {
      // fallback below
    }
  }
  return SHOPNOW_PRODUCTS.find((p) => p.id === 'playstation-5-slim') || SHOPNOW_PRODUCTS[0];
});

const relatedProducts = computed(() =>
  SHOPNOW_PRODUCTS.filter((p) => p.id !== currentProduct.value.id).slice(0, 4)
);

const discountPercentage = computed(() => {
  const { price, prevPrice } = currentProduct.value;
  if (!prevPrice || prevPrice <= price) return 0;
  return Math.round(((prevPrice - price) / prevPrice) * 100);
});

watch(
  () => currentProduct.value.id,
  () => {
    selectedImageIndex.value = 0;
    selectedEditionIndex.value = 0;
    quantity.value = 1;
  }
);

const formatCurrency = (val: number) => `₱${val.toLocaleString('en-PH')}`;

const showToast = (msg: string) => {
  toastMessage.value = msg;
  setTimeout(() => {
    if (toastMessage.value === msg) toastMessage.value = '';
  }, 2600);
};

const toggleWishlist = () => {
  const id = currentProduct.value.id;
  if (wishlistIds.value.includes(id)) {
    wishlistIds.value = wishlistIds.value.filter((item) => item !== id);
    showToast(`Removed ${currentProduct.value.name} from wishlist`);
  } else {
    wishlistIds.value.push(id);
    showToast(`Saved ${currentProduct.value.name} to wishlist`);
  }
  localStorage.setItem('shopnow_wishlist', JSON.stringify(wishlistIds.value));
};

const addToCart = () => {
  const existingCart: { id: string; qty: number; edition?: string }[] = JSON.parse(
    localStorage.getItem('shopnow_cart') || '[]'
  );
  const edition = currentProduct.value.editions[selectedEditionIndex.value];
  const found = existingCart.find(
    (item) => item.id === currentProduct.value.id && item.edition === edition
  );
  if (found) {
    found.qty += quantity.value;
  } else {
    existingCart.push({
      id: currentProduct.value.id,
      qty: quantity.value,
      edition,
    });
  }
  localStorage.setItem('shopnow_cart', JSON.stringify(existingCart));
  cartCount.value = existingCart.reduce((sum, item) => sum + item.qty, 0);
  showToast(`Added ${quantity.value} × ${currentProduct.value.name} to cart`);
};

const selectRelated = (product: ProductItem) => {
  localStorage.setItem('shopnow_selected_product', JSON.stringify(product));
  router.push({ path: '/product-detail', query: { id: product.id } });
  window.scrollTo({ top: 0, behavior: 'smooth' });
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
        <router-link
          to="/home#flash-sales"
          class="font-label text-label-md text-light-inverse-primary underline underline-offset-4 whitespace-nowrap"
        >
          Shop Now
        </router-link>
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
            class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap"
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
        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="flex items-center gap-gutter-sm text-body-md text-light-on-surface-variant">
          <router-link to="/home" class="hover:text-light-on-surface">Home</router-link>
          <span>/</span>
          <router-link to="/home#categories" class="hover:text-light-on-surface">
            {{ currentProduct.category }}
          </router-link>
          <span>/</span>
          <span class="text-light-on-surface font-medium">{{ currentProduct.name }}</span>
        </nav>

        <!-- Product Detail Hero Split -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <!-- Gallery -->
          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-5 gap-gutter-md">
            <div class="sm:col-span-1 flex sm:flex-col gap-gutter-md order-2 sm:order-1">
              <button
                v-for="(imgSrc, idx) in currentProduct.gallery"
                :key="imgSrc"
                type="button"
                @click="selectedImageIndex = idx"
                :class="[
                  'rounded-md bg-light-surface-container-low aspect-square overflow-hidden transition-colors cursor-pointer',
                  selectedImageIndex === idx
                    ? 'border-2 border-light-primary'
                    : 'border border-light-outline-variant hover:border-light-outline',
                ]"
              >
                <img
                  :src="imgSrc"
                  :alt="`${currentProduct.name} view ${idx + 1}`"
                  class="w-full h-full object-cover"
                />
              </button>
            </div>
            <div class="sm:col-span-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant aspect-square overflow-hidden order-1 sm:order-2">
              <img
                :src="currentProduct.gallery[selectedImageIndex] || currentProduct.image"
                :alt="currentProduct.name"
                class="w-full h-full object-cover"
              />
            </div>
          </div>

          <!-- Product Info Panel -->
          <div class="lg:col-span-5 flex flex-col gap-gutter-md">
            <div class="flex flex-col gap-gutter-xs">
              <div class="flex items-center justify-between gap-gutter-sm">
                <span class="font-mono text-mono-md text-light-on-surface-variant">
                  SKU: {{ currentProduct.sku }}
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-sm bg-success-container text-on-success-container font-label text-label-md">
                  In Stock
                </span>
              </div>
              <h1 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                {{ currentProduct.name }}
              </h1>
              <div class="flex items-center gap-gutter-sm">
                <div class="flex items-center text-star-gold" :aria-label="`${currentProduct.rating} out of 5 stars`">
                  <span
                    v-for="star in 5"
                    :key="star"
                    class="material-symbols-outlined text-[18px]"
                    :style="star <= Math.round(currentProduct.rating) ? 'font-variation-settings:\'FILL\' 1;' : ''"
                  >
                    star
                  </span>
                </div>
                <span class="text-body-md text-light-on-surface-variant tabular-nums">
                  ({{ currentProduct.reviewsCount }} Reviews)
                </span>
              </div>
            </div>

            <div class="flex items-baseline gap-gutter-md tabular-nums">
              <span class="font-headline text-headline-md text-light-primary">
                {{ formatCurrency(currentProduct.price) }}
              </span>
              <span class="text-body-lg text-light-on-surface-variant line-through">
                {{ formatCurrency(currentProduct.prevPrice) }}
              </span>
              <span
                v-if="discountPercentage > 0"
                class="px-2 py-0.5 rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-md"
              >
                Save {{ discountPercentage }}%
              </span>
            </div>

            <p class="text-body-md text-light-on-surface-variant max-w-prose text-pretty pb-gutter-md border-b border-light-outline-variant">
              {{ currentProduct.description }}
            </p>

            <!-- Edition & Variant Options -->
            <div class="flex flex-col gap-gutter-sm">
              <span class="font-label text-label-lg text-light-on-surface">Option / Edition</span>
              <div class="flex flex-wrap items-center gap-gutter-sm">
                <button
                  v-for="(edition, idx) in currentProduct.editions"
                  :key="edition"
                  type="button"
                  @click="selectedEditionIndex = idx"
                  :class="[
                    'px-4 py-2 rounded font-label text-label-md transition-colors cursor-pointer',
                    selectedEditionIndex === idx
                      ? 'border-2 border-light-primary bg-light-surface text-light-primary'
                      : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-outline',
                  ]"
                >
                  {{ edition }}
                </button>
              </div>
            </div>

            <!-- Quantity + Primary Actions -->
            <div class="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <div class="inline-flex items-center rounded border border-light-outline-variant overflow-hidden">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  @click="quantity = Math.max(1, quantity - 1)"
                  class="w-10 h-11 flex items-center justify-center hover:bg-light-surface-container-low text-light-on-surface border-r border-light-outline-variant cursor-pointer"
                >
                  <span class="material-symbols-outlined text-[18px]">remove</span>
                </button>
                <span class="w-12 text-center font-label text-label-lg tabular-nums">{{ quantity }}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  @click="quantity += 1"
                  class="w-10 h-11 flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer"
                >
                  <span class="material-symbols-outlined text-[18px]">add</span>
                </button>
              </div>

              <button
                type="button"
                @click="addToCart"
                class="flex-1 min-w-[180px] inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">shopping_bag</span>
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                aria-label="Save to Wishlist"
                @click="toggleWishlist"
                :class="[
                  'inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface hover:bg-light-surface-container-low transition-colors cursor-pointer',
                  wishlistIds.includes(currentProduct.id) ? 'text-light-primary' : 'text-light-on-surface',
                ]"
              >
                <span
                  class="material-symbols-outlined text-[22px]"
                  :style="wishlistIds.includes(currentProduct.id) ? 'font-variation-settings:\'FILL\' 1;' : ''"
                >
                  favorite
                </span>
              </button>
            </div>

            <!-- Delivery & Return Assurance Box -->
            <div class="rounded-md border border-light-outline-variant divide-y divide-light-outline-variant mt-gutter-sm">
              <div class="p-4 flex items-start gap-gutter-md">
                <span class="material-symbols-outlined text-[24px] text-light-on-surface shrink-0">local_shipping</span>
                <div class="flex flex-col gap-gutter-xs">
                  <h3 class="font-title text-title-md text-light-on-surface">Free Express Delivery</h3>
                  <p class="text-body-md text-light-on-surface-variant">
                    Same-day dispatch within Metro Manila, 2–3 days nationwide.
                  </p>
                </div>
              </div>
              <div class="p-4 flex items-start gap-gutter-md">
                <span class="material-symbols-outlined text-[24px] text-light-on-surface shrink-0">replay</span>
                <div class="flex flex-col gap-gutter-xs">
                  <h3 class="font-title text-title-md text-light-on-surface">30-Day Return &amp; Warranty</h3>
                  <p class="text-body-md text-light-on-surface-variant">
                    {{ currentProduct.warranty }} with free pickup returns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Related Items -->
        <section class="pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-lg">
          <div class="flex items-center gap-gutter-sm">
            <span class="w-4 h-8 rounded-sm bg-light-primary-container inline-block" aria-hidden="true"></span>
            <h2 class="font-headline text-headline-md text-light-on-surface">Related Items</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <article
              v-for="item in relatedProducts"
              :key="item.id"
              @click="selectRelated(item)"
              class="group rounded-md bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col cursor-pointer hover:border-light-outline transition-colors"
            >
              <div class="bg-light-surface-container-low aspect-[4/3] overflow-hidden">
                <img
                  :src="item.image"
                  :alt="item.name"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <div class="p-4 flex flex-col gap-gutter-xs">
                <h3 class="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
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
