export type Lang = 'ar' | 'fr' | 'en';

export interface SoukItems {
  veg: string[];
  fruit: string[];
  meat: string[];
}

export interface Translations {
  dir: 'rtl' | 'ltr';
  langLabel: string;
  brandName: string;
  brandSub: string;
  liveStatus: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDesc: string;
  orderNow: string;
  dialysisTitle: string;
  dialysisText: string;
  dialysisSub: string;
  dialysisBtn: string;
  soukTitle: string;
  soukSubtitle: string;
  soukActive: string;
  soukDesc: string;
  soukVeg: string;
  soukFruit: string;
  soukMeat: string;
  soukItems: SoukItems;
  addSelected: string;
  itemsSelected: string;
  bimTitle: string;
  bimSubtitle: string;
  bimFriday: string;
  bimReminder: string;
  bimSchedule: string;
  bimItems: string[];
  negoTitle: string;
  negoText: string;
  negoSlogan: string;
  trustBadge: string;
  negoPoints: string[];
  servicesTitle: string;
  servicesSubtitle: string;
  butcher: string;
  bakery: string;
  fish: string;
  laundry: string;
  gasBottle: string;
  gasDesc: string;
  pharmacy: string;
  grocery: string;
  orderTitle: string;
  orderSubtitle: string;
  serviceType: string;
  address: string;
  addressPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  orderList: string;
  orderListPlaceholder: string;
  sendWhatsapp: string;
  emergencyTitle: string;
  emergencyDesc: string;
  emergencyBtn: string;
  emergencyCall: string;
  footerText: string;
  footerSub: string;
  footerRights: string;
  selectService: string;
  soukService: string;
  bimService: string;
  butcherService: string;
  bakeryService: string;
  fishService: string;
  laundryService: string;
  gasService: string;
  pharmacyService: string;
  groceryService: string;
  dialysisService: string;
  otherService: string;
  deliveryTime: string;
  freeDelivery: string;
  whyUs: string;
  whyUsPoints: string[];
  navServices: string;
  navOrder: string;
  navSouk: string;
  navContact: string;
}

