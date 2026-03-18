<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
    <Toast />
    <Menubar
      :model="menuItems"
      class="border-none rounded-none shadow-md px-8 py-4 dark:bg-gray-800"
    >
      <template #item="{ item, props }">
        <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
          <a :href="href" v-bind="props.action" @click="navigate">
            <span :class="item.icon" />
            <span class="ml-2">{{ item.label }}</span>
          </a>
        </router-link>
        <a v-else :href="item.url" v-bind="props.action">
          <span :class="item.icon" />
          <span class="ml-2">{{ item.label }}</span>
        </a>
      </template>

      <template #end>
        <Button
          :icon="isDark ? 'pi pi-sun' : 'pi pi-moon'"
          rounded
          text
          aria-label="Alternar Tema"
          @click="toggleDarkMode"
          :class="isDark ? 'text-yellow-400' : 'text-gray-600 dark:text-gray-300'"
        />
      </template>
    </Menubar>

    <div class="p-8">
      <router-view></router-view>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Menubar from 'primevue/menubar'
import Button from 'primevue/button'
import Toast from 'primevue/toast'

export default defineComponent({
  name: 'ConsumerLayout',
  // eslint-disable-next-line vue/no-reserved-component-names
  components: { Menubar, Button, Toast },
  data() {
    return {
      menuItems: [
        { label: 'Vitrine', icon: 'pi pi-home', route: '/' },
        { label: 'Carrinho', icon: 'pi pi-shopping-cart', route: '/checkout' },
        { label: 'Área Admin', icon: 'pi pi-cog', route: '/admin' },
      ],
      isDark: false,
    }
  },
  mounted() {
    // verificação do localStorage quando o Layout carregar
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      this.isDark = true
      document.documentElement.classList.add('dark')
    }
  },
  methods: {
    // função de alternar o tema
    toggleDarkMode() {
      this.isDark = !this.isDark
      const htmlElement = document.documentElement

      if (this.isDark) {
        htmlElement.classList.add('dark')
        localStorage.setItem('theme', 'dark')
      } else {
        htmlElement.classList.remove('dark')
        localStorage.setItem('theme', 'light')
      }
    },
  },
})
</script>
