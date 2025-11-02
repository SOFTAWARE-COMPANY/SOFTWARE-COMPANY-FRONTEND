<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { productsAPI, adminAPI } from '@/services/api'
import { useI18n } from '@/i18n'

const { t } = useI18n()

const products = ref([])
const loading = ref(true)

const fetchProducts = async () => {
  loading.value = true
  try {
    const response = await productsAPI.getAll()
    products.value = response.data.data
  } catch (err) {
    console.error('Failed to fetch products:', err)
  } finally {
    loading.value = false
  }
}

const deleteProduct = async (product) => {
  if (!confirm(`Are you sure you want to delete "${product.name}"?`)) return
  
  try {
    await adminAPI.deleteProduct(product.id)
    products.value = products.value.filter(p => p.id !== product.id)
  } catch (err) {
    console.error('Failed to delete product:', err)
    alert('Failed to delete product')
  }
}

const getImageUrl = (imagePath) => {
  if (!imagePath) return ''
  return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000'}/storage/${imagePath}`
}

onMounted(() => {
  fetchProducts()
})
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
        {{ t('admin.product_management') }}
      </h1>
      <RouterLink to="/admin/products/create" class="btn-primary">
        {{ t('admin.create_product') }}
      </RouterLink>
    </div>

    <div v-if="loading" class="flex justify-center items-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>

    <div v-else-if="products.length === 0" class="card text-center py-12">
      <p class="text-gray-500 dark:text-gray-400 mb-4">No products created yet</p>
      <RouterLink to="/admin/products/create" class="btn-primary">
        Create Your First Product
      </RouterLink>
    </div>

    <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="product in products"
        :key="product.id"
        class="card hover:shadow-xl transition-shadow duration-300"
      >
        <div class="relative h-48 mb-4 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700">
          <img
            v-if="product.images && product.images.length > 0"
            :src="getImageUrl(product.images[0].image_path)"
            :alt="product.name"
            class="w-full h-full object-cover"
          />
          <div v-else class="w-full h-full flex items-center justify-center">
            <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          
          <div class="absolute top-2 right-2 flex gap-2">
            <span v-if="product.is_featured" class="bg-yellow-500 text-white px-2 py-1 rounded text-xs font-semibold">
              Featured
            </span>
            <span :class="[
              'px-2 py-1 rounded text-xs font-semibold',
              product.status === 'active' ? 'bg-green-500 text-white' :
              product.status === 'development' ? 'bg-blue-500 text-white' :
              'bg-gray-500 text-white'
            ]">
              {{ product.status }}
            </span>
          </div>
        </div>

        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {{ product.name }}
        </h3>

        <p class="text-gray-600 dark:text-gray-400 mb-3 line-clamp-2 text-sm">
          {{ product.short_description || product.description }}
        </p>

        <div class="flex items-center justify-between mb-4">
          <div v-if="product.price" class="text-lg font-bold text-primary-600 dark:text-primary-400">
            ${{ Number(product.price).toLocaleString() }}
          </div>
          <div class="flex gap-1">
            <span v-if="product.images" class="text-xs text-gray-500 dark:text-gray-400">
              {{ product.images.length }} 📷
            </span>
            <span v-if="product.documents" class="text-xs text-gray-500 dark:text-gray-400 ml-2">
              {{ product.documents.length }} 📄
            </span>
          </div>
        </div>

        <div class="flex gap-2">
          <RouterLink
            :to="`/admin/products/${product.id}/edit`"
            class="flex-1 text-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
          >
            {{ t('admin.edit') }}
          </RouterLink>
          <button
            @click="deleteProduct(product)"
            class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
          >
            {{ t('admin.delete') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>