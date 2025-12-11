<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-card">
      <div class="modal-header">
        <h3 class="modal-title">Inventario: {{ reward.name }}</h3>
        <button class="btn-close" @click="$emit('close')">×</button>
      </div>

      <div class="modal-body">
        <div class="info-row">
          <div class="info-label">Inventario general disponible</div>
          <div class="info-value">{{ generalQty }}</div>
        </div>

        <div class="field">
          <label class="field-label">Tipo de operación</label>
          <div class="radio-group">
            <label class="radio">
              <input type="radio" value="general" v-model="mode" />
              <span>Agregar al inventario general</span>
            </label>
            <label class="radio">
              <input type="radio" value="store" v-model="mode" />
              <span>Asignar a una tienda (descuenta del general)</span>
            </label>
          </div>
        </div>

        <div v-if="mode === 'store'" class="field">
          <label class="field-label">Tienda</label>
          <select v-model="storeId" class="input">
            <option value="">Selecciona tienda</option>
            <option v-for="store in stores" :key="store.id" :value="store.id">{{ store.name }}</option>
          </select>
        </div>

        <div class="field">
          <label class="field-label">Cantidad</label>
          <input v-model.number="quantity" type="number" min="1" class="input" placeholder="Ej: 10" />
        </div>

        <div v-if="error" class="alert">{{ error }}</div>
      </div>

      <div class="modal-footer">
        <button class="btn-secondary" @click="$emit('close')">Cancelar</button>
        <button class="btn-primary" :disabled="submitting" @click="handleSubmit">
          <span v-if="submitting">Guardando...</span>
          <span v-else>Guardar</span>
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

const mode = ref<'general' | 'store'>('general')
const quantity = ref<number>(1)
const storeId = ref('')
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

async function handleSubmit() {
  error.value = ''
  if (!quantity.value || quantity.value <= 0) {
    error.value = 'Ingresa una cantidad válida'
    return
  }

  if (mode.value === 'store' && !storeId.value) {
    error.value = 'Selecciona una tienda'
    return
  }

  submitting.value = true
  try {
    if (mode.value === 'general') {
      await rewardInventoryService.addToGeneral(props.reward.id, quantity.value)
    } else {
      await rewardInventoryService.transferFromGeneral(props.reward.id, storeId.value, quantity.value)
    }
    await loadGeneralQty()
    emit('saved')
    emit('close')
  } catch (err) {
    console.error('Error saving inventory', err)
    error.value = err instanceof Error ? err.message : 'No se pudo guardar'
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

.radio-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.radio {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.95rem;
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
</style>
