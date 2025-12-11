<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-card">
      <div class="modal-header">
        <h3 class="modal-title">Transferir: {{ reward.name }}</h3>
        <button class="btn-close" @click="$emit('close')">×</button>
      </div>

      <div class="modal-body">
        <div class="info-row">
          <div class="info-label">Inventario general disponible</div>
          <div class="info-value">{{ generalQty }}</div>
        </div>

        <div class="field">
          <label class="field-label">Tienda destino</label>
          <div class="store-select-container">
            <input 
              v-model="storeSearch" 
              @input="filterStores"
              @focus="showDropdown = true"
              class="input store-input" 
              placeholder="Buscar tienda..." 
              autocomplete="off"
            />
            <div v-if="showDropdown && filteredStores.length > 0" class="store-dropdown">
              <div 
                v-for="store in filteredStores" 
                :key="store.id" 
                @click="selectStore(store)"
                class="store-option"
                :class="{ selected: selectedStore?.id === store.id }"
              >
                {{ store.name }}
              </div>
            </div>
          </div>
          <div v-if="selectedStore" class="selected-store">
            <span class="store-badge">{{ selectedStore.name }}</span>
            <button @click="clearStore" class="clear-btn">×</button>
          </div>
        </div>

        <div class="field">
          <label class="field-label">Cantidad a transferir</label>
          <input v-model.number="quantity" type="number" min="1" :max="generalQty" class="input" placeholder="Ej: 10" />
        </div>

        <div class="field">
          <label class="field-label">Alerta de cantidad mínima (opcional)</label>
          <input v-model.number="minAlert" type="number" min="0" class="input" placeholder="Ej: 5" />
          <div class="field-help">Se notificará cuando el inventario esté por debajo de esta cantidad</div>
        </div>

        <div v-if="error" class="alert">{{ error }}</div>
      </div>

      <div class="modal-footer">
        <button class="btn-secondary" @click="$emit('close')">Cancelar</button>
        <button class="btn-primary" :disabled="submitting" @click="handleTransfer">
          <span v-if="submitting">Transfiriendo...</span>
          <span v-else>Transferir</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { rewardInventoryService } from '@/services/reward-inventory.service'

interface StoreOption {
  id: string
  name: string
}

const props = defineProps<{
  reward: { id: string; name: string }
  stores: StoreOption[]
}>()

const emit = defineEmits(['close', 'saved'])

const quantity = ref<number>(1)
const minAlert = ref<number>(0)
const storeSearch = ref('')
const selectedStore = ref<StoreOption | null>(null)
const filteredStores = ref<StoreOption[]>([])
const showDropdown = ref(false)
const generalQty = ref<number>(0)
const submitting = ref(false)
const error = ref('')

onMounted(async () => {
  await loadGeneralQty()
})

async function loadGeneralQty() {
  try {
    generalQty.value = await rewardInventoryService.getGeneralQuantity(props.reward.id)
  } catch (err) {
    console.error('Error loading general qty', err)
  }
}

function filterStores() {
  const search = storeSearch.value.toLowerCase()
  filteredStores.value = props.stores.filter(store => 
    store.name.toLowerCase().includes(search)
  ).slice(0, 10) // Limit to 10 results
}

function selectStore(store: StoreOption) {
  selectedStore.value = store
  storeSearch.value = store.name
  showDropdown.value = false
}

function clearStore() {
  selectedStore.value = null
  storeSearch.value = ''
  showDropdown.value = false
}

// Close dropdown when clicking outside
function handleClickOutside(event: Event) {
  const target = event.target as HTMLElement
  if (!target.closest('.store-select-container')) {
    showDropdown.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  filteredStores.value = props.stores.slice(0, 10)
})

// Cleanup on unmount
// onUnmounted(() => {
//   document.removeEventListener('click', handleClickOutside)
// })

async function handleTransfer() {
  error.value = ''
  if (!quantity.value || quantity.value <= 0) {
    error.value = 'Ingresa una cantidad válida'
    return
  }

  if (!selectedStore.value) {
    error.value = 'Selecciona una tienda'
    return
  }

  if (quantity.value > generalQty.value) {
    error.value = 'Cantidad insuficiente en inventario general'
    return
  }

  submitting.value = true
  try {
    await rewardInventoryService.transferFromGeneral(
      props.reward.id, 
      selectedStore.value.id, 
      quantity.value, 
      minAlert.value || undefined
    )
    emit('saved')
    emit('close')
  } catch (err) {
    console.error('Error transferring inventory', err)
    error.value = err instanceof Error ? err.message : 'No se pudo transferir'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1rem;
}

.modal-card {
  background: #fff;
  border-radius: 14px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
}

.modal-header,
.modal-footer {
  padding: 1rem 1.25rem;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.modal-footer {
  border-top: 1px solid #e5e7eb;
  border-bottom: none;
}

.modal-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.modal-title {
  font-size: 1.125rem;
  font-weight: 700;
}

.btn-close {
  background: transparent;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: #6b7280;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field-label {
  font-weight: 600;
  color: #111827;
}

.input {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 0.65rem 0.75rem;
  background: #f9fafb;
}

.alert {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecdd3;
  padding: 0.7rem;
  border-radius: 10px;
}

.modal-footer button {
  min-width: 110px;
}

.btn-primary {
  background: #6366f1;
  color: white;
  border: none;
  padding: 0.65rem 1rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}

.btn-secondary {
  background: #f3f4f6;
  color: #111827;
  border: 1px solid #e5e7eb;
  padding: 0.65rem 1rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 0.65rem 0.85rem;
}

.info-label {
  font-weight: 600;
  color: #4b5563;
}

.info-value {
  font-weight: 700;
  color: #111827;
}

.store-select-container {
  position: relative;
}

.store-input {
  width: 100%;
}

.store-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  max-height: 200px;
  overflow-y: auto;
  z-index: 1000;
}

.store-option {
  padding: 0.75rem;
  cursor: pointer;
  border-bottom: 1px solid #f3f4f6;
  transition: background-color 0.15s;
}

.store-option:hover {
  background: #f9fafb;
}

.store-option.selected {
  background: #eef2ff;
  color: #3730a3;
}

.store-option:last-child {
  border-bottom: none;
}

.selected-store {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.store-badge {
  background: #eef2ff;
  color: #3730a3;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
}

.clear-btn {
  background: #fee2e2;
  color: #b91c1c;
  border: none;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
}

.clear-btn:hover {
  background: #fecaca;
}

.field-help {
  font-size: 0.8125rem;
  color: #6b7280;
  margin-top: 0.25rem;
}
</style>