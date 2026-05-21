export type Region = 'chorrera' | 'colon' | 'darien' | 'los-santos' | 'cocle' | 'otros'

export interface Danza {
  id: string
  slug: string
  nombre: string
  region: Region
  regionNombre: string
  descripcion: string
  historia: string
  fotos: string[]
  video?: string
  color: string
  icono: string
}

export const danzas: Danza[] = [
  {
    id: 'dz01',
    slug: 'tamborito',
    nombre: 'El Tamborito',
    region: 'chorrera',
    regionNombre: 'La Chorrera',
    descripcion: 'El baile nacional de Panamá, lleno de ritmo y color. El tamborito es la danza más representativa del folclor panameño, donde la voz de la cantante y el ritmo del tambor se unen en perfecta armonía.',
    historia: 'Con raíces africanas, el tamborito surgió en los siglos XVII y XVIII como expresión cultural de los esclavizados traídos a Panamá. Con el tiempo se fusionó con elementos indígenas y españoles, convirtiéndose en el símbolo musical de la nación. La Chorrera es considerada la cuna del tamborito más puro y tradicional.',
    fotos: ['https://picsum.photos/seed/tam01/800/600', 'https://picsum.photos/seed/tam02/800/600', 'https://picsum.photos/seed/tam03/800/600'],
    video: undefined,
    color: '#F5A623',
    icono: '🥁',
  },
  {
    id: 'dz02',
    slug: 'gran-diablo',
    nombre: 'Danza del Gran Diablo',
    region: 'los-santos',
    regionNombre: 'Los Santos',
    descripcion: 'Una de las expresiones más espectaculares del folklore panameño. La Danza del Gran Diablo es un combate simbólico entre el bien y el mal, interpretado con elaboradas máscaras artesanales y trajes multicolores.',
    historia: 'Originada en la región de Los Santos durante la época colonial, la Danza del Gran Diablo tiene raíces en la evangelización española. Los misioneros usaban la figura del diablo para enseñar el bien y el mal, pero con el tiempo los panameños la transformaron en una expresión festiva y colorida de su identidad cultural.',
    fotos: ['https://picsum.photos/seed/gd01/800/600', 'https://picsum.photos/seed/gd02/800/600', 'https://picsum.photos/seed/gd03/800/600'],
    color: '#E91E8C',
    icono: '😈',
  },
  {
    id: 'dz03',
    slug: 'cumbia-panamena',
    nombre: 'Cumbia Panameña',
    region: 'cocle',
    regionNombre: 'Coclé',
    descripcion: 'La cumbia panameña es una fusión vibrante de ritmos africanos e indígenas. Los danzantes realizan movimientos circulares que simbolizan el cortejo, con las mujeres portando velas encendidas.',
    historia: 'La cumbia llegó a Panamá desde Colombia y se fusionó con elementos del folklore local, especialmente en Coclé, donde adquirió características únicas. Las velas que sostienen las mujeres representan la luz que guía al danzante masculino en su cortejo.',
    fotos: ['https://picsum.photos/seed/cum01/800/600', 'https://picsum.photos/seed/cum02/800/600'],
    color: '#2ECC71',
    icono: '🕯️',
  },
  {
    id: 'dz04',
    slug: 'congo',
    nombre: 'El Congo',
    region: 'colon',
    regionNombre: 'Colón',
    descripcion: 'El Congo es una danza afropanameña que celebra la resistencia y la libertad. Con raíces en la cultura africana, es una de las expresiones más auténticas de la diáspora africana en Panamá.',
    historia: 'Originada en la costa atlántica, especialmente en Portobelo y La Chorrera colonial, el Congo era practicado secretamente por los cimarrones (esclavizados fugitivos) como acto de resistencia. Su lenguaje invertido y sus personajes (el Rey Congo, la Reina, el Diablo) narraban su historia de libertad.',
    fotos: ['https://picsum.photos/seed/con01/800/600', 'https://picsum.photos/seed/con02/800/600', 'https://picsum.photos/seed/con03/800/600'],
    color: '#9B59B6',
    icono: '👑',
  },
  {
    id: 'dz05',
    slug: 'danza-ember',
    nombre: 'Danza Emberá',
    region: 'darien',
    regionNombre: 'Darién',
    descripcion: 'Las danzas de la comunidad Emberá-Wounaan del Darién son una expresión sagrada que conecta al danzante con la naturaleza y los espíritus ancestrales. Cada movimiento tiene un significado ritual.',
    historia: 'Las comunidades Emberá y Wounaan del Darién han preservado sus danzas rituales por siglos. Estas expresiones están ligadas a ceremonias de sanación, cosecha y celebración de la vida. Los trajes elaborados con semillas y plumas naturales son creados artesanalmente por cada danzante.',
    fotos: ['https://picsum.photos/seed/emb01/800/600', 'https://picsum.photos/seed/emb02/800/600'],
    color: '#E67E22',
    icono: '🌿',
  },
  {
    id: 'dz06',
    slug: 'mejorana',
    nombre: 'La Mejorana',
    region: 'los-santos',
    regionNombre: 'Los Santos',
    descripcion: 'La Mejorana es una danza y género musical característico de la región de Los Santos. Su nombre proviene del instrumento de cuerda santeño que acompaña el baile, la guitarra mejoranera.',
    historia: 'Considerada el canto más auténtico del interior panameño, la Mejorana nació en Los Santos como expresión de los campesinos y artesanos de la región. Sus letras narran la vida cotidiana, el amor y las tradiciones de la gente del campo. El Festival Nacional de La Mejorana en Guararé es el evento folclórico más importante del país.',
    fotos: ['https://picsum.photos/seed/mej01/800/600', 'https://picsum.photos/seed/mej02/800/600'],
    color: '#F39C12',
    icono: '🎸',
  },
  {
    id: 'dz07',
    slug: 'punto',
    nombre: 'El Punto',
    region: 'chorrera',
    regionNombre: 'La Chorrera',
    descripcion: 'El Punto es una danza de cortejo que acompaña al tamborito. La pareja de danzantes se mueve al ritmo del tambor en una elegante demostración de coordinación y gracia.',
    historia: 'El Punto surgió como la parte dancística del tamborito, donde la pareja expresa el juego del cortejo a través del movimiento. Es especialmente representativo en La Chorrera, donde se mantiene la forma más tradicional con la pollera bordada a mano.',
    fotos: ['https://picsum.photos/seed/punt01/800/600', 'https://picsum.photos/seed/punt02/800/600'],
    color: '#E74C3C',
    icono: '💃',
  },
  {
    id: 'dz08',
    slug: 'bunde',
    nombre: 'El Bunde',
    region: 'colon',
    regionNombre: 'Colón',
    descripcion: 'El Bunde es una danza ceremonial afropanameña de Colón, ligada a rituales funerarios y de celebración. Es una expresión solemne y poderosa del legado africano en el Caribe panameño.',
    historia: 'El Bunde tiene origen en las tradiciones fúnebres de las comunidades africanas en la costa Caribe. Con el tiempo evolucionó de su contexto ritual a una danza folclórica que celebra la vida y la herencia cultural de los afropanameños de Colón.',
    fotos: ['https://picsum.photos/seed/bun01/800/600', 'https://picsum.photos/seed/bun02/800/600'],
    color: '#1ABC9C',
    icono: '🌊',
  },
]

export const regiones = [
  { id: 'chorrera', nombre: 'La Chorrera', color: '#F5A623', descripcion: 'Cuna del tamborito y la pollera más elaborada de Panamá' },
  { id: 'colon', nombre: 'Colón', color: '#9B59B6', descripcion: 'Corazón de las danzas afropanameñas del Caribe' },
  { id: 'darien', nombre: 'Darién', color: '#E67E22', descripcion: 'Tierra de las danzas ancestrales Emberá-Wounaan' },
  { id: 'los-santos', nombre: 'Los Santos', color: '#E91E8C', descripcion: 'Patria del Gran Diablo y la Mejorana santeña' },
  { id: 'cocle', nombre: 'Coclé', color: '#2ECC71', descripcion: 'Tierra de la cumbia panameña y el sombrero pintao' },
  { id: 'otros', nombre: 'Otras Regiones', color: '#3498DB', descripcion: 'Danzas de Herrera, Veraguas y Panamá Oeste' },
]
