// El idioma que enseña esta app: japonés de Tokio, explicado en español. Todo lo que el motor (app.js)
// necesita saber del japonés está aquí. El narrador habla español; las voces hablan japonés.
(function () {
  // El romaji, la lectura en kana y el tono de cada texto que dice la app, hechos por tools/make_romaji.py
  // (app/romaji.js) con el analizador de tools/ja.py.
  const TABLES = () => {
    if (typeof window !== 'undefined' && window.ROMAJI) return window;
    try { return require('./romaji.js'); } catch (e) { return { ROMAJI: {}, KANA: {}, PITCH: {} }; }
  };
  const JP = /[々぀-ヿ㐀-鿿]/;
  const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const api = {
    code: 'ja',
    // La voz del navegador (solo si falta una grabación) y el reconocimiento de voz.
    bcp47: 'ja-JP',
    // el narrador del navegador
    narrator: 'es-US',
    narratorPrefer: ['es-us', 'es-mx', 'es-419', 'es'],
    name: 'japonés',
    dir: 'ltr',
    // Las dos personas de cada conversación (las voces Keita y Nanami de Microsoft, hasta que las
    // grabaciones de un hablante nativo las reemplacen).
    speakers: { male: 'Kenji', female: 'Yuki' },
    testPhrase: 'こんにちは！',
    // Lo que no es parte de una palabra: se quedan los kana (con ー), los kanji y 々.
    notLetters: /[^々぀-ヿ㐀-鿿]/g,
    wordRe: JP,
    // El romaji va uno por palabra, con espacios entre palabras (tools/ja.py: groups).
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Reconocimiento de voz: sin puntuación, y el katakana como hiragana (el reconocedor escribe algunas
    // palabras de las dos formas).
    speechNorm: s => hira(s).replace(/[\s.,!?…'"、。！？：；「」『』（）・〜ー-]/g, ''),
    syncUrl: 'https://aprende-japones-sync.businessempire767.workers.dev',

    // La lectura de una palabra en hiragana (si tiene kanji), o '' si ya se escribe en kana.
    kana: text => TABLES().KANA?.[text] || '',
    // El tono de una palabra: { morae: ['は','し'], rom: ['ha','shi'], drop: 1 } o null.
    pitch(text) {
      const p = TABLES().PITCH?.[text];
      return p ? { morae: p[0], rom: p[1], drop: p[2] } : null;
    },

    // Kana › Sonidos: qué caracteres de `text` son el kana de la tarjeta `it` (true / false por carácter).
    // Hiragana y katakana cuentan como el mismo kana; una tarjeta de dos (きゃ) ilumina los dos.
    part(it, text) {
      const chars = [...text], on = chars.map(() => false);
      const want = hira(it.th);
      const flat = hira(text);
      for (let i = 0; i + want.length <= chars.length; i++) {
        if (flat.slice(i, i + want.length) !== want) continue;
        // una tarjeta de un kana no ilumina la primera mitad de きゃ (き + ゃ pequeña)
        if (want.length === 1 && /[ゃゅょぁぃぅぇぉ]/.test(flat[i + 1] || '') && !/[ゃゅょぁぃぅぇぉ]/.test(want)) continue;
        for (let k = 0; k < want.length; k++) on[i + k] = true;
      }
      return on;
    },

    // La pestaña Kana: hiragana y katakana.
    letters: {
      tab: 'Kana',
      kinds: { vowel: 'kana', kana: 'kana', voiced: 'kana', combo: 'kana', special: 'signo', katakana: 'katakana' },
      intro: k => `Este ${k} suena así:`,
      ask: k => `¿Cómo se dice este ${k}?`,
      which: k => `¿Qué ${k} hace este sonido? Imagínalo, o escríbelo en el aire.`,
      soundAsk: it => '¿Cómo se dice?',
      soundIntro: n => `${n} tarjetas: primero hiragana, luego katakana, unas pocas nuevas en cada ronda`,
      spoken: false,            // el nombre de la tarjeta lo dice la voz: "suena como" muestra el kana
      today: 'Cinco minutos de hiragana y katakana.',
    },

    // La guía de pronunciación: romaji, uno por palabra, de app/romaji.js. Un texto que no está ahí (un
    // error, o el curso cambió sin correr la herramienta) se queda sin guía.
    romanize(text) {
      // Un texto con marca de género ({ケン|エマ}): el romaji de las dos formas, con la marca donde cambian.
      if (/\{/.test(text)) {
        const a = api.romanize(api.fillForms(text, false, false)).split(' '), b = api.romanize(api.fillForms(text, true, true)).split(' ');
        let p = 0, q = 0;
        while (p < a.length && p < b.length && a[p] === b[p]) p++;
        while (q < a.length - p && q < b.length - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q++;
        const mid = `{${/\{>/.test(text) ? '>' : ''}${a.slice(p, a.length - q).join(' ')}|${b.slice(p, b.length - q).join(' ')}}`;
        return [...a.slice(0, p), mid, ...a.slice(a.length - q)].join(' ');
      }
      const r = TABLES().ROMAJI?.[text];
      if (r != null) return r;
      if (typeof console !== 'undefined' && JP.test(text) && typeof window !== 'undefined' && window.document && window.ROMAJI) console.warn('sin romaji:', text);
      return '';
    },

    // Los verbos y adjetivos japoneses no cambian según quién habla o escucha, y este curso enseña el
    // habla cortés que usan todos (私, です, ます): en japonés las marcas solo hacen falta para los nombres,
    // pero el español sí cambia (cansado, cansada):
    //   {m|f}      la forma de quien habla: hombre | mujer
    //   {>m|f}     la forma de quien escucha: a un hombre | a una mujer
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
