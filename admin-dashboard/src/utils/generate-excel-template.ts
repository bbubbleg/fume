/**
 * Generador de archivo Excel template para importación de tiendas
 * Requiere la librería 'xlsx' (ya instalada en el proyecto)
 */

import * as XLSX from 'xlsx'
import { STORES_IMPORT_TEMPLATE } from './stores-import'

/**
 * Genera y descarga un archivo Excel template para importación de tiendas
 */
export function downloadStoresExcelTemplate() {
  // Crear un nuevo workbook
  const workbook = XLSX.utils.book_new()

  // Crear hojas con ejemplos y instrucciones
  const exampleSheet = createExampleSheet()
  const instructionsSheet = createInstructionsSheet()

  // Agregar las hojas al workbook
  XLSX.utils.book_append_sheet(workbook, exampleSheet, 'Ejemplo')
  XLSX.utils.book_append_sheet(workbook, instructionsSheet, 'Instrucciones')

  // Descargar el archivo
  const filename = `FumeRecycle_ImportarTiendas_Template_${new Date().getTime()}.xlsx`
  XLSX.writeFile(workbook, filename)
}

/**
 * Crea la hoja con datos de ejemplo
 */
function createExampleSheet() {
  const data = [
    STORES_IMPORT_TEMPLATE.headers,
    ...STORES_IMPORT_TEMPLATE.example_rows
  ]

  const worksheet = XLSX.utils.aoa_to_sheet(data)

  // Aplicar ancho automático a las columnas
  const columnWidths = [25, 35, 12, 12, 18]
  worksheet['!cols'] = columnWidths.map(w => ({ wch: w }))

  // Aplicar estilos a la primera fila (headers)
  const headerStyle = {
    font: { bold: true, color: { rgb: 'FFFFFF' } },
    fill: { fgColor: { rgb: '2563EB' } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true }
  }

  // Aplicar estilo a los headers
  XLSX.utils.sheet_add_aoa(worksheet, [[]], { origin: 'A1' })
  for (let col = 0; col < STORES_IMPORT_TEMPLATE.headers.length; col++) {
    const cellAddress = XLSX.utils.encode_col(col) + '1'
    if (worksheet[cellAddress]) {
      worksheet[cellAddress].s = headerStyle
    }
  }

  return worksheet
}

/**
 * Crea la hoja con instrucciones de uso
 */
function createInstructionsSheet() {
  const instructions = [
    ['INSTRUCCIONES PARA IMPORTAR TIENDAS'],
    [],
    ['PASOS:'],
    ['1. Utiliza la hoja "Ejemplo" como referencia'],
    ['2. Completa los datos de tus tiendas en las columnas indicadas'],
    ['3. Asegúrate que todos los campos requeridos estén llenos'],
    ['4. Guarda el archivo como .xlsx o .xls'],
    ['5. En el admin, ve a Tiendas > Importar Excel y sube tu archivo'],
    [],
    ['COLUMNAS REQUERIDAS:'],
    ['Nombre', 'Nombre de la tienda', 'Ej: SuperMercado Central'],
    ['Dirección', 'Dirección completa', 'Ej: Av. Libertador 1234, CABA'],
    ['Latitud', 'Coordenada de latitud (-90 a 90)', 'Ej: -34.6037'],
    ['Longitud', 'Coordenada de longitud (-180 a 180)', 'Ej: -58.3816'],
    [],
    ['COLUMNAS OPCIONALES:'],
    ['Teléfono', 'Número de contacto', 'Ej: +504 2234-5678'],
    [],
    ['CÓMO OBTENER COORDENADAS GPS:'],
    ['1. Abre Google Maps'],
    ['2. Busca la dirección de tu tienda'],
    ['3. Click derecho en la ubicación'],
    ['4. Copia las coordenadas que aparecen'],
    [],
    ['VALIDACIONES:'],
    ['- No dejar campos requeridos en blanco'],
    ['- Latitud debe estar entre -90 y 90'],
    ['- Longitud debe estar entre -180 y 180'],
    ['- Los nombres deben ser texto'],
    []
  ]

  const worksheet = XLSX.utils.aoa_to_sheet(instructions)

  // Configurar ancho de columnas
  worksheet['!cols'] = [
    { wch: 25 },
    { wch: 35 },
    { wch: 30 }
  ]

  return worksheet
}

/**
 * Descarga un archivo Excel vacío con solo los headers
 * Útil para que el usuario complete desde cero
 */
export function downloadBlankStoresTemplate() {
  const workbook = XLSX.utils.book_new()

  // Crear hoja con solo los headers
  const data = [STORES_IMPORT_TEMPLATE.headers]
  const worksheet = XLSX.utils.aoa_to_sheet(data)

  // Agregar 20 filas vacías para que el usuario complete
  for (let i = 0; i < 20; i++) {
    data.push(['', '', '', '', ''])
  }

  worksheet['!cols'] = [25, 35, 12, 12, 18].map(w => ({ wch: w }))

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Tiendas')

  const filename = `FumeRecycle_Tiendas_BlankTemplate_${new Date().getTime()}.xlsx`
  XLSX.writeFile(workbook, filename)
}
