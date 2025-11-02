<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { productsAPI } from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import { useI18n } from '@/i18n'
import Navbar from '@/components/Navbar.vue'

const { t } = useI18n()
const route = useRoute()
const authStore = useAuthStore()

const product = ref(null)
const loading = ref(true)
const error = ref(null)
const currentImageIndex = ref(0)
const autoPlayInterval = ref(null)

const fetchProduct = async () => {
  loading.value = true
  error.value = null
  
  try {
    const response = await productsAPI.getOne(route.params.slug)
    product.value = response.data.data
  } catch (err) {
    error.value = 'Failed to load product'
    console.error(err)
  } finally {
    loading.value = false
  }
}

const getImageUrl = (imagePath) => {
  if (!imagePath) return ''
  return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000'}/storage/${imagePath}`
}

const getDocumentUrl = (docPath) => {
  return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000'}/storage/${docPath}`
}

const nextImage = () => {
  if (product.value.images && currentImageIndex.value < product.value.images.length - 1) {
    currentImageIndex.value++
  } else {
    currentImageIndex.value = 0
  }
}

const prevImage = () => {
  if (product.value.images && currentImageIndex.value > 0) {
    currentImageIndex.value--
  } else if (product.value.images) {
    currentImageIndex.value = product.value.images.length - 1
  }
}

const startAutoPlay = () => {
  if (product.value && product.value.images && product.value.images.length > 1) {
    autoPlayInterval.value = setInterval(nextImage, 5000)
  }
}

const stopAutoPlay = () => {
  if (autoPlayInterval.value) {
    clearInterval(autoPlayInterval.value)
    autoPlayInterval.value = null
  }
}

// Computed properties for status styling
const statusClass = computed(() => {
  if (!product.value) return ''
  
  switch (product.value.status) {
    case 'active':
      return 'bg-gradient-to-r from-green-500 to-green-600 text-white'
    case 'development':
      return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
    case 'inactive':
      return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white'
    default:
      return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white'
  }
})

onMounted(() => {
  fetchProduct()
})

// Watch for product changes to start/stop autoplay
import { watch } from 'vue'
watch(product, (newProduct) => {
  if (newProduct && newProduct.images && newProduct.images.length > 1) {
    startAutoPlay()
  } else {
    stopAutoPlay()
  }
})

