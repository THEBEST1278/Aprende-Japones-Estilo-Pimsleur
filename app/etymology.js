// De dónde vienen las palabras: se ve al tocar una palabra en el texto que se ilumina (subrayado punteado).
// Los kanji son caracteres chinos y cada uno quiere decir algo; casi todas las palabras son dos (電車, un
// tren = eléctrico + vehículo). Un kanji tiene una lectura japonesa y una o más que vienen del chino.
//   en:    lo que quiere decir la palabra entera
//   parts: sus piezas: [japonés, romaji, lo que quiere decir la pieza sola]
//   note:  opcional; la historia detrás, u otras palabras hechas igual
// Son las historias que cuentan los maestros de japonés; de algunas, los expertos conocen una más antigua y
// complicada. Un hablante nativo debe revisar cada entrada (docs/REVIEW.md).
window.ETYMOLOGY = {
  '日本': { en: 'Japón', parts: [['日', 'ni', 'el sol; un día'], ['本', 'hon', 'un origen; un libro']], note: 'El origen del sol: la tierra del sol naciente, vista desde China. Aquí 日 se lee ni, y 本, hon.' },
  '日本語': { en: 'el japonés (el idioma)', parts: [['日本', 'Nihon', 'Japón'], ['語', 'go', 'un idioma, palabras']], note: 'País + 語: スペイン語, español; 英語, inglés (英 por Inglaterra); 中国語, chino.' },
  '日本人': { en: 'una persona japonesa', parts: [['日本', 'Nihon', 'Japón'], ['人', 'jin', 'una persona']], note: 'País + 人, que se lee jin: メキシコ人, una persona mexicana; スペイン人, una persona española.' },
  '人': { en: 'una persona', parts: [['人', 'hito', 'una persona: dos piernas que caminan']], note: 'El dibujo de una persona vista de lado. Solo es hito; después de un país, jin; al contar, nin (三人, tres personas).' },
  '先生': { en: 'un maestro; un médico', parts: [['先', 'sen', 'antes, delante'], ['生', 'sei', 'vivir, nacer']], note: 'Alguien que nació antes que tú: una persona mayor, un maestro. A los médicos y abogados también se les dice 先生.' },
  '学生': { en: 'un estudiante', parts: [['学', 'gaku', 'aprender'], ['生', 'sei', 'vivir; una persona']], note: 'Una persona que aprende. 学校, una escuela, es un lugar para aprender.' },
  '電車': { en: 'un tren', parts: [['電', 'den', 'electricidad (un rayo en la lluvia: 雨 arriba)'], ['車', 'sha', 'un vehículo, un coche']], note: '車 es una carreta vista desde arriba: la caja y el eje. 電話, un teléfono, es plática eléctrica.' },
  '電話': { en: 'un teléfono', parts: [['電', 'den', 'electricidad'], ['話', 'wa', 'plática, un relato']] },
  '新幹線': { en: 'el tren bala', parts: [['新', 'shin', 'nuevo'], ['幹', 'kan', 'un tronco, principal'], ['線', 'sen', 'una línea']], note: 'La nueva línea principal: la línea rápida que se construyó para los Juegos Olímpicos de Tokio de 1964.' },
  '大丈夫': { en: 'está bien', parts: [['大', 'dai', 'grande'], ['丈夫', 'jōbu', 'fuerte, resistente']], note: 'Grande y resistente: nada puede salir mal. Se dice para: está bien, no gracias, ¿estás bien?' },
  '大きい': { en: 'grande', parts: [['大', 'ō', 'grande: una persona con los brazos abiertos']], note: '大 es una persona, 人, con los brazos abiertos. 小さい, pequeño, lleva 小: tres puntitos.' },
  '小さい': { en: 'pequeño', parts: [['小', 'chii', 'pequeño: pedacitos']] },
  '山': { en: 'una montaña', parts: [['山', 'yama', 'tres picos']], note: 'El dibujo de tres picos. En 富士山, el monte Fuji, se lee san.' },
  '川': { en: 'un río', parts: [['川', 'kawa', 'agua que corre']] },
  '木曜日': { en: 'jueves', parts: [['木', 'moku', 'un árbol, madera'], ['曜日', 'yōbi', 'día de la semana']], note: '木 es un árbol: tronco, ramas y raíces. Los días se llaman como el sol, la luna y cinco elementos: 日 sol, 月 luna, 火 fuego, 水 agua, 木 madera, 金 oro, 土 tierra.' },
  '月曜日': { en: 'lunes', parts: [['月', 'getsu', 'la luna; un mes'], ['曜日', 'yōbi', 'día de la semana']], note: 'El día de la luna, igual que lunes en español. 月 es una luna creciente.' },
  '日曜日': { en: 'domingo', parts: [['日', 'nichi', 'el sol; un día'], ['曜日', 'yōbi', 'día de la semana']], note: 'El día del sol. 日 era antes un círculo con un punto: el sol.' },
  '火曜日': { en: 'martes', parts: [['火', 'ka', 'fuego'], ['曜日', 'yōbi', 'día de la semana']], note: 'El día del fuego. 火 es una llama con chispas.' },
  '水曜日': { en: 'miércoles', parts: [['水', 'sui', 'agua'], ['曜日', 'yōbi', 'día de la semana']], note: 'El día del agua. 水 es un arroyo con gotas.' },
  '金曜日': { en: 'viernes', parts: [['金', 'kin', 'oro; dinero'], ['曜日', 'yōbi', 'día de la semana']], note: 'El día del oro. お金, dinero, es el oro con respeto.' },
  '土曜日': { en: 'sábado', parts: [['土', 'do', 'tierra, suelo'], ['曜日', 'yōbi', 'día de la semana']] },
  '休み': { en: 'un día libre, un descanso', parts: [['休', 'yasu', 'descansar: una persona apoyada en un árbol']], note: '休 es 人, una persona, junto a 木, un árbol: descansar a la sombra.' },
  '本当': { en: 'verdad, verdadero', parts: [['本', 'hon', 'un origen, una raíz'], ['当', 'tō', 'dar en el blanco']], note: 'Dar en el punto verdadero. 本当ですか？ ¿De verdad?' },
  '会社': { en: 'una empresa', parts: [['会', 'kai', 'reunirse'], ['社', 'sha', 'una sociedad, un santuario']], note: 'Gente que se reúne. Un empleado de empresa es 会社員; 神社, un santuario, es un lugar de los dioses.' },
  '神社': { en: 'un santuario sintoísta', parts: [['神', 'jin', 'Dios, un dios'], ['社', 'ja', 'un santuario']] },
  '神様': { en: 'Dios', parts: [['神', 'kami', 'Dios, un dios'], ['様', 'sama', 'un さん muy cortés']], note: 'Los cristianos en Japón dicen 神様 para Dios; 神 solo es cualquier dios.' },
  '教会': { en: 'una iglesia', parts: [['教', 'kyō', 'enseñar'], ['会', 'kai', 'reunirse, una reunión']], note: 'Una reunión para enseñar.' },
  '聖書': { en: 'la Biblia', parts: [['聖', 'sei', 'santo'], ['書', 'sho', 'escritura, un libro']], note: 'La escritura santa.' },
  '病院': { en: 'un hospital', parts: [['病', 'byō', 'enfermedad'], ['院', 'in', 'una institución']], note: '病気 es estar enfermo: espíritu de enfermedad. 美容院, un salón de belleza, es una institución de belleza.' },
  '元気': { en: 'bien, sano, animado', parts: [['元', 'gen', 'el origen'], ['気', 'ki', 'espíritu, energía']], note: '気 está en todas partes: 天気, el clima (el espíritu del cielo), 病気, enfermedad, 気分, el ánimo.' },
  '天気': { en: 'el clima', parts: [['天', 'ten', 'el cielo'], ['気', 'ki', 'espíritu, aire']] },
  '駅': { en: 'una estación', parts: [['馬', 'uma', 'un caballo'], ['尺', 'shaku', 'una medida']], note: 'Hace mucho, una estación era donde se cambiaban los caballos: 馬, un caballo, está a la izquierda.' },
  '東京': { en: 'Tokio', parts: [['東', 'tō', 'este: el sol detrás de un árbol'], ['京', 'kyō', 'una capital']], note: 'La capital del este. 京都, Kioto, la antigua capital, es la ciudad capital.' },
  '京都': { en: 'Kioto', parts: [['京', 'kyō', 'una capital'], ['都', 'to', 'una ciudad, una metrópoli']] },
  '大阪': { en: 'Osaka', parts: [['大', 'ō', 'grande'], ['阪', 'saka', 'una cuesta']], note: 'La cuesta grande.' },
  '富士山': { en: 'el monte Fuji', parts: [['富士', 'Fuji', 'Fuji (rico + sabio, escrito por el sonido)'], ['山', 'san', 'una montaña']] },
  '明日': { en: 'mañana', parts: [['明', 'mei', 'claro, brillante: el sol y la luna'], ['日', 'nichi', 'un día']], note: 'Se dice ashita: la palabra entera tiene su propia lectura (mei y nichi son las lecturas en otras palabras). El día claro: el que sigue. 明 es 日, el sol, junto a 月, la luna.' },
  '毎日': { en: 'todos los días', parts: [['毎', 'mai', 'cada'], ['日', 'nichi', 'un día']], note: '毎週, cada semana; 毎朝, cada mañana.' },
  '友達': { en: 'un amigo', parts: [['友', 'tomo', 'un amigo: dos manos juntas'], ['達', 'dachi', '(más de uno)']] },
  '家族': { en: 'una familia', parts: [['家', 'ka', 'una casa: un cerdo bajo un techo'], ['族', 'zoku', 'un clan']], note: '家 es un techo con un cerdo debajo: hace mucho, la riqueza también vivía en la casa.' },
  '出口': { en: 'una salida', parts: [['出', 'de', 'salir'], ['口', 'guchi', 'una boca, una abertura']], note: '入口, una entrada, es la boca por donde se entra. Busca las dos en los letreros de cada estación.' },
  '安い': { en: 'barato', parts: [['安', 'yasu', 'tranquilo: una mujer bajo un techo']] },
};

