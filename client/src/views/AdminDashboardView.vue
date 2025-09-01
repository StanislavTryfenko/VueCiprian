<template>
  <v-app>
    <section class="flex h-[calc(100vh-80px)] bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100">
      <!-- Animated Toggle Sidebar Button -->
      <v-btn
        icon
        class="absolute top-4 left-4 z-10 !bg-white !shadow-md hover:!bg-blue-50 transition-all"
        @click="toggleSidebar"
        elevation="1"
        size="large"
      >
        <v-icon :icon="sidebarVisible ? 'mdi-menu-open' : 'mdi-menu'" class="text-blue-700"></v-icon>
      </v-btn>
      
      <!-- Sidebar -->
      <v-navigation-drawer
        v-model="sidebarVisible"
        :permanent="false"
        :temporary="!sidebarVisible"
        width="320"
        class="!bg-blue-50 !border-r !border-blue-200 !shadow-lg"
        elevation="2"
      >
        <div class="!px-6 !py-4">
          <div class="!flex !items-center !mb-6">
            <v-icon icon="mdi-view-dashboard-variant" size="x-large" class="!text-blue-700 !mr-3"></v-icon>
            <h2 class="!text-2xl !font-bold !text-blue-800">Admin Dashboard</h2>
          </div>
          
          <!-- Improved sidebar with proper Vuetify structure -->
          <v-list v-model:opened="openedGroups" class="!bg-transparent">
            <template v-for="(item, i) in sidebarItems" :key="`sidebar-${i}`">
              <!-- Items with children (groups) -->
              <v-list-group 
                v-if="item.children"
                :value="item.label"
                class="!mb-1"
              >
                <template v-slot:activator="{ props }">
                  <v-list-item
                    v-bind="props"
                    :prepend-icon="item.icon"
                    :title="item.label"
                    class="!font-semibold !text-blue-800 !rounded-lg !bg-blue-100 hover:!bg-blue-200"
                    color="blue-900"
                    :base-color="openedGroups.includes(item.label) ? 'blue-900' : 'blue-700'"
                  >
                    <!-- Indicatore per elementi con figli (primo livello) -->
                    <template v-slot:append>
                      <v-icon class="!text-blue-700" :icon="openedGroups.includes(item.label) ? 'mdi-chevron-down' : 'mdi-chevron-right'"></v-icon>
                    </template>
                  </v-list-item>
                </template>

                <template v-for="(child, j) in item.children" :key="`child-${i}-${j}`">
                  <!-- Nested subgroups -->
                  <v-list-group
                    v-if="child.children"
                    :value="child.label"
                    class="!ml-2"
                  >
                    <template v-slot:activator="{ props }">
                      <v-list-item
                        v-bind="props"
                        :prepend-icon="child.icon"
                        :title="child.label"
                        class="!font-medium !text-blue-700 !rounded-lg !bg-blue-50 hover:!bg-blue-100"
                      >
                        <!-- Indicatore per elementi con figli (secondo livello) -->
                        <template v-slot:append>
                          <div class="!flex !items-center">
                            <v-chip size="x-small" color="blue-100" class="!mr-2">
                              <span class="!text-xs !text-blue-500">{{ child.children.length }}</span>
                            </v-chip>
                            <v-icon size="small" class="!text-blue-600" :icon="openedGroups.includes(child.label) ? 'mdi-chevron-down' : 'mdi-chevron-right'"></v-icon>
                          </div>
                        </template>
                      </v-list-item>
                    </template>

                    <!-- Deepest level items -->
                    <v-list-item
                      v-for="(subchild, k) in child.children"
                      :key="`subitem-${i}-${j}-${k}`"
                      :prepend-icon="subchild.icon"
                      :title="subchild.label"
                      class="!text-blue-600 !ml-4 !border-l-2 !border-blue-200 !pl-4 hover:!bg-blue-50 !rounded-r-lg"
                    >
                      <!-- Indicatore per elementi di terzo livello -->
                      <template v-slot:append>
                        <v-icon size="x-small" class="!text-blue-400 !opacity-70">mdi-radiobox-blank</v-icon>
                      </template>
                    </v-list-item>
                  </v-list-group>

                  <!-- Regular child items -->
                  <v-list-item 
                    v-else
                    :prepend-icon="child.icon"
                    :title="child.label"
                    class="!text-blue-600 !ml-4 hover:!bg-blue-50 !rounded-lg"
                  >
                    <!-- Indicatore per elementi figlio senza figli -->
                    <template v-slot:append>
                      <v-icon size="x-small" class="!text-blue-400">mdi-arrow-right-thin</v-icon>
                    </template>
                  </v-list-item>
                </template>
              </v-list-group>

              <!-- Regular top-level items -->
              <v-list-item 
                v-else 
                :prepend-icon="item.icon"
                :title="item.label"
                class="!font-semibold !text-blue-800 !rounded-lg hover:!bg-blue-100 !mb-1"
              >
                <!-- Indicatore per elementi senza figli -->
                <template v-slot:append>
                  <v-btn
                    icon
                    variant="text"
                    size="small"
                    class="!text-blue-600"
                    :ripple="false"
                  >
                    <v-icon size="small">mdi-arrow-right</v-icon>
                  </v-btn>
                </template>
              </v-list-item>
            </template>
          </v-list>

          <!-- User info section at bottom of sidebar -->
          <div class="!absolute !bottom-0 !left-0 !right-0 !p-4 !bg-blue-100 !border-t !border-blue-200">
            <div class="!flex !items-center">
              <v-avatar color="blue-700" class="!mr-3">
                <span class="!text-white">AP</span>
              </v-avatar>
              <div>
                <div class="!font-medium !text-blue-800">Admin Panel</div>
                <div class="!text-xs !text-blue-600">Online</div>
              </div>
              <v-spacer></v-spacer>
              <v-btn icon variant="text" size="small" class="!text-blue-700 !bg-blue-50 hover:!bg-blue-200">
                <v-icon>mdi-cog</v-icon>
              </v-btn>
            </div>
          </div>
        </div>
      </v-navigation-drawer>

      <!-- Main dashboard content -->
      <div class="flex-1 flex flex-col px-10 py-8 overflow-auto">
        <h1 class="text-3xl font-bold text-blue-900 mb-6">Benvenuto nella Dashboard Admin</h1>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          <v-card
            v-for="card in dashboardCards"
            :key="card.title"
            class="rounded-xl shadow-lg border border-blue-200 hover:shadow-xl transition-all transform hover:-translate-y-1"
            elevation="4"
          >
            <v-card-title class="text-lg font-bold text-blue-700">
              <v-icon :icon="card.icon" class="mr-2"></v-icon>
              {{ card.title }}
            </v-card-title>
            <v-card-text>
              <div class="text-4xl font-extrabold text-blue-900">{{ card.value }}</div>
              <div class="text-sm text-gray-500 mt-2">{{ card.description }}</div>
            </v-card-text>
          </v-card>
        </div>
        <v-card class="rounded-xl shadow-lg border border-blue-200" elevation="4">
          <v-card-title class="text-lg font-bold text-blue-700">
            <v-icon icon="mdi-account-multiple" class="mr-2"></v-icon>
            Ultimi utenti registrati
          </v-card-title>
          <v-card-text>
            <v-table>
              <thead>
                <tr>
                  <th class="text-left text-blue-700">Nome</th>
                  <th class="text-left text-blue-700">Email</th>
                  <th class="text-left text-blue-700">Ruolo</th>
                  <th class="text-right text-blue-700">Azioni</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in users" :key="user.email" class="hover:bg-blue-50 transition">
                  <td>
                    <div class="flex items-center">
                      <v-avatar size="30" class="mr-2" :color="getUserColor(user.role)">
                        <span class="text-white text-xs">{{ getUserInitials(user.name) }}</span>
                      </v-avatar>
                      {{ user.name }}
                    </div>
                  </td>
                  <td>{{ user.email }}</td>
                  <td>
                    <v-chip :color="user.role === 'Admin' ? 'blue-darken-2' : (user.role === 'Editor' ? 'green-darken-1' : 'blue-grey')" class="text-white">
                      <v-icon size="x-small" start class="mr-1">
                        {{ user.role === 'Admin' ? 'mdi-shield-crown' : (user.role === 'Editor' ? 'mdi-pencil' : 'mdi-eye') }}
                      </v-icon>
                      {{ user.role }}
                    </v-chip>
                  </td>
                  <td class="text-right">
                    <v-btn icon variant="text" density="comfortable" size="small" class="mr-1 !text-amber-600">
                      <v-icon size="small">mdi-pencil</v-icon>
                    </v-btn>
                    <v-btn icon variant="text" density="comfortable" size="small" class="!text-red-500">
                      <v-icon size="small">mdi-delete</v-icon>
                    </v-btn>
                  </td>
                </tr>
              </tbody>
            </v-table>
          </v-card-text>
        </v-card>
      </div>
    </section>
  </v-app>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

