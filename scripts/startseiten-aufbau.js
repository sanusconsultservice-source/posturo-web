// Texte des neuen Seitenaufbaus (06.12.2026): Verfügbarkeit unter der Überschrift, sechs
// Funktionskacheln, Satz des Gründers und die nach Themen gruppierten Häufigen Fragen.
//
// Ergänzt scripts/startseiten-texte.js, statt dort dreizehn Blöcke umzuschreiben: Die alten
// Absätze p1–p5 sind durch die Kacheln ersetzt, die acht bisherigen Fragen bleiben dort stehen und
// werden hier nach Themen eingeordnet (FAQ_GRUPPEN), zwei Antworten davon korrigiert (deleteA,
// restoreA). Deutsch steht hier mit, damit die von Hand gepflegten deutschen Seiten (index.html,
// support.html) und die erzeugten Seiten dieselben Inhalte tragen.
//
// Platzhalter wie in startseiten-texte.js, dazu {entries} („Meine Einträge“) und {sheet}
// („Steckbrief“) - beide aus der App, damit die Anleitung die Wörter vom Bildschirm nennt.
//
// Inhaltlich gilt dasselbe wie in der App: kein Medizinprodukt, nichts wird gemessen oder
// bewertet, keine Heilversprechen, keine Normbereiche.

// Reihenfolge der Fragen je Gruppe. Zahlen sind die Stellen in startseiten-texte.js (faq),
// Wörter die neuen Fragen aus diesem Modul.
const FAQ_GRUPPEN = [
  ['kauf', ['cost', 5]],
  // Bedienung (seit 16.12.): die Gesten im 3D-Bild, wie die Karte in der App (gesture-guide.tsx).
  ['bedienung', ['gestures']],
  ['daten', [0, 'update', 1, 2]],
  ['steckbrief', ['values', 'share', 3]],
  ['gesundheit', [4, 'child', 6]],
  ['geraete', ['devices', 7]],
];

// Symbole der Kacheln: schlichte Strichzeichnungen, sprachneutral, in der Akzentfarbe.
const ICONS = {
  modell: '<path d="M12 3v18M7 7h10M8 12h8M9 17h6"/><circle cx="12" cy="3.5" r="1.5"/>',
  fehlhaltung: '<path d="M12 3c-2 4 2 6 0 9s2 5 0 9"/><path d="M6 8h3M15 13h3M6 18h3"/>',
  werte: '<path d="M4 20h16"/><path d="M6 16l4-5 3 3 5-7"/><circle cx="18" cy="7" r="1.4"/>',
  pdf: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9.5 12h5M9.5 15h5M9.5 18h3"/>',
  uebung: '<circle cx="12" cy="5" r="2"/><path d="M12 7v6l-3 7M12 13l3 7M7 10h10"/>',
  daten: '<rect x="6" y="10" width="12" height="10" rx="2"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
};
const KACHELN = ['modell', 'fehlhaltung', 'werte', 'pdf', 'uebung', 'daten'];

