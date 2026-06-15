<template>
  <div :class="['rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200', containerClasses]">
    <!-- Image Section (optional) -->
    <div v-if="image" class="relative overflow-hidden bg-neutral-200 h-48">
      <img
        :src="image"
        :alt="title"
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />
      <!-- Badge (optional) -->
      <div v-if="badge" class="absolute top-3 right-3 bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-medium">
        {{ badge }}
      </div>
    </div>

    <!-- Content Section -->
    <div class="p-6">
      <!-- Icon (optional) -->
      <div v-if="icon" class="mb-3 text-primary-500 text-3xl">
        {{ icon }}
      </div>

      <!-- Title -->
      <h3 class="text-xl font-semibold text-neutral-900 mb-2">
        {{ title }}
      </h3>

      <!-- Description -->
      <p v-if="description" class="text-neutral-600 text-sm mb-4 line-clamp-3">
        {{ description }}
      </p>

      <!-- Content Slot -->
      <slot v-if="$slots.default" class="mb-4" />

      <!-- Meta Information (optional) -->
      <div v-if="meta" class="flex gap-4 mb-4 text-xs text-neutral-500">
        <div v-for="(value, key) in meta" :key="key" class="flex items-center gap-1">
          <span class="font-medium">{{ key }}:</span>
          <span>{{ value }}</span>
        </div>
      </div>

      <!-- Action Slot (typically for buttons) -->
      <div v-if="$slots.action" class="flex gap-2">
        <slot name="action" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string;
  description?: string;
  image?: string;
  icon?: string;
  badge?: string;
  meta?: Record<string, string | number>;
  containerClasses?: string;
}

withDefaults(defineProps<Props>(), {
  containerClasses: 'bg-white',
});
</script>
