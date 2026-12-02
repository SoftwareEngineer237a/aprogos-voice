const chants = [
  {
    id: 1,
    titre: "Conduis Moi Seigneur",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2016",
    langue: "Français",
    paroles: "paroles/conduis-moi-seigneur.txt",
    tonalité: "Mi",
    audio: ""
  },
  {
    id: 2,
    titre: "T'aimer, Jesus",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2019",
    langue: "Français",
    paroles: "paroles/taimer-jesus.txt",
    tonalité: "Do",
    audio: ""
  },
  {
    id: 3,
    titre: "Onction divines",
    auteur: "Apôtre Guy BAYONG",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/onction-divines.txt",
    tonalité: "Do",
    audio: ""
  },
  {
    id: 4,
    titre: "Veu ma ngul dzoue",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Ewondo",
    paroles: "paroles/veu-ma-ngul-dzoue.txt",
    tonalité: "Do",
    audio: ""
  },
  {
    id: 5,
    titre: "El Adonai",
    auteur: "Apôtre Guy BAYONG",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/el-adonai.txt",
    tonalité: "Mi",
    audio: ""
  },
  {
    id: 6,
    titre: "Freedom",
    auteur: "Benny Emmanuelle",
    annee: "2024",
    langue: "Anglais",
    paroles: "paroles/freedom.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 5,
    titre: "Le grand Boss",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/le-grand-boss.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 8,
    titre: "U Koli",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Bassa",
    paroles: "paroles/u-koli.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 9,
    titre: "Dieu présent",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/dieu-present.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 10,
    titre: "J'aime le nom de Jesus",
    auteur: "Apôtre Guy BAYONG",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/jaime-le-nom-de-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 11,
    titre: "Reçois ma louange",
    auteur: "Apôtre Guy BAYONG",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/recois-ma-louange.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 12,
    titre: "Je suis l'argile",
    auteur: "Apôtre Guy BAYONG",
    annee: "2019",
    langue: "Français",
    paroles: "paroles/je-suis-largile-et-toi-le-potier.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 13,
    titre: "Tu es mon refuge",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/tu-es-mon-refuge.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 14,
    titre: "My God is a king / Eh yaya eh",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2022",
    langue: "Anglais",
    paroles: "paroles/my-god-is-a-king-eh-yaya-eh.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 15,
    titre: "Tu règne dans les cieux",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2017",
    langue: "Français",
    paroles: "paroles/tu-regne-dans-les-cieux.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 16,
    titre: "Oui je crois en toi Seigneur",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/oui-je-crois-en-toi-seigneur.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 17,
    titre: "J'avais décidé",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/javais-decide.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 18,
    titre: "Ti me ngui yon",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Bassa",
    paroles: "paroles/ti-me-ngui-yon.txt",
    tonalité: "Re",
    audio: ""
  },
  {
    id: 19,
    titre: "J'aime ta presence",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/jaime-ta-presence.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 20,
    titre: "Je veux t'aimer plus",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/je-veux-taimer-plus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 21,
    titre: "Gloire gloire",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2018",
    langue: "Français",
    paroles: "paroles/gloire-gloire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 22,
    titre: "Tu mérites la gloire",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/tu-merites-la-gloire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 23,
    titre: "Tu peux le faire",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/tu-peux-le-faire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 24,
    titre: "Jehovah tu es mon refuge sur",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2016",
    langue: "Bassa",
    paroles: "paroles/jehovah-tu-es-mon-refuge-sur.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 25,
    titre: "The Power of ressurection",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2016",
    langue: "Anglais",
    paroles: "paroles/power-of-ressurection.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 26,
    titre: "Prosterné",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/prosterné.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 27,
    titre: "Plus près de toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2019",
    langue: "Français",
    paroles: "paroles/plus-pres-de-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 28,
    titre: "L'Éternel est mon Berger",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2019",
    langue: "Français",
    paroles: "paroles/leternel-est-mon-berger.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 29,
    titre: "Quand tu es là",
    auteur: "Chantre Agréable",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/quand-tu-es-la.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 30,
    titre: "Tu es tout pour moi( en Eyondo)",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/tu-es-tout-pour-moi-en-eyondo.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 31,
    titre: "Règnes",
    auteur: "Chantre Agréable",
    annee: "2016",
    langue: "Français",
    paroles: "paroles/regnes.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 32,
    titre: "Massé mêm",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2016",
    langue: "Bassa",
    paroles: "paroles/masse-mem.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 33,
    titre: "Good God",
    auteur: "Benny Emmanuelle",
    annee: "2020",
    langue: "Anglais",
    paroles: "paroles/good-god.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 34,
    titre: "In His Sanctuary",
    auteur: "Benny Emmanuelle",
    annee: "2016",
    langue: "Anglais",
    paroles: "paroles/in-his-sanctuary.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 35,
    titre: "Apprends moi à écouter",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2016",
    langue: "Français",
    paroles: "paroles/apprends-moi-a-ecouter.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 36,
    titre: "Ta présence est ma force",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/ta-presence-est-ma-force.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 37,
    titre: "Ngeda mgwen wem",
    auteur: "NGO NLEND Marie Solange",
    annee: "2002",
    langue: "Bassa",
    paroles: "paroles/ngeda-mgwen-wem.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 38,
    titre: "Take it all",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Anglais",
    paroles: "paroles/take-it-all.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 39,
    titre: "I need you Jesus",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Anglais",
    paroles: "paroles/i-need-you-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 40,
    titre: "Sois fidèle",
    auteur: "Apôtre Guy BAYONG",
    annee: "2011",
    langue: "Français",
    paroles: "paroles/sois-fidele-jusquau-bout.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 41,
    titre: "Inonde moi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2013",
    langue: "Français",
    paroles: "paroles/inonde-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 42,
    titre: "Dieu qui peut tout",
    auteur: "Apôtre Guy BAYONG",
    annee: "2019",
    langue: "Français",
    paroles: "paroles/dieu-qui-peut-tout.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 43,
    titre: "Le saint est la",
    auteur: "Apôtre Guy BAYONG",
    annee: "2017",
    langue: "Français",
    paroles: "paroles/le-saint-est-la.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 44,
    titre: "Juste pour moi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2016",
    langue: "Français",
    paroles: "paroles/juste-pour-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 45,
    titre: "tu es Yahweh",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2019",
    langue: "Français",
    paroles: "paroles/tu-es-yahweh.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 46,
    titre: "Jesus, roi de ma vie",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2019",
    langue: "Français",
    paroles: "paroles/jesus-roi-de-ma-vie.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 47,
    titre: "Lipem li ba ni we",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2019",
    langue: "Bassa",
    paroles: "paroles/lipem-li-ba-ni-we.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 48,
    titre: "Je t'adore",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/je-tadore.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 49,
    titre: "Tel que je suis",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/tel-que-je-suis.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 50,
    titre: "Only you are my father",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2018",
    langue: "Anglais",
    paroles: "paroles/only-you-are-my-father.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 51,
    titre: "Mon bien",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/mon-bien.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 52,
    titre: "Roi éternel vis à jamais",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2019",
    langue: "Français",
    paroles: "paroles/roi-eternel-vis-a-jamais.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 53,
    titre: "Seigneur Merci",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/seigneur-merci.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 54,
    titre: "I will give every thing for you",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2020",
    langue: "Anglais",
    paroles: "paroles/i-will-give-every-thing-for-you.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 55,
    titre: "I praise you",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2018",
    langue: "Anglais",
    paroles: "paroles/i-praise-you.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 56,
    titre: "Tu es jehovah",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/tu-es-jehovah.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 57,
    titre: "Worthy to be praise",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Anglais",
    paroles: "paroles/worthy-to-be-praise.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 58,
    titre: "Je l'ai rencontré",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2018",
    langue: "Français",
    paroles: "paroles/je-lai-rencontre.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 59,
    titre: "Je te cherirai toujours",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/je-te-cherirai-toujours.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 60,
    titre: "Près de toi",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/pres-de-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 61,
    titre: "Je ne veux adorer que toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/je-ne-veux-adorer-que-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 62,
    titre: "Mon ame te cherche",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/mon-ame-te-cherche.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 63,
    titre: "Crois seulement",
    auteur: "Chantre Agréable",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/crois-seulement.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 64,
    titre: "Tu es ma lumiere",
    auteur: "Chantre Agréable",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/tu-es-ma-lumiere.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 65,
    titre: "Tu es tout pour moi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/tu-es-tout-pour-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 66,
    titre: "Attaché à toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/attache-a-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 67,
    titre: "Car ton nom est saint",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/car-ton-nom-est-saint.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 68,
    titre: "Ton nom est au-dessus de tout",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/ton-nom-est-au-dessus-de-tout.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 69,
    titre: "Ce dont mon coeur a besoin",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2010",
    langue: "Français",
    paroles: "paroles/ce-dont-mon-coeur-a-besoin.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 70,
    titre: "Mon ame t'adore",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/mon-ame-tadore.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 71,
    titre: "Tu es bon",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/tu-es-bon.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 72,
    titre: "Reveles toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/reveles-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 73,
    titre: "Tu as pris ma place",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/tu-as-pris-ma-place.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 74,
    titre: "Come fill my heart lord",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Anglais",
    paroles: "paroles/come-fill-my-heart-lord.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 75,
    titre: "Ton nom est fidèle",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/ton-nom-est-fidele.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 76,
    titre: "Tu es digne",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/tu-es-digne.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 77,
    titre: "Père tu l'as fait pour moi",
    auteur: "Apôtre Guy BAYONG",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/pere-tu-las-fait-pour-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 78,
    titre: "Je ne suis rien sans toi",
    auteur: "Maleine Mvele",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/je-ne-suis-rien-sans-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 79,
    titre: "You are powerful Jesus",
    auteur: "Françoise Gwather",
    annee: "2020",
    langue: "Anglais",
    paroles: "paroles/you-are-powerful-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 80,
    titre: "Laisse moi entrer",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/laisse-moi-entrer.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 81,
    titre: "Un chant s'élève",
    auteur: "Chantre Agréable",
    annee: "2019",
    langue: "Français",
    paroles: "paroles/un-chant-seleve.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 82,
    titre: "Je m'abandonne à toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/je-mabandonne-a-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 83,
    titre: "C'est toi le soleil",
    auteur: "Chantre Agréable",
    annee: "2018",
    langue: "Français",
    paroles: "paroles/cest-toi-le-soleil.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 84,
    titre: "Reveilles moi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/reveille-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 85,
    titre: "Juste te plaire",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/juste-te-plaire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 86,
    titre: "Me voici",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/me-voici.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 87,
    titre: "Here I am",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Anglais",
    paroles: "paroles/here-i-am.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 88,
    titre: "Je travail et je recolte",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/je-travail-et-je-recolte.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 89,
    titre: "Merci Merci (Enfants)",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/merci-merci-enfants.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 90,
    titre: "Donnes moi la foi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/donne-moi-la-foi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 91,
    titre: "J'ai faim de toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2001",
    langue: "Français",
    paroles: "paroles/jai-faim-de-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 92,
    titre: "Pas comme les autres",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/pas-comme-les-autres.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 93,
    titre: "Me beges we",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Bassa",
    paroles: "paroles/me-beges-we.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 94,
    titre: "Attires moi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/attires-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 95,
    titre: "Souffle sur nous",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/souffle-sur-nous.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 96,
    titre: "Esprit viens",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/esprit-viens.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 97,
    titre: "Je domine",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/je-domine.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 98,
    titre: "Seigneur de gloire",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/seigneur-de-gloire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 99,
    titre: "Ouvre moi la porte",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/ouvre-moi-la-porte.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 100,
    titre: "Holy Jesus",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Anglais",
    paroles: "paroles/holy-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 101,
    titre: "Les fruits de l'esprit (enfants)",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/les-fruits-de-lesprit-enfants.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 102,
    titre: "Arroses",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/arroses.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 103,
    titre: "Touches moi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2020",
    langue: "Français",
    paroles: "paroles/touche-moi-seigneur.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 104,
    titre: "Pardonnes",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/pardonnes.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 105,
    titre: "Je suis à toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/je-suis-a-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 106,
    titre: "Ouvre les yeux de mon coeur",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/ouvre-les-yeux-de-mon-coeur.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 107,
    titre: "Il y a un nom",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/il-y-a-un-nom.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 108,
    titre: "Alleloua",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/alleloua.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 109,
    titre: "Tu règnes",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/tu-regnes.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 110,
    titre: "Qui ne te craindrait",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/qui-ne-te-craindrait.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 111,
    titre: "Coule en moi",
    auteur: "Chantre Agréable",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/coule-en-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 112,
    titre: "Eleves toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/eleves-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 113,
    titre: "You are my God",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Anglais",
    paroles: "paroles/you-are-my-god.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 114,
    titre: "Your name is Alpha",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Anglais",
    paroles: "paroles/your-name-is-alpha.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 115,
    titre: "Marches avec moi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/marches-avec-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 116,
    titre: "Purifie moi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/purifie-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 117,
    titre: "Je veux etre saint",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/je-veux-etre-saint.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 118,
    titre: "Jesus",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 119,
    titre: "Mut Nupe A Tabe ki we",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Bassa",
    paroles: "paroles/mut-nupe-a-tabe-ki-we.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 120,
    titre: "Sois béni",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/sois-beni.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 121,
    titre: "Laisse moi entrer dans tes parvis",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/laisse-moi-entrer-dans-tes-parvis.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 122,
    titre: "Victory Belong to Jesus",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/victory-belong-to-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 123,
    titre: "Je te fais confiance",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/je-te-fais-confiance.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 124,
    titre: "Emmanuel",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/emmanuel.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 125,
    titre: "Tiens moi par la main",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/tiens-moi-par-la-main.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 126,
    titre: "Tout va bien",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/tout-va-bien.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 127,
    titre: "Tu es souverain",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/tu-es-souverain.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 128,
    titre: "Gloire à l'agneau de Dieu",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Français",
    paroles: "paroles/gloire-a-lagneau-de-dieu.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 129,
    titre: "Reçois l'honneur",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/recois-lhonneur.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 130,
    titre: "Dis juste un mot",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/dis-juste-un-mot.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 131,
    titre: "Oh Lord",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Anglais",
    paroles: "paroles/oh-lord.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 132,
    titre: "I'm waiting for you",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Anglais",
    paroles: "paroles/im-waiting-for-you.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 133,
    titre: "Tu as promis",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/tu-as-promis.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 134,
    titre: "Je me prosterne",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/je-me-prosterne.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 135,
    titre: "Juste en peu de toi",
    auteur: "Benny Emmanuelle",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/juste-en-peu-de-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 136,
    titre: "Plus de toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/plus-de-toi-2.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 137,
    titre: "L'amour de Dieu",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/lamour-de-dieu.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 138,
    titre: "Magnifique en saintété",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/magnifique-en-saintete.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 139,
    titre: "Adonai sois magnifié",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/adonai-sois-magnifie.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 140,
    titre: "Abba",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/abba.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 141,
    titre: "Yeshuah Messiah",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/yeshuah-messiah.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 142,
    titre: "Hosanna eh",
    auteur: "Pasteur Nadine AYISSI",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/hosanna-eh.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 143,
    titre: "Reçois",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/recois-mon-adoration.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 144,
    titre: "Yesu",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Bassa",
    paroles: "paroles/yesu.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 145,
    titre: "Je combats dans la victoire",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/je-combats-dans-la-victoire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 146,
    titre: "Come and take your place",
    auteur: "Benny Emmanuelle",
    annee: "2024",
    langue: "Anglais",
    paroles: "paroles/come-and-take-your-place.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 147,
    titre: "Seul Dieu me suffit",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/seul-dieu-me-suffit.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 148,
    titre: "Fidèle",
    auteur: "Apôtre Paul NKENG",
    annee: "2004",
    langue: "Français",
    paroles: "paroles/fidele.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 149,
    titre: "Ta parole",
    auteur: "Benny Emmanuelle",
    annee: "2019",
    langue: "Français",
    paroles: "paroles/ta-parole.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 150,
    titre: "I worship you",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2021",
    langue: "Anglais",
    paroles: "paroles/i-worship-you.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 151,
    titre: "Lolombi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Bassa",
    paroles: "paroles/lolombi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 152,
    titre: "Ne me laisse pas seule",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/ne-me-laisse-pas-seule.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 153,
    titre: "Liwanda",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Bassa",
    paroles: "paroles/liwanda.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 154,
    titre: "Yeshua",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Bassa",
    paroles: "paroles/yeshua.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 155,
    titre: "Jehovah",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/jehovah.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 156,
    titre: "Je t'aime",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/je-taime.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 157,
    titre: "Le sang de Christ",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/le-sang-de-christ.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 158,
    titre: "Je te remets tout",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/je-te-remets-tout.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 159,
    titre: "Touches moi encore",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2022",
    langue: "Français",
    paroles: "paroles/touches-moi-encore.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 160,
    titre: "Viens à Jesus",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "1998",
    langue: "Français",
    paroles: "paroles/viens-a-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 161,
    titre: "Saint Esprit Descends",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/saint-esprit-descends.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 162,
    titre: "Ton onction dans ma vie",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/ton-onction-dans-ma-vie.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 163,
    titre: "Jesus est bon",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/jesus-est-bon.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 164,
    titre: "Mon coeur t'attends",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/mon-coeur-t-attends.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 165,
    titre: "A l'agneau de Dieu soit toute la gloire",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/a-lagneau-de-dieu-soit-toute-la-gloire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 166,
    titre: "yaweh reçois toute la gloire",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/yaweh-recois-toute-la-gloire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 167,
    titre: "King of glory",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Anglais",
    paroles: "paroles/king-of-glory.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 168,
    titre: "Le meilleur des papas",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/le-meilleur-des-papas.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 169,
    titre: "Jesus ne connait pas l'impossible",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/jesus-ne-connait-pas-l-impossible.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 170,
    titre: "Jesus est vivant",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/jesus-est-vivant.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 171,
    titre: "Hosanna",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/hosanna.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 172,
    titre: "Tu es le Dieu grand",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/tu-es-le-dieu-grand.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 173,
    titre: "Il est assis sur son trone",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/il-est-assis-sur-son-trone.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 174,
    titre: "Rien n'est impossible à Dieu",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/rien-n-est-impossible-à-dieu.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 175,
    titre: "Make me to upgrade",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Anglais",
    paroles: "paroles/make-me-to-upgrade.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 176,
    titre: "J'aime ta presence",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/j-aime-ta-presence2.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 177,
    titre: "Il est là",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/il-est-la.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 178,
    titre: "Prends ta place",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/prends-ta-place.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 179,
    titre: "Quand Jésus est là",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/quand-jesus-est-là.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 180,
    titre: "You are my everything",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/you-are-my-everything.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 181,
    titre: "Il le fera",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/il-le-fera.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 182,
    titre: "Tu es sans pareil",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2023",
    langue: "Français",
    paroles: "paroles/tu-es-sans-pareil.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 183,
    titre: "Tu es fidèle",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/tu-es-fidele.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 184,
    titre: "Recentres moi sur toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/recentres-moi-sur-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 185,
    titre: "Jesus Jesus",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/jesus-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 186,
    titre: "Remplis-moi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/remplis-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 187,
    titre: "The blood of Jesus",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Anglais",
    paroles: "paroles/the-blood-of-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 188,
    titre: "Miracle God",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Anglais",
    paroles: "paroles/miracle-god.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 189,
    titre: "The rock of my life",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Anglais",
    paroles: "paroles/the-rock-of-my-life.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 190,
    titre: "Car tu es le meilleur",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/car-tu-es-le-meilleur.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 191,
    titre: "I trust in you",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Anglais",
    paroles: "paroles/i-trust-in-you.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 192,
    titre: "Je compte sur toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/je-compte-sur-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 193,
    titre: "Aucun autre nom",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/aucun-autre-nom.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 194,
    titre: "A l'agneau",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/a-l-agneau.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 195,
    titre: "Send your fire",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Anglais",
    paroles: "paroles/send-your-fire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 196,
    titre: "Digne de louange",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2024",
    langue: "Français",
    paroles: "paroles/digne-de-louange.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 197,
    titre: "Mon secours",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/mon-secours.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 198,
    titre: "C'est bon pour moi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/c-est-bon-pour-moi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 199,
    titre: "Nous avons la victoire",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/nous-avons-la-victoire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 200,
    titre: "Ton sanctuaire",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/ton-sanctuaire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 201,
    titre: "Je te remercie",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/je-te-remercie.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 202,
    titre: "Deserve the glory",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Anglais",
    paroles: "paroles/deserve-the-glory.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 203,
    titre: "Comme tu es grand",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/comme-tu-es-grand.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 204,
    titre: "Ta volonté",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/ta-volonté.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 205,
    titre: "Hozanna",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/hozanna.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 206,
    titre: "Saint Saint",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/saint-saint.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 207,
    titre: "Elele",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/elele.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 208,
    titre: "Your name is powerful",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Anglais",
    paroles: "paroles/your-name-is-powerful.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 209,
    titre: "Son règne est eternel",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/son-règne-est-éternel.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 210,
    titre: "honneur au père",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/honneur_au_pere.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 211,
    titre: "Esprit saint prends place",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/esprit-saint-prends-place.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 212,
    titre: "A genoux",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/a-genoux.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 213,
    titre: "Sois béni pour qui tu es",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/sois-béni-pour-qui-tu-es.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 214,
    titre: "Ce que je veux c'est toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/ce-que-je-veux-c-est-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 215,
    titre: "La foi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/la-foi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 216,
    titre: "Alleloua Jesus regne a jamais",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/alleloua-jesus-regne-a-jamais.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 217,
    titre: "Emmanuel est là",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/emmanuel-est-la.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 218,
    titre: "Le nom de Jesus",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/le-nom-de-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 219,
    titre: "Le plus beau des noms",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/le-plus-beau-des-noms.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 220,
    titre: "Moi je crois",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/moi-je-crois.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 221,
    titre: "Je veux rester avec toi",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/je-veux-rester-avec-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 222,
    titre: "Ta présence est savoureuse",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/ta-presence-est-savoureuse.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 223,
    titre: "Tu n'as pas ton pareil",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/tu-nas-pas-ton-pareil.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 224,
    titre: "Je me livre",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/je-me-livre.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 225,
    titre: "A tes pieds Seigneur",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/a-tes-pieds-seigneur.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 226,
    titre: "Elohim",
    auteur: "Pasteur Pascale Ngo YETNA",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/elohim.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 227,
    titre: "Mon meilleur ami",
    auteur: "Benny Emmanuelle",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/mon-meilleur-ami.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 228,
    titre: "Amen",
    auteur: "Benny Emmanuelle",
    annee: "2026",
    langue: "Anglais",
    paroles: "paroles/amen.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 229,
    titre: "Fallen in love",
    auteur: "Benny Emmanuelle",
    annee: "2026",
    langue: "Anglais",
    paroles: "paroles/fallen-in-love.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 230,
    titre: "C'est Dieu",
    auteur: "Benny Emmanuelle",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/c-est-dieu.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 231,
    titre: "Prend moi tout Jésus",
    auteur: "Benny Emmanuelle",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/prend-moi-tout-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 232,
    titre: "Fire",
    auteur: "Benny Emmanuelle",
    annee: "2025",
    langue: "Anglais",
    paroles: "paroles/fire.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 233,
    titre: "Have Mercy",
    auteur: "Benny Emmanuelle",
    annee: "2025",
    langue: "Anglais",
    paroles: "paroles/have-mercy.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 234,
    titre: "Il est là",
    auteur: "Benny Emmanuelle",
    annee: "2025",
    langue: "Français",
    paroles: "paroles/il-est-la-benny.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 235,
    titre: "Digne notre Dieu",
    auteur: "Ngo YETNA Pascale",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/digne-notre-dieu.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 236,
    titre: "J'ai mis ma vie en Jésus",
    auteur: "Ngo YETNA Pascale",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/j-ai-mis-ma-vie-en-jesus.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 237,
    titre: "Sans toi",
    auteur: "Ngo YETNA Pascale",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/sans-toi.txt",
    tonalité: "",
    audio: ""
  },
  {
    id: 238,
    titre: "Je te fais confiance 2",
    auteur: "Ngo YETNA Pascale",
    annee: "2026",
    langue: "Français",
    paroles: "paroles/je-te-fais-confiance-2.txt",
    tonalité: "",
    audio: ""
  }
];