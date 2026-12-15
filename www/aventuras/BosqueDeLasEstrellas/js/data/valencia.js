/* Tierra 3: Valencià (vocabulari, ortografia i gramàtica). Voz en valenciano (lang: ca-ES).
   Formato: { q: 'pregunta', options: ['CORRECTA', 'mal', 'mal', 'mal'], tip: 'explicación (opcional)' }.
   La PRIMERA opción es la correcta; el juego las baraja. */
GAME.addSubject({
  id: 'valencia',
  name: 'Valencià',
  land: 'El Jardí de les Paraules',
  icon: '🌸',
  color: '#ba68c8',
  lang: 'ca-ES',
  intro: 'Al jardí, les flors parlen valencià… però la boira els ha fet oblidar les paraules. Ajuda-les, Alba!',
  ending: 'Les flors tornen a parlar i canten totes juntes: «Moltes gràcies, Alba!»',
  levels: [
    {
      title: 'Vocabulari',
      questions: [
        { q: 'Com es diu «perro» en valencià?', options: ['gos', 'gat', 'cavall', 'conill'] },
        { q: 'De quin color és el cel en un dia de sol?', options: ['blau', 'roig', 'groc', 'verd'] },
        { q: 'Com es diu «manzana» en valencià?', options: ['poma', 'pera', 'taronja', 'préssec'] },
        { q: 'Quin dia va després de dilluns?', options: ['dimarts', 'dimecres', 'diumenge', 'divendres'] },
        { q: 'Com es diu «escuela» en valencià?', options: ['escola', 'casa', 'biblioteca', 'parc'] },
        { q: 'Què vol dir «Bon dia!»?', options: ['¡Buenos días!', '¡Buenas noches!', '¡Adiós!', '¡Gracias!'] },
        { q: 'Quina d’aquestes paraules és un animal?', options: ['conill', 'taula', 'cadira', 'finestra'] },
        { q: 'Com es diu «rojo» en valencià?', options: ['roig', 'groc', 'blanc', 'negre'] },
        { q: 'Com es diu «ventana» en valencià?', options: ['finestra', 'ventana', 'porta', 'balcó'] },
        { q: 'Què vol dir «gat»?', options: ['gato', 'gallo', 'pato', 'perro'] }
      ]
    },
    {
      title: 'Gramàtica i ortografia',
      questions: [
        { q: 'Quin article va amb «llibre»?', options: ['el', 'la', 'les', 'l’'] },
        { q: 'Quin article va amb «aigua»?', options: ['l’', 'el', 'la', 'els'], tip: 'Davant de vocal: l’aigua.' },
        { q: 'Quin és el plural de «casa»?', options: ['cases', 'casas', 'casos', 'casses'] },
        { q: 'Quina paraula està ben escrita?', options: ['muntanya', 'muntaña', 'montanya', 'muntanyya'], tip: 'En valencià la ñ s’escriu ny.' },
        { q: 'Quina paraula és un verb?', options: ['cantar', 'cançó', 'alegre', 'ràpid'] },
        { q: 'Quin és el contrari d’«alt»?', options: ['baix', 'gran', 'llarg', 'fort'] },
        { q: 'Quin és un sinònim de «content»?', options: ['alegre', 'trist', 'cansat', 'enfadat'] },
        { q: 'Quines lletres falten? «ca _ _ er» (on està la teua casa)', options: ['rr', 'll', 'ny', 'ss'] },
        { q: 'Quin és el femení de «xiquet»?', options: ['xiqueta', 'xiqueto', 'xiquets', 'xiquetot'] },
        { q: 'Quina paraula està ben escrita?', options: ['dijous', 'dijouss', 'digous', 'dixous'] }
      ]
    },
    {
      title: 'Els nombres i el temps',
      questions: [
        { q: 'Quin número és «vint»?', options: ['20', '12', '2', '200'] },
        { q: 'Com es diu «diez» en valencià?', options: ['deu', 'dèu', 'dez', 'diu'] },
        { q: 'Quin número és «quinze»?', options: ['15', '50', '5', '14'] },
        { q: 'Quin mes va després de gener?', options: ['febrer', 'març', 'desembre', 'abril'] },
        { q: 'Com es diu «invierno» en valencià?', options: ['hivern', 'estiu', 'primavera', 'tardor'] },
        { q: 'En quina estació fa més calor?', options: ['estiu', 'hivern', 'tardor', 'primavera'] },
        { q: 'Quin dia és del cap de setmana?', options: ['dissabte', 'dimarts', 'dijous', 'dilluns'] },
        { q: 'Com es diu «hoy» en valencià?', options: ['hui', 'ahir', 'demà', 'ara'] },
        { q: 'Què vol dir «ahir»?', options: ['ayer', 'mañana', 'hoy', 'tarde'] },
        { q: 'Quants dies té una setmana?', options: ['set', 'sis', 'huit', 'deu'] }
      ]
    },
    {
      title: 'La casa i l’escola',
      questions: [
        { q: 'Com es diu «cocina» en valencià?', options: ['cuina', 'cocina', 'cuyna', 'coïna'] },
        { q: 'On dormim?', options: ['al dormitori', 'a la cuina', 'al bany', 'al jardí'] },
        { q: 'Com es diu «mesa» en valencià?', options: ['taula', 'mesa', 'cadira', 'armari'] },
        { q: 'Què vol dir «cadira»?', options: ['silla', 'mesa', 'cama', 'puerta'] },
        { q: 'Com es diu «lápiz» en valencià?', options: ['llapis', 'lápiz', 'llàpiç', 'llapiç'] },
        { q: 'Qui ens ensenya a l’escola?', options: ['el mestre o la mestra', 'el metge', 'el cuiner', 'el bomber'] },
        { q: 'Com es diu «goma de borrar» en valencià?', options: ['goma d’esborrar', 'borrador', 'esborrany', 'goma de borrar'] },
        { q: 'Què vol dir «pati»?', options: ['patio', 'pato', 'pan', 'pie'] },
        { q: 'Com es diu «hermana» en valencià?', options: ['germana', 'hermana', 'cosina', 'tia'] },
        { q: 'Com es diu «abuelo» en valencià?', options: ['avi', 'abuelo', 'oncle', 'pare'], tip: 'També es diu «iaio».' }
      ]
    }
  ]
});
