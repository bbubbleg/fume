<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="text-2xl font-bold">Transferir inventario</h2>
        <button class="btn-close" type="button" @click="$emit('close')">×</button>
      </div>

      <div class="modal-body">
        <form class="form" @submit.prevent="handleSubmit">
          <div class="info-section">
            <p class="info-text">
              <strong>Desde:</strong> {{ fromStoreName }}
            </p>
            <p class="info-text">
              <strong>Disponible:</strong> {{ availableCount }}
            </p>
          </div>

          <div class="form-group">
            <label class="form-label">Transferir a *</label>
            <select v-model="formData.toStoreId" class="input-field" required>
              <option value="">Selecciona una tienda</option>
              <option v-for="store in otherStores" :key="store.id" :value="store.id">
                {{ store.name }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Cantidad *</label>
            <input
              v-model.number="formData.quantity"
              class="input-field"
              type="number"
              min="1"
              :max="availableCount"
              required
            />
          </div>

          <div v-if="error" class="alert alert-error">{{ error }}</div>
        </form>
      </div>

      <div class="modal-footer">
        <button class="btn-secondary" type="button" @click="$emit('close')">Cancelar</button>
        <button class="btn-primary" :disabled="submitting" type="button" @click="handleSubmit">
          <span v-if="submitting">Transfiriendo...</span>
          <span v-else>Transferir</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Store {
  id: string
  name: string
}

const props = defineProps<{
  fromStoreId: string
  fromStoreName: string
  productId: string
  availableCount: number
  otherStores: Store[]
}>()

const emit = defineEmits(['close', 'transfer'])

const formData = ref({
  toStoreId: '',
  quantity: 1
})

const submitting = ref(false)
const error = ref('')

async function handleSubmit() {
  error.value = ''

  if (!formData.value.toStoreId) {
    error.value = 'Debes seleccionar una tienda destino'
    return
  }

  if (!formData.value.quantity || formData.value.quantity < 1) {
    error.value = 'La cantidad debe ser mayor a 0'
    return
  }

  if (formData.value.quantity > props.availableCount) {
    error.value = `No puedes transferir más de ${props.availableCount}`
    return
  }

  submitting.value = true

  try {
    emit('transfer', {
      toStoreId: formData.value.toStoreId,
      quantity: formData.value.quantity
    })
    emit('close')
  } catch (err) {
    console.error('Error during transfer:', err)
    error.value = 'Error al transferir inventario'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

.modal-content {
  background: white;
  border-radius: 14px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
}

.btn-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #6b7280;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-close:hover {
  color: #111827;
}

.modal-body {
  padding: 1.5rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.info-section {
  background: #f3f4f6;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.info-text {
  margin: 0.5rem 0;
  color: #111827;
  font-size: 0.95rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-weight: 600;
  color: #111827;
  font-size: 0.95rem;
}

.input-field,
select {
  padding: 0.7rem 0.9rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.95rem;
}

.input-field:focus,
select:focus {
  outline: none;
  border-color: #6366f1;
  background: #fff;
}

.alert {
  margin-top: 0.75rem;
  padding: 0.75rem;
  border-radius: 10px;
}

.alert-error {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecdd3;
}

.modal-footer {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  padding: 1.5rem;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;
}

.btn-primary {
  background: #6366f1;
  color: white;
  border: none;
  padding: 0.75rem 1.2rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}

.btn-primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-secondary {
  background: #fff;
  color: #111827;
  border: 1px solid #d1d5db;
  padding: 0.75rem 1.2rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}

.btn-secondary:hover {
  background: #f9fafb;
}
</style>
