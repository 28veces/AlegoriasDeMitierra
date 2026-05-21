export interface Evento {
  id: string
  titulo: string
  fecha: string
  fechaFin?: string
  lugar: string
  ciudad: string
  descripcion: string
  fotos: string[]
  tipo: 'pasado' | 'futuro'
  destacado: boolean
  url?: string
}

export const eventos: Evento[] = [
  // Eventos futuros
  {
    id: 'ef01',
    titulo: 'Festival Nacional del Folklore Panameño 2026',
    fecha: '2026-07-15',
    fechaFin: '2026-07-20',
    lugar: 'Parque Omar',
    ciudad: 'Ciudad de Panamá',
    descripcion: 'La agrupación Alegría de mi Tierra se presenta en el Festival Nacional del Folklore con su nuevo montaje que combina el Ballet Folklórico y la Danza del Gran Diablo en un espectáculo único.',
    fotos: ['https://picsum.photos/seed/ef01/800/400'],
    tipo: 'futuro',
    destacado: true,
    url: undefined,
  },
  {
    id: 'ef02',
    titulo: 'Noche de Danzas Ancestrales',
    fecha: '2026-06-05',
    lugar: 'Teatro Anita Villalaz',
    ciudad: 'Ciudad de Panamá',
    descripcion: 'Una noche dedicada a las danzas ancestrales de Darién y Colón. La agrupación presentará danzas Emberá-Wounaan y el tradicional Congo en un espectáculo íntimo con capacidad limitada.',
    fotos: ['https://picsum.photos/seed/ef02/800/400'],
    tipo: 'futuro',
    destacado: true,
    url: undefined,
  },
  {
    id: 'ef03',
    titulo: 'Festival del Gran Diablo - Parita',
    fecha: '2026-08-10',
    fechaFin: '2026-08-12',
    lugar: 'Plaza Central de Parita',
    ciudad: 'Parita, Herrera',
    descripcion: 'Participación especial de la Danza del Gran Diablo de Alegría de mi Tierra en el tradicional festival de Parita, cuna de las máscaras artesanales panameñas.',
    fotos: ['https://picsum.photos/seed/ef03/800/400'],
    tipo: 'futuro',
    destacado: false,
    url: undefined,
  },

  // Eventos pasados
  {
    id: 'ep01',
    titulo: 'Festival Internacional de Folklore Ciudad de Panamá 2025',
    fecha: '2025-11-08',
    fechaFin: '2025-11-15',
    lugar: 'Plaza 5 de Mayo',
    ciudad: 'Ciudad de Panamá',
    descripcion: 'Alegría de mi Tierra representó a Panamá en el Festival Internacional, recibiendo el reconocimiento al mejor grupo de folklore nacional por la calidad y autenticidad de sus presentaciones.',
    fotos: ['https://picsum.photos/seed/ep01a/800/400', 'https://picsum.photos/seed/ep01b/800/400', 'https://picsum.photos/seed/ep01c/800/400'],
    tipo: 'pasado',
    destacado: true,
    url: undefined,
  },
  {
    id: 'ep02',
    titulo: 'Festival de La Pollera - Las Tablas',
    fecha: '2025-07-22',
    lugar: 'Las Tablas, Los Santos',
    ciudad: 'Las Tablas',
    descripcion: 'Participación en el Festival Nacional de La Pollera donde la agrupación presentó el Tamborito con trajes bordados a mano de La Chorrera, recibiendo aplausos del público santeño.',
    fotos: ['https://picsum.photos/seed/ep02a/800/400', 'https://picsum.photos/seed/ep02b/800/400'],
    tipo: 'pasado',
    destacado: true,
    url: undefined,
  },
  {
    id: 'ep03',
    titulo: 'Aniversario del Distrito de La Chorrera',
    fecha: '2025-05-10',
    lugar: 'Parque Central La Chorrera',
    ciudad: 'La Chorrera',
    descripcion: 'La agrupación fue invitada de honor para celebrar el aniversario del Distrito, presentando las danzas más representativas de La Chorrera con más de 500 asistentes.',
    fotos: ['https://picsum.photos/seed/ep03a/800/400', 'https://picsum.photos/seed/ep03b/800/400'],
    tipo: 'pasado',
    destacado: false,
    url: undefined,
  },
  {
    id: 'ep04',
    titulo: 'Gira Cultural Colombia - Cartagena',
    fecha: '2025-03-15',
    fechaFin: '2025-03-22',
    lugar: 'Centro Histórico de Cartagena',
    ciudad: 'Cartagena, Colombia',
    descripcion: 'Gira internacional a Colombia donde la agrupación representó el folklore panameño ante miles de espectadores en el corazón del Centro Histórico de Cartagena de Indias.',
    fotos: ['https://picsum.photos/seed/ep04a/800/400', 'https://picsum.photos/seed/ep04b/800/400', 'https://picsum.photos/seed/ep04c/800/400'],
    tipo: 'pasado',
    destacado: true,
    url: undefined,
  },
  {
    id: 'ep05',
    titulo: 'Festival de Portobelo - Día de la Etnia Negra',
    fecha: '2024-10-31',
    lugar: 'Portobelo, Colón',
    ciudad: 'Portobelo',
    descripcion: 'Presentación especial del Congo y las danzas afropanameñas en Portobelo, en conmemoración del Día de la Etnia Negra, con participación de más de 20 grupos folclóricos.',
    fotos: ['https://picsum.photos/seed/ep05a/800/400', 'https://picsum.photos/seed/ep05b/800/400'],
    tipo: 'pasado',
    destacado: false,
    url: undefined,
  },
]
