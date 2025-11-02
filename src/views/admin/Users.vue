<script setup>
import { ref, onMounted, computed } from 'vue'
import { adminAPI } from '@/services/api'
import { useI18n } from '@/i18n'
import _ from 'lodash'

const { t } = useI18n()

const users = ref([])
const loading = ref(true)
const searchQuery = ref('')
const filterType = ref('')
const showCreateModal = ref(false)

const newUser = ref({
  full_name: '',
  email: '',
  password: '',
  password_confirmation: '',
  identity_card: '',
  country: 'Bolivia',
  city: '',
  role: 'admin'
})

const fetchUsers = async () => {
  loading.value = true
  try {
    const params = {}
    if (searchQuery.value) params.search = searchQuery.value
    if (filterType.value) params.user_type = filterType.value
    
    const response = await adminAPI.getUsers(params)
    users.value = response.data.data.data || response.data.data
  } catch (err) {
    console.error('Failed to fetch users:', err)
  } finally {
    loading.value = false
  }
}

const debouncedSearch = _.debounce(() => {
  fetchUsers()
}, 500)

const handleSearch = () => {
  debouncedSearch()
}

const handleFilterChange = () => {
  fetchUsers()
}

const updateUserType = async (user, newType) => {
  try {
    await adminAPI.updateUserType(user.id, { user_type: newType })
    user.user_type = newType
  } catch (err) {
    console.error('Failed to update user type:', err)
    alert('Failed to update user type')
  }
}

const toggleUserStatus = async (user) => {
  try {
    await adminAPI.toggleUserStatus(user.id)
    user.is_active = !user.is_active
  } catch (err) {
    console.error('Failed to toggle user status:', err)
    alert('Failed to toggle user status')
  }
}

const deleteUser = async (user) => {
  if (!confirm(`Are you sure you want to delete ${user.full_name}?`)) return
  
  try {
    await adminAPI.deleteUser(user.id)
    users.value = users.value.filter(u => u.id !== user.id)
  } catch (err) {
    console.error('Failed to delete user:', err)
    alert('Failed to delete user')
  }
}

const createAdminUser = async () => {
  try {
    await adminAPI.createAdminUser(newUser.value)
    showCreateModal.value = false
    newUser.value = {
      full_name: '',
      email: '',
      password: '',
      password_confirmation: '',
      identity_card: '',
      country: 'Bolivia',
      city: '',
      role: 'admin'
    }
    fetchUsers()
  } catch (err) {
    console.error('Failed to create admin user:', err)
    alert(err.response?.data?.message || 'Failed to create admin user')
  }
}

onMounted(() => {
  fetchUsers()
})
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
        {{ t('admin.user_management') }}
      </h1>
      <button @click="showCreateModal = true" class="btn-primary">
        {{ t('admin.create_user') }}
      </button>
    </div>

    <!-- Filters -->
    <div class="card mb-6">
      <div class="grid md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {{ t('common.search') }}
          </label>
          <input
            v-model="searchQuery"
            @input="handleSearch"
            type="text"
            class="input-field"
            placeholder="Search by name, email, or company..."
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {{ t('common.filter') }}
          </label>
          <select v-model="filterType" @change="handleFilterChange" class="input-field">
            <option value="">All Users</option>
            <option value="client">Clients</option>
            <option value="user">Regular Users</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Users Table -->
    <div class="card">
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
      </div>

      <div v-else-if="users.length === 0" class="text-center py-12 text-gray-500 dark:text-gray-400">
        No users found
      </div>

      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead>
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {{ t('admin.name') }}
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {{ t('admin.email') }}
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Company
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {{ t('admin.type') }}
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {{ t('admin.status') }}
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {{ t('admin.actions') }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="user in users" :key="user.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900 dark:text-white">
                  {{ user.full_name }}
                </div>
                <div class="text-sm text-gray-500 dark:text-gray-400">
                  {{ user.city }}, {{ user.country }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                {{ user.email }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                {{ user.company || '-' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <select
                  :value="user.user_type"
                  @change="updateUserType(user, $event.target.value)"
                  class="text-sm border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700"
                >
                  <option value="user">{{ t('admin.user') }}</option>
                  <option value="client">{{ t('admin.client') }}</option>
                </select>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <button
                  @click="toggleUserStatus(user)"
                  :class="[
                    'px-3 py-1 text-xs font-semibold rounded-full',
                    user.is_active 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  ]"
                >
                  {{ user.is_active ? t('admin.active') : t('admin.inactive') }}
                </button>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button
                  @click="deleteUser(user)"
                  class="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Create Admin User Modal -->
    <div v-if="showCreateModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ t('admin.create_user') }}
            </h2>
            <button @click="showCreateModal = false" class="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form @submit.prevent="createAdminUser" class="space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input v-model="newUser.full_name" type="text" required class="input-field" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input v-model="newUser.email" type="email" required class="input-field" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Identity Card
                </label>
                <input v-model="newUser.identity_card" type="text" required class="input-field" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  City
                </label>
                <input v-model="newUser.city" type="text" required class="input-field" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Role
                </label>
                <select v-model="newUser.role" class="input-field">
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password
                </label>
                <input v-model="newUser.password" type="password" required minlength="8" class="input-field" />
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Confirm Password
                </label>
                <input v-model="newUser.password_confirmation" type="password" required minlength="8" class="input-field" />
              </div>
            </div>

            <div class="flex justify-end space-x-3 mt-6">
              <button type="button" @click="showCreateModal = false" class="btn-secondary">
                {{ t('common.cancel') }}
              </button>
              <button type="submit" class="btn-primary">
                {{ t('common.save') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>