# Formato de Importación de Tiendas - FUMÉ

## Resumen Rápido - Descargar Templates

**📋 Ejemplo Completo** - Contiene 5 tiendas de ejemplo + instrucciones  
**📝 Plantilla Vacía** - 20 filas listas para completar

Ambos templates están disponibles directamente en el **modal de importación** del admin ➜ Tiendas ➜ Importar Excel

---

## Columnas Requeridas

El archivo Excel (.xlsx o .xls) debe contener las siguientes columnas **en orden**:

### 1. **Nombre** (obligatorio)

- Nombre de la tienda
- Ejemplo: "SuperMercado Central", "Tienda Don Pedro"
- Tipo: Texto
- Máximo: Sin límite

### 2. **Dirección** (obligatorio)

- Dirección completa de la tienda
- Ejemplo: "Av. Libertador 1234, CABA", "Corrientes 5678, Palermo"
- Tipo: Texto
- Máximo: Sin límite

### 3. **Latitud** (obligatorio)

- Coordenada de latitud (GPS)
- Ejemplo: "-34.6037"
- Tipo: Número decimal
- Rango: -90 a 90

### 4. **Longitud** (obligatorio)

- Coordenada de longitud (GPS)
- Ejemplo: "-58.3816"
- Tipo: Número decimal
- Rango: -180 a 180

### 5. **Teléfono** (opcional)

- Número de contacto
- Ejemplo: "+504 1234-5678"
- Tipo: Texto
- Máximo: Sin límite

---

## Ejemplo de Excel Válido

| Nombre               | Dirección                 | Latitud  | Longitud | Teléfono       |
| -------------------- | ------------------------- | -------- | -------- | -------------- |
| SuperMercado Central | Av. Libertador 1234, CABA | -34.6037 | -58.3816 | +504 2234-5678 |
| Tienda Don Pedro     | Corrientes 5678, Palermo  | -34.5875 | -58.4200 | +504 2345-6789 |
| Estación Shell Norte | Panamericana Km 25, Tigre | -34.4200 | -58.5800 |                |
| YPF Plaza Italia     | Av. Santa Fe 3456, CABA   | -34.5844 | -58.4207 | +504 2456-7890 |

---

## Notas Importantes

1. **Las primeras 4 columnas son obligatorias** (Nombre, Dirección, Latitud, Longitud)
2. **La columna Teléfono es opcional** - puede dejarla vacía
3. **Las coordenadas deben ser números decimales** - usar punto (.) como separador decimal
4. **No incluir encabezados duplicados** - asegúrate de que la primera fila sea el encabezado
5. **Eliminar espacios en blanco al final de las celdas**
6. **Usar UTF-8 como codificación**

---

## Cómo Obtener Coordenadas GPS

### Opción 1: Google Maps

1. Abre Google Maps
2. Haz clic derecho en la ubicación
3. Se mostrarán las coordenadas en la parte superior
4. Copia las coordenadas (formato: "-34.6037, -58.3816")
5. Separa en Latitud (-34.6037) y Longitud (-58.3816)

### Opción 2: Herramientas Online

- https://www.latlong.net/
- https://www.gps-coordinates.net/
- https://www.maps.ie/coordinates.html

---

## Pasos para Importar

1. Prepara tu archivo Excel con la estructura anterior
2. Ve al Admin Dashboard → Tiendas
3. Haz clic en el botón "Importar Excel"
4. Selecciona tu archivo .xlsx o .xls
5. Verifica la vista previa de los datos
6. Haz clic en "Importar [N] Tiendas"
7. ¡Listo! Las tiendas se han añadido a la base de datos

---

## Validaciones

El sistema validará:

- ✅ Que todos los campos obligatorios estén completos
- ✅ Que las coordenadas sean números válidos
- ✅ Que la latitud esté entre -90 y 90
- ✅ Que la longitud esté entre -180 y 180
- ✅ Que el nombre no esté vacío

Si hay errores, se mostrarán en rojo y podrás corregir el archivo.
