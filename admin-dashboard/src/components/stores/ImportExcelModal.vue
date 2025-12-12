<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="text-2xl font-bold">📥 Importar Tiendas desde Excel</h2>
        <button @click="$emit('close')" class="btn-close">✕</button>
      </div>

      <div class="modal-body">
        <!-- Download Templates -->
        <div class="template-downloads">
          <h4 class="font-semibold mb-3">📥 Descargar Template:</h4>
          <div class="flex gap-2 mb-4">
            <button @click="downloadExampleTemplate" class="btn-outline text-sm">
              📋 Ejemplo Completo
            </button>
            <button @click="downloadBlankTemplate" class="btn-outline text-sm">
              📝 Plantilla Vacía
            </button>
          </div>
        </div>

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
import { downloadStoresExcelTemplate, downloadBlankStoresTemplate } from '@/utils/generate-excel-template'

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
function downloadExampleTemplate() {
  downloadStoresExcelTemplate()
}

function downloadBlankTemplate() {
  downloadBlankStoresTemplate()
}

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
    // Seleccionar la primera hoja con contenido
    let sheetName = workbook.SheetNames[0]
    for (const name of workbook.SheetNames) {
      const s = workbook.Sheets[name]
      const range = s['!ref']
      if (range) { sheetName = name; break }
    }
    const sheet = workbook.Sheets[sheetName]

    // Leer como matriz (header:1) para detectar encabezados de forma robusta
    const rows = XLSX.utils.sheet_to_json<(string | number | null)[]>(sheet, { header: 1 })
    if (!rows || rows.length === 0) {
      error.value = 'El Excel parece estar vacío o sin datos legibles.'
      return
    }

    // Normalizar encabezados (primera fila)
    const headersRaw = (rows[0] || []).map((h) => (typeof h === 'string' ? h : String(h ?? '')))
    const normalize = (s: string) => s
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '') // quitar acentos

    const headers = headersRaw.map(normalize)

    // Mapear índices por nombre esperado
    const idxNombre = headers.findIndex((h) => ['nombre', 'name'].includes(h))
    const idxDireccion = headers.findIndex((h) => ['direccion', 'address', 'direccion completa'].includes(h))
    const idxLat = headers.findIndex((h) => ['latitud', 'lat', 'latitude'].includes(h))
    const idxLng = headers.findIndex((h) => ['longitud', 'lng', 'long', 'longitude'].includes(h))
    const idxTel = headers.findIndex((h) => ['telefono', 'phone'].includes(h))

    if (idxNombre === -1 || idxDireccion === -1 || idxLat === -1 || idxLng === -1) {
      error.value = 'Encabezados no reconocidos. Asegúrate de usar: Nombre, Dirección, Latitud, Longitud (Teléfono opcional).'
      return
    }

    // Construir objetos desde filas, comenzando en la segunda fila
    const items: StoreImport[] = []
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i]
      if (!row || row.length === 0) continue

      const getCell = (idx: number) => {
        const v = row[idx]
        return typeof v === 'string' ? v.trim() : v == null ? '' : String(v)
      }

      const name = getCell(idxNombre)
      const address = getCell(idxDireccion)
      const latStr = getCell(idxLat)
      const lngStr = getCell(idxLng)
      const phone = idxTel !== -1 ? getCell(idxTel) : ''

      const latitude = parseFloat(latStr)
      const longitude = parseFloat(lngStr)

      // Filtros y validaciones básicas
      if (!name || !address) continue
      if (isNaN(latitude) || isNaN(longitude)) continue
      if (latitude < -90 || latitude > 90) continue
      if (longitude < -180 || longitude > 180) continue

      items.push({
        name,
        address,
        latitude,
        longitude,
        phone: phone || null
      })
    }

    parsedData.value = items

    if (parsedData.value.length === 0) {
      error.value = 'No se encontraron tiendas válidas. Revisa encabezados y que Latitud/Longitud sean números.'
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

.template-downloads {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background-color: #f3f4f6;
  border-radius: 0.5rem;
  border-left: 4px solid #3b82f6;
}

.btn-outline {
  padding: 0.5rem 1rem;
  border: 1px solid #d1d5db;
  background-color: white;
  border-radius: 0.375rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}

.btn-outline:hover {
  background-color: #f9fafb;
  border-color: #9ca3af;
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
