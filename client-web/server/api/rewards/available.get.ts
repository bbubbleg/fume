export default defineEventHandler(async (event) => {
  const storeId = getQuery(event).store_id as string

  if (!storeId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'store_id parameter is required',
    })
  }

  // Mock available rewards for the store
  // In production, this would query store_reward_inventory
  // where quantity > 0 and status = 'active'
  const mockRewards = [
    {
      id: 'reward-001',
      name: 'Descuento 20% en próxima compra',
      type: 'discount',
      value: 20,
      available_quantity: 5,
    },
    {
      id: 'reward-002',
      name: 'Bebida gratis',
      type: 'product',
      value: 0,
      available_quantity: 8,
    },
    {
      id: 'reward-003',
      name: 'Snack de cortesía',
      type: 'product',
      value: 0,
      available_quantity: 12,
    },
    {
      id: 'reward-004',
      name: '$5 de descuento',
      type: 'discount',
      value: 5,
      available_quantity: 3,
    },
  ]

  // Filter rewards with available stock
  const availableRewards = mockRewards.filter(
    (reward) => reward.available_quantity > 0
  )

  // If no rewards available, return empty array
  if (availableRewards.length === 0) {
    return {
      data: [],
      message: 'No hay premios disponibles en esta tienda',
    }
  }

  // Return random reward (simulating roulette selection)
  const randomReward =
    availableRewards[Math.floor(Math.random() * availableRewards.length)]

  return {
    data: randomReward,
  }
})
