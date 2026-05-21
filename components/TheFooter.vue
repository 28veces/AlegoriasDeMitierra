<template>
  <footer class="bg-negro border-t border-dorado/30 pt-20 pb-8">
    <div class="container mx-auto px-8 max-w-6xl">

      <!-- Grid principal -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">

        <!-- Brand -->
        <div class="lg:col-span-1">
          <span class="block font-display text-[1.7rem] text-dor-b mb-4">
            Alegrías<span class="text-rojo-v"> de Mi Tierra</span>
          </span>
          <p class="text-crema/55 text-[.9rem] leading-[1.75] mb-5">
            Grupo de danzas folclóricas panameñas con sede en La Chorrera. Preservamos y celebramos
            la identidad cultural de Panamá a través del movimiento, el color y la alegría del folclore.
          </p>
          <p class="font-serif italic text-dorado text-[.95rem] mb-5">
            "Preservando el alma folclórica de Panamá"
          </p>

          <!-- Redes sociales -->
          <div class="flex gap-3 flex-wrap">
            <a
              v-for="red in redes"
              :key="red.label"
              href="#"
              :aria-label="red.label"
              class="w-10 h-10 flex items-center justify-center border border-white/10 bg-white/[0.06]
                     text-crema no-underline text-[1rem] transition-all duration-300
                     hover:bg-dorado hover:border-dorado hover:text-negro hover:-translate-y-1"
            >
              <i :class="red.icon" />
            </a>
          </div>
        </div>

        <!-- Navegación -->
        <div>
          <h5 class="font-serif text-[.85rem] uppercase tracking-[2px] text-dor-b mb-5">Navegación</h5>
          <ul class="list-none flex flex-col gap-2.5">
            <li v-for="link in navLinks" :key="link.href">
              <a :href="link.href" class="text-crema/55 no-underline text-[.9rem] transition-colors hover:text-dor-b">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Eventos -->
        <div>
          <h5 class="font-serif text-[.85rem] uppercase tracking-[2px] text-dor-b mb-5">Eventos</h5>
          <ul class="list-none flex flex-col gap-2.5">
            <li v-for="link in eventLinks" :key="link.href">
              <a :href="link.href" class="text-crema/55 no-underline text-[.9rem] transition-colors hover:text-dor-b">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Contacto -->
        <div>
          <h5 class="font-serif text-[.85rem] uppercase tracking-[2px] text-dor-b mb-5">Contacto</h5>
          <ul class="list-none flex flex-col gap-2.5">
            <li v-for="item in contactLinks" :key="item.label">
              <a href="#contacto" class="text-crema/55 no-underline text-[.9rem] transition-colors hover:text-dor-b">
                {{ item.label }}
              </a>
            </li>
          </ul>
        </div>

      </div>

      <!-- Bottom -->
      <div class="border-t border-white/[0.07] pt-8 text-center text-crema/35 text-[.82rem]">
        <p>
          © {{ new Date().getFullYear() }} Alegrías de Mi Tierra — Ballet Folclórico de Danzas Panameñas &amp;
          Danza del Gran Diablo Chorrerano.<br class="hidden md:block" />
          Todos los derechos reservados. Hecho con ❤️ y orgullo panameño.
        </p>
      </div>

    </div>
  </footer>
</template>

<script setup lang="ts">
const redes = [
  { icon: 'fab fa-instagram', label: 'Instagram' },
  { icon: 'fab fa-facebook-f', label: 'Facebook' },
  { icon: 'fab fa-youtube', label: 'YouTube' },
  { icon: 'fab fa-tiktok', label: 'TikTok' },
]

const navLinks = [
  { href: '#quienes',   label: 'Quiénes somos' },
  { href: '#grupos',    label: 'Nuestros grupos' },
  { href: '#director',  label: 'El fundador' },
  { href: '#danzantes', label: 'Danzantes' },
  { href: '#galeria',   label: 'Galería' },
]

const eventLinks = [
  { href: '#eventos-pasados', label: 'Trayectoria' },
  { href: '#proximos',        label: 'Próximos eventos' },
  { href: '#contacto',        label: 'Reservar fecha' },
]

const contactLinks = [
  { label: 'La Chorrera, Panamá' },
  { label: '[Correo electrónico]' },
  { label: '[Teléfono / WhatsApp]' },
]
</script>
