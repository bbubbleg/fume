<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="text-2xl font-bold">
          {{ isEditing ? 'Editar recompensa' : 'Nueva recompensa' }}
        </h2>
        <button class="btn-close" type="button" @click="$emit('close')">×</button>
      </div>

      <div class="modal-body">
        <form class="form" @submit.prevent="handleSubmit">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label class="form-label">Nombre *</label>
              <input v-model="formData.name" class="input-field" placeholder="Ej: Descuento 10%" required type="text" />
            </div>
            <div class="form-group">
              <label class="form-label">Tipo *</label>
              <select v-model="formData.type" class="input-field">
                <option value="discount">Descuento</option>
                <option value="promotional">Promoción</option>
                <option value="gift">Regalo</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label class="form-label">Valor *</label>
              <input v-model="formData.value" class="input-field" placeholder="Ej: 10%" required type="text" />
            </div>
            <div class="form-group">
              <label class="form-label">Puntos requeridos *</label>
              <input
                v-model.number="formData.points_required"
                class="input-field"
                min="0"
                required
                step="1"
                type="number"
              />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Descripción</label>
            <textarea
              v-model="formData.description"
              class="input-field"
              rows="3"
              placeholder="Detalle breve de la recompensa"
            ></textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label class="form-label">Imagen</label>
              <div class="image-upload-group">
                <input
                  ref="fileInput"
                  type="file"
                  accept="image/*"
                  class="file-input"
                  @change="handleFileSelect"
                />
                <button type="button" class="btn-upload" @click="triggerFileInput">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                  {{ selectedFileName || 'Seleccionar imagen' }}
                </button>
                <div v-if="imagePreview" class="image-preview">
                  <img :src="imagePreview" :alt="formData.name || 'Recompensa'" />
                  <button type="button" class="btn-remove" @click="removeImage">×</button>
                </div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Estado</label>
              <select v-model="formData.status" class="input-field">
                <option value="active">Activa</option>
                <option value="inactive">Inactiva</option>
              </select>
            </div>
          </div>

          <div v-if="error" class="alert alert-error">{{ error }}</div>
        </form>
      </div>

      <div class="modal-footer">
        <button class="btn-secondary" type="button" @click="$emit('close')">Cancelar</button>
        <button class="btn-primary" :disabled="submitting" type="button" @click="handleSubmit">
          <span v-if="submitting">Guardando...</span>
          <span v-else>{{ isEditing ? 'Actualizar' : 'Crear' }} recompensa</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { rewardsService, type Reward, type RewardInsert } from '@/services/rewards.service'
import { supabase } from '@/services/supabase'

const props = defineProps<{
  reward?: Reward | null
}>()

const emit = defineEmits(['close', 'saved'])

const formData = ref<RewardInsert>({
  name: '',
  type: 'discount',
  value: '',
  points_required: 0,
  description: '',
  image_url: '',
  status: 'active',
})

const submitting = ref(false)
const error = ref('')
const isEditing = computed(() => !!props.reward)
const fileInput = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)
const selectedFileName = ref('')
const imagePreview = ref('')

onMounted(() => {
  if (props.reward) {
    formData.value = {
      name: props.reward.name,
      type: props.reward.type,
      value: props.reward.value || '',
      points_required: props.reward.points_required ?? 0,
      description: props.reward.description || '',
      image_url: props.reward.image_url || '',
      status: props.reward.status || 'active',
    }

    if (props.reward.image_url) {
      imagePreview.value = props.reward.image_url
    }
  }
})

function triggerFileInput() {
  fileInput.value?.click()
}

function handleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  selectedFile.value = file
  selectedFileName.value = file.name

  const reader = new FileReader()
  reader.onload = (e) => {
    imagePreview.value = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

function removeImage() {
  selectedFile.value = null
  selectedFileName.value = ''
  imagePreview.value = ''
  formData.value.image_url = ''
  if (fileInput.value) fileInput.value.value = ''
}

async function uploadImage(file: File): Promise<string> {
  const ext = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('rewards')
    .upload(fileName, file, { cacheControl: '3600', upsert: false })

  if (uploadError) {
    console.error('Storage upload error:', uploadError)
    throw new Error(`Error subiendo imagen: ${uploadError.message}`)
  }

  const { data: urlData } = supabase.storage
    .from('rewards')
    .getPublicUrl(fileName)

  return urlData.publicUrl
}

async function handleSubmit() {
  error.value = ''

  if (!formData.value.name.trim()) {
    error.value = 'El nombre es obligatorio'
    return
  }

  if (!formData.value.type) {
    error.value = 'El tipo es obligatorio'
    return
  }

  if (!formData.value.value || !formData.value.value.trim()) {
    error.value = 'El valor es obligatorio'
    return
  }

  const points = Number(formData.value.points_required)
  if (Number.isNaN(points) || points < 0) {
    error.value = 'Los puntos deben ser 0 o más'
    return
  }

  submitting.value = true

  try {
    let imageUrl = formData.value.image_url

    if (selectedFile.value) {
      try {
        imageUrl = await uploadImage(selectedFile.value)
      } catch (uploadErr) {
        console.error('Image upload failed:', uploadErr)
        error.value = uploadErr instanceof Error ? uploadErr.message : 'Error subiendo imagen'
        return
      }
    }

    const payload = {
      ...formData.value,
      name: formData.value.name.trim(),
      value: formData.value.value.trim(),
      points_required: points,
      image_url: imageUrl || null,
    }

    if (isEditing.value && props.reward) {
      await rewardsService.update(props.reward.id, payload)
    } else {
      await rewardsService.create(payload)
    }

    emit('saved')
    emit('close')
  } catch (err) {
    console.error('Error saving reward:', err)
    error.value = 'No se pudo guardar la recompensa'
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
  overflow-y: auto;
}

.modal-content {
  background: #fff;
  border-radius: 14px;
  width: 100%;
  max-width: 720px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  max-height: 90vh;
}

.modal-header,
.modal-footer {
  padding: 1.25rem 1.5rem;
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
  padding: 1.5rem;
  overflow-y: auto;
}

.btn-close {
  background: transparent;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  color: #6b7280;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form-label {
  font-weight: 600;
  color: #374151;
}

.input-field,
textarea,
select {
  width: 100%;
  padding: 0.75rem 0.85rem;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  background: #f9fafb;
  color: #111827;
  transition: border-color 0.2s ease;
}

.input-field:focus,
textarea:focus,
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
  background: #f3f4f6;
  color: #111827;
  border: 1px solid #e5e7eb;
  padding: 0.75rem 1.2rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}

.image-upload-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.file-input {
  display: none;
}

.btn-upload {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #f3f4f6;
  border: 1px dashed #d1d5db;
  color: #111827;
  padding: 0.6rem 0.9rem;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.btn-upload:hover {
  background: #e5e7eb;
  border-color: #9ca3af;
}

.image-preview {
  position: relative;
  width: 200px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
}

.image-preview img {
  width: 100%;
  display: block;
}

.btn-remove {
  position: absolute;
  top: 6px;
  right: 6px;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  border: none;
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  cursor: pointer;
}

.icon-sm {
  width: 18px;
  height: 18px;
}
</style>
