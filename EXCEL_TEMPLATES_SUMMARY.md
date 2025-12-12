# 📊 Importación de Tiendas - Resumen Implementado

## ¿Qué se implementó?

Se ha **integrado un sistema de descargas de templates Excel** en el modal de importación de tiendas. Ahora los usuarios admin pueden descargar archivos pre-formateados para importar tiendas de forma mucho más fácil.

---

## 🎁 Lo Que Puedes Hacer Ahora

### ✨ Descarga Templates Directamente

Cuando haces clic en **"Importar Excel"** en la sección Tiendas del admin, verás **dos botones nuevos** en la parte superior:

1. **📋 Ejemplo Completo**

   - Descarga un Excel con 5 tiendas de ejemplo
   - Incluye instrucciones en una segunda hoja
   - Perfecto para ver exactamente el formato requerido

2. **📝 Plantilla Vacía**
   - Descarga un Excel con 20 filas listas
   - Solo los headers (Nombre, Dirección, Latitud, Longitud, Teléfono)
   - Listo para que relaciones con tus tiendas

### ✅ Validación Inteligente

El sistema valida automáticamente que:

- Nombre y Dirección no estén vacíos
- Latitud esté entre -90 y 90
- Longitud esté entre -180 y 180
- El formato sea correcto

### 📖 Documentación Mejorada

- Archivo `IMPORT_STORES_FORMAT.md` actualizado
- `TEMPLATES_DOWNLOAD_GUIDE.md` con guía visual
- `EXCEL_IMPORT_IMPLEMENTATION.md` con detalles técnicos

---

## 🚀 Cómo Usar

### Opción A: Usar el Ejemplo (Recomendado para primeros intentos)

```
1. Admin Dashboard → Tiendas → "Importar Excel"
2. Haz clic en "📋 Ejemplo Completo"
3. Se descargará un archivo con 5 tiendas ejemplo
4. Abre el archivo para ver el formato exacto
5. Copia el formato y crea tu propio archivo
6. Sube tu archivo en el modal
```

### Opción B: Usar la Plantilla Vacía (Para importaciones masivas)

```
1. Admin Dashboard → Tiendas → "Importar Excel"
2. Haz clic en "📝 Plantilla Vacía"
3. Se descargará un Excel con 20 filas vacías
4. Completa con tus tiendas:
   - Nombre: Tu nombre de tienda
   - Dirección: Tu dirección
   - Latitud: Copia de Google Maps
   - Longitud: Copia de Google Maps
   - Teléfono: Opcional
5. Guarda como .xlsx
6. Sube en el modal
```

---

## 📋 Estructura del Archivo Excel

El archivo que descargues (o que crees) debe tener esta estructura:

| Nombre               | Dirección           | Latitud  | Longitud | Teléfono       |
| -------------------- | ------------------- | -------- | -------- | -------------- |
| SuperMercado Central | Av. Libertador 1234 | -34.6037 | -58.3816 | +504 2234-5678 |
| Tienda Don Pedro     | Corrientes 5678     | -34.5875 | -58.4200 | +504 2345-6789 |
| ...                  | ...                 | ...      | ...      | ...            |

**Importante:**

- ✅ 5 columnas: Nombre, Dirección, Latitud, Longitud, Teléfono
- ✅ Orden exacto (no cambies el orden)
- ✅ Latitud y Longitud son números (ej: -34.6037)
- ❌ Teléfono es OPCIONAL (puedes dejar vacío)
- ❌ No agregues filas en blanco en medio

---

## 📍 Cómo Obtener Coordenadas GPS

### Método más fácil: Google Maps

