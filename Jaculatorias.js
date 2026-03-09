// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-purple; icon-glyph: pray;

const jaculatorias = [
  "Iesu, mitis et humilis corde, fac cor nostrum secundum cor Tuum!",
  "Sagrado Coração de Jesus, em Vós confio!",
  "Ave Maria Puríssima, sem pecado concebida!",
  "Abba, Pater",
  "Ure igne Sancti Spiritus!",
  "Dominus meus et Deus meus!",
  "Adauge nobis fidem, spem, caritatem!",
  "Gratias tibi ago, pro universis beneficiis tuis, etiam ignotis",
  "Ó Jesus, descanso em ti",
  "Dei perfecta sunt opera!",
  "Deus meus et omnia!",
  "Credo, Domine, sed adiuva incredulitatem meam!",
  "Mater Pulchrae Dilectionis, filios tuos adiuva!",
  "Santa Maria, Spes nostra, Ancilla Domini!",
  "Adeamus cum fidúcia ad Thronum Gloriae ut misericordiam consequamur!",
  "Beata Mater et intacta Virgo",
  "Mater, monstra te esse Matrem!",
  "Meu Pai e Senhor!",
  "Ut iumentum factus sum apud te, et ego semper tecum!",
  "Quia Tu es, Deus, fortitudo mea!",
  "Domine tu omnia nosti, Tu scis quia amo te!",
  "Domine, quid me vis facere?",
  "Jesus, almas! ... Almas de apóstolo! São para Ti, para a tua glória",
  "Por causa de tua palavra, lançarei a rede!",
  "Regina Apostolorum",
  "Doce Coração de Jesus, sede meu Amor!",
  "Doce Coração de Maria, sede a minha salvação!",
  "Domine, ut videam! Domine, ut sit!",
  "Domina ut sit!",
  "Omnes cum Petro ad Iesum per Mariam",
  "Deo omnis gloria!",
  "Regnare Christum volumus!",
  "Omnia in bonum",
  "Sou filho de Deus",
  "Faça-se, cumpra-se, seja louvada e eternamente glorificada a justíssima e amabilíssima Vontade de Deus sobre todas as coisas. – Assim seja. – Assim seja",
  "Fiat! Serviam!",
  "Tu o queres, Senhor? ... Eu também o quero!",
  "Ó meu Deus: cada dia me sinto menos seguro de mim e mais seguro de Ti!",
  "Cor Mariae Dulcissimum, iter para tutum!",
  "Cor Iesu Sacratissimum, dona nobis pacem!",
  "Cor Iesum Sacratissimum et Misericors, dona nobis pacem!",
  "Senhor meu Deus: em tuas mãos abandono o passado e o presente e o futuro, o pequeno e o grande, o pouco e o muito, o temporal e o eterno!",
  "Domine, fac cum servo tuo secundum magnam misericordiam tuam!",
  "Si Deus nobiscum, quis contra nos?",
  "Clama, ne cesses!",
  "Sancta Trinitas, ut inimicus Sanctae Ecclesiae humiliare digneris. Te rogamus audi nos!",
  "Senhor, Santa Maria, que o tempo da prova seja curto! Sancta Maria, Refugium nostrum et Virtus!",
  "São José, nosso Pai e Senhor, bendize a todos os filhos da Igreja de Deus!",
  "Domine ut videam, ut videamus, ut videant!",
  "Vultum tuum, Domine, requiram!",
  "Pater meus usque modo operatur, et ego operor.",
  "Deus é milimétrico",
  "Me oportet operari opera ejus qui misit me, donec dies est: venit nox, quando nemo potest operari.",
  "Eu não valho nada, não tenho nada, não sou nada. Mas, contigo, Senhor, sou tudo, tenho tudo!",
  "Senhor, que eu tenha os teus olhos, para ter o teu coração.",
  "Todo aquele que não receber o Reino de Deus como uma criança não entrará nele.",
  'Então Jesus perguntou aos discípulos: "Por que sois tão medrosos? Ainda não tendes fé?"',
  "Quando Tu quiseres, como Tu quiseres, e do modo que Tu quiseres",
];

const themes = {
  light: {
    surface: "#FFFFFF",
    surfaceSecondary: "#F5F5F5",
    textPrimary: "#111111",
    textSecondary: "#666666",
    accent: "#AAAAAA",
  },
  dark: {
    surface: "#13161B",
    surfaceSecondary: "#1C2028",
    textPrimary: "#D8DEE8",
    textSecondary: "#94A3B8",
    accent: "#5E6E82",
  },
  black: {
    surface: "#000000",
    surfaceSecondary: "#111111",
    textPrimary: "#FFFFFF",
    textSecondary: "#888888",
    accent: "#555555",
  },
};

const themeName = (args.widgetParameter || "dark").toLowerCase().trim();
const theme = themes[themeName] || themes.dark;

const random = Math.floor(Math.random() * jaculatorias.length);
const text = jaculatorias[random];

if (config.runsInWidget) {
  const widget = createWidget(text);
  Script.setWidget(widget);
} else {
  const widget = createWidget(text);
  await widget.presentMedium();
}

Script.complete();

function createWidget(text) {
  const w = new ListWidget();
  w.setPadding(16, 16, 16, 16);

  const gradient = new LinearGradient();
  gradient.locations = [0, 1];
  gradient.colors = [new Color(theme.surface), new Color(theme.surfaceSecondary)];
  w.backgroundGradient = gradient;

  const cross = w.addText("✝");
  cross.font = Font.systemFont(12);
  cross.textColor = new Color(theme.accent);

  w.addSpacer(6);

  const body = w.addText(text);
  body.font = Font.italicSystemFont(15);
  body.textColor = new Color(theme.textPrimary);
  body.minimumScaleFactor = 0.5;

  w.addSpacer();

  // Tapping the widget shows a new random one
  w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);

  return w;
}
