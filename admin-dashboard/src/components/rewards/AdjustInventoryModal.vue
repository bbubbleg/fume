<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-card">
      <div class="modal-header">
        <h3 class="modal-title">Ajustar Inventario: {{ reward.name }}</h3>
        <button class="btn-close" @click="$emit('close')">×</button>
      </div>

      <div class="modal-body">
        <div class="store-info">
          <div class="store-name">{{ storeInventory.store_name }}</div>
          <div class="current-stock">Stock actual: <strong>{{ storeInventory.quantity }}</strong></div>
        </div>

        <div class="field">
          <label class="field-label">Tipo de ajuste</label>
          <div class="radio-group">
            <label class="radio">
              <input type="radio" value="add" v-model="adjustmentType" />
              <span>Agregar inventario</span>
            </label>
            <label class="radio">
              <input type="radio" value="subtract" v-model="adjustmentType" />
              <span>Reducir inventario</span>
            </label>
            <label class="radio">
              <input type="radio" value="set" v-model="adjustmentType" />
              <span>Establecer cantidad exacta</span>
            </label>
            <label class="radio">
              <input type="radio" value="alert-only" v-model="adjustmentType" />
              <span>Solo actualizar alerta mínima</span>
            </label>
          </div>
        </div>

        <div v-if="adjustmentType !== 'alert-only'" class="field">
          <label class="field-label">
            <span v-if="adjustmentType === 'add'">Cantidad a agregar</span>
            <span v-else-if="adjustmentType === 'subtract'">Cantidad a reducir</span>
            <span v-else>Nueva cantidad total</span>
          </label>
          <input 
            v-model.number="quantity" 
            type="number" 
            min="0" 
            class="input" 
            :placeholder="adjustmentType === 'set' ? 'Ej: 15' : 'Ej: 5'" 
          />
        </div>

        <div class="field">
          <label class="field-label">Alerta de cantidad mínima</label>
          <input 
            v-model.number="minAlert" 
            type="number" 
            min="0" 
            class="input" 
            placeholder="Ej: 5" 
          />
          <div class="field-help">Se notificará cuando el inventario esté por debajo de esta cantidad</div>
        </div>

        <div v-if="adjustmentType === 'set' || adjustmentType === 'subtract'" class="preview">
          <div class="preview-label">Vista previa:</div>
          <div class="preview-calculation">
            <span class="current">{{ storeInventory.quantity }}</span>
            <span class="operator">{{ adjustmentType === 'set' ? '→' : '-' }}</span>
            <span class="new">{{ getNewQuantity() }}</span>
          </div>
        </div>

        <div v-if="adjustmentType === 'alert-only'" class="alert-info">
          <div class="alert-info-icon">ℹ️</div>
          <div class="alert-info-text">
            Solo se actualizará la alerta mínima. La cantidad en inventario permanecerá igual.
          </div>
        </div>

        <div v-if="error" class="alert">{{ error }}</div>
      </div>

      <div class="modal-footer">
        <button class="btn-secondary" @click="$emit('close')">Cancelar</button>
        <button class="btn-primary" :disabled="submitting" @click="handleAdjust">
          <span v-if="submitting">Guardando...</span>
          <span v-else>Guardar Cambios</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { rewardInventoryService } from '@/services/reward-inventory.service'

interface StoreInventoryItem {
  store_id: string
  store_name: string
  store_address: string
  quantity: number
  min_quantity_alert: number | null
}

const props = defineProps<{
  reward: { id: string; name: string }
  storeInventory: StoreInventoryItem
}>()

const emit = defineEmits(['close', 'saved'])

const adjustmentType = ref<'add' | 'subtract' | 'set' | 'alert-only'>('add')
const quantity = ref<number>(1)
const minAlert = ref<number>(0)
const submitting = ref(false)
const error = ref('')

onMounted(() => {
  // Set current min alert value
  minAlert.value = props.storeInventory.min_quantity_alert || 0
})

function getNewQuantity(): number {
  if (adjustmentType.value === 'set') {
    return quantity.value || 0
  } else if (adjustmentType.value === 'subtract') {
    return Math.max(0, props.storeInventory.quantity - (quantity.value || 0))
  }
  return props.storeInventory.quantity + (quantity.value || 0)
}

async function handleAdjust() {
  error.value = ''
  
  const isAlertOnly = adjustmentType.value === 'alert-only'

  // Validate quantity only if we're changing inventory
  if (!isAlertOnly) {
    if (!quantity.value || quantity.value < 0) {
      error.value = 'Ingresa una cantidad válida'
      return
    }

    if (adjustmentType.value === 'subtract' && quantity.value > props.storeInventory.quantity) {
      error.value = 'No puedes reducir más de lo que hay en stock'
      return
    }
  }

  submitting.value = true
  try {
    let quantityDelta = 0
    
    if (!isAlertOnly) {
      if (adjustmentType.value === 'add') {
        quantityDelta = quantity.value || 0
      } else if (adjustmentType.value === 'subtract') {
        quantityDelta = -(quantity.value || 0)
      } else if (adjustmentType.value === 'set') {
        quantityDelta = (quantity.value || 0) - props.storeInventory.quantity
      }
    }

    await rewardInventoryService.adjustStoreInventory(
      props.reward.id,
      props.storeInventory.store_id,
      quantityDelta,
      minAlert.value || undefined
    )

    emit('saved')
    emit('close')
  } catch (err) {
    console.error('Error adjusting inventory', err)
    error.value = err instanceof Error ? err.message : 'No se pudo ajustar el inventario'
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

.store-info {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 1rem;
}

.store-name {
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.25rem;
}

.current-stock {
  color: #6b7280;
  font-size: 0.875rem;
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
  gap: 0.5rem;
}

.radio {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
}

.preview {
  background: #eef2ff;
  border: 1px solid #c7d2fe;
  border-radius: 10px;
  padding: 1rem;
}

.preview-label {
  font-weight: 600;
  color: #3730a3;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
}

.preview-calculation {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-weight: 600;
  font-size: 1.125rem;
}

.current {
  color: #6b7280;
}

.operator {
  color: #3730a3;
  font-size: 1.5rem;
}

.new {
  color: #059669;
}

.alert-info {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 10px;
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.alert-info-icon {
  font-size: 1.25rem;
}

.alert-info-text {
  color: #1e40af;
  font-size: 0.875rem;
  line-height: 1.4;
}

.field-help {
  font-size: 0.8125rem;
  color: #6b7280;
  margin-top: 0.25rem;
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
</style>