// Familias de palabras que comparten un kanji: si lo conoces, puedes adivinar la palabra.
window.ROOTS = [
  { root: '人', en: 'una persona', note: 'País + 人, que se lee jin: alguien de ese país.', words: [['日本人', null, 'una persona japonesa'], ['メキシコ人', null, 'una persona mexicana'], ['スペイン人', null, 'una persona española']] },
  { root: '語', en: 'un idioma', note: 'País + 語, que se lee go: su idioma.', words: [['日本語', null, 'japonés'], ['スペイン語', null, 'español']] },
  { root: '曜日', en: 'los días de la semana', note: 'El sol, la luna y los cinco elementos, y luego 曜日.', words: [['日曜日', null, 'domingo: día del sol'], ['月曜日', null, 'lunes: día de la luna'], ['火曜日', null, 'martes: día del fuego'], ['水曜日', null, 'miércoles: día del agua'], ['木曜日', null, 'jueves: día de la madera'], ['金曜日', null, 'viernes: día del oro'], ['土曜日', null, 'sábado: día de la tierra']] },
  { root: '電', en: 'eléctrico', words: [['電車', null, 'un tren'], ['電話', null, 'un teléfono'], ['電池', null, 'una batería']] },
  { root: '車', en: 'un vehículo', words: [['電車', null, 'un tren'], ['救急車', null, 'una ambulancia']] },
  { root: '社', en: 'una empresa; un santuario', words: [['会社', null, 'una empresa'], ['会社員', null, 'un empleado de empresa'], ['神社', null, 'un santuario']] },
  { root: '気', en: 'espíritu, energía', words: [['元気', null, 'bien, animado'], ['天気', null, 'el clima'], ['気分', null, 'el ánimo, cómo te sientes']] },
  { root: '日', en: 'el sol; un día', note: 'Se lee hi, ni, nichi o bi, y en 明日 y 昨日 la palabra entera es especial.', words: [['日本', null, 'Japón'], ['毎日', null, 'todos los días'], ['日曜日', null, 'domingo'], ['明日', null, 'mañana']] },
  { root: '大', en: 'grande', words: [['大きい', null, 'grande'], ['大丈夫', null, 'está bien'], ['大切', null, 'importante, valioso'], ['大阪', null, 'Osaka']] },
];

// El romaji sale de app/romaji.js (app/lang.js: romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