// Clean up interval on component unmount
import { onUnmounted } from 'vue'
onUnmounted(() => {
  stopAutoPlay()
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
    <Navbar />
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Breadcrumb -->
      <div class="flex items-center mb-8">
        <RouterLink to="/products" class="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors duration-300">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {{ t('common.back') }} to Products
        </RouterLink>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-20">
        <div class="relative">
          <div class="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500"></div>
          <div class="absolute inset-0 rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500 opacity-70 animate-spin" style="animation-direction: reverse; animation-duration: 1.5s;"></div>
        </div>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-8 text-center max-w-2xl mx-auto">
        <div class="w-16 h-16 bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-red-800 dark:text-red-200 mb-2">Oops! Something went wrong</h3>
        <p class="text-red-600 dark:text-red-300 mb-4">{{ error }}</p>
        <button @click="fetchProduct" class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
          Try Again
        </button>
      </div>

      <!-- Product Detail -->
      <div v-else-if="product" class="grid lg:grid-cols-2 gap-12">
        <!-- Image Gallery -->
        <div class="space-y-4">
          <!-- Main Image -->
          <div class="relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-2xl overflow-hidden shadow-xl" style="height: 500px;">
            <div 
              v-if="product.images && product.images.length > 0"
              class="relative w-full h-full overflow-hidden"
              @mouseenter="stopAutoPlay"
              @mouseleave="startAutoPlay"
            >
              <Transition name="fade" mode="out-in">
                <img
                  :key="currentImageIndex"
                  :src="getImageUrl(product.images[currentImageIndex].image_path)"
                  :alt="product.name"
                  class="w-full h-full object-contain transition-transform duration-700"
                />
              </Transition>
              
              <!-- Image Navigation -->
              <button
                v-if="product.images.length > 1"
                @click="prevImage"
                class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                v-if="product.images.length > 1"
                @click="nextImage"
                class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <!-- Image Counter -->
              <div v-if="product.images.length > 1" class="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                {{ currentImageIndex + 1 }} / {{ product.images.length }}
              </div>
            </div>
            <div v-else class="w-full h-full flex items-center justify-center">
              <svg class="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>

          <!-- Thumbnails -->
          <div v-if="product.images && product.images.length > 1" class="grid grid-cols-4 gap-3">
            <button
              v-for="(image, index) in product.images"
              :key="image.id"
              @click="currentImageIndex = index"
              :class="[
                'relative rounded-xl overflow-hidden h-24 border-2 transition-all duration-300 transform hover:scale-105',
                currentImageIndex === index
                  ? 'border-indigo-500 dark:border-indigo-400 ring-2 ring-indigo-300 dark:ring-indigo-700'
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
              ]"
            >
              <img
                :src="getImageUrl(image.image_path)"
                :alt="`${product.name} ${index + 1}`"
                class="w-full h-full object-cover"
              />
              <div v-if="currentImageIndex === index" class="absolute inset-0 bg-indigo-500/20"></div>
            </button>
          </div>
        </div>

        <!-- Product Info -->
        <div class="space-y-6">
          <!-- Header -->
          <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div class="flex items-center gap-3 mb-2">
                <h1 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                  {{ product.name }}
                </h1>
                <span v-if="product.is_featured" class="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center">
                  <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Featured
                </span>
              </div>
              <span :class="['inline-block px-3 py-1 rounded-full text-xs font-semibold', statusClass]">
                {{ product.status }}
              </span>
            </div>
          </div>

          <!-- Price -->
          <div v-if="product.price" class="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6">
            <div class="flex items-baseline gap-2">
              <span class="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                ${{ Number(product.price).toLocaleString() }}
              </span>
              <span class="text-gray-500 dark:text-gray-400">USD</span>
            </div>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">One-time purchase</p>
          </div>

          <!-- Description -->
          <div>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">Description</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              {{ product.description }}
            </p>
          </div>

          <!-- Features -->
          <div v-if="product.features && product.features.length > 0">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">
              {{ t('products.features') }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div
                v-for="(feature, index) in product.features"
                :key="index"
                class="flex items-start p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300"
              >
                <div class="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center mr-3 mt-0.5">
                  <svg class="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span class="text-gray-700 dark:text-gray-300">{{ feature }}</span>
              </div>
            </div>
          </div>

          <!-- Technologies -->
          <div v-if="product.technologies && product.technologies.length > 0">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">
              {{ t('products.technologies') }}
            </h2>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(tech, index) in product.technologies"
                :key="index"
                class="px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900 dark:to-purple-900 text-indigo-700 dark:text-indigo-300 rounded-lg font-medium"
              >
                {{ tech }}
              </span>
            </div>
          </div>

          <!-- Documents -->
          <div v-if="product.documents && product.documents.length > 0 && authStore.isAuthenticated">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Documentation
            </h2>
            <div class="space-y-3">
              <a
                v-for="doc in product.documents"
                :key="doc.id"
                :href="getDocumentUrl(doc.document_path)"
                target="_blank"
                class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 group"
              >
                <div class="flex items-center">
                  <div class="w-10 h-10 bg-red-100 dark:bg-red-900/50 rounded-lg flex items-center justify-center mr-4">
                    <svg class="w-6 h-6 text-red-600 dark:text-red-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clip-rule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {{ doc.original_name }}
                    </p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">{{ (doc.size / 1024 / 1024).toFixed(2) }} MB</p>
                  </div>
                </div>
                <svg class="w-5 h-5 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
          </div>

          <!-- CTA for non-authenticated users -->
          <div v-if="!authStore.isAuthenticated" class="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-6 border border-indigo-100 dark:border-indigo-800">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                Want to learn more?
              </h3>
            </div>
            <p class="text-gray-600 dark:text-gray-400 mb-6">
              Register to access detailed documentation and request a personalized demo.
            </p>
            <div class="flex flex-col sm:flex-row gap-3">
              <RouterLink to="/register" class="group px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center">
                <svg class="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                {{ t('nav.register') }}
              </RouterLink>
              <RouterLink to="/login" class="group px-6 py-3 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-700 rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center">
                <svg class="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                {{ t('nav.login') }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>