<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="text-2xl font-bold">
          {{ isEditing ? 'Editar producto' : 'Nuevo producto' }}
        </h2>
        <button class="btn-close" type="button" @click="$emit('close')">×</button>
      </div>

      <div class="modal-body">
        <form class="form" @submit.prevent="handleSubmit">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label class="form-label">Modelo *</label>
              <input
                v-model="formData.model"
                class="input-field"
                placeholder="Ej: Disposable 5000"
                required
                type="text"
              />
            </div>
            <div class="form-group">
              <label class="form-label">Marca *</label>
              <input
                v-model="formData.brand"
                class="input-field"
                placeholder="Ej: VapeBrand"
                required
                type="text"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label class="form-label">Puntos por compra *</label>
              <input
                v-model.number="formData.points_value"
                class="input-field"
                min="0"
                required
                step="1"
                type="number"
              />
            </div>
            <div class="form-group">
              <label class="form-label">Puntos por reciclar *</label>
              <input
                v-model.number="formData.recycle_points"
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
              placeholder="Detalles breves del producto"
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
                <button
                  type="button"
                  class="btn-upload"
                  @click="triggerFileInput"
                >
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                  {{ selectedFileName || 'Seleccionar imagen' }}
                </button>
                <div v-if="imagePreview" class="image-preview">
                  <img :src="imagePreview" :alt="formData.model || 'Producto'" />
                  <button type="button" class="btn-remove" @click="removeImage">×</button>
                </div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Estado</label>
              <select v-model="formData.status" class="input-field">
                <option value="active">Activo</option>
                <option value="inactive">Inactivo</option>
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
          <span v-else>{{ isEditing ? 'Actualizar' : 'Crear' }} producto</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { productsService, type Product, type ProductInsert } from '@/services/products.service'
import { supabase } from '@/services/supabase'

const props = defineProps<{
  product?: Product | null
}>()

const emit = defineEmits(['close', 'saved'])

const formData = ref<ProductInsert>({
  model: '',
  brand: '',
  description: '',
  points_value: 0,
  recycle_points: 0,
  image_url: '',
  status: 'active',
})

const submitting = ref(false)
const error = ref('')
const isEditing = computed(() => !!props.product)
const fileInput = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)
const selectedFileName = ref('')
const imagePreview = ref('')

onMounted(() => {
  if (props.product) {
    formData.value = {
      model: props.product.model,
      brand: props.product.brand,
      description: props.product.description || '',
      points_value: props.product.points_value ?? 0,
      recycle_points: props.product.recycle_points ?? 0,
      image_url: props.product.image_url || '',
      status: (props.product.status as 'active' | 'inactive') || 'active',
    }
    if (props.product.image_url) {
      imagePreview.value = props.product.image_url
    }
  }
})

function triggerFileInput() {
  fileInput.value?.click()
}

function handleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (file) {
    selectedFile.value = file
    selectedFileName.value = file.name
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreview.value = e.target?.result as string
      formData.value.image_url = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

function removeImage() {
  selectedFile.value = null
  selectedFileName.value = ''
  imagePreview.value = ''
  formData.value.image_url = ''
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

async function uploadImage(file: File): Promise<string> {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
  const filePath = fileName

  const { error } = await supabase.storage
    .from('products')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    })

  if (error) {
    console.error('Storage upload error:', error)
    throw new Error(`Error subiendo imagen: ${error.message}`)
  }

  // Get public URL
  const { data: urlData } = supabase.storage
    .from('products')
    .getPublicUrl(filePath)

  return urlData.publicUrl
}

async function handleSubmit() {
  error.value = ''

  if (!formData.value.model.trim()) {
    error.value = 'El modelo es obligatorio'
    return
  }

  if (!formData.value.brand.trim()) {
    error.value = 'La marca es obligatoria'
    return
  }

  const points = Number(formData.value.points_value)
  const recycle = Number(formData.value.recycle_points)

  if (Number.isNaN(points) || points < 0) {
    error.value = 'Los puntos por compra deben ser 0 o más'
    return
  }

  if (Number.isNaN(recycle) || recycle < 0) {
    error.value = 'Los puntos por reciclar deben ser 0 o más'
    return
  }

  submitting.value = true

  try {
    let imageUrl = formData.value.image_url

    // Upload new image if selected
    if (selectedFile.value) {
      try {
        imageUrl = await uploadImage(selectedFile.value)
        console.log('Image uploaded:', imageUrl)
      } catch (uploadErr) {
        console.error('Image upload failed:', uploadErr)
        error.value = uploadErr instanceof Error ? uploadErr.message : 'Error subiendo imagen'
        return
      }
    }

    const payload = {
      model: formData.value.model.trim(),
      brand: formData.value.brand.trim(),
      description: formData.value.description?.trim() || null,
      points_value: points,
      recycle_points: recycle,
      image_url: imageUrl || null,
      status: formData.value.status,
    }

    console.log('Submitting product:', { isEditing: isEditing.value, payload })

    if (isEditing.value && props.product) {
      const result = await productsService.update(props.product.id, payload)
      console.log('Update result:', result)
    } else {
      const result = await productsService.create(payload)
      console.log('Create result:', result)
    }

    console.log('Product saved successfully')
    emit('saved')
    emit('close')
  } catch (err: unknown) {
    console.error('Error saving product:', err)
    const errorMessage = err instanceof Error ? err.message : 'Error desconocido'
    error.value = `No se pudo guardar el producto: ${errorMessage}`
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
  z-index: 99999;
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

.image-upload-group {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.file-input {
  display: none;
}

.btn-upload {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: #f3f4f6;
  border: 2px dashed #d1d5db;
  border-radius: 10px;
  color: #6b7280;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-upload:hover {
  background: #e5e7eb;
  border-color: #9ca3af;
  color: #374151;
}

.icon-sm {
  width: 20px;
  height: 20px;
}

.image-preview {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 200px;
  height: 150px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: #f9fafb;
}

.image-preview img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.btn-remove {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: 28px;
  height: 28px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease;
}

.btn-remove:hover {
  background: rgba(0, 0, 0, 0.8);
}

.image-notice {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.75rem;
  background: #fef3c7;
  border-radius: 8px;
  border-left: 4px solid #f59e0b;
  font-size: 0.875rem;
  color: #92400e;
}

.icon-notice {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  margin-top: 0.125rem;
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
</style>
