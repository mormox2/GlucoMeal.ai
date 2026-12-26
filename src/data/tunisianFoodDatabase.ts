import { FoodItem } from '../types';

export const TUNISIAN_FOOD_DATABASE: FoodItem[] = [
  // ==========================================
  // GROUPE 1 — FÉCULENTS
  // ==========================================
  {
    id: 'fec-01',
    name_fr: 'Pain blanc standard',
    name_ar: 'خبز أبيض',
    name_tn: 'Khobz abyadh',
    category: 'feculents',
    carbs_per_100g: 50,
    protein_per_100g: 8.5,
    fat_per_100g: 1.2,
    fiber_per_100g: 2.7,
    default_portion_g: 50,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 morceau moyen (1/4 de pain ≈ 50 g)',
  },
  {
    id: 'fec-02',
    name_fr: 'Pain complet',
    name_ar: 'خبز كامل / قمح',
    name_tn: 'Khobz nkhala / goumh',
    category: 'feculents',
    carbs_per_100g: 44,
    protein_per_100g: 9.0,
    fat_per_100g: 1.8,
    fiber_per_100g: 6.5,
    default_portion_g: 50,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 tranche ou 1/4 baguette',
  },
  {
    id: 'fec-03',
    name_fr: 'Baguette tunisienne',
    name_ar: 'باغيت',
    name_tn: 'Baguette',
    category: 'feculents',
    carbs_per_100g: 55,
    protein_per_100g: 8.2,
    fat_per_100g: 1.0,
    fiber_per_100g: 2.5,
    default_portion_g: 60,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 quart de baguette (60 g)',
  },
  {
    id: 'fec-04',
    name_fr: 'Pain Tabouna traditionnel',
    name_ar: 'خبز طابونة',
    name_tn: 'Khobz Tabouna',
    category: 'feculents',
    carbs_per_100g: 48,
    protein_per_100g: 8.8,
    fat_per_100g: 2.0,
    fiber_per_100g: 4.2,
    default_portion_g: 75,
    source: 'Table tunisienne de composition',
    confidence_base: 'high',
    serving_unit_description: '1/2 pain tabouna artisanal (75 g)',
  },
  {
    id: 'fec-05',
    name_fr: 'Mlawi tunisien',
    name_ar: 'ملاوي',
    name_tn: 'Mlawi',
    category: 'feculents',
    carbs_per_100g: 47,
    protein_per_100g: 7.5,
    fat_per_100g: 12.0,
    fiber_per_100g: 2.4,
    default_portion_g: 100,
    source: 'Relevé INNT',
    confidence_base: 'medium',
    serving_unit_description: '1 galette mlawi moyenne (100 g)',
  },
  {
    id: 'fec-06',
    name_fr: 'Kesra semoule (Khobz Ftair)',
    name_ar: 'كسرة سميد',
    name_tn: 'Kesra / Khobz mbesses',
    category: 'feculents',
    carbs_per_100g: 46,
    protein_per_100g: 8.0,
    fat_per_100g: 8.5,
    fiber_per_100g: 3.1,
    default_portion_g: 70,
    source: 'INNT Tunis',
    confidence_base: 'medium',
    serving_unit_description: '1 quart de galette (70 g)',
  },
  {
    id: 'fec-07',
    name_fr: 'Couscous (semoule cuite à la vapeur)',
    name_ar: 'كسكسي (حبات مطبوخة)',
    name_tn: 'Kousksi tayeb',
    category: 'feculents',
    carbs_per_100g: 28,
    protein_per_100g: 4.2,
    fat_per_100g: 0.8,
    fiber_per_100g: 1.8,
    default_portion_g: 200,
    source: 'INNT / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 assiette moyenne cuite (200 g)',
  },
  {
    id: 'fec-08',
    name_fr: 'Pâtes cuites (nature)',
    name_ar: 'مقرونة مسلوقة',
    name_tn: 'Makrouna maslouka',
    category: 'feculents',
    carbs_per_100g: 25,
    protein_per_100g: 4.8,
    fat_per_100g: 0.9,
    fiber_per_100g: 1.5,
    default_portion_g: 200,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 bol de pâtes cuites (200 g)',
  },
  {
    id: 'fec-09',
    name_fr: 'Riz blanc cuit',
    name_ar: 'أرز أبيض مطبوخ',
    name_tn: 'Rouz abyadh',
    category: 'feculents',
    carbs_per_100g: 28,
    protein_per_100g: 2.7,
    fat_per_100g: 0.4,
    fiber_per_100g: 0.4,
    default_portion_g: 180,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 tasse moyenne (180 g)',
  },
  {
    id: 'fec-10',
    name_fr: 'Pommes de terre vapeur',
    name_ar: 'بطاطا مسلوقة',
    name_tn: 'Batata maslouka',
    category: 'feculents',
    carbs_per_100g: 17,
    protein_per_100g: 2.0,
    fat_per_100g: 0.1,
    fiber_per_100g: 1.6,
    default_portion_g: 150,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '2 petites pommes de terre (150 g)',
  },
  {
    id: 'fec-11',
    name_fr: 'Frites maison',
    name_ar: 'بطاطا مقلية',
    name_tn: 'Batata maklia',
    category: 'feculents',
    carbs_per_100g: 35,
    protein_per_100g: 3.8,
    fat_per_100g: 14.0,
    fiber_per_100g: 2.8,
    default_portion_g: 120,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 petite portion (120 g)',
  },
  {
    id: 'fec-12',
    name_fr: 'Semoule de blé dur crue',
    name_ar: 'سميد خام',
    name_tn: 'Smida',
    category: 'feculents',
    carbs_per_100g: 72,
    protein_per_100g: 12.0,
    fat_per_100g: 1.5,
    fiber_per_100g: 4.0,
    default_portion_g: 50,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '50 g cru',
  },

  // ==========================================
  // GROUPE 2 — LÉGUMINEUSES
  // ==========================================
  {
    id: 'leg-01',
    name_fr: 'Pois chiches cuits',
    name_ar: 'حمص مسلوق',
    name_tn: 'Hommos tayeb',
    category: 'legumineuses',
    carbs_per_100g: 20,
    protein_per_100g: 8.8,
    fat_per_100g: 2.6,
    fiber_per_100g: 7.6,
    default_portion_g: 100,
    source: 'CIQUAL / INNT',
    confidence_base: 'high',
    serving_unit_description: '1/2 bol égoutté (100 g)',
  },
  {
    id: 'leg-02',
    name_fr: 'Lentilles cuites',
    name_ar: 'عدس مطبوخ',
    name_tn: 'Aades',
    category: 'legumineuses',
    carbs_per_100g: 16,
    protein_per_100g: 9.0,
    fat_per_100g: 0.8,
    fiber_per_100g: 4.5,
    default_portion_g: 120,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 bol moyen (120 g)',
  },
  {
    id: 'leg-03',
    name_fr: 'Haricots blancs cuits (Loubia)',
    name_ar: 'فاصوليا بيضاء / لوبيا',
    name_tn: 'Loubia tayba',
    category: 'legumineuses',
    carbs_per_100g: 17,
    protein_per_100g: 8.2,
    fat_per_100g: 0.6,
    fiber_per_100g: 6.4,
    default_portion_g: 130,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 assiette à sauce (130 g)',
  },
  {
    id: 'leg-04',
    name_fr: 'Fèves fraîches cuites',
    name_ar: 'فول أخضر',
    name_tn: 'Foul akhdhar',
    category: 'legumineuses',
    carbs_per_100g: 11,
    protein_per_100g: 5.6,
    fat_per_100g: 0.4,
    fiber_per_100g: 5.0,
    default_portion_g: 100,
    source: 'INNT',
    confidence_base: 'medium',
    serving_unit_description: '1 poignée cuite (100 g)',
  },
  {
    id: 'leg-05',
    name_fr: 'Fèves sèches cuites (Foul mdammis)',
    name_ar: 'فول مدمس / يابس',
    name_tn: 'Foul yaabes',
    category: 'legumineuses',
    carbs_per_100g: 19,
    protein_per_100g: 7.9,
    fat_per_100g: 0.7,
    fiber_per_100g: 7.0,
    default_portion_g: 120,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 bol (120 g)',
  },
  {
    id: 'leg-06',
    name_fr: 'Petits pois cuits',
    name_ar: 'جلبانة مطبوخة',
    name_tn: 'Jilbana tayba',
    category: 'legumineuses',
    carbs_per_100g: 12,
    protein_per_100g: 5.4,
    fat_per_100g: 0.4,
    fiber_per_100g: 5.2,
    default_portion_g: 100,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 louche moyenne (100 g)',
  },

  // ==========================================
  // GROUPE 3 — PLATS TRADITIONNELS TUNISIENS
  // ==========================================
  {
    id: 'plat-01',
    name_fr: 'Couscous agneau et légumes',
    name_ar: 'كسكسي بلحم الخروف والخضار',
    name_tn: 'Kousksi bel allouch w khodhra',
    category: 'plats',
    carbs_per_100g: 22,
    protein_per_100g: 7.5,
    fat_per_100g: 6.2,
    fiber_per_100g: 2.1,
    default_portion_g: 350,
    source: 'Étude INNT nutrition diabète',
    confidence_base: 'medium',
    serving_unit_description: '1 grand plat individuel garni (350 g)',
  },
  {
    id: 'plat-02',
    name_fr: 'Couscous au poisson',
    name_ar: 'كسكسي بالحوت',
    name_tn: 'Kousksi bel houth',
    category: 'plats',
    carbs_per_100g: 20,
    protein_per_100g: 8.5,
    fat_per_100g: 3.5,
    fiber_per_100g: 1.9,
    default_portion_g: 350,
    source: 'INNT Tunis',
    confidence_base: 'medium',
    serving_unit_description: '1 portion complète avec poisson & piment (350 g)',
  },
  {
    id: 'plat-03',
    name_fr: 'Lablabi tunisien complet (avec œuf & thon)',
    name_ar: 'لبلابي تونسي كامل',
    name_tn: 'Lablabi kemel (thon, adham)',
    category: 'plats',
    carbs_per_100g: 18,
    protein_per_100g: 7.2,
    fat_per_100g: 4.8,
    fiber_per_100g: 3.9,
    default_portion_g: 380,
    source: 'Enquête nutritionnelle tunisienne',
    confidence_base: 'medium',
    serving_unit_description: '1 bol traditionnel (pois chiches + pain rassis trempé, 380 g)',
  },
  {
    id: 'plat-04',
    name_fr: 'Ojja merguez aux œufs',
    name_ar: 'عجة بالمرقاز والبيض',
    name_tn: 'Ojja merguez',
    category: 'plats',
    carbs_per_100g: 4,
    protein_per_100g: 9.2,
    fat_per_100g: 13.5,
    fiber_per_100g: 1.2,
    default_portion_g: 220,
    source: 'INNT / Table calcul',
    confidence_base: 'high',
    serving_unit_description: '1 poêlon individuel sans le pain (220 g)',
  },
  {
    id: 'plat-05',
    name_fr: 'Chakchouka tunisienne (aux poivrons & tomates)',
    name_ar: 'شكشوكة تونسية',
    name_tn: 'Chakchouka felfel w tmatem',
    category: 'plats',
    carbs_per_100g: 5,
    protein_per_100g: 2.2,
    fat_per_100g: 5.5,
    fiber_per_100g: 2.1,
    default_portion_g: 200,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 assiette creuse sans le pain (200 g)',
  },
  {
    id: 'plat-06',
    name_fr: 'Mloukhiya tunisienne (sauce à la viande de bœuf)',
    name_ar: 'ملوخية تونسية بلحم البقر',
    name_tn: 'Mloukhiya bel baqri',
    category: 'plats',
    carbs_per_100g: 3,
    protein_per_100g: 11.0,
    fat_per_100g: 16.0,
    fiber_per_100g: 3.2,
    default_portion_g: 200,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 portion de sauce avec viande (hors pain consommé, 200 g)',
  },
  {
    id: 'plat-07',
    name_fr: 'Makrouna bel salsa (Pâtes tunisiennes à la sauce rouge & viande)',
    name_ar: 'مقرونة جارية / بالصلصة واللحم',
    name_tn: 'Makrouna bel salsa',
    category: 'plats',
    carbs_per_100g: 21,
    protein_per_100g: 7.8,
    fat_per_100g: 6.0,
    fiber_per_100g: 1.8,
    default_portion_g: 320,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 assiette généreuse de pâtes en sauce (320 g)',
  },
  {
    id: 'plat-08',
    name_fr: 'Nwasser tunisiennes à la vapeur (poulet)',
    name_ar: 'نواصر بالدجاج',
    name_tn: 'Nwasser bel djej',
    category: 'plats',
    carbs_per_100g: 24,
    protein_per_100g: 8.6,
    fat_per_100g: 5.8,
    fiber_per_100g: 1.7,
    default_portion_g: 300,
    source: 'INNT',
    confidence_base: 'medium',
    serving_unit_description: '1 assiette de nwasser garnie (300 g)',
  },
  {
    id: 'plat-09',
    name_fr: 'Kafteji tunisien (légumes frits hachés avec œuf)',
    name_ar: 'كفتاجي تونسي بالبيض',
    name_tn: 'Kafteji bel adham',
    category: 'plats',
    carbs_per_100g: 8,
    protein_per_100g: 4.5,
    fat_per_100g: 14.2,
    fiber_per_100g: 2.8,
    default_portion_g: 200,
    source: 'INNT',
    confidence_base: 'medium',
    serving_unit_description: '1 assiette de kafteji sans pain (200 g)',
  },
  {
    id: 'plat-10',
    name_fr: 'Kamounia de bœuf (sauce au cumin)',
    name_ar: 'كمونية بلحم البقر',
    name_tn: 'Kamounia',
    category: 'plats',
    carbs_per_100g: 3,
    protein_per_100g: 14.5,
    fat_per_100g: 9.0,
    fiber_per_100g: 1.1,
    default_portion_g: 200,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 assiette creuse (200 g)',
  },
  {
    id: 'plat-11',
    name_fr: 'Riz djerbien à la vapeur (Rouz Jerbi)',
    name_ar: 'أرز جربي بالخضار واللحم',
    name_tn: 'Rouz jerbi',
    category: 'plats',
    carbs_per_100g: 21,
    protein_per_100g: 6.8,
    fat_per_100g: 5.2,
    fiber_per_100g: 2.2,
    default_portion_g: 300,
    source: 'INNT',
    confidence_base: 'medium',
    serving_unit_description: '1 assiette complète (300 g)',
  },
  {
    id: 'plat-12',
    name_fr: 'Brik à l’œuf et au thon',
    name_ar: 'بريكة بالعظمة والتن',
    name_tn: 'Brika bel adham w thon',
    category: 'plats',
    carbs_per_100g: 16,
    protein_per_100g: 11.5,
    fat_per_100g: 18.0,
    fiber_per_100g: 0.9,
    default_portion_g: 90,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 brik frite entière (≈ 90 g, dont feuille malsouka ≈ 14 g glucides)',
  },
  {
    id: 'plat-13',
    name_fr: 'Tajine tunisien au poulet et fromage',
    name_ar: 'طاجين تونسي بالدجاج والجبن',
    name_tn: 'Tajine tounsi',
    category: 'plats',
    carbs_per_100g: 5,
    protein_per_100g: 15.2,
    fat_per_100g: 13.8,
    fiber_per_100g: 1.0,
    default_portion_g: 140,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 part carrée généreuse (140 g)',
  },
  {
    id: 'plat-14',
    name_fr: 'Chorba Frik à l’agneau',
    name_ar: 'شربة فريك بلحم الخروف',
    name_tn: 'Chorba frik',
    category: 'plats',
    carbs_per_100g: 9,
    protein_per_100g: 5.5,
    fat_per_100g: 3.8,
    fiber_per_100g: 1.8,
    default_portion_g: 250,
    source: 'INNT',
    confidence_base: 'medium',
    serving_unit_description: '1 bol de soupe tunisienne (250 g)',
  },

  // ==========================================
  // GROUPE 4 — PÂTISSERIES & DOUCEURS
  // ==========================================
  {
    id: 'pat-01',
    name_fr: 'Makroudh kairouanais aux dattes',
    name_ar: 'مقروض قيرواني بالتمر',
    name_tn: 'Makroudh bel tmar',
    category: 'patisseries',
    carbs_per_100g: 65,
    protein_per_100g: 4.2,
    fat_per_100g: 14.5,
    fiber_per_100g: 3.5,
    default_portion_g: 45,
    source: 'Table composition desserts maghrébins',
    confidence_base: 'high',
    serving_unit_description: '1 pièce de makroudh moyen (45 g)',
  },
  {
    id: 'pat-02',
    name_fr: 'Baklawa tunisienne aux amandes',
    name_ar: 'بقلاوة تونسية باللوز',
    name_tn: 'Baklawa bel louz',
    category: 'patisseries',
    carbs_per_100g: 52,
    protein_per_100g: 7.8,
    fat_per_100g: 22.0,
    fiber_per_100g: 2.8,
    default_portion_g: 40,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 losange de baklawa (40 g)',
  },
  {
    id: 'pat-03',
    name_fr: 'Samsa aux amandes et graines de sésame',
    name_ar: 'صمصة باللوز والجلجلان',
    name_tn: 'Samsa',
    category: 'patisseries',
    carbs_per_100g: 56,
    protein_per_100g: 6.5,
    fat_per_100g: 18.2,
    fiber_per_100g: 2.2,
    default_portion_g: 35,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 pièce triangulaire (35 g)',
  },
  {
    id: 'pat-04',
    name_fr: 'Bambalouni de Sidi Bou Saïd (beignet au sucre)',
    name_ar: 'بمبالوني بالسكر',
    name_tn: 'Bambalouni bel sokker',
    category: 'patisseries',
    carbs_per_100g: 54,
    protein_per_100g: 5.0,
    fat_per_100g: 15.0,
    fiber_per_100g: 1.5,
    default_portion_g: 80,
    source: 'Relevé nutritionnel artisanal',
    confidence_base: 'medium',
    serving_unit_description: '1 beignet chaud enrobé de sucre (80 g)',
  },
  {
    id: 'pat-05',
    name_fr: 'Youyou tunisien glacé au sirop',
    name_ar: 'يو يو معسل',
    name_tn: 'Youyou m3assel',
    category: 'patisseries',
    carbs_per_100g: 60,
    protein_per_100g: 4.8,
    fat_per_100g: 13.0,
    fiber_per_100g: 1.2,
    default_portion_g: 50,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 beignet rond glacé (50 g)',
  },
  {
    id: 'pat-06',
    name_fr: 'Assida Zgougou (crème de pin d’Alep garnie)',
    name_ar: 'عصيدة زقوقو بالفواكه الجافة',
    name_tn: 'Assida zgougou mzahra',
    category: 'patisseries',
    carbs_per_100g: 38,
    protein_per_100g: 6.2,
    fat_per_100g: 11.5,
    fiber_per_100g: 3.0,
    default_portion_g: 160,
    source: 'Étude fête du Mouled INNT',
    confidence_base: 'medium',
    serving_unit_description: '1 bol individuel garni de crème blanche & fruits secs (160 g)',
  },
  {
    id: 'pat-07',
    name_fr: 'Bsissa de blé et pois chiches à l’huile d’olive',
    name_ar: 'بسيسة قمح وحمص بزيت الزيتون',
    name_tn: 'Bsissa mrawya',
    category: 'patisseries',
    carbs_per_100g: 48,
    protein_per_100g: 11.2,
    fat_per_100g: 22.0,
    fiber_per_100g: 7.5,
    default_portion_g: 60,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '3 cuillères à soupe denses (60 g)',
  },
  {
    id: 'pat-08',
    name_fr: 'Zlabia tunisienne',
    name_ar: 'زلابية تونسية',
    name_tn: 'Zlabia',
    category: 'patisseries',
    carbs_per_100g: 74,
    protein_per_100g: 2.1,
    fat_per_100g: 8.5,
    fiber_per_100g: 0.8,
    default_portion_g: 50,
    source: 'Table composition',
    confidence_base: 'high',
    serving_unit_description: '1 morceau torsadé (50 g)',
  },

  // ==========================================
  // GROUPE 5 — FRUITS, LÉGUMES, LAITAGES, BOISSONS & INDUSTRIELS
  // ==========================================
  {
    id: 'div-01',
    name_fr: 'Dattes Deglet Nour de Tozeur',
    name_ar: 'تمر دقلة النور التونسية',
    name_tn: 'Tmar Deglet Nour',
    category: 'fruits_legumes',
    carbs_per_100g: 68,
    protein_per_100g: 2.2,
    fat_per_100g: 0.4,
    fiber_per_100g: 7.0,
    default_portion_g: 35,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '3 dattes dénoyautées (≈ 30-35 g)',
  },
  {
    id: 'div-02',
    name_fr: 'Orange maltaise de Tunisie',
    name_ar: 'برتقال مالطي تونسي',
    name_tn: 'Bordeaux / Bourtdgale',
    category: 'fruits_legumes',
    carbs_per_100g: 9.5,
    protein_per_100g: 1.0,
    fat_per_100g: 0.2,
    fiber_per_100g: 2.0,
    default_portion_g: 150,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 orange moyenne entière (150 g)',
  },
  {
    id: 'div-03',
    name_fr: 'Grenade de Testour',
    name_ar: 'رمان تستور',
    name_tn: 'Rommen',
    category: 'fruits_legumes',
    carbs_per_100g: 14.5,
    protein_per_100g: 1.4,
    fat_per_100g: 0.6,
    fiber_per_100g: 3.4,
    default_portion_g: 120,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 petit bol de grains (120 g)',
  },
  {
    id: 'div-04',
    name_fr: 'Salade Méchouia tunisienne (avec thon & œuf)',
    name_ar: 'سلاطة مشوية بالتن والبيض',
    name_tn: 'Slata mechouia',
    category: 'fruits_legumes',
    carbs_per_100g: 3.5,
    protein_per_100g: 4.8,
    fat_per_100g: 7.2,
    fiber_per_100g: 2.1,
    default_portion_g: 130,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 ramequin (hors pain d’accompagnement, 130 g)',
  },
  {
    id: 'div-05',
    name_fr: 'Salade tunisienne fraîche (concombre, tomate, menthe)',
    name_ar: 'سلاطة خضراء تونسية',
    name_tn: 'Slata tounsia',
    category: 'fruits_legumes',
    carbs_per_100g: 3.0,
    protein_per_100g: 1.2,
    fat_per_100g: 3.5,
    fiber_per_100g: 1.4,
    default_portion_g: 120,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 bol individuel (120 g)',
  },
  {
    id: 'div-06',
    name_fr: 'Lben traditionnel fermenté',
    name_ar: 'لبن رائب تقليدي',
    name_tn: 'Lben',
    category: 'boissons',
    carbs_per_100g: 4.5,
    protein_per_100g: 3.2,
    fat_per_100g: 1.5,
    fiber_per_100g: 0,
    default_portion_g: 200,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 grand verre (200 ml / 200 g)',
  },
  {
    id: 'div-07',
    name_fr: 'Boisson gazeuse sucrée / Soda (Gazouza, Boga, Coca, Fanta)',
    name_ar: 'ڤازوزة / قازوزة / غازوزة / مشروب غازي سكري',
    name_tn: 'Gazouza / Gazouz / Boga / Coca',
    aliases: [
      'gazouza', 'gazouz', 'gazouza sghira', 'gazouzet', 'gazouz sghir',
      'ڤازوزة', 'قازوزة', 'غازوزة', 'ڤازوز', 'قازوز', 'غازوز',
      'ڤازوزة صغيرة', 'قازوزة صغيرة', 'غازوزة صغيرة', 'ڤازوزة ص', 'قازوزة ص',
      'دبوزة قازوز', 'دبوزة ڤازوز', 'دبوزة غازوز', 'دبوزة صغيرة',
      'soda', 'coca', 'coca cola', 'coca-cola', 'boga', 'boga cidre', 'boga lim', 'fanta', 'apla', 'viva',
      'canette', 'canette soda', 'boisson gazeuse'
    ],
    category: 'boissons',
    carbs_per_100g: 10.5,
    protein_per_100g: 0,
    fat_per_100g: 0,
    fiber_per_100g: 0,
    default_portion_g: 250,
    source: 'Étiquette produit SFBT / INNT',
    confidence_base: 'high',
    serving_unit_description: '1 canette ou petite bouteille (250 ml = 26 g glucides rapides)',
    glycemic_index: 75,
    glycemic_load: 20,
  },
  {
    id: 'div-08',
    name_fr: 'Boisson gazeuse sans sucre (Gazouza Light / Zéro, Boga Light, Coca Zéro)',
    name_ar: 'ڤازوزة لايت / قازوزة بدون سكر / غازوزة زيرو',
    name_tn: 'Gazouza Light / Zero',
    aliases: [
      'gazouza light', 'gazouza zero', 'gazouzet light',
      'ڤازوزة لايت', 'قازوزة لايت', 'غازوزة لايت', 'ڤازوزة زيرو', 'قازوزة زيرو', 'غازوزة زيرو',
      'قازوزة بدون سكر', 'ڤازوزة بدون سكر',
      'soda light', 'coca zero', 'coca light', 'boga light', 'boisson gazeuse sans sucre'
    ],
    category: 'boissons',
    carbs_per_100g: 0.1,
    protein_per_100g: 0,
    fat_per_100g: 0,
    fiber_per_100g: 0,
    default_portion_g: 250,
    source: 'Étiquette produit',
    confidence_base: 'high',
    serving_unit_description: '1 canette (250 ml ≈ 0 g glucides)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'div-16',
    name_fr: 'Poulet mijoté (viande de poulet / cuisse)',
    name_ar: 'لحم دجاجة / دجاج مسموط في المرقة',
    name_tn: 'Lham djej / djeja',
    aliases: ['poulet', 'viande de poulet', 'cuisse de poulet', 'blanc de poulet', 'دجاج', 'دجاجة', 'لحم دجاج', 'لحم دجاجة', 'djej', 'djeja'],
    category: 'plats',
    carbs_per_100g: 0,
    protein_per_100g: 27,
    fat_per_100g: 6,
    fiber_per_100g: 0,
    default_portion_g: 120,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 morceau ou cuisse de poulet (120 g = 0 g glucides, 32 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'div-17',
    name_fr: 'Légumes de couscous (carottes, navets, courgettes)',
    name_ar: 'خضرة الكسكسي (سفنارية، لفت، قرع)',
    name_tn: 'Khodhra kousksi',
    aliases: ['legumes', 'légumes', 'legumes couscous', 'خضرة', 'خضار', 'خضرة كسكسي', 'خضرة الكسكسي', 'khodhra'],
    category: 'plats',
    carbs_per_100g: 4.5,
    protein_per_100g: 1.2,
    fat_per_100g: 1.5,
    fiber_per_100g: 2.5,
    default_portion_g: 100,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: 'Portion de légumes cuits (100 g ≈ 4.5 g glucides)',
    glycemic_index: 40,
    glycemic_load: 2,
  },
  {
    id: 'div-18',
    name_fr: 'Pomme',
    name_ar: 'تفاح',
    name_tn: 'Toffah',
    aliases: ['pommes', 'pomme verte', 'pomme rouge', 'pomme crue', 'تفاحة', 'تفاحات'],
    category: 'fruits_legumes',
    carbs_per_100g: 11.3,
    protein_per_100g: 0.3,
    fat_per_100g: 0.2,
    fiber_per_100g: 2.0,
    default_portion_g: 140,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 pomme moyenne avec la peau (140 g ≈ 16 g glucides)',
  },
  {
    id: 'div-09',
    name_fr: 'Biscuits Carré Saïda (Petit Beurre tunisien)',
    name_ar: 'بسكويت سيدة التقليدي',
    name_tn: 'Biskwi Saïda',
    category: 'produits_industriels',
    carbs_per_100g: 74,
    protein_per_100g: 7.5,
    fat_per_100g: 12.0,
    fiber_per_100g: 2.1,
    default_portion_g: 30,
    source: 'Étiquette Saïda Group',
    confidence_base: 'high',
    serving_unit_description: '4 biscuits (30 g ≈ 22 g glucides)',
  },
  {
    id: 'div-10',
    name_fr: 'Yaourt aromatisé tunisien sucré',
    name_ar: 'ياغورت معطر ومحلى',
    name_tn: 'Yaghort hlou',
    category: 'produits_industriels',
    carbs_per_100g: 13.5,
    protein_per_100g: 3.4,
    fat_per_100g: 2.8,
    fiber_per_100g: 0,
    default_portion_g: 110,
    source: 'Étiquette Délice / Vitalait',
    confidence_base: 'high',
    serving_unit_description: '1 pot individuel (110 g = 15 g glucides)',
  },
  {
    id: 'div-11',
    name_fr: 'Yaourt nature sans sucre ajouté',
    name_ar: 'ياغورت طبيعي بدون سكر',
    name_tn: 'Yaghort nature',
    category: 'produits_industriels',
    carbs_per_100g: 4.8,
    protein_per_100g: 4.2,
    fat_per_100g: 3.0,
    fiber_per_100g: 0,
    default_portion_g: 110,
    source: 'Étiquette produit',
    confidence_base: 'high',
    serving_unit_description: '1 pot individuel (110 g = 5 g glucides)',
  },
  {
    id: 'div-12',
    name_fr: 'Harissa tunisienne traditionnelle',
    name_ar: 'هريسة تونسية عربي',
    name_tn: 'Hrissa arbi',
    category: 'fruits_legumes',
    carbs_per_100g: 5.0,
    protein_per_100g: 2.5,
    fat_per_100g: 6.0,
    fiber_per_100g: 3.0,
    default_portion_g: 20,
    source: 'INNT',
    confidence_base: 'high',
    serving_unit_description: '1 cuillère à café (20 g = 1 g glucides)',
    glycemic_index: 20,
    glycemic_load: 1,
  },

  // =========================================================================
  // NOUVEAUX PLATS POPULAIRES TUNISIENS ENRICHIS (CIQUAL / INNT / DT1)
  // =========================================================================
  {
    id: 'plat-kafteji-01',
    name_fr: 'Kafteji tunisien traditionnel',
    name_ar: 'كفتاجي تونسي تقليدي',
    name_tn: 'Kafteji tounsi',
    category: 'plats',
    carbs_per_100g: 7.2,
    protein_per_100g: 4.8,
    fat_per_100g: 11.5,
    fiber_per_100g: 3.2,
    default_portion_g: 250,
    source: 'INNT Tunis / Étude Diabète',
    confidence_base: 'high',
    serving_unit_description: '1 assiette moyenne (250 g ≈ 18 g glucides)',
    glycemic_index: 48, // Bas : fibres végétales (courge, piments, tomates) et œuf
    glycemic_load: 9, // Faible
  },
  {
    id: 'plat-makrouna-salsa-01',
    name_fr: 'Makrouna bel salsa tunisienne',
    name_ar: 'مقرونة بالصلصة التونسية الحارة',
    name_tn: 'Makrouna bel salsa',
    category: 'plats',
    carbs_per_100g: 24.0,
    protein_per_100g: 9.5,
    fat_per_100g: 8.0,
    fiber_per_100g: 2.8,
    default_portion_g: 300,
    source: 'CIQUAL / INNT',
    confidence_base: 'high',
    serving_unit_description: '1 assiette standard (300 g ≈ 72 g glucides)',
    glycemic_index: 65, // Modéré : pâtes blé dur avec sauce tomate huile d’olive
    glycemic_load: 47, // Élevée : nécessite un bolus adapté et surveillance DT1
  },
  {
    id: 'plat-mloukhiya-01',
    name_fr: 'Mloukhiya tunisienne au bœuf (sans pain)',
    name_ar: 'ملوخية تونسية باللحم البقري',
    name_tn: 'Mloukhiya bel bkar',
    category: 'plats',
    carbs_per_100g: 2.5,
    protein_per_100g: 16.0,
    fat_per_100g: 19.5,
    fiber_per_100g: 4.0,
    default_portion_g: 180,
    source: 'Table Nationale INNT',
    confidence_base: 'high',
    serving_unit_description: '1 louche généreuse de sauce (180 g ≈ 5 g glucides)',
    glycemic_index: 15, // Très bas : quasi aucun glucide, compter principalement le pain !
    glycemic_load: 1, // Négligeable
  },
  {
    id: 'plat-brik-oeuf-01',
    name_fr: 'Brik à l’œuf et au thon',
    name_ar: 'بريكة بالعظمة والتن',
    name_tn: 'Brika bel adhma w thon',
    category: 'plats',
    carbs_per_100g: 17.5,
    protein_per_100g: 12.0,
    fat_per_100g: 18.0,
    fiber_per_100g: 1.2,
    default_portion_g: 90,
    source: 'INNT / Mesures directes',
    confidence_base: 'high',
    serving_unit_description: '1 brik frite complète (90 g ≈ 16 g glucides)',
    glycemic_index: 58, // Modéré : feuille de malsouka croustillante
    glycemic_load: 9, // Faible à Modérée
  },
  {
    id: 'plat-fricasse-01',
    name_fr: 'Fricassé tunisien classique',
    name_ar: 'فريكاسي تونسي كلاسيكي',
    name_tn: 'Fricassé tounsi',
    category: 'patisseries',
    carbs_per_100g: 32.0,
    protein_per_100g: 8.0,
    fat_per_100g: 14.5,
    fiber_per_100g: 2.0,
    default_portion_g: 85,
    source: 'INNT / Street Food Tunisienne',
    confidence_base: 'high',
    serving_unit_description: '1 pièce garnie (85 g ≈ 27 g glucides)',
    glycemic_index: 68, // Modéré à Élevé : pâte levée frite
    glycemic_load: 18, // Modérée
  },
  {
    id: 'plat-chorba-frik-01',
    name_fr: 'Chorba Frik tunisienne à l’agneau',
    name_ar: 'شربة فريك تونسية بلحم العلوش',
    name_tn: 'Chorba frik allouch',
    category: 'plats',
    carbs_per_100g: 8.8,
    protein_per_100g: 7.2,
    fat_per_100g: 4.5,
    fiber_per_100g: 3.5,
    default_portion_g: 250,
    source: 'INNT / Recueil Céréales',
    confidence_base: 'high',
    serving_unit_description: '1 bol moyen (250 g ≈ 22 g glucides)',
    glycemic_index: 46, // Bas : blé vert concassé riche en fibres solubles
    glycemic_load: 10, // Faible
  },
  // ==========================================
  // GROUPE 8 — SPÉCIALITÉS RÉGIONALES & STREET FOOD DU TERROIR
  // ==========================================
  {
    id: 'reg-01',
    name_fr: 'Bazine traditionnel au kadid et huile d\'olive (Sud tunisien)',
    name_ar: 'بازين بالقديد وزيت الزيتون',
    name_tn: 'Bazine kadid',
    category: 'plats',
    carbs_per_100g: 22,
    protein_per_100g: 7.5,
    fat_per_100g: 11.0,
    fiber_per_100g: 4.0,
    default_portion_g: 300,
    source: 'Tradition Sud Tunisien (Tataouine / Médenine)',
    confidence_base: 'high',
    serving_unit_description: '1 assiette creuse de bazine (300 g ≈ 66 g glucides)',
    glycemic_index: 48, // IG bas/modéré : farine d'orge non raffinée
    glycemic_load: 32, // Charge élevée en raison de la portion dense
  },
  {
    id: 'reg-02',
    name_fr: 'Charmoula sfaxienne aux raisins secs et oignons (Sfax / Sahel)',
    name_ar: 'شرمولة صفاقسية بالزبيب',
    name_tn: 'Charmoula sfaxienne',
    category: 'plats',
    carbs_per_100g: 38,
    protein_per_100g: 2.1,
    fat_per_100g: 6.5,
    fiber_per_100g: 3.2,
    default_portion_g: 80,
    source: 'Patrimoine culinaire de Sfax (Aïd el-Fitr)',
    confidence_base: 'high',
    serving_unit_description: '1 portion d\'accompagnement (80 g ≈ 30 g glucides)',
    glycemic_index: 68, // Élevé : forte concentration en raisins secs cuits
    glycemic_load: 20,
  },
  {
    id: 'reg-03',
    name_fr: 'Borghol jery au poisson ou poulet (Sahel & Nord)',
    name_ar: 'برغل جاري بالحوت أو الدجاج',
    name_tn: 'Borghol jery',
    category: 'plats',
    carbs_per_100g: 14,
    protein_per_100g: 6.0,
    fat_per_100g: 3.8,
    fiber_per_100g: 2.8,
    default_portion_g: 250,
    source: 'Relevé nutritionnel INNT Sahel',
    confidence_base: 'high',
    serving_unit_description: '1 grand bol de borghol en sauce (250 g ≈ 35 g glucides)',
    glycemic_index: 45, // Blé dur concassé complet
    glycemic_load: 16,
  },
  {
    id: 'reg-04',
    name_fr: 'Chakhchoukha du Sud aux légumes et galette émiettée (Gafsa / Tozeur)',
    name_ar: 'شخشوخة الجنوب التونسي',
    name_tn: 'Chakhchoukha jnoub',
    category: 'plats',
    carbs_per_100g: 21,
    protein_per_100g: 5.8,
    fat_per_100g: 5.2,
    fiber_per_100g: 3.5,
    default_portion_g: 280,
    source: 'Traditions du Djérid et Gafsa',
    confidence_base: 'high',
    serving_unit_description: '1 assiette moyenne (280 g ≈ 59 g glucides)',
    glycemic_index: 54, // Modéré : semoule et légumes mijotés
    glycemic_load: 32,
  },
  {
    id: 'reg-05',
    name_fr: 'Kafteji tunisien complet (poivrons, œufs, foie, citrouille)',
    name_ar: 'كفتاجي تونسي بالبيض والكبدة',
    name_tn: 'Kafteji complet',
    category: 'plats',
    carbs_per_100g: 7.5,
    protein_per_100g: 6.8,
    fat_per_100g: 13.5,
    fiber_per_100g: 2.2,
    default_portion_g: 200,
    source: 'Relevé INNT Grand Tunis / Kairouan',
    confidence_base: 'high',
    serving_unit_description: '1 assiette moyenne (200 g ≈ 15 g glucides hors pain)',
    glycemic_index: 40, // Très bas : riche en légumes frits, œufs et foie
    glycemic_load: 6,
  },
  {
    id: 'reg-06',
    name_fr: 'Makrouna jerya tunisienne piquante en sauce',
    name_ar: 'مقرونة جارية حارة',
    name_tn: 'Makrouna jerya',
    category: 'plats',
    carbs_per_100g: 17,
    protein_per_100g: 5.2,
    fat_per_100g: 4.8,
    fiber_per_100g: 1.8,
    default_portion_g: 280,
    source: 'Standard familial tunisien',
    confidence_base: 'high',
    serving_unit_description: '1 grand bol de pâtes en sauce (280 g ≈ 48 g glucides)',
    glycemic_index: 58, // Pâtes mijotées en bouillon
    glycemic_load: 28,
  },
  {
    id: 'reg-07',
    name_fr: 'Chorba Frik traditionnelle à l\'agneau',
    name_ar: 'شوربة فريك بلحم الخروف',
    name_tn: 'Chorba Frik allouch',
    category: 'plats',
    carbs_per_100g: 9.2,
    protein_per_100g: 7.8,
    fat_per_100g: 5.5,
    fiber_per_100g: 3.2,
    default_portion_g: 250,
    source: 'INNT / Recueil Ramadan',
    confidence_base: 'high',
    serving_unit_description: '1 bol de soupe (250 g ≈ 23 g glucides)',
    glycemic_index: 44, // Bas : blé vert concassé
    glycemic_load: 10,
  },
  {
    id: 'reg-08',
    name_fr: 'Chapati Mahdia traditionnel (pain farci omelette et thon)',
    name_ar: 'شباتي مهدية تونسي',
    name_tn: 'Chapati Mahdia',
    category: 'feculents',
    carbs_per_100g: 32,
    protein_per_100g: 11.5,
    fat_per_100g: 10.2,
    fiber_per_100g: 2.1,
    default_portion_g: 180,
    source: 'Street food du Sahel (Mahdia)',
    confidence_base: 'high',
    serving_unit_description: '1 sandwich chapati entier (180 g ≈ 58 g glucides)',
    glycemic_index: 62, // Pâte à pain levée cuite à la poêle
    glycemic_load: 36,
  },
  {
    id: 'reg-09',
    name_fr: 'Makloub tunisien au poulet et fromage',
    name_ar: 'مقلوب تونسي بالدجاج والجبن',
    name_tn: 'Makloub djej fromage',
    category: 'feculents',
    carbs_per_100g: 29,
    protein_per_100g: 13.0,
    fat_per_100g: 11.8,
    fiber_per_100g: 2.0,
    default_portion_g: 220,
    source: 'Fast-food populaire tunisien',
    confidence_base: 'high',
    serving_unit_description: '1 makloub moyen roulé (220 g ≈ 64 g glucides)',
    glycemic_index: 64,
    glycemic_load: 41,
  },
  {
    id: 'reg-10',
    name_fr: 'Zlabia traditionnelle de Béja (au miel)',
    name_ar: 'زلابية باجة بالعسل',
    name_tn: 'Zlabia Beja',
    category: 'patisseries',
    carbs_per_100g: 68,
    protein_per_100g: 2.5,
    fat_per_100g: 14.0,
    fiber_per_100g: 0.8,
    default_portion_g: 50,
    source: 'Artisanat Béja / Ramadan',
    confidence_base: 'high',
    serving_unit_description: '1 pièce de zlabia (50 g ≈ 34 g glucides rapides)',
    glycemic_index: 85, // Très élevé : sucre pur et friture
    glycemic_load: 29,
  },
  {
    id: 'reg-11',
    name_fr: 'Mkharek de Béja traditionnels',
    name_ar: 'مخارق باجة',
    name_tn: 'Mkharek Beja',
    category: 'patisseries',
    carbs_per_100g: 62,
    protein_per_100g: 4.0,
    fat_per_100g: 16.5,
    fiber_per_100g: 1.0,
    default_portion_g: 45,
    source: 'Artisanat Béja',
    confidence_base: 'high',
    serving_unit_description: '1 pièce moyenne (45 g ≈ 28 g glucides)',
    glycemic_index: 80,
    glycemic_load: 22,
  },
  {
    id: 'reg-12',
    name_fr: 'Assida Zgougou traditionnelle (Graines de pin d\'Alep)',
    name_ar: 'عصيدة زقوقو تونسية',
    name_tn: 'Assida Zgougou',
    category: 'patisseries',
    carbs_per_100g: 34,
    protein_per_100g: 4.5,
    fat_per_100g: 12.0,
    fiber_per_100g: 3.5,
    default_portion_g: 150,
    source: 'Fête du Mouled Tunisie',
    confidence_base: 'high',
    serving_unit_description: '1 bol d\'assida avec crème blanche (150 g ≈ 51 g glucides)',
    glycemic_index: 60, // Amidon + sucre, tempéré par les lipides du zgougou
    glycemic_load: 31,
  },
  {
    id: 'reg-13',
    name_fr: 'Rkako (Pain d\'orge artisanal du Sud)',
    name_ar: 'رقاق أو خبز شعير تقليدي',
    name_tn: 'Rkako ch\'ir',
    category: 'feculents',
    carbs_per_100g: 42,
    protein_per_100g: 8.5,
    fat_per_100g: 1.5,
    fiber_per_100g: 8.0,
    default_portion_g: 60,
    source: 'INNT / Terroirs du Sud',
    confidence_base: 'high',
    serving_unit_description: '1 galette fine d\'orge (60 g ≈ 25 g glucides)',
    glycemic_index: 42, // IG très favorable pour les diabétiques
    glycemic_load: 11,
  },
  {
    id: 'reg-14',
    name_fr: 'Droo tunisien (Crème de sorgho au lait et sésame)',
    name_ar: 'صحفة درع بالحليب والجلجلان',
    name_tn: 'Droo tunisien',
    category: 'boissons',
    carbs_per_100g: 16,
    protein_per_100g: 4.2,
    fat_per_100g: 3.0,
    fiber_per_100g: 2.1,
    default_portion_g: 220,
    source: "Petit-déjeuner traditionnel d'hiver",
    confidence_base: 'high',
    serving_unit_description: '1 bol de droo chaud (220 g ≈ 35 g glucides)',
    glycemic_index: 52, // Farine de sorgho complet
    glycemic_load: 18,
  },
  // ==========================================
  // SPÉCIALITÉS RÉGIONALES TUNISIENNES
  // ==========================================
  {
    id: 'reg-15',
    name_fr: 'Bazine aux fèves et huile d\'olive (Gafsa / Sud)',
    name_ar: 'بازين بالفول وزيت الزيتون',
    name_tn: 'Bazine bil foul',
    category: 'plats',
    carbs_per_100g: 22,
    protein_per_100g: 6.5,
    fat_per_100g: 9.0,
    fiber_per_100g: 4.5,
    default_portion_g: 280,
    source: 'Tradition culinaire du Sud / INNT',
    confidence_base: 'high',
    serving_unit_description: '1 assiette creuse de bazine (280 g ≈ 62 g glucides)',
    glycemic_index: 48,
    glycemic_load: 30,
  },
  {
    id: 'reg-16',
    // Pas de « / » : « poisson » et « حوت » seuls deviendraient un autre nom de ce couscous
    name_fr: 'Couscous au mérou ou autre poisson (Djerba & Kerkennah)',
    name_ar: 'كسكسي بالمناني أو حوت جربة',
    name_tn: 'Kosksi bil hout',
    aliases: ['couscous au mérou', 'couscous mérou', 'كسكسي بالمناني'],
    category: 'plats',
    carbs_per_100g: 24,
    protein_per_100g: 11.2,
    fat_per_100g: 4.8,
    fiber_per_100g: 2.4,
    default_portion_g: 300,
    source: 'Cuisine côtière insulaire Djerba/Kerkennah',
    confidence_base: 'high',
    serving_unit_description: '1 portion de couscous au poisson (300 g ≈ 72 g glucides)',
    glycemic_index: 55,
    glycemic_load: 40,
  },
  {
    id: 'reg-17',
    name_fr: 'Mrouzia tunisienne (agneau, amandes et raisins secs)',
    name_ar: 'مروزية تونسية باللوز والزبيب',
    name_tn: 'Mrouzia',
    category: 'plats',
    carbs_per_100g: 18,
    protein_per_100g: 13.0,
    fat_per_100g: 12.5,
    fiber_per_100g: 2.1,
    default_portion_g: 220,
    source: 'Plat traditionnel de fête / Aïd',
    confidence_base: 'high',
    serving_unit_description: '1 assiette moyenne (220 g ≈ 40 g glucides)',
    glycemic_index: 50,
    glycemic_load: 20,
  },
  {
    id: 'reg-18',
    name_fr: 'Masfouf aux dattes Deglet Nour de Tozeur',
    name_ar: 'مسفوف بدقلة النور وتمر توزر',
    name_tn: 'Masfouf bil degla',
    category: 'patisseries',
    carbs_per_100g: 42,
    protein_per_100g: 4.8,
    fat_per_100g: 5.5,
    fiber_per_100g: 3.8,
    default_portion_g: 180,
    source: 'Désert tunisien / Shor Ramadan',
    confidence_base: 'high',
    serving_unit_description: '1 bol de masfouf aux dattes (180 g ≈ 76 g glucides)',
    glycemic_index: 62,
    glycemic_load: 47,
  },
  {
    id: 'reg-19',
    name_fr: 'Bsaissa de blé dur et pois chiches (Sfax)',
    name_ar: 'بسيسة قمح وحمص بالفاكية',
    name_tn: 'Bsissa Sfaxia',
    category: 'feculents',
    carbs_per_100g: 58,
    protein_per_100g: 12.0,
    fat_per_100g: 14.0,
    fiber_per_100g: 8.5,
    default_portion_g: 60,
    source: 'Recette artisanale de Sfax / Sahel',
    confidence_base: 'high',
    serving_unit_description: '1 portion délayée à l\'huile d\'olive (60 g poudre ≈ 35 g glucides)',
    glycemic_index: 45,
    glycemic_load: 16,
  },
  {
    id: 'reg-20',
    name_fr: 'Madfouna tunisienne aux bettes (Tunis)',
    name_ar: 'مدفونة تونسية بالسلق والهرقمة',
    name_tn: 'Madfouna',
    category: 'plats',
    carbs_per_100g: 6,
    protein_per_100g: 14.5,
    fat_per_100g: 16.0,
    fiber_per_100g: 3.5,
    default_portion_g: 250,
    source: 'Cuisine traditionnelle de Tunis / Bab Souika',
    confidence_base: 'high',
    serving_unit_description: '1 assiette creuse de madfouna (250 g ≈ 15 g glucides)',
    glycemic_index: 30,
    glycemic_load: 5,
  },
  {
    id: 'reg-21',
    name_fr: 'Chakhchoukha tunisienne au poulet (Nefta / Tozeur)',
    name_ar: 'شخشوخة تونسية بالدجاج وحمص الجريد',
    name_tn: 'Chakhchoukha Jeridia',
    category: 'plats',
    carbs_per_100g: 25,
    protein_per_100g: 10.5,
    fat_per_100g: 6.0,
    fiber_per_100g: 3.2,
    default_portion_g: 320,
    source: 'Spécialité du Jérid tunisien',
    confidence_base: 'high',
    serving_unit_description: '1 grand plat de chakhchoukha (320 g ≈ 80 g glucides)',
    glycemic_index: 58,
    glycemic_load: 46,
  },
  {
    id: 'reg-22',
    name_fr: 'Chorba Lssan Asfour (Langue d\'oiseau)',
    name_ar: 'شوربة لسان عصفور تونسية',
    name_tn: 'Chorba lsen asfour',
    category: 'plats',
    carbs_per_100g: 12,
    protein_per_100g: 4.8,
    fat_per_100g: 3.2,
    fiber_per_100g: 1.5,
    default_portion_g: 220,
    source: 'INNT Tunis / Soupe quotidienne',
    confidence_base: 'high',
    serving_unit_description: '1 bol moyen de chorba (220 g ≈ 26 g glucides)',
    glycemic_index: 52,
    glycemic_load: 14,
  },
  // ==========================================
  // MARQUES & PRODUITS POPULAIRES TUNISIENS
  // ==========================================
  {
    id: 'ind-07',
    name_fr: 'Yaourt aux fruits Délice Danone (Fraise, Pêche)',
    name_ar: 'ياغورت غلال ديليس دانون',
    name_tn: 'Yoghourt Délice ghalla',
    category: 'produits_industriels',
    carbs_per_100g: 13.5,
    protein_per_100g: 3.2,
    fat_per_100g: 2.5,
    fiber_per_100g: 0.2,
    default_portion_g: 110,
    source: 'Étiquetage nutritionnel Délice Danone Tunisie',
    confidence_base: 'high',
    serving_unit_description: '1 pot individuel (110 g = 15 g glucides)',
    glycemic_index: 45,
    glycemic_load: 7,
  },
  {
    id: 'ind-08',
    name_fr: 'Yaourt Nature sans sucre Délice / Vitalait',
    name_ar: 'ياغورت طبيعي بدون سكر ديليس أو فيتالايت',
    name_tn: 'Yoghourt Nature',
    category: 'produits_industriels',
    carbs_per_100g: 4.5,
    protein_per_100g: 3.8,
    fat_per_100g: 3.0,
    fiber_per_100g: 0,
    default_portion_g: 110,
    source: 'Étiquetage nutritionnel Vitalait / Délice',
    confidence_base: 'high',
    serving_unit_description: '1 pot (110 g = 5 g glucides)',
    glycemic_index: 28,
    glycemic_load: 1,
  },
  {
    id: 'ind-09',
    name_fr: 'Lait demi-écrémé Vitalait / Délice',
    name_ar: 'حليب نصف دسم فيتالايت أو ديليس',
    name_tn: 'Hlib demi-écrémé',
    category: 'boissons',
    carbs_per_100g: 4.8,
    protein_per_100g: 3.2,
    fat_per_100g: 1.6,
    fiber_per_100g: 0,
    default_portion_g: 200,
    source: 'Centrale laitière tunisienne',
    confidence_base: 'high',
    serving_unit_description: '1 grand verre ou briquette (200 ml = 10 g glucides)',
    glycemic_index: 32,
    glycemic_load: 3,
  },
  {
    id: 'ind-10',
    name_fr: 'Biscuit Saïda Sablito classique',
    name_ar: 'بسكويت سيدة سابليتو',
    name_tn: 'Biskwi Sablito',
    category: 'produits_industriels',
    carbs_per_100g: 68,
    protein_per_100g: 7.0,
    fat_per_100g: 16.0,
    fiber_per_100g: 2.2,
    default_portion_g: 30,
    source: 'Biscuiterie Saïda Tunisie',
    confidence_base: 'high',
    serving_unit_description: '3 biscuits Sablito (30 g ≈ 20 g glucides)',
    glycemic_index: 68,
    glycemic_load: 14,
  },
  {
    id: 'ind-11',
    name_fr: 'Biscuit Major chocolat (Saïda)',
    name_ar: 'بسكويت ماجور شوكولاتة سيدة',
    name_tn: 'Major Saïda choco',
    category: 'produits_industriels',
    carbs_per_100g: 64,
    protein_per_100g: 6.5,
    fat_per_100g: 18.0,
    fiber_per_100g: 3.0,
    default_portion_g: 32,
    source: 'Biscuiterie Saïda Tunisie',
    confidence_base: 'high',
    serving_unit_description: '2 biscuits fourrés Major (32 g ≈ 20 g glucides)',
    glycemic_index: 65,
    glycemic_load: 13,
  },
  {
    id: 'ind-12',
    name_fr: 'Biscuit Gaucho chocolat (Saïda)',
    name_ar: 'بسكويت غاوتشو شوكولاتة',
    name_tn: 'Gaucho Saïda',
    category: 'produits_industriels',
    carbs_per_100g: 66,
    protein_per_100g: 6.8,
    fat_per_100g: 17.5,
    fiber_per_100g: 2.5,
    default_portion_g: 28,
    source: 'Biscuiterie Saïda Tunisie',
    confidence_base: 'high',
    serving_unit_description: '2 biscuits Gaucho (28 g ≈ 18 g glucides)',
    glycemic_index: 64,
    glycemic_load: 12,
  },
  {
    id: 'ind-13',
    name_fr: 'Halwa Chamia à la pistache (La Gazelle)',
    name_ar: 'حلوى شامية بالفستق الغزالة',
    name_tn: 'Chamia Gazelle',
    category: 'patisseries',
    carbs_per_100g: 52,
    protein_per_100g: 12.5,
    fat_per_100g: 28.0,
    fiber_per_100g: 4.0,
    default_portion_g: 30,
    source: 'Industrie confiserie tunisienne',
    confidence_base: 'high',
    serving_unit_description: '1 tranche moyenne de chamia (30 g ≈ 16 g glucides)',
    glycemic_index: 60,
    glycemic_load: 10,
  },
  {
    id: 'ind-14',
    name_fr: 'Jus Nectar d\'orange Diva / Délice',
    name_ar: 'عصير برتقال ديفا أو ديليس',
    name_tn: 'Jus Diva bourtoukel',
    aliases: ["jus d'orange", "jus d'orange frais", "jus d'orange pressé", 'orange pressée', 'عصير تشينة'],
    category: 'boissons',
    carbs_per_100g: 11,
    protein_per_100g: 0.5,
    fat_per_100g: 0.1,
    fiber_per_100g: 0.3,
    default_portion_g: 200,
    source: 'Jus et Nectars de Tunisie',
    confidence_base: 'high',
    serving_unit_description: '1 verre de jus (200 ml = 22 g glucides rapides)',
    glycemic_index: 65,
    glycemic_load: 14,
  },
  {
    id: 'ind-15',
    name_fr: 'Fromage fondu / Carré frais Sicam / Land\'Or',
    name_ar: 'جبن مثلثات أو مربع سيكام / لاندور',
    name_tn: 'Jben Land\'Or / Sicam',
    category: 'produits_industriels',
    carbs_per_100g: 3,
    protein_per_100g: 11.0,
    fat_per_100g: 22.0,
    fiber_per_100g: 0,
    default_portion_g: 40,
    source: 'Industrie fromagère tunisienne',
    confidence_base: 'high',
    serving_unit_description: '2 portions de fromage (40 g ≈ 1 g glucides)',
    glycemic_index: 10,
    glycemic_load: 0,
  },
  {
    id: 'ind-16',
    name_fr: 'Harissa tunisienne traditionnelle Phare du Cap Bon',
    name_ar: 'هريسة تونسية معجونة منارة كاب بون',
    name_tn: 'Hrissa dyeri Cap Bon',
    category: 'produits_industriels',
    carbs_per_100g: 7,
    protein_per_100g: 2.8,
    fat_per_100g: 1.5,
    fiber_per_100g: 3.5,
    default_portion_g: 15,
    source: 'Label Harissa Tunisienne de Terroir',
    confidence_base: 'high',
    serving_unit_description: '1 cuillère à soupe (15 g ≈ 1 g glucides)',
    glycemic_index: 25,
    glycemic_load: 0,
  },

  // =========================================================================
  // GROUPE — VIANDES & PROTÉINES (PIÈCES & MORCEAUX CUITS DANS DIVERS MODES)
  // =========================================================================
  {
    id: 'viande-agneau-couscous',
    name_fr: 'Morceau de viande d’agneau cuit dans le couscous',
    name_ar: 'قطعة لحم علوش طايبة في الكسكسي',
    name_tn: 'Lham allouch kousksi',
    aliases: [
      'morceau d agneau', 'morceau d agneau cuit', 'viande d agneau couscous',
      'agneau couscous', 'morceau de viande couscous', 'morceau de viande agneau',
      'قطعة لحم علوش', 'لحم علوش في الكسكسي', 'طريف لحم علوش', 'طريف علوش', 'لحم كسكسي',
      'lham allouch', 'lham kousksi', 'طرف لحم علوش', 'morceau de viande', 'morceau viande'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 26.5,
    fat_per_100g: 17.5,
    fiber_per_100g: 0,
    default_portion_g: 90,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 morceau moyen (90 g = 0 g glucides, 24 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-agneau-marqa',
    name_fr: 'Morceau de viande d’agneau cuit dans la sauce (marqa)',
    name_ar: 'قطعة لحم علوش طايبة في المرقة',
    name_tn: 'Lham allouch fel marqa',
    aliases: [
      'agneau dans la sauce', 'viande agneau sauce', 'viande agneau marqa',
      'morceau viande marqa', 'agneau mijoté', 'لحم علوش في المرقة', 'طريف علوش في المرقة',
      'lham allouch marqa', 'lham fel marqa', 'viande cuite dans la sauce', 'morceau de viande cuit dans la sauce'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 25.0,
    fat_per_100g: 16.0,
    fiber_per_100g: 0,
    default_portion_g: 100,
    source: 'INNT Tunis / Table de composition',
    confidence_base: 'high',
    serving_unit_description: '1 morceau mijoté (100 g = 0 g glucides, 25 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-agneau-koucha',
    name_fr: 'Morceau de viande d’agneau cuit au four (koucha / mosli)',
    name_ar: 'قطعة لحم علوش في الكوشة / في الفرن',
    name_tn: 'Lham allouch fel koucha',
    aliases: [
      'agneau au four', 'morceau agneau koucha', 'allouch fel koucha',
      'viande agneau mosli', 'morceau agneau rôti', 'لحم علوش في الكوشة',
      'طريف علوش في الكوشة', 'لحم كوشة', 'allouch koucha', 'morceau agneau au four'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 27.0,
    fat_per_100g: 18.0,
    fiber_per_100g: 0,
    default_portion_g: 110,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 morceau rôti au four (110 g = 0 g glucides, 30 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-agneau-jarret',
    name_fr: 'Morceau de souris / jarret d’agneau mijoté',
    name_ar: 'موزة علوش طايبة في المرقة',
    name_tn: 'Mawza allouch',
    aliases: [
      'souris d agneau', 'jarret d agneau', 'mouzit allouch', 'mawza',
      'موزة علوش', 'موزة لحم', 'jarret agneau mijoté'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 26.0,
    fat_per_100g: 12.0,
    fiber_per_100g: 0,
    default_portion_g: 130,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 souris d’agneau (130 g = 0 g glucides, 34 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-boeuf-mloukhiya',
    name_fr: 'Morceau de viande de bœuf cuit dans la mloukhiya',
    name_ar: 'قطعة لحم بقر طايبة في الملوخية',
    name_tn: 'Lham baqri fel mloukhiya',
    aliases: [
      'boeuf mloukhiya', 'morceau de boeuf mloukhiya', 'viande mloukhiya',
      'lham mloukhiya', 'لحم في الملوخية', 'لحم بقر في الملوخية', 'طريف لحم ملوخية'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 28.0,
    fat_per_100g: 11.0,
    fiber_per_100g: 0,
    default_portion_g: 100,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 morceau fondant (100 g = 0 g glucides, 28 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-boeuf-marqa',
    name_fr: 'Morceau de viande de bœuf cuit dans la sauce (marqa / loubia / jilbana)',
    name_ar: 'قطعة لحم بقر طايبة في المرقة',
    name_tn: 'Lham baqri fel marqa',
    aliases: [
      'boeuf dans la sauce', 'morceau de boeuf sauce', 'boeuf marqa',
      'morceau boeuf jilbana', 'morceau boeuf loubia', 'لحم بقر في المرقة',
      'طريف لحم بقر', 'lham baqri marqa', 'morceau de viande de boeuf'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 27.5,
    fat_per_100g: 10.0,
    fiber_per_100g: 0,
    default_portion_g: 100,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 morceau de bœuf mijoté (100 g = 0 g glucides, 27 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-veau-marqa',
    name_fr: 'Morceau de viande de veau mijoté dans la sauce',
    name_ar: 'قطعة لحم عجل طايبة في المرقة',
    name_tn: 'Lham ajel fel marqa',
    aliases: [
      'veau dans la sauce', 'morceau de veau', 'veau marqa', 'morceau veau jilbana',
      'لحم عجل في المرقة', 'طريف لحم عجل', 'lham ajel', 'morceau viande veau'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 28.0,
    fat_per_100g: 7.0,
    fiber_per_100g: 0,
    default_portion_g: 100,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 morceau de veau maigre (100 g = 0 g glucides, 28 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-poulet-cuisse',
    name_fr: 'Morceau de poulet (cuisse entière) cuit dans la sauce / marqa',
    name_ar: 'ساق / فخذ دجاجة طايب في المرقة',
    name_tn: 'Fakhdh djej fel marqa',
    aliases: [
      'cuisse de poulet dans la sauce', 'cuisse de poulet couscous', 'cuisse poulet marqa',
      'fakhdh djeja', 'ساق دجاجة في المرقة', 'فخذ دجاج في المرقة', 'فخذ دجاجة',
      'cuisse de poulet mijotée', 'cuisse de poulet'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 25.0,
    fat_per_100g: 8.5,
    fiber_per_100g: 0,
    default_portion_g: 130,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 cuisse entière avec haut de cuisse (130 g = 0 g glucides, 32 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-poulet-blanc',
    name_fr: 'Morceau de poulet (blanc / filet) cuit dans la sauce ou couscous',
    name_ar: 'صدر دجاج طايب في المرقة أو الكسكسي',
    name_tn: 'Sadr djej fel marqa',
    aliases: [
      'blanc de poulet couscous', 'blanc de poulet sauce', 'filet de poulet cuit',
      'sadr djeja', 'صدر دجاج في المرقة', 'صدر دجاج مسلوق', 'morceau blanc poulet'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 31.0,
    fat_per_100g: 3.0,
    fiber_per_100g: 0,
    default_portion_g: 120,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 demi-blanc de poulet (120 g = 0 g glucides, 37 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-poulet-roti',
    name_fr: 'Morceau de poulet rôti cuit au four',
    name_ar: 'قطعة دجاج محمر في الفرن',
    name_tn: 'Djej mhammar fel koucha',
    aliases: [
      'poulet rôti', 'poulet au four', 'morceau poulet roti', 'djej mhammar',
      'دجاج محمر', 'دجاج في الفرن', 'قطعة دجاج محمر'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 27.0,
    fat_per_100g: 9.5,
    fiber_per_100g: 0,
    default_portion_g: 130,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 part de poulet rôti (130 g = 0 g glucides, 35 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-escalope-grillee',
    name_fr: 'Morceau d’escalope de dinde / poulet grillé',
    name_ar: 'قطعة إسكالوب مشوي على المقلاة أو الشواية',
    name_tn: 'Escalope mechwi',
    aliases: [
      'escalope grillée', 'escalope de dinde grillée', 'escalope dinde',
      'escalope poulet grillé', 'إسكالوب مشوي', 'escalope mechwia'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 30.5,
    fat_per_100g: 2.5,
    fiber_per_100g: 0,
    default_portion_g: 120,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 pièce d’escalope grillée (120 g = 0 g glucides, 36 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-escalope-panee',
    name_fr: 'Morceau d’escalope panée',
    name_ar: 'قطعة إسكالوب مقلي بالبقسماط (بانيه)',
    name_tn: 'Escalope pané',
    aliases: [
      'escalope panée', 'escalope pane', 'escalope frite', 'escalope milanaise',
      'إسكالوب بانيه', 'إسكالوب مقلي'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 9.0,
    protein_per_100g: 21.0,
    fat_per_100g: 11.0,
    fiber_per_100g: 0.6,
    default_portion_g: 110,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 escalope panée (110 g ≈ 10 g glucides chapelure)',
    glycemic_index: 55,
    glycemic_load: 5,
  },
  {
    id: 'viande-foie-kamounia',
    name_fr: 'Morceau de foie de bœuf / mouton cuit dans la kamounia',
    name_ar: 'قطعة كبدة طايبة في الكمونية',
    name_tn: 'Kebda kamounia',
    aliases: [
      'foie kamounia', 'morceau de foie kamounia', 'morceau foie agneau',
      'kebda fel kamounia', 'كبدة في الكمونية', 'كبدة علوش'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 2.2,
    protein_per_100g: 21.0,
    fat_per_100g: 5.5,
    fiber_per_100g: 0,
    default_portion_g: 80,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: 'Portion de dés de foie en sauce (80 g ≈ 2 g glucides, 17 g protéines)',
    glycemic_index: 20,
    glycemic_load: 0,
  },
  {
    id: 'viande-foie-grille',
    name_fr: 'Morceau de foie d’agneau grillé ou poêlé',
    name_ar: 'قطعة كبدة علوش مشوية',
    name_tn: 'Kebda mechouia',
    aliases: [
      'foie grillé', 'foie poêlé', 'kebda mechouia', 'brochette de foie',
      'كبدة مشوية', 'قطعة كبدة'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 2.0,
    protein_per_100g: 22.0,
    fat_per_100g: 4.8,
    fiber_per_100g: 0,
    default_portion_g: 80,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 tranche ou brochette de foie (80 g ≈ 2 g glucides, 18 g protéines)',
    glycemic_index: 20,
    glycemic_load: 0,
  },
  {
    id: 'viande-kadid',
    name_fr: 'Morceau de viande séchée traditionnelle (Kadid) cuit dans la sauce ou couscous',
    name_ar: 'قطعة قديد تونسي طايبة في المرقة أو الكسكسي',
    name_tn: 'Qadid tayeb',
    aliases: [
      'kadid', 'gueddid', 'morceau de kadid', 'viande séchée', 'قديد',
      'طريف قديد', 'kadid kousksi'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 35.0,
    fat_per_100g: 18.0,
    fiber_per_100g: 0,
    default_portion_g: 45,
    source: 'INNT Tunis / Patrimoine Aïd',
    confidence_base: 'high',
    serving_unit_description: '1 morceau de kadid réhydraté cuit (45 g = 0 g glucides, 16 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-dromadaire',
    name_fr: 'Morceau de viande de dromadaire / chameau cuit dans la sauce',
    name_ar: 'قطعة لحم إبل / جمل طايبة في المرقة',
    name_tn: 'Lham jmel fel marqa',
    aliases: [
      'viande de chameau', 'viande de dromadaire', 'lham jmel', 'morceau de dromadaire',
      'لحم جمل', 'لحم إبل', 'طريف لحم جمل'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 26.0,
    fat_per_100g: 5.0,
    fiber_per_100g: 0,
    default_portion_g: 100,
    source: 'INNT Tunis / Sud tunisien',
    confidence_base: 'high',
    serving_unit_description: '1 morceau maigre mijoté (100 g = 0 g glucides, 26 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-cotelette-agneau',
    name_fr: 'Pièce de côtelette d’agneau grillée',
    name_ar: 'كوتلات / ضلع علوش مشوي',
    name_tn: 'Cotelette allouch mechwi',
    aliases: [
      'cotelette agneau', 'cotelette d agneau', 'côtelette d agneau grillée',
      'كوتلات علوش', 'ضلع علوش', 'cotelette mechwia'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 25.0,
    fat_per_100g: 20.0,
    fiber_per_100g: 0,
    default_portion_g: 80,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 côtelette d’agneau grillée (80 g = 0 g glucides, 20 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-merguez-grillee',
    name_fr: 'Pièce de merguez artisanale tunisienne grillée',
    name_ar: 'كعبة مرقاز تونسي مشوي',
    name_tn: 'Kaabet merguez mechwi',
    aliases: [
      'merguez grillée', 'une merguez', 'merguez tunisienne', 'kaabet merguez',
      'مرقاز مشوي', 'كعبة مرقاز', 'merguez'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 1.0,
    protein_per_100g: 16.0,
    fat_per_100g: 28.0,
    fiber_per_100g: 0.2,
    default_portion_g: 50,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 pièce de merguez (50 g ≈ 0.5 g glucides, 8 g protéines)',
    glycemic_index: 15,
    glycemic_load: 0,
  },
  {
    id: 'viande-merguez-sauce',
    name_fr: 'Pièce de merguez artisanale cuite dans la sauce / ojja',
    name_ar: 'كعبة مرقاز طايبة في المرقة أو العجة',
    name_tn: 'Merguez fel marqa / ojja',
    aliases: [
      'merguez dans la sauce', 'merguez ojja', 'merguez mijotée',
      'مرقاز في المرقة', 'مرقاز عجة', 'merguez marqa'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 1.0,
    protein_per_100g: 15.0,
    fat_per_100g: 27.0,
    fiber_per_100g: 0.2,
    default_portion_g: 50,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 merguez cuite en sauce (50 g ≈ 0.5 g glucides, 8 g protéines)',
    glycemic_index: 15,
    glycemic_load: 0,
  },
  {
    id: 'viande-kefta-boulette',
    name_fr: 'Pièce de boulette de viande hachée (Kefta) cuite dans la sauce',
    name_ar: 'كعبة كفتة لحم مفروم طايبة في الصلصة',
    name_tn: 'Kaabet kefta fel salsa',
    aliases: [
      'boulette kefta', 'boulette de viande', 'kefta', 'kaaba kefta',
      'كفتة في الصلصة', 'كعبة كفتة', 'boulette de viande hachée'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 2.5,
    protein_per_100g: 19.0,
    fat_per_100g: 12.0,
    fiber_per_100g: 0.5,
    default_portion_g: 40,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 boulette kefta (40 g ≈ 1 g glucides, 8 g protéines)',
    glycemic_index: 20,
    glycemic_load: 0,
  },
  {
    id: 'viande-poisson-couscous',
    name_fr: 'Morceau de poisson (daurade / loup / mérou) cuit dans la sauce de couscous',
    name_ar: 'قطعة حوت (وراطة / قاروص / مناني) طايبة في مرقة الكسكسي',
    name_tn: 'Taraf houth kousksi',
    aliases: [
      'morceau de poisson couscous', 'poisson couscous', 'morceau daurade',
      'morceau merou', 'morceau loup', 'قطعة حوت في الكسكسي', 'حوت كسكسي',
      'lham houth'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 22.0,
    fat_per_100g: 3.5,
    fiber_per_100g: 0,
    default_portion_g: 120,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 morceau cuit dans le bouillon (120 g = 0 g glucides, 26 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-poisson-four',
    name_fr: 'Morceau de poisson cuit au four (mosli houth)',
    name_ar: 'قطعة حوت طايبة في الفرن (مصلي حوت)',
    name_tn: 'Houth fel koucha / mosli',
    aliases: [
      'poisson au four', 'poisson mosli', 'morceau poisson au four',
      'حوت في الفرن', 'مصلي حوت قطعة', 'houth koucha'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 23.0,
    fat_per_100g: 4.5,
    fiber_per_100g: 0,
    default_portion_g: 130,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 part de poisson rôti au four (130 g = 0 g glucides, 30 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-poisson-grille',
    name_fr: 'Morceau de poisson noble grillé (daurade / bar / mérou)',
    name_ar: 'حوتة كاملة أو قطعة حوت مشوي على الفحم',
    name_tn: 'Houth mechwi',
    aliases: [
      'poisson grillé', 'daurade grillée', 'loup grillé', 'houth mechwi',
      'حوت مشوي', 'وراطة مشوية', 'قاروص مشوي',
      'poisson', 'poissons', 'حوت', 'سمك'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 24.0,
    fat_per_100g: 3.0,
    fiber_per_100g: 0,
    default_portion_g: 150,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 poisson moyen ou filet grillé (150 g = 0 g glucides, 36 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-thon-sauce',
    name_fr: 'Morceau de thon frais cuit dans la sauce',
    name_ar: 'قطعة تن أحمر طازج طايبة في المرقة',
    name_tn: 'Thon frais fel marqa',
    aliases: [
      'thon frais sauce', 'morceau thon frais', 'steak de thon cuit',
      'تن طازج في المرقة', 'قطعة تن'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0,
    protein_per_100g: 27.0,
    fat_per_100g: 4.0,
    fiber_per_100g: 0,
    default_portion_g: 100,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 tranche de thon frais (100 g = 0 g glucides, 27 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-oeuf-dur',
    name_fr: 'Pièce d’œuf dur cuit dans l’eau',
    name_ar: 'عظمة مسلوقة (بيضة مسلوقة)',
    name_tn: 'Adhma maslouqa',
    aliases: [
      'oeuf dur', 'œuf dur', 'oeuf bouilli', 'adhma maslouqa',
      'عظمة مسلوقة', 'بيضة مسلوقة', 'oeuf'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0.7,
    protein_per_100g: 12.6,
    fat_per_100g: 9.8,
    fiber_per_100g: 0,
    default_portion_g: 50,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 œuf entier dur (50 g ≈ 0.3 g glucides, 6.3 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-oeuf-poche',
    name_fr: 'Pièce d’œuf poché cuit dans la sauce / lablabi',
    name_ar: 'عظمة مروبة طايبة في المرقة أو اللبلابي',
    name_tn: 'Adhma mrawba',
    aliases: [
      'oeuf poché', 'œuf poché', 'oeuf mollet', 'oeuf lablabi', 'adhma mrawba',
      'عظمة مروبة', 'عظمة في اللبلابي'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 0.6,
    protein_per_100g: 12.5,
    fat_per_100g: 9.5,
    fiber_per_100g: 0,
    default_portion_g: 50,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 œuf poché coulant (50 g ≈ 0.3 g glucides, 6.2 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'viande-osban-piece',
    name_fr: 'Pièce d’osban cuite dans le couscous (tripe farcie tunisienne)',
    name_ar: 'كعبة عصبان تونسي طايبة في الكسكسي',
    name_tn: 'Kaabet osban',
    aliases: [
      'osban', 'osbane', 'usban', 'kaabet osban', 'tripe farcie',
      'عصبان', 'كعبة عصبان', 'عصبانة'
    ],
    category: 'viandes_proteines',
    carbs_per_100g: 3.5,
    protein_per_100g: 15.0,
    fat_per_100g: 14.0,
    fiber_per_100g: 1.2,
    default_portion_g: 90,
    source: 'INNT Tunis / Patrimoine Aïd',
    confidence_base: 'high',
    serving_unit_description: '1 pièce d’osban traditionnel (90 g ≈ 3 g glucides, 14 g protéines)',
    glycemic_index: 35,
    glycemic_load: 1,
  },

  // =========================================================================
  // NOUVEAUX PLATS CUISINÉS & TRADITIONNELS TUNISIENS
  // =========================================================================
  {
    id: 'plat-new-market-jilbana',
    name_fr: 'Market Jilbana (Mijoté de petits pois à la viande d’agneau ou veau)',
    name_ar: 'مارقة جلبانة بلحم العلوش أو العجل',
    name_tn: 'Marqet jilbana bel lham',
    aliases: [
      'market jilbana', 'marqa jilbana', 'jilbana bel lham', 'ragoût petits pois',
      'مارقة جلبانة', 'مرقة جلبانة', 'جلبانة باللحم'
    ],
    category: 'plats',
    carbs_per_100g: 10.5,
    protein_per_100g: 8.5,
    fat_per_100g: 6.0,
    fiber_per_100g: 4.2,
    default_portion_g: 280,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 assiette creuse garnie (280 g ≈ 29 g glucides)',
    glycemic_index: 45,
    glycemic_load: 13,
  },
  {
    id: 'plat-new-market-loubia',
    name_fr: 'Market Loubia (Mijoté de haricots blancs à la viande de bœuf)',
    name_ar: 'مارقة لوبيا بلحم البقر',
    name_tn: 'Marqet loubia bel baqri',
    aliases: [
      'market loubia', 'marqa loubia', 'loubia bel lham', 'loubia',
      'مارقة لوبيا', 'مرقة لوبيا', 'لوبيا باللحم'
    ],
    category: 'plats',
    carbs_per_100g: 11.5,
    protein_per_100g: 9.0,
    fat_per_100g: 5.5,
    fiber_per_100g: 5.0,
    default_portion_g: 280,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 assiette creuse de loubia (280 g ≈ 32 g glucides)',
    glycemic_index: 42,
    glycemic_load: 13,
  },
  {
    id: 'plat-new-mosli-agneau',
    name_fr: 'Mosli d’agneau au four aux pommes de terre et piments',
    name_ar: 'مصلي علوش في الفرن بالبطاطا والفلفل',
    name_tn: 'Mosli allouch fel koucha',
    aliases: [
      'mosli agneau', 'mosli allouch', 'allouch mosli', 'mosli au four',
      'مصلي علوش', 'مصلي باللحم', 'mosli fel koucha'
    ],
    category: 'plats',
    carbs_per_100g: 10.0,
    protein_per_100g: 11.0,
    fat_per_100g: 9.5,
    fiber_per_100g: 1.8,
    default_portion_g: 320,
    source: 'INNT Tunis / Étude nutritionnelle',
    confidence_base: 'high',
    serving_unit_description: '1 portion de mosli garni (320 g ≈ 32 g glucides)',
    glycemic_index: 58,
    glycemic_load: 19,
  },
  {
    id: 'plat-new-mosli-poulet',
    name_fr: 'Mosli de poulet au four avec pommes de terre',
    name_ar: 'مصلي دجاج في الفرن بالبطاطا',
    name_tn: 'Mosli djej fel koucha',
    aliases: [
      'mosli poulet', 'mosli djej', 'poulet mosli', 'poulet pommes de terre four',
      'مصلي دجاج', 'دجاج مصلي في الفرن'
    ],
    category: 'plats',
    carbs_per_100g: 9.5,
    protein_per_100g: 12.0,
    fat_per_100g: 6.5,
    fiber_per_100g: 1.7,
    default_portion_g: 300,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 portion de mosli poulet (300 g ≈ 28 g glucides)',
    glycemic_index: 56,
    glycemic_load: 16,
  },
  {
    id: 'plat-new-mosli-poisson',
    name_fr: 'Mosli de poisson au four (daurade / loup)',
    name_ar: 'مصلي حوت بالبطاطا في الفرن',
    name_tn: 'Mosli houth fel koucha',
    aliases: [
      'mosli poisson', 'mosli houth', 'poisson au four pommes de terre',
      'مصلي حوت', 'حوت مصلي'
    ],
    category: 'plats',
    carbs_per_100g: 8.5,
    protein_per_100g: 11.5,
    fat_per_100g: 5.0,
    fiber_per_100g: 1.6,
    default_portion_g: 300,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 portion de mosli poisson (300 g ≈ 25 g glucides)',
    glycemic_index: 54,
    glycemic_load: 14,
  },
  {
    id: 'plat-new-allouch-koucha',
    name_fr: 'Allouch fel Koucha (Gigot / épaule d’agneau confite au four)',
    name_ar: 'لحم علوش مصلي في الكوشة بالأعشاب',
    name_tn: 'Allouch fel koucha',
    aliases: [
      'allouch fel koucha', 'agneau koucha', 'agneau au four tunisien',
      'لحم علوش في الكوشة', 'allouch koucha'
    ],
    category: 'plats',
    carbs_per_100g: 4.5,
    protein_per_100g: 16.0,
    fat_per_100g: 14.0,
    fiber_per_100g: 1.0,
    default_portion_g: 260,
    source: 'Patrimoine gastronomique tunisien',
    confidence_base: 'high',
    serving_unit_description: '1 assiette généreuse sans pain (260 g ≈ 12 g glucides)',
    glycemic_index: 45,
    glycemic_load: 5,
  },
  {
    id: 'plat-new-market-batata',
    name_fr: 'Market Batata (Mijoté de pommes de terre à la viande)',
    name_ar: 'مارقة بطاطا بلحم البقر أو الدجاج',
    name_tn: 'Marqet batata bel lham',
    aliases: [
      'market batata', 'marqa batata', 'ragoût pommes de terre',
      'مارقة بطاطا', 'مرقة بطاطا', 'بطاطا بالمرقة'
    ],
    category: 'plats',
    carbs_per_100g: 12.5,
    protein_per_100g: 7.0,
    fat_per_100g: 5.5,
    fiber_per_100g: 2.1,
    default_portion_g: 260,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 assiette creuse (260 g ≈ 33 g glucides)',
    glycemic_index: 65,
    glycemic_load: 21,
  },
  {
    id: 'plat-new-market-khodhra',
    name_fr: 'Market Khodhra (Mijoté de légumes traditionnels)',
    name_ar: 'مارقة خضار مشكلة (سفنارية، قرع، لفت)',
    name_tn: 'Marqet khodhra',
    aliases: [
      'market khodhra', 'marqa khodra', 'ragoût de légumes',
      'مارقة خضار', 'مرقة خضرة', 'خضار مطبوخة'
    ],
    category: 'plats',
    carbs_per_100g: 6.0,
    protein_per_100g: 3.5,
    fat_per_100g: 4.5,
    fiber_per_100g: 3.0,
    default_portion_g: 240,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 assiette de légumes mijotés (240 g ≈ 14 g glucides)',
    glycemic_index: 40,
    glycemic_load: 6,
  },
  {
    id: 'plat-new-gnaouia',
    name_fr: 'Gnaouia (Ragoût de gombos à la viande d’agneau)',
    name_ar: 'قناوية بلحم العلوش (ملوخية البامية)',
    name_tn: 'Gnaouia bel allouch',
    aliases: [
      'gnaouia', 'gnaweya', 'ragoût gombos', 'okra tunisien',
      'قناوية', 'قناوية بالعلوش', 'بامية تونسية'
    ],
    category: 'plats',
    carbs_per_100g: 5.5,
    protein_per_100g: 8.5,
    fat_per_100g: 7.0,
    fiber_per_100g: 3.4,
    default_portion_g: 240,
    source: 'INNT Tunis / Cap Bon & Sahel',
    confidence_base: 'high',
    serving_unit_description: '1 portion de gnaouia sans pain (240 g ≈ 13 g glucides)',
    glycemic_index: 35,
    glycemic_load: 5,
  },
  {
    id: 'plat-new-madfouna',
    name_fr: 'Madfouna tunisienne (Mijoté de bœuf aux blettes et haricots)',
    name_ar: 'مدفونة تونسية بلحم البقر والسلق واللوبيا',
    name_tn: 'Madfouna tounsiya',
    aliases: [
      'madfouna', 'medfouna', 'مدفونة', 'مدفونة تونسية'
    ],
    category: 'plats',
    carbs_per_100g: 5.5,
    protein_per_100g: 13.5,
    fat_per_100g: 15.0,
    fiber_per_100g: 3.6,
    default_portion_g: 250,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 assiette dense de madfouna sans pain (250 g ≈ 14 g glucides)',
    glycemic_index: 32,
    glycemic_load: 4,
  },
  {
    id: 'plat-new-borghol-tfawer',
    name_fr: 'Borghol tfawer à l’agneau et légumes (Boulghour vapeur)',
    name_ar: 'برغل مفور بلحم العلوش والخضار والحمص',
    name_tn: 'Borghol mfawer',
    aliases: [
      'borghol tfawer', 'borghol mfawer', 'boulghour vapeur',
      'برغل مفور', 'برغل بالعلوش', 'borghol allouch'
    ],
    category: 'plats',
    carbs_per_100g: 22.0,
    protein_per_100g: 8.5,
    fat_per_100g: 5.5,
    fiber_per_100g: 4.5,
    default_portion_g: 320,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 assiette complète de borghol (320 g ≈ 70 g glucides)',
    glycemic_index: 48,
    glycemic_load: 34,
  },
  {
    id: 'plat-new-borghol-jery',
    name_fr: 'Borghol jery au poisson / poulet (Soupe pimentée)',
    name_ar: 'برغل جاري حار بالدجاج أو الحوت',
    name_tn: 'Borghol jery',
    aliases: [
      'borghol jery', 'borghol jeri', 'soupe borghol',
      'برغل جاري', 'شربة برغل'
    ],
    category: 'plats',
    carbs_per_100g: 13.5,
    protein_per_100g: 6.2,
    fat_per_100g: 3.8,
    fiber_per_100g: 2.8,
    default_portion_g: 260,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 bol de soupe borghol (260 g ≈ 35 g glucides)',
    glycemic_index: 45,
    glycemic_load: 16,
  },
  {
    id: 'plat-new-chakhchoukha',
    name_fr: 'Chakhchoukha tunisienne au poulet et légumes',
    name_ar: 'شخشوخة تونسية بالدجاج ومرقة الخضار',
    name_tn: 'Chakhchoukha bel djej',
    aliases: [
      'chakhchoukha', 'chakhchoukha tunisienne', 'chakhchoukha poulet',
      'شخشوخة', 'شخشوخة بالدجاج'
    ],
    category: 'plats',
    carbs_per_100g: 24.0,
    protein_per_100g: 9.5,
    fat_per_100g: 5.8,
    fiber_per_100g: 3.1,
    default_portion_g: 320,
    source: 'INNT Tunis / Sud tunisien',
    confidence_base: 'high',
    serving_unit_description: '1 grand plat de chakhchoukha (320 g ≈ 77 g glucides)',
    glycemic_index: 58,
    glycemic_load: 45,
  },
  {
    id: 'plat-new-chorba-lssan-asfour',
    name_fr: 'Chorba Lssan Asfour au poulet (Langues d’oiseau)',
    name_ar: 'شربة لسان عصفور بالدجاج والطماطم',
    name_tn: 'Chorba lsen asfour bel djej',
    aliases: [
      'chorba lssan asfour', 'chorba lsen asfour', 'soupe langue d oiseau',
      'شربة لسان عصفور', 'لسان عصفور', 'chorba orzo'
    ],
    category: 'plats',
    carbs_per_100g: 13.0,
    protein_per_100g: 5.5,
    fat_per_100g: 3.2,
    fiber_per_100g: 1.5,
    default_portion_g: 250,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 bol de chorba (250 g ≈ 32 g glucides)',
    glycemic_index: 52,
    glycemic_load: 17,
  },
  {
    id: 'plat-new-chorba-frik-poisson',
    name_fr: 'Chorba Frik au poisson (Mérou / daurade)',
    name_ar: 'شربة فريك بالحوت (مناني أو وراطة)',
    name_tn: 'Chorba frik bel houth',
    aliases: [
      'chorba frik poisson', 'chorba frik houth', 'soupe frik poisson',
      'شربة فريك بالحوت', 'فريك بالحوت'
    ],
    category: 'plats',
    carbs_per_100g: 10.0,
    protein_per_100g: 7.5,
    fat_per_100g: 2.8,
    fiber_per_100g: 3.2,
    default_portion_g: 260,
    source: 'INNT Tunis / Terroir côtier',
    confidence_base: 'high',
    serving_unit_description: '1 bol de chorba poisson (260 g ≈ 26 g glucides)',
    glycemic_index: 44,
    glycemic_load: 11,
  },
  {
    id: 'plat-new-kefta-sauce',
    name_fr: 'Kefta tunisienne en sauce tomate (Boulettes)',
    name_ar: 'كفتة تونسية بصلصة الطماطم الحارة',
    name_tn: 'Kefta bel salsa',
    aliases: [
      'kefta sauce', 'kefta en sauce', 'boulettes sauce tomate',
      'كفتة بالصلصة', 'كفتة تونسية', 'kefta salsa'
    ],
    category: 'plats',
    carbs_per_100g: 6.0,
    protein_per_100g: 11.5,
    fat_per_100g: 8.5,
    fiber_per_100g: 1.5,
    default_portion_g: 220,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 assiette de boulettes en sauce sans pain (220 g ≈ 13 g glucides)',
    glycemic_index: 35,
    glycemic_load: 5,
  },
  {
    id: 'plat-new-fondouk-ghalla',
    name_fr: 'Fondouk El Ghalla (Légumes farcis au four à la viande hachée)',
    name_ar: 'فندق الغلة باللحم المفروم في الفرن',
    name_tn: 'Fondouk el ghalla',
    aliases: [
      'fondouk el ghalla', 'fondouk ghalla', 'légumes farcis tunisiens',
      'فندق الغلة', 'خضار محشية باللحم'
    ],
    category: 'plats',
    carbs_per_100g: 6.8,
    protein_per_100g: 7.5,
    fat_per_100g: 7.0,
    fiber_per_100g: 2.6,
    default_portion_g: 250,
    source: 'INNT Tunis / Cuisine bourgeoise tunisoise',
    confidence_base: 'high',
    serving_unit_description: '2 pièces de légumes farcis (250 g ≈ 17 g glucides)',
    glycemic_index: 40,
    glycemic_load: 7,
  },
  {
    id: 'plat-new-ain-sbaniouria',
    name_fr: 'Ain Sbaniouria (Roulé de viande hachée, épinards et œufs durs)',
    name_ar: 'عين سبنيورية باللحم المفروم والسبناخ والعظام',
    name_tn: 'Ain sbaniouria',
    aliases: [
      'ain sbaniouria', '3in sbaniouria', 'pain de viande tunisien',
      'عين سبنيورية', 'رولي لحم مفروم'
    ],
    category: 'plats',
    carbs_per_100g: 3.2,
    protein_per_100g: 17.5,
    fat_per_100g: 10.5,
    fiber_per_100g: 1.4,
    default_portion_g: 180,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '2 tranches de roulé (180 g ≈ 6 g glucides, 31 g protéines)',
    glycemic_index: 25,
    glycemic_load: 2,
  },
  {
    id: 'plat-new-tajine-malsouka',
    name_fr: 'Tajine Malsouka (Tajine feuilleté aux feuilles de brik et poulet)',
    name_ar: 'طاجين ملسوقة تونسي بالدجاج والجبن',
    name_tn: 'Tajine malsouka',
    aliases: [
      'tajine malsouka', 'tajine malsouqa', 'tajine feuilles de brik',
      'طاجين ملسوقة', 'طاجين ورقة'
    ],
    category: 'plats',
    carbs_per_100g: 12.0,
    protein_per_100g: 14.0,
    fat_per_100g: 13.5,
    fiber_per_100g: 1.2,
    default_portion_g: 160,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 part carrée de tajine malsouka (160 g ≈ 19 g glucides)',
    glycemic_index: 52,
    glycemic_load: 10,
  },
  {
    id: 'plat-new-tajine-sbenegh',
    name_fr: 'Tajine Sbenegh (Tajine aux épinards, viande et fromage)',
    name_ar: 'طاجين سبناخ باللحم والجبن',
    name_tn: 'Tajine sbenegh',
    aliases: [
      'tajine sbenegh', 'tajine épinards', 'tajine spinakh',
      'طاجين سبناخ', 'طاجين سبانخ'
    ],
    category: 'plats',
    carbs_per_100g: 4.2,
    protein_per_100g: 13.5,
    fat_per_100g: 12.0,
    fiber_per_100g: 2.2,
    default_portion_g: 150,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 part généreuse (150 g ≈ 6 g glucides, 20 g protéines)',
    glycemic_index: 28,
    glycemic_load: 2,
  },
  {
    id: 'plat-new-tajine-el-bey',
    name_fr: 'Tajine el Bey (Tajine tricolore bœuf, épinards et amandes)',
    name_ar: 'طاجين الباي الملكي (ثلاث طبقات)',
    name_tn: 'Tajine el bey',
    aliases: [
      'tajine el bey', 'tajine bey', 'tajine royal tunisien',
      'طاجين الباي', 'طاجين باي'
    ],
    category: 'plats',
    carbs_per_100g: 6.5,
    protein_per_100g: 16.0,
    fat_per_100g: 14.5,
    fiber_per_100g: 2.5,
    default_portion_g: 140,
    source: 'INNT Tunis / Fêtes et réceptions',
    confidence_base: 'high',
    serving_unit_description: '1 part tricolore (140 g ≈ 9 g glucides, 22 g protéines)',
    glycemic_index: 30,
    glycemic_load: 3,
  },
  {
    id: 'plat-new-omek-houria',
    name_fr: 'Slatet Omek Houria (Purée de carottes à l’ail, harissa, œuf et thon)',
    name_ar: 'سلاطة أمك حورية بالسفنارية والهاريسة والتن',
    name_tn: 'Omek houria',
    aliases: [
      'omek houria', 'slatet omek houria', 'salade carottes tunisienne',
      'أمك حورية', 'سلاطة أمك حورية'
    ],
    category: 'fruits_legumes',
    carbs_per_100g: 6.5,
    protein_per_100g: 4.8,
    fat_per_100g: 6.5,
    fiber_per_100g: 2.8,
    default_portion_g: 150,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 bol individuel garni (150 g ≈ 10 g glucides)',
    glycemic_index: 45,
    glycemic_load: 4,
  },
  {
    id: 'plat-new-salade-poulpe',
    name_fr: 'Salade de poulpe tunisienne (Karnit)',
    name_ar: 'سلاطة قرنيط تونسية بزيت الزيتون والليمون',
    name_tn: 'Slatet qarnit',
    aliases: [
      'salade poulpe', 'salade karnit', 'slatet qarnit', 'salade de poulpe',
      'سلاطة قرنيط', 'قرنيط'
    ],
    category: 'plats',
    carbs_per_100g: 3.5,
    protein_per_100g: 15.0,
    fat_per_100g: 5.5,
    fiber_per_100g: 1.2,
    default_portion_g: 160,
    source: 'INNT Tunis / Kerkennah',
    confidence_base: 'high',
    serving_unit_description: '1 assiette de salade de poulpe (160 g ≈ 6 g glucides, 24 g protéines)',
    glycemic_index: 25,
    glycemic_load: 1,
  },
  {
    id: 'plat-new-couscous-osban',
    name_fr: 'Couscous Osban traditionnel',
    name_ar: 'كسكسي بالعصبان والخضار والحمص',
    name_tn: 'Kousksi bel osban',
    aliases: [
      'couscous osban', 'kousksi osban', 'couscous aux tripes farcies',
      'كسكسي بالعصبان', 'كسكسي عصبان'
    ],
    category: 'plats',
    carbs_per_100g: 22.0,
    protein_per_100g: 8.5,
    fat_per_100g: 7.5,
    fiber_per_100g: 2.3,
    default_portion_g: 380,
    source: 'INNT Tunis / Tradition Aïd',
    confidence_base: 'high',
    serving_unit_description: '1 grand plat individuel avec osban (380 g ≈ 84 g glucides)',
    glycemic_index: 60,
    glycemic_load: 50,
  },
  {
    id: 'plat-new-couscous-poulet',
    name_fr: 'Couscous au poulet et légumes',
    name_ar: 'كسكسي بالدجاج والخضار والحمص',
    name_tn: 'Kousksi bel djej',
    aliases: [
      'couscous poulet', 'kousksi djej', 'couscous au poulet',
      'كسكسي بالدجاج', 'كسكسي دجاج'
    ],
    category: 'plats',
    carbs_per_100g: 21.0,
    protein_per_100g: 8.8,
    fat_per_100g: 4.5,
    fiber_per_100g: 2.2,
    default_portion_g: 350,
    source: 'INNT Tunis',
    confidence_base: 'high',
    serving_unit_description: '1 assiette complète avec poulet et légumes (350 g ≈ 74 g glucides)',
    glycemic_index: 60,
    glycemic_load: 44,
  },
  {
    id: 'plat-new-mechoui-agneau',
    name_fr: 'Méchoui tunisien (Agneau grillé au feu de bois)',
    name_ar: 'مشوي علوش تونسي على الفحم',
    name_tn: 'Mechwi allouch',
    aliases: [
      'mechoui', 'mechwi', 'agneau grillé', 'viande grillée',
      'مشوي علوش', 'مشوي تونسي'
    ],
    category: 'plats',
    carbs_per_100g: 0,
    protein_per_100g: 26.0,
    fat_per_100g: 17.0,
    fiber_per_100g: 0,
    default_portion_g: 200,
    source: 'INNT Tunis / CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 portion d’agneau grillé (200 g = 0 g glucides, 52 g protéines)',
    glycemic_index: 0,
    glycemic_load: 0,
  },
  {
    id: 'plat-new-chapati-mahdia',
    name_fr: 'Chapati de Mahdia traditionnel',
    name_ar: 'شباتي المهدية بالبيض والتن والجبن',
    name_tn: 'Chapati Mahdia',
    aliases: [
      'chapati', 'chapati mahdia', 'chapati tunisien',
      'شباتي', 'شباتي المهدية'
    ],
    category: 'plats',
    carbs_per_100g: 28.0,
    protein_per_100g: 10.5,
    fat_per_100g: 11.0,
    fiber_per_100g: 2.2,
    default_portion_g: 220,
    source: 'Relevé street-food Sahel',
    confidence_base: 'high',
    serving_unit_description: '1 chapati entier farci (220 g ≈ 62 g glucides)',
    glycemic_index: 62,
    glycemic_load: 38,
  },
  {
    id: 'plat-new-makloub-escalope',
    name_fr: 'Makloub à l’escalope et fromage',
    name_ar: 'مقلوب بالإسكالوب والجبن والسلاطة',
    name_tn: 'Makloub escalope',
    aliases: [
      'makloub', 'makloub escalope', 'sandwich makloub',
      'مقلوب', 'مقلوب إسكالوب'
    ],
    category: 'plats',
    carbs_per_100g: 26.0,
    protein_per_100g: 12.0,
    fat_per_100g: 10.5,
    fiber_per_100g: 2.0,
    default_portion_g: 260,
    source: 'Relevé fast-food tunisien',
    confidence_base: 'high',
    serving_unit_description: '1 makloub garni complet (260 g ≈ 68 g glucides)',
    glycemic_index: 64,
    glycemic_load: 43,
  },
  {
    id: 'plat-new-baguette-farcie',
    name_fr: 'Baguette farcie tunisienne (escalope et fromage)',
    name_ar: 'باغيت فارسي بالإسكالوب والجبن',
    name_tn: 'Baguette farcie',
    aliases: [
      'baguette farcie', 'baguette farcie escalope',
      'باغيت فارسي', 'خبزة محشية'
    ],
    category: 'plats',
    carbs_per_100g: 29.0,
    protein_per_100g: 11.0,
    fat_per_100g: 11.5,
    fiber_per_100g: 2.1,
    default_portion_g: 240,
    source: 'Fast-food tunisien',
    confidence_base: 'high',
    serving_unit_description: '1 baguette farcie moyenne (240 g ≈ 70 g glucides)',
    glycemic_index: 66,
    glycemic_load: 46,
  },

  // Glucides de ces cinq fiches déclarés validés par un soignant le 2026-12-26
  {
    id: 'viande-poisson-frit',
    name_fr: 'Poisson frit (fariné)',
    name_ar: 'حوت مقلي',
    name_tn: 'Hout mokli',
    aliases: ['poisson frit', 'poisson fariné', 'poisson fariné frit', 'friture de poisson', 'sardines frites', 'sardine frite', 'سمك مقلي', 'سردين مقلي'],
    category: 'viandes_proteines',
    carbs_per_100g: 5,
    needs_carb_check: true, // 0,5 g sans enrobage, 13 g avec de la chapelure
    protein_per_100g: 23.1,
    fat_per_100g: 3.6,
    fiber_per_100g: 0.2,
    default_portion_g: 150,
    source: 'CoFID (poisson fariné frit) / CIQUAL',
    confidence_base: 'medium',
    serving_unit_description: '1 portion de poisson fariné frit (150 g ≈ 8 g glucides)',
  },
  {
    id: 'viande-poisson-pane',
    name_fr: 'Poisson pané (chapelure)',
    name_ar: 'حوت بانيه',
    name_tn: 'Hout pané',
    aliases: ['poisson pané', 'poisson pané frit', 'poisson frit pané', 'سمك بانيه', 'حوت مقلي بالبقسماط', 'سمك مقلي بالبقسماط'],
    category: 'viandes_proteines',
    carbs_per_100g: 13,
    protein_per_100g: 12.6,
    fat_per_100g: 9.6,
    fiber_per_100g: 0.9,
    default_portion_g: 150,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 portion de poisson pané (150 g ≈ 20 g glucides)',
  },
  {
    id: 'legume-salade-verte',
    name_fr: 'Salade verte (sans sauce)',
    name_ar: 'سلاطة خضراء',
    name_tn: 'Slata khadhra',
    aliases: ['salade verte', 'salades vertes', 'laitue', 'feuilles de salade', 'feuilles de laitue', 'salade et citron', 'salade verte et citron'],
    category: 'fruits_legumes',
    carbs_per_100g: 1.5,
    protein_per_100g: 1,
    fat_per_100g: 0.1,
    fiber_per_100g: 1.3,
    default_portion_g: 50,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 petite assiette (50 g ≈ 1 g glucides)',
  },
  {
    id: 'legume-courge',
    name_fr: 'Courge ou potiron cuit',
    name_ar: 'قرع',
    name_tn: 'Garaa',
    aliases: ['courge', 'courges', 'courge cuite', 'courge rouge', 'potiron', 'potirons', 'potiron cuit', 'citrouille', 'courge potiron', 'potiron courge', 'morceaux de courge', 'morceaux de potiron', 'قرع احمر'],
    category: 'fruits_legumes',
    carbs_per_100g: 4.5,
    protein_per_100g: 0.8,
    fat_per_100g: 0.1,
    fiber_per_100g: 2,
    default_portion_g: 100,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 portion de courge cuite (100 g ≈ 5 g glucides)',
  },
  {
    id: 'legume-navet',
    name_fr: 'Navet cuit',
    name_ar: 'لفت',
    name_tn: 'Left',
    aliases: ['navet', 'navets', 'navets cuits', 'morceaux de navet'],
    category: 'fruits_legumes',
    carbs_per_100g: 3.5,
    protein_per_100g: 0.9,
    fat_per_100g: 0.2,
    fiber_per_100g: 2.2,
    default_portion_g: 100,
    source: 'CIQUAL',
    confidence_base: 'high',
    serving_unit_description: '1 portion de navet cuit (100 g ≈ 4 g glucides)',
  },
];

/**
 * Catégorie de l'Index Glycémique
 */
export function getGlycemicCategory(ig?: number): {
  label: string;
  color: 'emerald' | 'amber' | 'rose' | 'slate';
  description: string;
} {
  if (ig === 0) {
    return { label: 'IG Nul (0g glucides)', color: 'emerald', description: 'Riche en protéines / lipides, impact direct sur glycémie nul' };
  }
  if (typeof ig !== 'number' || ig < 0) {
    return { label: 'Non mesuré', color: 'slate', description: 'Donnée en cours de validation' };
  }
  if (ig < 55) {
    return { label: 'IG Bas', color: 'emerald', description: 'Absorption lente, élévation glycémique modérée' };
  }
  if (ig <= 69) {
    return { label: 'IG Moyen', color: 'amber', description: 'Absorption intermédiaire' };
  }
  return { label: 'IG Élevé', color: 'rose', description: 'Pic glycémique rapide, ajuster le timing du bolus' };
}

/**
 * Calcul automatique de la charge glycémique
 */
export function calculateGlycemicLoad(carbsG: number, ig?: number): number {
  if (!ig || carbsG <= 0) return 0;
  return Math.round((ig * carbsG) / 100);
}

/**
 * Calcule la Charge Glycémique totale et l'Index Glycémique moyen d'un repas
 */
export function calculateMealGlycemicMetrics(
  items: { calculated_carbs: number; glycemic_index?: number; confirmed_weight_g: number; carbs_per_100g: number }[]
): {
  totalGlycemicLoad: number;
  averageGlycemicIndex: number;
  speedCategory: 'slow' | 'medium' | 'fast';
  speedLabel: string;
} {
  let totalCarbs = 0;
  let weightedIGSum = 0;
  let totalLoad = 0;

  for (const item of items) {
    const carbs = item.calculated_carbs;
    totalCarbs += carbs;
    const ig = item.glycemic_index || 55; // Default average if not specifically measured
    weightedIGSum += ig * carbs;
    totalLoad += (ig * carbs) / 100;
  }

  const averageIG = totalCarbs > 0 ? Math.round(weightedIGSum / totalCarbs) : 50;
  const roundedLoad = Math.round(totalLoad);

  let speedCategory: 'slow' | 'medium' | 'fast' = 'medium';
  let speedLabel = 'Absorption Intermédiaire (Standard)';

  if (averageIG < 50 && roundedLoad < 20) {
    speedCategory = 'slow';
    speedLabel = 'Absorption Lente (Élévation progressive)';
  } else if (averageIG >= 65 || roundedLoad >= 30) {
    speedCategory = 'fast';
    speedLabel = 'Absorption Rapide (Pic précoce, pré-bolus 15-20 min conseillé)';
  }

  return {
    totalGlycemicLoad: roundedLoad,
    averageGlycemicIndex: averageIG,
    speedCategory,
    speedLabel,
  };
}

/**
 * Détection de repas riche en graisses et protéines tunisiens (FPU)
 * et suggestion d'un double bolus (Dual-Wave / Bolus carré)
 */
export function evaluateDualWaveBolus(
  items: { name_fr: string; confirmed_weight_g: number; carbs_per_100g: number; category?: string }[],
  totalBolusUnits: number
): {
  is_recommended: boolean;
  immediate_pct: number;
  immediate_units: number;
  extended_pct: number;
  extended_units: number;
  duration_hours: number;
  reason: string;
} | undefined {
  const highFatProteinKeywords = [
    'agneau',
    'merguez',
    'kadid',
    'fromage',
    'frit',
    'huile',
    'brik',
    'mlawi',
    'bazine',
    'chapati',
    'makloub',
    'kafteji',
    'viande',
    'boeuf',
    'bœuf',
    'veau',
    'poulet',
    'foie',
    'poisson',
    'kefta',
    'mosli',
    'koucha',
    'osban',
    'escalope',
    'plat riche',
    'thon',
    'tajine',
  ];

  const matchingItem = items.find((it) =>
    highFatProteinKeywords.some((kw) => it.name_fr.toLowerCase().includes(kw))
  );

  if (matchingItem && totalBolusUnits >= 3.0) {
    const immediateUnits = Math.round(totalBolusUnits * 0.6 * 2) / 2;
    const extendedUnits = Number((totalBolusUnits - immediateUnits).toFixed(1));

    return {
      is_recommended: true,
      immediate_pct: 60,
      immediate_units: immediateUnits,
      extended_pct: 40,
      extended_units: extendedUnits,
      duration_hours: 2.5,
      reason: `Repas tunisien riche en lipides/protéines (${matchingItem.name_fr}) retardant la vidange gastrique et provoquant une élévation glycémique tardive (2h–4h).`,
    };
  }

  return undefined;
}

/**
 * Arabic and Derja phonetic normalizer for resilient culinary matching
 */
export function normalizeCulinaryTerm(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // remove Arabic tashkeel / harakat
    .replace(/[ڤ]/g, 'ق') // map Tunisian 'ڤ' to 'ق' (ڤازوزة -> قازوزة)
    .replace(/(?:غ|ك)ازوز/g, 'قازوز') // map غازوزة / كازوزة -> قازوزة
    .replace(/[إأآا]/g, 'ا')
    .replace(/[ةه]/g, 'ة')
    .replace(/[ىي]/g, 'ي')
    .replace(/[_\-+/]/g, ' ')
    .trim();
}

// Mots vides et qualificatifs génériques ignorés lors de la comparaison par mots-clés
const MATCH_STOPWORDS = new Set([
  'de', 'du', 'des', 'la', 'le', 'les', 'l', 'd', 'a', 'au', 'aux', 'et', 'en', 'avec', 'un', 'une',
  'w', 'b', 'bel', 'bil', 'fel', 'el',
]);
const MATCH_GENERIC_WORDS = new Set([
  'cuit', 'cuits', 'cuite', 'cuites', 'vapeur', 'nature', 'maison', 'standard', 'classique',
  'traditionnel', 'traditionnelle', 'traditionnels', 'tunisien', 'tunisienne', 'tunisiens', 'tunisiennes',
  'frais', 'fraiche', 'fraiches', 'artisanal', 'artisanale', 'morceau', 'piece',
]);
// Mots introduisant une négation : « sans sucre » ne doit jamais correspondre à « sucre »
const NEGATION_WORDS = new Set(['sans', 'بدون', 'بلا']);

const ARABIC_SCRIPT = /[؀-ۿ]/;

/**
 * Normalisation pour la recherche : minuscules, sans accents latins, ponctuation remplacée par des espaces.
 */
function foldForMatching(str: string): string {
  return normalizeCulinaryTerm(str)
    .replace(/œ/g, 'oe')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function significantTokens(folded: string): string[] {
  return folded.split(' ').filter((t) => t && !MATCH_STOPWORDS.has(t));
}

function containsPhrase(haystack: string, phrase: string): boolean {
  if (ARABIC_SCRIPT.test(phrase)) {
    // En arabe, les préfixes (ال، بال، و…) sont collés au mot : recherche de sous-chaîne
    return haystack.includes(phrase);
  }
  return ` ${haystack} `.includes(` ${phrase} `);
}

// « Jus de fraise », « pizza au thon » : précédée de ces mots, l'expression n'est qu'une garniture
const COMPLEMENT_BEFORE = /(?:^| )(?:au|aux|a|de|du|des|d|avec|dans)(?: (?:la|le|les|l))? $/;
// … sauf après un contenant ou une partie : « assiette de couscous », « cuisse de poulet »
const CONTAINER_BEFORE =
  /(?:^| )(?:assiette|plat|bol|verre|tasse|tranche|morceau|portion|part|cuisse|semoule|grain)s? (?:de|du|des|d)(?: (?:la|le|les|l))? $/;
const CONTAINER_START = /^(?:assiette|plat|bol|verre|tasse|tranche|morceau|portion|part)s? (?:de|du|des|d)(?: (?:la|le|les|l))? /;

/** Vrai si l'expression désigne l'aliment lui-même quelque part dans la requête latine. */
function namesTheFood(query: string, phrase: string): boolean {
  if (ARABIC_SCRIPT.test(phrase)) return true;
  const padded = ` ${query} `;
  for (let at = padded.indexOf(` ${phrase} `); at >= 0; at = padded.indexOf(` ${phrase} `, at + 1)) {
    const before = padded.slice(0, at + 1).trimStart();
    if (CONTAINER_BEFORE.test(before) || !COMPLEMENT_BEFORE.test(before)) return true;
  }
  return false;
}

function negatedTokens(folded: string): Set<string> {
  const tokens = folded.split(' ');
  const negated = new Set<string>();
  tokens.forEach((t, i) => {
    if (NEGATION_WORDS.has(t) && tokens[i + 1]) negated.add(tokens[i + 1]);
  });
  return negated;
}

interface MatchCandidate {
  item: FoodItem;
  phrase: string;
  core: string[]; // mots significatifs hors qualificatifs génériques
  exactOnly: boolean;
  primary: boolean; // false pour les variantes extraites d'une parenthèse (moins spécifiques)
}

export type FoodMatchQuality = 'exact' | 'phrase' | 'prefix' | 'keyword';

export interface FoodMatch {
  item: FoodItem;
  quality: FoodMatchQuality;
}

// Noms reconnus seulement s'ils forment toute la requête : « pomme » se retrouve dans « pommes frites », « tarte
// pomme » ou « عصير تفاح », et « jus d'orange » dans « poulet au jus d'orange ». Un tel plat doit rester inconnu
// (glucides à saisir avant toute dose) plutôt qu'être compté comme un fruit ou un jus. De même, « poisson pané »
// ou « riz au poisson » n'est pas un poisson sans glucides.
// « Riz au poisson frit », « courge farcie au riz » ou « graines de courge » non plus.
const EXACT_ONLY_ITEMS = new Set([
  'div-18', 'viande-poisson-frit', 'viande-poisson-pane', 'legume-salade-verte', 'legume-courge', 'legume-navet',
]);
const EXACT_ONLY_PHRASES = new Set(
  [
    "jus d'orange", "jus d'orange frais", "jus d'orange pressé", 'orange pressée', 'عصير تشينة',
    'poisson', 'poissons', 'حوت', 'سمك',
  ].map(foldForMatching)
);

// Espèces et mots de découpe : « filets de merlan panés » est un poisson pané, « poisson frit (rougets) » un poisson
// frit. Sans cette règle, « filet de poisson pané » était pris pour un filet de poulet (0 g de glucides).
const FISH_ITEMS = new Set(['viande-poisson-frit', 'viande-poisson-pane', 'viande-poisson-grille']);
const FISH_WORDS =
  /^(?:poissons?|rougets?|merlans?|sardines?|daurades?|dorades?|merous?|mulets?|loups?|maquereaux?|cabillauds?|colins?|lieus?|soles?|limandes?|tilapias?|pangas?)$/;
const FISH_CUT_WORDS = /^(?:petite?s?|entiers?|filets?|de|du|des|d)$/;

/** « Filets de merlan panés » → « poisson pane » ; undefined si la requête ne nomme aucun poisson. */
function asGenericFish(folded: string): string | undefined {
  const tokens = folded.split(' ').filter((t) => !FISH_CUT_WORDS.test(t));
  const others = tokens.filter((t) => !FISH_WORDS.test(t));
  if (others.length === tokens.length) return undefined;
  // « frites » n'est pas ramené à « frit » : « poisson frites » est servi avec des frites
  return ['poisson', ...others.map((t) => t.replace(/^(pane|frit|grille)(?:s|e|es)?$/, (word, root) => (/^frites?$/.test(word) ? word : root)))].join(' ');
}

let matchCandidatesCache: MatchCandidate[] | null = null;

// « Œuf poché cuit dans la sauce / lablabi », « merguez fel marqa / ojja » : une variante placée après la
// cuisson désigne le plat autour de l'aliment, jamais un autre nom de l'aliment. Sans cette règle,
// « Lablabi » était pris pour un œuf (≈ 0 g de glucides).
const COOKED_IN = /\s(?:cuite?|mijotée?)\s+(?:dans|au)\s/i;
const COOKED_IN_DERJA = /\sfel\s/i;

/** Variantes séparées par « / », sans celles qui suivent la cuisson. */
function nameVariants(head: string): string[] {
  const [first, ...others] = head.split('/');
  return COOKED_IN.test(first) || COOKED_IN_DERJA.test(first) ? [first] : [first, ...others];
}

/**
 * Expressions de recherche de chaque aliment : nom complet, alias, nom avant parenthèse et
 * chaque variante séparée par « / » (variantes principales), puis les variantes entre parenthèses.
 */
function getMatchCandidates(): MatchCandidate[] {
  if (matchCandidatesCache) return matchCandidatesCache;
  const candidates: MatchCandidate[] = [];
  for (const item of TUNISIAN_FOOD_DATABASE) {
    const sources = [item.name_fr, item.name_tn, item.name_ar || '', ...(item.aliases || [])];
    const phrases = new Map<string, boolean>();
    const addPhrase = (variant: string, primary: boolean) => {
      const folded = foldForMatching(variant);
      if (folded.replace(/\s/g, '').length < 3) return;
      phrases.set(folded, phrases.get(folded) || primary);
    };
    for (const source of sources) {
      if (!source) continue;
      const head = source.split('(')[0];
      [source, head, ...nameVariants(head)].forEach((variant) => addPhrase(variant, true));
      const parenthetical = (COOKED_IN.test(head) ? '' : source).match(/\(([^)]*)\)/g) || [];
      parenthetical.forEach((group) => group.slice(1, -1).split('/').forEach((variant) => addPhrase(variant, false)));
    }
    for (const [phrase, primary] of phrases) {
      candidates.push({
        item,
        phrase,
        core: significantTokens(phrase).filter((t) => !MATCH_GENERIC_WORDS.has(t)),
        exactOnly: EXACT_ONLY_ITEMS.has(item.id) || EXACT_ONLY_PHRASES.has(phrase),
        primary,
      });
    }
  }
  matchCandidatesCache = candidates;
  return candidates;
}

function hasWord(folded: string, word: string): boolean {
  return ` ${folded} `.includes(` ${word} `);
}

/**
 * Recherche déterministe d'un aliment par nom français, arabe, derja ou alias.
 *
 * Les correspondances sont classées par score (la plus spécifique gagne) :
 * 1. expression identique à la requête ;
 * 2. expression connue contenue dans la requête, en mots entiers, ou tous les mots-clés (≥ 2)
 *    d'une expression connue présents dans la requête (la plus grande quantité de texte reconnue gagne) ;
 * 3. requête qui forme le début d'une expression connue (ex. « Riz » → « Riz blanc cuit »).
 * Une requête n'est jamais rattachée à un aliment dont elle n'est qu'un ingrédient secondaire
 * (ex. « Lait » ne correspond plus au « Droo … au lait ») ni à un mot nié (« sans sucre »).
 * Sans correspondance fiable, la fonction renvoie undefined : l'appelant doit alors signaler
 * une estimation à vérifier.
 */
export function findFoodInDatabase(query: string): FoodItem | undefined {
  return findFoodMatch(query)?.item;
}

/**
 * Comme findFoodInDatabase, avec la qualité de la correspondance : une correspondance 'prefix'
 * ou 'keyword' est approximative et doit être signalée à l'utilisateur comme valeur à vérifier.
 */
export function findFoodMatch(query: string): FoodMatch | undefined {
  if (!query) return undefined;
  const q = foldForMatching(query);
  if (q.replace(/\s/g, '').length < 2) return undefined;

  const qTokens = new Set(significantTokens(q));
  const qNegated = negatedTokens(q);
  const genericFish = asGenericFish(q);

  let best: { item: FoodItem; score: number; quality: FoodMatchQuality } | undefined;
  for (const candidate of getMatchCandidates()) {
    const { phrase, core, item, exactOnly, primary } = candidate;

    // Garde-fou négation : la requête nie un mot que l'expression affirme
    const phraseNegated = negatedTokens(phrase);
    if (core.some((t) => qNegated.has(t) && !phraseNegated.has(t))) continue;

    // Les correspondances partielles sont départagées par la quantité de texte reconnue ;
    // à score égal, l'aliment le plus haut dans la base (aliments de base en premier) l'emporte.
    const coreLength = core.join('').length;
    const bonus = primary ? 5 : 0;
    let score = 0;
    let quality: FoodMatchQuality = 'phrase';
    if (phrase === q) {
      score = 1000 + bonus;
      quality = 'exact';
    } else if (phrase === genericFish && FISH_ITEMS.has(item.id)) {
      score = 900 + bonus;
    } else if (exactOnly) {
      continue;
    } else if (
      containsPhrase(q, phrase) &&
      namesTheFood(q, phrase) &&
      // Un mot entre parenthèses (« au miel », « blanc », « Sfax ») ne désigne l'aliment qu'en tête du nom
      (primary || ARABIC_SCRIPT.test(phrase) || q.startsWith(`${phrase} `))
    ) {
      score = 410 + coreLength + bonus;
    } else if (core.length >= 2 && core.every((t) => qTokens.has(t))) {
      score = 400 + coreLength + bonus;
    } else if (q.length >= 3 && (phrase.startsWith(`${q} `) || (ARABIC_SCRIPT.test(q) && phrase.startsWith(q)))) {
      score = 300 + bonus;
      quality = 'prefix';
    }

    if (score > 0 && (!best || score > best.score)) {
      best = { item, score, quality };
    }
  }
  if (best) return { item: best.item, quality: best.quality };

  // « Tranche de pain » : reconnaître l'aliment sans son contenant
  if (CONTAINER_START.test(q)) return findFoodMatch(q.replace(CONTAINER_START, ''));

  // Règles de repli pour les boissons gazeuses (sucre rapide, crucial pour le bolus)
  const isSoda =
    q.includes('قازوز') || // catches ڤازوزة, قازوزة, غازوزة, ڤازوز, قازوز, غازوز
    ['gazouz', 'gazouza', 'soda', 'coca', 'boga', 'canette', 'fanta'].some((w) => hasWord(q, w)) ||
    q.includes('boisson gazeuse');

  if (isSoda) {
    const isLight =
      q.includes('لايت') ||
      q.includes('زيرو') ||
      q.includes('بدون سكر') ||
      q.includes('بلا سكر') ||
      ['light', 'zero'].some((w) => hasWord(q, w)) ||
      q.includes('sans sucre');

    const soda = TUNISIAN_FOOD_DATABASE.find((i) => i.id === (isLight ? 'div-08' : 'div-07'));
    return soda ? { item: soda, quality: 'keyword' } : undefined;
  }

  return undefined;
}

/**
 * Deterministic calculation formula:
 * Carbs are never floating decimals in user output.
 * Output is strictly rounded integer approximating real-life measurement.
 */
export function calculateCarbsDeterministically(
  weight_g: number,
  carbs_per_100g: number
): number {
  if (weight_g <= 0 || carbs_per_100g <= 0) return 0;
  return Math.round((weight_g * carbs_per_100g) / 100);
}
