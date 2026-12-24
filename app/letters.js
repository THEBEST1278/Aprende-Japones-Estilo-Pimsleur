// Hiragana y katakana, para la pestaña Kana. El japonés usa tres escrituras a la vez: kanji (caracteres
// chinos) para el significado de casi todas las palabras, hiragana para las terminaciones y palabritas, y
// katakana para las palabras de otros idiomas. Cada kana es un pulso y siempre se dice igual.
//   th      – el kana, grande en la pantalla
//   name    – lo que dice la voz: el kana mismo (っ, ー, は y へ: una palabra que lo lleva)
//   rom     – su romaji (de app/romaji.js)
//   kind    – 'vowel', 'kana', 'voiced', 'combo', 'special' o 'katakana'
//   sound   – el sonido, corto: grande en la tarjeta de Sonidos
//   say     – lo que dice el narrador sobre el sonido
//   example – una palabra con él, en kana {th, en}
// Un hablante nativo debe revisar cada ejemplo (docs/REVIEW.md).

(() => {
  const S = (kind, th, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name: th, rom: kind === 'special' ? undefined : sound, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });
  const V = (...a) => S('vowel', ...a), K = (...a) => S('kana', ...a), D = (...a) => S('voiced', ...a), C = (...a) => S('combo', ...a), A = (...a) => S('katakana', ...a);

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Hiragana 1 · Las cinco vocales',
        items: [
          V('あ', 'a', 'あ es a, como en español: papá', ex('あさ', 'mañana (la mañana)')),
          V('い', 'i', 'い es i, como en sí', ex('いえ', 'una casa')),
          V('う', 'u', 'う es u, como en luna, pero con los labios casi sin redondear: flojos', ex('うえ', 'arriba')),
          V('え', 'e', 'え es e, como en mesa', ex('え', 'un dibujo, un cuadro')),
          V('お', 'o', 'お es o, como en loco', ex('おと', 'un sonido')),
        ],
      },
      {
        key: 'ks', title: 'Hiragana 2 · K y S',
        items: [
          K('か', 'ka', 'か es ka', ex('かさ', 'un paraguas')),
          K('き', 'ki', 'き es ki', ex('きく', 'escuchar')),
          K('く', 'ku', 'く es ku', ex('くち', 'una boca')),
          K('け', 'ke', 'け es ke', ex('いけ', 'un estanque')),
          K('こ', 'ko', 'こ es ko', ex('ここ', 'aquí')),
          K('さ', 'sa', 'さ es sa', ex('さけ', 'sake, vino de arroz')),
          K('し', 'shi', 'し es shi, con el sonido de pedir silencio: shh. En japonés no hay si', ex('しお', 'sal')),
          K('す', 'su', 'す es su. Al final de です y ます la u casi no se oye: des, mas', ex('すし', 'sushi')),
          K('せ', 'se', 'せ es se', ex('せかい', 'el mundo')),
          K('そ', 'so', 'そ es so', ex('そこ', 'ahí')),
        ],
      },
      {
        key: 'tn', title: 'Hiragana 3 · T y N',
        items: [
          K('た', 'ta', 'た es ta, igual que en español', ex('たかい', 'alto; caro')),
          K('ち', 'chi', 'ち es chi, como en chico. No hay ti', ex('ちかい', 'cerca')),
          K('つ', 'tsu', 'つ es tsu, como la zz de pizza, con una u corta. Empieza con la t, no con la s', ex('つくえ', 'un escritorio')),
          K('て', 'te', 'て es te', ex('て', 'una mano')),
          K('と', 'to', 'と es to', ex('とけい', 'un reloj')),
          K('な', 'na', 'な es na', ex('なつ', 'verano')),
          K('に', 'ni', 'に es ni', ex('にく', 'carne')),
          K('ぬ', 'nu', 'ぬ es nu', ex('いぬ', 'un perro')),
          K('ね', 'ne', 'ね es ne', ex('ねこ', 'un gato')),
          K('の', 'no', 'の es no', ex('のむ', 'beber')),
        ],
      },
      {
        key: 'hm', title: 'Hiragana 4 · H y M',
        items: [
          K('は', 'ha', 'は es ha, con una jota muy suave, solo aire. Cuando marca el tema de la frase se dice wa: わたしは, watashi wa', ex('はし', 'palillos; un puente'), { name: 'はな', rom: 'hana' }), // se dice en una palabra: は solo es la partícula wa
          K('ひ', 'hi', 'ひ es hi, con una jota suave, casi como en gigante pero más ligera', ex('ひと', 'una persona')),
          K('ふ', 'fu', 'ふ es fu, pero soplando suave con los dos labios, como para enfriar la sopa: los dientes no tocan el labio', ex('ふね', 'un barco')),
          K('へ', 'he', 'へ es he, con jota suave. Cuando quiere decir a o hacia, se dice e', ex('へび', 'una serpiente'), { name: 'へや', rom: 'heya' }), // se dice en una palabra: へ solo es la partícula e
          K('ほ', 'ho', 'ほ es ho, con jota suave', ex('ほし', 'una estrella')),
          K('ま', 'ma', 'ま es ma', ex('まど', 'una ventana')),
          K('み', 'mi', 'み es mi', ex('みみ', 'una oreja')),
          K('む', 'mu', 'む es mu', ex('むし', 'un insecto')),
          K('め', 'me', 'め es me', ex('め', 'un ojo')),
          K('も', 'mo', 'も es mo', ex('もも', 'un durazno')),
        ],
      },
      {
        key: 'yrw', title: 'Hiragana 5 · Y, R, W y ん',
        items: [
          K('や', 'ya', 'や es ya', ex('やま', 'una montaña')),
          K('ゆ', 'yu', 'ゆ es yu, con la y suave, como iu', ex('ゆき', 'nieve')),
          K('よ', 'yo', 'よ es yo', ex('よる', 'noche')),
          K('ら', 'ra', 'ら es ra. La r japonesa es siempre la de cara, un toque rápido de la lengua, nunca la de carro, aunque empiece la palabra', ex('そら', 'el cielo')),
          K('り', 'ri', 'り es ri, con el mismo toque rápido', ex('りんご', 'una manzana')),
          K('る', 'ru', 'る es ru', ex('くるま', 'un coche')),
          K('れ', 're', 'れ es re', ex('これ', 'esto')),
          K('ろ', 'ro', 'ろ es ro', ex('いろ', 'un color')),
          K('わ', 'wa', 'わ es wa, como ua, con los labios casi sin redondear', ex('わたし', 'I')),
          K('を', 'o', 'を se dice o, como お. Solo se usa para marcar lo que recibe la acción: みずをのむ, beber agua', ex('みずを', 'agua (lo que bebes)')),
          K('ん', 'n', 'ん es n, y es un pulso por sí sola. Antes de b, p y m se dice m', ex('ほん', 'un libro')),
        ],
      },
      {
        key: 'voiced', title: 'Hiragana 6 · Dos rayitas y un círculo: g z d b p',
        items: [
          D('が', 'ga', 'dos rayitas hacen sonoro el sonido: か ka se vuelve が ga', ex('がっこう', 'una escuela')),
          D('ぎ', 'gi', 'ぎ es gi, como gui en guitarra', ex('ぎんこう', 'un banco')),
          D('ぐ', 'gu', 'ぐ es gu', ex('かぐ', 'muebles')),
          D('げ', 'ge', 'げ es ge, como gue en guerra', ex('げんき', 'bien, animado')),
          D('ご', 'go', 'ご es go', ex('ごはん', 'arroz; una comida')),
          D('ざ', 'za', 'さ sa con dos rayitas es ざ za, con una s que zumba, como una abeja', ex('ざっし', 'una revista')),
          D('じ', 'ji', 'じ es ji, como la y fuerte de yo en México, o como en jeans', ex('じかん', 'hora, tiempo')),
          D('ず', 'zu', 'ず es zu, con la s que zumba', ex('みず', 'agua')),
          D('ぜ', 'ze', 'ぜ es ze, con la s que zumba', ex('かぜ', 'viento; una gripe')),
          D('ぞ', 'zo', 'ぞ es zo, con la s que zumba', ex('ぞう', 'un elefante')),
          D('だ', 'da', 'た ta con dos rayitas es だ da', ex('だいがく', 'una universidad')),
          D('で', 'de', 'で es de', ex('でんわ', 'un teléfono')),
          D('ど', 'do', 'ど es do', ex('まど', 'una ventana')),
          D('ば', 'ba', 'は ha con dos rayitas es ば ba', ex('ばしょ', 'un lugar')),
          D('び', 'bi', 'び es bi', ex('びょういん', 'un hospital')),
          D('ぶ', 'bu', 'ぶ es bu', ex('しんぶん', 'un periódico')),
          D('べ', 'be', 'べ es be', ex('たべる', 'comer')),
          D('ぼ', 'bo', 'ぼ es bo', ex('ぼうし', 'un sombrero')),
          D('ぱ', 'pa', 'un circulito en は ha hace ぱ pa', ex('かんぱい', '¡salud! (al brindar)')),
          D('ぴ', 'pi', 'ぴ es pi', ex('えんぴつ', 'un lápiz')),
          D('ぷ', 'pu', 'ぷ es pu', ex('てんぷら', 'tempura')),
          D('ぺ', 'pe', 'ぺ es pe', ex('ぺらぺら', 'con fluidez')),
          D('ぽ', 'po', 'ぽ es po', ex('さんぽ', 'un paseo')),
        ],
      },
      {
        key: 'combo', title: 'Hiragana 7 · Parejas: kya, sha, cho …',
        items: [
          C('きゃ', 'kya', 'una ゃ, ゅ o ょ pequeña después de un kana con i los junta en un solo pulso: き ki + ゃ ya es きゃ kya, no ki-ya', ex('おきゃく', 'un cliente, un invitado')),
          C('きょ', 'kyo', 'きょ es kyo, un solo pulso: きょう, hoy, es kyō, dos pulsos. きよう, ki-yō, son tres, y es otra palabra', ex('きょう', 'hoy')),
          C('しゃ', 'sha', 'しゃ es sha, con el sonido de shh', ex('しゃしん', 'una foto')),
          C('しゅ', 'shu', 'しゅ es shu', ex('しゅくだい', 'la tarea')),
          C('しょ', 'sho', 'しょ es sho', ex('としょかん', 'una biblioteca')),
          C('ちゃ', 'cha', 'ちゃ es cha', ex('おちゃ', 'té')),
          C('ちゅ', 'chu', 'ちゅ es chu', ex('ちゅうごく', 'China')),
          C('ちょ', 'cho', 'ちょ es cho', ex('ちょっと', 'un poco')),
          C('にゅ', 'nyu', 'にゅ es nyu, casi ñu', ex('ぎゅうにゅう', 'leche')),
          C('ひゃ', 'hya', 'ひゃ es hya, con jota suave', ex('ひゃく', 'cien')),
          C('りょ', 'ryo', 'りょ es ryo, con la r de cara', ex('りょこう', 'un viaje')),
          C('じゃ', 'ja', 'じゃ es ja, como ya con la y fuerte', ex('じゃあね', '¡nos vemos!')),
          C('じゅ', 'ju', 'じゅ es ju, como yu con la y fuerte', ex('じゅぎょう', 'una clase')),
          C('じょ', 'jo', 'じょ es jo, como yo con la y fuerte', ex('じょうず', 'bueno para algo')),
          C('びょ', 'byo', 'びょ es byo, un solo pulso: びょういん byōin es un hospital. びよういん, bi-yō-in, es un salón de belleza', ex('びょうき', 'enfermo, enfermedad')),
        ],
      },
      {
        key: 'special', title: 'Hiragana 8 · っ pequeña y vocales largas',
        items: [
          S('special', 'っ', 'un silencio', 'una っ pequeña es un pulso de silencio: detente un pulso y luego di el sonido que sigue con fuerza. きって es ki, silencio, te. En romaji se escribe con la letra que sigue doble', ex('きって', 'un timbre postal'), { name: 'きって' }),
          S('special', 'ー', 'larga', 'en katakana, una raya ー hace la vocal de antes el doble de larga. En hiragana se escribe otra vez la vocal: おかあさん, o-ka-a-sa-n, cinco pulsos', ex('コーヒー', 'café'), { name: 'コーヒー' }),
        ],
      },
      {
        key: 'kata1', title: 'Katakana 1 · ア a ト',
        items: [
          A('ア', 'a', 'ア es a, el katakana de あ. El katakana escribe palabras de otros idiomas, y nombres', ex('アメリカ', 'Estados Unidos')),
          A('イ', 'i', 'イ es i', ex('イギリス', 'Inglaterra, el Reino Unido')),
          A('ウ', 'u', 'ウ es u', ex('ウイルス', 'un virus')),
          A('エ', 'e', 'エ es e', ex('エレベーター', 'un elevador')),
          A('オ', 'o', 'オ es o', ex('オレンジ', 'una naranja')),
          A('カ', 'ka', 'カ es ka', ex('カメラ', 'una cámara')),
          A('キ', 'ki', 'キ es ki', ex('キロ', 'un kilo')),
          A('ク', 'ku', 'ク es ku', ex('クラス', 'una clase')),
          A('ケ', 'ke', 'ケ es ke', ex('ケーキ', 'un pastel')),
          A('コ', 'ko', 'コ es ko', ex('コーヒー', 'café')),
          A('サ', 'sa', 'サ es sa', ex('サラダ', 'una ensalada')),
          A('シ', 'shi', 'シ es shi. Se parece a ツ tsu: las rayitas de シ están acostadas, una sobre otra, y la larga sube', ex('シャツ', 'una camisa')),
          A('ス', 'su', 'ス es su', ex('スープ', 'una sopa')),
          A('セ', 'se', 'セ es se', ex('セーター', 'un suéter')),
          A('ソ', 'so', 'ソ es so. Se parece a ン n, pero la raya larga baja desde arriba', ex('ソース', 'una salsa')),
          A('タ', 'ta', 'タ es ta', ex('タクシー', 'un taxi')),
          A('チ', 'chi', 'チ es chi', ex('チーズ', 'queso')),
          A('ツ', 'tsu', 'ツ es tsu: sus rayitas están paradas, una junto a otra, y la larga baja', ex('ツアー', 'un tour')),
          A('テ', 'te', 'テ es te', ex('テレビ', 'una televisión')),
          A('ト', 'to', 'ト es to', ex('トイレ', 'un baño')),
        ],
      },
      {
        key: 'kata2', title: 'Katakana 2 · ナ a ン',
        items: [
          A('ナ', 'na', 'ナ es na', ex('バナナ', 'un plátano')),
          A('ニ', 'ni', 'ニ es ni', ex('テニス', 'tenis')),
          A('ヌ', 'nu', 'ヌ es nu', ex('ヌードル', 'fideos')),
          A('ネ', 'ne', 'ネ es ne', ex('ネクタイ', 'una corbata')),
          A('ノ', 'no', 'ノ es no', ex('ノート', 'un cuaderno')),
          A('ハ', 'ha', 'ハ es ha, con jota suave', ex('ハンバーガー', 'una hamburguesa')),
          A('ヒ', 'hi', 'ヒ es hi, con jota suave', ex('コーヒー', 'café')),
          A('フ', 'fu', 'フ es fu, soplando suave con los labios', ex('フランス', 'Francia')),
          A('ヘ', 'he', 'ヘ es he, con la misma forma que en hiragana, へ', ex('ヘリコプター', 'un helicóptero')),
          A('ホ', 'ho', 'ホ es ho, con jota suave', ex('ホテル', 'un hotel')),
          A('マ', 'ma', 'マ es ma', ex('マスク', 'un cubrebocas, una máscara')),
          A('ミ', 'mi', 'ミ es mi', ex('ミルク', 'leche')),
          A('ム', 'mu', 'ム es mu', ex('ゲーム', 'un juego')),
          A('メ', 'me', 'メ es me', ex('メール', 'un correo electrónico')),
          A('モ', 'mo', 'モ es mo', ex('メモ', 'una nota')),
          A('ヤ', 'ya', 'ヤ es ya', ex('タイヤ', 'una llanta')),
          A('ユ', 'yu', 'ユ es yu', ex('ユーモア', 'humor')),
          A('ヨ', 'yo', 'ヨ es yo', ex('ヨーロッパ', 'Europa')),
          A('ラ', 'ra', 'ラ es ra, con la r de cara', ex('ラジオ', 'una radio')),
          A('リ', 'ri', 'リ es ri', ex('リモコン', 'un control remoto')),
          A('ル', 'ru', 'ル es ru', ex('ホテル', 'un hotel')),
          A('レ', 're', 'レ es re', ex('レストラン', 'un restaurante')),
          A('ロ', 'ro', 'ロ es ro', ex('ロボット', 'un robot')),
          A('ワ', 'wa', 'ワ es wa', ex('ワイン', 'vino')),
          A('ン', 'n', 'ン es n. Su raya larga sube desde abajo; la de ソ so baja', ex('パン', 'pan')),
        ],
      },
    ],
  };

  // El romaji de los kana y de los ejemplos sale de app/romaji.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
