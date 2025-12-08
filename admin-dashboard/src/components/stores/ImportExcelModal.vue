<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="text-2xl font-bold">📥 Importar Tiendas desde Excel</h2>
        <button @click="$emit('close')" class="btn-close">✕</button>
      </div>

      <div class="modal-body">
        <!-- File Upload -->
        <div class="upload-area">
          <input ref="fileInput" type="file" accept=".xlsx,.xls" @change="handleFileSelect" class="hidden" />

          <div v-if="!file" @click="fileInput?.click()" class="upload-box">
            <div class="text-6xl mb-4">📄</div>
            <p class="text-lg font-semibold mb-2">
              Click para seleccionar archivo Excel
            </p>
            <p class="text-sm text-gray-600">
              Formatos: .xlsx, .xls
            </p>
          </div>

          <div v-else class="file-selected">
            <div class="text-4xl mb-2">✅</div>
            <p class="font-semibold">{{ file.name }}</p>
            <p class="text-sm text-gray-600">
              {{ (file.size / 1024).toFixed(2) }} KB
            </p>
            <button @click="file = null" class="btn-secondary mt-4">
              Cambiar archivo
            </button>
          </div>
        </div>

        <!-- Preview -->
        <div v-if="parsedData.length > 0" class="preview-section">
          <h3 class="text-lg font-semibold mb-4">
            Vista Previa ({{ parsedData.length }} tiendas)
          </h3>

          <div class="overflow-x-auto">
            <table class="table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Dirección</th>
                  <th>Latitud</th>
                  <th>Longitud</th>
                  <th>Teléfono</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(store, index) in parsedData.slice(0, 5)" :key="index">
                  <td>{{ store.name }}</td>
                  <td>{{ store.address }}</td>
                  <td>{{ store.latitude }}</td>
                  <td>{{ store.longitude }}</td>
                  <td>{{ store.phone || '-' }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p v-if="parsedData.length > 5" class="text-sm text-gray-600 mt-2">
            Mostrando 5 de {{ parsedData.length }} tiendas...
          </p>
        </div>

        <!-- Error Messages -->
        <div v-if="error" class="alert alert-error">
          {{ error }}
        </div>

        <!-- Instructions -->
        <div class="instructions">
          <h4 class="font-semibold mb-2">📋 Formato del Excel:</h4>
          <p class="text-sm text-gray-600">
            El archivo debe tener las siguientes columnas:
          </p>
          <ul class="text-sm text-gray-600 ml-6 mt-2">
            <li>• <strong>Nombre</strong>: Nombre de la tienda</li>
            <li>• <strong>Dirección</strong>: Dirección completa</li>
            <li>• <strong>Latitud</strong>: Coordenada de latitud</li>
            <li>• <strong>Longitud</strong>: Coordenada de longitud</li>
            <li>• <strong>Teléfono</strong> (opcional)</li>
          </ul>
        </div>
      </div>

      <div class="modal-footer">
        <button @click="$emit('close')" class="btn-secondary">
          Cancelar
        </button>
        <button @click="handleImport" :disabled="!file || parsedData.length === 0 || importing" class="btn-primary">
          <span v-if="importing">Importando...</span>
          <span v-else>Importar {{ parsedData.length }} Tiendas</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import * as XLSX from 'xlsx'

interface StoreImport {
  name: string
  address: string
  latitude: number
  longitude: number
  phone?: string | null
}

// Emits
const emit = defineEmits(['close', 'import'])

// State
const file = ref<File | null>(null)
const parsedData = ref<StoreImport[]>([])
const error = ref('')
const importing = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

// Methods
function handleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  const selectedFile = target.files?.[0]

  if (!selectedFile) return

  file.value = selectedFile
  parseExcel(selectedFile)
}

async function parseExcel(file: File) {
  error.value = ''
  parsedData.value = []

  try {
    const data = await file.arrayBuffer()
    const workbook = XLSX.read(data)
    const sheetName = workbook.SheetNames[0]
    const sheet = workbook.Sheets[sheetName]
    const jsonData = XLSX.utils.sheet_to_json(sheet)

    // Map Excel columns to our format
    parsedData.value = (jsonData as Record<string, string | number | null>[])
      .filter((row) => {
        // Solo tiendas con punto de referencia (lat/lng)
        return row.Latitud && row.Longitud
      })
      .map((row) => ({
        name: String(row.Nombre || row.nombre || row.NOMBRE || ''),
        address: String(row.Dirección || row.direccion || row.DIRECCION || row.Direccion || ''),
        latitude: parseFloat(String(row.Latitud || row.latitud || row.LATITUD || '0')),
        longitude: parseFloat(String(row.Longitud || row.longitud || row.LONGITUD || '0')),
        phone: row.Teléfono || row.telefono || row.TELEFONO || row.Telefono || null
      }))
      .filter((store) => {
        // Validar que tenga nombre y coordenadas válidas
        return store.name &&
          !isNaN(store.latitude) &&
          !isNaN(store.longitude)
      }) as StoreImport[]

    if (parsedData.value.length === 0) {
      error.value = 'No se encontraron tiendas válidas con puntos de referencia en el Excel'
    }
  } catch (err) {
    console.error('Error parsing Excel:', err)
    error.value = 'Error al leer el archivo. Verifica que sea un Excel válido.'
  }
}

async function handleImport() {
  if (parsedData.value.length === 0) return

  importing.value = true

  try {
    emit('import', parsedData.value)
  } catch {
    error.value = 'Error al importar tiendas'
  } finally {
    importing.value = false
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  padding: 1rem;
}

.modal-content {
  background-color: white;
  border-radius: 0.75rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  max-width: 56rem;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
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

.upload-area {
  margin-bottom: 1.5rem;
}

.upload-box {
  border: 2px dashed #d1d5db;
  border-radius: 0.75rem;
  padding: 3rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-box:hover {
  border-color: #10b981;
  background-color: #f0fdf4;
}

.file-selected {
  border: 2px solid #10b981;
  background-color: #f0fdf4;
  border-radius: 0.75rem;
  padding: 2rem;
  text-align: center;
}

.preview-section {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background-color: #f9fafb;
  border-radius: 0.5rem;
}

.instructions {
  padding: 1rem;
  background-color: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 0.5rem;
}
</style>
