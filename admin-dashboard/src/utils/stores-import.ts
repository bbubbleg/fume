/**
 * Generador de template Excel para importación de tiendas
 * Este archivo contiene el formato exacto que necesitan los archivos Excel
 */

export const STORES_IMPORT_TEMPLATE = {
  headers: [
    'Nombre',
    'Dirección',
    'Latitud',
    'Longitud',
    'Teléfono'
  ],
  
  example_rows: [
    [
      'SuperMercado Central',
      'Av. Libertador 1234, CABA',
      '-34.6037',
      '-58.3816',
      '+504 2234-5678'
    ],
    [
      'Tienda Don Pedro',
      'Corrientes 5678, Palermo',
      '-34.5875',
      '-58.4200',
      '+504 2345-6789'
    ],
    [
      'Estación Shell Norte',
      'Panamericana Km 25, Tigre',
      '-34.4200',
      '-58.5800',
      ''
    ],
    [
      'YPF Plaza Italia',
      'Av. Santa Fe 3456, CABA',
      '-34.5844',
      '-58.4207',
      '+504 2456-7890'
    ],
    [
      'Carrefour Express',
      'Av. Cabildo 2890, Belgrano',
      '-34.5631',
      '-58.4553',
      ''
    ]
  ],

  column_descriptions: {
    'Nombre': {
      type: 'Texto',
      required: true,
      example: 'SuperMercado Central',
      description: 'Nombre de la tienda'
    },
    'Dirección': {
      type: 'Texto',
      required: true,
      example: 'Av. Libertador 1234, CABA',
      description: 'Dirección completa de la tienda'
    },
    'Latitud': {
      type: 'Número decimal',
      required: true,
      example: '-34.6037',
      description: 'Coordenada de latitud (entre -90 y 90)',
      validation: 'number between -90 and 90'
    },
    'Longitud': {
      type: 'Número decimal',
      required: true,
      example: '-58.3816',
      description: 'Coordenada de longitud (entre -180 y 180)',
      validation: 'number between -180 and 180'
    },
    'Teléfono': {
      type: 'Texto',
      required: false,
      example: '+504 2234-5678',
      description: 'Número de teléfono de contacto (opcional)'
    }
  }
}

/**
 * Valida que un objeto de tienda tenga el formato correcto
 */
export function validateStoreRow(row: Record<string, unknown>): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  // Validar nombre
  if (!row.Nombre || typeof row.Nombre !== 'string' || row.Nombre.trim() === '') {
    errors.push('Nombre es requerido y debe ser texto')
  }

  // Validar dirección
  if (!row.Dirección || typeof row.Dirección !== 'string' || row.Dirección.trim() === '') {
    errors.push('Dirección es requerida y debe ser texto')
  }

  // Validar latitud
  if (!row.Latitud) {
    errors.push('Latitud es requerida')
  } else {
    const lat = parseFloat(row.Latitud as string)
    if (isNaN(lat) || lat < -90 || lat > 90) {
      errors.push(`Latitud debe ser un número entre -90 y 90 (valor: ${row.Latitud})`)
    }
  }

  // Validar longitud
  if (!row.Longitud) {
    errors.push('Longitud es requerida')
  } else {
    const lng = parseFloat(row.Longitud as string)
    if (isNaN(lng) || lng < -180 || lng > 180) {
      errors.push(`Longitud debe ser un número entre -180 y 180 (valor: ${row.Longitud})`)
    }
  }

  // Teléfono es opcional, solo validar si está presente
  if (row.Teléfono && typeof row.Teléfono !== 'string') {
    errors.push('Teléfono debe ser texto')
  }

  return {
    valid: errors.length === 0,
    errors
  }
}

/**
 * Transforma un objeto de Excel a formato de tienda
 */
export function transformExcelRowToStore(row: Record<string, unknown>) {
  return {
    name: (row.Nombre as string || '').trim(),
    location: (row.Dirección as string || '').trim(),
    latitude: parseFloat(row.Latitud as string),
    longitude: parseFloat(row.Longitud as string),
    phone: row.Teléfono ? ((row.Teléfono as string) || '').trim() : null,
    status: 'active'
  }
}
