// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [japonés, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["営業中", null, "Abierto"],
    ["今日は休みです", null, "Cerrado hoy"],
    ["出口", null, "Salida"],
    ["トイレ", null, "Baño"],
    ["薬局", null, "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Emma se presenta", kind: "Una presentación", lines: [
    ["こんにちは！私の名前はエマです。", null, "¡Hola! Me llamo Emma."],
    ["東京に住んでいます。", null, "Vivo en Tokio."],
    ["三十歳です。教師です。", null, "Tengo treinta años y soy maestra."],
    ["結婚しています。子供が二人います。", null, "Estoy casada y tengo dos hijos."],
    ["音楽が好きです。", null, "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Emma?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["こんにちは！遅れてすみません。", null, "¡Hola! Perdón, voy tarde."],
    ["雨がたくさん降っています。", null, "Está lloviendo mucho."],
    ["今、バスです。", null, "Estoy en el autobús."],
    ["十分後にカフェに着きます。", null, "Llego al café en diez minutos."],
    ["とてもおなかがすきました！また後で！", null, "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["市場に行ってください。", null, "Por favor, ve al mercado."],
    ["パンと牛乳と卵をください。", null, "Necesitamos pan, leche y huevos."],
    ["それから、トマトを一キロ。", null, "Y un kilo de tomates."],
    ["魚は買わないでください。高すぎます。", null, "No compres pescado: es demasiado caro."],
    ["ありがとうございます！夜、会いましょう。", null, "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Un mensaje desde Kioto", kind: "Un mensaje", lines: [
    ["こんにちは！今、京都にいます。", null, "¡Hola! Ahora estoy en Kioto."],
    ["ここは初めてです。とてもきれいです。", null, "Es mi primera vez aquí, y es muy bonito."],
    ["昨日、美術館に行きました。", null, "Ayer fui al museo."],
    ["食べ物はとてもおいしいです。そして、安いです。", null, "La comida es muy buena y es barata."],
    ["明日は雨です。だから、ホテルにいます。", null, "Mañana va a llover, así que me quedo en el hotel."],
    ["会いたいです！", null, "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["こんにちは！今日は元気ですか？", null, "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["お母さんから聞きました。熱がありますね。", null, "Tu mamá dice que tienes fiebre."],
    ["お茶を飲んで、たくさん寝てください。", null, "Toma té y duerme mucho."],
    ["明日は会社に行かないでください。", null, "No vayas al trabajo mañana."],
    ["毎日祈っています。", null, "Estoy orando por ti."],
    ["お大事に。神様の祝福がありますように。", null, "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["ある日、花さんは市場に行きました。", null, "Un día, Hana fue al mercado."],
    ["突然、「私の財布はどこ？」と言いました。", null, "De repente dijo: «¿Dónde está mi billetera?»."],
    ["とても心配でした。", null, "Estaba muy preocupada."],
    ["男の人が「これはあなたの財布ですか？」と言いました。", null, "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["「はい！ありがとうございます！」と花さんは言いました。", null, "«¡Sí! ¡Gracias!», dijo Hana."],
    ["最後に、花さんはうれしかったです。「神様に感謝します！」", null, "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Hana?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