const T = {
  de: {
    langLabel: 'Sprache',
    avail: 'Für iPhone und iPad · demnächst im App Store',
    featTitle: 'Was Posturo kann',
    feats: [
      ['3D-Modell', 'Skelett, Muskulatur und Wirbelsäule drehen, heranzoomen und einzelne Teile antippen.'],
      ['Fehlhaltungen verstehen', 'Acht Fehlhaltungen von Skoliose bis O-Beine – mit Erklärung, möglichen Ursachen und beteiligten Muskeln.'],
      ['Eigene Werte festhalten', 'Werte aus deinem Befund am Skelett einstellen und als Eintrag mit Datum speichern.'],
      ['Steckbrief als PDF', 'Deine Angaben übersichtlich auf einem Blatt – zum Weitergeben an Physiotherapie oder Arztpraxis.'],
      ['Übungen', 'Als Animation am Modell, dazu eigene Übungen aus der Physiotherapie und ein Plan mit Erinnerungen.'],
      ['Daten bleiben bei dir', 'Kein Konto, kein Server, kein Tracking. Alles bleibt auf deinem Gerät.'],
    ],
    founderQuote: 'Ich möchte Fachwissen über Körperhaltung in den Alltag bringen: verständlich machen, wo Einschränkungen liegen und welche Möglichkeiten es gibt, sie anzugehen – gemeinsam mit Ärztin, Arzt oder Physiotherapie.',
    groups: { kauf: 'Kauf und Preis', bedienung: 'Bedienung', daten: 'Daten und Sicherung', steckbrief: 'Einträge und Steckbrief', gesundheit: 'Gesundheit und Inhalte', geraete: 'Geräte und Sprachen' },
    cost: ['Was kostet Posturo?', 'Der Download ist kostenlos. Ohne Kauf kannst du das 3D-Modell, alle Fehlhaltungen, die Wirbelsäule im Detail und je Bereich die ersten Übungen nutzen. Die Vollversion ist ein einmaliger Kauf ohne Abo. Sie schaltet eigene Einträge, den Vergleich, den Steckbrief als PDF, alle und eigene Übungen, den Übungsplan und mehrere Personen frei. Sie kostet 9,99 €. In Ländern mit anderer Währung rechnet der App Store den Preis um und zeigt ihn dir vor dem Kauf an.'],
    update: ['Gehen meine Daten bei einem Update verloren?', 'Nein. Ein Update aus dem App Store ersetzt nur die App selbst; Einträge, Personen, Übungen und die Vollversion bleiben erhalten. Ändert sich mit einem Update die Art der Speicherung, übernimmt die App deine Daten beim ersten Start von selbst.'],
    values: ['Kann ich Werte aus meinem Befund eintragen?', 'Ja. Am Skelett stellst du ein, was dir bekannt ist – etwa den Cobb-Winkel einer Skoliose, die Winkel von Brustkyphose und Lendenlordose, einen Beckenschiefstand oder eine Beinlängendifferenz, auf Wunsch mit der Angabe, ob sie anatomisch oder funktionell ist. Gespeichert wird das als Eintrag mit Datum. Die App misst und bewertet nichts.'],
    share: ['Wie gebe ich meine Angaben an Physiotherapie oder Arztpraxis weiter?', 'Unter {entries} öffnest du einen Eintrag und erstellst daraus den {sheet} als PDF, den du teilen oder ausdrucken kannst. Er enthält nur, was du selbst eingetragen hast – er ist kein Befund, sondern eine Grundlage für das Gespräch.'],
    child: ['Kann ich die App für mein Kind nutzen?', 'Ja. In einer App lassen sich mehrere Personen anlegen, jede mit eigenen Einträgen. Die Verantwortung für die Nutzung liegt bei den Eltern. Übungen sollten Kinder und Jugendliche nur nach Rücksprache mit Arztpraxis oder Physiotherapie machen.'],
    devices: ['Auf welchen Geräten läuft Posturo?', 'Auf iPhone und iPad ab iOS 15. Eine Android-Version ist in Vorbereitung. Die App braucht keine Internetverbindung; nur Kauf und Wiederherstellung laufen über den Store.'],
    gestures: ['Wie bediene ich das 3D-Modell?', 'Mit einem Finger wischen dreht das Modell. Mit zwei Fingern zoomst du heran oder weg und verschiebst den Ausschnitt. Doppeltippen fliegt nah an die Stelle heran, ein zweiter Doppeltipp wieder zurück. Einmal tippen wählt einen Knochen, einen Muskel oder ein anderes Teil aus. Beim ersten Öffnen zeigt die App diese Gesten kurz an, danach jederzeit über das „?“ oben rechts im Bild.'],
    deleteA: 'Sie werden mit der App vom Gerät entfernt. Zurückholen kannst du sie nur aus einer Sicherungsdatei ({settings} › {backup}) oder aus einem Backup des ganzen Geräts, etwa über iCloud. Lege deshalb vor dem Löschen eine Sicherung an.',
    restoreA: 'Öffne {settings} (Zahnrad) und tippe auf {restore}. Der Kauf ist an die Apple-ID gebunden, mit der du gekauft hast, auf Android an dein Google-Konto.',
  },
  en: {
    langLabel: 'Language',
    avail: 'For iPhone and iPad · coming soon to the App Store',
    featTitle: 'What Posturo does',
    feats: [
      ['3D model', 'Turn, zoom and tap the skeleton, muscles and spine to explore individual parts.'],
      ['Understand postural conditions', 'Eight conditions from scoliosis to bow legs – with an explanation, possible causes and the muscles involved.'],
      ['Record your own values', 'Set values from your medical report on the skeleton and save them as a dated entry.'],
      ['Summary as a PDF', 'Your information clearly laid out on one page – to hand to your physiotherapist or doctor.'],
      ['Exercises', 'Animated on the model, plus your own exercises from physiotherapy and a plan with reminders.'],
      ['Your data stays with you', 'No account, no server, no tracking. Everything stays on your device.'],
    ],
    founderQuote: 'I want to bring expert knowledge about posture into everyday life: to make it clear where limitations lie and what options there are to address them – together with your doctor or physiotherapist.',
    groups: { kauf: 'Purchase and price', bedienung: 'Using the app', daten: 'Data and backup', steckbrief: 'Entries and summary', gesundheit: 'Health and content', geraete: 'Devices and languages' },
    cost: ['How much does Posturo cost?', 'The download is free. Without a purchase you can use the 3D model, all postural conditions, the detailed spine and the first exercises in each area. The full version is a one-time purchase with no subscription. It unlocks your own entries, comparison, the summary as a PDF, all exercises and your own, the exercise plan and several people. It costs €9.99. In countries with another currency the App Store converts the price and shows it to you before you buy.'],
    update: ['Will I lose my data when the app updates?', 'No. An update from the App Store only replaces the app itself; entries, people, exercises and the full version are kept. If an update changes how data is stored, the app moves your data over by itself on first launch.'],
    values: ['Can I enter values from my medical report?', 'Yes. On the skeleton you set what you know – for example the Cobb angle of a scoliosis, the angles of thoracic kyphosis and lumbar lordosis, a pelvic obliquity or a leg length difference, optionally stating whether it is anatomical or functional. It is saved as an entry with a date. The app does not measure or assess anything.'],
    share: ['How do I share my information with my physiotherapist or doctor?', 'In {entries}, open an entry and create the {sheet} as a PDF, which you can share or print. It contains only what you entered yourself – it is not a medical finding but a basis for the conversation.'],
    child: ['Can I use the app for my child?', 'Yes. Several people can be set up in one app, each with their own entries. Parents are responsible for how it is used. Children and teenagers should only do exercises after talking to a doctor or physiotherapist.'],
    devices: ['Which devices does Posturo run on?', 'On iPhone and iPad with iOS 15 or later. An Android version is in preparation. The app needs no internet connection; only purchasing and restoring go through the store.'],
    gestures: ['How do I use the 3D model?', 'Swipe with one finger to rotate the model. Use two fingers to zoom in or out and to move the view. Double-tap to zoom in close on a spot; double-tap again to zoom back out. A single tap selects a bone, a muscle or another part. The app shows these gestures briefly the first time you open a 3D view, and any time after via the “?” at the top right of the view.'],
    deleteA: 'It is removed from the device together with the app. You can only get it back from a backup file ({settings} › {backup}) or from a backup of the whole device, for example via iCloud. So make a backup before deleting the app.',
    restoreA: 'Open {settings} (gear icon) and tap {restore}. The purchase is linked to the Apple ID you bought it with, on Android to your Google account.',
  },
  es: {
    langLabel: 'Idioma',
    avail: 'Para iPhone y iPad · próximamente en el App Store',
    featTitle: 'Qué hace Posturo',
    feats: [
      ['Modelo 3D', 'Gira, amplía y toca el esqueleto, los músculos y la columna para explorar cada parte.'],
      ['Entender las alteraciones posturales', 'Ocho alteraciones, de la escoliosis a las piernas arqueadas, con explicación, posibles causas y músculos implicados.'],
      ['Anotar tus propios valores', 'Ajusta en el esqueleto los valores de tu informe y guárdalos como registro con fecha.'],
      ['Ficha en PDF', 'Tus datos ordenados en una página, para entregarlos a tu fisioterapeuta o médico.'],
      ['Ejercicios', 'Animados en el modelo, además de tus propios ejercicios de fisioterapia y un plan con recordatorios.'],
      ['Tus datos se quedan contigo', 'Sin cuenta, sin servidor, sin rastreo. Todo se queda en tu dispositivo.'],
    ],
    founderQuote: 'Quiero llevar el conocimiento especializado sobre la postura a la vida diaria: hacer comprensible dónde están las limitaciones y qué posibilidades hay de abordarlas, junto con el médico o el fisioterapeuta.',
    groups: { kauf: 'Compra y precio', bedienung: 'Uso', daten: 'Datos y copia de seguridad', steckbrief: 'Registros y ficha', gesundheit: 'Salud y contenidos', geraete: 'Dispositivos e idiomas' },
    cost: ['¿Cuánto cuesta Posturo?', 'La descarga es gratuita. Sin compra puedes usar el modelo 3D, todas las alteraciones posturales, la columna en detalle y los primeros ejercicios de cada área. La versión completa es una compra única sin suscripción. Desbloquea tus propios registros, la comparación, la ficha en PDF, todos los ejercicios y los tuyos, el plan de ejercicios y varias personas. Cuesta 9,99 €. En países con otra moneda, el App Store convierte el precio y te lo muestra antes de comprar.'],
    update: ['¿Pierdo mis datos al actualizar la app?', 'No. Una actualización del App Store solo sustituye la app; los registros, las personas, los ejercicios y la versión completa se conservan. Si una actualización cambia la forma de guardar los datos, la app los traslada por sí sola al primer inicio.'],
    values: ['¿Puedo introducir valores de mi informe médico?', 'Sí. En el esqueleto ajustas lo que conoces, por ejemplo el ángulo de Cobb de una escoliosis, los ángulos de la cifosis dorsal y la lordosis lumbar, una oblicuidad pélvica o una diferencia de longitud de las piernas, indicando si quieres si es anatómica o funcional. Se guarda como registro con fecha. La app no mide ni valora nada.'],
    share: ['¿Cómo comparto mis datos con mi fisioterapeuta o médico?', 'En {entries} abres un registro y creas la {sheet} en PDF, que puedes compartir o imprimir. Solo contiene lo que tú misma o tú mismo has introducido: no es un diagnóstico, sino una base para la conversación.'],
    child: ['¿Puedo usar la app para mi hijo o hija?', 'Sí. En una misma app se pueden crear varias personas, cada una con sus propios registros. La responsabilidad del uso corresponde a los padres. Niños y adolescentes solo deberían hacer los ejercicios tras consultarlo con su médico o fisioterapeuta.'],
    devices: ['¿En qué dispositivos funciona Posturo?', 'En iPhone y iPad con iOS 15 o posterior. Hay una versión para Android en preparación. La app no necesita conexión a internet; solo la compra y la restauración pasan por la tienda.'],
    gestures: ['¿Cómo se maneja el modelo 3D?', 'Desliza un dedo para girar el modelo. Con dos dedos acercas o alejas la vista y la desplazas. Un doble toque te acerca a ese punto; otro doble toque te aleja de nuevo. Un toque selecciona un hueso, un músculo u otra parte. La primera vez que abres una vista 3D, la app muestra brevemente estos gestos; después, siempre con «?» arriba a la derecha de la vista.'],
    deleteA: 'Se eliminan del dispositivo junto con la app. Solo puedes recuperarlos desde un archivo de copia de seguridad ({settings} › {backup}) o desde una copia del dispositivo completo, por ejemplo en iCloud. Por eso, haz una copia antes de borrar la app.',
    restoreA: 'Abre {settings} (rueda dentada) y toca {restore}. La compra está vinculada al ID de Apple con el que compraste; en Android, a tu cuenta de Google.',
  },
  ru: {
    langLabel: 'Язык',
    avail: 'Для iPhone и iPad · скоро в App Store',
    featTitle: 'Что умеет Posturo',
    feats: [
      ['3D-модель', 'Вращайте и увеличивайте скелет, мышцы и позвоночник, касайтесь отдельных частей.'],
      ['Понять нарушения осанки', 'Восемь нарушений – от сколиоза до О-образных ног – с объяснением, возможными причинами и задействованными мышцами.'],
      ['Записать свои значения', 'Задайте на скелете значения из заключения врача и сохраните их как запись с датой.'],
      ['Сводка в PDF', 'Ваши данные наглядно на одной странице – чтобы передать физиотерапевту или врачу.'],
      ['Упражнения', 'В виде анимации на модели, а также собственные упражнения из физиотерапии и план с напоминаниями.'],
      ['Данные остаются у вас', 'Без аккаунта, без сервера, без отслеживания. Всё хранится на вашем устройстве.'],
    ],
    founderQuote: 'Я хочу перенести профессиональные знания об осанке в повседневную жизнь: сделать понятным, где лежат ограничения и какие есть возможности с ними работать – вместе с врачом или физиотерапевтом.',
    groups: { kauf: 'Покупка и цена', bedienung: 'Управление', daten: 'Данные и резервная копия', steckbrief: 'Записи и сводка', gesundheit: 'Здоровье и содержание', geraete: 'Устройства и языки' },
    cost: ['Сколько стоит Posturo?', 'Загрузка бесплатна. Без покупки доступны 3D-модель, все нарушения осанки, позвоночник в деталях и первые упражнения в каждом разделе. Полная версия – разовая покупка без подписки. Она открывает собственные записи, сравнение, сводку в PDF, все и собственные упражнения, план упражнений и нескольких людей. Она стоит 9,99 €. В странах с другой валютой App Store пересчитывает цену и показывает её вам перед покупкой.'],
    update: ['Пропадут ли мои данные при обновлении?', 'Нет. Обновление из App Store заменяет только само приложение; записи, люди, упражнения и полная версия сохраняются. Если обновление меняет способ хранения, приложение само перенесёт данные при первом запуске.'],
    values: ['Можно ли ввести значения из заключения врача?', 'Да. На скелете вы задаёте то, что вам известно, – например, угол Кобба при сколиозе, углы грудного кифоза и поясничного лордоза, перекос таза или разницу в длине ног, по желанию с указанием, анатомическая она или функциональная. Это сохраняется как запись с датой. Приложение ничего не измеряет и не оценивает.'],
    share: ['Как передать данные физиотерапевту или врачу?', 'В разделе {entries} откройте запись и создайте из неё {sheet} в PDF, который можно отправить или распечатать. В ней только то, что вы ввели сами: это не заключение, а основа для разговора.'],
    child: ['Можно ли использовать приложение для ребёнка?', 'Да. В одном приложении можно завести несколько человек, у каждого свои записи. Ответственность за использование несут родители. Детям и подросткам стоит выполнять упражнения только после консультации с врачом или физиотерапевтом.'],
    devices: ['На каких устройствах работает Posturo?', 'На iPhone и iPad с iOS 15 и новее. Версия для Android готовится. Приложению не нужен интернет; только покупка и восстановление проходят через магазин.'],
    gestures: ['Как управлять 3D-моделью?', 'Проведите одним пальцем, чтобы повернуть модель. Двумя пальцами вы приближаете, отдаляете и сдвигаете изображение. Двойное касание приближает выбранное место, повторное двойное касание возвращает обратно. Одно касание выбирает кость, мышцу или другую часть. При первом открытии 3D-вида приложение коротко показывает эти жесты, а затем — в любой момент по кнопке «?» в правом верхнем углу изображения.'],
    deleteA: 'Они удаляются с устройства вместе с приложением. Вернуть их можно только из файла резервной копии ({settings} › {backup}) или из резервной копии всего устройства, например в iCloud. Поэтому перед удалением сделайте копию.',
    restoreA: 'Откройте {settings} (шестерёнка) и нажмите {restore}. Покупка привязана к Apple ID, с которым вы её совершили, на Android – к аккаунту Google.',
  },
  pt: {
    langLabel: 'Idioma',
    avail: 'Para iPhone e iPad · em breve na App Store',
    featTitle: 'O que o Posturo faz',
    feats: [
      ['Modelo 3D', 'Gire, amplie e toque no esqueleto, nos músculos e na coluna para explorar cada parte.'],
      ['Entender alterações posturais', 'Oito alterações, da escoliose às pernas arqueadas, com explicação, causas possíveis e músculos envolvidos.'],
      ['Registrar seus valores', 'Ajuste no esqueleto os valores do seu laudo e salve-os como registro com data.'],
      ['Resumo em PDF', 'Suas informações organizadas em uma página, para entregar ao fisioterapeuta ou ao médico.'],
      ['Exercícios', 'Animados no modelo, além dos seus próprios exercícios da fisioterapia e um plano com lembretes.'],
      ['Seus dados ficam com você', 'Sem conta, sem servidor, sem rastreamento. Tudo fica no seu dispositivo.'],
    ],
    founderQuote: 'Quero levar o conhecimento especializado sobre postura para o dia a dia: tornar compreensível onde estão as limitações e que possibilidades existem para enfrentá-las, junto com o médico ou o fisioterapeuta.',
    groups: { kauf: 'Compra e preço', bedienung: 'Uso do app', daten: 'Dados e backup', steckbrief: 'Registros e resumo', gesundheit: 'Saúde e conteúdos', geraete: 'Dispositivos e idiomas' },
    cost: ['Quanto custa o Posturo?', 'O download é gratuito. Sem compra, você pode usar o modelo 3D, todas as alterações posturais, a coluna em detalhe e os primeiros exercícios de cada área. A versão completa é uma compra única, sem assinatura. Ela libera seus próprios registros, a comparação, o resumo em PDF, todos os exercícios e os seus, o plano de exercícios e várias pessoas. Ela custa € 9,99. Em países com outra moeda, a App Store converte o preço e mostra o valor antes da compra.'],
    update: ['Perco meus dados ao atualizar o app?', 'Não. Uma atualização da App Store substitui apenas o app; registros, pessoas, exercícios e a versão completa são mantidos. Se uma atualização mudar a forma de armazenamento, o app transfere seus dados sozinho na primeira abertura.'],
    values: ['Posso inserir valores do meu laudo?', 'Sim. No esqueleto você ajusta o que sabe – por exemplo, o ângulo de Cobb de uma escoliose, os ângulos da cifose torácica e da lordose lombar, uma obliquidade pélvica ou uma diferença de comprimento das pernas, indicando, se quiser, se é anatômica ou funcional. Isso é salvo como registro com data. O app não mede nem avalia nada.'],
    share: ['Como compartilho minhas informações com o fisioterapeuta ou o médico?', 'Em {entries}, abra um registro e crie o {sheet} em PDF, que você pode compartilhar ou imprimir. Ele contém apenas o que você mesmo inseriu: não é um laudo, mas uma base para a conversa.'],
    child: ['Posso usar o app para meu filho ou minha filha?', 'Sim. Em um mesmo app é possível cadastrar várias pessoas, cada uma com seus próprios registros. A responsabilidade pelo uso é dos pais. Crianças e adolescentes só devem fazer os exercícios após conversar com o médico ou o fisioterapeuta.'],
    devices: ['Em quais dispositivos o Posturo funciona?', 'No iPhone e no iPad com iOS 15 ou posterior. Uma versão para Android está em preparação. O app não precisa de internet; apenas a compra e a restauração passam pela loja.'],
    gestures: ['Como usar o modelo 3D?', 'Deslize um dedo para girar o modelo. Com dois dedos você amplia, reduz e move a vista. Um toque duplo aproxima daquele ponto; outro toque duplo volta. Um toque seleciona um osso, um músculo ou outra parte. Na primeira vez que você abre uma vista 3D, o app mostra esses gestos rapidamente; depois, sempre pelo “?” no canto superior direito da vista.'],
    deleteA: 'Eles são removidos do dispositivo junto com o app. Só é possível recuperá-los a partir de um arquivo de backup ({settings} › {backup}) ou de um backup do dispositivo inteiro, por exemplo no iCloud. Por isso, faça um backup antes de apagar o app.',
    restoreA: 'Abra {settings} (engrenagem) e toque em {restore}. A compra fica vinculada ao ID Apple usado na compra; no Android, à sua conta Google.',
  },
  pl: {
    langLabel: 'Język',
    avail: 'Na iPhone’a i iPada · wkrótce w App Store',
    featTitle: 'Co potrafi Posturo',
    feats: [
      ['Model 3D', 'Obracaj i przybliżaj szkielet, mięśnie i kręgosłup, dotykaj poszczególnych części.'],
      ['Zrozumieć wady postawy', 'Osiem wad – od skoliozy po nogi szpotawe – z wyjaśnieniem, możliwymi przyczynami i zaangażowanymi mięśniami.'],
      ['Zapisuj własne wartości', 'Ustaw na szkielecie wartości z wyniku badania i zapisz je jako wpis z datą.'],
      ['Podsumowanie w PDF', 'Twoje dane przejrzyście na jednej stronie – do przekazania fizjoterapeucie lub lekarzowi.'],
      ['Ćwiczenia', 'Jako animacja na modelu, do tego własne ćwiczenia z fizjoterapii i plan z przypomnieniami.'],
      ['Dane zostają u ciebie', 'Bez konta, bez serwera, bez śledzenia. Wszystko zostaje na twoim urządzeniu.'],
    ],
    founderQuote: 'Chcę przenieść fachową wiedzę o postawie do codzienności: wyjaśnić, gdzie leżą ograniczenia i jakie są możliwości, by się nimi zająć – razem z lekarzem lub fizjoterapeutą.',
    groups: { kauf: 'Zakup i cena', bedienung: 'Obsługa', daten: 'Dane i kopia zapasowa', steckbrief: 'Wpisy i podsumowanie', gesundheit: 'Zdrowie i treści', geraete: 'Urządzenia i języki' },
    cost: ['Ile kosztuje Posturo?', 'Pobranie jest bezpłatne. Bez zakupu możesz korzystać z modelu 3D, wszystkich wad postawy, kręgosłupa w szczegółach i pierwszych ćwiczeń w każdym dziale. Pełna wersja to jednorazowy zakup bez subskrypcji. Odblokowuje własne wpisy, porównanie, podsumowanie w PDF, wszystkie i własne ćwiczenia, plan ćwiczeń oraz kilka osób. Kosztuje 9,99 €. W krajach z inną walutą App Store przelicza cenę i pokazuje ci ją przed zakupem.'],
    update: ['Czy stracę dane przy aktualizacji?', 'Nie. Aktualizacja z App Store zastępuje tylko samą aplikację; wpisy, osoby, ćwiczenia i pełna wersja pozostają. Jeśli aktualizacja zmienia sposób zapisu danych, aplikacja sama przeniesie je przy pierwszym uruchomieniu.'],
    values: ['Czy mogę wpisać wartości z wyniku badania?', 'Tak. Na szkielecie ustawiasz to, co znasz – na przykład kąt Cobba skoliozy, kąty kifozy piersiowej i lordozy lędźwiowej, skośne ustawienie miednicy lub różnicę długości nóg, w razie potrzeby z informacją, czy jest anatomiczna, czy czynnościowa. Zapisuje się to jako wpis z datą. Aplikacja niczego nie mierzy ani nie ocenia.'],
    share: ['Jak przekazać dane fizjoterapeucie lub lekarzowi?', 'W {entries} otwierasz wpis i tworzysz z niego {sheet} w PDF, który możesz udostępnić lub wydrukować. Zawiera tylko to, co sam wpisałeś – to nie wynik badania, lecz podstawa do rozmowy.'],
    child: ['Czy mogę używać aplikacji dla dziecka?', 'Tak. W jednej aplikacji można założyć kilka osób, każdą z własnymi wpisami. Odpowiedzialność za korzystanie ponoszą rodzice. Dzieci i nastolatki powinny wykonywać ćwiczenia tylko po konsultacji z lekarzem lub fizjoterapeutą.'],
    devices: ['Na jakich urządzeniach działa Posturo?', 'Na iPhonie i iPadzie z iOS 15 lub nowszym. Wersja na Androida jest w przygotowaniu. Aplikacja nie potrzebuje internetu; tylko zakup i przywracanie odbywają się przez sklep.'],
    gestures: ['Jak obsługiwać model 3D?', 'Przesuń jednym palcem, aby obrócić model. Dwoma palcami przybliżasz, oddalasz i przesuwasz widok. Dwukrotne stuknięcie przybliża wybrane miejsce, kolejne oddala z powrotem. Jedno stuknięcie wybiera kość, mięsień lub inną część. Przy pierwszym otwarciu widoku 3D aplikacja krótko pokazuje te gesty, a później zawsze pod przyciskiem „?” w prawym górnym rogu widoku.'],
    deleteA: 'Zostają usunięte z urządzenia razem z aplikacją. Odzyskasz je tylko z pliku kopii zapasowej ({settings} › {backup}) albo z kopii całego urządzenia, na przykład w iCloud. Dlatego przed usunięciem aplikacji zrób kopię.',
    restoreA: 'Otwórz {settings} (koło zębate) i dotknij {restore}. Zakup jest powiązany z Apple ID, którym go dokonano, na Androidzie z kontem Google.',
  },
  fr: {
    langLabel: 'Langue',
    avail: 'Pour iPhone et iPad · bientôt sur l’App Store',
    featTitle: 'Ce que fait Posturo',
    feats: [
      ['Modèle 3D', 'Faites pivoter, zoomez et touchez le squelette, les muscles et la colonne pour explorer chaque partie.'],
      ['Comprendre les troubles posturaux', 'Huit troubles, de la scoliose aux jambes arquées, avec une explication, les causes possibles et les muscles concernés.'],
      ['Noter vos propres valeurs', 'Réglez sur le squelette les valeurs de votre compte rendu et enregistrez-les comme entrée datée.'],
      ['Fiche en PDF', 'Vos informations clairement réunies sur une page, à remettre à votre kinésithérapeute ou médecin.'],
      ['Exercices', 'Animés sur le modèle, avec vos propres exercices de kinésithérapie et un programme avec rappels.'],
      ['Vos données restent chez vous', 'Pas de compte, pas de serveur, pas de suivi. Tout reste sur votre appareil.'],
    ],
    founderQuote: 'Je veux faire entrer le savoir spécialisé sur la posture dans la vie de tous les jours : rendre compréhensible où se situent les limitations et quelles possibilités existent pour y remédier – avec votre médecin ou votre kinésithérapeute.',
    groups: { kauf: 'Achat et prix', bedienung: 'Utilisation', daten: 'Données et sauvegarde', steckbrief: 'Entrées et fiche', gesundheit: 'Santé et contenus', geraete: 'Appareils et langues' },
    cost: ['Combien coûte Posturo ?', 'Le téléchargement est gratuit. Sans achat, vous pouvez utiliser le modèle 3D, tous les troubles posturaux, la colonne en détail et les premiers exercices de chaque domaine. La version complète est un achat unique, sans abonnement. Elle débloque vos propres entrées, la comparaison, la fiche en PDF, tous les exercices et les vôtres, le programme d’exercices et plusieurs personnes. Elle coûte 9,99 €. Dans les pays utilisant une autre devise, l’App Store convertit le prix et vous l’indique avant l’achat.'],
    update: ['Est-ce que je perds mes données lors d’une mise à jour ?', 'Non. Une mise à jour depuis l’App Store remplace uniquement l’application ; les entrées, les personnes, les exercices et la version complète sont conservés. Si une mise à jour change la façon dont les données sont enregistrées, l’application les reprend d’elle-même au premier lancement.'],
    values: ['Puis-je saisir les valeurs de mon compte rendu médical ?', 'Oui. Sur le squelette, vous réglez ce que vous connaissez – par exemple l’angle de Cobb d’une scoliose, les angles de la cyphose thoracique et de la lordose lombaire, une bascule du bassin ou une différence de longueur des jambes, en précisant si vous le souhaitez si elle est anatomique ou fonctionnelle. Le tout est enregistré comme entrée datée. L’application ne mesure ni n’évalue rien.'],
    share: ['Comment transmettre mes informations à mon kinésithérapeute ou médecin ?', 'Dans {entries}, ouvrez une entrée et créez-en la {sheet} en PDF, que vous pouvez partager ou imprimer. Elle ne contient que ce que vous avez saisi vous-même : ce n’est pas un compte rendu médical, mais une base pour l’échange.'],
    child: ['Puis-je utiliser l’application pour mon enfant ?', 'Oui. Une même application peut gérer plusieurs personnes, chacune avec ses propres entrées. Les parents sont responsables de l’utilisation. Enfants et adolescents ne devraient faire les exercices qu’après en avoir parlé avec leur médecin ou kinésithérapeute.'],
    devices: ['Sur quels appareils fonctionne Posturo ?', 'Sur iPhone et iPad à partir d’iOS 15. Une version Android est en préparation. L’application n’a pas besoin d’internet ; seuls l’achat et la restauration passent par la boutique.'],
    gestures: ['Comment utiliser le modèle 3D ?', 'Glissez un doigt pour faire pivoter le modèle. Avec deux doigts, vous zoomez et déplacez la vue. Un double toucher rapproche de l’endroit touché, un second double toucher revient en arrière. Un simple toucher sélectionne un os, un muscle ou une autre partie. À la première ouverture d’une vue 3D, l’application montre brièvement ces gestes, ensuite à tout moment via le « ? » en haut à droite de la vue.'],
    deleteA: 'Elles sont supprimées de l’appareil avec l’application. Vous ne pouvez les récupérer qu’à partir d’un fichier de sauvegarde ({settings} › {backup}) ou d’une sauvegarde de tout l’appareil, par exemple sur iCloud. Faites donc une sauvegarde avant de supprimer l’application.',
    restoreA: 'Ouvrez {settings} (roue dentée) et touchez {restore}. L’achat est lié à l’identifiant Apple utilisé pour l’achat ; sur Android, à votre compte Google.',
  },
  zh: {
    langLabel: '语言',
    avail: '适用于 iPhone 和 iPad · 即将登陆 App Store',
    featTitle: 'Posturo 能做什么',
    feats: [
      ['3D 模型', '旋转、缩放骨骼、肌肉和脊柱，点按查看各个部分。'],
      ['了解姿势问题', '从脊柱侧弯到 O 型腿共八种姿势问题，附说明、可能的原因和相关肌肉。'],
      ['记录自己的数值', '在骨骼上设置检查报告中的数值，并保存为带日期的记录。'],
      ['PDF 概要', '你的信息清楚地汇总在一页上，可交给理疗师或医生。'],
      ['练习', '在模型上以动画展示，还可添加理疗中的自定义练习，并制定带提醒的计划。'],
      ['数据留在你身边', '无需账户，没有服务器，没有跟踪。一切都保存在你的设备上。'],
    ],
    founderQuote: '我希望把关于身体姿势的专业知识带入日常生活：让人明白局限在哪里，以及有哪些可能去应对——与医生或理疗师一起。',
    groups: { kauf: '购买与价格', bedienung: '操作', daten: '数据与备份', steckbrief: '记录与概要', gesundheit: '健康与内容', geraete: '设备与语言' },
    cost: ['Posturo 多少钱？', '下载免费。无需购买即可使用 3D 模型、所有姿势问题、脊柱详解以及每个类别的前几项练习。完整版为一次性购买，无订阅。它解锁自己的记录、对比、PDF 概要、全部练习和自定义练习、练习计划以及多人管理。价格为 9.99 欧元。在使用其他货币的国家，App Store 会换算价格，并在购买前向你显示。'],
    update: ['更新应用会丢失数据吗？', '不会。App Store 的更新只替换应用本身；记录、人员、练习和完整版都会保留。如果更新改变了数据的存储方式，应用会在首次启动时自动迁移你的数据。'],
    values: ['我可以输入检查报告中的数值吗？', '可以。在骨骼上设置你已知的内容——例如脊柱侧弯的 Cobb 角、胸椎后凸和腰椎前凸的角度、骨盆倾斜或双腿长度差，并可注明是解剖性还是功能性。这些会保存为带日期的记录。应用不进行任何测量或评估。'],
    share: ['如何把我的信息交给理疗师或医生？', '在{entries}中打开一条记录，生成 PDF 格式的{sheet}，可以分享或打印。其中只包含你自己输入的内容——它不是诊断结果，而是交流的基础。'],
    child: ['我可以为孩子使用这个应用吗？', '可以。一个应用中可以添加多人，每人都有自己的记录。使用责任由父母承担。儿童和青少年应在咨询医生或理疗师后再做练习。'],
    devices: ['Posturo 支持哪些设备？', '支持 iOS 15 及以上的 iPhone 和 iPad。Android 版本正在准备中。应用无需联网；只有购买和恢复购买需要通过应用商店。'],
    gestures: ['如何操作 3D 模型？', '单指滑动可旋转模型。双指可放大、缩小和平移视图。双击可放大到该处，再次双击则恢复。单击可选择骨骼、肌肉或其他部位。首次打开 3D 视图时，应用会简短展示这些手势，之后可随时点按视图右上角的“?”再次查看。'],
    deleteA: '数据会随应用一起从设备上删除。只能从备份文件（{settings} › {backup}）或整台设备的备份（例如 iCloud）中恢复。因此请在删除应用前先做备份。',
    restoreA: '打开{settings}（齿轮图标），点按{restore}。购买与你购买时使用的 Apple ID 绑定；在 Android 上与你的 Google 账户绑定。',
  },
  ja: {
    langLabel: '言語',
    avail: 'iPhone と iPad に対応 · App Store にて近日公開',
    featTitle: 'Posturo でできること',
    feats: [
      ['3D モデル', '骨格・筋肉・背骨を回転や拡大し、各部分をタップして確認できます。'],
      ['姿勢の問題を理解する', '側弯症から O 脚まで 8 つの姿勢の問題を、説明・考えられる原因・関係する筋肉とともに紹介します。'],
      ['自分の数値を記録', '診断結果の数値を骨格に設定し、日付付きの記録として保存できます。'],
      ['PDF のサマリー', 'あなたの情報を 1 ページに分かりやすくまとめ、理学療法士や医師に渡せます。'],
      ['エクササイズ', 'モデル上のアニメーションに加え、理学療法で習った自分のエクササイズやリマインダー付きのプランも。'],
      ['データは手元に', 'アカウントもサーバーもトラッキングもなし。すべてデバイス内に保存されます。'],
    ],
    founderQuote: '姿勢についての専門知識を日常に届けたいと考えています。どこに制限があり、それにどう取り組めるのかを分かりやすく――医師や理学療法士と一緒に。',
    groups: { kauf: '購入と価格', bedienung: '操作', daten: 'データとバックアップ', steckbrief: '記録とサマリー', gesundheit: '健康と内容', geraete: 'デバイスと言語' },
    cost: ['Posturo の料金は？', 'ダウンロードは無料です。購入しなくても、3D モデル、すべての姿勢の問題、背骨の詳細、各分野の最初のエクササイズを使えます。完全版はサブスクリプションなしの買い切りです。自分の記録、比較、PDF のサマリー、すべてのエクササイズと自分のエクササイズ、エクササイズプラン、複数人の管理が使えるようになります。価格は 9.99 ユーロです。ユーロ以外の通貨の国では App Store が価格を換算し、購入前に表示します。'],
    update: ['アップデートでデータは消えますか？', 'いいえ。App Store からのアップデートはアプリ本体だけを置き換え、記録、人物、エクササイズ、完全版はそのまま残ります。アップデートで保存方法が変わる場合も、初回起動時にアプリが自動でデータを移行します。'],
    values: ['診断結果の数値を入力できますか？', 'はい。骨格に分かっている値を設定できます。たとえば側弯症の Cobb 角、胸椎後弯と腰椎前弯の角度、骨盤の傾き、脚長差などで、解剖学的か機能的かも任意で記録できます。日付付きの記録として保存されます。アプリは何も測定・評価しません。'],
    share: ['理学療法士や医師に情報を渡すには？', '{entries}で記録を開き、{sheet}を PDF で作成して共有や印刷ができます。内容は自分で入力したものだけで、診断結果ではなく相談のための資料です。'],
    child: ['子どものために使えますか？', 'はい。1 つのアプリに複数の人物を登録でき、それぞれに記録を持てます。利用の責任は保護者にあります。子どもや10代のエクササイズは、医師や理学療法士に相談してから行ってください。'],
    devices: ['対応デバイスは？', 'iOS 15 以降の iPhone と iPad です。Android 版は準備中です。インターネット接続は不要で、購入と購入の復元だけがストアを経由します。'],
    gestures: ['3Dモデルはどう操作しますか？', '1本指でスワイプするとモデルが回転します。2本指で拡大・縮小し、表示を移動できます。ダブルタップでその場所に近づき、もう一度ダブルタップすると元に戻ります。1回タップすると骨や筋肉などの部位を選択できます。3D表示を初めて開いたときにこれらのジェスチャーが短く表示され、その後は表示の右上にある「?」からいつでも確認できます。'],
    deleteA: 'データはアプリとともにデバイスから削除されます。元に戻せるのは、バックアップファイル（{settings} › {backup}）か、iCloud などデバイス全体のバックアップからだけです。アプリを削除する前にバックアップを作成してください。',
    restoreA: '{settings}（歯車）を開き、{restore}をタップします。購入は購入時の Apple ID に、Android では Google アカウントに紐づいています。',
  },
  it: {
    langLabel: 'Lingua',
    avail: 'Per iPhone e iPad · presto su App Store',
    featTitle: 'Cosa fa Posturo',
    feats: [
      ['Modello 3D', 'Ruota, ingrandisci e tocca scheletro, muscoli e colonna per esplorarne ogni parte.'],
      ['Capire le alterazioni posturali', 'Otto alterazioni, dalla scoliosi alle gambe arcuate, con spiegazione, possibili cause e muscoli coinvolti.'],
      ['Annotare i tuoi valori', 'Imposta sullo scheletro i valori del tuo referto e salvali come voce con data.'],
      ['Scheda in PDF', 'Le tue informazioni ordinate su una pagina, da consegnare al fisioterapista o al medico.'],
      ['Esercizi', 'Animati sul modello, più i tuoi esercizi dalla fisioterapia e un piano con promemoria.'],
      ['I tuoi dati restano a te', 'Nessun account, nessun server, nessun tracciamento. Tutto resta sul tuo dispositivo.'],
    ],
    founderQuote: 'Voglio portare le conoscenze specialistiche sulla postura nella vita di tutti i giorni: rendere comprensibile dove stanno i limiti e quali possibilità ci sono per affrontarli, insieme al medico o al fisioterapista.',
    groups: { kauf: 'Acquisto e prezzo', bedienung: 'Utilizzo', daten: 'Dati e backup', steckbrief: 'Voci e scheda', gesundheit: 'Salute e contenuti', geraete: 'Dispositivi e lingue' },
    cost: ['Quanto costa Posturo?', 'Il download è gratuito. Senza acquisto puoi usare il modello 3D, tutte le alterazioni posturali, la colonna in dettaglio e i primi esercizi di ogni area. La versione completa è un acquisto unico senza abbonamento. Sblocca le tue voci, il confronto, la scheda in PDF, tutti gli esercizi e i tuoi, il piano di esercizi e più persone. Costa 9,99 €. Nei paesi con un’altra valuta l’App Store converte il prezzo e te lo mostra prima dell’acquisto.'],
    update: ['Perdo i miei dati con un aggiornamento?', 'No. Un aggiornamento dall’App Store sostituisce solo l’app; voci, persone, esercizi e versione completa restano. Se un aggiornamento cambia il modo in cui i dati sono salvati, l’app li trasferisce da sola al primo avvio.'],
    values: ['Posso inserire i valori del mio referto?', 'Sì. Sullo scheletro imposti ciò che conosci, ad esempio l’angolo di Cobb di una scoliosi, gli angoli di cifosi toracica e lordosi lombare, un’obliquità pelvica o una differenza di lunghezza delle gambe, indicando se vuoi se è anatomica o funzionale. Il tutto viene salvato come voce con data. L’app non misura né valuta nulla.'],
    share: ['Come condivido le mie informazioni con il fisioterapista o il medico?', 'In {entries} apri una voce e crei la {sheet} in PDF, che puoi condividere o stampare. Contiene solo ciò che hai inserito tu: non è un referto, ma una base per il colloquio.'],
    child: ['Posso usare l’app per mio figlio o mia figlia?', 'Sì. In una stessa app si possono creare più persone, ognuna con le proprie voci. La responsabilità dell’uso è dei genitori. Bambini e ragazzi dovrebbero fare gli esercizi solo dopo averne parlato con il medico o il fisioterapista.'],
    devices: ['Su quali dispositivi funziona Posturo?', 'Su iPhone e iPad con iOS 15 o successivo. Una versione per Android è in preparazione. L’app non ha bisogno di internet; solo acquisto e ripristino passano dallo store.'],
    gestures: ['Come si usa il modello 3D?', 'Scorri con un dito per ruotare il modello. Con due dita ingrandisci, rimpicciolisci e sposti la vista. Un doppio tocco ti avvicina a quel punto, un altro doppio tocco torna indietro. Un tocco seleziona un osso, un muscolo o un’altra parte. La prima volta che apri una vista 3D, l’app mostra brevemente questi gesti; poi li trovi sempre con il «?» in alto a destra nella vista.'],
    deleteA: 'Vengono rimossi dal dispositivo insieme all’app. Puoi recuperarli solo da un file di backup ({settings} › {backup}) o da un backup dell’intero dispositivo, ad esempio su iCloud. Fai quindi un backup prima di eliminare l’app.',
    restoreA: 'Apri {settings} (ingranaggio) e tocca {restore}. L’acquisto è legato all’ID Apple con cui hai acquistato; su Android al tuo account Google.',
  },
  tr: {
    langLabel: 'Dil',
    avail: 'iPhone ve iPad için · yakında App Store’da',
    featTitle: 'Posturo neler yapar',
    feats: [
      ['3D model', 'İskeleti, kasları ve omurgayı döndürün, yakınlaştırın ve tek tek parçalara dokunun.'],
      ['Duruş bozukluklarını anlayın', 'Skolyozdan O bacağa sekiz duruş bozukluğu – açıklama, olası nedenler ve ilgili kaslarla.'],
      ['Kendi değerlerinizi kaydedin', 'Raporunuzdaki değerleri iskelet üzerinde ayarlayın ve tarihli bir kayıt olarak saklayın.'],
      ['PDF özet', 'Bilgileriniz tek sayfada düzenli biçimde – fizyoterapistinize veya doktorunuza vermek için.'],
      ['Egzersizler', 'Model üzerinde animasyon olarak; ayrıca fizyoterapiden kendi egzersizleriniz ve hatırlatıcılı bir plan.'],
      ['Verileriniz sizde kalır', 'Hesap yok, sunucu yok, izleme yok. Her şey cihazınızda kalır.'],
    ],
    founderQuote: 'Duruşla ilgili uzmanlık bilgisini günlük hayata taşımak istiyorum: kısıtlamaların nerede olduğunu ve bunlarla nasıl başa çıkılabileceğini anlaşılır kılmak – doktor ya da fizyoterapistle birlikte.',
    groups: { kauf: 'Satın alma ve fiyat', bedienung: 'Kullanım', daten: 'Veriler ve yedek', steckbrief: 'Kayıtlar ve özet', gesundheit: 'Sağlık ve içerik', geraete: 'Cihazlar ve diller' },
    cost: ['Posturo ne kadar?', 'İndirme ücretsizdir. Satın almadan 3D modeli, tüm duruş bozukluklarını, ayrıntılı omurgayı ve her bölümdeki ilk egzersizleri kullanabilirsiniz. Tam sürüm aboneliksiz, tek seferlik bir satın almadır. Kendi kayıtlarınızı, karşılaştırmayı, PDF özeti, tüm egzersizleri ve kendi egzersizlerinizi, egzersiz planını ve birden fazla kişiyi açar. Fiyatı 9,99 €’dur. Farklı para birimi kullanılan ülkelerde App Store fiyatı çevirir ve satın almadan önce size gösterir.'],
    update: ['Güncellemede verilerimi kaybeder miyim?', 'Hayır. App Store’dan gelen bir güncelleme yalnızca uygulamanın kendisini değiştirir; kayıtlar, kişiler, egzersizler ve tam sürüm korunur. Bir güncelleme verilerin saklanma biçimini değiştirirse uygulama ilk açılışta verilerinizi kendisi aktarır.'],
    values: ['Raporumdaki değerleri girebilir miyim?', 'Evet. İskelet üzerinde bildiklerinizi ayarlarsınız – örneğin bir skolyozun Cobb açısını, torakal kifoz ve lomber lordoz açılarını, pelvik eğikliği veya bacak uzunluk farkını; isterseniz anatomik mi fonksiyonel mi olduğunu da belirtirsiniz. Bu, tarihli bir kayıt olarak saklanır. Uygulama hiçbir şeyi ölçmez veya değerlendirmez.'],
    share: ['Bilgilerimi fizyoterapistime veya doktoruma nasıl iletirim?', '{entries} bölümünde bir kaydı açar ve ondan PDF olarak {sheet} oluşturursunuz; bunu paylaşabilir veya yazdırabilirsiniz. Yalnızca sizin girdiklerinizi içerir – bir rapor değil, görüşme için bir temeldir.'],
    child: ['Uygulamayı çocuğum için kullanabilir miyim?', 'Evet. Tek uygulamada birden fazla kişi oluşturulabilir, her birinin kendi kayıtları olur. Kullanım sorumluluğu ebeveynlere aittir. Çocuklar ve gençler egzersizleri yalnızca doktor veya fizyoterapistle görüştükten sonra yapmalıdır.'],
    devices: ['Posturo hangi cihazlarda çalışır?', 'iOS 15 ve sonrası yüklü iPhone ve iPad’de. Android sürümü hazırlanıyor. Uygulama internet bağlantısı gerektirmez; yalnızca satın alma ve geri yükleme mağaza üzerinden yapılır.'],
    gestures: ['3D model nasıl kullanılır?', 'Modeli döndürmek için tek parmakla kaydırın. İki parmakla yakınlaştırır, uzaklaştırır ve görünümü kaydırırsınız. Çift dokunma o noktaya yaklaştırır, tekrar çift dokunma geri götürür. Tek dokunma bir kemiği, kası veya başka bir parçayı seçer. Bir 3D görünümü ilk açtığınızda uygulama bu hareketleri kısaca gösterir; sonrasında görünümün sağ üstündeki “?” ile her zaman yeniden açabilirsiniz.'],
    deleteA: 'Uygulamayla birlikte cihazdan silinirler. Onları yalnızca bir yedek dosyasından ({settings} › {backup}) veya örneğin iCloud üzerinden tüm cihazın yedeğinden geri alabilirsiniz. Bu yüzden uygulamayı silmeden önce yedek alın.',
    restoreA: '{settings} (dişli simgesi) bölümünü açın ve {restore} öğesine dokunun. Satın alma, satın alırken kullandığınız Apple Kimliği’ne, Android’de ise Google hesabınıza bağlıdır.',
  },
  ko: {
    langLabel: '언어',
    avail: 'iPhone 및 iPad용 · App Store 출시 예정',
    featTitle: 'Posturo로 할 수 있는 것',
    feats: [
      ['3D 모델', '골격, 근육, 척추를 돌리고 확대하며 각 부분을 탭해 살펴보세요.'],
      ['자세 이상 이해하기', '척추측만증부터 O자 다리까지 8가지 자세 이상을 설명, 가능한 원인, 관련 근육과 함께 보여 줍니다.'],
      ['내 수치 기록하기', '진단 결과의 수치를 골격에 설정하고 날짜가 있는 기록으로 저장하세요.'],
      ['PDF 요약', '내 정보를 한 페이지에 깔끔하게 정리해 물리치료사나 의사에게 전달할 수 있습니다.'],
      ['운동', '모델 위 애니메이션으로 보여 주며, 물리치료에서 배운 나만의 운동과 알림이 있는 계획도 만들 수 있습니다.'],
      ['데이터는 내 기기에', '계정도, 서버도, 추적도 없습니다. 모든 것이 내 기기에 남습니다.'],
    ],
    founderQuote: '자세에 관한 전문 지식을 일상으로 가져오고 싶습니다. 어디에 제한이 있고 그것을 어떻게 다룰 수 있는지 이해하기 쉽게 – 의사나 물리치료사와 함께.',
    groups: { kauf: '구매와 가격', bedienung: '사용 방법', daten: '데이터와 백업', steckbrief: '기록과 요약', gesundheit: '건강과 콘텐츠', geraete: '기기와 언어' },
    cost: ['Posturo는 얼마인가요?', '다운로드는 무료입니다. 구매하지 않아도 3D 모델, 모든 자세 이상, 척추 상세 보기, 분야별 첫 운동들을 사용할 수 있습니다. 정식 버전은 구독 없는 1회 구매입니다. 나만의 기록, 비교, PDF 요약, 모든 운동과 나만의 운동, 운동 계획, 여러 사람 관리가 열립니다. 가격은 9.99유로입니다. 다른 통화를 쓰는 나라에서는 App Store가 가격을 환산해 구매 전에 보여 줍니다.'],
    update: ['업데이트하면 데이터가 사라지나요?', '아니요. App Store의 업데이트는 앱 자체만 바꾸며 기록, 사람, 운동, 정식 버전은 그대로 남습니다. 업데이트로 저장 방식이 바뀌면 앱이 처음 실행될 때 데이터를 자동으로 옮깁니다.'],
    values: ['진단 결과의 수치를 입력할 수 있나요?', '네. 골격에 알고 있는 값을 설정합니다. 예를 들어 척추측만증의 Cobb 각, 흉추 후만과 요추 전만의 각도, 골반 기울어짐이나 다리 길이 차이 등이며, 원하면 해부학적인지 기능적인지도 기록할 수 있습니다. 날짜가 있는 기록으로 저장됩니다. 앱은 아무것도 측정하거나 평가하지 않습니다.'],
    share: ['물리치료사나 의사에게 정보를 어떻게 전달하나요?', '{entries}에서 기록을 열고 {sheet}를 PDF로 만들어 공유하거나 인쇄할 수 있습니다. 직접 입력한 내용만 담기며, 진단 결과가 아니라 상담을 위한 자료입니다.'],
    child: ['아이를 위해 앱을 사용할 수 있나요?', '네. 한 앱에 여러 사람을 추가할 수 있고 각자 기록을 가집니다. 사용에 대한 책임은 부모에게 있습니다. 어린이와 청소년은 의사나 물리치료사와 상의한 뒤에만 운동을 해야 합니다.'],
    devices: ['Posturo는 어떤 기기에서 작동하나요?', 'iOS 15 이상의 iPhone과 iPad에서 작동합니다. Android 버전은 준비 중입니다. 앱은 인터넷 연결이 필요 없으며, 구매와 복원만 스토어를 통합니다.'],
    gestures: ['3D 모델은 어떻게 조작하나요?', '한 손가락으로 밀면 모델이 회전합니다. 두 손가락으로 확대·축소하고 화면을 이동할 수 있습니다. 두 번 탭하면 그 부분으로 가까이 확대되고, 다시 두 번 탭하면 원래대로 돌아갑니다. 한 번 탭하면 뼈, 근육 등 부위를 선택합니다. 3D 화면을 처음 열면 앱이 이 제스처를 잠깐 보여 주며, 이후에는 화면 오른쪽 위의 “?”로 언제든 다시 볼 수 있습니다.'],
    deleteA: '앱과 함께 기기에서 삭제됩니다. 백업 파일({settings} › {backup})이나 iCloud 같은 기기 전체 백업에서만 되찾을 수 있습니다. 그러니 앱을 삭제하기 전에 백업을 만들어 두세요.',
    restoreA: '{settings}(톱니바퀴)을 열고 {restore}를 탭하세요. 구매는 구매할 때 사용한 Apple ID에, Android에서는 Google 계정에 연결됩니다.',
  },
  hi: {
    langLabel: 'भाषा',
    avail: 'iPhone और iPad के लिए · जल्द ही App Store पर',
    featTitle: 'Posturo क्या करता है',
    feats: [
      ['3D मॉडल', 'कंकाल, मांसपेशियों और रीढ़ को घुमाएँ, ज़ूम करें और अलग-अलग हिस्सों पर टैप करें।'],
      ['गलत मुद्राओं को समझें', 'स्कोलियोसिस से O-आकार के पैरों तक आठ गलत मुद्राएँ – व्याख्या, संभावित कारणों और जुड़ी मांसपेशियों के साथ।'],
      ['अपने मान दर्ज करें', 'अपनी जाँच रिपोर्ट के मान कंकाल पर सेट करें और तारीख़ के साथ प्रविष्टि के रूप में सहेजें।'],
      ['PDF सारांश', 'आपकी जानकारी एक पन्ने पर साफ़-साफ़ – फ़िज़ियोथेरेपिस्ट या डॉक्टर को देने के लिए।'],
      ['व्यायाम', 'मॉडल पर एनिमेशन के रूप में, साथ में फ़िज़ियोथेरेपी के अपने व्यायाम और रिमाइंडर वाली योजना।'],
      ['डेटा आपके पास रहता है', 'न खाता, न सर्वर, न ट्रैकिंग। सब कुछ आपके डिवाइस पर रहता है।'],
    ],
    founderQuote: 'मैं शरीर की मुद्रा के बारे में विशेषज्ञ ज्ञान को रोज़मर्रा की ज़िंदगी में लाना चाहता हूँ: यह समझाना कि सीमाएँ कहाँ हैं और उनसे निपटने की क्या संभावनाएँ हैं – डॉक्टर या फ़िज़ियोथेरेपिस्ट के साथ मिलकर।',
    groups: { kauf: 'ख़रीद और क़ीमत', bedienung: 'उपयोग', daten: 'डेटा और बैकअप', steckbrief: 'प्रविष्टियाँ और सारांश', gesundheit: 'स्वास्थ्य और सामग्री', geraete: 'डिवाइस और भाषाएँ' },
    cost: ['Posturo की क़ीमत क्या है?', 'डाउनलोड मुफ़्त है। बिना ख़रीदे आप 3D मॉडल, सभी गलत मुद्राएँ, रीढ़ का विस्तृत दृश्य और हर क्षेत्र के पहले व्यायाम इस्तेमाल कर सकते हैं। पूर्ण संस्करण बिना सदस्यता की एक बार की ख़रीद है। इससे अपनी प्रविष्टियाँ, तुलना, PDF सारांश, सभी और अपने व्यायाम, व्यायाम योजना और कई व्यक्ति खुल जाते हैं। इसकी क़ीमत €9.99 है। दूसरी मुद्रा वाले देशों में App Store क़ीमत को बदलकर ख़रीदने से पहले आपको दिखाता है।'],
    update: ['क्या अपडेट करने पर मेरा डेटा मिट जाएगा?', 'नहीं। App Store से अपडेट केवल ऐप को बदलता है; प्रविष्टियाँ, व्यक्ति, व्यायाम और पूर्ण संस्करण बने रहते हैं। अगर किसी अपडेट से डेटा सहेजने का तरीका बदलता है, तो ऐप पहली बार खुलने पर आपका डेटा अपने-आप ले आता है।'],
    values: ['क्या मैं अपनी जाँच रिपोर्ट के मान दर्ज कर सकता हूँ?', 'हाँ। कंकाल पर आप वह सेट करते हैं जो आपको पता है – जैसे स्कोलियोसिस का Cobb कोण, वक्षीय काइफ़ोसिस और कटि लॉर्डोसिस के कोण, श्रोणि का झुकाव या पैरों की लंबाई में अंतर, चाहें तो यह भी कि वह संरचनात्मक है या कार्यात्मक। यह तारीख़ के साथ प्रविष्टि के रूप में सहेजा जाता है। ऐप कुछ भी नहीं मापता और न ही आकलन करता है।'],
    share: ['मैं अपनी जानकारी फ़िज़ियोथेरेपिस्ट या डॉक्टर को कैसे दूँ?', '{entries} में कोई प्रविष्टि खोलें और उससे PDF के रूप में {sheet} बनाएँ, जिसे आप साझा या प्रिंट कर सकते हैं। इसमें केवल वही होता है जो आपने ख़ुद दर्ज किया है – यह कोई निदान नहीं, बल्कि बातचीत का आधार है।'],
    child: ['क्या मैं ऐप अपने बच्चे के लिए इस्तेमाल कर सकता हूँ?', 'हाँ। एक ऐप में कई व्यक्ति जोड़े जा सकते हैं, हर एक की अपनी प्रविष्टियाँ होती हैं। इस्तेमाल की ज़िम्मेदारी माता-पिता की होती है। बच्चे और किशोर व्यायाम केवल डॉक्टर या फ़िज़ियोथेरेपिस्ट से सलाह के बाद करें।'],
    devices: ['Posturo किन डिवाइस पर चलता है?', 'iOS 15 या बाद के संस्करण वाले iPhone और iPad पर। Android संस्करण तैयार किया जा रहा है। ऐप को इंटरनेट की ज़रूरत नहीं है; केवल ख़रीद और रीस्टोर स्टोर के ज़रिए होते हैं।'],
    gestures: ['3D मॉडल कैसे चलाएँ?', 'मॉडल घुमाने के लिए एक उंगली से स्वाइप करें। दो उंगलियों से आप ज़ूम इन या आउट करते हैं और दृश्य खिसकाते हैं। दो बार टैप करने पर दृश्य उस जगह के पास चला जाता है, फिर से दो बार टैप करने पर वापस आ जाता है। एक बार टैप करने से हड्डी, मांसपेशी या कोई और हिस्सा चुना जाता है। पहली बार 3D दृश्य खोलने पर ऐप ये इशारे थोड़ी देर दिखाता है, उसके बाद कभी भी दृश्य के ऊपर दाईं ओर “?” से।'],
    deleteA: 'ऐप के साथ ये डिवाइस से हट जाते हैं। इन्हें केवल बैकअप फ़ाइल ({settings} › {backup}) से या पूरे डिवाइस के बैकअप, जैसे iCloud, से वापस पाया जा सकता है। इसलिए ऐप हटाने से पहले बैकअप बना लें।',
    restoreA: '{settings} (गियर) खोलें और {restore} पर टैप करें। ख़रीद उस Apple ID से जुड़ी होती है जिससे आपने ख़रीदा था; Android पर आपके Google खाते से।',
  },
  ar: {
    langLabel: 'اللغة',
    avail: 'لأجهزة iPhone وiPad · قريبًا على App Store',
    featTitle: 'ماذا يقدّم Posturo',
    feats: [
      ['نموذج ثلاثي الأبعاد', 'دوّر الهيكل العظمي والعضلات والعمود الفقري وكبّرها، واضغط على كل جزء لاستكشافه.'],
      ['فهم انحرافات القوام', 'ثمانية انحرافات من الجنف إلى تقوّس الساقين، مع شرح وأسباب محتملة والعضلات المعنية.'],
      ['سجّل قيمك الخاصة', 'اضبط على الهيكل القيم الواردة في تقريرك الطبي واحفظها كإدخال مؤرَّخ.'],
      ['ملخّص بصيغة PDF', 'بياناتك مرتّبة في صفحة واحدة لتسليمها إلى المعالج الفيزيائي أو الطبيب.'],
      ['التمارين', 'متحركة على النموذج، إضافة إلى تمارينك الخاصة من العلاج الفيزيائي وخطة مع تذكيرات.'],
      ['بياناتك تبقى معك', 'لا حساب ولا خادم ولا تتبّع. كل شيء يبقى على جهازك.'],
    ],
    founderQuote: 'أريد أن أنقل المعرفة المتخصصة عن القوام إلى الحياة اليومية: أن أوضّح أين تكمن القيود وما الإمكانات المتاحة للتعامل معها، بالتعاون مع الطبيب أو المعالج الفيزيائي.',
    groups: { kauf: 'الشراء والسعر', bedienung: 'الاستخدام', daten: 'البيانات والنسخ الاحتياطي', steckbrief: 'الإدخالات والملخّص', gesundheit: 'الصحة والمحتوى', geraete: 'الأجهزة واللغات' },
    cost: ['كم يكلّف Posturo؟', 'التنزيل مجاني. دون شراء يمكنك استخدام النموذج ثلاثي الأبعاد وجميع انحرافات القوام والعمود الفقري بالتفصيل وأول التمارين في كل قسم. النسخة الكاملة شراء لمرة واحدة دون اشتراك، وتفتح إدخالاتك الخاصة والمقارنة والملخّص بصيغة PDF وجميع التمارين وتمارينك الخاصة وخطة التمارين وعدة أشخاص. سعرها 9.99 يورو. في البلدان ذات العملة الأخرى يحوّل App Store السعر ويعرضه لك قبل الشراء.'],
    update: ['هل أفقد بياناتي عند التحديث؟', 'لا. التحديث من App Store يستبدل التطبيق نفسه فقط، وتبقى الإدخالات والأشخاص والتمارين والنسخة الكاملة. وإذا غيّر التحديث طريقة حفظ البيانات، ينقلها التطبيق تلقائيًا عند أول تشغيل.'],
    values: ['هل يمكنني إدخال القيم من تقريري الطبي؟', 'نعم. تضبط على الهيكل ما تعرفه، مثل زاوية كوب في الجنف، وزاويتي الحداب الصدري والقعس القطني، أو ميلان الحوض، أو فرق طول الساقين، مع تحديد ما إذا كان تشريحيًا أو وظيفيًا إن رغبت. يُحفظ ذلك كإدخال مؤرَّخ. لا يقيس التطبيق شيئًا ولا يقيّمه.'],
    share: ['كيف أشارك بياناتي مع المعالج الفيزيائي أو الطبيب؟', 'في {entries} افتح إدخالًا وأنشئ منه {sheet} بصيغة PDF يمكنك مشاركته أو طباعته. لا يحتوي إلا على ما أدخلته بنفسك، فهو ليس تقريرًا طبيًا بل أساس للحوار.'],
    child: ['هل يمكنني استخدام التطبيق لطفلي؟', 'نعم. يمكن إنشاء عدة أشخاص في تطبيق واحد، لكلّ منهم إدخالاته. تقع مسؤولية الاستخدام على الوالدين. ينبغي للأطفال والمراهقين ألا يمارسوا التمارين إلا بعد استشارة الطبيب أو المعالج الفيزيائي.'],
    devices: ['على أي أجهزة يعمل Posturo؟', 'على iPhone وiPad بنظام iOS 15 أو أحدث. نسخة Android قيد الإعداد. لا يحتاج التطبيق إلى اتصال بالإنترنت؛ فقط الشراء والاستعادة يمرّان عبر المتجر.'],
    gestures: ['كيف أستخدم النموذج ثلاثي الأبعاد؟', 'اسحب بإصبع واحد لتدوير النموذج. بإصبعين تكبّر العرض وتصغّره وتحرّكه. النقر مرتين يقرّبك من الموضع، والنقر مرتين مجددًا يعيدك. النقر مرة واحدة يختار عظمًا أو عضلة أو جزءًا آخر. عند فتح عرض ثلاثي الأبعاد لأول مرة يعرض التطبيق هذه الإيماءات لفترة قصيرة، وبعد ذلك في أي وقت عبر «?» أعلى يمين العرض.'],
    deleteA: 'تُحذف من الجهاز مع التطبيق. لا يمكنك استعادتها إلا من ملف نسخة احتياطية ({settings} › {backup}) أو من نسخة احتياطية للجهاز كله، مثل iCloud. لذلك أنشئ نسخة احتياطية قبل حذف التطبيق.',
    restoreA: 'افتح {settings} (الترس) واضغط على {restore}. الشراء مرتبط بمعرّف Apple الذي اشتريت به، وعلى Android بحساب Google.',
  },
  uk: {
    langLabel: "Мова",
    avail: "Для iPhone та iPad · незабаром в App Store",
    featTitle: "Що вміє Posturo",
    feats: [
      ["3D-модель","Обертайте й наближайте скелет, м’язи та хребет і торкайтеся окремих частин."],
      ["Зрозуміти порушення постави","Вісім порушень — від сколіозу до О-подібних ніг — з поясненням, можливими причинами й задіяними м’язами."],
      ["Фіксувати власні значення","Налаштуйте на скелеті значення з вашого медичного висновку й збережіть їх як запис із датою."],
      ["Зведення у PDF","Ваші дані наочно на одній сторінці — щоб передати фізіотерапевтові чи лікареві."],
      ["Вправи","Анімація на моделі, а також власні вправи з фізіотерапії та план із нагадуваннями."],
      ["Дані залишаються у вас","Без облікового запису, без сервера, без відстеження. Усе залишається на вашому пристрої."],
    ],
    founderQuote: "Я хочу принести фахові знання про поставу в повсякденне життя: показати зрозуміло, де є обмеження і які є можливості з ними працювати — разом із лікарем чи фізіотерапевтом.",
    groups: {"kauf":"Покупка й ціна","bedienung":"Керування","daten":"Дані й резервна копія","steckbrief":"Записи й зведення","gesundheit":"Здоров’я та вміст","geraete":"Пристрої та мови"},
    cost: [
      "Скільки коштує Posturo?",
      "Завантаження безкоштовне. Без покупки ви можете користуватися 3D-моделлю, усіма порушеннями постави, детальним хребтом і першими вправами в кожній ділянці. Повна версія — це одноразова покупка без підписки. Вона відкриває власні записи, порівняння, зведення у PDF, усі й власні вправи, план вправ і кількох людей. Вона коштує 9,99 €. У країнах з іншою валютою App Store перераховує ціну й показує її перед покупкою.",
    ],
    update: [
      "Чи втрачу я дані під час оновлення?",
      "Ні. Оновлення з App Store замінює лише сам застосунок; записи, люди, вправи й повна версія зберігаються. Якщо оновлення змінює спосіб зберігання, застосунок сам переносить ваші дані під час першого запуску.",
    ],
    values: [
      "Чи можу я ввести значення з мого медичного висновку?",
      "Так. На скелеті ви налаштовуєте те, що вам відомо, — наприклад, кут Кобба при сколіозі, кути грудного кіфозу й поперекового лордозу, перекіс таза чи різницю довжини ніг, за бажання із зазначенням, анатомічна вона чи функціональна. Це зберігається як запис із датою. Застосунок нічого не вимірює й не оцінює.",
    ],
    share: [
      "Як передати мої дані фізіотерапевтові чи лікареві?",
      "У розділі {entries} відкрийте запис і створіть із нього {sheet} у PDF, яке можна надіслати чи надрукувати. Воно містить лише те, що ви ввели самі, — це не медичний висновок, а основа для розмови.",
    ],
    child: [
      "Чи можна користуватися застосунком для дитини?",
      "Так. В одному застосунку можна створити кількох людей, кожну з власними записами. Відповідальність за користування несуть батьки. Діти й підлітки мають виконувати вправи лише після консультації з лікарем або фізіотерапевтом.",
    ],
    devices: [
      "На яких пристроях працює Posturo?",
      "На iPhone та iPad з iOS 15 або новішою. Версія для Android готується. Застосунку не потрібне підключення до інтернету; лише покупка й відновлення відбуваються через магазин.",
    ],
    gestures: [
      "Як керувати 3D-моделлю?",
      "Проведіть одним пальцем, щоб обертати модель. Двома пальцями наближайте, віддаляйте й зсувайте зображення. Подвійне торкання наближає до місця, повторне — повертає назад. Одне торкання вибирає кістку, м’яз чи іншу частину. Під час першого відкриття застосунок коротко показує ці жести, а згодом — будь-коли через «?» угорі праворуч на зображенні.",
    ],
    deleteA: "Вони видаляються з пристрою разом із застосунком. Повернути їх можна лише з файлу резервної копії ({settings} › {backup}) або з резервної копії всього пристрою, наприклад через iCloud. Тому перед видаленням створіть резервну копію.",
    restoreA: "Відкрийте {settings} (шестірня) і торкніться {restore}. Покупку прив’язано до Apple ID, з якого її зроблено, на Android — до облікового запису Google.",
  },
  nl: {
    langLabel: "Taal",
    avail: "Voor iPhone en iPad · binnenkort in de App Store",
    featTitle: "Wat Posturo kan",
    feats: [
      ["3D-model","Skelet, spieren en wervelkolom draaien, inzoomen en losse delen aantikken."],
      ["Houdingsafwijkingen begrijpen","Acht afwijkingen, van scoliose tot O-benen – met uitleg, mogelijke oorzaken en de betrokken spieren."],
      ["Eigen waarden vastleggen","Waarden uit je onderzoeksverslag op het skelet instellen en als registratie met datum opslaan."],
      ["Overzicht als pdf","Je gegevens overzichtelijk op één blad – om aan je fysiotherapeut of arts te geven."],
      ["Oefeningen","Als animatie op het model, plus eigen oefeningen uit je fysiotherapie en een schema met herinneringen."],
      ["Je gegevens blijven bij jou","Geen account, geen server, geen tracking. Alles blijft op je apparaat."],
    ],
    founderQuote: "Ik wil vakkennis over houding naar het dagelijks leven brengen: begrijpelijk maken waar beperkingen liggen en welke mogelijkheden er zijn om ze aan te pakken – samen met je arts of fysiotherapeut.",
    groups: {"kauf":"Aankoop en prijs","bedienung":"Bediening","daten":"Gegevens en reservekopie","steckbrief":"Registraties en overzicht","gesundheit":"Gezondheid en inhoud","geraete":"Apparaten en talen"},
    cost: [
      "Wat kost Posturo?",
      "Downloaden is gratis. Zonder aankoop gebruik je het 3D-model, alle houdingsafwijkingen, de wervelkolom in detail en per gebied de eerste oefeningen. De volledige versie is een eenmalige aankoop zonder abonnement. Daarmee ontgrendel je eigen registraties, de vergelijking, het overzicht als pdf, alle en eigen oefeningen, het oefenschema en meerdere personen. Hij kost € 9,99. In landen met een andere valuta rekent de App Store de prijs om en toont hem vóór de aankoop.",
    ],
    update: [
      "Raak ik mijn gegevens kwijt bij een update?",
      "Nee. Een update uit de App Store vervangt alleen de app zelf; registraties, personen, oefeningen en de volledige versie blijven behouden. Verandert een update de manier van opslaan, dan zet de app je gegevens bij de eerste start zelf over.",
    ],
    values: [
      "Kan ik waarden uit mijn onderzoeksverslag invoeren?",
      "Ja. Op het skelet stel je in wat je weet – bijvoorbeeld de Cobbhoek van een scoliose, de hoeken van de thoracale kyfose en lumbale lordose, een scheefstand van het bekken of een beenlengteverschil, desgewenst met de vermelding of dat anatomisch of functioneel is. Dat wordt opgeslagen als registratie met datum. De app meet en beoordeelt niets.",
    ],
    share: [
      "Hoe geef ik mijn gegevens door aan mijn fysiotherapeut of arts?",
      "Open onder {entries} een registratie en maak daaruit het {sheet} als pdf, dat je kunt delen of afdrukken. Het bevat alleen wat je zelf hebt ingevoerd – het is geen medische bevinding, maar een basis voor het gesprek.",
    ],
    child: [
      "Kan ik de app voor mijn kind gebruiken?",
      "Ja. In één app kun je meerdere personen aanmaken, elk met eigen registraties. De ouders zijn verantwoordelijk voor het gebruik. Kinderen en jongeren doen oefeningen het best pas na overleg met een arts of fysiotherapeut.",
    ],
    devices: [
      "Op welke apparaten werkt Posturo?",
      "Op iPhone en iPad met iOS 15 of later. Een Android-versie is in voorbereiding. De app heeft geen internetverbinding nodig; alleen aankopen en herstellen gaan via de store.",
    ],
    gestures: [
      "Hoe bedien ik het 3D-model?",
      "Veeg met één vinger om het model te draaien. Met twee vingers zoom je in of uit en verschuif je het beeld. Dubbeltikken zoomt in op een plek, nog een keer dubbeltikken zoomt weer uit. Eén keer tikken kiest een bot, een spier of een ander deel. De eerste keer toont de app deze gebaren kort, daarna altijd via het ‘?’ rechtsboven in het beeld.",
    ],
    deleteA: "Ze worden samen met de app van het apparaat verwijderd. Terughalen kan alleen uit een reservekopie ({settings} › {backup}) of uit een back-up van het hele apparaat, bijvoorbeeld via iCloud. Maak daarom vóór het verwijderen een reservekopie.",
    restoreA: "Open {settings} (tandwiel) en tik op {restore}. De aankoop is gekoppeld aan de Apple ID waarmee je hebt gekocht, op Android aan je Google-account.",
  },
  sv: {
    langLabel: "Språk",
    avail: "För iPhone och iPad · snart i App Store",
    featTitle: "Det här kan Posturo",
    feats: [
      ["3D-modell","Vrid och zooma skelett, muskler och ryggrad och tryck på enskilda delar."],
      ["Förstå hållningsavvikelser","Åtta avvikelser från skolios till hjulbenthet – med förklaring, möjliga orsaker och berörda muskler."],
      ["Spara egna värden","Ställ in värden från ditt undersökningsutlåtande på skelettet och spara dem som en daterad registrering."],
      ["Sammanfattning som pdf","Dina uppgifter överskådligt på ett blad – att ge till din fysioterapeut eller läkare."],
      ["Övningar","Som animation på modellen, plus egna övningar från fysioterapin och ett schema med påminnelser."],
      ["Dina data stannar hos dig","Inget konto, ingen server, ingen spårning. Allt stannar på din enhet."],
    ],
    founderQuote: "Jag vill föra ut fackkunskap om hållning i vardagen: göra det begripligt var begränsningarna finns och vilka möjligheter det finns att ta itu med dem – tillsammans med läkare eller fysioterapeut.",
    groups: {"kauf":"Köp och pris","bedienung":"Användning","daten":"Data och säkerhetskopia","steckbrief":"Registreringar och sammanfattning","gesundheit":"Hälsa och innehåll","geraete":"Enheter och språk"},
    cost: [
      "Vad kostar Posturo?",
      "Nedladdningen är gratis. Utan köp kan du använda 3D-modellen, alla hållningsavvikelser, ryggraden i detalj och de första övningarna i varje område. Fullversionen är ett engångsköp utan prenumeration. Den låser upp egna registreringar, jämförelsen, sammanfattningen som pdf, alla och egna övningar, övningsschemat och flera personer. Den kostar 9,99 €. I länder med annan valuta räknar App Store om priset och visar det före köpet.",
    ],
    update: [
      "Försvinner mina data vid en uppdatering?",
      "Nej. En uppdatering från App Store ersätter bara själva appen; registreringar, personer, övningar och fullversionen finns kvar. Om en uppdatering ändrar hur data sparas flyttar appen över dina data själv vid första start.",
    ],
    values: [
      "Kan jag föra in värden från mitt undersökningsutlåtande?",
      "Ja. På skelettet ställer du in det du vet – till exempel Cobbvinkeln vid skolios, vinklarna för bröstkyfos och ländlordos, ett snett bäcken eller en benlängdsskillnad, om du vill med uppgift om den är anatomisk eller funktionell. Det sparas som en registrering med datum. Appen mäter och bedömer ingenting.",
    ],
    share: [
      "Hur ger jag mina uppgifter till fysioterapeut eller läkare?",
      "Under {entries} öppnar du en registrering och skapar en {sheet} som pdf, som du kan dela eller skriva ut. Den innehåller bara det du själv har fört in – den är inget utlåtande utan ett underlag för samtalet.",
    ],
    child: [
      "Kan jag använda appen för mitt barn?",
      "Ja. I en app kan flera personer läggas upp, var och en med egna registreringar. Föräldrarna ansvarar för användningen. Barn och ungdomar bör bara göra övningar efter samråd med läkare eller fysioterapeut.",
    ],
    devices: [
      "Vilka enheter fungerar Posturo på?",
      "På iPhone och iPad med iOS 15 eller senare. En Android-version är under förberedelse. Appen behöver ingen internetanslutning; bara köp och återställning går via butiken.",
    ],
    gestures: [
      "Hur använder jag 3D-modellen?",
      "Svep med ett finger för att vrida modellen. Med två fingrar zoomar du in eller ut och flyttar vyn. Dubbeltryck zoomar in nära en punkt, ett nytt dubbeltryck zoomar ut igen. Ett tryck väljer ett ben, en muskel eller en annan del. Första gången visar appen gesterna kort, sedan när som helst via ”?” uppe till höger i bilden.",
    ],
    deleteA: "De tas bort från enheten tillsammans med appen. Du kan bara få tillbaka dem från en säkerhetskopia ({settings} › {backup}) eller från en säkerhetskopia av hela enheten, till exempel via iCloud. Gör därför en säkerhetskopia innan du tar bort appen.",
    restoreA: "Öppna {settings} (kugghjulet) och tryck på {restore}. Köpet är kopplat till det Apple-ID du köpte med, på Android till ditt Google-konto.",
  },
  ro: {
    langLabel: "Limbă",
    avail: "Pentru iPhone și iPad · în curând în App Store",
    featTitle: "Ce poate Posturo",
    feats: [
      ["Model 3D","Rotești și mărești scheletul, mușchii și coloana și atingi părți individuale."],
      ["Înțelegi deficiențele posturale","Opt deficiențe, de la scolioză la picioare în O – cu explicație, cauze posibile și mușchii implicați."],
      ["Îți notezi propriile valori","Setezi pe schelet valorile din raportul medical și le salvezi ca înregistrare cu dată."],
      ["Fișa ca PDF","Datele tale clar, pe o singură pagină – de dat kinetoterapeutului sau medicului."],
      ["Exerciții","Animate pe model, plus exerciții proprii de la kinetoterapie și un plan cu mementouri."],
      ["Datele rămân la tine","Fără cont, fără server, fără urmărire. Totul rămâne pe dispozitivul tău."],
    ],
    founderQuote: "Vreau să aduc cunoștințele de specialitate despre postură în viața de zi cu zi: să fac de înțeles unde sunt limitările și ce posibilități există pentru a le aborda – împreună cu medicul sau kinetoterapeutul.",
    groups: {"kauf":"Achiziție și preț","bedienung":"Utilizare","daten":"Date și copie de siguranță","steckbrief":"Înregistrări și fișă","gesundheit":"Sănătate și conținut","geraete":"Dispozitive și limbi"},
    cost: [
      "Cât costă Posturo?",
      "Descărcarea este gratuită. Fără achiziție poți folosi modelul 3D, toate deficiențele posturale, coloana în detaliu și primele exerciții din fiecare zonă. Versiunea completă este o achiziție unică, fără abonament. Ea deblochează înregistrările proprii, comparația, fișa ca PDF, toate exercițiile și pe cele proprii, planul de exerciții și mai multe persoane. Costă 9,99 €. În țările cu altă monedă, App Store convertește prețul și ți-l arată înainte de cumpărare.",
    ],
    update: [
      "Îmi pierd datele la o actualizare?",
      "Nu. O actualizare din App Store înlocuiește doar aplicația; înregistrările, persoanele, exercițiile și versiunea completă rămân. Dacă o actualizare schimbă modul de salvare, aplicația îți mută singură datele la prima pornire.",
    ],
    values: [
      "Pot introduce valori din raportul meu medical?",
      "Da. Pe schelet setezi ce știi – de exemplu unghiul Cobb al unei scolioze, unghiurile cifozei toracice și lordozei lombare, o înclinare a bazinului sau o diferență de lungime a picioarelor, la dorință cu mențiunea dacă este anatomică sau funcțională. Se salvează ca înregistrare cu dată. Aplicația nu măsoară și nu evaluează nimic.",
    ],
    share: [
      "Cum îi dau datele mele kinetoterapeutului sau medicului?",
      "În {entries} deschizi o înregistrare și creezi din ea {sheet} ca PDF, pe care o poți trimite sau tipări. Conține doar ce ai introdus tu – nu este un diagnostic, ci o bază pentru discuție.",
    ],
    child: [
      "Pot folosi aplicația pentru copilul meu?",
      "Da. Într-o aplicație se pot crea mai multe persoane, fiecare cu propriile înregistrări. Responsabilitatea pentru utilizare le revine părinților. Copiii și adolescenții ar trebui să facă exerciții doar după ce au vorbit cu un medic sau kinetoterapeut.",
    ],
    devices: [
      "Pe ce dispozitive funcționează Posturo?",
      "Pe iPhone și iPad cu iOS 15 sau mai nou. O versiune pentru Android este în pregătire. Aplicația nu are nevoie de internet; doar achiziția și restabilirea trec prin magazin.",
    ],
    gestures: [
      "Cum folosesc modelul 3D?",
      "Glisează cu un deget ca să rotești modelul. Cu două degete mărești, micșorezi și muți imaginea. Atingerea dublă te apropie de un punct, o nouă atingere dublă te readuce. O singură atingere alege un os, un mușchi sau altă parte. La prima deschidere aplicația îți arată pe scurt aceste gesturi, apoi oricând prin „?” din dreapta sus a imaginii.",
    ],
    deleteA: "Sunt șterse de pe dispozitiv odată cu aplicația. Le poți recupera doar dintr-o copie de siguranță ({settings} › {backup}) sau dintr-o copie a întregului dispozitiv, de exemplu prin iCloud. De aceea, fă o copie de siguranță înainte de ștergere.",
    restoreA: "Deschide {settings} (rotița) și atinge {restore}. Achiziția este legată de ID-ul Apple cu care ai cumpărat, pe Android de contul tău Google.",
  },
  el: {
    langLabel: "Γλώσσα",
    avail: "Για iPhone και iPad · σύντομα στο App Store",
    featTitle: "Τι κάνει το Posturo",
    feats: [
      ["Τρισδιάστατο μοντέλο","Περιστρέψτε και μεγεθύνετε τον σκελετό, τους μύες και τη σπονδυλική στήλη και πατήστε μεμονωμένα μέρη."],
      ["Κατανόηση αποκλίσεων στάσης","Οκτώ αποκλίσεις, από τη σκολίωση ως το ραιβό γόνατο – με εξήγηση, πιθανές αιτίες και τους μύες που εμπλέκονται."],
      ["Καταγραφή δικών σας τιμών","Ρυθμίστε στον σκελετό τιμές από την ιατρική σας γνωμάτευση και αποθηκεύστε τες ως καταχώριση με ημερομηνία."],
      ["Σύνοψη σε PDF","Τα στοιχεία σας καθαρά σε μία σελίδα – για να τα δώσετε στον φυσικοθεραπευτή ή τον γιατρό σας."],
      ["Ασκήσεις","Με κινούμενη εικόνα στο μοντέλο, μαζί με δικές σας ασκήσεις από τη φυσικοθεραπεία και πρόγραμμα με υπενθυμίσεις."],
      ["Τα δεδομένα μένουν σε εσάς","Χωρίς λογαριασμό, χωρίς διακομιστή, χωρίς παρακολούθηση. Όλα μένουν στη συσκευή σας."],
    ],
    founderQuote: "Θέλω να φέρω την επιστημονική γνώση για τη στάση του σώματος στην καθημερινότητα: να γίνεται κατανοητό πού υπάρχουν περιορισμοί και ποιες δυνατότητες υπάρχουν για να αντιμετωπιστούν – μαζί με τον γιατρό ή τον φυσικοθεραπευτή.",
    groups: {"kauf":"Αγορά και τιμή","bedienung":"Χειρισμός","daten":"Δεδομένα και αντίγραφο ασφαλείας","steckbrief":"Καταχωρίσεις και σύνοψη","gesundheit":"Υγεία και περιεχόμενο","geraete":"Συσκευές και γλώσσες"},
    cost: [
      "Πόσο κοστίζει το Posturo;",
      "Η λήψη είναι δωρεάν. Χωρίς αγορά μπορείτε να χρησιμοποιείτε το τρισδιάστατο μοντέλο, όλες τις αποκλίσεις στάσης, τη σπονδυλική στήλη αναλυτικά και τις πρώτες ασκήσεις σε κάθε περιοχή. Η πλήρης έκδοση είναι εφάπαξ αγορά χωρίς συνδρομή. Ξεκλειδώνει δικές σας καταχωρίσεις, τη σύγκριση, τη σύνοψη σε PDF, όλες τις ασκήσεις και τις δικές σας, το πρόγραμμα ασκήσεων και πολλά άτομα. Κοστίζει 9,99 €. Σε χώρες με άλλο νόμισμα το App Store μετατρέπει την τιμή και σας τη δείχνει πριν από την αγορά.",
    ],
    update: [
      "Θα χάσω τα δεδομένα μου με μια ενημέρωση;",
      "Όχι. Μια ενημέρωση από το App Store αντικαθιστά μόνο την ίδια την εφαρμογή· καταχωρίσεις, άτομα, ασκήσεις και η πλήρης έκδοση διατηρούνται. Αν μια ενημέρωση αλλάζει τον τρόπο αποθήκευσης, η εφαρμογή μεταφέρει μόνη της τα δεδομένα σας στο πρώτο άνοιγμα.",
    ],
    values: [
      "Μπορώ να καταχωρίσω τιμές από την ιατρική μου γνωμάτευση;",
      "Ναι. Στον σκελετό ρυθμίζετε ό,τι γνωρίζετε – για παράδειγμα τη γωνία Cobb μιας σκολίωσης, τις γωνίες θωρακικής κύφωσης και οσφυϊκής λόρδωσης, μια λοξότητα λεκάνης ή μια διαφορά μήκους κάτω άκρων, αν θέλετε με ένδειξη αν είναι ανατομική ή λειτουργική. Αποθηκεύεται ως καταχώριση με ημερομηνία. Η εφαρμογή δεν μετρά και δεν αξιολογεί τίποτα.",
    ],
    share: [
      "Πώς δίνω τα στοιχεία μου στον φυσικοθεραπευτή ή τον γιατρό;",
      "Στο {entries} ανοίξτε μια καταχώριση και δημιουργήστε από αυτήν τη {sheet} σε PDF, την οποία μπορείτε να μοιραστείτε ή να εκτυπώσετε. Περιέχει μόνο ό,τι καταχωρίσατε εσείς – δεν είναι γνωμάτευση, αλλά βάση για τη συζήτηση.",
    ],
    child: [
      "Μπορώ να χρησιμοποιήσω την εφαρμογή για το παιδί μου;",
      "Ναι. Σε μία εφαρμογή μπορούν να δημιουργηθούν πολλά άτομα, το καθένα με δικές του καταχωρίσεις. Την ευθύνη για τη χρήση την έχουν οι γονείς. Παιδιά και έφηβοι καλό είναι να κάνουν ασκήσεις μόνο μετά από συνεννόηση με γιατρό ή φυσικοθεραπευτή.",
    ],
    devices: [
      "Σε ποιες συσκευές λειτουργεί το Posturo;",
      "Σε iPhone και iPad με iOS 15 ή νεότερο. Μια έκδοση για Android βρίσκεται σε προετοιμασία. Η εφαρμογή δεν χρειάζεται σύνδεση στο διαδίκτυο· μόνο η αγορά και η επαναφορά γίνονται μέσω του καταστήματος.",
    ],
    gestures: [
      "Πώς χειρίζομαι το τρισδιάστατο μοντέλο;",
      "Σύρετε με ένα δάχτυλο για να περιστρέψετε το μοντέλο. Με δύο δάχτυλα μεγεθύνετε, σμικρύνετε και μετακινείτε την εικόνα. Το διπλό πάτημα σάς φέρνει κοντά σε ένα σημείο, ένα δεύτερο διπλό πάτημα σάς επαναφέρει. Ένα πάτημα επιλέγει ένα οστό, έναν μυ ή άλλο μέρος. Την πρώτη φορά η εφαρμογή δείχνει σύντομα αυτές τις κινήσεις και μετά οποτεδήποτε μέσω του «?» πάνω δεξιά στην εικόνα.",
    ],
    deleteA: "Διαγράφονται από τη συσκευή μαζί με την εφαρμογή. Μπορείτε να τα επαναφέρετε μόνο από ένα αρχείο αντιγράφου ασφαλείας ({settings} › {backup}) ή από αντίγραφο ολόκληρης της συσκευής, για παράδειγμα μέσω iCloud. Γι’ αυτό δημιουργήστε αντίγραφο ασφαλείας πριν από τη διαγραφή.",
    restoreA: "Ανοίξτε τις {settings} (γρανάζι) και πατήστε {restore}. Η αγορά είναι συνδεδεμένη με το Apple ID με το οποίο αγοράσατε, στο Android με τον λογαριασμό σας Google.",
  },
  da: {
    langLabel: "Sprog",
    avail: "Til iPhone og iPad · snart i App Store",
    featTitle: "Det kan Posturo",
    feats: [
      ["3D-model","Drej og zoom skelet, muskler og rygsøjle, og tryk på enkelte dele."],
      ["Forstå holdningsafvigelser","Otte afvigelser fra skoliose til hjulbenethed – med forklaring, mulige årsager og de involverede muskler."],
      ["Gem dine egne værdier","Indstil værdier fra din undersøgelsesrapport på skelettet, og gem dem som en dateret registrering."],
      ["Sammenfatning som pdf","Dine oplysninger overskueligt på ét ark – til at give din fysioterapeut eller læge."],
      ["Øvelser","Som animation på modellen, plus egne øvelser fra fysioterapien og en plan med påmindelser."],
      ["Dine data bliver hos dig","Ingen konto, ingen server, ingen sporing. Alt bliver på din enhed."],
    ],
    founderQuote: "Jeg vil bringe faglig viden om holdning ind i hverdagen: gøre det forståeligt, hvor begrænsningerne ligger, og hvilke muligheder der er for at tage fat på dem – sammen med læge eller fysioterapeut.",
    groups: {"kauf":"Køb og pris","bedienung":"Betjening","daten":"Data og sikkerhedskopi","steckbrief":"Registreringer og sammenfatning","gesundheit":"Sundhed og indhold","geraete":"Enheder og sprog"},
    cost: [
      "Hvad koster Posturo?",
      "Download er gratis. Uden køb kan du bruge 3D-modellen, alle holdningsafvigelser, rygsøjlen i detaljer og de første øvelser i hvert område. Den fulde version er et engangskøb uden abonnement. Den låser op for egne registreringer, sammenligningen, sammenfatningen som pdf, alle og egne øvelser, øvelsesplanen og flere personer. Den koster 9,99 €. I lande med anden valuta omregner App Store prisen og viser den før købet.",
    ],
    update: [
      "Mister jeg mine data ved en opdatering?",
      "Nej. En opdatering fra App Store erstatter kun selve appen; registreringer, personer, øvelser og den fulde version bevares. Ændrer en opdatering måden, data gemmes på, flytter appen selv dine data ved første start.",
    ],
    values: [
      "Kan jeg indtaste værdier fra min undersøgelsesrapport?",
      "Ja. På skelettet indstiller du det, du kender – fx Cobb-vinklen ved en skoliose, vinklerne for brystkyfose og lændelordose, et skævt bækken eller en benlængdeforskel, hvis du vil med angivelse af, om den er anatomisk eller funktionel. Det gemmes som en registrering med dato. Appen måler og vurderer ikke noget.",
    ],
    share: [
      "Hvordan giver jeg mine oplysninger til fysioterapeut eller læge?",
      "Under {entries} åbner du en registrering og laver en {sheet} som pdf, som du kan dele eller udskrive. Den indeholder kun det, du selv har indtastet – den er ikke en diagnose, men et grundlag for samtalen.",
    ],
    child: [
      "Kan jeg bruge appen til mit barn?",
      "Ja. I én app kan der oprettes flere personer, hver med egne registreringer. Forældrene har ansvaret for brugen. Børn og unge bør kun lave øvelser efter aftale med læge eller fysioterapeut.",
    ],
    devices: [
      "Hvilke enheder kører Posturo på?",
      "På iPhone og iPad med iOS 15 eller nyere. En Android-version er under forberedelse. Appen kræver ingen internetforbindelse; kun køb og gendannelse går via butikken.",
    ],
    gestures: [
      "Hvordan betjener jeg 3D-modellen?",
      "Stryg med én finger for at dreje modellen. Med to fingre zoomer du ind og ud og flytter udsnittet. Dobbelttryk zoomer tæt ind på et sted, et nyt dobbelttryk zoomer ud igen. Ét tryk vælger en knogle, en muskel eller en anden del. Første gang viser appen kort disse bevægelser, derefter når som helst via »?« øverst til højre i billedet.",
    ],
    deleteA: "De slettes fra enheden sammen med appen. Du kan kun få dem tilbage fra en sikkerhedskopi ({settings} › {backup}) eller fra en sikkerhedskopi af hele enheden, fx via iCloud. Lav derfor en sikkerhedskopi, før du sletter appen.",
    restoreA: "Åbn {settings} (tandhjulet), og tryk på {restore}. Købet er knyttet til det Apple-id, du købte med, på Android til din Google-konto.",
  },
  nb: {
    langLabel: "Språk",
    avail: "For iPhone og iPad · snart i App Store",
    featTitle: "Dette kan Posturo",
    feats: [
      ["3D-modell","Drei og zoom skjelett, muskler og ryggsøyle, og trykk på enkeltdeler."],
      ["Forstå holdningsavvik","Åtte avvik fra skoliose til hjulbeinthet – med forklaring, mulige årsaker og musklene som er involvert."],
      ["Lagre egne verdier","Still inn verdier fra undersøkelsesrapporten din på skjelettet og lagre dem som en datert registrering."],
      ["Sammendrag som PDF","Opplysningene dine oversiktlig på ett ark – til å gi fysioterapeuten eller legen."],
      ["Øvelser","Som animasjon på modellen, i tillegg egne øvelser fra fysioterapien og en plan med påminnelser."],
      ["Dataene blir hos deg","Ingen konto, ingen server, ingen sporing. Alt blir på enheten din."],
    ],
    founderQuote: "Jeg vil bringe fagkunnskap om holdning inn i hverdagen: gjøre det forståelig hvor begrensningene ligger og hvilke muligheter det finnes for å ta tak i dem – sammen med lege eller fysioterapeut.",
    groups: {"kauf":"Kjøp og pris","bedienung":"Bruk","daten":"Data og sikkerhetskopi","steckbrief":"Registreringer og sammendrag","gesundheit":"Helse og innhold","geraete":"Enheter og språk"},
    cost: [
      "Hva koster Posturo?",
      "Nedlastingen er gratis. Uten kjøp kan du bruke 3D-modellen, alle holdningsavvik, ryggsøylen i detalj og de første øvelsene i hvert område. Fullversjonen er et engangskjøp uten abonnement. Den låser opp egne registreringer, sammenligningen, sammendraget som PDF, alle og egne øvelser, øvelsesplanen og flere personer. Den koster 9,99 €. I land med annen valuta regner App Store om prisen og viser den før kjøpet.",
    ],
    update: [
      "Mister jeg dataene mine ved en oppdatering?",
      "Nei. En oppdatering fra App Store erstatter bare selve appen; registreringer, personer, øvelser og fullversjonen beholdes. Endrer en oppdatering måten data lagres på, flytter appen dataene dine selv ved første oppstart.",
    ],
    values: [
      "Kan jeg legge inn verdier fra undersøkelsesrapporten min?",
      "Ja. På skjelettet stiller du inn det du vet – for eksempel Cobb-vinkelen ved skoliose, vinklene for brystkyfose og lendelordose, et skjevt bekken eller en beinlengdeforskjell, om ønskelig med opplysning om den er anatomisk eller funksjonell. Det lagres som en registrering med dato. Appen måler og vurderer ingenting.",
    ],
    share: [
      "Hvordan gir jeg opplysningene mine til fysioterapeut eller lege?",
      "Under {entries} åpner du en registrering og lager et {sheet} som PDF, som du kan dele eller skrive ut. Det inneholder bare det du selv har lagt inn – det er ingen diagnose, men et grunnlag for samtalen.",
    ],
    child: [
      "Kan jeg bruke appen for barnet mitt?",
      "Ja. I én app kan det opprettes flere personer, hver med egne registreringer. Foreldrene har ansvaret for bruken. Barn og unge bør bare gjøre øvelser etter avtale med lege eller fysioterapeut.",
    ],
    devices: [
      "Hvilke enheter kjører Posturo på?",
      "På iPhone og iPad med iOS 15 eller nyere. En Android-versjon er under forberedelse. Appen trenger ingen internettforbindelse; bare kjøp og gjenoppretting går via butikken.",
    ],
    gestures: [
      "Hvordan bruker jeg 3D-modellen?",
      "Sveip med én finger for å dreie modellen. Med to fingre zoomer du inn og ut og flytter utsnittet. Dobbelttrykk zoomer tett inn på et sted, et nytt dobbelttrykk zoomer ut igjen. Ett trykk velger et bein, en muskel eller en annen del. Første gang viser appen disse bevegelsene kort, deretter når som helst via «?» øverst til høyre i bildet.",
    ],
    deleteA: "De slettes fra enheten sammen med appen. Du kan bare få dem tilbake fra en sikkerhetskopi ({settings} › {backup}) eller fra en sikkerhetskopi av hele enheten, for eksempel via iCloud. Lag derfor en sikkerhetskopi før du sletter appen.",
    restoreA: "Åpne {settings} (tannhjulet) og trykk på {restore}. Kjøpet er knyttet til Apple-ID-en du kjøpte med, på Android til Google-kontoen din.",
  },
  fi: {
    langLabel: "Kieli",
    avail: "iPhonelle ja iPadille · pian App Storessa",
    featTitle: "Mitä Posturo osaa",
    feats: [
      ["3D-malli","Käännä ja zoomaa luurankoa, lihaksia ja selkärankaa ja napauta yksittäisiä osia."],
      ["Ryhtipoikkeamien ymmärtäminen","Kahdeksan poikkeamaa skolioosista länkisääriin – selitys, mahdolliset syyt ja osalliset lihakset."],
      ["Omien arvojen tallentaminen","Aseta tutkimuslausuntosi arvot luurankoon ja tallenna ne päivätyksi merkinnäksi."],
      ["Yhteenveto PDF:nä","Tietosi selkeästi yhdellä sivulla – annettavaksi fysioterapeutille tai lääkärille."],
      ["Harjoitukset","Animaationa mallissa, lisäksi omat harjoitukset fysioterapiasta ja suunnitelma muistutuksineen."],
      ["Tietosi pysyvät sinulla","Ei tiliä, ei palvelinta, ei seurantaa. Kaikki pysyy laitteellasi."],
    ],
    founderQuote: "Haluan tuoda ryhtiä koskevan asiantuntijatiedon arkeen: tehdä ymmärrettäväksi, missä rajoitukset ovat ja millaisia mahdollisuuksia niihin puuttumiseen on – yhdessä lääkärin tai fysioterapeutin kanssa.",
    groups: {"kauf":"Osto ja hinta","bedienung":"Käyttö","daten":"Tiedot ja varmuuskopio","steckbrief":"Merkinnät ja yhteenveto","gesundheit":"Terveys ja sisältö","geraete":"Laitteet ja kielet"},
    cost: [
      "Mitä Posturo maksaa?",
      "Lataus on ilmainen. Ilman ostoa voit käyttää 3D-mallia, kaikkia ryhtipoikkeamia, selkärankaa tarkasti ja kunkin alueen ensimmäisiä harjoituksia. Täysversio on kertaosto ilman tilausta. Se avaa omat merkinnät, vertailun, yhteenvedon PDF:nä, kaikki ja omat harjoitukset, harjoitussuunnitelman ja useat henkilöt. Se maksaa 9,99 €. Maissa, joissa on eri valuutta, App Store muuntaa hinnan ja näyttää sen ennen ostoa.",
    ],
    update: [
      "Katoavatko tietoni päivityksessä?",
      "Eivät. App Storen päivitys korvaa vain itse sovelluksen; merkinnät, henkilöt, harjoitukset ja täysversio säilyvät. Jos päivitys muuttaa tallennustapaa, sovellus siirtää tietosi itse ensimmäisellä käynnistyskerralla.",
    ],
    values: [
      "Voinko syöttää arvoja tutkimuslausunnostani?",
      "Kyllä. Luurangossa asetat sen, minkä tiedät – esimerkiksi skolioosin Cobbin kulman, rintarangan kyfoosin ja lannerangan lordoosin kulmat, lantion vinouden tai alaraajojen pituuseron, halutessasi tiedolla siitä, onko se anatominen vai toiminnallinen. Se tallennetaan päivätyksi merkinnäksi. Sovellus ei mittaa eikä arvioi mitään.",
    ],
    share: [
      "Miten annan tietoni fysioterapeutille tai lääkärille?",
      "Avaa kohdassa {entries} merkintä ja luo siitä {sheet} PDF:nä, jonka voit jakaa tai tulostaa. Se sisältää vain sen, mitä olet itse syöttänyt – se ei ole lausunto vaan keskustelun pohja.",
    ],
    child: [
      "Voinko käyttää sovellusta lapselleni?",
      "Kyllä. Yhteen sovellukseen voi luoda useita henkilöitä, kullekin omat merkinnät. Vastuu käytöstä on vanhemmilla. Lasten ja nuorten kannattaa tehdä harjoituksia vasta lääkärin tai fysioterapeutin kanssa sovittuaan.",
    ],
    devices: [
      "Millä laitteilla Posturo toimii?",
      "iPhonella ja iPadilla, joissa on iOS 15 tai uudempi. Android-versio on valmisteilla. Sovellus ei tarvitse internetyhteyttä; vain osto ja palautus kulkevat kaupan kautta.",
    ],
    gestures: [
      "Miten käytän 3D-mallia?",
      "Pyyhkäise yhdellä sormella kääntääksesi mallia. Kahdella sormella lähennät, loitonnat ja siirrät näkymää. Kaksoisnapautus vie lähelle kohtaa, toinen kaksoisnapautus takaisin. Yksi napautus valitsee luun, lihaksen tai muun osan. Ensimmäisellä kerralla sovellus näyttää nämä eleet lyhyesti, sen jälkeen milloin tahansa kuvan oikean yläkulman ”?”-painikkeesta.",
    ],
    deleteA: "Ne poistetaan laitteelta sovelluksen mukana. Saat ne takaisin vain varmuuskopiotiedostosta ({settings} › {backup}) tai koko laitteen varmuuskopiosta, esimerkiksi iCloudin kautta. Tee siksi varmuuskopio ennen poistamista.",
    restoreA: "Avaa {settings} (hammasratas) ja napauta {restore}. Osto on sidottu Apple ID:hen, jolla ostit, Androidilla Google-tiliisi.",
  },
  cs: {
    langLabel: "Jazyk",
    avail: "Pro iPhone a iPad · brzy v App Storu",
    featTitle: "Co Posturo umí",
    feats: [
      ["3D model","Otáčejte a přibližujte kostru, svaly a páteř a klepejte na jednotlivé části."],
      ["Porozumět vadám držení těla","Osm vad od skoliózy po nohy do O – s vysvětlením, možnými příčinami a zapojenými svaly."],
      ["Zaznamenat vlastní hodnoty","Nastavte na kostře hodnoty ze své lékařské zprávy a uložte je jako záznam s datem."],
      ["Přehled v PDF","Vaše údaje přehledně na jednom listu – pro fyzioterapeuta nebo lékaře."],
      ["Cviky","Jako animace na modelu, k tomu vlastní cviky z fyzioterapie a plán s připomínkami."],
      ["Data zůstávají u vás","Žádný účet, žádný server, žádné sledování. Vše zůstává ve vašem zařízení."],
    ],
    founderQuote: "Chci přinést odborné znalosti o držení těla do každodenního života: srozumitelně ukázat, kde jsou omezení a jaké jsou možnosti, jak s nimi pracovat – společně s lékařem nebo fyzioterapeutem.",
    groups: {"kauf":"Nákup a cena","bedienung":"Ovládání","daten":"Data a záloha","steckbrief":"Záznamy a přehled","gesundheit":"Zdraví a obsah","geraete":"Zařízení a jazyky"},
    cost: [
      "Kolik Posturo stojí?",
      "Stažení je zdarma. Bez nákupu můžete používat 3D model, všechny vady držení těla, podrobnou páteř a první cviky v každé oblasti. Plná verze je jednorázový nákup bez předplatného. Odemyká vlastní záznamy, porovnání, přehled v PDF, všechny i vlastní cviky, plán cvičení a více osob. Stojí 9,99 €. V zemích s jinou měnou App Store cenu přepočítá a ukáže vám ji před nákupem.",
    ],
    update: [
      "Přijdu při aktualizaci o data?",
      "Ne. Aktualizace z App Storu nahrazuje jen samotnou aplikaci; záznamy, osoby, cviky i plná verze zůstávají. Pokud aktualizace změní způsob ukládání, aplikace při prvním spuštění vaše data sama převede.",
    ],
    values: [
      "Mohu zadat hodnoty ze své lékařské zprávy?",
      "Ano. Na kostře nastavíte, co znáte – například Cobbův úhel u skoliózy, úhly hrudní kyfózy a bederní lordózy, šikmou pánev nebo rozdíl délky dolních končetin, případně s údajem, zda je anatomický, nebo funkční. Uloží se to jako záznam s datem. Aplikace nic neměří ani nehodnotí.",
    ],
    share: [
      "Jak předám své údaje fyzioterapeutovi nebo lékaři?",
      "V části {entries} otevřete záznam a vytvořte z něj {sheet} v PDF, který můžete sdílet nebo vytisknout. Obsahuje jen to, co jste sami zadali – není to lékařský nález, ale podklad pro rozhovor.",
    ],
    child: [
      "Mohu aplikaci používat pro své dítě?",
      "Ano. V jedné aplikaci lze vytvořit více osob, každou s vlastními záznamy. Za používání odpovídají rodiče. Děti a dospívající by měli cvičit až po konzultaci s lékařem nebo fyzioterapeutem.",
    ],
    devices: [
      "Na jakých zařízeních Posturo běží?",
      "Na iPhonu a iPadu se systémem iOS 15 nebo novějším. Verze pro Android se připravuje. Aplikace nepotřebuje připojení k internetu; jen nákup a obnovení probíhají přes obchod.",
    ],
    gestures: [
      "Jak ovládám 3D model?",
      "Táhnutím jedním prstem model otáčíte. Dvěma prsty přibližujete, oddalujete a posouváte výřez. Dvojité klepnutí přiblíží místo zblízka, další dvojité klepnutí vrátí zpět. Jedno klepnutí vybere kost, sval nebo jinou část. Při prvním otevření vám aplikace tato gesta krátce ukáže, později kdykoli přes „?“ vpravo nahoře v obraze.",
    ],
    deleteA: "Smažou se ze zařízení spolu s aplikací. Získat je zpět můžete jen ze souboru zálohy ({settings} › {backup}) nebo ze zálohy celého zařízení, například přes iCloud. Před smazáním si proto vytvořte zálohu.",
    restoreA: "Otevřete {settings} (ozubené kolo) a klepněte na {restore}. Nákup je vázán na Apple ID, se kterým jste nakupovali, na Androidu na váš účet Google.",
  },
  hu: {
    langLabel: "Nyelv",
    avail: "iPhone-ra és iPadre · hamarosan az App Store-ban",
    featTitle: "Mire képes a Posturo",
    feats: [
      ["3D-modell","Forgassa és nagyítsa a csontvázat, az izmokat és a gerincet, és koppintson az egyes részekre."],
      ["A rendellenességek megértése","Nyolc testtartási rendellenesség a gerincferdüléstől az O-lábig – magyarázattal, lehetséges okokkal és az érintett izmokkal."],
      ["Saját értékek rögzítése","Állítsa be a csontvázon a leleteiből származó értékeket, és mentse dátummal ellátott bejegyzésként."],
      ["Összefoglaló PDF-ben","Adatai áttekinthetően egy lapon – gyógytornásznak vagy orvosnak átadva."],
      ["Gyakorlatok","Animációként a modellen, emellett saját gyakorlatok a gyógytornáról és terv emlékeztetőkkel."],
      ["Az adatai Önnél maradnak","Nincs fiók, nincs szerver, nincs követés. Minden az Ön készülékén marad."],
    ],
    founderQuote: "Szeretném a testtartásról szóló szakmai tudást a mindennapokba vinni: érthetővé tenni, hol vannak a korlátok, és milyen lehetőségek vannak a kezelésükre – orvossal vagy gyógytornásszal együtt.",
    groups: {"kauf":"Vásárlás és ár","bedienung":"Kezelés","daten":"Adatok és biztonsági mentés","steckbrief":"Bejegyzések és összefoglaló","gesundheit":"Egészség és tartalom","geraete":"Készülékek és nyelvek"},
    cost: [
      "Mennyibe kerül a Posturo?",
      "A letöltés ingyenes. Vásárlás nélkül használhatja a 3D-modellt, az összes testtartási rendellenességet, a részletes gerincet és területenként az első gyakorlatokat. A teljes verzió egyszeri vásárlás, előfizetés nélkül. Feloldja a saját bejegyzéseket, az összehasonlítást, az összefoglalót PDF-ben, az összes és a saját gyakorlatokat, a gyakorlattervet és több személy kezelését. Ára 9,99 €. Más pénznemű országokban az App Store átváltja az árat, és vásárlás előtt megmutatja.",
    ],
    update: [
      "Elvesznek az adataim frissítéskor?",
      "Nem. Az App Store-ból érkező frissítés csak magát az alkalmazást cseréli le; a bejegyzések, személyek, gyakorlatok és a teljes verzió megmaradnak. Ha egy frissítés megváltoztatja a tárolás módját, az alkalmazás az első indításkor magától átviszi az adatait.",
    ],
    values: [
      "Beírhatok értékeket az orvosi leletemből?",
      "Igen. A csontvázon beállítja, amit tud – például a gerincferdülés Cobb-szögét, a háti kifózis és az ágyéki lordózis szögét, a medence ferdeségét vagy a lábhossz-különbséget, igény szerint azzal együtt, hogy anatómiai vagy funkcionális. Ez dátummal ellátott bejegyzésként mentődik. Az alkalmazás semmit sem mér és nem értékel.",
    ],
    share: [
      "Hogyan adhatom át az adataimat a gyógytornásznak vagy az orvosnak?",
      "A {entries} menüpontban nyisson meg egy bejegyzést, és készítse el belőle az {sheet} PDF-et, amelyet megoszthat vagy kinyomtathat. Csak azt tartalmazza, amit Ön írt be – nem lelet, hanem a beszélgetés alapja.",
    ],
    child: [
      "Használhatom az alkalmazást a gyermekem számára?",
      "Igen. Egy alkalmazásban több személy is létrehozható, mindegyik saját bejegyzésekkel. A használatért a szülők felelnek. Gyermekek és fiatalok csak orvossal vagy gyógytornásszal egyeztetve végezzenek gyakorlatokat.",
    ],
    devices: [
      "Milyen készülékeken fut a Posturo?",
      "iPhone-on és iPaden, iOS 15 vagy újabb rendszerrel. Androidos változat készül. Az alkalmazásnak nincs szüksége internetkapcsolatra; csak a vásárlás és a visszaállítás megy az áruházon keresztül.",
    ],
    gestures: [
      "Hogyan kezelem a 3D-modellt?",
      "Egy ujjal húzva forgatja a modellt. Két ujjal nagyít, kicsinyít és mozgatja a nézetet. Dupla koppintással közel ugrik egy ponthoz, újabb dupla koppintással vissza. Egy koppintás kiválaszt egy csontot, izmot vagy más részt. Első megnyitáskor az alkalmazás röviden megmutatja ezeket a mozdulatokat, később bármikor a kép jobb felső sarkában lévő „?” gombbal.",
    ],
    deleteA: "Az alkalmazással együtt törlődnek a készülékről. Csak egy biztonsági mentésből ({settings} › {backup}) vagy a teljes készülék mentéséből, például iCloudból kaphatja vissza őket. Ezért törlés előtt készítsen biztonsági mentést.",
    restoreA: "Nyissa meg a {settings} menüt (fogaskerék), és koppintson a {restore} lehetőségre. A vásárlás ahhoz az Apple ID-hez kötődik, amellyel vásárolt, Androidon a Google-fiókjához.",
  },
  hr: {
    langLabel: "Jezik",
    avail: "Za iPhone i iPad · uskoro u App Storeu",
    featTitle: "Što Posturo može",
    feats: [
      ["3D model","Okrećite i povećavajte kostur, mišiće i kralježnicu te dodirnite pojedine dijelove."],
      ["Razumjeti poremećaje držanja","Osam poremećaja, od skolioze do O-nogu – s objašnjenjem, mogućim uzrocima i uključenim mišićima."],
      ["Bilježiti vlastite vrijednosti","Postavite na kosturu vrijednosti iz svog nalaza i spremite ih kao zapis s datumom."],
      ["Sažetak kao PDF","Vaši podaci pregledno na jednom listu – za fizioterapeuta ili liječnika."],
      ["Vježbe","Kao animacija na modelu, uz vlastite vježbe iz fizioterapije i plan s podsjetnicima."],
      ["Podaci ostaju kod vas","Bez računa, bez poslužitelja, bez praćenja. Sve ostaje na vašem uređaju."],
    ],
    founderQuote: "Želim stručno znanje o držanju tijela unijeti u svakodnevicu: razumljivo pokazati gdje su ograničenja i koje mogućnosti postoje da se s njima nosi – zajedno s liječnikom ili fizioterapeutom.",
    groups: {"kauf":"Kupnja i cijena","bedienung":"Upravljanje","daten":"Podaci i sigurnosna kopija","steckbrief":"Zapisi i sažetak","gesundheit":"Zdravlje i sadržaj","geraete":"Uređaji i jezici"},
    cost: [
      "Koliko Posturo košta?",
      "Preuzimanje je besplatno. Bez kupnje možete koristiti 3D model, sve poremećaje držanja, detaljnu kralježnicu i prve vježbe u svakom području. Puna verzija jednokratna je kupnja bez pretplate. Otključava vlastite zapise, usporedbu, sažetak kao PDF, sve i vlastite vježbe, plan vježbi i više osoba. Košta 9,99 €. U zemljama s drugom valutom App Store preračunava cijenu i prikazuje je prije kupnje.",
    ],
    update: [
      "Gubim li podatke pri ažuriranju?",
      "Ne. Ažuriranje iz App Storea zamjenjuje samo aplikaciju; zapisi, osobe, vježbe i puna verzija ostaju. Ako ažuriranje promijeni način spremanja, aplikacija pri prvom pokretanju sama prenosi vaše podatke.",
    ],
    values: [
      "Mogu li unijeti vrijednosti iz svog nalaza?",
      "Da. Na kosturu postavljate ono što znate – primjerice Cobbov kut skolioze, kutove torakalne kifoze i lumbalne lordoze, nagnutost zdjelice ili razliku u duljini nogu, po želji s napomenom je li anatomska ili funkcionalna. To se sprema kao zapis s datumom. Aplikacija ništa ne mjeri i ne procjenjuje.",
    ],
    share: [
      "Kako da svoje podatke dam fizioterapeutu ili liječniku?",
      "Pod {entries} otvorite zapis i iz njega izradite {sheet} kao PDF, koji možete podijeliti ili ispisati. Sadrži samo ono što ste sami unijeli – nije nalaz, nego osnova za razgovor.",
    ],
    child: [
      "Mogu li aplikaciju koristiti za svoje dijete?",
      "Da. U jednoj aplikaciji može se stvoriti više osoba, svaka s vlastitim zapisima. Za korištenje su odgovorni roditelji. Djeca i mladi trebali bi vježbati tek nakon savjetovanja s liječnikom ili fizioterapeutom.",
    ],
    devices: [
      "Na kojim uređajima radi Posturo?",
      "Na iPhoneu i iPadu sa sustavom iOS 15 ili novijim. Verzija za Android je u pripremi. Aplikaciji nije potrebna internetska veza; samo kupnja i vraćanje idu preko trgovine.",
    ],
    gestures: [
      "Kako upravljam 3D modelom?",
      "Povlačenjem jednim prstom okrećete model. S dva prsta povećavate, smanjujete i pomičete prikaz. Dvostruki dodir približava mjesto, ponovni dvostruki dodir vraća natrag. Jedan dodir odabire kost, mišić ili drugi dio. Pri prvom otvaranju aplikacija kratko pokazuje te pokrete, a poslije u bilo kojem trenutku preko „?“ gore desno na slici.",
    ],
    deleteA: "Brišu se s uređaja zajedno s aplikacijom. Vratiti ih možete samo iz datoteke sigurnosne kopije ({settings} › {backup}) ili iz sigurnosne kopije cijelog uređaja, primjerice putem iClouda. Zato prije brisanja napravite sigurnosnu kopiju.",
    restoreA: "Otvorite {settings} (zupčanik) i dodirnite {restore}. Kupnja je vezana uz Apple ID s kojim ste kupili, na Androidu uz vaš Google račun.",
  },
  id: {
    langLabel: "Bahasa",
    avail: "Untuk iPhone dan iPad · segera hadir di App Store",
    featTitle: "Yang bisa dilakukan Posturo",
    feats: [
      ["Model 3D","Putar dan perbesar kerangka, otot, dan tulang belakang, lalu ketuk bagian tertentu."],
      ["Memahami gangguan postur","Delapan gangguan dari skoliosis hingga kaki O – dengan penjelasan, kemungkinan penyebab, dan otot yang terlibat."],
      ["Mencatat nilai sendiri","Atur nilai dari hasil pemeriksaan Anda pada kerangka dan simpan sebagai entri bertanggal."],
      ["Ringkasan sebagai PDF","Informasi Anda tertata rapi dalam satu halaman – untuk diberikan kepada fisioterapis atau dokter."],
      ["Latihan","Sebagai animasi pada model, ditambah latihan Anda sendiri dari fisioterapi dan jadwal dengan pengingat."],
      ["Data tetap pada Anda","Tanpa akun, tanpa server, tanpa pelacakan. Semuanya tetap di perangkat Anda."],
    ],
    founderQuote: "Saya ingin membawa pengetahuan ahli tentang postur ke dalam kehidupan sehari-hari: membuatnya mudah dipahami di mana keterbatasannya dan apa saja kemungkinan untuk mengatasinya – bersama dokter atau fisioterapis Anda.",
    groups: {"kauf":"Pembelian dan harga","bedienung":"Penggunaan","daten":"Data dan cadangan","steckbrief":"Entri dan ringkasan","gesundheit":"Kesehatan dan konten","geraete":"Perangkat dan bahasa"},
    cost: [
      "Berapa harga Posturo?",
      "Unduhannya gratis. Tanpa pembelian Anda dapat memakai model 3D, semua gangguan postur, tulang belakang secara rinci, dan latihan pertama di setiap area. Versi lengkap adalah pembelian sekali tanpa langganan. Versi ini membuka entri sendiri, perbandingan, ringkasan sebagai PDF, semua latihan dan latihan sendiri, jadwal latihan, dan beberapa orang. Harganya €9,99. Di negara dengan mata uang lain, App Store mengonversi harga dan menampilkannya sebelum Anda membeli.",
    ],
    update: [
      "Apakah data saya hilang saat pembaruan?",
      "Tidak. Pembaruan dari App Store hanya mengganti aplikasinya; entri, orang, latihan, dan versi lengkap tetap ada. Jika pembaruan mengubah cara penyimpanan, aplikasi memindahkan data Anda sendiri saat pertama kali dibuka.",
    ],
    values: [
      "Bisakah saya memasukkan nilai dari hasil pemeriksaan saya?",
      "Bisa. Pada kerangka Anda mengatur apa yang Anda ketahui – misalnya sudut Cobb skoliosis, sudut kifosis toraks dan lordosis lumbal, kemiringan panggul, atau perbedaan panjang kaki, bila ingin dengan keterangan apakah anatomis atau fungsional. Semua itu disimpan sebagai entri bertanggal. Aplikasi tidak mengukur atau menilai apa pun.",
    ],
    share: [
      "Bagaimana cara memberikan informasi saya kepada fisioterapis atau dokter?",
      "Di {entries}, buka sebuah entri dan buat {sheet} sebagai PDF, yang dapat Anda bagikan atau cetak. Isinya hanya apa yang Anda masukkan sendiri – bukan hasil pemeriksaan medis, melainkan dasar untuk berdiskusi.",
    ],
    child: [
      "Bisakah saya memakai aplikasi ini untuk anak saya?",
      "Bisa. Dalam satu aplikasi dapat dibuat beberapa orang, masing-masing dengan entrinya sendiri. Orang tua bertanggung jawab atas penggunaannya. Anak-anak dan remaja sebaiknya melakukan latihan hanya setelah berkonsultasi dengan dokter atau fisioterapis.",
    ],
    devices: [
      "Di perangkat apa Posturo berjalan?",
      "Di iPhone dan iPad dengan iOS 15 atau lebih baru. Versi Android sedang disiapkan. Aplikasi tidak memerlukan koneksi internet; hanya pembelian dan pemulihan yang melalui toko aplikasi.",
    ],
    gestures: [
      "Bagaimana cara menggunakan model 3D?",
      "Geser dengan satu jari untuk memutar model. Dengan dua jari Anda memperbesar, memperkecil, dan menggeser tampilan. Ketuk dua kali untuk mendekat ke suatu titik, ketuk dua kali lagi untuk kembali. Satu ketukan memilih tulang, otot, atau bagian lain. Saat pertama kali dibuka, aplikasi menampilkan gerakan ini sebentar, selanjutnya kapan saja lewat “?” di kanan atas gambar.",
    ],
    deleteA: "Data ikut terhapus dari perangkat bersama aplikasi. Anda hanya dapat memulihkannya dari file cadangan ({settings} › {backup}) atau dari cadangan seluruh perangkat, misalnya melalui iCloud. Karena itu, buat cadangan sebelum menghapus aplikasi.",
    restoreA: "Buka {settings} (ikon roda gigi) lalu ketuk {restore}. Pembelian terhubung ke Apple ID yang Anda gunakan saat membeli, di Android ke akun Google Anda.",
  },
  fa: {
    langLabel: "زبان",
    avail: "برای iPhone و iPad · به‌زودی در App Store",
    featTitle: "Posturo چه می‌کند",
    feats: [
      ["مدل سه‌بعدی","اسکلت، عضلات و ستون فقرات را بچرخانید، بزرگ کنید و روی بخش‌ها ضربه بزنید."],
      ["شناخت ناهنجاری‌های قامتی","هشت ناهنجاری از اسکولیوز تا پای پرانتزی – با توضیح، علت‌های احتمالی و عضلات درگیر."],
      ["ثبت مقادیر خودتان","مقادیر گزارش پزشکی‌تان را روی اسکلت تنظیم کنید و به‌صورت ثبتی تاریخ‌دار ذخیره کنید."],
      ["خلاصه به‌صورت PDF","اطلاعات شما مرتب در یک برگه – برای دادن به فیزیوتراپ یا پزشک."],
      ["تمرین‌ها","به‌صورت انیمیشن روی مدل، به‌علاوهٔ تمرین‌های خودتان از فیزیوتراپی و برنامه‌ای با یادآور."],
      ["داده‌ها نزد شما می‌مانند","بدون حساب، بدون سرور، بدون ردیابی. همه‌چیز روی دستگاه شما می‌ماند."],
    ],
    founderQuote: "می‌خواهم دانش تخصصی دربارهٔ قامت را به زندگی روزمره بیاورم: روشن کنم محدودیت‌ها کجاست و چه راه‌هایی برای رسیدگی به آن‌ها وجود دارد – همراه با پزشک یا فیزیوتراپ.",
    groups: {"kauf":"خرید و قیمت","bedienung":"کار با اپ","daten":"داده‌ها و پشتیبان","steckbrief":"ثبت‌ها و خلاصه","gesundheit":"سلامت و محتوا","geraete":"دستگاه‌ها و زبان‌ها"},
    cost: [
      "Posturo چقدر هزینه دارد؟",
      "دانلود رایگان است. بدون خرید می‌توانید از مدل سه‌بعدی، همهٔ ناهنجاری‌های قامتی، ستون فقرات با جزئیات و نخستین تمرین‌های هر ناحیه استفاده کنید. نسخهٔ کامل یک خرید یک‌باره و بدون اشتراک است. ثبت‌های خودتان، مقایسه، خلاصه به‌صورت PDF، همهٔ تمرین‌ها و تمرین‌های خودتان، برنامهٔ تمرین و چند نفر را باز می‌کند. قیمت آن 9.99 یورو است. در کشورهایی با واحد پول دیگر، App Store قیمت را تبدیل می‌کند و پیش از خرید نشان می‌دهد.",
    ],
    update: [
      "آیا با به‌روزرسانی داده‌هایم از بین می‌روند؟",
      "خیر. به‌روزرسانی از App Store فقط خود اپ را جایگزین می‌کند؛ ثبت‌ها، افراد، تمرین‌ها و نسخهٔ کامل حفظ می‌شوند. اگر به‌روزرسانی شیوهٔ ذخیره‌سازی را تغییر دهد، اپ در نخستین اجرا داده‌های شما را خودش منتقل می‌کند.",
    ],
    values: [
      "آیا می‌توانم مقادیر گزارش پزشکی‌ام را وارد کنم؟",
      "بله. روی اسکلت آنچه را می‌دانید تنظیم می‌کنید – مثلاً زاویهٔ کاب در اسکولیوز، زاویه‌های کیفوز پشتی و لوردوز کمری، کجی لگن یا اختلاف طول پاها، در صورت تمایل با ذکر اینکه آناتومیک است یا عملکردی. این به‌صورت ثبتی تاریخ‌دار ذخیره می‌شود. اپ هیچ چیزی را اندازه نمی‌گیرد یا ارزیابی نمی‌کند.",
    ],
    share: [
      "چطور اطلاعاتم را به فیزیوتراپ یا پزشک بدهم؟",
      "در {entries} یک ثبت را باز کنید و از آن {sheet} را به‌صورت PDF بسازید که می‌توانید هم‌رسانی یا چاپ کنید. فقط شامل چیزهایی است که خودتان وارد کرده‌اید – گزارش پزشکی نیست، بلکه پایه‌ای برای گفت‌وگو است.",
    ],
    child: [
      "آیا می‌توانم از اپ برای فرزندم استفاده کنم؟",
      "بله. در یک اپ می‌توان چند نفر تعریف کرد، هرکدام با ثبت‌های خودش. مسئولیت استفاده با والدین است. کودکان و نوجوانان بهتر است فقط پس از مشورت با پزشک یا فیزیوتراپ تمرین کنند.",
    ],
    devices: [
      "Posturo روی چه دستگاه‌هایی کار می‌کند؟",
      "روی iPhone و iPad با iOS 15 یا جدیدتر. نسخهٔ Android در دست آماده‌سازی است. اپ به اینترنت نیاز ندارد؛ فقط خرید و بازیابی از طریق فروشگاه انجام می‌شود.",
    ],
    gestures: [
      "چطور با مدل سه‌بعدی کار کنم؟",
      "با یک انگشت بکشید تا مدل بچرخد. با دو انگشت بزرگ‌نمایی، کوچک‌نمایی و جابه‌جایی تصویر را انجام می‌دهید. دو ضربه به نقطه‌ای نزدیک می‌شود و دو ضربهٔ دوباره برمی‌گرداند. یک ضربه استخوان، عضله یا بخش دیگری را انتخاب می‌کند. بار اول اپ این حرکت‌ها را کوتاه نشان می‌دهد و بعد هر زمان از طریق «?» بالا سمت راست تصویر.",
    ],
    deleteA: "همراه با اپ از دستگاه حذف می‌شوند. فقط از یک فایل پشتیبان ({settings} › {backup}) یا از پشتیبان کل دستگاه، مثلاً از طریق iCloud، می‌توانید آن‌ها را برگردانید. پس پیش از حذف، پشتیبان بگیرید.",
    restoreA: "{settings} (چرخ‌دنده) را باز کنید و روی {restore} ضربه بزنید. خرید به Apple ID ای که با آن خریده‌اید و در Android به حساب Google شما وابسته است.",
  },
  vi: {
    langLabel: "Ngôn ngữ",
    avail: "Dành cho iPhone và iPad · sắp có trên App Store",
    featTitle: "Posturo làm được gì",
    feats: [
      ["Mô hình 3D","Xoay, phóng to bộ xương, cơ bắp và cột sống, chạm vào từng bộ phận."],
      ["Hiểu các sai lệch tư thế","Tám sai lệch từ vẹo cột sống đến chân vòng kiềng – kèm giải thích, nguyên nhân có thể và các cơ liên quan."],
      ["Ghi lại giá trị của riêng bạn","Đặt các giá trị từ kết quả khám của bạn trên bộ xương và lưu thành bản ghi có ngày."],
      ["Bản tóm tắt dạng PDF","Thông tin của bạn gọn gàng trên một trang – để đưa cho chuyên viên vật lý trị liệu hoặc bác sĩ."],
      ["Bài tập","Hoạt ảnh trên mô hình, cùng bài tập riêng từ vật lý trị liệu và lịch tập có lời nhắc."],
      ["Dữ liệu ở lại với bạn","Không tài khoản, không máy chủ, không theo dõi. Mọi thứ ở lại trên thiết bị của bạn."],
    ],
    founderQuote: "Tôi muốn đưa kiến thức chuyên môn về tư thế vào cuộc sống hằng ngày: giúp dễ hiểu những hạn chế nằm ở đâu và có những cách nào để xử lý chúng – cùng với bác sĩ hoặc chuyên viên vật lý trị liệu.",
    groups: {"kauf":"Mua và giá","bedienung":"Cách sử dụng","daten":"Dữ liệu và sao lưu","steckbrief":"Bản ghi và bản tóm tắt","gesundheit":"Sức khỏe và nội dung","geraete":"Thiết bị và ngôn ngữ"},
    cost: [
      "Posturo giá bao nhiêu?",
      "Tải về miễn phí. Không cần mua, bạn vẫn dùng được mô hình 3D, mọi sai lệch tư thế, cột sống chi tiết và các bài tập đầu tiên của mỗi vùng. Phiên bản đầy đủ là giao dịch mua một lần, không đăng ký định kỳ. Phiên bản này mở khóa bản ghi riêng, phần so sánh, bản tóm tắt dạng PDF, tất cả bài tập và bài tập riêng, lịch tập và nhiều người. Giá 9,99 €. Ở các nước dùng tiền tệ khác, App Store quy đổi giá và hiển thị trước khi bạn mua.",
    ],
    update: [
      "Dữ liệu có bị mất khi cập nhật không?",
      "Không. Bản cập nhật từ App Store chỉ thay thế ứng dụng; bản ghi, người, bài tập và phiên bản đầy đủ vẫn được giữ. Nếu bản cập nhật thay đổi cách lưu trữ, ứng dụng tự chuyển dữ liệu của bạn trong lần mở đầu tiên.",
    ],
    values: [
      "Tôi có thể nhập giá trị từ kết quả khám của mình không?",
      "Có. Trên bộ xương, bạn đặt những gì bạn biết – ví dụ góc Cobb của vẹo cột sống, góc gù ngực và ưỡn thắt lưng, độ nghiêng khung chậu hoặc chênh lệch chiều dài chân, nếu muốn kèm ghi chú là do giải phẫu hay chức năng. Tất cả được lưu thành bản ghi có ngày. Ứng dụng không đo lường hay đánh giá gì.",
    ],
    share: [
      "Làm sao để đưa thông tin cho chuyên viên vật lý trị liệu hoặc bác sĩ?",
      "Trong {entries}, mở một bản ghi và tạo {sheet} dạng PDF để chia sẻ hoặc in. Bản này chỉ chứa những gì bạn tự nhập – không phải kết quả chẩn đoán mà là cơ sở cho cuộc trao đổi.",
    ],
    child: [
      "Tôi có thể dùng ứng dụng cho con mình không?",
      "Có. Trong một ứng dụng có thể tạo nhiều người, mỗi người có bản ghi riêng. Cha mẹ chịu trách nhiệm về việc sử dụng. Trẻ em và thanh thiếu niên chỉ nên tập sau khi đã trao đổi với bác sĩ hoặc chuyên viên vật lý trị liệu.",
    ],
    devices: [
      "Posturo chạy trên thiết bị nào?",
      "Trên iPhone và iPad chạy iOS 15 trở lên. Phiên bản Android đang được chuẩn bị. Ứng dụng không cần kết nối internet; chỉ việc mua và khôi phục đi qua cửa hàng.",
    ],
    gestures: [
      "Tôi điều khiển mô hình 3D thế nào?",
      "Vuốt bằng một ngón tay để xoay mô hình. Dùng hai ngón tay để phóng to, thu nhỏ và di chuyển khung nhìn. Chạm hai lần để phóng sát vào một điểm, chạm hai lần nữa để trở lại. Chạm một lần để chọn xương, cơ hoặc bộ phận khác. Lần đầu mở, ứng dụng hiển thị ngắn các thao tác này, sau đó bất cứ lúc nào qua nút “?” ở góc trên bên phải hình.",
    ],
    deleteA: "Dữ liệu bị xóa khỏi thiết bị cùng với ứng dụng. Bạn chỉ có thể lấy lại từ tệp sao lưu ({settings} › {backup}) hoặc từ bản sao lưu toàn bộ thiết bị, ví dụ qua iCloud. Vì vậy hãy sao lưu trước khi xóa ứng dụng.",
    restoreA: "Mở {settings} (bánh răng) và chạm {restore}. Giao dịch mua gắn với Apple ID bạn đã dùng để mua, trên Android là tài khoản Google của bạn.",
  },
  sq: {
    langLabel: "Gjuha",
    avail: "Për iPhone dhe iPad · së shpejti në App Store",
    featTitle: "Çfarë bën Posturo",
    feats: [
      ["Model 3D","Rrotulloni dhe zmadhoni skeletin, muskujt dhe shtyllën kurrizore dhe prekni pjesë të veçanta."],
      ["Kuptoni devijimet e qëndrimit","Tetë devijime nga skolioza te këmbët në formë O – me shpjegim, shkaqe të mundshme dhe muskujt e përfshirë."],
      ["Shënoni vlerat tuaja","Vendosni në skelet vlerat nga raporti juaj mjekësor dhe ruajini si regjistrim me datë."],
      ["Fleta si PDF","Të dhënat tuaja qartë në një faqe – për t’ia dhënë fizioterapeutit ose mjekut."],
      ["Ushtrime","Si animacion në model, plus ushtrimet tuaja nga fizioterapia dhe një plan me kujtesa."],
      ["Të dhënat mbeten te ju","Pa llogari, pa server, pa gjurmim. Gjithçka mbetet në pajisjen tuaj."],
    ],
    founderQuote: "Dua ta sjell njohurinë profesionale për qëndrimin e trupit në jetën e përditshme: ta bëj të kuptueshme ku janë kufizimet dhe çfarë mundësish ka për t’i trajtuar – bashkë me mjekun ose fizioterapeutin.",
    groups: {"kauf":"Blerja dhe çmimi","bedienung":"Përdorimi","daten":"Të dhënat dhe kopja rezervë","steckbrief":"Regjistrimet dhe fleta","gesundheit":"Shëndeti dhe përmbajtja","geraete":"Pajisjet dhe gjuhët"},
    cost: [
      "Sa kushton Posturo?",
      "Shkarkimi është falas. Pa blerje mund të përdorni modelin 3D, të gjitha devijimet e qëndrimit, shtyllën kurrizore në detaje dhe ushtrimet e para në çdo zonë. Versioni i plotë është blerje e njëhershme pa abonim. Ai zhbllokon regjistrimet tuaja, krahasimin, fletën si PDF, të gjitha ushtrimet dhe ato tuajat, planin e ushtrimeve dhe disa persona. Kushton 9,99 €. Në vendet me monedhë tjetër, App Store e konverton çmimin dhe jua tregon para blerjes.",
    ],
    update: [
      "A humbas të dhënat me një përditësim?",
      "Jo. Një përditësim nga App Store zëvendëson vetëm aplikacionin; regjistrimet, personat, ushtrimet dhe versioni i plotë ruhen. Nëse një përditësim ndryshon mënyrën e ruajtjes, aplikacioni i kalon vetë të dhënat tuaja në nisjen e parë.",
    ],
    values: [
      "A mund të fus vlera nga raporti im mjekësor?",
      "Po. Në skelet vendosni atë që dini – për shembull këndin Cobb të një skolioze, këndet e kifozës torakale dhe lordozës lumbare, një pjerrësi të legenit ose një ndryshim në gjatësinë e këmbëve, sipas dëshirës me shënimin nëse është anatomik apo funksional. Ruhet si regjistrim me datë. Aplikacioni nuk mat dhe nuk vlerëson asgjë.",
    ],
    share: [
      "Si t’ia jap të dhënat fizioterapeutit ose mjekut?",
      "Te {entries} hapni një regjistrim dhe krijoni prej tij {sheet} si PDF, të cilën mund ta ndani ose ta printoni. Përmban vetëm atë që keni futur vetë – nuk është diagnozë, por bazë për bisedën.",
    ],
    child: [
      "A mund ta përdor aplikacionin për fëmijën tim?",
      "Po. Në një aplikacion mund të krijohen disa persona, secili me regjistrimet e veta. Përgjegjësia për përdorimin u takon prindërve. Fëmijët dhe adoleshentët duhet të bëjnë ushtrime vetëm pasi të jenë konsultuar me mjekun ose fizioterapeutin.",
    ],
    devices: [
      "Në cilat pajisje funksionon Posturo?",
      "Në iPhone dhe iPad me iOS 15 ose më të ri. Një version për Android është në përgatitje. Aplikacioni nuk ka nevojë për internet; vetëm blerja dhe rikthimi kalojnë përmes dyqanit.",
    ],
    gestures: [
      "Si e përdor modelin 3D?",
      "Rrëshqitni me një gisht për ta rrotulluar modelin. Me dy gishta zmadhoni, zvogëloni dhe zhvendosni pamjen. Prekja e dyfishtë ju afron te një pikë, një prekje e dyfishtë tjetër ju kthen. Një prekje zgjedh një kockë, një muskul ose një pjesë tjetër. Herën e parë aplikacioni i tregon shkurt këto gjeste, më pas kurdo nëpërmjet „?“ lart djathtas në pamje.",
    ],
    deleteA: "Ato fshihen nga pajisja bashkë me aplikacionin. Mund t’i ktheni vetëm nga një skedar kopjeje rezervë ({settings} › {backup}) ose nga kopja rezervë e gjithë pajisjes, për shembull përmes iCloud. Prandaj bëni një kopje rezervë para fshirjes.",
    restoreA: "Hapni {settings} (ingranazhi) dhe prekni {restore}. Blerja lidhet me Apple ID-në me të cilën keni blerë, në Android me llogarinë tuaj Google.",
  },
};