/**
 * Controls the visibility of sidebar
 * @type {Ref<boolean>}
 * @description State for sidebar visibility toggle
 */
const sidebarVisible = ref(true)

/**
 * Controls which groups are opened in the sidebar
 * @type {Ref<string[]>}
 * @description Array of group names that should be opened
 */
const openedGroups = ref(['Gestione Utenti'])

/**
 * Toggle sidebar visibility
 * @param {void}
 * @returns {void}
 * @description Toggles the sidebar visibility state
 */
function toggleSidebar(): void {
  sidebarVisible.value = !sidebarVisible.value
  console.log('Sidebar visibility toggled:', sidebarVisible.value)
}

/**
 * Sidebar items with up to 3 levels of nesting.
 * @type {Array}
 */
const sidebarItems = [
  {
    label: 'Dashboard',
    icon: 'mdi-view-dashboard',
  },
  {
    label: 'Gestione Utenti',
    icon: 'mdi-account-multiple',
    children: [
      {
        label: 'Lista Utenti',
        icon: 'mdi-account-group',
      },
      {
        label: 'Ruoli',
        icon: 'mdi-shield-account',
        children: [
          { label: 'Admin', icon: 'mdi-account-key' },
          { label: 'Editor', icon: 'mdi-account-edit' },
          { label: 'Viewer', icon: 'mdi-account-search' },
        ],
      },
      {
        label: 'Permessi',
        icon: 'mdi-lock',
      },
    ],
  },
  {
    label: 'Statistiche',
    icon: 'mdi-chart-bar',
    children: [
      {
        label: 'Accessi',
        icon: 'mdi-login-variant',
      },
      {
        label: 'Report',
        icon: 'mdi-file-chart',
        children: [
          { label: 'Mensile', icon: 'mdi-calendar-month' },
          { label: 'Annuale', icon: 'mdi-calendar-year' },
        ],
      },
    ],
  },
  {
    label: 'Impostazioni',
    icon: 'mdi-cog',
  },
]

