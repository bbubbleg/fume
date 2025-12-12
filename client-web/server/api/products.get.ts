export default defineEventHandler(async (event) => {
  // Mock products data for now
  // In production, this would fetch from Supabase vape_products table
  return {
    data: [
      {
        id: 'prod-001',
        brand: 'Vuse',
        model: 'Alto Original',
        points_value: 10,
        recycle_points: 5,
        image_url: null,
        status: 'active',
      },
      {
        id: 'prod-002',
        brand: 'Juul',
        model: 'Classic Pod',
        points_value: 15,
        recycle_points: 8,
        image_url: null,
        status: 'active',
      },
      {
        id: 'prod-003',
        brand: 'IQOS',
        model: 'Heets Amber',
        points_value: 12,
        recycle_points: 6,
        image_url: null,
        status: 'active',
      },
      {
        id: 'prod-004',
        brand: 'Logic',
        model: 'Compact',
        points_value: 8,
        recycle_points: 4,
        image_url: null,
        status: 'active',
      },
      {
        id: 'prod-005',
        brand: 'myblu',
        model: 'Intense Touch',
        points_value: 10,
        recycle_points: 5,
        image_url: null,
        status: 'active',
      },
      {
        id: 'prod-other',
        brand: 'Otro',
        model: 'Especificar en tienda',
        points_value: 5,
        recycle_points: 3,
        image_url: null,
        status: 'active',
      },
    ],
  }
})
