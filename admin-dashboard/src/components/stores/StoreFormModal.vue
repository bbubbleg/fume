<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="text-2xl font-bold">
          {{ isEditing ? '✏️ Editar Tienda' : '➕ Nueva Tienda' }}
        </h2>
        <button @click="$emit('close')" class="btn-close">✕</button>
      </div>

      <div class="modal-body">
        <form @submit.prevent="handleSubmit" class="form">
          <!-- Name -->
          <div class="form-group">
            <label class="form-label">Nombre *</label>
            <input v-model="formData.name" type="text" required placeholder="Nombre de la tienda" class="input-field" />
          </div>

          <!-- Address -->
          <div class="form-group">
            <label class="form-label">Dirección *</label>
            <input v-model="formData.address" type="text" required placeholder="Calle, número, colonia, ciudad"
              class="input-field" />
          </div>

          <!-- Coordinates -->
          <div class="grid grid-cols-2 gap-4">
            <div class="form-group">
              <label class="form-label">Latitud *</label>
              <input v-model.number="formData.latitude" type="number" step="any" required placeholder="Ej: 19.4326"
                class="input-field" />
            </div>
            <div class="form-group">
              <label class="form-label">Longitud *</label>
              <input v-model.number="formData.longitude" type="number" step="any" required placeholder="Ej: -99.1332"
                class="input-field" />
            </div>
          </div>

          <!-- Phone (optional) -->
          <div class="form-group">
            <label class="form-label">Teléfono</label>
            <input v-model="formData.phone" type="tel" placeholder="Ej: +52 55 1234 5678" class="input-field" />
          </div>

          <!-- Email (optional) -->
          <div class="form-group">
            <label class="form-label">Email</label>
            <input v-model="formData.email" type="email" placeholder="contacto@tienda.com" class="input-field" />
          </div>

          <!-- Opening Hours (optional) -->
          <div class="form-group">
            <label class="form-label">Horario</label>
            <textarea v-model="formData.opening_hours" placeholder="Ej: Lun-Vie 9:00-18:00, Sáb 10:00-14:00" rows="3"
              class="input-field"></textarea>
          </div>

          <!-- Helper -->
          <div class="info-box">
            <p class="text-sm">
              💡 <strong>Consejo:</strong> Puedes obtener las coordenadas de Google Maps:
              click derecho en el mapa → "¿Qué hay aquí?"
            </p>
          </div>

          <!-- Error -->
          <div v-if="error" class="alert alert-error">
            {{ error }}
          </div>
        </form>
      </div>

      <div class="modal-footer">
        <button @click="$emit('close')" class="btn-secondary" type="button">
          Cancelar
        </button>
        <button @click="handleSubmit" :disabled="submitting" class="btn-primary" type="button">
          <span v-if="submitting">Guardando...</span>
          <span v-else>{{ isEditing ? 'Actualizar' : 'Crear' }} Tienda</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { storesService, type Store, type StoreInsert } from '@/services/stores.service'

// Props
const props = defineProps<{
  store?: Store | null
}>()

// Emits
const emit = defineEmits(['close', 'save'])

// State
const formData = ref<StoreInsert>({
  name: '',
  address: '',
  latitude: 0,
  longitude: 0,
  phone: '',
  email: '',
  opening_hours: null,
})

const submitting = ref(false)
const error = ref('')

// Computed
const isEditing = computed(() => !!props.store)

// Lifecycle
onMounted(() => {
  if (props.store) {
    // Populate form with existing store data
    formData.value = {
      name: props.store.name,
      address: props.store.address,
      latitude: props.store.latitude,
      longitude: props.store.longitude,
      phone: props.store.phone || '',
      email: props.store.email || '',
      opening_hours: props.store.opening_hours || null,
    }
  }
})

// Methods
async function handleSubmit() {
  error.value = ''
  submitting.value = true

  try {
    // Validate name
    if (!formData.value.name || formData.value.name.trim().length === 0) {
      error.value = 'El nombre es requerido'
      return
    }

    // Validate address
    if (!formData.value.address || formData.value.address.trim().length === 0) {
      error.value = 'La dirección es requerida'
      return
    }

    // Validate latitude (-90 to 90)
    const lat = Number(formData.value.latitude)
    if (isNaN(lat) || lat < -90 || lat > 90) {
      error.value = 'Latitud debe estar entre -90 y 90'
      return
    }

    // Validate longitude (-180 to 180)
    const lng = Number(formData.value.longitude)
    if (isNaN(lng) || lng < -180 || lng > 180) {
      error.value = 'Longitud debe estar entre -180 y 180'
      return
    }

    // Round coordinates to 6 decimal places to prevent database overflow
    const storeData = {
      ...formData.value,
      latitude: Number(lat.toFixed(6)),
      longitude: Number(lng.toFixed(6))
    }

    console.log('Form submitted with data:', storeData)

    if (isEditing.value && props.store) {
      // Update existing store
      console.log('Updating store with ID:', props.store.id)
      await storesService.update(props.store.id, storeData)
    } else {
      // Create new store
      await storesService.create(storeData)
    }

    emit('save')
    emit('close')
  } catch (err) {
    console.error('Error saving store:', err)
    error.value = 'Error al guardar la tienda. Intenta de nuevo.'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1rem;
  overflow-y: auto;
}

.modal-content {
  background-color: white;
  border-radius: 0.75rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  max-width: 42rem;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.btn-close {
  color: #9ca3af;
  font-size: 1.5rem;
  font-weight: bold;
  cursor: pointer;
  background: none;
  border: none;
}

.btn-close:hover {
  color: #4b5563;
}

.modal-body {
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 1.5rem;
  border-top: 1px solid #e5e7eb;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
}

.input-field {
  width: 100%;
  padding: 0.5rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
}

.input-field:focus {
  outline: none;
  ring: 2px;
  ring-color: #10b981;
  border-color: transparent;
}

.info-box {
  padding: 1rem;
  background-color: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 0.5rem;
}
</style>