// Die acht bisherigen deutschen Fragen aus support.html, in der Reihenfolge von faq in
// startseiten-texte.js (dort stehen „Arztbesuch“ und „Kauf wiederherstellen“ andersherum als
// früher auf der deutschen Seite). Antworten 1 und 5 ersetzt fragen() durch deleteA/restoreA.
const DE_FAQ = [
  ['Wo werden meine Eingaben gespeichert?', 'Nur auf deinem Gerät. Es gibt kein Konto, keinen Server und keine Synchronisierung. Niemand außer dir hat Zugriff auf diese Angaben – auch wir nicht. Nutzt du die Gerätesicherung deines Handys (iCloud oder Google), sind deine Einträge wie die Daten anderer Apps darin enthalten.'],
  ['Was passiert mit meinen Daten, wenn ich die App lösche?', ''],
  ['Kann ich meine Daten auf ein neues Gerät übertragen?', 'Ja. Exportiere auf dem alten Gerät eine Sicherungsdatei ({settings} › {backup}) und importiere sie auf dem neuen. Die Datei enthält gesundheitsbezogene Angaben – bewahre sie an einem Ort auf, auf den nur du Zugriff hast.'],
  ['Warum zeigt das Diagramm keinen Trend und keine Prognose?', 'Das ist Absicht. Das Diagramm zeigt nur die Werte, die du selbst gespeichert hast, in ihrem zeitlichen Abstand – in einer Farbe, ohne Trendlinie, ohne Vorhersage und ohne Einfärbung nach „besser“ oder „schlechter“. Posturo zeigt, was du gespeichert hast; es bewertet und deutet nichts.'],
  ['Ersetzt die App einen Arztbesuch?', 'Nein. Posturo ist eine Lern- und Visualisierungs-App, kein Medizinprodukt. Sie misst nichts, stellt keine Diagnose und ersetzt keine Untersuchung, Beratung oder Therapie durch qualifiziertes Fachpersonal. Bei Beschwerden wende dich bitte an eine Ärztin, einen Arzt oder eine andere qualifizierte Fachperson.'],
  ['Ich habe die Vollversion auf einem anderen Gerät gekauft. Wie bekomme ich sie zurück?', ''],
  ['Woher stammen die Inhalte?', 'Die Beschreibungen der Fehlhaltungen wurden auf Basis öffentlich zugänglicher Fachquellen zusammengestellt, darunter das MSD Manual, das Patientenportal orthinform der Deutschen Gesellschaft für Orthopädie und Unfallchirurgie, Universitätskliniken sowie das Gesundheitsportal der AOK. Die vollständige Quellenliste findest du in der App unter {settings} › {legal} › {licenses}.'],
  ['In welchen Sprachen gibt es die App?', 'In 29 Sprachen: Deutsch, Englisch, Spanisch, Russisch, Portugiesisch, Polnisch, Französisch, Chinesisch, Japanisch, Italienisch, Türkisch, Koreanisch, Hindi, Arabisch, Ukrainisch, Niederländisch, Schwedisch, Rumänisch, Griechisch, Dänisch, Norwegisch, Finnisch, Tschechisch, Ungarisch, Kroatisch, Indonesisch, Persisch, Vietnamesisch und Albanisch. Umstellen lässt sie sich jederzeit über das Zahnrad.'],
];

