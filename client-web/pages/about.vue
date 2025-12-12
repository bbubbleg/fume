<template>
  <div class="min-h-screen bg-white flex flex-col">
    <!-- Header -->
    <section class="py-20 md:py-32 overflow-hidden border-b border-gray-200">
      <div class="container mx-auto px-4">
        <h1 class="text-5xl md:text-6xl font-light tracking-tight mb-6 text-gray-900">
          SOBRE NOSOTROS
        </h1>
        <p class="text-lg text-gray-700 leading-relaxed font-light max-w-2xl">
          FUMÉ es una plataforma comprometida con la protección del medio ambiente a través del reciclaje responsable.
        </p>
      </div>
    </section>

    <!-- Main Content -->
    <div class="flex-1 container mx-auto px-4 py-20">
      <!-- Mission Section -->
      <section class="mb-20 py-16 border-b border-gray-200">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-4xl font-light tracking-tight text-gray-900 mb-10 text-center">NUESTRA MISIÓN</h2>
          <p class="text-lg text-gray-700 leading-relaxed font-light">
            Facilitar la eliminación responsable y segura de dispositivos electrónicos mediante un programa de reciclaje
            accesible, seguro y remunerador que beneficie tanto al medio ambiente como a nuestros usuarios.
          </p>
        </div>
      </section>

      <!-- Values Section -->
      <section class="mb-20 py-16 border-b border-gray-200">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-4xl font-light tracking-tight text-gray-900 mb-10 text-center">NUESTROS VALORES</h2>
          <ul class="space-y-6">
            <li class="flex gap-6">
              <div class="flex-shrink-0">
                <div
                  class="flex items-center justify-center h-10 w-10 rounded-full bg-green-100 text-green-600 font-light">
                  ✓
                </div>
              </div>
              <div class="pt-1">
                <p class="text-lg text-gray-700 font-light">Sostenibilidad ambiental en cada acción</p>
              </div>
            </li>
            <li class="flex gap-6">
              <div class="flex-shrink-0">
                <div
                  class="flex items-center justify-center h-10 w-10 rounded-full bg-green-100 text-green-600 font-light">
                  ✓
                </div>
              </div>
              <div class="pt-1">
                <p class="text-lg text-gray-700 font-light">Transparencia en nuestros procesos</p>
              </div>
            </li>
            <li class="flex gap-6">
              <div class="flex-shrink-0">
                <div
                  class="flex items-center justify-center h-10 w-10 rounded-full bg-green-100 text-green-600 font-light">
                  ✓
                </div>
              </div>
              <div class="pt-1">
                <p class="text-lg text-gray-700 font-light">Innovación tecnológica continua</p>
              </div>
            </li>
            <li class="flex gap-6">
              <div class="flex-shrink-0">
                <div
                  class="flex items-center justify-center h-10 w-10 rounded-full bg-green-100 text-green-600 font-light">
                  ✓
                </div>
              </div>
              <div class="pt-1">
                <p class="text-lg text-gray-700 font-light">Inclusión comunitaria</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <!-- About Section -->
      <section class="mb-20 py-16 border-b border-gray-200">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-4xl font-light tracking-tight text-gray-900 mb-10 text-center">¿QUIÉNES SOMOS?</h2>
          <p class="text-lg text-gray-700 leading-relaxed font-light mb-6">
            FUMÉ nace de la necesidad de crear una solución integral para el reciclaje de dispositivos electrónicos en
            América Central. Trabajamos directamente con tiendas minoristas y centros de distribución para ofrecer un
            sistema conveniente y rewarding.
          </p>
          <p class="text-lg text-gray-700 leading-relaxed font-light">
            Nuestro enfoque combina tecnología moderna con incentivos reales para motivar a los usuarios a reciclar
            responsablemente, creando un impacto positivo en el medio ambiente y generando valor para toda la comunidad.
          </p>
        </div>
      </section>

      <!-- Contact Section -->
      <section class="mb-20 py-16">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-4xl font-light tracking-tight text-gray-900 mb-10 text-center">CONTÁCTANOS</h2>
          <div class="grid md:grid-cols-3 gap-8">
            <!-- Email -->
            <div class="text-center">
              <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 class="font-light text-gray-900 mb-2">Email</h3>
              <a href="mailto:contacto@fumé.com" class="text-blue-600 hover:underline font-light">contacto@fumé.com</a>
            </div>

            <!-- Phone -->
            <div class="text-center">
              <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 class="font-light text-gray-900 mb-2">Teléfono</h3>
              <a href="tel:+50412345678" class="text-green-600 hover:underline font-light">+504 1234 5678</a>
            </div>

            <!-- Address -->
            <div class="text-center">
              <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 class="font-light text-gray-900 mb-2">Oficina</h3>
              <p class="text-gray-700 font-light">San Pedro Sula, Honduras</p>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- CTA Section -->
    <section class="py-16 md:py-20 bg-gray-900 text-white">
      <div class="container mx-auto px-4 text-center max-w-2xl">
        <h2 class="text-3xl md:text-4xl font-light tracking-tight mb-6">Únete a la Revolución del Reciclaje</h2>
        <p class="text-lg text-gray-300 leading-relaxed font-light mb-8">
          Comienza a reciclar hoy y gana premios mientras proteges el medio ambiente.
        </p>
        <NuxtLink to="/stores"
          class="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-light hover:bg-gray-100 transition">
          Encuentra una Tienda
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Sobre Nosotros - FUMÉ' })
</script>
