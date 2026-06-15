<template>
  <form @submit.prevent="submitForm" class="space-y-6 max-w-2xl">
    <!-- Full Name -->
    <div>
      <label for="fullName" class="block text-sm font-medium text-neutral-700 mb-1">
        Full Name *
      </label>
      <input
        id="fullName"
        v-model="formData.fullName"
        type="text"
        required
        class="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
        placeholder="Your full name"
      />
      <span v-if="errors.fullName" class="text-red-500 text-sm mt-1">{{ errors.fullName }}</span>
    </div>

    <!-- Email -->
    <div>
      <label for="email" class="block text-sm font-medium text-neutral-700 mb-1">
        Email Address *
      </label>
      <input
        id="email"
        v-model="formData.email"
        type="email"
        required
        class="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
        placeholder="your.email@example.com"
      />
      <span v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</span>
    </div>

    <!-- Phone Number -->
    <div>
      <label for="phone" class="block text-sm font-medium text-neutral-700 mb-1">
        Phone Number
      </label>
      <input
        id="phone"
        v-model="formData.phone"
        type="tel"
        class="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
        placeholder="+91-XXXXXXXXXX"
      />
    </div>

    <!-- Subject -->
    <div>
      <label for="subject" class="block text-sm font-medium text-neutral-700 mb-1">
        Subject *
      </label>
      <input
        id="subject"
        v-model="formData.subject"
        type="text"
        required
        class="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
        placeholder="How can we help?"
      />
      <span v-if="errors.subject" class="text-red-500 text-sm mt-1">{{ errors.subject }}</span>
    </div>

    <!-- Message -->
    <div>
      <label for="message" class="block text-sm font-medium text-neutral-700 mb-1">
        Message *
      </label>
      <textarea
        id="message"
        v-model="formData.message"
        required
        rows="5"
        class="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
        placeholder="Tell us more about your inquiry..."
      ></textarea>
      <span v-if="errors.message" class="text-red-500 text-sm mt-1">{{ errors.message }}</span>
    </div>

    <!-- Consent Checkbox -->
    <div class="flex items-start gap-3">
      <input
        id="consent"
        v-model="formData.consent"
        type="checkbox"
        required
        class="mt-1 rounded border-neutral-300 focus:ring-2 focus:ring-primary-500"
      />
      <label for="consent" class="text-sm text-neutral-600">
        I agree to the privacy policy and consent to receive communications from NayePankh Foundation
      </label>
    </div>

    <!-- Submit Button -->
    <div class="flex gap-4">
      <button
        type="submit"
        :disabled="isSubmitting"
        class="px-6 py-2.5 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {{ isSubmitting ? 'Sending...' : 'Send Message' }}
      </button>
      <button
        type="reset"
        class="px-6 py-2.5 border border-neutral-300 text-neutral-700 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
      >
        Clear
      </button>
    </div>

    <!-- Success Message -->
    <div
      v-if="successMessage"
      class="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm"
    >
      {{ successMessage }}
    </div>

    <!-- Error Message -->
    <div
      v-if="errorMessage"
      class="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm"
    >
      {{ errorMessage }}
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  [key: string]: string;
}

const formData = reactive<FormData>({
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  consent: false,
});

const errors = reactive<FormErrors>({});
const isSubmitting = ref(false);
const successMessage = ref('');
const errorMessage = ref('');

const validateForm = (): boolean => {
  errors.fullName = '';
  errors.email = '';
  errors.subject = '';
  errors.message = '';

  if (!formData.fullName.trim()) {
    errors.fullName = 'Full name is required';
  }

  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!formData.subject.trim()) {
    errors.subject = 'Subject is required';
  }

  if (!formData.message.trim()) {
    errors.message = 'Message is required';
  }

  return Object.keys(errors).length === 0;
};

const submitForm = async () => {
  successMessage.value = '';
  errorMessage.value = '';

  if (!validateForm()) {
    return;
  }

  isSubmitting.value = true;

  try {
    // TODO: Replace with actual API endpoint
    // const response = await fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData),
    // });

    // if (!response.ok) throw new Error('Failed to send message');

    // For now, simulate success
    successMessage.value = 'Thank you for your message! We will get back to you soon.';
    
    // Reset form
    formData.fullName = '';
    formData.email = '';
    formData.phone = '';
    formData.subject = '';
    formData.message = '';
    formData.consent = false;
  } catch (error) {
    errorMessage.value = 'Failed to send message. Please try again later.';
    console.error('Form submission error:', error);
  } finally {
    isSubmitting.value = false;
  }
};
</script>