1. Abre [Google Maps](https://www.google.com/maps)
2. Busca tu dirección
3. Haz **clic derecho** en la ubicación (pin rojo)
4. Las coordenadas aparecen en la parte superior
5. **Primera número = Latitud**, **Segundo = Longitud**

Ejemplo:

```
Google Maps muestra: -34.6037, -58.3816
Tu Excel debe tener:
Latitud: -34.6037
Longitud: -58.3816
```

### Alternativas:

- [LatLong.net](https://www.latlong.net/) - Busca dirección directamente
- [Geolocation.co](https://www.geolocation.co/) - Otro buscador GPS
- [Google Earth](https://earth.google.com/) - Clic derecho en ubicación

---

## 🔧 Archivos Modificados

**Creados:**

- `/admin-dashboard/src/utils/stores-import.ts` - Validación de datos
- `/admin-dashboard/src/utils/generate-excel-template.ts` - Generador de Excel

**Modificados:**

- `/admin-dashboard/src/components/stores/ImportExcelModal.vue` - Agregados botones

**Documentación:**

- `/IMPORT_STORES_FORMAT.md` - Actualizado
- `/EXCEL_IMPORT_IMPLEMENTATION.md` - Nuevo
- `/TEMPLATES_DOWNLOAD_GUIDE.md` - Nuevo

---

## ✨ Características Principales

### ✅ Descargas Directas

Los botones están **dentro del modal** de importación, no necesitas ir a otro lugar

### ✅ Dos Formatos

Elige entre ver un ejemplo completo o una plantilla para completar

### ✅ Validación Automática

El sistema verifica que todos los datos sean correctos antes de importar

### ✅ Formatting Automático

Los Excel descargados tienen:

- Headers en azul oscuro con texto blanco
- Columnas con ancho automático
- Formatos numéricos correctos para coordenadas

---

## 🎯 Próximos Pasos (Opcionales)

- [ ] Agregar vista previa de tiendas en mapa antes de importar
- [ ] Validación de direcciones con Google Geocoding
- [ ] Detección de tiendas duplicadas
- [ ] Historial de importaciones realizadas
- [ ] Exportar tiendas actuales como Excel

---

## 💡 Pro Tips

1. **Descarga primero el ejemplo** - Te ayudará a entender exactamente qué datos necesita el sistema

2. **Google Maps es tu amigo** - Usa "clic derecho" para obtener coordenadas exactas

3. **Guarda como .xlsx** - Aunque .xls también funciona, .xlsx es más moderno

4. **Verifica antes de importar** - La vista previa te muestra cómo se verán tus tiendas

5. **Teléfono es opcional** - No necesitas completarlo si no tienes el número

6. **Una tienda por fila** - Cada fila es una tienda diferente

---

## 📞 Solución de Problemas

### ❌ "No se encontraron tiendas válidas"

→ Descarga el ejemplo para verificar el formato exacto

### ❌ "Latitud/Longitud fuera de rango"

→ Verifica que:

- Latitud esté entre -90 y 90
- Longitud esté entre -180 y 180

### ❌ "Error al leer archivo"

→ Intenta:

1. Guardar como .xlsx (no .xls)
2. Cierra el archivo en Excel antes de subir
3. Descarga una plantilla fresh y prueba de nuevo

### ❌ Los botones de descarga no aparecen

→ Refresh la página (Cmd+R o Ctrl+R)

---

## 🎓 Ejemplo Paso a Paso

### Quiero importar 3 tiendas:

1. **Descargo plantilla vacía**

   - Clic en "📝 Plantilla Vacía"
   - Se descarga `FumeRecycle_Tiendas_BlankTemplate_*.xlsx`

2. **Abro el Excel y completo:**

   ```
   Nombre               | Dirección              | Latitud   | Longitud   | Teléfono
   Mi Tienda 1          | Calle Principal 123    | -34.6037  | -58.3816   |
   Mi Tienda 2          | Avenida Secundaria 456 | -34.5900  | -58.4100   |
   Mi Tienda 3          | Camino Tercera 789     | -34.5750  | -58.3900   | +504 1234-5678
   ```

3. **Guardo archivo como .xlsx**

4. **Vuelvo a Admin → Tiendas → Importar Excel**

5. **Subo el archivo**

6. **Veo preview con mis 3 tiendas**

7. **Hago clic "Importar 3 Tiendas"**

8. **¡Listo! Aparecen en la tabla** ✅

---

**¡Ya está todo listo para usar!**  
**Descarga los templates y comienza a importar tiendas. 🎉**

---

_Versión: 1.0 | Fecha: 2024_
