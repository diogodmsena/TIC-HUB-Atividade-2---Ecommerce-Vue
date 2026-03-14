<script lang="ts">
import { defineComponent } from 'vue'
import ProductCard from './components/ProductCard.vue'
import { Product } from './model/product.model'
import { Cart } from './model/cart.model'

export default defineComponent({
  name: 'App',
  components: {
    ProductCard,
  },
  data() {
    return {
      // Mock de produtos
      products: [
        new Product(1, 'Notebook Pro', 5500, { id: 1, title: 'Eletrônicos' }),
        new Product(2, 'Mouse Sem Fio', 120, { id: 1, title: 'Eletrônicos' }),
        new Product(3, 'Teclado Mecânico', 350, { id: 1, title: 'Eletrônicos' }),
        new Product(4, 'Monitor 27"', 1800, { id: 1, title: 'Eletrônicos' }),
      ] as Product[],

      // Instanciando a Model rica diretamente
      cart: new Cart(),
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
  methods: {
    handleAddToCart(product: Product) {
      this.cart.addItem(product)
    },
  },
})
</script>

<template>
  <div id="app">
    <h1>🛒 Meu E-commerce</h1>

    <div class="main-container">
      <section class="products-section">
        <h2>Produtos</h2>
        <div class="product-grid">
          <ProductCard
            v-for="product in products"
            :key="product.id"
            :product="product"
            @add-to-cart="handleAddToCart"
          />
        </div>
      </section>

      <aside class="cart-section">
        <h2>Resumo do Carrinho</h2>

        <div class="cart-totals">
          <p><strong>Total de Itens:</strong> {{ totalItems }}</p>
          <p><strong>Preço Final:</strong> R$ {{ finalPrice.toFixed(2) }}</p>
        </div>

        <hr />

        <ul class="cart-items" v-if="cart.items.length > 0">
          <li v-for="item in cart.items" :key="item.product.id">
            <div class="item-info">{{ item.product.name }} (x{{ item.quantity }})</div>
            <div class="item-actions">
              <button @click="cart.removeUnit(item.product.id)">-</button>
              <button @click="cart.addItem(item.product)">+</button>
              <button @click="cart.removeItem(item.product.id)" class="delete-btn">Excluir</button>
            </div>
          </li>
        </ul>
        <p v-else>Seu carrinho está vazio.</p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.main-container {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}
.product-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.cart-section {
  flex: 0 0 300px;
  background: #f9f9f9;
  padding: 16px;
  border-radius: 8px;
}
.cart-items {
  list-style-type: none;
  padding: 0;
}
.cart-items li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid #ddd;
}
.item-actions button {
  margin-left: 4px;
}
.delete-btn {
  background-color: #ff4d4f;
  color: white;
  border: none;
  border-radius: 4px;
}
</style>
