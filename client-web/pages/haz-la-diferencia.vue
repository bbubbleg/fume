<template>
  <div class="min-h-screen bg-gradient-to-b from-blue-50 to-white">
    <!-- Hero Section -->
    <section class="py-20 bg-blue-600 text-white">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-5xl md:text-6xl font-bold mb-6">HAZ LA DIFERENCIA</h1>
        <p class="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
          FUMÉ es una marca comprometida con la protección del medio ambiente a través de este programa de reciclaje que
          permitirá la eliminación fácil y segura de todas las piezas y componentes de nuestros dispositivos.
        </p>
      </div>
    </section>

    <!-- Main Content -->
    <div class="container mx-auto px-4 py-20">
      <!-- PROBLEMA Section -->
      <section class="mb-20">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold text-gray-900 mb-8 text-center">PROBLEMA</h2>
          <div class="bg-white rounded-lg shadow-lg p-8 border-l-4 border-red-600">
            <p class="text-lg text-gray-700 mb-6 leading-relaxed">
              Otros fabricantes de cigarrillos electrónicos no brindan a los consumidores instrucciones claras sobre
              cómo manejar adecuadamente los desechos de los cigarrillos electrónicos. Dejan la responsabilidad de
              descubrir cómo deshacerse de los cigarrillos electrónicos de manera segura al consumidor.
            </p>
            <p class="text-lg text-gray-700 leading-relaxed">
              Un vaporizador, al igual que un teléfono celular, contiene una placa de circuito conteniendo Aluminio y
              Litio. Debido a esto, los cigarrillos electrónicos desechables no deben tirarse a la basura.
            </p>
          </div>
        </div>
      </section>

      <!-- SOLUCIÓN Section -->
      <section class="mb-20">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold text-gray-900 mb-8 text-center">SOLUCIÓN</h2>
          <div class="bg-white rounded-lg shadow-lg p-8 border-l-4 border-green-600">
            <p class="text-lg text-gray-700 leading-relaxed mb-6">
              FUMÉ colocará cajas de reciclaje en todos los puntos de venta en Honduras, en la cual nuestros clientes
              podrán colocar sus FUMÉS vacíos para ser reciclados.
            </p>
            <p class="text-lg text-gray-700 leading-relaxed">
              La empresa de reciclaje <a href="http://reciclajediamante.com/" target="_blank"
                class="text-blue-600 hover:text-blue-700 font-semibold">Diamante</a> recolectarán las cajas conteniendo
              las baterías, y de ellas separarán el cobalto, sales de litio, acero inoxidable, cobre, aluminio y
              plástico.
            </p>
          </div>
        </div>
      </section>

      <!-- CÓMO FUNCIONA Section -->
      <section class="mb-20">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold text-gray-900 mb-8 text-center">CÓMO FUNCIONA</h2>
          <div class="grid md:grid-cols-3 gap-8">
            <div class="bg-white rounded-lg shadow-lg p-8 text-center">
              <div class="text-5xl font-bold text-blue-600 mb-4">1</div>
              <h3 class="text-xl font-bold text-gray-900 mb-4">Disfruta de tu FUMÉ</h3>
              <p class="text-gray-700">Usa y disfruta tu FUMÉ como siempre.</p>
            </div>
            <div class="bg-white rounded-lg shadow-lg p-8 text-center">
              <div class="text-5xl font-bold text-blue-600 mb-4">2</div>
              <h3 class="text-xl font-bold text-gray-900 mb-4">Deposita en Tienda</h3>
              <p class="text-gray-700">Visita un punto de venta y deposita tu FUMÉ en las cajas de reciclaje del
                mostrador.</p>
            </div>
            <div class="bg-white rounded-lg shadow-lg p-8 text-center">
              <div class="text-5xl font-bold text-blue-600 mb-4">3</div>
              <h3 class="text-xl font-bold text-gray-900 mb-4">Reciclaje</h3>
              <p class="text-gray-700">La empresa Diamante recolecta y recicla cada componente de forma segura.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- GANA RECICLANDO Section -->
      <section class="mb-20">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl font-bold text-gray-900 mb-8 text-center">¡GANÁ RECICLANDO CON FUMÉ!</h2>
          <div class="bg-gradient-to-r from-green-500 to-blue-600 rounded-lg shadow-lg p-12 text-white">
            <p class="text-xl leading-relaxed mb-6">
              ¡Ganá reciclando con nosotros! Por cada FUMÉ o cigarro electrónico que recicles, recibirás un raspable
              FUMÉ con el cual podrás ganar premios al instante!
            </p>
            <p class="text-lg leading-relaxed">
              El lanzamiento de este nuevo programa de reciclaje es una solución proactiva para tratar de proteger el
              medio ambiente contra los desechos plásticos, peligrosos y electrónicos presentes en los dispositivos.
            </p>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="text-center py-12">
        <h3 class="text-3xl font-bold text-gray-900 mb-8">Empieza a Reciclar Hoy</h3>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/stores" class="btn-primary text-lg px-8 py-4">
            📍 Encontrar Tienda Cercana
          </NuxtLink>
          <NuxtLink to="/auth/register" class="btn-secondary text-lg px-8 py-4">
            🌱 Crear Mi Cuenta
          </NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { useHead } from '#app'

useHead({
  title: 'Haz la Diferencia - FUMÉ Reciclaje',
  meta: [
    {
      name: 'description',
      content: 'Conoce cómo FUMÉ está protegiendo el ambiente a través de nuestro programa de reciclaje sostenible.'
    }
  ]
})
</script>

<style scoped>
.btn-primary {
  @apply bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-lg shadow-md transition-all duration-200;
}

.btn-secondary {
  @apply bg-white hover:bg-gray-50 text-gray-700 font-semibold py-2.5 px-6 rounded-lg border-2 border-gray-300 transition-all duration-200;
}
</style>