export const translations: Record<Lang, Translations> = {
  ar: {
    dir: 'rtl',
    langLabel: '🇲🇦 العربية',
    brandName: 'QribMank',
    brandSub: 'قريب منك',
    liveStatus: '🛵 خدمة التوصيل شغالة دابا فـ الزمامرة | وقت التوصيل: 20-30 دقيقة',
    heroTitle: 'خدمة التوصيل فـ الزمامرة',
    heroSubtitle: 'كل شي كيوصل لعندك!',
    heroDesc: 'من السوق، الگزار، المخبزة، مول الحوت، حتى البوطة.. غير اطلب وحنا نجيبو ليك',
    orderNow: '🛵 اطلب دابا',
    dialysisTitle: '🤍 مبادرة إنسانية',
    dialysisText: 'تضامناً مع أهالينا: خدمة التوصيل لمرضى الدياليز مجانية بالكامل',
    dialysisSub: 'أي سخرة أو طلب.. حنا فـ الخدمة بلا مقابل 🤍',
    dialysisBtn: 'اطلب خدمة الدياليز',
    soukTitle: '🟢 يوم السوق - الخميس',
    soukSubtitle: 'تقضية لمرشي من غير ما تحرّك',
    soukActive: '🟢 السوق شغال اليوم!',
    soukDesc: 'اختار شنو بغيتي من الخضر والفواكه واللحوم وحنا نجيبوهم ليك طري من السوق',
    soukVeg: '🥬 خضر',
    soukFruit: '🍊 فواكه',
    soukMeat: '🥩 لحوم',
    soukItems: {
      veg: ['طماطم', 'بصل', 'بطاطا', 'جزر', 'فلفل أخضر', 'كوسة', 'باذنجان', 'ليمون', 'نعناع', 'معدنوس', 'قصبور', 'فجل', 'لفت', 'خس'],
      fruit: ['برتقال', 'تفاح', 'موز', 'عنب', 'بطيخ', 'فراولة', 'كلمنتين', 'دلاح', 'مشمش', 'خوخ'],
      meat: ['لحم بقري', 'لحم غنمي', 'دجاج بلدي', 'دجاج رومي', 'كفتة', 'كبدة', 'قلب ورئة', 'كرعين']
    },
    addSelected: '✅ أضف المختار للطلب',
    itemsSelected: 'عنصر مختار',
    bimTitle: '🏷️ عروض بيم - BIM',
    bimSubtitle: 'التقضية اليومية من بيم بأقل الأثمنة',
    bimFriday: '🔥 عروض الجمعة الخاصة',
    bimReminder: '⏰ جدول طلبك ليوم الخميس مسبقاً!',
    bimSchedule: '📅 جدول الطلب مسبقاً',
    bimItems: ['مواد غذائية', 'منظفات', 'مواد تجميل', 'أدوات منزلية', 'ملابس', 'إلكترونيات'],
    negoTitle: '💪 الشطارة والحريفية',
    negoText: 'فريقنا كيتفاوض مع تجار الجملة وبائعي السوق باش تحصل على أقل ثمن ممكن',
    negoSlogan: '🏆 سلعة جودة وثمن شطارة',
    trustBadge: '🛡️ شعار الأمانة: كنختارو ليك بحال ما كنختارو لراسنا',
    negoPoints: [
      'كنتفاوضو مع تجار الجملة على أحسن الأثمنة',
      'كنختارو ليك السلعة الزوينة والطرية',
      'ما كنزيدوش فـ الثمن - الثمن ديال السوق',
      'كنعطيوك الفاتورة والحساب كامل'
    ],
    servicesTitle: '🏘️ خدمات الحومة',
    servicesSubtitle: 'كل شي كتحتاجو قريب منك',
    butcher: 'الگزار',
    bakery: 'المخبزة',
    fish: 'مول الحوت',
    laundry: 'المصبنة',
    gasBottle: 'البوطة',
    gasDesc: 'توصيل وتركيب البوطة بسلامة وأمان 🔒',
    pharmacy: 'الصيدلية',
    grocery: 'البقالة',
    orderTitle: '📝 اطلب سخرتك',
    orderSubtitle: 'عمر النموذج وحنا نتواصلو معاك فـ الواتساب',
    serviceType: 'نوع الخدمة',
    address: 'العنوان',
    addressPlaceholder: 'مثال: حي السلام، قرب مسجد...',
    phone: 'رقم الهاتف',
    phonePlaceholder: '06XXXXXXXX',
    orderList: 'لستة السخرة',
    orderListPlaceholder: 'اكتب شنو بغيتي هنا...\nمثال:\n- 2 كيلو طماطم\n- 1 كيلو بصل\n- خبز 5 ديال',
    sendWhatsapp: '📱 أرسل عبر واتساب',
    emergencyTitle: '🚨 سخرة مستعجلة',
    emergencyDesc: 'دواء، بوطة ليلية، أو أي حاجة ضرورية',
    emergencyBtn: '📞 اتصل دابا',
    emergencyCall: '⚡ واتساب مستعجل',
    footerText: 'QribMank - قريب منك',
    footerSub: 'خدمة الأمانة والتوصيل فـ الزمامرة 🇲🇦',
    footerRights: '© 2025 QribMank. جميع الحقوق محفوظة.',
    selectService: '-- اختر الخدمة --',
    soukService: '🏪 تقضية من السوق',
    bimService: '🏷️ تقضية من بيم',
    butcherService: '🥩 طلب من الگزار',
    bakeryService: '🍞 طلب من المخبزة',
    fishService: '🐟 طلب من مول الحوت',
    laundryService: '👔 مصبنة',
    gasService: '🔥 توصيل البوطة',
    pharmacyService: '💊 طلب من الصيدلية',
    groceryService: '🛒 طلب من البقالة',
    dialysisService: '🤍 خدمة الدياليز (مجانية)',
    otherService: '📦 خدمة أخرى',
    deliveryTime: '⏱️ وقت التوصيل: 20-30 دقيقة',
    freeDelivery: '🎁 التوصيل مجاني',
    whyUs: 'علاش QribMank؟',
    whyUsPoints: [
      '⚡ توصيل سريع فـ 20-30 دقيقة',
      '💰 أثمنة السوق بلا زيادة',
      '🛡️ أمانة فـ اختيار السلعة',
      '🤍 خدمة الدياليز مجانية',
      '📞 خدمة 7/7 أيام'
    ],
    navServices: 'الخدمات',
    navOrder: 'اطلب',
    navSouk: 'السوق',
    navContact: 'اتصل بنا',
  },
  fr: {
    dir: 'ltr',
    langLabel: '🇫🇷 Français',
    brandName: 'QribMank',
    brandSub: 'Près de vous',
    liveStatus: '🛵 Service de livraison actif à Zemamra | Délai: 20-30 min',
    heroTitle: 'Livraison à Zemamra',
    heroSubtitle: 'Tout livré chez vous!',
    heroDesc: 'Du souk, boucherie, boulangerie, poissonnerie, même le gaz.. commandez et on vous livre',
    orderNow: '🛵 Commander',
    dialysisTitle: '🤍 Initiative Humanitaire',
    dialysisText: 'En solidarité avec nos familles: livraison gratuite pour les patients de dialyse',
    dialysisSub: 'Toute course ou demande.. nous sommes à votre service gratuitement 🤍',
    dialysisBtn: 'Service Dialyse',
    soukTitle: '🟢 Jour du Souk - Jeudi',
    soukSubtitle: 'Faites vos courses du marché sans bouger',
    soukActive: '🟢 Le souk est ouvert aujourd\'hui!',
    soukDesc: 'Choisissez vos légumes, fruits et viandes et on vous les ramène frais du souk',
    soukVeg: '🥬 Légumes',
    soukFruit: '🍊 Fruits',
    soukMeat: '🥩 Viandes',
    soukItems: {
      veg: ['Tomates', 'Oignons', 'Pommes de terre', 'Carottes', 'Poivrons', 'Courgettes', 'Aubergines', 'Citrons', 'Menthe', 'Persil', 'Coriandre', 'Radis', 'Navets', 'Laitue'],
      fruit: ['Oranges', 'Pommes', 'Bananes', 'Raisins', 'Pastèque', 'Fraises', 'Clémentines', 'Melon', 'Abricots', 'Pêches'],
      meat: ['Bœuf', 'Agneau', 'Poulet fermier', 'Dinde', 'Kefta', 'Foie', 'Tripes', 'Pieds']
    },
    addSelected: '✅ Ajouter à la commande',
    itemsSelected: 'article(s) sélectionné(s)',
    bimTitle: '🏷️ Offres BIM',
    bimSubtitle: 'Courses quotidiennes chez BIM aux meilleurs prix',
    bimFriday: '🔥 Offres spéciales du vendredi',
    bimReminder: '⏰ Planifiez votre commande pour jeudi!',
    bimSchedule: '📅 Planifier la commande',
    bimItems: ['Alimentaire', 'Nettoyage', 'Cosmétiques', 'Maison', 'Vêtements', 'Électronique'],
    negoTitle: '💪 Négociation Experte',
    negoText: 'Notre équipe négocie avec les grossistes et vendeurs du souk pour vous garantir les meilleurs prix',
    negoSlogan: '🏆 Qualité garantie, prix négocié',
    trustBadge: '🛡️ Gage de confiance: Nous choisissons pour vous comme pour nous-mêmes',
    negoPoints: [
      'Négociation directe avec les grossistes',
      'Sélection des meilleurs produits frais',
      'Pas de majoration - prix du marché',
      'Facture et détail complet fournis'
    ],
    servicesTitle: '🏘️ Services de Quartier',
    servicesSubtitle: 'Tout ce dont vous avez besoin, près de vous',
    butcher: 'Boucherie',
    bakery: 'Boulangerie',
    fish: 'Poissonnerie',
    laundry: 'Pressing',
    gasBottle: 'Bouteille de Gaz',
    gasDesc: 'Livraison et installation du gaz en toute sécurité 🔒',
    pharmacy: 'Pharmacie',
    grocery: 'Épicerie',
    orderTitle: '📝 Passez votre commande',
    orderSubtitle: 'Remplissez le formulaire et nous vous contacterons sur WhatsApp',
    serviceType: 'Type de service',
    address: 'Adresse',
    addressPlaceholder: 'Ex: Quartier Salam, près de la mosquée...',
    phone: 'Téléphone',
    phonePlaceholder: '06XXXXXXXX',
    orderList: 'Liste de courses',
    orderListPlaceholder: 'Écrivez ce que vous voulez...\nExemple:\n- 2 kg tomates\n- 1 kg oignons\n- 5 pains',
    sendWhatsapp: '📱 Envoyer via WhatsApp',
    emergencyTitle: '🚨 Commande Urgente',
    emergencyDesc: 'Médicament, gaz nocturne, ou tout besoin urgent',
    emergencyBtn: '📞 Appeler maintenant',
    emergencyCall: '⚡ WhatsApp Urgent',
    footerText: 'QribMank - Près de vous',
    footerSub: 'Service de confiance et livraison à Zemamra 🇲🇦',
    footerRights: '© 2025 QribMank. Tous droits réservés.',
    selectService: '-- Choisir le service --',
    soukService: '🏪 Courses du souk',
    bimService: '🏷️ Courses chez BIM',
    butcherService: '🥩 Commande boucherie',
    bakeryService: '🍞 Commande boulangerie',
    fishService: '🐟 Commande poissonnerie',
    laundryService: '👔 Pressing',
    gasService: '🔥 Livraison gaz',
    pharmacyService: '💊 Commande pharmacie',
    groceryService: '🛒 Commande épicerie',
    dialysisService: '🤍 Service dialyse (gratuit)',
    otherService: '📦 Autre service',
    deliveryTime: '⏱️ Délai: 20-30 minutes',
    freeDelivery: '🎁 Livraison gratuite',
    whyUs: 'Pourquoi QribMank?',
    whyUsPoints: [
      '⚡ Livraison rapide en 20-30 min',
      '💰 Prix du marché sans majoration',
      '🛡️ Confiance dans le choix des produits',
      '🤍 Service dialyse gratuit',
      '📞 Service 7j/7'
    ],
    navServices: 'Services',
    navOrder: 'Commander',
    navSouk: 'Souk',
    navContact: 'Contact',
  },
  en: {
    dir: 'ltr',
    langLabel: '🇬🇧 English',
    brandName: 'QribMank',
    brandSub: 'Near You',
    liveStatus: '🛵 Delivery service active in Zemamra | Delivery: 20-30 min',
    heroTitle: 'Delivery in Zemamra',
    heroSubtitle: 'Everything delivered to your door!',
    heroDesc: 'From the souk, butcher, bakery, fish market, even gas bottles.. just order and we deliver',
    orderNow: '🛵 Order Now',
    dialysisTitle: '🤍 Humanitarian Initiative',
    dialysisText: 'In solidarity: Free delivery service for dialysis patients',
    dialysisSub: 'Any errand or request.. we serve at no cost 🤍',
    dialysisBtn: 'Dialysis Service',
    soukTitle: '🟢 Souk Day - Thursday',
    soukSubtitle: 'Get your market shopping without leaving home',
    soukActive: '🟢 The souk is open today!',
    soukDesc: 'Choose your vegetables, fruits and meats and we\'ll bring them fresh from the souk',
    soukVeg: '🥬 Vegetables',
    soukFruit: '🍊 Fruits',
    soukMeat: '🥩 Meats',
    soukItems: {
      veg: ['Tomatoes', 'Onions', 'Potatoes', 'Carrots', 'Green Peppers', 'Zucchini', 'Eggplant', 'Lemons', 'Mint', 'Parsley', 'Coriander', 'Radish', 'Turnips', 'Lettuce'],
      fruit: ['Oranges', 'Apples', 'Bananas', 'Grapes', 'Watermelon', 'Strawberries', 'Clementines', 'Melon', 'Apricots', 'Peaches'],
      meat: ['Beef', 'Lamb', 'Free-range Chicken', 'Turkey', 'Kefta', 'Liver', 'Tripe', 'Trotters']
    },
    addSelected: '✅ Add selected to order',
    itemsSelected: 'item(s) selected',
    bimTitle: '🏷️ BIM Deals',
    bimSubtitle: 'Daily shopping from BIM at the best prices',
    bimFriday: '🔥 Special Friday Deals',
    bimReminder: '⏰ Schedule your order for Thursday!',
    bimSchedule: '📅 Schedule Order',
    bimItems: ['Food', 'Cleaning', 'Cosmetics', 'Household', 'Clothing', 'Electronics'],
    negoTitle: '💪 Smart Negotiation',
    negoText: 'Our team negotiates with wholesalers and souk vendors to ensure you get the lowest possible prices',
    negoSlogan: '🏆 Quality goods, smart prices',
    trustBadge: '🛡️ Trust Badge: We choose for you as we choose for ourselves',
    negoPoints: [
      'Direct negotiation with wholesalers',
      'Selection of the best fresh products',
      'No markup - market prices only',
      'Full receipt and breakdown provided'
    ],
    servicesTitle: '🏘️ Neighborhood Services',
    servicesSubtitle: 'Everything you need, near you',
    butcher: 'Butcher',
    bakery: 'Bakery',
    fish: 'Fish Market',
    laundry: 'Laundry',
    gasBottle: 'Gas Bottle',
    gasDesc: 'Safe gas bottle delivery and installation 🔒',
    pharmacy: 'Pharmacy',
    grocery: 'Grocery',
    orderTitle: '📝 Place Your Order',
    orderSubtitle: 'Fill the form and we\'ll contact you on WhatsApp',
    serviceType: 'Service Type',
    address: 'Address',
    addressPlaceholder: 'Ex: Salam neighborhood, near the mosque...',
    phone: 'Phone Number',
    phonePlaceholder: '06XXXXXXXX',
    orderList: 'Shopping List',
    orderListPlaceholder: 'Write what you need...\nExample:\n- 2 kg tomatoes\n- 1 kg onions\n- 5 breads',
    sendWhatsapp: '📱 Send via WhatsApp',
    emergencyTitle: '🚨 Emergency Order',
    emergencyDesc: 'Medicine, night gas, or any urgent need',
    emergencyBtn: '📞 Call Now',
    emergencyCall: '⚡ Urgent WhatsApp',
    footerText: 'QribMank - Near You',
    footerSub: 'Trust & Delivery Service in Zemamra 🇲🇦',
    footerRights: '© 2025 QribMank. All rights reserved.',
    selectService: '-- Select Service --',
    soukService: '🏪 Souk Shopping',
    bimService: '🏷️ BIM Shopping',
    butcherService: '🥩 Butcher Order',
    bakeryService: '🍞 Bakery Order',
    fishService: '🐟 Fish Market Order',
    laundryService: '👔 Laundry',
    gasService: '🔥 Gas Delivery',
    pharmacyService: '💊 Pharmacy Order',
    groceryService: '🛒 Grocery Order',
    dialysisService: '🤍 Dialysis Service (Free)',
    otherService: '📦 Other Service',
    deliveryTime: '⏱️ Delivery: 20-30 minutes',
    freeDelivery: '🎁 Free delivery',
    whyUs: 'Why QribMank?',
    whyUsPoints: [
      '⚡ Fast delivery in 20-30 min',
      '💰 Market prices with no markup',
      '🛡️ Trusted product selection',
      '🤍 Free dialysis service',
      '📞 Service 7 days a week'
    ],
    navServices: 'Services',
    navOrder: 'Order',
    navSouk: 'Souk',
    navContact: 'Contact',
  }
};
