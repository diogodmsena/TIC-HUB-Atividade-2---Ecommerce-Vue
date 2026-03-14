<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import { Product } from '../model/product.model'

export default defineComponent({
  name: 'ProductCard',
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true,
    },
  },
  emits: ['add-to-cart'],
  methods: {
    onAddClick() {
      // passando o produto como payload
      this.$emit('add-to-cart', this.product)
    },
  },
})
</script>

<template>
  <div class="product-card">
    <h3>{{ product.name }}</h3>
    <span class="category-badge">{{ product.category.title }}</span>
    <p class="price">R$ {{ product.price.toFixed(2) }}</p>
    <button @click="onAddClick">Adicionar ao Carrinho</button>
  </div>
</template>

<style scoped>
.product-card {
  border: 1px solid #ccc;
  padding: 16px;
  border-radius: 8px;
  width: 250px;
  text-align: center;
}
.category-badge {
  background: #eee;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.8em;
}
.price {
  font-weight: bold;
  font-size: 1.2em;
  color: #2c3e50;
}
</style>
