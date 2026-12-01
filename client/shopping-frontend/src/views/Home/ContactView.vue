<script setup lang="ts">
import { reactive, ref } from 'vue';

const isSubmitted = ref(false);
const errorMessage = ref('');

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
});

const handleSubmit = () => {
  errorMessage.value = '';
  isSubmitted.value = false;

  if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
    errorMessage.value = 'Please complete your name, email, and phone number.';
    return;
  }

  const existingMessages = JSON.parse(
    localStorage.getItem('shopnow_contact_messages') || '[]'
  );
  existingMessages.unshift({
    name: form.name.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    message: form.message.trim(),
    submittedAt: new Date().toISOString(),
  });
  localStorage.setItem('shopnow_contact_messages', JSON.stringify(existingMessages));

  form.name = '';
  form.email = '';
  form.phone = '';
  form.message = '';
  isSubmitted.value = true;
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
            class="font-label text-label-lg text-light-on-surface border-b-2 border-light-primary py-1 whitespace-nowrap"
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
    <main class="flex-1">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        <!-- Breadcrumb & Header -->
        <div class="flex flex-col gap-gutter-sm">
          <nav aria-label="Breadcrumb" class="flex items-center gap-gutter-sm text-body-md text-light-on-surface-variant">
            <router-link to="/home" class="hover:text-light-on-surface">Home</router-link>
            <span>/</span>
            <span class="text-light-on-surface font-medium">Contact</span>
          </nav>
          <h1 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Contact Us
          </h1>
        </div>

        <!-- Contact Split -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <!-- Info Card -->
          <aside class="lg:col-span-4 rounded-md bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-gutter-lg">
            <div class="flex flex-col gap-gutter-sm">
              <div class="flex items-center gap-gutter-md">
                <div class="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-[20px]">call</span>
                </div>
                <h2 class="font-title text-title-lg text-light-on-surface">Call To Us</h2>
              </div>
              <p class="text-body-md text-light-on-surface-variant">
                We are available 24/7, 7 days a week for order and warranty support.
              </p>
              <p class="font-label text-label-lg text-light-on-surface tabular-nums">
                Phone: +63 2 8812 4900
              </p>
            </div>

            <div class="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm">
              <div class="flex items-center gap-gutter-md">
                <div class="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-[20px]">mail</span>
                </div>
                <h2 class="font-title text-title-lg text-light-on-surface">Write To Us</h2>
              </div>
              <p class="text-body-md text-light-on-surface-variant">
                Fill out our form and our support team will reply within 24 hours.
              </p>
              <p class="text-body-md text-light-on-surface">Customer Care: support@shopnow.ph</p>
              <p class="text-body-md text-light-on-surface">Partnerships: partners@shopnow.ph</p>
            </div>

            <div class="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-xs">
              <h3 class="font-title text-title-md text-light-on-surface">Showroom &amp; Pickup Hub</h3>
              <p class="text-body-md text-light-on-surface-variant">
                142 Ayala Ave, Makati, Metro Manila 1226
              </p>
              <p class="text-label-sm text-light-on-surface-variant">Mon – Sat, 9:00 AM – 7:00 PM</p>
            </div>
          </aside>

          <!-- Message Form Card -->
          <div class="lg:col-span-8 rounded-md bg-light-surface border border-light-outline-variant p-6 md:p-8">
            <form @submit.prevent="handleSubmit" class="flex flex-col gap-gutter-lg">
              <div
                v-if="errorMessage"
                role="alert"
                class="rounded bg-light-error-container text-light-on-error-container px-4 py-3 text-body-md font-medium"
              >
                {{ errorMessage }}
              </div>

              <div
                v-if="isSubmitted"
                role="status"
                class="rounded bg-success-container text-on-success-container px-4 py-3 text-body-md font-medium flex items-center justify-between gap-2"
              >
                <span>Message received! Our Makati support team will reach out within 24 hours.</span>
                <button
                  type="button"
                  @click="isSubmitted = false"
                  class="text-label-md underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                <label class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-lg text-light-on-surface">Your Name *</span>
                  <input
                    v-model="form.name"
                    type="text"
                    placeholder="Marco Villanueva"
                    required
                    class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>

                <label class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-lg text-light-on-surface">Your Email *</span>
                  <input
                    v-model="form.email"
                    type="email"
                    placeholder="marco@shopnow.ph"
                    inputmode="email"
                    required
                    class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>

                <label class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-lg text-light-on-surface">Your Phone *</span>
                  <input
                    v-model="form.phone"
                    type="tel"
                    placeholder="+63 917 555 0142"
                    inputmode="numeric"
                    required
                    class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
              </div>

              <label class="flex flex-col gap-gutter-xs">
                <span class="font-label text-label-lg text-light-on-surface">Your Message</span>
                <textarea
                  v-model="form.message"
                  rows="6"
                  placeholder="Tell us about your order number, warranty question, or product inquiry..."
                  class="w-full px-3.5 py-3 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                ></textarea>
              </label>

              <div class="flex justify-end">
                <button
                  type="submit"
                  class="px-8 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </div>
            </form>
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
