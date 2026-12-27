# Aprende japonés de oído

*耳で覚える日本語*

Un curso de **japonés** (el de Tokio) gratis, explicado en español, que se aprende **escuchando y hablando, sin
tener que leer al principio**. Funciona como Pimsleur y Anki juntos. El narrador habla español; las voces
hablan japonés. Los
hispanohablantes empiezan con ventaja: **las cinco vocales del japonés son las del español**. Por eso el curso
dedica el oído a lo que cambia: los pulsos (*obasan*, una tía; *obāsan*, una abuela), el **tono** (*ame*,
alto-bajo, es lluvia; bajo-alto, un dulce), y la escritura, con todos los kana.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Kana.** Hiragana y katakana, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Oye el tono y Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Romaji,** una por palabra, con una raya sobre las vocales largas: ありがとうございます es *arigatō gozaimasu*.
- **Kana:** hiragana y katakana, 8 grupos y 2 grupos, con el sonido comparado con el español.
- **Kana › Tono:** dónde sube y baja la voz en cada palabra, dibujado pulso por pulso (del diccionario UniDic).
- **Escuchar › Oye el tono** y **Sonidos difíciles:** pares como *kite / kitte*, *biru / bīru*, *kyō / kiyō*.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta muestra su lectura, su tono, qué significa y
  de qué kanji está hecha.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (japonés → español, entrena el oído) y *¿Cómo se dice…?* (español → japonés, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Kenji y Yuki ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** dos cantos hechos para el curso, *Sakura, sakura* y el Salmo 23.
- **Familias de palabras:** las que comparten un kanji: 電車, 電話, 電池.

### Las voces

Las voces son las voces neuronales de Microsoft, Keita (aquí Kenji) y Nanami (Yuki), hechas con
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **40 unidades (A1 y A2)**: 502 frases, 36 conversaciones, frases nuevas para escuchar, 4 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del japonés
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          hiragana y katakana, para la pestaña Kana
app/romaji.js           el romaji, las lecturas y el tono (lo hace tools/make_romaji.py)
app/tones.js            la página Tono, y los pares de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        los kanji de cada palabra, y las familias
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
I('want-tea', 'quisiera un té', 'お茶をください。', 'お茶 es té, casi siempre té verde.'),
```

Y luego:

```sh
pip install edge-tts fugashi unidic-lite
python3 tools/make_romaji.py        # el romaji, las lecturas y el tono
node tools/check_course.js          # errores: frases sin romaji, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE).
