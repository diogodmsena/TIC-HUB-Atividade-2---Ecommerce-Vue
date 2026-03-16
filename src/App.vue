<script lang="ts">
import { defineComponent } from 'vue'
import ProductCard from './components/ProductCard.vue'
import { Product } from './model/product.model'
import { Cart } from './model/cart.model'

// Componentes do PrimeVue
import Card from 'primevue/card'
import Button from 'primevue/button'
import DataView from 'primevue/dataview'
import InputNumber from 'primevue/inputnumber'
import ConfirmDialog from 'primevue/confirmdialog'

export default defineComponent({
  name: 'App',
  components: {
    ProductCard,
    Card,
    // eslint-disable-next-line vue/no-reserved-component-names
    Button,
    DataView,
    InputNumber,
    ConfirmDialog,
  },
  data() {
    return {
      products: [
        new Product(1, 'Notebook Pro', 5500, { id: 1, title: 'Eletrônicos' }),
        new Product(2, 'Mouse Sem Fio', 120, { id: 1, title: 'Eletrônicos' }),
        new Product(3, 'Teclado Mecânico', 350, { id: 1, title: 'Eletrônicos' }),
        new Product(4, 'Monitor 27"', 1800, { id: 1, title: 'Eletrônicos' }),
      ] as Product[],
      cart: new Cart(),
      isDark: false,
    }
  },
  computed: {
    totalItems(): number {
      return this.cart.getTotalItems()
    },
    finalPrice(): number {
      return this.cart.getFinalPrice()
    },
  },

  mounted() {
    // Quando o app carrega, verifica se o usuário já salvou preferência
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      this.isDark = true
      document.documentElement.classList.add('dark')
    }
  },

  methods: {
    handleAddToCart(product: Product) {
      this.cart.addItem(product)
    },
    updateQuantity(productId: string | number, newQuantity: number) {
      // Garante que a model de domínio atualize a quantidade com segurança
      const item = this.cart.items.find((i) => i.product.id === productId)
      if (item) item.quantity = newQuantity || 1
    },
    confirmClearCart() {
      // Desafio: Confirmação de exclusão
      this.$confirm.require({
        message: 'Tem certeza de que deseja remover todos os itens do carrinho?',
        header: 'Confirmação',
        icon: 'pi pi-exclamation-triangle',
        acceptLabel: 'Sim, limpar',
        rejectLabel: 'Cancelar',
        acceptClass: 'p-button-danger',
        accept: () => {
          this.cart.items = []
        },
      })
    },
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

<template>
  <div
    class="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-8 transition-colors duration-300"
  >
    <ConfirmDialog></ConfirmDialog>

    <header class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold flex items-center gap-3">
        <i class="pi pi-shopping-cart text-3xl text-blue-600"></i>
        Meu E-commerce
      </h1>

      <Button
        :icon="isDark ? 'pi pi-sun' : 'pi pi-moon'"
        rounded
        text
        aria-label="Alternar Tema"
        @click="toggleDarkMode"
        :class="isDark ? 'text-yellow-400' : 'text-gray-600 dark:text-gray-300'"
      />
    </header>

    <div class="flex flex-col lg:flex-row gap-8 items-start w-full">
      <main class="flex-1 w-full min-w-0">
        <h2 class="text-2xl font-semibold mb-6 border-b pb-2 dark:border-gray-700">Vitrine</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-4">
          <div v-for="product in products" :key="product.id">
            <ProductCard :product="product" @add-to-cart="handleAddToCart" />
          </div>
        </div>
      </main>

      <aside class="w-full lg:w-[400px] xl:w-[450px] shrink-0 flex flex-col gap-4 p-4">
        <h2 class="text-2xl font-semibold mb-4 border-b pb-2 dark:border-gray-700">Carrinho</h2>
        <Card
          v-if="cart.items.length === 0"
          class="shadow-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
        >
          <template #content>
            <div
              class="text-center text-gray-500 dark:text-gray-400 py-12 flex flex-col items-center gap-4"
            >
              <i class="pi pi-box text-5xl opacity-50"></i>
              <p class="text-lg">Seu carrinho está vazio.</p>
              <p class="text-sm">Adicione produtos para começar!</p>
            </div>
          </template>
        </Card>

        <div v-else class="flex flex-col gap-4">
          <Card
            class="shadow-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
          >
            <template #content>
              <div class="flex justify-between items-center mb-3 text-lg">
                <span class="font-medium">Total de Itens:</span>
                <span class="bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full">{{
                  totalItems
                }}</span>
              </div>
              <div
                class="flex justify-between items-center text-2xl font-bold text-green-600 dark:text-green-400"
              >
                <span>Total:</span>
                <span>R$ {{ finalPrice.toFixed(2) }}</span>
              </div>
              <Button
                label="Limpar Carrinho"
                icon="pi pi-trash"
                severity="danger"
                outlined
                class="w-full mt-6"
                @click="confirmClearCart"
              />
            </template>
          </Card>

          <DataView
            :value="cart.items"
            class="shadow-sm rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700"
          >
            <template #list="slotProps">
              <div class="flex flex-col bg-white dark:bg-gray-800">
                <div
                  v-for="item in slotProps.items"
                  :key="item.product.id"
                  class="p-4 border-b last:border-b-0 border-gray-100 dark:border-gray-700 flex justify-between items-center gap-4"
                >
                  <div class="flex-1 min-w-0">
                    <div class="font-bold text-gray-800 dark:text-gray-100 truncate">
                      {{ item.product.name }}
                    </div>
                    <div class="text-sm text-gray-500 dark:text-gray-400">
                      R$ {{ item.product.price.toFixed(2) }} un
                    </div>
                  </div>

                  <div class="flex items-center gap-2 shrink-0">
                    <InputNumber
                      v-model="item.quantity"
                      inputId="horizontal-buttons"
                      showButtons
                      buttonLayout="horizontal"
                      :step="1"
                      :min="1"
                      inputClass="w-10 text-center"
                      @update:modelValue="updateQuantity(item.product.id, $event)"
                    >
                      <template #incrementbuttonicon>
                        <span class="pi pi-plus text-sm" />
                      </template>
                      <template #decrementbuttonicon>
                        <span class="pi pi-minus text-sm" />
                      </template>
                    </InputNumber>

                    <Button
                      icon="pi pi-times"
                      severity="danger"
                      text
                      rounded
                      aria-label="Remover"
                      @click="cart.removeItem(item.product.id)"
                    />
                  </div>
                </div>
              </div>
            </template>
          </DataView>
        </div>
      </aside>
    </div>
  </div>
</template>
