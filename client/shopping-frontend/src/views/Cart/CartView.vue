<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { SHOPNOW_PRODUCTS, type ProductItem } from '../../data/products';

interface CartEntry {
  id: string;
  qty: number;
  edition?: string;
}

const router = useRouter();

const couponInput = ref('');
const appliedCoupon = ref('');
const couponError = ref('');
const toastMessage = ref('');
const isCheckoutComplete = ref(false);

const wishlistIds = ref<string[]>(
  JSON.parse(
    localStorage.getItem('shopnow_wishlist') ||
      '["playstation-5-slim", "studio-anc-headphones", "xbox-wireless-controller"]'
  )
);

const cartEntries = ref<CartEntry[]>(
  JSON.parse(
    localStorage.getItem('shopnow_cart') ||
      JSON.stringify([
        { id: 'playstation-5-slim', qty: 1, edition: 'Disc Edition (1TB)' },
        { id: 'xbox-wireless-controller', qty: 1, edition: 'Carbon Black' },
      ])
  )
);

const syncCartStorage = () => {
  localStorage.setItem('shopnow_cart', JSON.stringify(cartEntries.value));
};

const cartItems = computed(() => {
  return cartEntries.value
    .map((entry) => {
      const product = SHOPNOW_PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return null;
      return {
        ...entry,
        product,
        editionLabel: entry.edition || product.editions[0] || '',
        lineTotal: product.price * entry.qty,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);
});

const totalItemCount = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.qty, 0)
);

const subtotal = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.lineTotal, 0)
);

const discountAmount = computed(() => {
  if (appliedCoupon.value === 'SHOP10') {
    return Math.round(subtotal.value * 0.1);
  }
  return 0;
});

const shippingFee = computed(() => {
  if (subtotal.value === 0 || subtotal.value >= 2500) return 0;
  return 150;
});

const grandTotal = computed(() =>
  Math.max(0, subtotal.value - discountAmount.value + shippingFee.value)
);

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

const updateQuantity = (index: number, delta: number) => {
  const target = cartEntries.value[index];
  if (!target) return;
  const nextQty = target.qty + delta;
  if (nextQty <= 0) {
    removeItem(index);
    return;
  }
  target.qty = nextQty;
  syncCartStorage();
};

const removeItem = (index: number) => {
  const removed = cartItems.value[index];
  cartEntries.value.splice(index, 1);
  syncCartStorage();
  if (removed) {
    showToast(`Removed ${removed.product.name} from cart`);
  }
};

const applyCoupon = () => {
  couponError.value = '';
  const code = couponInput.value.trim().toUpperCase();
  if (!code) {
    couponError.value = 'Please enter a coupon code.';
    return;
  }
  if (code === 'SHOP10') {
    appliedCoupon.value = 'SHOP10';
    couponInput.value = '';
    showToast('Coupon SHOP10 applied — 10% off your order!');
  } else {
    couponError.value = 'Invalid coupon code. Try SHOP10 for 10% off.';
  }
};

