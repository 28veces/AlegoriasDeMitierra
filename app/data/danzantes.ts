export interface Danzante {
  id: string
  nombre: string
  rol: string
  region: string
  anos: number
  foto: string
  bio: string
  seccion: 'ballet' | 'gran-diablo' | 'ambas'
  destacado: boolean
}

export const danzantes: Danzante[] = [
  {
    id: 'd01',
    nombre: 'María Quintero',
    rol: 'Danzante Principal',
    region: 'La Chorrera',
    anos: 8,
    foto: 'https://picsum.photos/seed/d01/400/500',
    bio: 'Danzante principal del Ballet Folklórico. Especialista en las danzas de La Chorrera, Maria ha representado a la agrupación en más de 50 festivales nacionales e internacionales.',
    seccion: 'ballet',
    destacado: true,
  },
  {
    id: 'd02',
    nombre: 'Carlos Herrera',
    rol: 'Solista Gran Diablo',
    region: 'Los Santos',
    anos: 10,
    foto: 'https://picsum.photos/seed/d02/400/500',
    bio: 'Reconocido solista de la Danza del Gran Diablo. Carlos porta una de las máscaras más elaboradas del grupo, artesanía del propio Juan Pollera.',
    seccion: 'gran-diablo',
    destacado: true,
  },
  {
    id: 'd03',
    nombre: 'Ana Rodríguez',
    rol: 'Coreógrafa',
    region: 'Coclé',
    anos: 12,
    foto: 'https://picsum.photos/seed/d03/400/500',
    bio: 'Coreógrafa de la agrupación, Ana diseña los montajes que fusionan la tradición con la energía contemporánea, preservando la esencia del folklore coclecense.',
    seccion: 'ambas',
    destacado: true,
  },
  {
    id: 'd04',
    nombre: 'Luis Batista',
    rol: 'Danzante',
    region: 'Colón',
    anos: 5,
    foto: 'https://picsum.photos/seed/d04/400/500',
    bio: 'Joven promesa del grupo, Luis representa las danzas afropanameñas de Colón con una energía desbordante que conquista al público.',
    seccion: 'ballet',
    destacado: true,
  },
  {
    id: 'd05',
    nombre: 'Sofía Mena',
    rol: 'Danzante',
    region: 'Darién',
    anos: 6,
    foto: 'https://picsum.photos/seed/d05/400/500',
    bio: 'Sofía es la embajadora de las danzas del Darién en la agrupación, incorporando elementos rituales y ancestrales de la cultura Emberá-Wounaan.',
    seccion: 'ballet',
    destacado: true,
  },
  {
    id: 'd06',
    nombre: 'Roberto Cedeño',
    rol: 'Diablo Mayor',
    region: 'Los Santos',
    anos: 9,
    foto: 'https://picsum.photos/seed/d06/400/500',
    bio: 'El Diablo Mayor de la agrupación. Roberto lidera la procesión de diablos con una máscara de siete cachos que ha ganado el premio al mejor vestuario en tres festivales.',
    seccion: 'gran-diablo',
    destacado: true,
  },
  {
    id: 'd07',
    nombre: 'Patricia Sánchez',
    rol: 'Danzante',
    region: 'La Chorrera',
    anos: 4,
    foto: 'https://picsum.photos/seed/d07/400/500',
    bio: 'Patricia destaca por su dominio de la pollera y el tamborito, danzas emblemáticas de La Chorrera que ha perfeccionado desde los 14 años.',
    seccion: 'ballet',
    destacado: false,
  },
  {
    id: 'd08',
    nombre: 'Diego Morales',
    rol: 'Músico y Danzante',
    region: 'Coclé',
    anos: 7,
    foto: 'https://picsum.photos/seed/d08/400/500',
    bio: 'Diego combina su talento musical tocando el tambor conga con su participación como danzante, aportando la esencia rítmica del folklore coclecense.',
    seccion: 'ambas',
    destacado: false,
  },
]
