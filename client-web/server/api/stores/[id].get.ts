export default defineEventHandler(async (event) => {
  const storeId = getRouterParam(event, 'id')

  if (!storeId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Store ID is required',
    })
  }

  // Mock store data for now
  // In production, this would fetch from Supabase
  const mockStores: Record<string, any> = {
    'store-001': {
      id: 'store-001',
      name: 'SuperMercado Central',
      location: 'Av. Libertador 1234, CABA',
      latitude: -34.6037,
      longitude: -58.3816,
      status: 'active',
    },
    'store-002': {
      id: 'store-002',
      name: 'Kiosco Don Pedro',
      location: 'Corrientes 5678, Palermo',
      latitude: -34.5875,
      longitude: -58.42,
      status: 'active',
    },
    'store-003': {
      id: 'store-003',
      name: 'Estación Shell Norte',
      location: 'Panamericana Km 25, Tigre',
      latitude: -34.42,
      longitude: -58.58,
      status: 'active',
    },
  }

  const store = mockStores[storeId]

  if (!store) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Store not found',
    })
  }

  return {
    data: store,
  }
})
