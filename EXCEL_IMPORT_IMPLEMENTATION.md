\*\*# Resumen de Implementación - Templates Excel para Importación de Tiendas

## Archivos Creados/Modificados

### 1. **admin-dashboard/src/utils/stores-import.ts** ✅ NUEVO

**Propósito:** Utilitarios para validación y transformación de datos de Excel

**Contenido:**

- `STORES_IMPORT_TEMPLATE` - Objeto con estructura de headers y datos de ejemplo
- `validateStoreRow()` - Valida que una fila tenga el formato correcto
- `transformExcelRowToStore()` - Convierte datos de Excel al formato interno

**Uso:**

```typescript
import {
  validateStoreRow,
  transformExcelRowToStore,
} from '@/utils/stores-import'

const validation = validateStoreRow(excelRow)
if (validation.valid) {
  const store = transformExcelRowToStore(excelRow)
}
```

---

### 2. **admin-dashboard/src/utils/generate-excel-template.ts** ✅ NUEVO

**Propósito:** Generar y descargar archivos Excel template

**Funciones:**

- `downloadStoresExcelTemplate()` - Descarga Excel con 5 tiendas de ejemplo + instrucciones
- `downloadBlankStoresTemplate()` - Descarga Excel vacío con 20 filas listas

**Características:**

- Hoja "Ejemplo" con datos de referencia
- Hoja "Instrucciones" con pasos
- Formatting automático (headers en azul, ancho de columnas ajustado)
- 20 filas vacías para rellenar en la plantilla en blanco

**Uso:**

```typescript
import {
  downloadStoresExcelTemplate,
  downloadBlankStoresTemplate,
} from '@/utils/generate-excel-template'

// En un componente o botón
downloadStoresExcelTemplate() // Descarga ejemplo
downloadBlankStoresTemplate() // Descarga plantilla vacía
```

---

### 3. **admin-dashboard/src/components/stores/ImportExcelModal.vue** ✅ ACTUALIZADO

**Cambios:**

- Agregado nuevos botones de descarga en la parte superior
- Integración con funciones de generación de templates
- Dos botones claramente etiquetados:
  - 📋 **Ejemplo Completo** - Ver formato con datos reales
  - 📝 **Plantilla Vacía** - Descargar para llenar con tus datos

**Nuevo marcado:**

```vue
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
```

**Nuevos estilos:**

- `.template-downloads` - Caja con fondo gris y borde azul
- `.btn-outline` - Botones con borde y hover states

---

### 4. **IMPORT_STORES_FORMAT.md** ✅ ACTUALIZADO

**Cambios:**

- Agregado banner sobre descarga de templates
- Referencia a ubicación en modal de admin
- Links directos a herramientas online (LatLong.net, etc)
- Ampliado FAQ con respuestas sobre templates
- Instrucciones paso a paso mejoradas

---

## Flujo de Usuario - Importar Tiendas

### Usuario Admin:

1. **Ve a Admin → Tiendas**
2. **Haz clic en "Importar Excel"**
   ↓
3. **Modal se abre con dos opciones:**
   - 📋 Descarga "Ejemplo Completo" para ver el formato
   - 📝 Descarga "Plantilla Vacía" para rellenar
     ↓
4. **Completa el Excel con tus datos:**
   - Nombre (obligatorio)
   - Dirección (obligatorio)
   - Latitud (obligatorio, -90 a 90)
   - Longitud (obligatorio, -180 a 180)
   - Teléfono (opcional)
     ↓
5. **Selecciona archivo en el modal**
   ↓
6. **Ve preview de tiendas a importar**
   ↓
7. **Haz clic "Importar X Tiendas"**
   ↓
8. **Tiendas aparecen en la tabla principal**

---

## Validaciones Implementadas

### En `validateStoreRow()`:

✅ **Nombre:**

- No puede estar vacío
- Debe ser texto
- Debe tener al menos 1 carácter

✅ **Dirección:**

- No puede estar vacía
- Debe ser texto
- Debe tener al menos 1 carácter

✅ **Latitud:**

- Requerida
- Debe ser número
- Debe estar entre -90 y 90

✅ **Longitud:**

- Requerida
- Debe ser número
- Debe estar entre -180 y 180

✅ **Teléfono:**

- Opcional
- Si está presente, debe ser texto

---

## Datos de Ejemplo en Template

El "Ejemplo Completo" contiene estas 5 tiendas:

```
1. SuperMercado Central
   Dirección: Av. Libertador 1234, CABA
   Latitud: -34.6037
   Longitud: -58.3816
   Teléfono: +504 2234-5678

2. Tienda Don Pedro
   Dirección: Corrientes 5678, Palermo
   Latitud: -34.5875
   Longitud: -58.4200
   Teléfono: +504 2345-6789

3. Estación Shell Norte
   Dirección: Panamericana Km 25, Tigre
   Latitud: -34.4200
   Longitud: -58.5800
   Teléfono: (vacío)

4. YPF Plaza Italia
   Dirección: Av. Santa Fe 3456, CABA
   Latitud: -34.5844
   Longitud: -58.4207
   Teléfono: +504 2456-7890

5. Carrefour Express
   Dirección: Av. Cabildo 2890, Belgrano
   Latitud: -34.5631
   Longitud: -58.4553
   Teléfono: (vacío)
```

---

## Dependencias

**Librería XLSX** (ya instalada):

```bash
npm list xlsx
# Resultado: xlsx@latest
```

Los templates se generan en el cliente usando la librería `xlsx` que ya está disponible en el proyecto.

---

## Instrucciones de Uso para Usuarios

### Descarga de Templates:

1. **Abre Admin Dashboard**
2. **Ve a Tiendas → Importar Excel**
3. **Elige una opción:**
   - 📋 **Ejemplo Completo** - Para ver cómo debe ser el formato
   - 📝 **Plantilla Vacía** - Para agregar tus tiendas
4. **Llena el Excel con tus datos**
5. **Sube el archivo en el modal**
6. **Verifica y confirma importación**

### Obtener Coordenadas GPS:

- **Google Maps:** Busca dirección → clic derecho → copia coordenadas
- **LatLong.net:** Busca dirección directamente
- **Google Earth:** Busca ubicación → clic derecho → coordenadas

---

## Próximos Pasos (Opcional)

1. **Agregar validación avanzada:**

   - Verificar direcciones duplicadas
   - Usar Google Geocoding API para validar dirección
   - Detectar coordenadas inválidas

2. **Mejorar UX:**

   - Agregar barra de progreso durante importación
   - Mostrar resumen de lo importado
   - Opción de ver reporte de errores

3. **Integración con mapas:**
   - Mostrar preview visual de ubicaciones en mapa
   - Detectar tiendas muy cercanas

---

## Pruebas

Para probar la funcionalidad:

1. **Descarga plantilla vacía**
2. **Agrega 3-5 tiendas** con coordenadas válidas
3. **Sube el archivo** en el modal
4. **Verifica que aparecen** en la tabla de tiendas
5. **Revisa que las coordenadas sean correctas** en la base de datos

---

**Fecha:** 2024
**Versión:** 1.0
**Estado:** ✅ Completado
