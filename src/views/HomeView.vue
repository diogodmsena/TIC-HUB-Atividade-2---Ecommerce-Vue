<template>
  <div class="home-view">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-3xl font-bold text-gray-800 dark:text-white">Nossa Vitrine</h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div v-for="product in products" :key="product.id">
        <ProductCard :product="product" @add-to-cart="handleAddToCart" />

        <Button
          label="Ver Detalhes"
          icon="pi pi-search"
          text
          class="w-full mt-2"
          @click="goToDetail(product.id)"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { Product } from '../model/product.model'
import Button from 'primevue/button'
import { mapActions } from 'pinia'
import { useCartStore } from '../stores/cart.store'

export default defineComponent({
  name: 'HomeView',
  // eslint-disable-next-line vue/no-reserved-component-names
  components: { ProductCard, Button },
  data() {
    return {
      products: [
        new Product(1, 'Notebook Pro', 5500, { id: 1, title: 'Eletrônicos' }),
        new Product(2, 'Mouse Sem Fio', 120, { id: 1, title: 'Eletrônicos' }),
        new Product(3, 'Teclado Mecânico', 350, { id: 1, title: 'Eletrônicos' }),
        new Product(4, 'Monitor 27"', 1800, { id: 1, title: 'Eletrônicos' }),
      ] as Product[],
    }
  },
  methods: {
    // Mapeia a ação da store diretamente para o componente
    ...mapActions(useCartStore, ['addItem']),

    handleAddToCart(product: Product) {
      this.addItem(product)

      this.$toast.add({
        severity: 'success',
        summary: 'Sucesso',
        detail: `${product.name} adicionado ao carrinho!`,
        life: 3000,
      })
    },
    goToDetail(id: number | string) {
      this.$router.push(`/produto/${id}`)
    },
  },
})
</script>
