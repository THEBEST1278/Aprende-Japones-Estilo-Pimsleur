// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya conoce. Un grupo por unidad, que se abre cuando se aprendieron sus palabras. Las frases
// de un grupo se parecen a propósito: las respuestas falsas de una son los significados de las otras.
//   [japonés, significado]   (el romaji sale de app/romaji.js, al final de este archivo)
// node tools/check_course.js también las revisa.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['こんばんは。お元気ですか？', 'Buenas noches. ¿Cómo está?'], ['はい、元気です。ありがとうございます。', 'Sí, estoy bien. Gracias.'], ['おはよう！', '¡Buenos días! (con confianza)'], ['ありがとう、また明日！', 'Gracias, ¡hasta mañana!']),
  S('getting-by', ['すみません、知りません。', 'Perdón, no lo sé.'], ['英語が分かりません。', 'No entiendo inglés.'], ['日本語を話せますか？', '¿Habla japonés?'], ['もう一度、ゆっくりお願いします。', 'Otra vez, despacio, por favor.']),
  S('numbers', ['二十歳です。', 'Tengo veinte años.'], ['三つください。', 'Tres, por favor.'], ['百二十', 'Ciento veinte.'], ['五つありますか？', '¿Hay cinco?']),
  S('money', ['三百円です。', 'Son trescientos yenes.'], ['これは安いですね。', 'Este es barato, ¿verdad?'], ['現金がありません。', 'No tengo efectivo.'], ['二千円？高いですね！', '¿Dos mil yenes? ¡Qué caro!']),
  S('want-have-can', ['お茶は要りません。', 'No necesito té.'], ['水はありますか？', '¿Hay agua?'], ['水を飲みたいです。', 'Quiero beber agua.'], ['日本に行きたいです。', 'Quiero ir a Japón.']),
  S('question-words', ['どこに行きますか？', '¿A dónde va?'], ['これは誰ですか？', '¿Quién es esta persona?'], ['どうして日本語を勉強しますか？', '¿Por qué estudia japonés?'], ['どれがいいですか？', '¿Cuál está bien?']),
  S('cafe', ['お茶を二つください。', 'Dos tés, por favor.'], ['このコーヒーはおいしいです。', 'Este café está delicioso.'], ['アイスでお願いします。', 'Helado, por favor.'], ['三人です。', 'Somos tres personas.']),
  S('food', ['魚が好きです。', 'Me gusta el pescado.'], ['肉は食べません。', 'No como carne.'], ['このラーメンはおいしいです！', '¡Este ramen está delicioso!'], ['野菜をください。', 'Verduras, por favor.']),
  S('market', ['りんごを五つください。', 'Cinco manzanas, por favor.'], ['パンはありますか？', '¿Hay pan?'], ['もっと小さいのはありますか？', '¿Tiene uno más pequeño?'], ['これを二つ買います。', 'Voy a comprar dos de estos.']),
  S('directions', ['ホテルはどこですか？', '¿Dónde está el hotel?'], ['左に曲がって、まっすぐ行ってください。', 'Doble a la izquierda y siga derecho.'], ['遠いですか？', '¿Está lejos?'], ['銀行はあそこです。', 'El banco está allá.']),
  S('transport', ['バスで行きます。', 'Voy en autobús.'], ['明日、大阪に行きます。', 'Mañana voy a Osaka.'], ['切符を二枚お願いします。', 'Dos boletos, por favor.'], ['次の駅で降ります。', 'Me bajo en la próxima estación.']),
  S('airport', ['仕事で来ました。', 'Vine por trabajo.'], ['二週間です。', 'Son dos semanas.'], ['スペインから来ました。', 'Vengo de España.'], ['出口はあそこです。', 'La salida está allá.']),
  S('hotel', ['朝ご飯は何時からですか？', '¿Desde qué hora es el desayuno?'], ['部屋の鍵がありません。', 'No tengo la llave de la habitación.'], ['タオルをお願いします。', 'Una toalla, por favor.'], ['荷物はどこですか？', '¿Dónde está mi equipaje?']),
  S('about-you', ['京都に住んでいます。', 'Vivo en Kioto.'], ['私は学生です。', 'Soy estudiante.'], ['日本人ですか？', '¿Es usted {>japonés|japonesa}?'], ['英語を勉強しています。', 'Estoy aprendiendo inglés.']),
  S('family', ['兄が二人います。', 'Tengo dos hermanos mayores.'], ['妹は学生です。', 'Mi hermana menor es estudiante.'], ['お父さんは先生ですか？', '¿Su papá es maestro?'], ['子供はいません。', 'No tengo hijos.']),
  S('free-time', ['映画が好きですか？', '¿Le gustan las películas?'], ['サッカーはあまり好きじゃないです。', 'No me gusta mucho el futbol.'], ['一緒に飲みに行きましょう。', 'Vamos juntos a tomar algo.'], ['週末は忙しいです。', 'El fin de semana estoy {ocupado|ocupada}.']),
  S('days', ['明日は土曜日です。', 'Mañana es sábado.'], ['毎日お茶を飲みます。', 'Bebo té todos los días.'], ['来週、京都に行きます。', 'La próxima semana voy a Kioto.'], ['昨日は日曜日でした。', 'Ayer fue domingo.']),
  S('telling-time', ['八時に会いましょう。', 'Nos vemos a las ocho.'], ['今、九時半です。', 'Ahora son las nueve y media.'], ['午後二時です。', 'Son las dos de la tarde.'], ['何時に行きますか？', '¿A qué hora va?']),
  S('weather', ['今日は寒いですね。', 'Hoy hace frío, ¿verdad?'], ['明日は雪ですか？', '¿Mañana va a nevar?'], ['春が好きです。', 'Me gusta la primavera.'], ['傘がありますか？', '¿Tiene paraguas?']),
  S('feelings', ['昨日は楽しかったです。', 'Ayer fue divertido.'], ['ちょっと眠いです。', 'Tengo un poco de sueño.'], ['とても悲しいです。', 'Estoy muy triste.'], ['おなかがすきましたか？', '¿Tiene hambre?']),
  S('health', ['頭が少し痛いです。', 'Me duele un poco la cabeza.'], ['病院はどこですか？', '¿Dónde está el hospital?'], ['薬をください。', 'Medicina, por favor.'], ['熱がありますか？', '¿Tiene fiebre?']),
  S('phone', ['田中さんはいますか？', '¿Está Tanaka?'], ['後でメッセージを送ります。', 'Más tarde le mando un mensaje.'], ['電話番号を教えてください。', 'Deme su número de teléfono, por favor.'], ['また後でかけます。今、忙しいです。', 'Vuelvo a llamar más tarde. Ahora estoy {ocupado|ocupada}.']),
  S('city', ['公園はどこですか？', '¿Dónde está el parque?'], ['この近くに銀行はありますか？', '¿Hay un banco por aquí?'], ['あの神社はきれいですね。', 'Ese santuario es bonito, ¿verdad?'], ['駅は混んでいます。', 'La estación está llena de gente.']),
  S('faith', ['毎日祈ります。', 'Oro todos los días.'], ['聖書を読みます。', 'Leo la Biblia.'], ['神様は私を愛しています。', 'Dios me ama.'], ['教会はどこですか？', '¿Dónde está la iglesia?']),
  S('reactions', ['本当にすごいですね！', '¡De verdad, qué increíble!'], ['そうですか。面白いですね。', '¿Ah, sí? Qué interesante.'], ['もちろん、いいですよ。', 'Por supuesto, está bien.'], ['たぶん、そう思います。', 'Tal vez. Creo que sí.']),
  S('home', ['きれいな部屋ですね。', 'Qué bonito cuarto, ¿verdad?'], ['お風呂はどこですか？', '¿Dónde está la bañera?'], ['台所はあそこです。', 'La cocina está allá.'], ['行ってきます。また明日！', '¡Ya me voy! ¡Hasta mañana!']),
  S('problems', ['携帯がありません！', '¡No está mi celular!'], ['警察はどこですか？', '¿Dónde está la policía?'], ['気をつけてください。', 'Tenga cuidado, por favor.'], ['すみません、間違えました。', 'Perdón, me equivoqué.']),
  S('opinions', ['日本語は難しいと思います。', 'Creo que el japonés es difícil.'], ['これが一番いいと思います。', 'Creo que este es el mejor.'], ['私もそう思います。', 'Yo también lo creo.'], ['簡単じゃないです。', 'No es fácil.']),
  S('work', ['明日は会議があります。', 'Mañana hay una junta.'], ['今日は残業します。', 'Hoy trabajo horas extra.'], ['会社は東京です。', 'La empresa está en Tokio.'], ['上司は優しいです。', 'Mi jefe es amable.']),
  S('describing', ['この部屋は大きいですね。', 'Este cuarto es grande, ¿verdad?'], ['新しい車です。', 'Es un coche nuevo.'], ['あまり高くないです。', 'No es muy caro.'], ['とても静かです。', 'Es muy tranquilo.']),
  S('past', ['昨日、映画を見ました。', 'Ayer vi una película.'], ['ラーメンを食べました。', 'Comí ramen.'], ['どこに行きましたか？', '¿A dónde fue?'], ['何も買いませんでした。', 'No compré nada.']),
  S('future', ['来年、日本に行くつもりです。', 'El próximo año pienso ir a Japón.'], ['明日は何もしません。', 'Mañana no voy a hacer nada.'], ['いつか富士山に登りたいです。', 'Algún día quiero subir el monte Fuji.'], ['今年の夏は忙しいです。', 'Este verano estoy {ocupado|ocupada}.']),
  S('doing-now', ['今、テレビを見ています。', 'Ahora estoy viendo la tele.'], ['駅で待っています。', 'Estoy esperando en la estación.'], ['友達と話しています。', 'Estoy hablando con un amigo.'], ['雨が降っていますか？', '¿Está lloviendo?']),
  S('comparing', ['東京は京都より大きいです。', 'Tokio es más grande que Kioto.'], ['すしが一番好きです。', 'El sushi es lo que más me gusta.'], ['コーヒーのほうがいいです。', 'Prefiero el café.'], ['日本語はスペイン語より難しいです。', 'El japonés es más difícil que el español.']),
  S('connectors', ['お茶とコーヒーをください。', 'Té y café, por favor.'], ['私も行きます。', 'Yo también voy.'], ['高いですが、いいです。', 'Es caro, pero bueno.'], ['疲れたので、寝ます。', 'Estoy {cansado|cansada}, así que me voy a dormir.']),
  S('story', ['去年、京都に行きました。', 'El año pasado fui a Kioto.'], ['山に登りました。', 'Subí una montaña.'], ['それから、すしを食べました。', 'Luego comí sushi.'], ['友達ができました。', 'Hice un amigo.']),
];

// El romaji sale de app/romaji.js (app/lang.js: romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
