/* Tierra 2: Lengua Castellana (ortografía, gramática y vocabulario).
   Formato: { q: 'pregunta', options: ['CORRECTA', 'mal', 'mal', 'mal'], tip: 'explicación (opcional)' }.
   La PRIMERA opción es la correcta; el juego las baraja. */
GAME.addSubject({
  id: 'lengua',
  name: 'Lengua Castellana',
  land: 'El Río de las Palabras',
  icon: '📖',
  color: '#4fc3f7',
  lang: 'es-ES',
  intro: 'La niebla ha mezclado las letras del río y las palabras ya no saben nadar. ¡Ayúdalas, Alba!',
  ending: 'Las palabras vuelven a nadar felices por el río y forman una frase brillante: «¡Gracias, Alba!»',
  levels: [
    {
      title: 'Las palabras',
      questions: [
        { q: '¿Cuántas sílabas tiene «mariposa»?', options: ['4', '3', '5', '2'], tip: 'ma-ri-po-sa' },
        { q: '¿Cuál es un sinónimo de «contento»?', options: ['alegre', 'triste', 'enfadado', 'cansado'] },
        { q: '¿Cuál es lo contrario (antónimo) de «grande»?', options: ['pequeño', 'enorme', 'alto', 'gigante'] },
        { q: '¿Cuál de estas palabras es un sustantivo?', options: ['perro', 'correr', 'bonito', 'despacio'] },
        { q: '¿Cuál de estas palabras es un verbo?', options: ['saltar', 'mesa', 'azul', 'feliz'] },
        { q: '¿Cuál es el plural de «lápiz»?', options: ['lápices', 'lápizes', 'lápiz', 'lápizs'], tip: 'La z cambia a c: lápiz → lápices.' },
        { q: '¿Cuál es el femenino de «actor»?', options: ['actriz', 'actora', 'actriza', 'actoresa'] },
        { q: '¿Cuál de estas palabras es un adjetivo?', options: ['simpático', 'cantar', 'casa', 'ayer'] },
        { q: '¿Cuál de estas palabras es aguda (la fuerza va en la última sílaba)?', options: ['canción', 'mesa', 'lápiz', 'árbol'] },
        { q: '¿Cuál es el masculino de «gallina»?', options: ['gallo', 'gallino', 'pollito', 'gallón'] }
      ]
    },
    {
      title: 'Ortografía',
      questions: [
        { q: '¿Cuál está bien escrita?', options: ['campana', 'canpana', 'campanna', 'kampana'], tip: 'Antes de p y b se escribe m.' },
        { q: '¿Cuál está bien escrita?', options: ['hombre', 'onbre', 'ombre', 'honbre'] },
        { q: '¿Cuál está bien escrita?', options: ['guitarra', 'gitarra', 'guitara', 'jitarra'] },
        { q: '¿Cuál está bien escrita?', options: ['queso', 'keso', 'qeso', 'cueso'] },
        { q: '¿Cómo empiezan los nombres de personas y ciudades?', options: ['con mayúscula', 'con minúscula', 'con un número', 'da igual'] },
        { q: '¿Qué signo va al principio de una pregunta?', options: ['¿', '¡', '.', ','] },
        { q: '¿Qué lista está en orden alfabético?', options: ['ala, bote, casa', 'casa, ala, bote', 'bote, casa, ala', 'ala, casa, bote'] },
        { q: 'Antes de «p» y «b» siempre se escribe…', options: ['m', 'n', 'ñ', 'r'] },
        { q: '¿Cuál está bien escrita?', options: ['bicicleta', 'vicicleta', 'bisicleta', 'biciqleta'] },
        { q: '¿Qué signos usamos para expresar alegría o sorpresa?', options: ['¡ !', '¿ ?', '« »', '( )'] }
      ]
    },
    {
      title: 'La oración',
      questions: [
        { q: 'En «El gato duerme en el sofá», ¿quién hace la acción?', options: ['el gato', 'el sofá', 'duerme', 'en'] },
        { q: '¿Qué ponemos al final de una oración que cuenta algo?', options: ['un punto', 'una coma', 'un guion', 'nada'] },
        { q: '¿Qué oración está bien ordenada?', options: ['Alba come una manzana.', 'Manzana una come Alba.', 'Come Alba manzana una.', 'Una Alba manzana come.'] },
        { q: 'En «Mi hermana canta muy bien», ¿cuál es el verbo?', options: ['canta', 'hermana', 'bien', 'mi'] },
        { q: '¿Qué oración es una pregunta?', options: ['¿Vienes al parque?', '¡Qué bonito!', 'Hoy llueve.', 'Me gusta el helado.'] },
        { q: '¿Qué palabra es un artículo?', options: ['el', 'casa', 'correr', 'rojo'] },
        { q: 'Completa: «Los niños ___ en el patio.»', options: ['juegan', 'juega', 'jugamos', 'juego'] },
        { q: '¿Qué palabra es un nombre propio?', options: ['Valencia', 'ciudad', 'río', 'perro'], tip: 'Los nombres propios se escriben con mayúscula.' },
        { q: 'En «Ayer fuimos al cine», ¿cuándo pasa la acción?', options: ['en el pasado', 'en el presente', 'en el futuro', 'nunca'] },
        { q: 'Completa: «Mañana ___ a la playa.»', options: ['iremos', 'fuimos', 'fuisteis', 'iban'], tip: 'Mañana es futuro: iremos.' }
      ]
    },
    {
      title: 'Familias y significados',
      questions: [
        { q: '¿Qué palabra es de la familia de «pan»?', options: ['panadero', 'pantalón', 'pato', 'pino'] },
        { q: '¿Qué palabra es de la familia de «flor»?', options: ['florero', 'foca', 'frío', 'fruta'] },
        { q: '¿Qué palabra es compuesta?', options: ['sacapuntas', 'mesa', 'ventana', 'cuaderno'], tip: 'saca + puntas' },
        { q: '¿Qué significa «diminuto»?', options: ['muy pequeño', 'muy grande', 'muy rápido', 'muy alto'] },
        { q: '¿Cuál es el diminutivo de «casa»?', options: ['casita', 'casona', 'casota', 'caserío'] },
        { q: '¿Cuál es el aumentativo de «perro»?', options: ['perrazo', 'perrito', 'perrera', 'perruno'] },
        { q: '¿Qué palabra NO es de la familia de «mar»?', options: ['martes', 'marino', 'marinero', 'marea'] },
        { q: '¿Cuál es lo contrario de «abrir»?', options: ['cerrar', 'entrar', 'subir', 'abrazar'] },
        { q: '«Estar en las nubes» significa…', options: ['estar distraído', 'volar en avión', 'estar mojado', 'tener frío'] },
        { q: '¿Qué palabra rima con «ratón»?', options: ['camión', 'ratito', 'gato', 'casa'] }
      ]
    }
  ]
});
