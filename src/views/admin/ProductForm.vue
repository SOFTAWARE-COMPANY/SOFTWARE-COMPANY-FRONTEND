<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { productsAPI, adminAPI } from '@/services/api'
import { useI18n } from '@/i18n'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()

const isEdit = ref(false)
const loading = ref(false)
const productId = ref(null)

const form = ref({
  name: '',
  description: '',
  short_description: '',
  features: [],
  technologies: [],
  price: '',
  status: 'active',
  is_featured: false,
  images: [],
  documents: []
})

const existingImages = ref([])
const existingDocuments = ref([])
const newFeature = ref('')
const newTechnology = ref('')
const error = ref('')

const fetchProduct = async (id) => {
  try {
    const response = await adminAPI.getProduct(id)
    const product = response.data.data
    
    form.value = {
      name: product.name,
      description: product.description,
      short_description: product.short_description || '',
      features: product.features || [],
      technologies: product.technologies || [],
      price: product.price || '',
      status: product.status,
      is_featured: product.is_featured,
      images: [],
      documents: []
    }
    
    existingImages.value = product.images || []
    existingDocuments.value = product.documents || []
  } catch (err) {
    console.error('Failed to fetch product:', err)
    error.value = 'Failed to load product'
  }
}

const handleImageUpload = (event) => {
  const files = Array.from(event.target.files)
  const validFiles = files.filter(file => {
    const isValid = ['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)
    const isSize = file.size <= 10 * 1024 * 1024 // 10MB
    
    if (!isValid) {
      alert(`${file.name} is not a valid image format. Only JPG, JPEG, PNG allowed.`)
      return false
    }
    if (!isSize) {
      alert(`${file.name} exceeds 10MB limit.`)
      return false
    }
    return true
  })
  
  form.value.images = [...form.value.images, ...validFiles]
}

const handleDocumentUpload = (event) => {
  const files = Array.from(event.target.files)
  const validFiles = files.filter(file => {
    const isValid = file.type === 'application/pdf'
    const isSize = file.size <= 100 * 1024 * 1024 // 100MB
    
    if (!isValid) {
      alert(`${file.name} is not a PDF file.`)
      return false
    }
    if (!isSize) {
      alert(`${file.name} exceeds 100MB limit.`)
      return false
    }
    return true
  })
  
  form.value.documents = [...form.value.documents, ...validFiles]
}

const removeNewImage = (index) => {
  form.value.images.splice(index, 1)
}

const removeNewDocument = (index) => {
  form.value.documents.splice(index, 1)
}

const removeExistingImage = async (image) => {
  if (!confirm('Are you sure you want to delete this image?')) return
  
  try {
    await adminAPI.deleteProductImage(image.id)
    existingImages.value = existingImages.value.filter(img => img.id !== image.id)
  } catch (err) {
    console.error('Failed to delete image:', err)
    alert('Failed to delete image')
  }
}

const removeExistingDocument = async (doc) => {
  if (!confirm('Are you sure you want to delete this document?')) return
  
  try {
    await adminAPI.deleteProductDocument(doc.id)
    existingDocuments.value = existingDocuments.value.filter(d => d.id !== doc.id)
  } catch (err) {
    console.error('Failed to delete document:', err)
    alert('Failed to delete document')
  }
}

const addFeature = () => {
  if (newFeature.value.trim()) {
    form.value.features.push(newFeature.value.trim())
    newFeature.value = ''
  }
}

const removeFeature = (index) => {
  form.value.features.splice(index, 1)
}

const addTechnology = () => {
  if (newTechnology.value.trim()) {
    form.value.technologies.push(newTechnology.value.trim())
    newTechnology.value = ''
  }
}

const removeTechnology = (index) => {
  form.value.technologies.splice(index, 1)
}

const handleSubmit = async () => {
  error.value = ''
  loading.value = true
  
  try {
    if (isEdit.value) {
      await adminAPI.updateProduct(productId.value, form.value)
    } else {
      await adminAPI.createProduct(form.value)
    }
    router.push('/admin/products')
  } catch (err) {
    console.error('Failed to save product:', err)
    error.value = err.response?.data?.message || 'Failed to save product'
  } finally {
    loading.value = false
  }
}

const getImageUrl = (imagePath) => {
  return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000'}/storage/${imagePath}`
}

const getDocumentUrl = (docPath) => {
  return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000'}/storage/${docPath}`
}

onMounted(() => {
  if (route.params.id) {
    isEdit.value = true
    productId.value = route.params.id
    fetchProduct(route.params.id)
  }
})
</script>

<template>
  <div>
    <div class="mb-8">
      <RouterLink to="/admin/products" class="text-primary-600 dark:text-primary-400 hover:underline mb-4 inline-block">
        ← Back to Products
      </RouterLink>
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
        {{ isEdit ? 'Edit Product' : t('admin.create_product') }}
      </h1>
    </div>

    <div v-if="error" class="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
      <p class="text-red-600 dark:text-red-400">{{ error }}</p>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Basic Information -->
      <div class="card">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Basic Information</h2>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Product Name *
            </label>
            <input
              v-model="form.name"
              type="text"
              required
              class="input-field"
              placeholder="E-Commerce Platform"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Short Description
            </label>
            <input
              v-model="form.short_description"
              type="text"
              class="input-field"
              placeholder="Brief description for cards"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Full Description *
            </label>
            <textarea
              v-model="form.description"
              required
              rows="6"
              class="input-field"
              placeholder="Detailed description of the product..."
            ></textarea>
          </div>

          <div class="grid md:grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Price (USD)
              </label>
              <input
                v-model="form.price"
                type="number"
                step="0.01"
                class="input-field"
                placeholder="15000.00"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status *
              </label>
              <select v-model="form.status" class="input-field">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="development">In Development</option>
              </select>
            </div>

            <div class="flex items-center">
              <label class="flex items-center cursor-pointer">
                <input
                  v-model="form.is_featured"
                  type="checkbox"
                  class="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                />
                <span class="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Featured Product
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- Features -->
      <div class="card">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Features</h2>
        
        <div class="mb-4">
          <div class="flex gap-2">
            <input
              v-model="newFeature"
              type="text"
              class="input-field flex-1"
              placeholder="Add a feature..."
              @keyup.enter="addFeature"
            />
            <button type="button" @click="addFeature" class="btn-primary">
              Add
            </button>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <div
            v-for="(feature, index) in form.features"
            :key="index"
            class="flex items-center bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full"
          >
            <span class="text-sm">{{ feature }}</span>
            <button type="button" @click="removeFeature(index)" class="ml-2 text-primary-600 dark:text-primary-400 hover:text-primary-800">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Technologies -->
      <div class="card">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Technologies</h2>
        
        <div class="mb-4">
          <div class="flex gap-2">
            <input
              v-model="newTechnology"
              type="text"
              class="input-field flex-1"
              placeholder="Add a technology..."
              @keyup.enter="addTechnology"
            />
            <button type="button" @click="addTechnology" class="btn-primary">
              Add
            </button>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <div
            v-for="(tech, index) in form.technologies"
            :key="index"
            class="flex items-center bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full"
          >
            <span class="text-sm">{{ tech }}</span>
            <button type="button" @click="removeTechnology(index)" class="ml-2 text-blue-600 dark:text-blue-400 hover:text-blue-800">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Images -->
      <div class="card">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Images</h2>
        <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Upload product images (JPG, JPEG, PNG only, max 10MB each)
        </p>

        <!-- Existing Images -->
        <div v-if="existingImages.length > 0" class="mb-4">
          <h3 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Images</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div
              v-for="image in existingImages"
              :key="image.id"
              class="relative group"
            >
              <img
                :src="getImageUrl(image.image_path)"
                :alt="image.image_name"
                class="w-full h-32 object-cover rounded-lg"
              />
              <button
                type="button"
                @click="removeExistingImage(image)"
                class="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <span v-if="image.is_primary" class="absolute bottom-2 left-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded">
                Primary
              </span>
            </div>
          </div>
        </div>

        <!-- New Images -->
        <div>
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            multiple
            @change="handleImageUpload"
            class="hidden"
            id="image-upload"
          />
          <label
            for="image-upload"
            class="inline-flex items-center px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 cursor-pointer"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Images
          </label>
        </div>

        <div v-if="form.images.length > 0" class="mt-4">
          <h3 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">New Images to Upload</h3>
          <div class="space-y-2">
            <div
              v-for="(file, index) in form.images"
              :key="index"
              class="flex items-center justify-between bg-gray-50 dark:bg-gray-700 p-3 rounded-lg"
            >
              <span class="text-sm text-gray-700 dark:text-gray-300">{{ file.name }}</span>
              <button type="button" @click="removeNewImage(index)" class="text-red-600 hover:text-red-800">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Documents -->
      <div class="card">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Documents</h2>
        <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Upload product documentation (PDF only, max 100MB each)
        </p>

        <!-- Existing Documents -->
        <div v-if="existingDocuments.length > 0" class="mb-4">
          <h3 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Documents</h3>
          <div class="space-y-2">
            <div
              v-for="doc in existingDocuments"
              :key="doc.id"
              class="flex items-center justify-between bg-gray-50 dark:bg-gray-700 p-3 rounded-lg"
            >
              <div class="flex items-center">
                <svg class="w-5 h-5 text-red-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clip-rule="evenodd" />
                </svg>
                <div>
                  <p class="text-sm font-medium text-gray-900 dark:text-white">{{ doc.original_name }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ (doc.size / 1024 / 1024).toFixed(2) }} MB</p>
                </div>
              </div>
              <button type="button" @click="removeExistingDocument(doc)" class="text-red-600 hover:text-red-800">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- New Documents -->
        <div>
          <input
            type="file"
            accept=".pdf"
            multiple
            @change="handleDocumentUpload"
            class="hidden"
            id="document-upload"
          />
          <label
            for="document-upload"
            class="inline-flex items-center px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 cursor-pointer"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Documents
          </label>
        </div>

        <div v-if="form.documents.length > 0" class="mt-4">
          <h3 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">New Documents to Upload</h3>
          <div class="space-y-2">
            <div
              v-for="(file, index) in form.documents"
              :key="index"
              class="flex items-center justify-between bg-gray-50 dark:bg-gray-700 p-3 rounded-lg"
            >
              <div class="flex items-center">
                <svg class="w-5 h-5 text-red-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clip-rule="evenodd" />
                </svg>
                <div>
                  <p class="text-sm font-medium text-gray-900 dark:text-white">{{ file.name }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ (file.size / 1024 / 1024).toFixed(2) }} MB</p>
                </div>
              </div>
              <button type="button" @click="removeNewDocument(index)" class="text-red-600 hover:text-red-800">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Submit Button -->
      <div class="flex justify-end space-x-3">
        <RouterLink to="/admin/products" class="btn-secondary">
          {{ t('common.cancel') }}
        </RouterLink>
        <button
          type="submit"
          :disabled="loading"
          class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="loading">{{ t('common.loading') }}</span>
          <span v-else>{{ isEdit ? 'Update Product' : 'Create Product' }}</span>
        </button>
      </div>
    </form>
  </div>
</template>