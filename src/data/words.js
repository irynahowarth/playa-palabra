// ─────────────────────────────────────────────────────────────
//  ALL THE WORDS IN THE GAME LIVE HERE.
//
//  id       short name without accents. Used for pictures, audio files and
//           saved progress, so don't change it once the children have played.
//  article  el / la / los / las
//  word     the word exactly as it should be written
//  gender   'm' or 'f'
//  plural   the plural with its article
//  alsoOk   (optional) other parts that also count as a correct tap,
//           e.g. tapping the nose is still tapping the head.
//  avoid    (optional) never offered together with these at Explorer level
//  spell    (optional) the part of the word used in the spelling game
//
//  After changing words, run:  npm run audio
// ─────────────────────────────────────────────────────────────

export const TOPICS = {
  body: {
    title: 'El cuerpo',
    scene: 'figure',
    words: [
      { id: 'cabeza',  article: 'la', word: 'cabeza',  gender: 'f', plural: 'las cabezas', alsoOk: ['pelo', 'ojo', 'oreja', 'nariz', 'boca'] },
      { id: 'pelo',    article: 'el', word: 'pelo',    gender: 'm', plural: 'los pelos' },
      { id: 'ojo',     article: 'el', word: 'ojo',     gender: 'm', plural: 'los ojos' },
      { id: 'oreja',   article: 'la', word: 'oreja',   gender: 'f', plural: 'las orejas' },
      { id: 'nariz',   article: 'la', word: 'nariz',   gender: 'f', plural: 'las narices' },
      { id: 'boca',    article: 'la', word: 'boca',    gender: 'f', plural: 'las bocas' },
      { id: 'cuello',  article: 'el', word: 'cuello',  gender: 'm', plural: 'los cuellos' },
      { id: 'hombro',  article: 'el', word: 'hombro',  gender: 'm', plural: 'los hombros' },
      { id: 'brazo',   article: 'el', word: 'brazo',   gender: 'm', plural: 'los brazos', alsoOk: ['codo'] },
      { id: 'codo',    article: 'el', word: 'codo',    gender: 'm', plural: 'los codos' },
      { id: 'mano',    article: 'la', word: 'mano',    gender: 'f', plural: 'las manos' },
      { id: 'barriga', article: 'la', word: 'barriga', gender: 'f', plural: 'las barrigas' },
      { id: 'pierna',  article: 'la', word: 'pierna',  gender: 'f', plural: 'las piernas', alsoOk: ['rodilla'] },
      { id: 'rodilla', article: 'la', word: 'rodilla', gender: 'f', plural: 'las rodillas' },
      { id: 'pie',     article: 'el', word: 'pie',     gender: 'm', plural: 'los pies' },
    ],
  },
  face: {
    title: 'La cara',
    scene: 'figure',
    words: [
      { id: 'frente', article: 'la', word: 'frente', gender: 'f', plural: 'las frentes' },
      { id: 'ceja', article: 'la', word: 'ceja', gender: 'f', plural: 'las cejas' },
      { id: 'pestanas', article: 'las', word: 'pestañas', gender: 'f', plural: 'las pestañas' },
      { id: 'parpado', article: 'el', word: 'párpado', gender: 'm', plural: 'los párpados' },
      { id: 'pupila', article: 'la', word: 'pupila', gender: 'f', plural: 'las pupilas' },
      { id: 'mejilla', article: 'la', word: 'mejilla', gender: 'f', plural: 'las mejillas', alsoOk: ['pecas'] },
      { id: 'pecas', article: 'las', word: 'pecas', gender: 'f', plural: 'las pecas' },
      { id: 'labios', article: 'los', word: 'labios', gender: 'm', plural: 'los labios' },
      { id: 'dientes', article: 'los', word: 'dientes', gender: 'm', plural: 'los dientes' },
      { id: 'lengua', article: 'la', word: 'lengua', gender: 'f', plural: 'las lenguas' },
      { id: 'barbilla', article: 'la', word: 'barbilla', gender: 'f', plural: 'las barbillas' },
      { id: 'flequillo', article: 'el', word: 'flequillo', gender: 'm', plural: 'los flequillos' },
    ],
  },
  hand: {
    title: 'La mano',
    scene: 'figure',
    words: [
      { id: 'pulgar', article: 'el', word: 'pulgar', gender: 'm', plural: 'los pulgares' },
      { id: 'indice', article: 'el', word: 'dedo índice', gender: 'm', plural: 'los dedos índices', spell: 'índice' },
      { id: 'corazon', article: 'el', word: 'dedo corazón', gender: 'm', plural: 'los dedos corazón', spell: 'corazón' },
      { id: 'anular', article: 'el', word: 'dedo anular', gender: 'm', plural: 'los dedos anulares', spell: 'anular' },
      { id: 'menique', article: 'el', word: 'meñique', gender: 'm', plural: 'los meñiques' },
      { id: 'unas', article: 'las', word: 'uñas', gender: 'f', plural: 'las uñas', avoid: ['pulgar'] },
      { id: 'nudillos', article: 'los', word: 'nudillos', gender: 'm', plural: 'los nudillos' },
      { id: 'palma', article: 'la', word: 'palma', gender: 'f', plural: 'las palmas' },
      { id: 'muneca', article: 'la', word: 'muñeca', gender: 'f', plural: 'las muñecas' },
    ],
  },
  clothes: {
    title: 'La ropa',
    scene: 'items',
    words: [
      { id: 'camiseta', article: 'la', word: 'camiseta', gender: 'f', plural: 'las camisetas' },
      { id: 'pantalones', article: 'los', word: 'pantalones', gender: 'm', plural: 'los pantalones' },
      { id: 'falda', article: 'la', word: 'falda', gender: 'f', plural: 'las faldas' },
      { id: 'vestido', article: 'el', word: 'vestido', gender: 'm', plural: 'los vestidos' },
      { id: 'jersey', article: 'el', word: 'jersey', gender: 'm', plural: 'los jerséis' },
      { id: 'chaqueta', article: 'la', word: 'chaqueta', gender: 'f', plural: 'las chaquetas' },
      { id: 'abrigo', article: 'el', word: 'abrigo', gender: 'm', plural: 'los abrigos' },
      { id: 'bufanda', article: 'la', word: 'bufanda', gender: 'f', plural: 'las bufandas' },
      { id: 'gorro', article: 'el', word: 'gorro', gender: 'm', plural: 'los gorros' },
      { id: 'guantes', article: 'los', word: 'guantes', gender: 'm', plural: 'los guantes' },
      { id: 'calcetines', article: 'los', word: 'calcetines', gender: 'm', plural: 'los calcetines' },
      { id: 'zapatos', article: 'los', word: 'zapatos', gender: 'm', plural: 'los zapatos' },
      { id: 'botas', article: 'las', word: 'botas', gender: 'f', plural: 'las botas' },
      { id: 'sandalias', article: 'las', word: 'sandalias', gender: 'f', plural: 'las sandalias' },
      { id: 'banador', article: 'el', word: 'bañador', gender: 'm', plural: 'los bañadores' },
    ],
  },
  food: {
    title: 'La comida',
    scene: 'items',
    words: [
      { id: 'manzana', article: 'la', word: 'manzana', gender: 'f', plural: 'las manzanas' },
      { id: 'platano', article: 'el', word: 'plátano', gender: 'm', plural: 'los plátanos' },
      { id: 'naranja', article: 'la', word: 'naranja', gender: 'f', plural: 'las naranjas' },
      { id: 'fresa', article: 'la', word: 'fresa', gender: 'f', plural: 'las fresas' },
      { id: 'uvas', article: 'las', word: 'uvas', gender: 'f', plural: 'las uvas' },
      { id: 'sandia', article: 'la', word: 'sandía', gender: 'f', plural: 'las sandías' },
      { id: 'tomate', article: 'el', word: 'tomate', gender: 'm', plural: 'los tomates' },
      { id: 'zanahoria', article: 'la', word: 'zanahoria', gender: 'f', plural: 'las zanahorias' },
      { id: 'pan', article: 'el', word: 'pan', gender: 'm', plural: 'los panes' },
      { id: 'queso', article: 'el', word: 'queso', gender: 'm', plural: 'los quesos' },
      { id: 'huevo', article: 'el', word: 'huevo', gender: 'm', plural: 'los huevos' },
      { id: 'leche', article: 'la', word: 'leche', gender: 'f', plural: 'las leches' },
      { id: 'pescado', article: 'el', word: 'pescado', gender: 'm', plural: 'los pescados' },
      { id: 'pollo', article: 'el', word: 'pollo', gender: 'm', plural: 'los pollos' },
      { id: 'helado', article: 'el', word: 'helado', gender: 'm', plural: 'los helados' },
    ],
  },
  family: {
    title: 'La familia',
    scene: 'figure',
    people: true, // "Toca a la madre", "Ese es el padre"
    words: [
      { id: 'madre', article: 'la', word: 'madre', gender: 'f', plural: 'las madres' },
      { id: 'padre', article: 'el', word: 'padre', gender: 'm', plural: 'los padres' },
      { id: 'hermana', article: 'la', word: 'hermana', gender: 'f', plural: 'las hermanas' },
      { id: 'hermano', article: 'el', word: 'hermano', gender: 'm', plural: 'los hermanos' },
      { id: 'abuela', article: 'la', word: 'abuela', gender: 'f', plural: 'las abuelas' },
      { id: 'abuelo', article: 'el', word: 'abuelo', gender: 'm', plural: 'los abuelos' },
      { id: 'tia', article: 'la', word: 'tía', gender: 'f', plural: 'las tías' },
      { id: 'tio', article: 'el', word: 'tío', gender: 'm', plural: 'los tíos' },
      { id: 'prima', article: 'la', word: 'prima', gender: 'f', plural: 'las primas' },
      { id: 'primo', article: 'el', word: 'primo', gender: 'm', plural: 'los primos' },
      { id: 'bebe', article: 'el', word: 'bebé', gender: 'm', plural: 'los bebés' },
      { id: 'perro', article: 'el', word: 'perro', gender: 'm', plural: 'los perros' },
      { id: 'gato', article: 'el', word: 'gato', gender: 'm', plural: 'los gatos' },
    ],
  },
  colors: {
    title: 'Los colores',
    scene: 'items',
    words: [], // filled in from COLORS below
  },
}

