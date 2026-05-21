<template>
  <section
    id="contacto"
    class="relative z-[2] py-28 overflow-hidden"
    style="background:linear-gradient(160deg,#0A0A0A 0%,#0A1A0D 100%)"
  >
    <!-- Resplandor verde -->
    <div
      class="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full pointer-events-none"
      style="background:radial-gradient(circle,rgba(27,107,58,.12) 0%,transparent 70%)"
    />

    <div class="container mx-auto px-8 max-w-6xl relative z-[1]">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

        <!-- Info de contacto -->
        <div class="sr-left">
          <h2 class="section-title text-dor-b">Contrátanos</h2>
          <div class="accent-bar" />

          <p
            class="font-display text-[1.6rem] leading-tight text-rojo-v mb-8"
            style="font-family:'Abril Fatface',cursive"
          >
            "¡Que tu evento brille<br>con el alma de Panamá!"
          </p>

          <p class="text-crema/82 leading-[1.9] mb-10">
            Llevamos la magia del folclore panameño a bodas, festivales, eventos corporativos, desfiles
            y cualquier celebración que merezca el color y la energía de nuestras danzas.
            Contáctanos y hagamos historia juntos.
          </p>

          <div class="flex flex-col gap-4">
            <div v-for="item in contactInfo" :key="item.text" class="flex items-center gap-4 text-crema/78">
              <div
                class="w-11 h-11 flex items-center justify-center flex-shrink-0 text-dor-b text-[1.1rem]"
                style="background:rgba(245,200,66,.1);border:1px solid rgba(245,200,66,.3)"
              >
                <i :class="item.icon" />
              </div>
              <span>{{ item.text }}</span>
            </div>
          </div>
        </div>

        <!-- Formulario -->
        <div class="sr-right">
          <form v-if="!success" class="flex flex-col gap-5" @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div class="flex flex-col gap-1.5">
                <label class="font-serif text-[.78rem] uppercase tracking-[2px] text-crema/55">Nombre completo</label>
                <input v-model="form.nombre" type="text" class="form-input" placeholder="Juan Pérez" required />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="font-serif text-[.78rem] uppercase tracking-[2px] text-crema/55">Correo electrónico</label>
                <input v-model="form.correo" type="email" class="form-input" placeholder="correo@ejemplo.com" required />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div class="flex flex-col gap-1.5">
                <label class="font-serif text-[.78rem] uppercase tracking-[2px] text-crema/55">Tipo de evento</label>
                <select v-model="form.tipo" class="form-input" required>
                  <option value="" disabled>Seleccione...</option>
                  <option v-for="t in tiposEvento" :key="t">{{ t }}</option>
                </select>
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="font-serif text-[.78rem] uppercase tracking-[2px] text-crema/55">Fecha del evento</label>
                <input v-model="form.fecha" type="date" class="form-input" />
              </div>
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="font-serif text-[.78rem] uppercase tracking-[2px] text-crema/55">Teléfono / WhatsApp</label>
              <input v-model="form.telefono" type="tel" class="form-input" placeholder="+507 6000-0000" />
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="font-serif text-[.78rem] uppercase tracking-[2px] text-crema/55">Mensaje</label>
              <textarea
                v-model="form.mensaje"
                class="form-input resize-y"
                rows="5"
                placeholder="Cuéntanos sobre tu evento: lugar, número de invitados, duración aproximada..."
              />
            </div>

            <button type="submit" class="btn-rojo text-center">
              <i class="fas fa-paper-plane mr-2" />Enviar solicitud
            </button>
          </form>

          <!-- Mensaje de éxito -->
          <div
            v-else
            class="flex flex-col items-center justify-center text-center py-16 px-8 border"
            style="background:rgba(27,107,58,.2);border-color:#27AE60"
          >
            <i class="fas fa-check-circle text-[2.5rem] mb-4" style="color:#27AE60" />
            <p class="font-serif text-[1.1rem]" style="color:#27AE60">¡Mensaje enviado con éxito!</p>
            <p class="text-crema/65 text-[.9rem] mt-2">Te contactaremos muy pronto.</p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const success = ref(false)
const form = reactive({
  nombre: '', correo: '', tipo: '', fecha: '', telefono: '', mensaje: '',
})

const tiposEvento = [
  'Boda / Matrimonio','Festival o Feria','Evento Corporativo',
  'Quinceañera','Desfile','Intercambio Cultural','Escuela / Universidad','Otro',
]

const contactInfo = [
  { icon: 'fas fa-map-marker-alt', text: 'La Chorrera, Panamá Oeste, República de Panamá' },
  { icon: 'fas fa-phone',          text: '[NÚMERO DE TELÉFONO]' },
  { icon: 'fas fa-envelope',       text: '[CORREO ELECTRÓNICO]' },
  { icon: 'fab fa-instagram',      text: '@AlegriasDeMyTierra' },
  { icon: 'fab fa-whatsapp',       text: '[NÚMERO DE WHATSAPP]' },
]

function handleSubmit() {
  // En producción: aquí iría el fetch/axios al backend
  success.value = true
}
</script>
