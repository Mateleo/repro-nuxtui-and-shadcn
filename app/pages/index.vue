<script lang="ts" setup>
import { ref } from "vue";

const stats = ref([
  { label: "Total Users", value: "1,234", icon: "i-heroicons-users", color: "primary" as const },
  { label: "Revenue", value: "$45,678", icon: "i-heroicons-currency-dollar", color: "success" as const },
  { label: "Orders", value: "89", icon: "i-heroicons-shopping-cart", color: "warning" as const },
  { label: "Conversion", value: "12.5%", icon: "i-heroicons-chart-bar", color: "error" as const },
]);

const recentActivity = ref([
  { user: "John Doe", action: "purchased a subscription", time: "2 min ago", status: "success" as const },
  { user: "Jane Smith", action: "signed up", time: "15 min ago", status: "success" as const },
  { user: "Bob Wilson", action: "cancelled order", time: "1 hour ago", status: "warning" as const },
  { user: "Alice Brown", action: "updated profile", time: "3 hours ago", status: "info" as const },
]);

const progressValue = ref(65);
</script>

<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold">Dashboard</h1>
        <p class="text-gray-500 mt-1">Welcome back! Here's what's happening.</p>
      </div>
      <UButton icon="i-heroicons-plus" size="lg">New Project</UButton>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <UCard v-for="stat in stats" :key="stat.label">
        <div class="flex items-center gap-4">
          <div :class="[stat.icon, 'text-3xl']"></div>
          <div>
            <p class="text-sm text-gray-500">{{ stat.label }}</p>
            <p class="text-2xl font-bold">{{ stat.value }}</p>
          </div>
        </div>
      </UCard>
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Progress Card -->
      <UCard class="lg:col-span-2">
        <template #header>
          <h2 class="text-lg font-semibold">Progress Overview</h2>
        </template>
        <div class="space-y-4">
          <div>
            <div class="flex justify-between mb-2">
              <span class="text-sm font-medium">Project Completion</span>
              <span class="text-sm text-gray-500">{{ progressValue }}%</span>
            </div>
            <UProgress :model-value="progressValue" size="md" color="primary" />
          </div>
          <div>
            <div class="flex justify-between mb-2">
              <span class="text-sm font-medium">Team Velocity</span>
              <span class="text-sm text-gray-500">78%</span>
            </div>
            <UProgress :model-value="78" size="md" color="success" />
          </div>
          <div>
            <div class="flex justify-between mb-2">
              <span class="text-sm font-medium">Bug Resolution</span>
              <span class="text-sm text-gray-500">45%</span>
            </div>
            <UProgress :model-value="45" size="md" color="warning" />
          </div>
        </div>
        <template #footer>
          <div class="flex gap-2">
            <UButton color="neutral" variant="ghost" icon="i-heroicons-arrow-path" />
            <UButton color="primary" icon="i-heroicons-plus">Add Task</UButton>
          </div>
        </template>
      </UCard>

      <!-- Recent Activity Card -->
      <UCard>
        <template #header>
          <div class="flex justify-between items-center">
            <h2 class="text-lg font-semibold">Recent Activity</h2>
            <UBadge color="neutral" variant="subtle">4 new</UBadge>
          </div>
        </template>
        <div class="space-y-4">
          <div v-for="activity in recentActivity" :key="activity.user" class="flex items-start gap-3">
            <UAvatar :text="activity.user.charAt(0)" size="xs" />
            <div class="flex-1 min-w-0">
              <p class="text-sm">
                <span class="font-medium">{{ activity.user }}</span>
                <span class="text-gray-500"> {{ activity.action }}</span>
              </p>
              <p class="text-xs text-gray-400">{{ activity.time }}</p>
            </div>
            <UBadge :color="activity.status" variant="subtle" size="xs">
              {{ activity.status }}
            </UBadge>
          </div>
        </div>
        <template #footer>
          <UButton block color="neutral" variant="ghost">View All Activity</UButton>
        </template>
      </UCard>
    </div>

    <!-- Quick Actions -->
    <UCard>
      <template #header>
        <h2 class="text-lg font-semibold">Quick Actions</h2>
      </template>
      <div class="flex flex-wrap gap-3">
        <UButton icon="i-heroicons-user-plus" color="neutral">Add User</UButton>
        <UButton icon="i-heroicons-document-plus" color="neutral">Create Report</UButton>
        <UButton icon="i-heroicons-bell" color="neutral">Notifications</UButton>
        <UButton icon="i-heroicons-cog-6-tooth" color="neutral">Settings</UButton>
        <UButton icon="i-heroicons-question-mark-circle" color="neutral">Help</UButton>
      </div>
    </UCard>
  </div>
</template>
