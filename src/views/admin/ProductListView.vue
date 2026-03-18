<template>
  <div>
    <h2 class="text-3xl font-bold mb-2 text-slate-800 dark:text-white">Catálogo de Produtos</h2>
    <p class="text-slate-500 mb-6">Gerencie o estoque e os preços da loja.</p>

    <Card class="shadow-sm rounded-xl">
      <template #content>
        <DataTable :value="products" paginator :rows="5" tableStyle="min-width: 50rem">
          <Column field="id" header="Código" sortable></Column>
          <Column field="name" header="Nome do Produto" sortable></Column>
          <Column field="category.title" header="Categoria" sortable></Column>
          <Column header="Preço">
            <template #body="slotProps">
              <span class="font-bold text-green-600">R$ {{ slotProps.data.price.toFixed(2) }}</span>
            </template>
          </Column>
          <Column header="Ações">
            <template #body>
              <div class="flex gap-2">
                <Button icon="pi pi-pencil" severity="info" text rounded aria-label="Editar" />
                <Button icon="pi pi-trash" severity="danger" text rounded aria-label="Excluir" />
              </div>
            </template>
          </Column>
        </DataTable>
      </template>
    </Card>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { Product } from '../../model/product.model'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Card from 'primevue/card'
import Button from 'primevue/button'

export default defineComponent({
  name: 'ProductListView',
  // eslint-disable-next-line vue/no-reserved-component-names
  components: { DataTable, Column, Card, Button },
  data() {
    return {
      // Usando mock de dados por enquanto
      products: [
        new Product(1, 'Notebook Pro', 5500, { id: 1, title: 'Eletrônicos' }),
        new Product(2, 'Mouse Sem Fio', 120, { id: 1, title: 'Eletrônicos' }),
        new Product(3, 'Teclado Mecânico', 350, { id: 1, title: 'Eletrônicos' }),
        new Product(4, 'Monitor 27"', 1800, { id: 1, title: 'Eletrônicos' }),
      ] as Product[],
    }
  },
})
</script>
