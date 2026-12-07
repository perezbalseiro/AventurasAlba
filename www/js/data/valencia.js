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
        { q: 'Què vol dir «Bon dia»?', options: ['Buenos días', 'Buenas noches', 'Adiós', 'Gracias'] },
        { q: 'Quina d’aquestes paraules és un animal?', options: ['conill', 'taula', 'cadira', 'finestra'] },
        { q: 'Com es diu «rojo» en valencià?', options: ['roig', 'groc', 'blanc', 'negre'] }
      ]
    },
    {
      title: 'Gramàtica i ortografia',
      questions: [
        { q: 'Quin article va amb «llibre»?', options: ['el', 'la', 'les', 'l’'] },
        { q: 'Quin article va amb «aigua»?', options: ['l’', 'el', 'la', 'els'], tip: 'Davant de vocal: l’aigua' },
        { q: 'Quin és el plural de «casa»?', options: ['cases', 'casas', 'casos', 'casses'] },
        { q: 'Quina paraula està ben escrita?', options: ['muntanya', 'muntaña', 'montanya', 'muntanyya'], tip: 'En valencià la ñ s’escriu ny.' },
        { q: 'Quina paraula és un verb?', options: ['cantar', 'cançó', 'alegre', 'ràpid'] },
        { q: 'Quin és el contrari d’«alt»?', options: ['baix', 'gran', 'llarg', 'fort'] },
        { q: 'Quin és un sinònim de «content»?', options: ['alegre', 'trist', 'cansat', 'enfadat'] },
        { q: 'Quines lletres falten? «ca _ _ er» (on està la teua casa)', options: ['rr', 'll', 'ny', 'ss'] }
      ]
    }
  ]
});
