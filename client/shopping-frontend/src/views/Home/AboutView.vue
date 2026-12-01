<script setup lang="ts">
const metrics = [
  {
    icon: 'storefront',
    value: '10.5k',
    label: 'Verified brand partners',
    featured: false,
  },
  {
    icon: 'payments',
    value: '33k',
    label: 'Monthly orders fulfilled',
    featured: true,
  },
  {
    icon: 'shopping_bag',
    value: '45.5k',
    label: 'Active shoppers nationwide',
    featured: false,
  },
  {
    icon: 'workspace_premium',
    value: '25k',
    label: 'Five-star verified reviews',
    featured: false,
  },
];

const storyImage = {
  src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
  alt: 'ShopNow curators organizing curated electronics and modern retail fulfillment',
};

const teamMembers = [
  {
    name: 'Marco Villanueva',
    role: 'Founder & Managing Director',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    alt: 'Marco Villanueva, Founder & Managing Director',
  },
  {
    name: 'Clarisse Mendoza',
    role: 'Head of Merchandising',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    alt: 'Clarisse Mendoza, Head of Merchandising',
  },
  {
    name: 'Rafael Santos',
    role: 'Lead Product Designer',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    alt: 'Rafael Santos, Lead Product Designer',
  },
];

const promises = [
  {
    icon: 'local_shipping',
    title: 'Free & Fast Delivery',
    description: 'Free express shipping on all orders over ₱2,500',
  },
  {
    icon: 'support_agent',
    title: '24/7 Customer Support',
    description: 'Friendly live chat & phone help whenever you need',
  },
  {
    icon: 'verified_user',
    title: '30-Day Money-Back',
    description: 'Hassle-free returns and verified warranty coverage',
  },
];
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
            class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors py-1 whitespace-nowrap"
          >
            Contact
          </router-link>
          <router-link
            to="/about"
            class="font-label text-label-lg text-light-on-surface border-b-2 border-light-primary py-1 whitespace-nowrap"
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
      <div class="max-w-[1280px] mx-auto px-4 sm:px-page-margin py-gutter-xl flex flex-col gap-section">
        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="flex items-center gap-gutter-sm text-body-md text-light-on-surface-variant">
          <router-link to="/home" class="hover:text-light-on-surface">Home</router-link>
          <span>/</span>
          <span class="text-light-on-surface font-medium">About</span>
        </nav>

        <!-- Our Story Split -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-6 flex flex-col gap-gutter-md">
            <div class="flex items-center gap-gutter-sm">
              <span class="w-4 h-8 rounded-sm bg-light-primary-container inline-block" aria-hidden="true"></span>
              <span class="font-label text-label-lg text-light-primary">Since 2021</span>
            </div>
            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Our Story
            </h1>
            <p class="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Founded in Makati in 2021, ShopNow was built to make curated electronics, gaming hardware, and modern home essentials effortless to discover across the Philippines.
            </p>
            <p class="text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Every product in our catalog is sourced directly from authorized distributors, backed by transparent Philippine Peso pricing, same-day Metro Manila dispatch, and dedicated local support.
            </p>
          </div>

          <div class="lg:col-span-6 rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant aspect-[4/3]">
            <img
              :src="storyImage.src"
              :alt="storyImage.alt"
              class="w-full h-full object-cover"
            />
          </div>
        </section>

        <!-- Key Metrics -->
        <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          <article
            v-for="metric in metrics"
            :key="metric.label"
            :class="[
              'rounded-md border p-6 flex flex-col items-center text-center gap-gutter-sm',
              metric.featured
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface text-light-on-surface border-light-outline-variant',
            ]"
          >
            <div
              :class="[
                'w-12 h-12 rounded-full flex items-center justify-center',
                metric.featured
                  ? 'bg-light-surface text-light-primary'
                  : 'bg-light-surface-container text-light-on-surface',
              ]"
            >
              <span class="material-symbols-outlined text-[24px]">{{ metric.icon }}</span>
            </div>
            <span
              :class="[
                'font-headline text-headline-lg tabular-nums',
                metric.featured ? 'text-light-on-primary' : 'text-light-on-surface',
              ]"
            >
              {{ metric.value }}
            </span>
            <p
              :class="[
                'text-body-md',
                metric.featured ? 'text-light-on-primary/90' : 'text-light-on-surface-variant',
              ]"
            >
              {{ metric.label }}
            </p>
          </article>
        </section>

        <!-- Leadership Team -->
        <section class="pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-lg">
          <div class="flex flex-col gap-gutter-xs">
            <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Meet the Team
            </h2>
            <p class="text-body-md text-light-on-surface-variant">
              The merchandising and product leads curating every ShopNow drop.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            <article
              v-for="member in teamMembers"
              :key="member.name"
              class="flex flex-col gap-gutter-md"
            >
              <div class="rounded-md bg-light-surface-container-low border border-light-outline-variant aspect-[3/4] overflow-hidden">
                <img
                  :src="member.image"
                  :alt="member.alt"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="flex flex-col gap-gutter-xs">
                <h3 class="font-headline text-headline-md text-light-on-surface">{{ member.name }}</h3>
                <p class="text-body-md text-light-on-surface-variant">{{ member.role }}</p>
              </div>
            </article>
          </div>
        </section>

        <!-- Trust Promises -->
        <section class="py-gutter-lg border-t border-light-outline-variant grid grid-cols-1 md:grid-cols-3 gap-gutter-xl text-center">
          <div
            v-for="promise in promises"
            :key="promise.title"
            class="flex flex-col items-center gap-gutter-sm"
          >
            <div class="w-14 h-14 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface">
              <span class="material-symbols-outlined text-[26px]">{{ promise.icon }}</span>
            </div>
            <h3 class="font-title text-title-md text-light-on-surface">{{ promise.title }}</h3>
            <p class="text-body-md text-light-on-surface-variant">{{ promise.description }}</p>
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
