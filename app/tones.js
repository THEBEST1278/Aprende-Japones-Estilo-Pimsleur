// El tono y los sonidos difíciles del japonés, para Kana › Tono, Escuchar › Oye el tono y Escuchar ›
// Sonidos difíciles.
//
// Las palabras japonesas se dicen en pulsos (moras) de la misma duración: に・ほ・ん son tres, と・う・きょ・う
// son cuatro; una vocal larga, una っ pequeña y ん son un pulso cada una. Cada pulso es alto o bajo, y el
// patrón es parte de la palabra: あめ alto-bajo es lluvia (雨), bajo-alto es un dulce (飴). Hay cuatro:
//   head  頭高 atamadaka: el primer pulso alto, luego baja
//   mid   中高 nakadaka:  sube después del primero, baja dentro de la palabra
//   tail  尾高 odaka:     sube después del primero, baja después de la palabra
//   flat  平板 heiban:    sube después del primero, y se queda arriba
// tail y flat suenan igual solas; la partícula que sigue las distingue (はなが).
//
//   check(palabra)     el tono de una palabra: sus pulsos, altos o bajos, y su patrón
//   CHART              palabras de dos, tres y cuatro pulsos en cada patrón
//   CONTRASTS          palabras que solo cambian en el tono
//   CHANGES            sonidos que no se dicen como se escriben
//   SOUNDS, KINDS      pares de palabras a un pulso de distancia
//
// El tono viene del diccionario UniDic (tools/make_romaji.py → app/romaji.js): es el de Tokio. Un hablante
// nativo debe revisar cada palabra (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  // Los cuatro patrones como los preguntan los ejercicios. Sola, una palabra tail suena flat, así que el
  // ejercicio solo pregunta head, mid o up (flat, o tail sin nada después).
  const LIST = ['head', 'mid', 'up'];
  const TONE_NAMES = { head: 'alto al principio', mid: 'baja en medio', tail: 'baja al final', flat: 'plano', up: 'sube' };
  const LABEL = { head: 'Alto y luego baja', mid: 'Sube y luego baja', up: 'Sube y se queda arriba', tail: 'Sube y baja después', flat: 'Sube y se queda arriba' };
  const SHORT = { head: 'alto-bajo', mid: 'bajo-alto-bajo', up: 'bajo-alto', tail: 'bajo-alto (-bajo)', flat: 'bajo-alto' };
  const TONE_HOW = {
    head: 'el primer pulso es alto y los demás bajos. Como lluvia, あめ: Á-me',
    mid: 'el primer pulso es bajo, la voz sube, y luego baja antes de que termine la palabra. Como corazón, こころ: ko-KÓ-ro',
    tail: 'primero bajo, luego alto hasta el final de la palabra, y la partícula que sigue baja. Flor, はなが: ha-NÁ-ga',
    flat: 'primero bajo, luego alto, y se queda alto, hasta en la partícula que sigue. Nariz, はなが: ha-NA-GA',
    up: 'el primer pulso es bajo, luego alto hasta el final: no baja dentro de la palabra',
  };
  // Un dibujito de cada patrón (una línea de pulso a pulso), para la tabla y las etiquetas.
  const CONTOUR = { head: 'M2 3 L8 3 L13 13 L22 13', mid: 'M2 13 L7 3 L13 3 L17 13 L22 13', tail: 'M2 13 L7 3 L16 3 L22 13', flat: 'M2 13 L7 3 L22 3', up: 'M2 13 L7 3 L22 3' };

  // El tono de una palabra: una entrada por pulso, alto o bajo, y su patrón. Con `alone`, una palabra tail
  // cuenta como 'up' (así suena sin nada después). Null si no se conoce su tono.
  function check(word, rom, alone = true) {
    const p = LANG.pitch(String(word || '').replace(LANG.notLetters, ''));
    if (!p || p.drop == null || !p.morae.length) return null;
    const n = p.morae.length, d = p.drop;
    const tones = p.morae.map((m, k) => {
      if (d === 1) return k === 0 ? 'hi' : 'lo';
      if (k === 0) return n === 1 ? (d ? 'hi' : 'lo') : 'lo';
      return d === 0 || k < d ? 'hi' : 'lo';
    });
    const syls = p.morae.map((ch, k) => ({ ch, text: p.rom[k], tone: tones[k], drop: d > 0 && k === d - 1 }));
    // La palabra sin las partículas que la siguen, para nombrar el patrón.
    const core = coreLength(word, n);
    // El patrón de la palabra; `tone` es lo que se oye en esta grabación: una palabra tail baja en
    // la partícula que la sigue (花が sube y baja); sola suena como una flat.
    const pattern = d === 0 ? 'flat' : d === 1 ? 'head' : d < core ? 'mid' : 'tail';
    const tone = pattern === 'head' || pattern === 'mid' ? pattern : pattern === 'tail' && core < n ? 'mid' : 'up';
    const a = { syls, tones, tone, pattern, drop: d, said: tones, morae: n };
    a.why = why(a);
    return a;
  }
  // Cuántos pulsos tiene la palabra antes de sus partículas (が, は, を …).
  function coreLength(word, n) {
    const w = String(word || '');
    const m = w.match(/^(.*?)([がはをにもとで]|から|まで)$/);
    if (!m || !m[1] || !LANG.pitch(m[1])) return n;
    return LANG.pitch(m[1]).morae.length;
  }
  function why(a) {
    const beats = a.syls.map(s => s.text).join('・');
    const where = a.drop ? `la voz baja después de ${a.syls[a.drop - 1].text}` : 'la voz nunca baja';
    return `${a.morae} pulso${a.morae > 1 ? 's' : ''} (${beats}): ${where}. ${LABEL[a.pattern]}: ${TONE_HOW[a.pattern]}.`;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  // La tabla: palabras de 2, 3 y 4 pulsos, y los cuatro patrones. Cada palabra con が después,
  // para oír dónde baja la voz hasta al final de la palabra.
  const CHART = {
    heads: ['2 pulsos', '3 pulsos', '4 pulsos'],
    cols: [
      { key: 'head', label: '頭高', sub: 'alto, luego baja' },
      { key: 'mid', label: '中高', sub: 'baja dentro' },
      { key: 'tail', label: '尾高', sub: 'baja después' },
      { key: 'flat', label: '平板', sub: 'se queda arriba' },
    ],
    rows: {
      '2 pulsos': { head: [W('雨が', null, 'lluvia')], mid: [], tail: [W('花が', null, 'una flor')], flat: [W('鼻が', null, 'una nariz')] },
      '3 pulsos': { head: [W('緑が', null, 'verde')], mid: [W('心が', null, 'el corazón')], tail: [W('男が', null, 'un hombre')], flat: [W('桜が', null, 'flor de cerezo')] },
      '4 pulsos': { head: [W('ラーメンが', null, 'ramen')], mid: [W('先生が', null, 'un maestro')], tail: [W('弟が', null, 'un hermano menor')], flat: [W('友達が', null, 'un amigo')] },
    },
  };

  // Palabras que solo cambian en el tono. El ejercicio dice una y pregunta cuál.
  const CONTRASTS = [
    { key: 'ame', title: 'ame: lluvia o dulce', note: 'La lluvia empieza alta: Á-me. El dulce empieza bajo y sube: a-MÉ.', words: [W('雨', null, 'lluvia'), W('飴', null, 'un dulce')] },
    { key: 'hashi', title: 'hashi: palillos, puente, borde', note: 'Las tres famosas. Palillos empieza alto. Puente sube y baja en la partícula. Borde sube y se queda arriba. Escucha el が después de cada una.', words: [W('箸が', null, 'palillos'), W('橋が', null, 'un puente'), W('端が', null, 'el borde')] },
    { key: 'hana', title: 'hana: flor o nariz', note: 'Solas suenan igual. Agrega が: flor baja en が (ha-NÁ-ga), nariz se queda arriba (ha-NA-GA).', words: [W('花が', null, 'una flor'), W('鼻が', null, 'una nariz')] },
    { key: 'kaki', title: 'kaki: caqui u ostra', note: 'El caqui (la fruta) sube y no baja; la ostra empieza alta.', words: [W('柿', null, 'un caqui'), W('牡蠣', null, 'una ostra')] },
    { key: 'sake', title: 'sake: vino de arroz o salmón', note: 'El sake, la bebida, sube y no baja; el salmón empieza alto.', words: [W('酒', null, 'sake, vino de arroz'), W('鮭', null, 'salmón')] },
    { key: 'kami', title: 'kami: Dios o papel', note: 'Dios empieza alto: KÁ-mi. Papel sube: ka-MI.', words: [W('神', null, 'Dios, un dios'), W('紙', null, 'papel')] },
    { key: 'ima', title: 'ima: ahora o sala', note: 'Ahora empieza alto; la sala sube.', words: [W('今', null, 'ahora'), W('居間', null, 'una sala')] },
    { key: 'kiru', title: 'kiru: ponerse ropa o cortar', note: 'Ponerse (una camisa) sube; cortar empieza alto.', words: [W('着る', null, 'ponerse (ropa)'), W('切る', null, 'cortar')] },
    { key: 'kau', title: 'kau: comprar o tener (una mascota)', note: 'Comprar sube; tener un animal empieza alto.', words: [W('買う', null, 'comprar'), W('飼う', null, 'tener (una mascota)')] },
    { key: 'kaeru', title: 'kaeru: volver a casa o cambiar', note: 'Volver a casa empieza alto: KÁ-e-ru. Cambiar sube: ka-E-RU.', words: [W('帰る', null, 'volver a casa'), W('変える', null, 'cambiar')] },
    { key: 'aki', title: 'aki: otoño o libre', note: 'Otoño empieza alto; libre (un asiento) sube.', words: [W('秋', null, 'otoño'), W('空き', null, 'vacío, libre (un asiento)')] },
    { key: 'ha', title: 'ha: diente u hoja', note: 'Un pulso cada una, así que agrega が: diente es alto-bajo (HÁ-ga), hoja bajo-alto (ha-GA).', words: [W('歯が', null, 'un diente'), W('葉が', null, 'una hoja')] },
  ];

  // Sonidos que no se dicen como se escriben. En la página Tono, una tarjeta cada uno.
  const CHANGES = [
    { key: 'particles', title: 'は, へ, を como partículas: wa, e, o', note: 'Como partículas (palabritas después de un nombre), は se dice wa, へ se dice e, y を es o. El romaji las escribe como se dicen.',
      words: [W('私は', null, 'yo (el tema)'), W('東京へ', null, 'a Tokio'), W('水を', null, 'agua (lo que recibe la acción)'), W('こんにちは', null, 'hola')] },
    { key: 'devoice', title: 'La u y la i susurradas', note: 'Entre sonidos sordos (k, s, t, h, p) y al final de です y ます, la u y la i se susurran o desaparecen: です es casi des, 好き casi ski. Escúchalo.',
      words: [W('です', null, 'soy, es, son'), W('行きます', null, 'voy'), W('好き', null, 'gustar'), W('下', null, 'abajo, debajo')] },
    { key: 'long', title: 'Vocales largas: dos pulsos', note: 'Una vocal larga dura dos pulsos. おう y おお son una o larga (ō), うう una u larga (ū), y えい en palabras japonesas casi siempre se dice como una e larga, aunque el romaji escribe ei.',
      words: [W('東京', null, 'Tokio'), W('学校', null, 'una escuela'), W('先生', null, 'un maestro'), W('映画', null, 'una película')] },
    { key: 'small-tsu', title: 'っ pequeña: un pulso de silencio', note: 'Una っ pequeña es una pausa corta, de un pulso, antes de la consonante que sigue: きって es ki-(silencio)-te. El romaji escribe doble la consonante.',
      words: [W('切手', null, 'un timbre postal'), W('学校', null, 'una escuela'), W('ちょっと', null, 'un poco'), W('一緒', null, 'juntos')] },
    { key: 'n', title: 'ん: un pulso por sí sola', note: 'ん es un pulso entero. Antes de b, p y m se dice m (さんぽ, しんぶん), antes de k y g suena como la n de banco (げんき), y al final se dice muy atrás, con la boca un poco abierta.',
      words: [W('散歩', null, 'un paseo'), W('新聞', null, 'un periódico'), W('元気', null, 'bien, animado'), W('本', null, 'un libro')] },
  ];

  // Pares a un pulso de distancia, para Escuchar › Sonidos difíciles.
  const SOUNDS = [
    { key: 'obasan', kind: 'long', title: 'obasan u obāsan', words: [W('おばさん', null, 'una tía; una señora'), W('おばあさん', null, 'una abuela; una anciana')] },
    { key: 'ojisan', kind: 'long', title: 'ojisan u ojiisan', words: [W('おじさん', null, 'un tío; un señor'), W('おじいさん', null, 'un abuelo; un anciano')] },
    { key: 'biru', kind: 'long', title: 'biru o bīru', words: [W('ビル', null, 'un edificio'), W('ビール', null, 'cerveza')] },
    { key: 'yuki', kind: 'long', title: 'yuki o yūki', words: [W('雪', null, 'nieve'), W('勇気', null, 'valor, valentía')] },
    { key: 'koko', kind: 'long', title: 'koko o kōkō', words: [W('ここ', null, 'aquí'), W('高校', null, 'una preparatoria')] },
    { key: 'shujin', kind: 'long', title: 'shujin o shūjin', words: [W('主人', null, 'un esposo'), W('囚人', null, 'un preso')] },
    { key: 'kite', kind: 'double', title: 'kite o kitte', words: [W('来て', null, 'ven, venir (y…)'), W('切って', null, 'corta, cortar (y…)')] },
    { key: 'saka', kind: 'double', title: 'saka o sakka', words: [W('坂', null, 'una cuesta'), W('作家', null, 'un escritor')] },
    { key: 'oto', kind: 'double', title: 'oto u otto', words: [W('音', null, 'un sonido'), W('夫', null, 'un esposo')] },
    { key: 'kinen', kind: 'n', title: 'kinen o kin\'en', words: [W('記念', null, 'un recuerdo, una conmemoración'), W('禁煙', null, 'prohibido fumar')] },
    { key: 'tani', kind: 'n', title: 'tani o tan\'i', words: [W('谷', null, 'un valle'), W('単位', null, 'una unidad, un crédito')] },
    { key: 'kyo', kind: 'ya', title: 'kyō o kiyō', words: [W('今日', null, 'hoy'), W('器用', null, 'hábil')] },
    { key: 'byoin', kind: 'ya', title: 'byōin o biyōin', words: [W('病院', null, 'un hospital'), W('美容院', null, 'un salón de belleza')] },
    { key: 'tsuki', kind: 'tsu', title: 'tsuki o suki', words: [W('月', null, 'la luna'), W('好き', null, 'gustar')] },
  ];
  const KINDS = { long: 'Vocal larga o corta', double: 'Con っ pequeña o sin ella', n: 'Con ん o sin ella', ya: 'kyo o kiyo', tsu: 'tsu o su' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
