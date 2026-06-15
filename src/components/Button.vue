<template>
  <button
    :class="[
      'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
      variantClasses,
      sizeClasses,
      { 'opacity-50 cursor-not-allowed': disabled },
    ]"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
});

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500';
    case 'secondary':
      return 'bg-secondary-500 text-white hover:bg-secondary-600 focus:ring-secondary-500';
    case 'outline':
      return 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50 focus:ring-primary-500';
    case 'ghost':
      return 'text-primary-600 hover:bg-primary-50 focus:ring-primary-500';
    default:
      return '';
  }
});

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-3 py-1.5 text-sm';
    case 'md':
      return 'px-4 py-2.5 text-base';
    case 'lg':
      return 'px-6 py-3 text-lg';
    default:
      return '';
  }
});
</script>
