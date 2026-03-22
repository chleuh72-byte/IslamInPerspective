export const PRAYER_STEPS = [
  {
    id:1, nameAr:'تكبيرة الإحرام', nameFr:"Takbir d'ouverture", icon:'🙌',
    sunni:{ text:"Mains levées à hauteur des oreilles ou des épaules, puis Allahu Akbar.", inv:'اللَّهُ أَكْبَرُ', tr:'Allahu Akbar' },
    shia:{ text:"Mains levées à hauteur du visage, puis Allahu Akbar.", inv:'اللَّهُ أَكْبَرُ', tr:'Allahu Akbar' },
    note:"C'est l'entrée officielle en prière. Point commun entre les deux traditions."
  },
  {
    id:2, nameAr:'دعاء الاستفتاح', nameFr:"Invocation d'ouverture", icon:'📖',
    sunni:{ text:"Invocation recommandée au début de la prière.", inv:'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ', tr:"Subhana Allahuma wa bi-hamdika, wa tabaraka ismuka, wa ta'ala jadduka, wa la ilaha ghayruka" },
    shia:{ text:"Invocation différente, parfois omise dans les prières obligatoires.", inv:'اللَّهُمَّ اجْعَلْنِي مِنْ أَهْلِ الْخُشُوعِ وَالطَّهَارَةِ', tr:"Allahumma aj'alni min ahl al-khushu' wat-tahara" }
  },
  {
    id:3, nameAr:'القيام', nameFr:'Position debout (Qiyam)', icon:'🧍',
    sunni:{ text:"Mains croisées sur la poitrine (droite sur gauche). Position qabd.", inv:'الفاتحة + sourate', tr:"Al-Fatiha suivie d'une sourate" },
    shia:{ text:"Bras relâchés le long du corps. Position sadl.", inv:'الفاتحة + sourate', tr:"Al-Fatiha suivie d'une sourate" }
  },
  {
    id:4, nameAr:'الرُّكوع', nameFr:'Inclinaison (Rukuc)', icon:'🙇',
    sunni:{ text:"Dos parallèle au sol, mains sur les genoux.", inv:'سُبْحَانَ رَبِّيَ الْعَظِيمِ', tr:'Subhana Rabbi al-Azim (x3)' },
    shia:{ text:"Identique. Dos parallèle, mains sur les genoux.", inv:'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', tr:'Subhana Rabbi al-Azim wa bi-hamdih (x1)' }
  },
  {
    id:5, nameAr:'السُّجود', nameFr:'Prosternation (Sujud)', icon:'🤲',
    sunni:{ text:"Front posé sur le tapis de prière.", inv:'سُبْحَانَ رَبِّيَ الْأَعْلَى', tr:'Subhana Rabbi al-Acla (x3)' },
    shia:{ text:"Front posé sur une turba (terre de Karbala).", inv:'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ', tr:'Subhana Rabbi al-Acla wa bi-hamdih (x3)' },
    note:"La Turba est obligatoire chez les chiites. Disque d'argile pure de Karbala."
  },
  {
    id:6, nameAr:'القنوت', nameFr:'Qunut - Invocation debout', icon:'🙏',
    sunni:{ text:"Invocation pratiquée dans certaines prières (Witr, parfois Fajr).", inv:'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ', tr:'Allahumma ihdini fiman hadayt...' },
    shia:{ text:"Invocation obligatoire dans la 2e rak'a de chaque prière.", inv:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً', tr:'Rabbana atina fi d-dunya hasanatan wa fi l-akhirati hasanatan...' },
    note:"Le Qunut est obligatoire chez les chiites. Facultatif selon les écoles sunnites."
  },
  {
    id:7, nameAr:'التَّشَهُّد', nameFr:'Tachahoud complet', icon:'☝️',
    sunni:{ text:"Index levé au moment de la shahada.", inv:'التَّحِيَّاتُ للهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ... أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ', tr:"At-tahiyyatu lillahi... Ashhadu an la ilaha illa Allah wa ashhadu anna Muhammadan rasulu Allah" },
    shia:{ text:"Mains posées à plat sur les cuisses. Pas de geste de l'index.", inv:'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ... اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ', tr:'Ashhadu an la ilaha illa Allah... Allahumma salli ala Muhammad wa Al Muhammad' },
    note:"Le Tachahoud chiite insiste sur la mention de la Famille du Prophète (Al Muhammad)."
  },
  {
    id:8, nameAr:'الصلاة على النبي', nameFr:'Salat sur le Prophete', icon:'🌸',
    sunni:{ text:"Invocation finale après le Tachahoud. Salat Ibrahimiyya.", inv:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ', tr:'Allahumma salli ala Muhammad wa ala Ali Muhammad, kama sallayta ala Ibrahim...' },
    shia:{ text:"Invocation obligatoire dans chaque Tachahoud.", inv:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ', tr:'Allahumma salli ala Muhammad wa Al Muhammad' },
    note:"Les sunnites ajoutent la Salat Ibrahimiyya. Les chiites se concentrent sur la Famille du Prophète."
  },
  {
    id:9, nameAr:'التَّسْليم', nameFr:'Salutation finale (Taslim)', icon:'🤝',
    sunni:{ text:"Deux salutations : tête à droite puis à gauche.", inv:'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ', tr:'As-salamu alaykum wa rahmatu Allah (x2)' },
    shia:{ text:"Une seule salutation vers la droite.", inv:'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ', tr:'As-salamu alaykum wa rahmatu Allahi wa barakatuh (x1)' }
  },
];
