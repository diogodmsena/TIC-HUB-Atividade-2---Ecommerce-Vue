<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import { Product } from '../model/product.model'
import Card from 'primevue/card'
import Button from 'primevue/button'

export default defineComponent({
  name: 'ProductCard',
  // eslint-disable-next-line vue/no-reserved-component-names
  components: { Card, Button },
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true,
    },
  },
  emits: ['add-to-cart'],
  methods: {
    onAddClick() {
      this.$emit('add-to-cart', this.product)
    },
  },
})
</script>

<template>
  <Card class="shadow-lg rounded-xl overflow-hidden flex flex-col h-full bg-white dark:bg-gray-800">
    <template #title>
      <div class="text-lg font-bold text-gray-800 dark:text-gray-100">
        {{ product.name }}
      </div>
    </template>
    <template #subtitle>
      <span
        class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300"
      >
        {{ product.category.title }}
      </span>
    </template>
    <template #content>
      <p class="text-2xl font-extrabold text-gray-900 dark:text-white my-4">
        R$ {{ product.price.toFixed(2) }}
      </p>
    </template>
    <template #footer>
      <Button label="Adicionar" icon="pi pi-shopping-cart" class="w-full" @click="onAddClick" />
    </template>
  </Card>
</template>
