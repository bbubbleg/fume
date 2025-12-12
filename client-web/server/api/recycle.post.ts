export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // Validate required fields
  const requiredFields = ['store_id', 'product_id', 'user_dni', 'user_name']
  for (const field of requiredFields) {
    if (!body[field]) {
      throw createError({
        statusCode: 400,
        statusMessage: `${field} is required`,
      })
    }
  }

  // In production, this would:
  // 1. Create user profile if doesn't exist (by DNI)
  // 2. Insert into recycle_logs table
  // 3. Update store_product_inventory
  // 4. If won_prize, update store_reward_inventory and create rewards_claimed entry

  const recycleLogData = {
    id: `log-${Date.now()}`,
    store_id: body.store_id,
    product_id: body.product_id,
    user_dni: body.user_dni,
    user_name: body.user_name,
    user_phone: body.user_phone || null,
    won_prize: body.won_prize,
    reward_id: body.reward_id || null,
    created_at: new Date().toISOString(),
  }

  console.log('Recycle log created:', recycleLogData)

  // Simulate database save delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  return {
    success: true,
    data: recycleLogData,
    message: body.won_prize
      ? 'Reciclaje registrado y premio asignado'
      : 'Reciclaje registrado exitosamente',
  }
})