const proceedToCheckout = () => {
  if (cartItems.value.length === 0) return;
  isCheckoutComplete.value = true;
  cartEntries.value = [];
  appliedCoupon.value = '';
  syncCartStorage();
  showToast('Order placed successfully!');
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
            :aria-label="`Shopping cart (${totalItemCount} items)`"
            class="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-primary transition-colors"
          >
            <span class="material-symbols-outlined text-[22px]">shopping_cart</span>
            <span
              aria-hidden="true"
              class="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary text-label-sm tabular-nums"
            >
              {{ totalItemCount }}
            </span>
          </router-link>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        <!-- Breadcrumb & Title -->
        <div class="flex flex-col gap-gutter-sm">
          <nav aria-label="Breadcrumb" class="flex items-center gap-gutter-sm text-body-md text-light-on-surface-variant">
            <router-link to="/home" class="hover:text-light-on-surface">Home</router-link>
            <span>/</span>
            <span class="text-light-on-surface font-medium">Cart</span>
          </nav>
          <h1 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Shopping Cart
          </h1>
        </div>

        <!-- Checkout Confirmation State -->
        <div
          v-if="isCheckoutComplete"
          class="rounded-lg border border-success/30 bg-success-container text-on-success-container p-8 md:p-10 flex flex-col items-center text-center gap-gutter-md"
        >
          <div class="w-14 h-14 rounded-full bg-success text-on-success flex items-center justify-center">
            <span class="material-symbols-outlined text-[30px]">check</span>
          </div>
          <h2 class="font-headline text-headline-md">Order Confirmed!</h2>
          <p class="text-body-md max-w-md">
            Thank you for shopping with ShopNow. Your express delivery package is now being prepared at our Makati dispatch hub.
          </p>
          <router-link
            to="/home"
            @click="isCheckoutComplete = false"
            class="mt-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            Continue Shopping
          </router-link>
        </div>

        <!-- Empty Cart State -->
        <div
          v-else-if="cartItems.length === 0"
          class="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-12 text-center flex flex-col items-center gap-gutter-md"
        >
          <span class="material-symbols-outlined text-[42px] text-light-outline">shopping_cart</span>
          <h2 class="font-title text-title-lg text-light-on-surface">Your shopping cart is empty</h2>
          <p class="text-body-md text-light-on-surface-variant max-w-md">
            Browse our Flash Sales and Best Selling gadgets to add items to your bag.
          </p>
          <router-link
            to="/home"
            class="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            Return to Shop
          </router-link>
        </div>

        <!-- Cart Content Split -->
        <section v-else class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <!-- Cart Items Table -->
          <div class="lg:col-span-8 flex flex-col gap-gutter-md">
            <div class="rounded-md border border-light-outline-variant overflow-hidden bg-light-surface">
              <!-- Header Row -->
              <div class="hidden sm:grid grid-cols-12 gap-gutter-md px-6 py-4 bg-light-surface-container-low border-b border-light-outline-variant font-label text-label-lg text-light-on-surface-variant">
                <div class="col-span-6">Product</div>
                <div class="col-span-2">Price</div>
                <div class="col-span-2">Quantity</div>
                <div class="col-span-2 text-right">Subtotal</div>
              </div>

              <!-- Cart Rows -->
              <div
                v-for="(item, index) in cartItems"
                :key="`${item.id}-${item.editionLabel}`"
                :class="[
                  'grid grid-cols-1 sm:grid-cols-12 gap-gutter-md px-6 py-5 items-center',
                  index < cartItems.length - 1 ? 'border-b border-light-outline-variant' : '',
                ]"
              >
                <div class="sm:col-span-6 flex items-center gap-gutter-md">
                  <button
                    type="button"
                    @click="openProductDetail(item.product)"
                    class="w-16 h-16 rounded bg-light-surface-container-low border border-light-outline-variant overflow-hidden shrink-0 p-0 cursor-pointer"
                  >
                    <img
                      :src="item.product.image"
                      :alt="item.product.name"
                      class="w-full h-full object-cover"
                    />
                  </button>
                  <div class="flex flex-col gap-gutter-xs">
                    <button
                      type="button"
                      @click="openProductDetail(item.product)"
                      class="text-left font-title text-title-md text-light-on-surface hover:text-light-primary bg-transparent border-0 p-0 cursor-pointer"
                    >
                      {{ item.product.name }}
                    </button>
                    <span class="text-label-sm text-light-on-surface-variant">
                      {{ item.editionLabel }}
                    </span>
                  </div>
                </div>

                <div class="sm:col-span-2 text-body-md text-light-on-surface tabular-nums">
                  {{ formatCurrency(item.product.price) }}
                </div>

                <div class="sm:col-span-2">
                  <div class="inline-flex items-center rounded border border-light-outline-variant overflow-hidden">
                    <button
                      type="button"
                      :aria-label="`Decrease ${item.product.name} quantity`"
                      @click="updateQuantity(index, -1)"
                      class="w-8 h-8 flex items-center justify-center hover:bg-light-surface-container-low text-light-on-surface cursor-pointer"
                    >
                      <span class="material-symbols-outlined text-[16px]">remove</span>
                    </button>
                    <span class="w-8 text-center font-label text-label-md tabular-nums">
                      {{ item.qty }}
                    </span>
                    <button
                      type="button"
                      :aria-label="`Increase ${item.product.name} quantity`"
                      @click="updateQuantity(index, 1)"
                      class="w-8 h-8 flex items-center justify-center hover:bg-light-surface-container-low text-light-on-surface cursor-pointer"
                    >
                      <span class="material-symbols-outlined text-[16px]">add</span>
                    </button>
                  </div>
                </div>

                <div class="sm:col-span-2 flex items-center justify-between sm:justify-end gap-gutter-sm">
                  <span class="font-label text-label-lg text-light-on-surface tabular-nums">
                    {{ formatCurrency(item.lineTotal) }}
                  </span>
                  <button
                    type="button"
                    :aria-label="`Remove ${item.product.name}`"
                    @click="removeItem(index)"
                    class="text-light-outline hover:text-light-error transition-colors cursor-pointer"
                  >
                    <span class="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Cart Secondary Actions & Coupon -->
            <div class="flex flex-wrap items-start justify-between gap-gutter-md pt-2">
              <router-link
                to="/home"
                class="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors"
              >
                Return to Shop
              </router-link>

              <div class="flex flex-col gap-1.5">
                <form @submit.prevent="applyCoupon" class="flex items-center gap-gutter-sm">
                  <input
                    v-model="couponInput"
                    type="text"
                    placeholder="Coupon code (e.g. SHOP10)"
                    aria-label="Coupon code"
                    class="px-3.5 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                  <button
                    type="submit"
                    class="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    Apply Coupon
                  </button>
                </form>
                <span v-if="couponError" class="text-label-sm text-light-error">{{ couponError }}</span>
                <span v-else-if="appliedCoupon" class="text-label-sm text-success">
                  Promo code {{ appliedCoupon }} applied (10% discount)
                </span>
              </div>
            </div>
          </div>

          <!-- Cart Summary Card -->
          <aside class="lg:col-span-4">
            <article class="rounded-md bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-gutter-md">
              <header class="flex flex-col gap-gutter-xs">
                <h2 class="font-title text-title-lg text-light-on-surface">Cart Total</h2>
                <p class="text-body-md text-light-on-surface-variant">
                  {{ totalItemCount }} {{ totalItemCount === 1 ? 'item' : 'items' }} ready for express dispatch
                </p>
              </header>

              <div class="flex flex-col gap-gutter-sm pt-2 border-t border-light-outline-variant tabular-nums">
                <div class="flex items-center justify-between py-2">
                  <span class="text-body-md text-light-on-surface-variant">Subtotal</span>
                  <span class="font-label text-label-lg text-light-on-surface">
                    {{ formatCurrency(subtotal) }}
                  </span>
                </div>

                <div
                  v-if="discountAmount > 0"
                  class="flex items-center justify-between py-2 border-t border-light-outline-variant"
                >
                  <span class="text-body-md text-light-on-surface-variant">
                    Discount ({{ appliedCoupon }})
                  </span>
                  <span class="font-label text-label-lg text-success">
                    -{{ formatCurrency(discountAmount) }}
                  </span>
                </div>

                <div class="flex items-center justify-between py-2 border-t border-light-outline-variant">
                  <span class="text-body-md text-light-on-surface-variant">Express Shipping</span>
                  <span
                    :class="[
                      'font-label text-label-lg',
                      shippingFee === 0 ? 'text-success' : 'text-light-on-surface',
                    ]"
                  >
                    {{ shippingFee === 0 ? 'Free' : formatCurrency(shippingFee) }}
                  </span>
                </div>

                <div class="flex items-center justify-between py-3 border-t border-light-outline-variant">
                  <span class="font-title text-title-md text-light-on-surface">Total</span>
                  <span class="font-headline text-headline-md text-light-primary">
                    {{ formatCurrency(grandTotal) }}
                  </span>
                </div>
              </div>

              <button
                type="button"
                @click="proceedToCheckout"
                class="w-full py-3 px-6 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>

              <div class="flex items-center justify-center gap-gutter-xs text-light-on-surface-variant pt-1">
                <span class="material-symbols-outlined text-[16px]">lock</span>
                <span class="text-label-sm">Encrypted checkout • GCash, Maya &amp; Cards accepted</span>
              </div>
            </article>
          </aside>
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
