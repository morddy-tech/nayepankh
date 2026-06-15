<template>
  <nav class="bg-white shadow-sm sticky top-0 z-40">
    <div class="max-w-6xl mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <a href="/" class="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors">
          NayePankh
        </a>

        <!-- Desktop Navigation -->
        <ul class="hidden md:flex gap-8">
          <li v-for="link in navigationLinks" :key="link.href">
            <a
              :href="link.href"
              class="text-neutral-700 hover:text-primary-600 font-medium transition-colors"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>

        <!-- CTA Button -->
        <Button variant="primary" size="sm" class="hidden md:block">
          <a href="/donate" class="inline-flex items-center gap-2">
            🤝 Donate Now
          </a>
        </Button>

        <!-- Mobile Menu Toggle -->
        <button
          class="md:hidden p-2 text-neutral-600 hover:text-neutral-900"
          @click="isMenuOpen = !isMenuOpen"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      <!-- Mobile Navigation -->
      <div v-if="isMenuOpen" class="md:hidden mt-4 border-t pt-4">
        <ul class="flex flex-col gap-4">
          <li v-for="link in navigationLinks" :key="link.href">
            <a
              :href="link.href"
              class="text-neutral-700 hover:text-primary-600 font-medium transition-colors block"
              @click="isMenuOpen = false"
            >
              {{ link.label }}
            </a>
          </li>
          <li>
            <Button variant="primary" size="md" class="w-full">
              <a href="/donate" class="inline-flex items-center gap-2 justify-center">
                🤝 Donate Now
              </a>
            </Button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Button from './Button.vue';
import { SITE_CONFIG } from '@config/site';

const isMenuOpen = ref(false);
const navigationLinks = SITE_CONFIG.navigation;
</script>