/**
 * Dummy dashboard cards data with icons
 * @type {Array}
 */
const dashboardCards = [
  { 
    title: 'Utenti Totali', 
    value: 1240, 
    description: 'Numero totale di utenti registrati.',
    icon: 'mdi-account-group'
  },
  { 
    title: 'Accessi Oggi', 
    value: 87, 
    description: 'Accessi effettuati oggi.',
    icon: 'mdi-login'
  },
  { 
    title: 'Nuovi Messaggi', 
    value: 12, 
    description: 'Messaggi non letti.',
    icon: 'mdi-email-alert'
  },
]

/**
 * Dummy users data for table.
 * @type {Array}
 */
const users = [
  { name: 'Mario Rossi', email: 'mario.rossi@email.com', role: 'Admin' },
  { name: 'Luca Bianchi', email: 'luca.bianchi@email.com', role: 'Editor' },
  { name: 'Anna Verdi', email: 'anna.verdi@email.com', role: 'Viewer' },
]

/**
 * Get user initials from full name.
 * @param {string} name - User's full name
 * @returns {string} - User's initials (first letter of first and last name)
 */
function getUserInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part.charAt(0))
    .join('')
    .toUpperCase();
}

/**
 * Get color for user avatar based on role.
 * @param {string} role - User's role
 * @returns {string} - Color name for avatar
 */
function getUserColor(role: string): string {
  switch(role) {
    case 'Admin': return 'blue-darken-2';
    case 'Editor': return 'green-darken-1';
    default: return 'blue-grey';
  }
}
</script>