// Colours change to match the thing they describe:
//        el/m sing.  la/f sing.   los/m plural  las/f plural
export const COLORS = [
  { id: 'rojo', m: 'rojo', f: 'roja', mp: 'rojos', fp: 'rojas', hex: '#f0402f' },
  { id: 'azul', m: 'azul', f: 'azul', mp: 'azules', fp: 'azules', hex: '#2b78dc' },
  { id: 'amarillo', m: 'amarillo', f: 'amarilla', mp: 'amarillos', fp: 'amarillas', hex: '#ffcb1f' },
  { id: 'verde', m: 'verde', f: 'verde', mp: 'verdes', fp: 'verdes', hex: '#3fae4a' },
  { id: 'morado', m: 'morado', f: 'morada', mp: 'morados', fp: 'moradas', hex: '#9355d6' },
  { id: 'blanco', m: 'blanco', f: 'blanca', mp: 'blancos', fp: 'blancas', hex: '#ffffff' },
]
TOPICS.colors.words = COLORS.map((c) => ({ id: c.id, article: 'el', word: c.m, gender: 'm', plural: `los ${c.mp}` }))

export const isPlural = (w) => w.article === 'los' || w.article === 'las'
export const withArticle = (w) => `${w.article} ${w.word}`

export const colorForm = (w, c) => c[w.gender + (isPlural(w) ? 'p' : '')]
export const withColor = (w, c) => `${withArticle(w)} ${colorForm(w, c)}`

export const WORD = {}
for (const [topic, t] of Object.entries(TOPICS)) for (const w of t.words) WORD[w.id] = { ...w, topic }
export const COLOR = Object.fromEntries(COLORS.map((c) => [c.id, c]))
