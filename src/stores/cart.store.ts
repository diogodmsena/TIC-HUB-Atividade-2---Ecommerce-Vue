import { defineStore } from 'pinia'
import { Cart } from '../model/cart.model'
import { Product } from '../model/product.model'

export const useCartStore = defineStore('cartStore', {
  // state: a instância da Model Cart, que gerencia os itens do carrinho e seus cálculos
  state: () => ({
    cart: new Cart(),
  }),

  // getters: Equivalentes às "computed properties", devolvem dados derivados
  getters: {
    items: (state) => state.cart.items,
    totalItems: (state) => state.cart.getTotalItems(),
    finalPrice: (state) => state.cart.getFinalPrice(),
  },

  // actions: Equivalentes aos "methods", funções que alteram o estado
  actions: {
    addItem(product: Product, quantity: number = 1) {
      this.cart.addItem(product, quantity)
    },
    removeUnit(productId: string | number) {
      this.cart.removeUnit(productId)
    },
    removeItem(productId: string | number) {
      this.cart.removeItem(productId)
    },
    clearCart() {
      this.cart.items = []
    },
  },
})
