/* ==========================================================================
   Porto Shop 1 — language + currency layer
   English / العربية / Français   ·   USD / EUR / EGP
   ========================================================================== */
(function () {
  'use strict';

  var LANG_KEY = 'porto_lang';
  var CUR_KEY = 'porto_currency';

  var LANGS = {
    en: { label: 'Eng', name: 'English', dir: 'ltr' },
    ar: { label: 'العربية', name: 'العربية', dir: 'rtl' },
    fr: { label: 'FR', name: 'Français', dir: 'ltr' }
  };

  var CURRENCIES = {
    USD: { rate: 1, symbol: '$' },
    EUR: { rate: 0.92, symbol: '€' },
    EGP: { rate: 48.5, symbol: 'E£' }
  };

  /* ---------------------------------------------------------------------
     Static translations (English key → locale)
     --------------------------------------------------------------------- */
  var TEXT = {
    ar: {
      'Skip to content': 'تخطي إلى المحتوى',
      'Welcome to Porto!': 'أهلاً بك في بورتو!',
      'Contact Us': 'اتصل بنا',
      'My Account': 'حسابي',
      'My Wishlist': 'قائمة أمنياتي',
      'Cart': 'سلة التسوق',
      'Log In': 'تسجيل الدخول',
      'All Categories': 'كل الأقسام',
      'Clothing': 'ملابس',
      'Bags': 'حقائب',
      'Shoes': 'أحذية',
      'Accessories': 'إكسسوارات',
      'Watches': 'ساعات',
      'Call Us Now': 'اتصل بنا الآن',
      'Wishlist': 'قائمة الأمنيات',
      'No products in the wishlist.': 'لا توجد منتجات في قائمة الأمنيات.',
      'Discover products': 'اكتشفي المنتجات',
      'Shopping Cart': 'سلة التسوق',
      'No products in the cart.': 'لا توجد منتجات في سلة التسوق.',
      'Start shopping': 'ابدئي التسوق',
      'Free Shipping & Return': 'شحن وإرجاع مجاني',
      'Free shipping on all orders over $99': 'شحن مجاني لجميع الطلبات فوق $99',
      'Money Back Guarantee': 'ضمان استرداد الأموال',
      '100% money back guarantee': 'ضمان استرداد 100%',
      'Online Support 24/7': 'دعم أونلاين 24/7',
      'Always dedicated team': 'فريق مخصص دائمًا',
      'Fashion': 'أزياء',
      'Woman': 'نساء',
      'Tops & Blouses': 'بلوزات وقمصان',
      'Dresses & Skirts': 'فساتين وتنانير',
      'Shoes & Boots': 'أحذية وبوت',
      'Men': 'رجال',
      'Watch Fashion': 'ساعات أزياء',
      'Tees, Knits & Polos': 'تيشيرتات وتريكو وبولو',
      'Pants & Denim': 'بناطيل وجينز',
      'Kids Fashion': 'أزياء أطفال',
      'Casual Shoes': 'أحذية كاجوال',
      'Spring & Autumn': 'ربيع وخريف',
      'View All →': 'عرض الكل ←',
      'View All': 'عرض الكل',
      'View all': 'عرض الكل',
      'Electronics': 'إلكترونيات',
      'Shop Electronics': 'تسوق الإلكترونيات',
      'Computers & Tablets': 'كمبيوتر وتابلت',
      'Cameras & Photography': 'كاميرات وتصوير',
      'Audio & Headphones': 'صوتيات وسماعات',
      'Smart Watches': 'ساعات ذكية',
      'Video Games': 'ألعاب فيديو',
      'Top Brands': 'أفضل الماركات',
      'Gifts': 'هدايا',
      'Gift Ideas': 'أفكار هدايا',
      'For Her': 'لها',
      'For Him': 'له',
      'For Kids': 'للأطفال',
      'Home & Living': 'المنزل والمعيشة',
      'Gift Services': 'خدمات الهدايا',
      'Gift Cards': 'بطاقات هدايا',
      'Gift Wrapping': 'تغليف هدايا',
      'Corporate Gifts': 'هدايا الشركات',
      'Home & Garden': 'المنزل والحديقة',
      'Home': 'الرئيسية',
      'Furniture': 'أثاث',
      'Lighting': 'إضاءة',
      'Decor': 'ديكور',
      'Kitchen & Dining': 'مطبخ وسفرة',
      'Garden': 'حديقة',
      'Outdoor Furniture': 'أثاث خارجي',
      'Planters': 'أوعية نباتات',
      'Bedding': 'مفروشات',
      'Music': 'موسيقى',
      'Instruments': 'آلات موسيقية',
      'Guitars': 'جيتارات',
      'Drums & Percussion': 'طبول وإيقاع',
      'Pianos & Keyboards': 'بيانو ولوحات مفاتيح',
      'Studio Equipment': 'معدات استوديو',
      'Audio': 'صوتيات',
      'Headphones': 'سماعات',
      'Speakers': 'مكبرات صوت',
      'Microphones': 'ميكروفونات',
      'Sports': 'رياضة',
      'Running Shoes': 'أحذية جري',
      'Fitness': 'لياقة',
      'Outdoor': 'خارجي',
      'Team Sports': 'رياضات جماعية',
      'Sportswear': 'ملابس رياضية',
      'Activewear': 'ملابس نشاط',
      'Jackets': 'جاكيتات',
      'Training Shoes': 'أحذية تدريب',
      'Categories': 'الأقسام',
      'Shop by category': 'تسوق حسب القسم',
      'More': 'المزيد',
      'Dresses': 'فساتين',
      'New Arrivals': 'وصل حديثًا',
      'Products': 'المنتجات',
      'Product pages': 'صفحات المنتجات',
      'Simple Product': 'منتج بسيط',
      'Variable Product': 'منتج متعدد',
      'Countdown Sale': 'عرض عد تنازلي',
      'With Custom Tab': 'بتبويب مخصص',
      'Shop pages': 'صفحات المتجر',
      'All Products': 'كل المنتجات',
      'Features': 'المميزات',
      'Why shop with us': 'لماذا تتسوقين معنا',
      'Free Shipping': 'شحن مجاني',
      'Easy Returns': 'إرجاع سهل',
      'Secure Payment': 'دفع آمن',
      '24/7 Support': 'دعم 24/7',
      'Services': 'الخدمات',
      'Order Tracking': 'تتبع الطلبات',
      'Store Locator': 'مواقع المتاجر',
      'Elements': 'عناصر',
      'Discover': 'اكتشفي',
      'About Us': 'من نحن',
      'Our Stores': 'متاجرنا',
      'Careers': 'الوظائف',
      'Press': 'الصحافة',
      'Help': 'المساعدة',
      'FAQs': 'الأسئلة الشائعة',
      'Shipping & Delivery': 'الشحن والتوصيل',
      'Privacy Policy': 'سياسة الخصوصية',
      'Terms': 'الشروط',
      'Up To': 'حتى',
      'Up to': 'حتى',
      'Off': 'خصم',
      'Bags, Clothing, T-Shirts, Shoes, Watches and much more...': 'حقائب، ملابس، تيشيرتات، أحذية، ساعات والمزيد...',
      'View Sale': 'تسوقي التخفيضات',
      'Mega Sale': 'تخفيضات كبرى',
      'SALE': 'تخفيضات',
      'MANY ITEMS': 'منتجات كثيرة',
      'Up to 70% Off': 'خصم يصل إلى 70%',

      'DRONE + CAMERAS': 'درون + كاميرات',
      'Top Brands and Models!': 'أفضل الماركات والموديلات!',
      'HEADPHONES SALE': 'تخفيضات السماعات',
      'Subscribe Newsletter': 'اشتركي في النشرة',
      'Get all the latest information on Events, Sales and Offers.': 'احصلي على أحدث المعلومات عن الفعاليات والتخفيضات والعروض.',
      'Subscribe': 'اشتركي',
      'Thank you for subscribing. Check your inbox!': 'شكرًا لاشتراكك. تفقدي بريدك!',
      'John Smith': 'جون سميث',
      'CEO & Founder': 'المدير التنفيذي والمؤسس',
      'Creative Director': 'المدير الإبداعي',
      'Store Owner': 'صاحب المتجر',
      'Lorem ipsum dolor sit amet, consectetur elitad adipiscing Cras non placerat mi.': 'خدمة رائعة وتجربة تسوق سلسة من البداية للنهاية. أنصح الجميع بتجربتها.',
      'Porto has completely changed the way we present our products. Beautiful, fast and easy to use.': 'بورتو غيّرت تمامًا طريقة عرضنا لمنتجاتنا. تصميم جميل وسريع وسهل الاستخدام.',
      'A wonderful shopping experience from start to finish. The attention to detail is exceptional.': 'تجربة تسوق رائعة من البداية للنهاية. الاهتمام بالتفاصيل استثنائي.',
      'Sep': 'سبتمبر',
      'Feb': 'فبراير',
      'Fashion Trends': 'اتجاهات الموضة',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras non placerat mi. Etiam non tellus sem. Aenean pretium...': 'اكتشفي أحدث صيحات الموضة لهذا الموسم مع مجموعة مختارة بعناية من القطع العصرية.',
      '1 Comment': 'تعليق واحد',
      'Post Format Standard': 'مقال قياسي',
      'No Comments': 'لا توجد تعليقات',
      'Post Format Video': 'مقال فيديو',
      'Leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset...': 'رحلة في عالم الطباعة الإلكترونية وأساليب التصميم الحديثة التي أصبحت جزءًا من حياتنا اليومية.',
      'Find the Boundaries. Push Through!': 'اكتشفي حدودك. تقدمي للأمام!',
      'Summer Sale': 'تخفيضات الصيف',
      '70% OFF': 'خصم 70%',
      'Starting at': 'يبدأ من',
      'Shop Now!': 'تسوقي الآن!',
      'OVER 200 PRODUCTS WITH DISCOUNTS': 'أكثر من 200 منتج بخصومات',
      'GREAT DEALS': 'عروض رائعة',
      'Get Yours!': 'احصلي عليه!',
      'UP TO 70% OFF': 'خصم يصل إلى 70%',
      'NEW ARRIVALS': 'وصل حديثًا',
      'Porto Watches': 'ساعات بورتو',
      'Shop Now': 'تسوقي الآن',
      'Handbags': 'حقائب يد',
      'Starting at $99': 'يبدأ من $99',
      'Trending Now': 'الأكثر رواجًا',
      'Featured Products': 'منتجات مميزة',
      'Hot': 'مميز',
      'Add to cart': 'أضيفي للسلة',
      'Cloth, Watches': 'ملابس، ساعات',
      'New Balance Fresh Foam': 'حذاء نيو بالانس فريش فوم',
      'Dress, Trousers': 'فساتين، بناطيل',
      'Women’s Jumper': 'بلوفر نسائي',
      'Bags, Accessories': 'حقائب، إكسسوارات',
      'Leather women Tote Bag': 'حقيبة يد جلدية نسائية',
      'Dress, Cloth': 'فساتين، ملابس',
      'Sky Blue Women Suits': 'طقم نسائي أزرق سماوي',
      'Top Rated Products': 'الأعلى تقييمًا',
      'Beach Force Sunglasses': 'نظارة شمسية بيتش فورس',
      'Best Selling Products': 'الأكثر مبيعًا',
      "Men's Showtheway Shoes": 'حذاء رجالي شو ذا وي',
      'Batwing Sleeve Romper': 'رومبر بأكمام خفاش',
      "Men's Shoulder Bags": 'حقيبة كتف رجالية',
      'Latest Products': 'أحدث المنتجات',
      'Panelled Lace-Up Sneakers': 'سنيكرز برباط',
      'Sneakers CONVERSE': 'سنيكرز كونفرس',
      'Sunglasses': 'نظارات شمسية',
      'Jumpers': 'بلوفرات',
      'One Size': 'مقاس واحد',
      'Remove': 'إزالة',
      'Just now': 'الآن',
      'Guest': 'زائر',
      'Search results': 'نتائج البحث',
      'Popular keywords': 'كلمات بحث شائعة',
      'View full details': 'عرض كل التفاصيل',
      'Porto Shop 1': 'بورتو شوب 1',
      'Accessories, Sunglasses': 'إكسسوارات، نظارات شمسية',
      'Cloth, Shoes': 'ملابس، أحذية',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis nec vestibulum magna, et dapibus lacus. Duis nec vestibulum magna, et dapibus lacus.': 'بورتو متجرك العصري للأزياء والإكسسوارات. نختار لك قطعًا تجمع بين الجودة والأناقة لتناسب كل يوم.',
      'read more...': 'اقرئي المزيد...',
      'Contact Info': 'معلومات التواصل',
      'Address:': 'العنوان:',
      '123 Street Name, City, England': '123 اسم الشارع، المدينة، إنجلترا',
      'Phone:': 'الهاتف:',
      'Email:': 'البريد الإلكتروني:',
      'Working Days/Hours:': 'أيام وساعات العمل:',
      'Mon – Sun / 9:00 AM – 8:00 PM': 'الاثنين – الأحد / 9:00 صباحًا – 8:00 مساءً',
      'Customer Service': 'خدمة العملاء',
      'Help & FAQs': 'المساعدة والأسئلة الشائعة',
      'Orders History': 'سجل الطلبات',
      'Advanced Search': 'بحث متقدم',
      'Corporate Sales': 'مبيعات الشركات',
      'Privacy': 'الخصوصية',
      'Popular Tags': 'وسوم شائعة',
      'Bag': 'حقيبة',
      'Black': 'أسود',
      'Blue': 'أزرق',
      'Clothes': 'ملابس',
      'Hub': 'هاب',
      'Jean': 'جينز',
      'Shirt': 'قميص',
      'Skirt': 'جيب',
      'Sweater': 'سويتر',
      'Winter': 'شتاء',
      '© Porto eCommerce. 2026. All Rights Reserved': '© بورتو للتجارة الإلكترونية. 2026. جميع الحقوق محفوظة.',
      'Verified': 'موثّق',
      'Menu': 'القائمة',
      'Shop': 'المتجر',
      'Sale': 'تخفيضات',
      'Featured Product': 'منتج مميز',
      'Women': 'نساء',
      'Cameras': 'كاميرات',
      'Collections': 'مجموعات',
      'Need help?': 'تحتاجين مساعدة؟',
      'Call us:': 'اتصل بنا:',
      'Search…': 'ابحثي...',
      'Email address': 'البريد الإلكتروني',
      'Filters': 'الفلاتر',
      'Filter by Price': 'تصفية حسب السعر',
      'Clear filters': 'مسح الفلاتر',
      'Clear all': 'مسح الكل',
      'Default sorting': 'الترتيب الافتراضي',
      'Price: low to high': 'السعر: من الأقل للأعلى',
      'Price: high to low': 'السعر: من الأعلى للأقل',
      'Highest rated': 'الأعلى تقييمًا',
      'Name: A to Z': 'الاسم: أ إلى ي',
      'No products found': 'لا توجد منتجات',
      'Try a different category or clear the filters to see everything.': 'جربي قسمًا آخر أو امسحي الفلاتر لعرض كل شيء.',
      'Discover the latest fashion, shoes, bags and accessories. Free shipping on all orders over $99.': 'اكتشفي أحدث صيحات الموضة والأحذية والحقائب والإكسسوارات. شحن مجاني لجميع الطلبات فوق $99.',
      'customer review': 'مراجعة عميل',
      'Add a review': 'أضيفي مراجعة',
      'SKU:': 'رمز المنتج:',
      'Color:': 'اللون:',
      'Size:': 'المقاس:',
      'Clear': 'مسح',
      'Please select your options before adding to cart.': 'اختاري الخيارات قبل الإضافة للسلة.',
      'Add to Wishlist': 'أضيفي لقائمة الأمنيات',
      'Already in Wishlist': 'موجودة في قائمة الأمنيات',
      'Description': 'الوصف',
      'Size Guide': 'دليل المقاسات',
      'Additional Information': 'معلومات إضافية',
      'Reviews (': 'المراجعات (',
      'Related Products': 'منتجات ذات صلة',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.': 'وصف قصير للمنتج: خامات عالية الجودة وتصميم أنيق يناسب كل المناسبات. اختاري قطعتك المفضلة واستمتعي بتجربة تسوق مميزة.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, nostrud ipsum consectetur sed do, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat.': 'هذا المنتج مصمم بعناية ليمنحك راحة وأناقة في كل يوم. يتميز بخامات عالية الجودة وتفاصيل دقيقة تجعله خيارًا مثاليًا لمناسباتك اليومية. متوفر بعدة ألوان ومقاسات ليناسب ذوقك.',
      'Any Product types that You want – Simple, Configurable': 'جميع أنواع المنتجات التي تحتاجينها – بسيطة وقابلة للتخصيص',
      'Downloadable/Digital Products, Virtual Products': 'منتجات رقمية وقابلة للتنزيل',
      'Inventory Management with Backordered items': 'إدارة المخزون مع إمكانية الطلب المسبق',
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.': 'استمتعي بتجربة تسوق سهلة وآمنة مع شحن سريع وإرجاع مرن. فريقنا جاهز لمساعدتك في اختيار القطعة المناسبة، ونهتم بأدق التفاصيل حتى تصلك تجربة مميزة من البداية للنهاية.',
      'Size': 'المقاس',
      'US': 'أمريكا',
      'UK': 'بريطانيا',
      'EU': 'أوروبا',
      'Bust (cm)': 'الصدر (سم)',
      'Waist (cm)': 'الخصر (سم)',
      'Weight': 'الوزن',
      '1.2 kg': '1.2 كجم',
      'Dimensions': 'الأبعاد',
      '25 × 20 × 10 cm': '25 × 20 × 10 سم',
      'Color': 'اللون',
      'Black, Blue, Red': 'أسود، أزرق، أحمر',
      'Material': 'الخامة',
      'Premium leather & textile': 'جلد وتريكو فاخر',
      'Care': 'العناية',
      'Wipe with a soft, dry cloth': 'امسحي بقطعة قماش ناعمة وجافة',
      '30 Sep 2019': '30 سبتمبر 2019',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras non placerat mi. Etiam non tellus sem. Aenean pretium, est at aliquam molestie, nunc urna tristique mi, ut blandit diam dui ac metus.': 'منتج رائع بجودة عالية وتفاصيل أنيقة. وصل في الوقت المحدد والتغليف كان ممتازًا. أنصح به بشدة.',
      'Name': 'الاسم',
      'Email': 'البريد الإلكتروني',
      'Rating': 'التقييم',
      '5 – Excellent': '5 – ممتاز',
      '4 – Very good': '4 – جيد جدًا',
      '3 – Average': '3 – متوسط',
      '2 – Below average': '2 – أقل من المتوسط',
      '1 – Poor': '1 – ضعيف',
      'Review': 'المراجعة',
      'Submit Review': 'إرسال المراجعة',
      'Buy Porto!': 'اشتري بورتو!',
      'Blog': 'المدونة',
      "Women's Clothing": 'ملابس نسائية',
      "Men's Clothing": 'ملابس رجالية',
      'T-Shirts & Tops': 'تيشيرتات وقمصان',
      'Jackets & Coats': 'جاكيتات ومعاطف',
      'Bags & Accessories': 'حقائب وإكسسوارات',
      'Tote Bags': 'حقائب توت',
      'Shoulder Bags': 'حقائب كتف',
      'Jewellery': 'مجوهرات',
      'Shop with confidence': 'تسوقي بثقة',
      'Company': 'الشركة',
      'Style Guide': 'دليل الستايل',
      'Sale Products': 'منتجات مخفضة',
      'Boots': 'بوت',
      'Sandals': 'صنادل',
      'Sneakers': 'سنيكرز',
      'Dresses & Suits': 'فساتين وأطقم',
      'Featured': 'مميز',
      'Shop All': 'تسوقي الكل',
      'Leather Tote Bag': 'حقيبة توت جلدية',
      'Cloth': 'قماش',
      'Please enable JavaScript to browse the Porto Shop 1 product grid.': 'يرجى تفعيل JavaScript لتصفح منتجات بورتو شوب 1.',

      'Easy Returns': 'إرجاع سهل',
      'Secure Payment': 'دفع آمن',

      'Porto eCommerce': 'بورتو للتجارة الإلكترونية'
    },
    fr: {
      'Skip to content': 'Aller au contenu',
      'Welcome to Porto!': 'Bienvenue chez Porto !',
      'Contact Us': 'Contactez-nous',
      'My Account': 'Mon compte',
      'My Wishlist': 'Ma liste d’envies',
      'Cart': 'Panier',
      'Log In': 'Connexion',
      'All Categories': 'Toutes les catégories',
      'Clothing': 'Vêtements',
      'Bags': 'Sacs',
      'Shoes': 'Chaussures',
      'Accessories': 'Accessoires',
      'Watches': 'Montres',
      'Call Us Now': 'Appelez-nous',
      'Wishlist': 'Liste d’envies',
      'No products in the wishlist.': 'Aucun produit dans la liste d’envies.',
      'Discover products': 'Découvrir les produits',
      'Shopping Cart': 'Panier',
      'No products in the cart.': 'Aucun produit dans le panier.',
      'Start shopping': 'Commencer vos achats',
      'Free Shipping & Return': 'Livraison & retours',
      'Free shipping on all orders over $99': 'Livraison gratuite dès $99 d’achat',
      'Money Back Guarantee': 'Satisfait ou remboursé',
      '100% money back guarantee': 'Remboursement garanti à 100 %',
      'Online Support 24/7': 'Assistance 24/7',
      'Always dedicated team': 'Une équipe toujours à votre écoute',
      'Fashion': 'Mode',
      'Woman': 'Femme',
      'Tops & Blouses': 'Hauts et blouses',
      'Dresses & Skirts': 'Robes et jupes',
      'Shoes & Boots': 'Chaussures et bottes',
      'Men': 'Homme',
      'Watch Fashion': 'Montres mode',
      'Tees, Knits & Polos': 'T-shirts, mailles et polos',
      'Pants & Denim': 'Pantalons et jeans',
      'Kids Fashion': 'Mode enfant',
      'Casual Shoes': 'Chaussures décontractées',
      'Spring & Autumn': 'Printemps et automne',
      'View All →': 'Voir tout →',
      'View All': 'Voir tout',
      'View all': 'Voir tout',
      'Electronics': 'Électronique',
      'Shop Electronics': 'Boutique électronique',
      'Computers & Tablets': 'Ordinateurs et tablettes',
      'Cameras & Photography': 'Appareils photo et photo',
      'Audio & Headphones': 'Audio et casques',
      'Smart Watches': 'Montres connectées',
      'Video Games': 'Jeux vidéo',
      'Top Brands': 'Meilleures marques',
      'Gifts': 'Cadeaux',
      'Gift Ideas': 'Idées cadeaux',
      'For Her': 'Pour elle',
      'For Him': 'Pour lui',
      'For Kids': 'Pour enfants',
      'Home & Living': 'Maison et décoration',
      'Gift Services': 'Services cadeaux',
      'Gift Cards': 'Cartes cadeaux',
      'Gift Wrapping': 'Emballage cadeau',
      'Corporate Gifts': 'Cadeaux d’entreprise',
      'Home & Garden': 'Maison et jardin',
      'Home': 'Accueil',
      'Furniture': 'Meubles',
      'Lighting': 'Éclairage',
      'Decor': 'Décoration',
      'Kitchen & Dining': 'Cuisine et table',
      'Garden': 'Jardin',
      'Outdoor Furniture': 'Mobilier extérieur',
      'Planters': 'Jardinières',
      'Bedding': 'Linge de maison',
      'Music': 'Musique',
      'Instruments': 'Instruments',
      'Guitars': 'Guitares',
      'Drums & Percussion': 'Batteries et percussions',
      'Pianos & Keyboards': 'Pianos et claviers',
      'Studio Equipment': 'Équipement studio',
      'Audio': 'Audio',
      'Headphones': 'Casques',
      'Speakers': 'Enceintes',
      'Microphones': 'Micros',
      'Sports': 'Sport',
      'Running Shoes': 'Chaussures de running',
      'Fitness': 'Fitness',
      'Outdoor': 'Plein air',
      'Team Sports': 'Sports collectifs',
      'Sportswear': 'Vêtements de sport',
      'Activewear': 'Tenues de sport',
      'Jackets': 'Vestes',
      'Training Shoes': 'Chaussures d’entraînement',
      'Categories': 'Catégories',
      'Shop by category': 'Acheter par catégorie',
      'More': 'Plus',
      'Dresses': 'Robes',
      'New Arrivals': 'Nouveautés',
      'Products': 'Produits',
      'Product pages': 'Pages produit',
      'Simple Product': 'Produit simple',
      'Variable Product': 'Produit variable',
      'Countdown Sale': 'Vente compte à rebours',
      'With Custom Tab': 'Avec onglet personnalisé',
      'Shop pages': 'Pages boutique',
      'All Products': 'Tous les produits',
      'Features': 'Fonctionnalités',
      'Why shop with us': 'Pourquoi acheter chez nous',
      'Free Shipping': 'Livraison gratuite',
      'Easy Returns': 'Retours faciles',
      'Secure Payment': 'Paiement sécurisé',
      '24/7 Support': 'Assistance 24/7',
      'Services': 'Services',
      'Order Tracking': 'Suivi de commande',
      'Store Locator': 'Trouver un magasin',
      'Elements': 'Éléments',
      'Discover': 'Découvrir',
      'About Us': 'À propos',
      'Our Stores': 'Nos magasins',
      'Careers': 'Carrières',
      'Press': 'Presse',
      'Help': 'Aide',
      'FAQs': 'FAQ',
      'Shipping & Delivery': 'Livraison et expédition',
      'Privacy Policy': 'Politique de confidentialité',
      'Terms': 'Conditions',
      'Up To': 'Jusqu’à',
      'Up to': 'Jusqu’à',
      'Off': 'remise',
      'Bags, Clothing, T-Shirts, Shoes, Watches and much more...': 'Sacs, vêtements, t-shirts, chaussures, montres et bien plus...',
      'View Sale': 'Voir les promos',
      'Mega Sale': 'Méga soldes',
      'SALE': 'SOLDES',
      'MANY ITEMS': 'NOMBREUX ARTICLES',
      'Up to 70% Off': 'Jusqu’à 70 % de réduction',

      'DRONE + CAMERAS': 'DRONES + CAMÉRAS',
      'Top Brands and Models!': 'Les meilleures marques et modèles !',
      'HEADPHONES SALE': 'PROMO CASQUES',
      'Subscribe Newsletter': 'S’abonner à la newsletter',
      'Get all the latest information on Events, Sales and Offers.': 'Recevez les dernières informations sur les événements, ventes et offres.',
      'Subscribe': 'S’abonner',
      'Thank you for subscribing. Check your inbox!': 'Merci pour votre abonnement. Consultez votre boîte mail !',
      'John Smith': 'John Smith',
      'CEO & Founder': 'PDG et fondateur',
      'Creative Director': 'Directeur créatif',
      'Store Owner': 'Propriétaire de boutique',
      'Lorem ipsum dolor sit amet, consectetur elitad adipiscing Cras non placerat mi.': 'Une expérience d’achat fluide et agréable du début à la fin. Je la recommande vivement.',
      'Porto has completely changed the way we present our products. Beautiful, fast and easy to use.': 'Porto a complètement changé notre façon de présenter nos produits. Beau, rapide et facile à utiliser.',
      'A wonderful shopping experience from start to finish. The attention to detail is exceptional.': 'Une expérience d’achat formidable du début à la fin. Le souci du détail est exceptionnel.',
      'Sep': 'Sept.',
      'Feb': 'Fév.',
      'Fashion Trends': 'Tendances mode',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras non placerat mi. Etiam non tellus sem. Aenean pretium...': 'Découvrez les dernières tendances de la saison avec une sélection de pièces modernes choisies avec soin.',
      '1 Comment': '1 commentaire',
      'Post Format Standard': 'Article standard',
      'No Comments': 'Aucun commentaire',
      'Post Format Video': 'Article vidéo',
      'Leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset...': 'Un voyage dans le monde de la typographie électronique et des tendances de design qui font partie de notre quotidien.',
      'Find the Boundaries. Push Through!': 'Dépassez vos limites !',
      'Summer Sale': 'Soldes d’été',
      '70% OFF': '-70 %',
      'Starting at': 'À partir de',
      'Shop Now!': 'Acheter',
      'OVER 200 PRODUCTS WITH DISCOUNTS': 'PLUS DE 200 PRODUITS EN PROMOTION',
      'GREAT DEALS': 'BONS PLANS',
      'Get Yours!': 'J’en profite !',
      'UP TO 70% OFF': 'JUSQU’À 70 % DE RÉDUCTION',
      'NEW ARRIVALS': 'NOUVEAUTÉS',
      'Porto Watches': 'Montres Porto',
      'Shop Now': 'Acheter',
      'Handbags': 'Sacs à main',
      'Starting at $99': 'À partir de $99',
      'Trending Now': 'Tendances',
      'Featured Products': 'Produits vedettes',
      'Hot': 'Tendance',
      'Add to cart': 'Ajouter au panier',
      'Cloth, Watches': 'Vêtements, Montres',
      'New Balance Fresh Foam': 'New Balance Fresh Foam',
      'Dress, Trousers': 'Robes, Pantalons',
      'Women’s Jumper': 'Pull femme',
      'Bags, Accessories': 'Sacs, Accessoires',
      'Leather women Tote Bag': 'Sac cabas femme en cuir',
      'Dress, Cloth': 'Robes, Vêtements',
      'Sky Blue Women Suits': 'Ensemble femme bleu ciel',
      'Top Rated Products': 'Mieux notés',
      'Beach Force Sunglasses': 'Lunettes de soleil Beach Force',
      'Best Selling Products': 'Meilleures ventes',
      "Men's Showtheway Shoes": 'Chaussures homme Showtheway',
      'Batwing Sleeve Romper': 'Combinaison manches chauve-souris',
      "Men's Shoulder Bags": 'Sac épaule homme',
      'Latest Products': 'Nouveautés',
      'Panelled Lace-Up Sneakers': 'Baskets à lacets',
      'Sneakers CONVERSE': 'Baskets Converse',
      'Sunglasses': 'Lunettes de soleil',
      'Jumpers': 'Pulls',
      'One Size': 'Taille unique',
      'Remove': 'Retirer',
      'Just now': 'À l’instant',
      'Guest': 'Invité',
      'Search results': 'Résultats de recherche',
      'Popular keywords': 'Recherches populaires',
      'View full details': 'Voir tous les détails',
      'Porto Shop 1': 'Porto Shop 1',
      'Accessories, Sunglasses': 'Accessoires, Lunettes de soleil',
      'Cloth, Shoes': 'Vêtements, Chaussures',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis nec vestibulum magna, et dapibus lacus. Duis nec vestibulum magna, et dapibus lacus.': 'Porto, votre boutique mode et accessoires. Des pièces choisies pour allier qualité et élégance au quotidien.',
      'read more...': 'Lire la suite...',
      'Contact Info': 'Coordonnées',
      'Address:': 'Adresse :',
      '123 Street Name, City, England': '123 Street Name, City, Angleterre',
      'Phone:': 'Téléphone :',
      'Email:': 'E-mail :',
      'Working Days/Hours:': 'Jours/heures d’ouverture :',
      'Mon – Sun / 9:00 AM – 8:00 PM': 'Lun – Dim / 9h00 – 20h00',
      'Customer Service': 'Service client',
      'Help & FAQs': 'Aide et FAQ',
      'Orders History': 'Historique des commandes',
      'Advanced Search': 'Recherche avancée',
      'Corporate Sales': 'Ventes entreprises',
      'Privacy': 'Confidentialité',
      'Popular Tags': 'Tags populaires',
      'Bag': 'Sac',
      'Black': 'Noir',
      'Blue': 'Bleu',
      'Clothes': 'Vêtements',
      'Hub': 'Hub',
      'Jean': 'Jean',
      'Shirt': 'Chemise',
      'Skirt': 'Jupe',
      'Sweater': 'Pull',
      'Winter': 'Hiver',
      '© Porto eCommerce. 2026. All Rights Reserved': '© Porto eCommerce. 2026. Tous droits réservés.',
      'Verified': 'Vérifié',
      'Menu': 'Menu',
      'Shop': 'Boutique',
      'Sale': 'Promotions',
      'Featured Product': 'Produit vedette',
      'Women': 'Femmes',
      'Cameras': 'Appareils photo',
      'Collections': 'Collections',
      'Need help?': 'Besoin d’aide ?',
      'Call us:': 'Appelez-nous :',
      'Search…': 'Rechercher…',
      'Email address': 'Adresse e-mail',
      'Filters': 'Filtres',
      'Filter by Price': 'Filtrer par prix',
      'Clear filters': 'Effacer les filtres',
      'Clear all': 'Tout effacer',
      'Default sorting': 'Tri par défaut',
      'Price: low to high': 'Prix : croissant',
      'Price: high to low': 'Prix : décroissant',
      'Highest rated': 'Les mieux notés',
      'Name: A to Z': 'Nom : A à Z',
      'No products found': 'Aucun produit trouvé',
      'Try a different category or clear the filters to see everything.': 'Essayez une autre catégorie ou effacez les filtres pour tout voir.',
      'Discover the latest fashion, shoes, bags and accessories. Free shipping on all orders over $99.': 'Découvrez les dernières tendances mode, chaussures, sacs et accessoires. Livraison gratuite dès $99 d’achat.',
      'customer review': 'avis client',
      'Add a review': 'Ajouter un avis',
      'SKU:': 'Réf. :',
      'Color:': 'Couleur :',
      'Size:': 'Taille :',
      'Clear': 'Effacer',
      'Please select your options before adding to cart.': 'Veuillez choisir vos options avant d’ajouter au panier.',
      'Add to Wishlist': 'Ajouter à la liste d’envies',
      'Already in Wishlist': 'Déjà dans la liste d’envies',
      'Description': 'Description',
      'Size Guide': 'Guide des tailles',
      'Additional Information': 'Informations complémentaires',
      'Reviews (': 'Avis (',
      'Related Products': 'Produits associés',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.': 'Une pièce de qualité supérieure au design soigné, pensée pour vous accompagner en toute occasion. Découvrez votre style et profitez d’une expérience d’achat unique.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, nostrud ipsum consectetur sed do, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat.': 'Ce produit a été conçu avec soin pour vous offrir confort et élégance au quotidien. Des matériaux de qualité et des finitions précises en font le choix idéal pour toutes vos occasions. Disponible en plusieurs coloris et tailles.',
      'Any Product types that You want – Simple, Configurable': 'Tous les types de produits souhaités – simples et configurables',
      'Downloadable/Digital Products, Virtual Products': 'Produits numériques et téléchargeables',
      'Inventory Management with Backordered items': 'Gestion des stocks avec articles en réapprovisionnement',
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.': 'Profitez d’une expérience d’achat simple et sécurisée, avec une livraison rapide et des retours flexibles. Notre équipe est là pour vous aider à choisir la pièce parfaite, avec une attention particulière à chaque détail.',
      'Size': 'Taille',
      'US': 'US',
      'UK': 'UK',
      'EU': 'EU',
      'Bust (cm)': 'Poitrine (cm)',
      'Waist (cm)': 'Taille (cm)',
      'Weight': 'Poids',
      '1.2 kg': '1,2 kg',
      'Dimensions': 'Dimensions',
      '25 × 20 × 10 cm': '25 × 20 × 10 cm',
      'Color': 'Couleur',
      'Black, Blue, Red': 'Noir, Bleu, Rouge',
      'Material': 'Matière',
      'Premium leather & textile': 'Cuir et textile haut de gamme',
      'Care': 'Entretien',
      'Wipe with a soft, dry cloth': 'Nettoyer avec un chiffon doux et sec',
      '30 Sep 2019': '30 sept. 2019',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras non placerat mi. Etiam non tellus sem. Aenean pretium, est at aliquam molestie, nunc urna tristique mi, ut blandit diam dui ac metus.': 'Très beau produit, de grande qualité et avec des finitions élégantes. Livraison rapide et emballage soigné. Je le recommande vivement.',
      'Name': 'Nom',
      'Email': 'E-mail',
      'Rating': 'Note',
      '5 – Excellent': '5 – Excellent',
      '4 – Very good': '4 – Très bien',
      '3 – Average': '3 – Moyen',
      '2 – Below average': '2 – En dessous de la moyenne',
      '1 – Poor': '1 – Faible',
      'Review': 'Avis',
      'Submit Review': 'Envoyer l’avis',
      'Buy Porto!': 'Acheter Porto !',
      'Blog': 'Blog',
      "Women's Clothing": 'Vêtements femme',
      "Men's Clothing": 'Vêtements homme',
      'T-Shirts & Tops': 'T-shirts et hauts',
      'Jackets & Coats': 'Vestes et manteaux',
      'Bags & Accessories': 'Sacs et accessoires',
      'Tote Bags': 'Sacs cabas',
      'Shoulder Bags': 'Sacs épaule',
      'Jewellery': 'Bijoux',
      'Shop with confidence': 'Achetez en toute confiance',
      'Company': 'Entreprise',
      'Style Guide': 'Guide de style',
      'Sale Products': 'Produits en promotion',
      'Boots': 'Bottes',
      'Sandals': 'Sandales',
      'Sneakers': 'Baskets',
      'Dresses & Suits': 'Robes et ensembles',
      'Featured': 'En vedette',
      'Shop All': 'Tout voir',
      'Leather Tote Bag': 'Sac cabas en cuir',
      'Cloth': 'Tissu',
      'Please enable JavaScript to browse the Porto Shop 1 product grid.': 'Veuillez activer JavaScript pour parcourir la grille de produits Porto Shop 1.',

      'Easy Returns': 'Retours faciles',
      'Secure Payment': 'Paiement sécurisé',

      'Porto eCommerce': 'Porto eCommerce'
    }
  };

  /* ---------------------------------------------------------------------
     Dynamic phrases (JS-rendered UI)
     --------------------------------------------------------------------- */
  var DYN = {
    en: {
      addedToCart: '{title} was added to your cart.',
      addedToWishlist: '{title} was added to your wishlist.',
      removedFromWishlist: '{title} was removed from your wishlist.',
      addedToCompare: 'Product added to the compare list.',
      articleDemo: 'This article preview is part of the Porto demo content.',
      selectOptions: 'Please select your options first.',
      selectColor: 'Please select a color before adding to cart.',
      selectSize: 'Please select a size before adding to cart.',
      reviewThanks: 'Thank you for your review.',
      noResults: 'No products found for “{q}”.',
      showing: 'Showing {from}–{to} of {total} results',
      showingZero: 'Showing 0 results',
      subtotal: 'Subtotal',
      viewCart: 'View cart',
      checkout: 'Checkout',
      freeShippingYes: 'You have qualified for free shipping!',
      freeShippingNo: 'Add {amount} more to enjoy free shipping.',
      popular: 'Popular keywords',
      searchResults: 'Search results',
      searchProducts: 'Products',
      viewAll: 'View all',
      reviewsTab: 'Reviews ({count})',
      reviewsWithCount: 'Reviews ({count})',
      searchChip: 'Search: {q}',
      upTo: 'Up to {price}',
      addedReview: 'Thank you for your review.',
      defaultOptions: 'Default',
      photo: 'Photo'
    },
    ar: {
      addedToCart: 'تمت إضافة {title} إلى سلة التسوق.',
      addedToWishlist: 'تمت إضافة {title} إلى قائمة الأمنيات.',
      removedFromWishlist: 'تم حذف {title} من قائمة الأمنيات.',
      addedToCompare: 'تمت إضافة المنتج إلى قائمة المقارنة.',
      articleDemo: 'هذا المقال جزء من محتوى قالب بورتو التجريبي.',
      selectOptions: 'اختاري الخيارات أولًا.',
      selectColor: 'اختاري اللون قبل الإضافة إلى السلة.',
      selectSize: 'اختاري المقاس قبل الإضافة إلى السلة.',
      reviewThanks: 'شكرًا على مراجعتك.',
      noResults: 'لا توجد منتجات لـ «{q}».',
      showing: 'عرض {from}–{to} من {total} نتيجة',
      showingZero: 'عرض 0 نتائج',
      subtotal: 'المجموع الفرعي',
      viewCart: 'عرض السلة',
      checkout: 'إتمام الشراء',
      freeShippingYes: 'أنت مؤهلة للشحن المجاني!',
      freeShippingNo: 'أضيفي {amount} للحصول على الشحن المجاني.',
      popular: 'كلمات بحث شائعة',
      searchResults: 'نتائج البحث',
      searchProducts: 'المنتجات',
      viewAll: 'عرض الكل',
      reviewsTab: 'المراجعات ({count})',
      reviewsWithCount: 'المراجعات ({count})',
      searchChip: 'بحث: {q}',
      upTo: 'حتى {price}',
      addedReview: 'شكرًا على مراجعتك.',
      defaultOptions: 'افتراضي',
      photo: 'صورة'
    },
    fr: {
      addedToCart: '{title} a été ajouté au panier.',
      addedToWishlist: '{title} a été ajouté à la liste d’envies.',
      removedFromWishlist: '{title} a été retiré de la liste d’envies.',
      addedToCompare: 'Produit ajouté à la liste de comparaison.',
      articleDemo: 'Cet aperçu d’article fait partie du contenu de démonstration Porto.',
      selectOptions: 'Veuillez d’abord choisir vos options.',
      selectColor: 'Veuillez choisir une couleur avant d’ajouter au panier.',
      selectSize: 'Veuillez choisir une taille avant d’ajouter au panier.',
      reviewThanks: 'Merci pour votre avis.',
      noResults: 'Aucun produit trouvé pour « {q} ».',
      showing: 'Affichage de {from}–{to} sur {total} résultats',
      showingZero: '0 résultat',
      subtotal: 'Sous-total',
      viewCart: 'Voir le panier',
      checkout: 'Commander',
      freeShippingYes: 'Vous avez droit à la livraison gratuite !',
      freeShippingNo: 'Ajoutez {amount} pour profiter de la livraison gratuite.',
      popular: 'Recherches populaires',
      searchResults: 'Résultats de recherche',
      searchProducts: 'Produits',
      viewAll: 'Voir tout',
      reviewsTab: 'Avis ({count})',
      reviewsWithCount: 'Avis ({count})',
      searchChip: 'Recherche : {q}',
      upTo: 'Jusqu’à {price}',
      addedReview: 'Merci pour votre avis.',
      defaultOptions: 'Standard',
      photo: 'Photo'
    }
  };

  var COLORS = {
    ar: {
      Black: 'أسود',
      Blue: 'أزرق',
      Red: 'أحمر',
      White: 'أبيض',
      Camel: 'جملي',
      Beige: 'بيج',
      Grey: 'رمادي',
      Green: 'أخضر',
      Tortoise: 'بني سلحفاة',
      Cream: 'كريمي',
      Brown: 'بني',
      'One Size': 'مقاس واحد'
    },
    fr: {
      Black: 'Noir',
      Blue: 'Bleu',
      Red: 'Rouge',
      White: 'Blanc',
      Camel: 'Camel',
      Beige: 'Beige',
      Grey: 'Gris',
      Green: 'Vert',
      Tortoise: 'Écaille',
      Cream: 'Crème',
      Brown: 'Marron',
      'One Size': 'Taille unique'
    }
  };

  /* ---------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------- */
  function getLang() {
    try {
      var lang = localStorage.getItem(LANG_KEY);
      if (lang && LANGS[lang]) return lang;
    } catch (error) {}
    return 'en';
  }

  function getCurrency() {
    try {
      var currency = localStorage.getItem(CUR_KEY);
      if (currency && CURRENCIES[currency]) return currency;
    } catch (error) {}
    return 'USD';
  }

  var lang = getLang();
  var currency = getCurrency();

  function num(value) {
    return Number(value) || 0;
  }

  function formatNumber(value) {
    return num(value).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function formatMoney(value) {
    var conf = CURRENCIES[currency] || CURRENCIES.USD;
    return conf.symbol + formatNumber(num(value) * conf.rate);
  }

  function convertDollar(match, raw) {
    var value = Number(String(raw).replace(/,/g, ''));
    if (!isFinite(value)) return match;
    return formatMoney(value);
  }

  function convertPricesInText(text) {
    return text.replace(/\$([0-9][0-9,]*(?:\.[0-9]{1,2})?)/g, convertDollar);
  }

  function t(key) {
    if (!key) return '';
    if (lang === 'en') return key;
    var table = TEXT[lang] || {};
    return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : key;
  }

  function dyn(key, vars) {
    var table = DYN[lang] || DYN.en;
    var template = table[key] || DYN.en[key] || key;
    return template.replace(/\{(\w+)\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(vars || {}, name) ? vars[name] : match;
    });
  }

  function colorName(name) {
    if (!name || lang === 'en') return name;
    var table = COLORS[lang] || {};
    return table[name] || name;
  }

  function priceHTML(product) {
    if (!product) return '';
    var old = product.oldPrice ? '<del>' + formatMoney(product.oldPrice) + '</del> ' : '';
    if (product.priceMax && Number(product.priceMax) > Number(product.price)) {
      return old + formatMoney(product.price) + ' – ' + formatMoney(product.priceMax);
    }
    return old + formatMoney(product.price);
  }

  /* ---------------------------------------------------------------------
     DOM translation
     --------------------------------------------------------------------- */
  function walkTextNodes(root, callback) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('script, style, noscript, svg, textarea')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    var current;
    while ((current = walker.nextNode())) nodes.push(current);
    nodes.forEach(callback);
  }

  function translateDOM(root) {
    if (lang === 'en') return;
    var table = TEXT[lang] || {};
    walkTextNodes(root || document.body, function (node) {
      var original = node.nodeValue;
      var trimmed = original.trim();
      if (!trimmed) return;
      if (Object.prototype.hasOwnProperty.call(table, trimmed)) {
        node.nodeValue = original.replace(trimmed, table[trimmed]);
      }
    });

    // Placeholders and a few visible attributes
    var placeholders = {
      'Search…': lang === 'ar' ? 'ابحثي...' : 'Rechercher…',
      'Email address': lang === 'ar' ? 'البريد الإلكتروني' : 'Adresse e-mail',
      'Your name': lang === 'ar' ? 'اسمك' : 'Votre nom',
      'Your email': lang === 'ar' ? 'بريدك الإلكتروني' : 'Votre e-mail',
      'Share your thoughts about this product...': lang === 'ar' ? 'شاركي رأيك في هذا المنتج...' : 'Partagez votre avis sur ce produit…'
    };
    Array.prototype.forEach.call(document.querySelectorAll('input[placeholder], textarea[placeholder]'), function (input) {
      var original = input.getAttribute('placeholder');
      if (placeholders[original]) input.setAttribute('placeholder', placeholders[original]);
    });
  }

  function convertCurrencyDOM(root) {
    if (currency === 'USD') return;
    walkTextNodes(root || document.body, function (node) {
      if (node.nodeValue.indexOf('$') === -1) return;
      var converted = convertPricesInText(node.nodeValue);
      if (converted !== node.nodeValue) node.nodeValue = converted;
    });
  }

  function updateSwitchers() {
    var langLabel = document.querySelector('[data-lang-label]');
    if (langLabel) langLabel.textContent = LANGS[lang].label;
    document.querySelectorAll('[data-lang-flag]').forEach(function (flag) {
      flag.className = 'lang-flag flag-' + lang;
    });
    var curLabel = document.querySelector('[data-currency-label]');
    if (curLabel) curLabel.textContent = currency;
    document.querySelectorAll('[data-lang-choice]').forEach(function (a) {
      a.classList.toggle('is-selected', a.getAttribute('data-lang-choice') === lang);
    });
    document.querySelectorAll('[data-currency-choice]').forEach(function (a) {
      a.classList.toggle('is-selected', a.getAttribute('data-currency-choice') === currency);
    });
  }

  function apply(root) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('data-currency', currency);
    translateDOM(root || document.body);
    convertCurrencyDOM(root || document.body);
    updateSwitchers();
    if (lang === 'en') {
      if (document.body.dataset.page === 'home') document.title = 'Porto Shop 1 – Modern Fashion & Accessories Store';
      if (document.body.dataset.page === 'shop') document.title = 'Shop – Porto Shop 1';
    } else if (lang === 'ar') {
      if (document.body.dataset.page === 'home') document.title = 'بورتو شوب 1 – متجر أزياء وإكسسوارات عصري';
      if (document.body.dataset.page === 'shop') document.title = 'المتجر – بورتو شوب 1';
    } else if (lang === 'fr') {
      if (document.body.dataset.page === 'home') document.title = 'Porto Shop 1 – Boutique mode et accessoires';
      if (document.body.dataset.page === 'shop') document.title = 'Boutique – Porto Shop 1';
    }
  }

  function setLanguage(next) {
    if (!LANGS[next]) return;
    try { localStorage.setItem(LANG_KEY, next); } catch (error) {}
    window.location.reload();
  }

  function setCurrency(next) {
    if (!CURRENCIES[next]) return;
    try { localStorage.setItem(CUR_KEY, next); } catch (error) {}
    window.location.reload();
  }

  // Apply initial document direction as early as possible.
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('data-currency', currency);

  document.addEventListener('click', function (event) {
    var langChoice = event.target.closest('[data-lang-choice]');
    if (langChoice) {
      event.preventDefault();
      setLanguage(langChoice.getAttribute('data-lang-choice'));
      return;
    }
    var curChoice = event.target.closest('[data-currency-choice]');
    if (curChoice) {
      event.preventDefault();
      setCurrency(curChoice.getAttribute('data-currency-choice'));
    }
  });

  window.PORTO_I18N = {
    get lang() { return lang; },
    get currency() { return currency; },
    langMeta: LANGS[lang],
    currencies: CURRENCIES,
    t: t,
    dyn: dyn,
    color: colorName,
    money: formatMoney,
    priceHTML: priceHTML,
    formatMoney: formatMoney,
    apply: apply,
    translateDOM: translateDOM,
    convertCurrencyDOM: convertCurrencyDOM,
    setLanguage: setLanguage,
    setCurrency: setCurrency
  };
})();
