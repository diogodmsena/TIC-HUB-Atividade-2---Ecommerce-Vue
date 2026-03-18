<template>
  <div class="checkout-view max-w-5xl mx-auto">
    <h2 class="text-3xl font-bold mb-8 text-gray-800 dark:text-white flex items-center gap-3">
      <i class="pi pi-check-circle text-green-500"></i> Finalizar Compra
    </h2>

    <div class="flex flex-col lg:flex-row gap-8">
      <div class="flex-1">
        <Card
          class="shadow-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
        >
          <template #title>Seus Itens</template>
          <template #content>
            <ul class="divide-y divide-gray-200 dark:divide-gray-700">
              <li
                v-for="item in items"
                :key="item.product.id"
                class="py-4 flex justify-between items-center"
              >
                <div>
                  <p class="font-bold text-lg dark:text-white">{{ item.product.name }}</p>
                  <p class="text-sm text-gray-500">Quantidade: {{ item.quantity }}</p>
                </div>
                <div class="font-bold text-gray-700 dark:text-gray-300">
                  R$ {{ (item.product.price * item.quantity).toFixed(2) }}
                </div>
              </li>
            </ul>
            <div v-if="items.length === 0" class="text-center py-6 text-gray-500">
              Carrinho vazio.
            </div>
          </template>
        </Card>
      </div>

      <div class="w-full lg:w-96 shrink-0">
        <Card class="shadow-md bg-gray-50 dark:bg-gray-800 border-t-4 border-blue-500">
          <template #title>Resumo do Pedido</template>
          <template #content>
            <div class="flex justify-between py-2 text-gray-600 dark:text-gray-300">
              <span>Subtotal ({{ totalItems }} itens)</span>
              <span>R$ {{ finalPrice.toFixed(2) }}</span>
            </div>
            <div
              class="flex justify-between py-2 text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 mb-4"
            >
              <span>Frete</span>
              <span class="text-green-500 font-bold">Grátis</span>
            </div>
            <div
              class="flex justify-between py-2 text-2xl font-bold text-gray-900 dark:text-white mb-6"
            >
              <span>Total</span>
              <span>R$ {{ finalPrice.toFixed(2) }}</span>
            </div>

            <Button
              label="Confirmar Pagamento"
              icon="pi pi-lock"
              class="w-full"
              size="large"
              severity="success"
            />
          </template>
        </Card>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import { mapState, mapActions } from 'pinia'
import { useCartStore } from '../stores/cart.store'

export default defineComponent({
  name: 'CheckoutView',
  components: { Card, Button },
  computed: {
    // Trazemos as variáveis reativas da store para o componente
    ...mapState(useCartStore, ['items', 'totalItems', 'finalPrice']),
  },
  methods: {
    ...mapActions(useCartStore, ['clearCart']),
  },
})
</script>
