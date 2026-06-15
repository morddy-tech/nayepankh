<template>
  <section class="py-16 md:py-24 bg-gradient-to-br from-primary-50 to-secondary-50">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Headline -->
      <div class="text-center mb-12">
        <h2 class="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
          {{ headline }}
        </h2>
        <p v-if="subheadline" class="text-lg text-neutral-600 max-w-2xl mx-auto">
          {{ subheadline }}
        </p>
      </div>

      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Button
          v-for="button in buttons"
          :key="button.id"
          :variant="button.variant"
          :size="button.size"
        >
          <a :href="button.href" class="inline-flex items-center gap-2">
            {{ button.label }}
          </a>
        </Button>
      </div>

      <!-- Additional Content -->
      <div v-if="$slots.default" class="mt-8">
        <slot />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface CTAButton {
  id: string;
  label: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

interface Props {
  headline: string;
  subheadline?: string;
  buttons: CTAButton[];
}

withDefaults(defineProps<Props>(), {
  buttons: () => [],
});
</script>
