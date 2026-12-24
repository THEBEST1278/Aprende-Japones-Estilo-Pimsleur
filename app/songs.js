// Canciones para la pestaña Canción. Solo palabras de uso libre: cantos escritos para esta app, una
// canción tradicional, y dos versículos de un Salmo en una traducción de 1887.
//   sections: líneas de th (japonés), en (significado), gloss: pares [español, japonés] en el orden del
//             español, para que el significado se ilumine palabra por palabra. El romaji: app/romaji.js.
//   words: vocabulario clave, que se enseña al principio de la canción (y se suma a Palabras)
// node tools/check_course.js también las revisa. Un hablante nativo debe revisar cada línea.
window.SONGS = [
  {
    id: 'pitch',
    title: 'あめとあめ',
    titleEn: 'El canto del tono',
    artist: 'Un canto para el tono · escrito para esta app',
    source: '',
    video: '',
    about: 'Palabras que suenan igual menos por el tono, y luego frases cortas con ellas. Exagera: alto y bajo para la lluvia, bajo y alto para el dulce. Sube y baja la mano con la voz.',
    sections: [
      { name: 'Canto', lines: [
        { th: '雨、飴', en: 'lluvia, dulce', gloss: [['lluvia', '雨'], ['dulce', '飴']] },
        { th: '雨の日に飴', en: 'un dulce en un día de lluvia', gloss: [['un dulce', '飴'], ['en un día de lluvia', '雨の日に']] },
        { th: '箸、橋', en: 'palillos, puente', gloss: [['palillos', '箸'], ['puente', '橋']] },
        { th: '橋で箸を買う', en: 'comprar palillos en el puente', gloss: [['comprar', '買う'], ['palillos', '箸を'], ['en el puente', '橋で']] },
        { th: '神、紙', en: 'Dios, papel', gloss: [['Dios', '神'], ['papel', '紙']] },
        { th: '柿、牡蠣', en: 'caqui, ostra', gloss: [['caqui', '柿'], ['ostra', '牡蠣']] },
        { th: '秋に柿を食べる', en: 'comer caquis en otoño', gloss: [['comer', '食べる'], ['caquis', '柿を'], ['en otoño', '秋に']] },
      ] },
    ],
    words: [
      { id: 'song-ame', en: 'un dulce, un caramelo', th: '飴' },
      { id: 'song-hashi', en: 'palillos para comer', th: '箸' },
      { id: 'song-hashi2', en: 'un puente', th: '橋' },
      { id: 'song-kaki', en: 'un caqui (la fruta)', th: '柿' },
    ],
    more: [
      { id: 'song-kami', en: 'papel', th: '紙' },
      { id: 'song-kaki2', en: 'una ostra', th: '牡蠣' },
      { id: 'song-kau', en: 'comprar', th: '買う' },
    ],
  },
  {
    id: 'sakura',
    title: 'さくら さくら',
    titleEn: 'Sakura, sakura (flores de cerezo)',
    artist: 'Tradicional · se imprimió por primera vez en 1888',
    source: '',
    video: '',
    about: 'La canción popular japonesa más conocida, sobre las flores de cerezo del principio de la primavera. Sus palabras son japonés antiguo: 弥生 es el nombre antiguo del tercer mes, y いざや, 見にゆかん quiere decir ven, vamos a ver. Cántala despacio, un pulso por kana.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'さくら さくら', en: 'flores de cerezo, flores de cerezo', gloss: [['flores de cerezo', 'さくら'], ['flores de cerezo', 'さくら']] },
        { th: '弥生の空は', en: 'el cielo del tercer mes', gloss: [['el cielo', '空は'], ['del tercer mes', '弥生の']] },
        { th: '見わたす限り', en: 'hasta donde alcanza la vista', gloss: [['hasta donde', '限り'], ['alcanza la vista', '見わたす']] },
        { th: 'かすみか雲か', en: '¿es neblina, o son nubes?', gloss: [['es neblina', 'かすみか'], ['o son nubes', '雲か']] },
        { th: '匂いぞ出ずる', en: 'qué dulce es su aroma', gloss: [['qué dulce es su aroma', '匂いぞ出ずる']] },
        { th: 'いざや いざや', en: 'ven ya, ven ya', gloss: [['ven ya', 'いざや'], ['ven ya', 'いざや']] },
        { th: '見にゆかん', en: 'vamos a verlas', gloss: [['vamos', 'ゆかん'], ['a verlas', '見に']] },
      ] },
    ],
    words: [
      { id: 'song-sakura', en: 'flor de cerezo', th: '桜' },
      { id: 'song-sora', en: 'el cielo', th: '空' },
      { id: 'song-kumo', en: 'una nube', th: '雲' },
    ],
    more: [
      { id: 'song-mieru', en: 'mirar a lo lejos', th: '見わたす' },
      { id: 'song-kasumi', en: 'neblina, bruma', th: 'かすみ' },
    ],
  },
  {
    id: 'count',
    title: 'ひとつ、ふたつ',
    titleEn: 'Una cosa, dos cosas',
    artist: 'Un canto para contar · escrito para esta app',
    source: '',
    video: '',
    about: 'El japonés tiene dos formas de contar: いち, に, さん para los números, y ひとつ, ふたつ, みっつ para las cosas. Este canto usa las dos. Haz todos los pulsos iguales y detente en la っ pequeña de みっつ y よっつ: un pulso de silencio.',
    sections: [
      { name: 'Canto', lines: [
        { th: 'いち、に、さん、し', en: 'uno, dos, tres, cuatro', gloss: [['uno', 'いち'], ['dos', 'に'], ['tres', 'さん'], ['cuatro', 'し']] },
        { th: 'ご、ろく、なな、はち', en: 'cinco, seis, siete, ocho', gloss: [['cinco', 'ご'], ['seis', 'ろく'], ['siete', 'なな'], ['ocho', 'はち']] },
        { th: 'ひとつ、ふたつ、みっつ', en: 'una, dos, tres (cosas)', gloss: [['una', 'ひとつ'], ['dos', 'ふたつ'], ['tres', 'みっつ']] },
        { th: 'よっつ、いつつ', en: 'cuatro, cinco (cosas)', gloss: [['cuatro', 'よっつ'], ['cinco', 'いつつ']] },
        { th: 'りんごを三つください', en: 'tres manzanas, por favor', gloss: [['tres', '三つ'], ['manzanas', 'りんごを'], ['por favor', 'ください']] },
        { th: 'おすしを二つください', en: 'dos sushis, por favor', gloss: [['dos', '二つ'], ['sushis', 'おすしを'], ['por favor', 'ください']] },
      ] },
    ],
    words: [
      { id: 'song-mittsu', en: 'tres (cosas)', th: '三つ' },
      { id: 'song-yottsu', en: 'cuatro (cosas)', th: '四つ' },
      { id: 'song-itsutsu', en: 'cinco (cosas)', th: '五つ' },
    ],
    more: [],
  },
  {
    id: 'psalm',
    title: 'エホバはわが牧者なり',
    titleEn: 'El Señor es mi pastor (Salmo 23:1–2)',
    artist: 'Salmo 23:1–2 · la traducción Meiji (明治元訳), 1887 · con la ortografía moderna',
    source: '',
    video: '',
    about: 'Los dos primeros versículos del Salmo 23 en la primera Biblia completa en japonés. Su lenguaje es antiguo y formal, como el de la Reina-Valera antigua en español: なり es です, y あらじ es no habrá. Los versículos se pueden usar libremente.',
    sections: [
      { name: 'Versículo 1', lines: [
        { th: 'エホバはわが牧者なり', en: 'el Señor es mi pastor', gloss: [['el Señor', 'エホバは'], ['es', 'なり'], ['mi', 'わが'], ['pastor', '牧者']] },
        { th: 'われ乏しき事あらじ', en: 'a mí nada me faltará', gloss: [['a mí', 'われ'], ['nada', 'あらじ'], ['me faltará', '乏しき事']] },
      ] },
      { name: 'Versículo 2', lines: [
        { th: 'エホバはわれをみどりの野にふさせ', en: 'él me hace descansar en verdes pastos', gloss: [['él', 'エホバは'], ['hace descansar', 'ふさせ'], ['me', 'われを'], ['en verdes pastos', 'みどりの野に']] },
        { th: 'いこいのみぎわにともないたもう', en: 'me lleva junto a aguas tranquilas', gloss: [['me lleva', 'ともないたもう'], ['junto a aguas tranquilas', 'いこいのみぎわに']] },
      ] },
    ],
    words: [
      { id: 'song-bokusha', en: 'un pastor de ovejas', th: '牧者' },
      { id: 'song-midori', en: 'verde', th: 'みどり' },
      { id: 'song-ikoi', en: 'descanso', th: 'いこい' },
    ],
    more: [
      { id: 'song-ware', en: 'yo (antiguo, formal)', th: 'われ' },
    ],
  },
];

// El romaji sale de app/romaji.js (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Las palabras de cada canción forman una unidad de Palabras, con repetición espaciada como todo lo demás.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