// Kacheln als HTML; `esc` und `fill` kommen von der aufrufenden Seite.
const kacheln = (x, esc) =>
  `<section class="features" aria-labelledby="features">
    <h2 id="features">${esc(x.featTitle)}</h2>
    <div class="feature-grid">
${x.feats
  .map(
    ([titel, text], i) =>
      `      <div class="feature"><svg class="feature-icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[KACHELN[i]]}</svg><h3>${esc(titel)}</h3><p>${esc(text)}</p></div>`
  )
  .join('\n')}
    </div>
  </section>`;

// Fragen nach Themen, je Frage ein aufklappbares <details>. `alt` ist die bisherige Liste aus
// startseiten-texte.js (acht Paare in fester Reihenfolge), `x` die Texte dieses Moduls.
const fragen = (x, alt, esc, fill) => {
  const paar = (ref) => {
    if (typeof ref === 'number') {
      const [q, a] = alt[ref];
      // Zwei Antworten sind korrigiert: Löschen (Backup des Geräts) und Wiederherstellen (Android).
      if (ref === 1) return [q, x.deleteA];
      if (ref === 5) return [q, x.restoreA];
      return [q, a];
    }
    return x[ref];
  };
  return FAQ_GRUPPEN.map(
    ([gruppe, refs]) =>
      `    <h3 class="faq-group">${esc(x.groups[gruppe])}</h3>\n` +
      refs
        .map(paar)
        .map(([q, a]) => `    <details class="faq-item">\n      <summary>${esc(q)}</summary>\n      <p>${fill(esc(a))}</p>\n    </details>`)
        .join('\n')
  ).join('\n');
};

module.exports = { T, DE_FAQ, FAQ_GRUPPEN, kacheln, fragen };
