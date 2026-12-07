GAME.addSubject({
  id: 'lengua',
  name: 'Lengua castellana',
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
        { q: '¿Cuál es el plural de «lápiz»?', options: ['lápices', 'lápizes', 'lápiz', 'lápizs'], tip: 'La z cambia a c: lápiz → lápices' },
        { q: '¿Cuál es el femenino de «actor»?', options: ['actriz', 'actora', 'actriza', 'actoresa'] },
        { q: '¿Cuál de estas palabras es un adjetivo?', options: ['simpático', 'cantar', 'casa', 'ayer'] }
      ]
    },
    {
      title: 'Ortografía',
      questions: [
        { q: '¿Cuál está bien escrita?', options: ['campana', 'canpana', 'campanna', 'kampana'], tip: 'Antes de p y b se escribe m.' },
        { q: '¿Cuál está bien escrita?', options: ['hombre', 'onbre', 'ombre', 'honbre'] },
        { q: '¿Cuál está bien escrita?', options: ['guitarra', 'gitarra', 'guitara', 'jitarra'] },
        { q: '¿Cuál está bien escrita?', options: ['queso', 'keso', 'qeso', 'cueso'] },
        { q: '¿Cómo empiezan los nombres de personas y ciudades?', options: ['Con mayúscula', 'Con minúscula', 'Con un número', 'Da igual'] },
        { q: '¿Qué signo va al principio de una pregunta?', options: ['¿', '¡', '.', ','] },
        { q: '¿Qué lista está en orden alfabético?', options: ['ala, bote, casa', 'casa, ala, bote', 'bote, casa, ala', 'ala, casa, bote'] },
        { q: 'Antes de «p» y «b» siempre se escribe…', options: ['m', 'n', 'ñ', 'r'] }
      ]
    }
  ]
});
