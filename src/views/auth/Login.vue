<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useI18n } from '@/i18n'
import Navbar from '@/components/Navbar.vue'

const { t } = useI18n()
const authStore = useAuthStore()
const router = useRouter()

const form = ref({
  email: '',
  password: ''
})

const error = ref('')
const loading = ref(false)

const handleSubmit = async () => {
  error.value = ''
  loading.value = true
  
  try {
    await authStore.login(form.value)
    router.push('/products')
  } catch (err) {
    error.value = err.response?.data?.message || 'Login failed. Please check your credentials.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <Navbar />
    
    <div class="flex items-center justify-center px-4 py-12">
      <div class="max-w-md w-full">
        <div class="card">
          <h2 class="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            {{ t('auth.login_title') }}
          </h2>

          <div v-if="error" class="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p class="text-red-600 dark:text-red-400 text-sm">{{ error }}</p>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {{ t('auth.email') }}
              </label>
              <input
                v-model="form.email"
                type="email"
                required
                class="input-field"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {{ t('auth.password') }}
              </label>
              <input
                v-model="form.password"
                type="password"
                required
                class="input-field"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="loading">{{ t('common.loading') }}</span>
              <span v-else>{{ t('auth.login_button') }}</span>
            </button>
          </form>

          <div class="mt-6 text-center">
            <p class="text-sm text-gray-600 dark:text-gray-400">
              {{ t('auth.no_account') }}
              <RouterLink to="/register" class="text-primary-600 dark:text-primary-400 hover:underline font-medium">
                {{ t('auth.register_link') }}
              </RouterLink>
            </p>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>