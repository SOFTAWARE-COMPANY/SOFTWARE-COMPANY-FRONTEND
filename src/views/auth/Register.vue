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
  full_name: '',
  email: '',
  password: '',
  password_confirmation: '',
  identity_card: '',
  country: 'Bolivia',
  city: '',
  company: ''
})

const error = ref('')
const loading = ref(false)

const handleSubmit = async () => {
  error.value = ''
  loading.value = true
  
  try {
    await authStore.register(form.value)
    router.push('/products')
  } catch (err) {
    error.value = err.response?.data?.message || 'Registration failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <Navbar />
    
    <div class="flex items-center justify-center px-4 py-12">
      <div class="max-w-2xl w-full">
        <div class="card">
          <h2 class="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            {{ t('auth.register_title') }}
          </h2>

          <div v-if="error" class="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p class="text-red-600 dark:text-red-400 text-sm">{{ error }}</p>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('auth.full_name') }}
                </label>
                <input
                  v-model="form.full_name"
                  type="text"
                  required
                  class="input-field"
                  placeholder="John Doe"
                />
              </div>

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
                  {{ t('auth.identity_card') }}
                </label>
                <input
                  v-model="form.identity_card"
                  type="text"
                  required
                  class="input-field"
                  placeholder="1234567"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('auth.country') }}
                </label>
                <input
                  v-model="form.country"
                  type="text"
                  required
                  class="input-field"
                  placeholder="Bolivia"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('auth.city') }}
                </label>
                <input
                  v-model="form.city"
                  type="text"
                  required
                  class="input-field"
                  placeholder="Cochabamba"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('auth.company') }}
                </label>
                <input
                  v-model="form.company"
                  type="text"
                  class="input-field"
                  placeholder="My Company"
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
                  minlength="8"
                  class="input-field"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('auth.confirm_password') }}
                </label>
                <input
                  v-model="form.password_confirmation"
                  type="password"
                  required
                  minlength="8"
                  class="input-field"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="loading">{{ t('common.loading') }}</span>
              <span v-else>{{ t('auth.register_button') }}</span>
            </button>
          </form>

          <div class="mt-6 text-center">
            <p class="text-sm text-gray-600 dark:text-gray-400">
              {{ t('auth.have_account') }}
              <RouterLink to="/login" class="text-primary-600 dark:text-primary-400 hover:underline font-medium">
                {{ t('auth.login_link') }}
              </RouterLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>