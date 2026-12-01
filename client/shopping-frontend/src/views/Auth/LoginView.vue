<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const rememberMe = ref(false);
const showPassword = ref(false);
const errorMessage = ref('');

const data = reactive({
  email: '',
  password: '',
});

const editorialImage = {
  src: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80',
  alt: 'Modern minimalist workspace with laptop, smartphone, and wireless headphones',
};

const submitForm = () => {
  errorMessage.value = '';

  if (!data.email.trim() || !data.password.trim()) {
    errorMessage.value = 'Please enter both your email and password.';
    return;
  }

  localStorage.setItem('shopnow_token', 'demo-shopnow-token');
  localStorage.setItem('shopnow_user_email', data.email.trim());
  if (rememberMe.value) {
    localStorage.setItem('shopnow_remember', 'true');
  } else {
    localStorage.removeItem('shopnow_remember');
  }

  router.push('/home');
};
</script>

<template>
  <div class="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
    <!-- Announcement Bar -->
    <div class="bg-light-inverse-surface text-light-inverse-on-surface py-2 px-4 sm:px-page-margin">
      <div class="max-w-[1280px] mx-auto flex items-center justify-center gap-gutter-sm text-center">
        <span class="text-label-md text-light-inverse-on-surface">
          Flash Sale: Up to 35% off electronics &amp; home essentials — Free express delivery over ₱2,500
        </span>
        <router-link
          to="/home#flash-sales"
          class="text-label-md text-light-inverse-primary underline underline-offset-4 whitespace-nowrap"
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
            class="font-label text-label-lg text-light-on-surface border-b-2 border-light-primary py-1 whitespace-nowrap"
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
            aria-label="Wishlist (3 items)"
            class="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-light-surface-container-low text-light-on-surface transition-colors"
          >
            <span class="material-symbols-outlined text-[22px]">favorite</span>
            <span
              aria-hidden="true"
              class="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary text-label-sm tabular-nums"
            >
              3
            </span>
          </router-link>

          <router-link
            to="/cart"
            aria-label="Shopping cart (2 items)"
            class="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-light-surface-container-low text-light-on-surface transition-colors"
          >
            <span class="material-symbols-outlined text-[22px]">shopping_cart</span>
            <span
              aria-hidden="true"
              class="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary text-label-sm tabular-nums"
            >
              2
            </span>
          </router-link>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 flex items-center">
      <div class="max-w-[1280px] mx-auto w-full px-4 sm:px-page-margin py-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <!-- Form Column -->
        <div class="lg:col-span-5 max-w-md w-full mx-auto lg:mx-0 flex flex-col gap-gutter-lg">
          <div class="flex flex-col gap-gutter-xs">
            <h1 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Log in to ShopNow
            </h1>
            <p class="text-body-md text-light-on-surface-variant">
              Welcome back. Enter your email and password to access your saved wishlist and orders.
            </p>
          </div>

          <form @submit.prevent="submitForm" class="flex flex-col gap-gutter-md">
            <div
              v-if="errorMessage"
              role="alert"
              class="rounded bg-light-error-container text-light-on-error-container px-3.5 py-2.5 text-body-md font-medium"
            >
              {{ errorMessage }}
            </div>

            <label class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-lg text-light-on-surface">Email or Phone Number</span>
              <div class="relative flex items-center">
                <span
                  class="material-symbols-outlined text-[18px] text-light-outline absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                >
                  mail
                </span>
                <input
                  id="email"
                  v-model="data.email"
                  type="email"
                  name="email"
                  placeholder="marco@shopnow.ph"
                  inputmode="email"
                  required
                  class="w-full pl-10 pr-3.5 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>
            </label>

            <label class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-lg text-light-on-surface">Password</span>
              <div class="relative flex items-center">
                <span
                  class="material-symbols-outlined text-[18px] text-light-outline absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                >
                  lock
                </span>
                <input
                  id="password"
                  v-model="data.password"
                  :type="showPassword ? 'text' : 'password'"
                  name="password"
                  placeholder="Enter your password"
                  required
                  class="w-full pl-10 pr-10 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
                <button
                  type="button"
                  :aria-label="showPassword ? 'Hide password' : 'Show password'"
                  @click="showPassword = !showPassword"
                  class="absolute right-3.5 text-light-outline hover:text-light-on-surface flex items-center"
                >
                  <span class="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {{ showPassword ? 'visibility_off' : 'visibility' }}
                  </span>
                </button>
              </div>
            </label>

            <div class="flex items-center justify-between gap-gutter-sm">
              <label
                for="remember"
                class="inline-flex items-center gap-gutter-xs text-body-md text-light-on-surface-variant cursor-pointer"
              >
                <input
                  id="remember"
                  v-model="rememberMe"
                  type="checkbox"
                  class="rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                />
                <span>Keep me signed in</span>
              </label>
              <router-link
                to="/auth/forgot-password"
                class="font-label text-label-md text-light-primary hover:underline underline-offset-4"
              >
                Forgot Password?
              </router-link>
            </div>

            <button
              type="submit"
              class="w-full py-3 px-6 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors mt-2 cursor-pointer"
            >
              Log In
            </button>

            <button
              type="button"
              @click="router.push('/home')"
              class="w-full py-3 px-6 rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
            >
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">account_circle</span>
              <span>Continue with Google</span>
            </button>
          </form>

          <p class="text-body-md text-light-on-surface-variant text-center">
            New to ShopNow?
            <router-link
              to="/auth/sign-up"
              class="font-label text-label-lg text-light-on-surface underline underline-offset-4 hover:text-light-primary"
            >
              Create an account
            </router-link>
          </p>
        </div>

        <!-- Editorial Visual Column -->
        <div class="lg:col-span-7">
          <div class="relative rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant aspect-[4/3]">
            <img
              :src="editorialImage.src"
              :alt="editorialImage.alt"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-light-inverse-surface/80 via-transparent to-transparent flex items-end p-8">
              <div class="flex flex-col gap-gutter-xs max-w-md">
                <span class="px-2.5 py-1 rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-md self-start">
                  Fast Checkout
                </span>
                <p class="font-title text-title-lg text-light-inverse-on-surface">
                  Track deliveries, manage saved items, and check out in seconds.
                </p>
              </div>
            </div>
          </div>
        </div>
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
