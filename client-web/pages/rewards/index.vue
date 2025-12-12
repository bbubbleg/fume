<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">🏆 Recompensas</h1>
      <p class="text-xl text-gray-600">
        Descubre todos los premios que puedes ganar reciclando con FUMÉ
      </p>
    </div>

    <!-- Coming Soon -->
    <div class="bg-white rounded-xl shadow-lg p-12 text-center">
      <div class="text-8xl mb-6">🚧</div>
      <h2 class="text-3xl font-bold text-gray-900 mb-4">¡Próximamente!</h2>
      <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
        Estamos trabajando en una increíble sección de recompensas donde podrás ver todos los premios disponibles,
        tu historial de ganancias y mucho más.
      </p>

      <div class="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div class="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-100">
          <div class="text-3xl mb-3">💰</div>
          <h3 class="font-semibold text-blue-900 mb-2">Descuentos</h3>
          <p class="text-blue-700 text-sm">Obtén descuentos en tus compras favoritas</p>
        </div>

        <div class="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg border border-green-100">
          <div class="text-3xl mb-3">🎁</div>
          <h3 class="font-semibold text-green-900 mb-2">Productos Gratis</h3>
          <p class="text-green-700 text-sm">Gana bebidas, snacks y más sin costo</p>
        </div>

        <div class="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-100">
          <div class="text-3xl mb-3">⭐</div>
          <h3 class="font-semibold text-purple-900 mb-2">Experiencias</h3>
          <p class="text-purple-700 text-sm">Accede a experiencias únicas y exclusivas</p>
        </div>
      </div>

      <div class="mt-8">
        <NuxtLink to="/stores" class="btn-primary">
          🏪 Ir a Reciclar
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// SEO Meta
definePageMeta({
  title: 'Recompensas - FUMÉ',
  description: 'Descubre todas las recompensas que puedes ganar reciclando tus vapes con FUMÉ'
})
</script>