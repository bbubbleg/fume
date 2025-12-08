<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="text-2xl font-bold">QR Code - {{ store.name }}</h2>
        <button @click="$emit('close')" class="btn-close">✕</button>
      </div>

      <div class="modal-body">
        <!-- QR Code Display -->
        <div class="qr-container">
          <div v-if="loading" class="text-center py-12">
            <div class="spinner"></div>
            <p class="text-gray-600 mt-4">Generando QR...</p>
          </div>

          <div v-else class="qr-display">
            <img :src="qrImage" alt="QR Code" class="qr-image" />

            <div class="qr-info">
              <p class="text-sm text-gray-600 mb-2">Código QR:</p>
              <code class="qr-code-text">{{ store.qr_code }}</code>
            </div>
          </div>
        </div>

        <!-- Store Info -->
        <div class="store-info-card">
          <h3 class="font-semibold text-lg mb-3">📍 Información de la Tienda</h3>
          <div class="info-grid">
            <div class="info-item">
              <span class="label">Nombre:</span>
              <span class="value">{{ store.name }}</span>
            </div>
            <div class="info-item">
              <span class="label">Dirección:</span>
              <span class="value">{{ store.address }}</span>
            </div>
            <div v-if="store.phone" class="info-item">
              <span class="label">Teléfono:</span>
              <span class="value">{{ store.phone }}</span>
            </div>
            <div class="info-item">
              <span class="label">Coordenadas:</span>
              <span class="value">{{ store.latitude }}, {{ store.longitude }}</span>
            </div>
          </div>
        </div>

        <!-- Instructions -->
        <div class="instructions-card">
          <h4 class="font-semibold mb-2">📋 Instrucciones de Uso:</h4>
          <ol class="text-sm text-gray-700 space-y-1">
            <li>1. Descarga o imprime el QR code</li>
            <li>2. Colócalo en un lugar visible de la tienda</li>
            <li>3. Los clientes lo escanean para reciclar y ganar recompensas</li>
            <li>4. El QR es único y permanente para esta tienda</li>
          </ol>
        </div>
      </div>

      <div class="modal-footer">
        <button @click="$emit('close')" class="btn-secondary">
          Cerrar
        </button>
        <button @click="downloadQR" class="btn-secondary">
          📥 Descargar QR
        </button>
        <button @click="printPoster" class="btn-primary">
          🖨️ Imprimir Póster
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { storesService, type Store } from '@/services/stores.service'

// Props
const props = defineProps<{
  store: Store
}>()

// Emits
defineEmits(['close'])

// State
const qrImage = ref('')
const loading = ref(true)

// Lifecycle
onMounted(async () => {
  await generateQR()
})

// Methods
async function generateQR() {
  loading.value = true
  try {
    qrImage.value = await storesService.generateQRImage(props.store.id)
  } catch (error) {
    console.error('Error generating QR:', error)
    alert('Error al generar QR')
  } finally {
    loading.value = false
  }
}

function downloadQR() {
  const link = document.createElement('a')
  link.download = `QR-${props.store.name.replace(/\s+/g, '-')}.png`
  link.href = qrImage.value
  link.click()
}

function printPoster() {
  const printWindow = window.open('', '_blank')
  if (!printWindow) return

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Póster de Reciclaje - ${props.store.name}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Arial', sans-serif;
            text-align: center;
            padding: 40px;
            background: white;
          }
          .header {
            background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
            color: white;
            padding: 40px;
            border-radius: 20px;
            margin-bottom: 30px;
          }
          h1 {
            font-size: 48px;
            margin-bottom: 10px;
          }
          .subtitle {
            font-size: 24px;
            opacity: 0.9;
          }
          .qr-section {
            background: #f3f4f6;
            padding: 40px;
            border-radius: 20px;
            margin-bottom: 30px;
          }
          img {
            width: 400px;
            height: 400px;
            background: white;
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          }
          .store-name {
            font-size: 32px;
            font-weight: bold;
            color: #1f2937;
            margin: 30px 0 10px;
          }
          .store-address {
            font-size: 20px;
            color: #6b7280;
            margin-bottom: 30px;
          }
          .instructions {
            background: #dbeafe;
            border: 2px solid #3b82f6;
            border-radius: 15px;
            padding: 30px;
            text-align: left;
          }
          .instructions h3 {
            color: #1e40af;
            font-size: 24px;
            margin-bottom: 15px;
          }
          .instructions ol {
            color: #1f2937;
            font-size: 18px;
            line-height: 1.8;
            padding-left: 25px;
          }
          .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px solid #e5e7eb;
            color: #9ca3af;
            font-size: 16px;
          }
          @media print {
            body { padding: 20px; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🌿 RECICLA AQUÍ</h1>
          <p class="subtitle">Escanea y Gana Recompensas</p>
        </div>

        <div class="qr-section">
          <img src="${qrImage.value}" alt="QR Code" />
        </div>

        <div class="store-name">${props.store.name}</div>
        <div class="store-address">${props.store.address}</div>

        <div class="instructions">
          <h3>📱 ¿Cómo funciona?</h3>
          <ol>
            <li>Abre la cámara de tu celular o la app VapeRecycle</li>
            <li>Escanea este código QR</li>
            <li>Deposita tu vape usado</li>
            <li>¡Gira la ruleta y gana premios!</li>
          </ol>
        </div>

        <div class="footer">
          VapeRecycle © 2024 - Cuida el medio ambiente
        </div>
      </body>
    </html>
  `)

  setTimeout(() => {
    printWindow.print()
  }, 500)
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
  max-width: 42rem;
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

.qr-container {
  margin-bottom: 1.5rem;
}

.qr-display {
  text-align: center;
}

.qr-image {
  margin: 0 auto 1rem;
  width: 20rem;
  height: 20rem;
  background-color: white;
  padding: 1rem;
  border-radius: 0.75rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.qr-info {
  background-color: #f9fafb;
  padding: 1rem;
  border-radius: 0.5rem;
}

.qr-code-text {
  background-color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  border: 1px solid #d1d5db;
  font-size: 0.875rem;
  font-family: monospace;
}

.store-info-card {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background-color: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 0.5rem;
}

.info-grid {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
}

.value {
  font-size: 0.875rem;
  color: #111827;
  text-align: right;
}

.instructions-card {
  padding: 1rem;
  background-color: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: 0.5rem;
}

.spinner {
  animation: spin 1s linear infinite;
  border-radius: 9999px;
  height: 3rem;
  width: 3rem;
  border-bottom-width: 2px;
  border-color: #16a34a;
  margin: 0 auto;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>
