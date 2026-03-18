<template>
  <div class="product-detail max-w-4xl mx-auto">
    <Button
      label="Voltar para a Loja"
      icon="pi pi-arrow-left"
      text
      class="mb-6"
      @click="$router.push('/')"
    />

    <Card v-if="product" class="shadow-xl rounded-2xl overflow-hidden bg-white dark:bg-gray-800">
      <template #content>
        <div class="flex flex-col md:flex-row gap-8 items-center p-4">
          <div
            class="w-full md:w-1/2 bg-gray-100 dark:bg-gray-700 h-64 rounded-xl flex items-center justify-center"
          >
            <i class="pi pi-image text-6xl text-gray-300 dark:text-gray-500"></i>
          </div>

          <div class="w-full md:w-1/2 flex flex-col gap-4">
            <span
              class="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full w-max dark:bg-blue-900 dark:text-blue-300"
            >
              {{ product.category.title }}
            </span>
            <h1 class="text-4xl font-extrabold text-gray-900 dark:text-white">
              {{ product.name }}
            </h1>
            <p class="text-gray-500 dark:text-gray-400">
              Descrição detalhada do produto. Aqui você pode simular textos maiores trazidos da API
              para preencher a tela de detalhes.
            </p>
            <div class="text-3xl font-bold text-green-600 dark:text-green-400 mt-4">
              R$ {{ product.price.toFixed(2) }}
            </div>

            <Button
              label="Adicionar ao Carrinho"
              icon="pi pi-cart-plus"
              size="large"
              class="mt-4"
              @click="handleAddToCart"
            />
          </div>
        </div>
      </template>
    </Card>

    <div v-else class="text-center py-12">
      <h2 class="text-2xl font-bold text-gray-700 dark:text-gray-300">Produto não encontrado.</h2>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { Product } from '../model/product.model'
import Card from 'primevue/card'
import Button from 'primevue/button'
import { mapActions } from 'pinia'
import { useCartStore } from '../stores/cart.store'

export default defineComponent({
  name: 'ProductDetailView',
  // eslint-disable-next-line vue/no-reserved-component-names
  components: { Card, Button },
  data() {
    return {
      product: null as Product | null,
    }
  },
  methods: {
    ...mapActions(useCartStore, ['addItem']),

    handleAddToCart() {
      if (this.product) {
        this.addItem(this.product) // Adiciona no carrinho (Pinia)

        // Chamada do Toast!
        this.$toast.add({
          severity: 'success',
          summary: 'Adicionado!',
          detail: `${this.product.name} foi para o carrinho.`,
          life: 3000, // Some após 3 segundos
        })
      }
    },
  },
  mounted() {
    // 1. Pega o ID que veio na URL (ex: /produto/2)
    const routeId = Number(this.$route.params.id)

    // 2. Simula uma busca no banco de dados / API baseada no ID
    const mockDatabase = [
      new Product(1, 'Notebook Pro', 5500, { id: 1, title: 'Eletrônicos' }),
      new Product(2, 'Mouse Sem Fio', 120, { id: 1, title: 'Eletrônicos' }),
      new Product(3, 'Teclado Mecânico', 350, { id: 1, title: 'Eletrônicos' }),
      new Product(4, 'Monitor 27"', 1800, { id: 1, title: 'Eletrônicos' }),
    ]

    this.product = mockDatabase.find((p) => p.id === routeId) || null
  },
})
</script>
