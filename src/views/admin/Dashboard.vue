<script setup>
import { ref, onMounted } from 'vue'
import { adminAPI } from '@/services/api'
import { useI18n } from '@/i18n'

const { t } = useI18n()

const stats = ref({
  total_users: 0,
  total_clients: 0,
  total_products: 0,
  active_products: 0
})

const recentUsers = ref([])
const loading = ref(true)

const fetchDashboard = async () => {
  loading.value = true
  try {
    const response = await adminAPI.dashboard()
    stats.value = response.data.data.stats
    recentUsers.value = response.data.data.recent_users
  } catch (err) {
    console.error('Failed to fetch dashboard:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchDashboard()
})

const statCards = [
  { key: 'total_users', label: t('admin.total_users'), icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', color: 'primary' },
  { key: 'total_clients', label: t('admin.total_clients'), icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', color: 'green' },
  { key: 'total_products', label: t('admin.total_products'), icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', color: 'purple' },
  { key: 'active_products', label: t('admin.active_products'), icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'blue' }
]
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">
      {{ t('admin.dashboard') }}
    </h1>

    <div v-if="loading" class="flex justify-center items-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>

    <div v-else>
      <!-- Stats Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div
          v-for="stat in statCards"
          :key="stat.key"
          class="card hover:shadow-lg transition-shadow duration-200"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">
                {{ stat.label }}
              </p>
              <p class="text-3xl font-bold text-gray-900 dark:text-white">
                {{ stats[stat.key] }}
              </p>
            </div>
            <div :class="`p-3 rounded-full bg-${stat.color}-100 dark:bg-${stat.color}-900`">
              <svg :class="`w-8 h-8 text-${stat.color}-600 dark:text-${stat.color}-400`" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="stat.icon" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Users -->
      <div class="card">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Recent Users
        </h2>
        
        <div v-if="recentUsers.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
          No users registered yet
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
                  {{ t('admin.type') }}
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="user in recentUsers" :key="user.id">
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {{ user.full_name }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                  {{ user.email }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="[
                    'px-2 py-1 text-xs font-semibold rounded-full',
                    user.user_type === 'client' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                  ]">
                    {{ user.user_type }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                  {{ new Date(user.created_at).toLocaleDateString() }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>