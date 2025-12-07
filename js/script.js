const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    menuToggle.setAttribute(
      'aria-expanded',
      mobileNav.classList.contains('open').toString()
    );
  });
}

// Highlight active link based on body data-page
const page = document.body.dataset.page;
if (page) {
  document.querySelectorAll('nav a, .mobile-nav a').forEach((link) => {
    if (link.dataset.page === page) {
      link.classList.add('active');
    }
  });
}

// Language switching
const translations = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.recognition': 'Recognitions',
    'nav.licenses': 'Licenses',
    'nav.schools': 'Schools',
    'nav.news': 'News',
    'nav.championships': 'Championships',
    'nav.contact': 'Contact',
    'home.pill': 'Royal Moroccan Federation Lohan Tao – Kajukembo',
    'home.hero.title': 'Official home of Lohan Tao, Kajukembo and related disciplines across Morocco and abroad.',
    'home.hero.lead': 'We unite academies, masters, and athletes under one national standard, protecting heritage, certifying excellence, and preparing champions for national and international arenas.',
    'home.cta.primary': 'See official recognitions',
    'home.cta.secondary': 'Speak with the federation',
    'home.hero.badge': 'National footprint',
    'home.card.title': 'Elevating martial arts through discipline, inclusion, and excellence.',
    'home.card.lead': 'From license management to championship logistics, we support instructors, students, and clubs with clear governance and certified pathways.',
    'home.stat.clubs': 'Affiliated clubs across Morocco',
    'home.stat.licenses': 'Licensed practitioners & judges',
    'home.stat.schools': 'International schools connected',
    'about.hero.title': 'Guardians of discipline, standards, and the Moroccan martial arts legacy.',
    'about.hero.lead': 'We are the officially mandated body overseeing Lohan Tao, Kajukembo, and related disciplines in Morocco, ensuring quality instruction, ethical practice, and international representation.',
    'about.cta.primary': 'Licenses & credentials',
    'about.cta.secondary': 'View recognitions',
    'about.hero.badge': 'About the Federation',
    'recognition.hero.title': 'Accreditations that secure our legitimacy and your trust.',
    'recognition.hero.lead': 'The federation acts under Moroccan sports regulations, adhering to international martial arts standards to validate every license, seminar, and competition.',
    'recognition.hero.badge': 'Official recognitions',
    'licenses.hero.title': 'Transparent licensing for athletes, coaches, referees, and clubs.',
    'licenses.hero.lead': 'All disciplines under RMFLTKSD follow a single registry so that every practitioner is known, insured, and evaluated.',
    'licenses.hero.badge': 'Licenses & lists',
    'schools.hero.title': 'Moroccan practitioners connected with global Lohan Tao and Kajukembo lineages.',
    'schools.hero.lead': 'Our federation maintains bridges with academies worldwide to keep techniques authentic and opportunities open for our athletes.',
    'schools.hero.badge': 'International schools',
    'news.hero.title': 'Latest updates on programs, seminars, and competitions.',
    'news.hero.lead': 'Stay informed on the federation calendar, technical releases, and highlights from partner schools.',
    'news.hero.badge': 'Federation news',
    'championships.hero.title': 'National and international competitions organized with clear rules and certified officials.',
    'championships.hero.lead': 'From youth categories to elite divisions, our calendar builds progression and ensures Moroccan athletes are ready for global challenges.',
    'championships.hero.badge': 'Championships',
    'contact.hero.title': 'We are here to support clubs, athletes, and partners.',
    'contact.hero.lead': 'Reach us by email or phone for licenses, event coordination, and international cooperation.',
    'contact.hero.badge': 'Contact'
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.recognition': 'Reconnaissances',
    'nav.licenses': 'Licences',
    'nav.schools': 'Écoles',
    'nav.news': 'Actualités',
    'nav.championships': 'Championnats',
    'nav.contact': 'Contact',
    'home.hero.title': 'Portail officiel du Lohan Tao, du Kajukembo et disciplines associées au Maroc et à l’international.',
    'home.hero.lead': 'Nous réunissons académies, maîtres et athlètes sous un même standard national, protégeant l’héritage, certifiant l’excellence et préparant les champions aux scènes nationales et internationales.',
    'home.cta.primary': 'Voir les reconnaissances officielles',
    'home.cta.secondary': 'Contacter la fédération',
    'home.hero.badge': 'Empreinte nationale',
    'home.card.title': 'Élever les arts martiaux par la discipline, l’inclusion et l’excellence.',
    'home.card.lead': 'De la gestion des licences à l’organisation des championnats, nous accompagnons instructeurs, élèves et clubs avec une gouvernance claire et des parcours certifiés.',
    'home.stat.clubs': 'Clubs affiliés à travers le Maroc',
    'home.stat.licenses': 'Pratiquants et juges licenciés',
    'home.stat.schools': 'Écoles internationales connectées',
    'about.hero.title': 'Gardiens de la discipline, des standards et de l’héritage marocain des arts martiaux.',
    'about.hero.lead': 'Nous sommes l’instance mandatée pour le Lohan Tao, le Kajukembo et disciplines similaires au Maroc, garantissant qualité d’enseignement, éthique et représentation internationale.',
    'about.cta.primary': 'Licences et diplômes',
    'about.cta.secondary': 'Voir les reconnaissances',
    'recognition.hero.title': 'Accréditations qui assurent notre légitimité et votre confiance.',
    'recognition.hero.lead': 'La fédération agit selon la réglementation sportive marocaine et les standards internationaux afin de valider chaque licence, stage et compétition.',
    'licenses.hero.title': 'Licences transparentes pour athlètes, entraîneurs, arbitres et clubs.',
    'licenses.hero.lead': 'Toutes les disciplines sous la RMFLTKSD suivent un registre unique pour assurer traçabilité, assurance et évaluation.',
    'schools.hero.title': 'Pratiquants marocains connectés aux lignées mondiales Lohan Tao et Kajukembo.',
    'schools.hero.lead': 'Nous entretenons des passerelles avec des académies dans le monde pour garder l’authenticité des techniques et ouvrir des opportunités.',
    'news.hero.title': 'Mises à jour sur programmes, stages et compétitions.',
    'news.hero.lead': 'Restez informé du calendrier fédéral, des notes techniques et des temps forts des écoles partenaires.',
    'championships.hero.title': 'Championnats nationaux et internationaux avec règles claires et officiels certifiés.',
    'championships.hero.lead': 'Des jeunes aux élites, notre calendrier construit la progression et prépare les athlètes marocains aux défis mondiaux.',
    'contact.hero.title': 'Nous accompagnons clubs, athlètes et partenaires.',
    'contact.hero.lead': 'Contactez-nous par email ou téléphone pour licences, organisation d’événements et coopérations internationales.'
  },
  es: {
    'nav.home': 'Inicio',
    'nav.about': 'Acerca de',
    'nav.recognition': 'Reconocimientos',
    'nav.licenses': 'Licencias',
    'nav.schools': 'Escuelas',
    'nav.news': 'Noticias',
    'nav.championships': 'Campeonatos',
    'nav.contact': 'Contacto',
    'home.hero.title': 'Sede oficial de Lohan Tao, Kajukembo y disciplinas afines en Marruecos y en el extranjero.',
    'home.hero.lead': 'Unimos academias, maestros y atletas bajo un estándar nacional, protegiendo el legado, certificando la excelencia y preparando campeones para escenarios nacionales e internacionales.',
    'home.cta.primary': 'Ver reconocimientos oficiales',
    'home.cta.secondary': 'Hablar con la federación',
    'home.hero.badge': 'Cobertura nacional',
    'home.card.title': 'Elevar las artes marciales con disciplina, inclusión y excelencia.',
    'home.card.lead': 'Desde la gestión de licencias hasta la logística de campeonatos, apoyamos a instructores, alumnos y clubes con gobernanza clara y rutas certificadas.',
    'home.stat.clubs': 'Clubes afiliados en todo Marruecos',
    'home.stat.licenses': 'Practicantes y jueces licenciados',
    'home.stat.schools': 'Escuelas internacionales conectadas',
    'about.hero.title': 'Guardianes de la disciplina, los estándares y la herencia marroquí de artes marciales.',
    'about.hero.lead': 'Somos el organismo oficial para Lohan Tao, Kajukembo y disciplinas similares en Marruecos, asegurando enseñanza de calidad, práctica ética y representación internacional.',
    'about.cta.primary': 'Licencias y credenciales',
    'about.cta.secondary': 'Ver reconocimientos',
    'recognition.hero.title': 'Acreditaciones que respaldan nuestra legitimidad y su confianza.',
    'recognition.hero.lead': 'La federación actúa bajo las regulaciones deportivas marroquíes, alineada con estándares internacionales para validar cada licencia, seminario y competencia.',
    'licenses.hero.title': 'Licenciamiento transparente para atletas, entrenadores, árbitros y clubes.',
    'licenses.hero.lead': 'Todas las disciplinas bajo RMFLTKSD siguen un registro único para garantizar trazabilidad, seguro y evaluación.',
    'schools.hero.title': 'Practicantes marroquíes conectados con las líneas mundiales de Lohan Tao y Kajukembo.',
    'schools.hero.lead': 'Mantenemos puentes con academias globales para conservar la autenticidad técnica y abrir oportunidades a nuestros atletas.',
    'news.hero.title': 'Últimas novedades sobre programas, seminarios y competiciones.',
    'news.hero.lead': 'Mantente informado del calendario federativo, notas técnicas y destacados de escuelas asociadas.',
    'championships.hero.title': 'Campeonatos nacionales e internacionales con reglas claras y oficiales certificados.',
    'championships.hero.lead': 'Desde categorías juveniles hasta élite, nuestro calendario construye progresión y prepara a los atletas marroquíes para desafíos globales.',
    'contact.hero.title': 'Estamos aquí para apoyar a clubes, atletas y socios.',
    'contact.hero.lead': 'Contáctanos por correo o teléfono para licencias, coordinación de eventos y cooperación internacional.'
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.recognition': 'الاعترافات',
    'nav.licenses': 'الرخص',
    'nav.schools': 'المدارس',
    'nav.news': 'الأخبار',
    'nav.championships': 'البطولات',
    'nav.contact': 'اتصل بنا',
    'home.hero.title': 'المقر الرسمي للوهن تاو، كاجوكيمبو والتخصصات المشابهة عبر المغرب وخارجه.',
    'home.hero.lead': 'نوحّد الأكاديميات والأساتذة والرياضيين تحت معيار وطني واحد لحماية الإرث، واعتماد التميز، وإعداد الأبطال للمحافل الوطنية والدولية.',
    'home.cta.primary': 'عرض الاعترافات الرسمية',
    'home.cta.secondary': 'التواصل مع الجامعة',
    'home.hero.badge': 'حضور وطني',
    'home.card.title': 'رفع مستوى الفنون القتالية بالانضباط والشمولية والتميز.',
    'home.card.lead': 'من إدارة الرخص إلى تنظيم البطولات، ندعم المدربين والمتدربين والأندية بحوكمة واضحة ومسارات معتمدة.',
    'home.stat.clubs': 'أندية منضوية عبر المغرب',
    'home.stat.licenses': 'ممارسون وقضاة مرخصون',
    'home.stat.schools': 'مدارس دولية مرتبطة',
    'about.hero.title': 'حماة الانضباط والمعايير وتراث الفنون القتالية المغربي.',
    'about.hero.lead': 'نحن الجهة الرسمية المشرفة على الوهن تاو والكاجوكيمبو وما شابهها في المغرب لضمان جودة التدريب والممارسة الأخلاقية والتمثيل الدولي.',
    'about.cta.primary': 'الرخص والشهادات',
    'about.cta.secondary': 'عرض الاعترافات',
    'recognition.hero.title': 'اعتمادات ترسخ شرعيتنا وثقتكم.',
    'recognition.hero.lead': 'تعمل الجامعة وفق القوانين الرياضية المغربية ووفق المعايير الدولية لاعتماد كل رخصة ودورة ومنافسة.',
    'licenses.hero.title': 'ترخيص شفاف للرياضيين والمدربين والحكام والأندية.',
    'licenses.hero.lead': 'كل التخصصات تحت RMFLTKSD تخضع لسجل موحد لضمان التتبع والتأمين والتقييم.',
    'schools.hero.title': 'ممارسون مغاربة مرتبطون بسلاسل عالمية في لوهن تاو وكاجوكيمبو.',
    'schools.hero.lead': 'نبني جسور تعاون مع أكاديميات عالمية للحفاظ على أصالة التقنيات وفتح الفرص للاعبينا.',
    'news.hero.title': 'آخر المستجدات حول البرامج والدورات والبطولات.',
    'news.hero.lead': 'تابعوا تقويم الجامعة والمذكرات التقنية وأبرز إنجازات المدارس الشريكة.',
    'championships.hero.title': 'بطولات وطنية ودولية بقواعد واضحة وحكام معتمدين.',
    'championships.hero.lead': 'من الفئات الصغرى إلى النخبة، يبني برنامجنا مساراً تصاعدياً ويجهز الرياضيين المغاربة للتحديات العالمية.',
    'contact.hero.title': 'نحن هنا لدعم الأندية والرياضيين والشركاء.',
    'contact.hero.lead': 'تواصلوا معنا عبر البريد أو الهاتف للرخص وتنظيم الفعاليات والتعاون الدولي.'
  }
};

// Add missing translation keys for badges and headline pill
[
  ['fr', 'home.pill', 'Fédération Royale Marocaine Lohan Tao – Kajukembo'],
  ['fr', 'about.hero.badge', 'À propos de la fédération'],
  ['fr', 'recognition.hero.badge', 'Reconnaissances officielles'],
  ['fr', 'licenses.hero.badge', 'Licences & listes'],
  ['fr', 'schools.hero.badge', 'Écoles internationales'],
  ['fr', 'news.hero.badge', 'Actualités de la fédération'],
  ['fr', 'championships.hero.badge', 'Championnats'],
  ['fr', 'contact.hero.badge', 'Contact'],
  ['es', 'home.pill', 'Federación Real Marroquí Lohan Tao – Kajukembo'],
  ['es', 'about.hero.badge', 'Sobre la federación'],
  ['es', 'recognition.hero.badge', 'Reconocimientos oficiales'],
  ['es', 'licenses.hero.badge', 'Licencias y listados'],
  ['es', 'schools.hero.badge', 'Escuelas internacionales'],
  ['es', 'news.hero.badge', 'Noticias de la federación'],
  ['es', 'championships.hero.badge', 'Campeonatos'],
  ['es', 'contact.hero.badge', 'Contacto'],
  ['ar', 'home.pill', 'الجامعة الملكية المغربية لوهن تاو – كاجوكيمبو'],
  ['ar', 'about.hero.badge', 'عن الجامعة'],
  ['ar', 'recognition.hero.badge', 'الاعترافات الرسمية'],
  ['ar', 'licenses.hero.badge', 'الرخص واللوائح'],
  ['ar', 'schools.hero.badge', 'المدارس الدولية'],
  ['ar', 'news.hero.badge', 'أخبار الجامعة'],
  ['ar', 'championships.hero.badge', 'البطولات'],
  ['ar', 'contact.hero.badge', 'اتصل بنا']
].forEach(([lng, key, val]) => {
  if (translations[lng]) {
    translations[lng][key] = val;
  }
});

const langButtons = document.querySelectorAll('.lang-btn');
const elementsToTranslate = document.querySelectorAll('[data-i18n]');
const mobileLangWrap = document.querySelector('.mobile-lang');

function applyTranslations(lang) {
  elementsToTranslate.forEach((el) => {
    const key = el.dataset.i18n;
    const text = translations[lang]?.[key];
    if (text) {
      el.textContent = text;
    }
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

function setActiveLang(lang) {
  langButtons.forEach((btn) =>
    btn.classList.toggle('active', btn.dataset.lang === lang)
  );
  if (mobileLangWrap) {
    mobileLangWrap.querySelectorAll('.lang-btn').forEach((btn) =>
      btn.classList.toggle('active', btn.dataset.lang === lang)
    );
  }
}

function initLang() {
  const saved = localStorage.getItem('rmf-lang') || 'en';
  applyTranslations(saved);
  setActiveLang(saved);
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    localStorage.setItem('rmf-lang', lang);
    applyTranslations(lang);
    setActiveLang(lang);
  });
});

initLang();

// Supplementary translations and reapply for newly added keys
(function enhanceTranslations() {
  const extra = {
    en: {
      'home.programs.badge': 'What we do',
      'home.programs.title': 'Programs under the federation',
      'home.programs.cta': 'View licenses',
      'home.programs.technical.title': 'Technical standards',
      'home.programs.technical.body': 'Unified grading, belt progression, and evaluation boards to preserve the integrity of Lohan Tao and Kajukembo practice.',
      'home.programs.coaching.title': 'Coaching pathways',
      'home.programs.coaching.body': 'Certified instructor tracks with continual professional development and annual license validation.',
      'home.programs.governance.title': 'Event governance',
      'home.programs.governance.body': 'Transparent rulesets, referee briefings, and national calendars to guarantee safe, fair competitions.',
      'home.programs.bridges.title': 'International bridges',
      'home.programs.bridges.body': 'Partnerships with academies worldwide to exchange knowledge, host seminars, and showcase Moroccan talent.',
      'home.excellence.badge': 'Excellence',
      'home.excellence.title': 'Safeguarding discipline heritage',
      'home.excellence.body': 'We protect the philosophical roots of Shaolin Lohan and Kajukembo while supporting modern training methods, inclusive participation, and equal opportunities for youth and women.',
      'home.excellence.ethics.title': 'Ethics:',
      'home.excellence.ethics.body': 'Anti-doping, athlete welfare, and integrity protocols.',
      'home.excellence.education.title': 'Education:',
      'home.excellence.education.body': 'Instructor seminars, referee clinics, and safety refreshers.',
      'home.excellence.community.title': 'Community:',
      'home.excellence.community.body': 'Social programs and open doors for local associations.',
      'home.governance.badge': 'Governance',
      'home.governance.title': 'Transparent leadership',
      'home.governance.body': 'Clear communication with clubs, detailed circulars for licenses, and yearly reports on competitions and training camps.',
      'home.governance.annual.title': 'Annual plan',
      'home.governance.annual.body': 'National championships, referee refreshers, and international seminars.',
      'home.governance.quarterly.title': 'Quarterly audits',
      'home.governance.quarterly.body': 'License validation, club compliance, and safety reviews.',
      'home.governance.monthly.title': 'Monthly briefings',
      'home.governance.monthly.body': 'Updates to coaches, clubs, and regional delegates.'
    },
    fr: {
      'home.programs.badge': 'Nos missions',
      'home.programs.title': 'Programmes fédéraux',
      'home.programs.cta': 'Voir les licences',
      'home.programs.technical.title': 'Standards techniques',
      'home.programs.technical.body': 'Grades unifiés, progression des ceintures et jurys d’évaluation pour préserver l’intégrité du Lohan Tao et du Kajukembo.',
      'home.programs.coaching.title': 'Parcours d’encadrement',
      'home.programs.coaching.body': 'Parcours d’instructeurs certifiés, développement professionnel continu et validation annuelle.',
      'home.programs.governance.title': 'Gouvernance des événements',
      'home.programs.governance.body': 'Règlements transparents, briefings arbitres et calendriers nationaux pour des compétitions sûres et équitables.',
      'home.programs.bridges.title': 'Passerelles internationales',
      'home.programs.bridges.body': 'Partenariats avec des académies mondiales pour échanger et valoriser les talents marocains.',
      'home.excellence.badge': 'Excellence',
      'home.excellence.title': 'Préserver l’héritage disciplinaire',
      'home.excellence.body': 'Nous protégeons les racines du Shaolin Lohan et du Kajukembo en soutenant des méthodes modernes, inclusives et équitables.',
      'home.excellence.ethics.title': 'Éthique :',
      'home.excellence.ethics.body': 'Lutte antidopage, bien-être des athlètes, protocoles d’intégrité.',
      'home.excellence.education.title': 'Formation :',
      'home.excellence.education.body': 'Stages d’instructeurs, cliniques d’arbitrage et recyclages sécurité.',
      'home.excellence.community.title': 'Communauté :',
      'home.excellence.community.body': 'Actions sociales et ouverture aux associations locales.',
      'home.governance.badge': 'Gouvernance',
      'home.governance.title': 'Leadership transparent',
      'home.governance.body': 'Communication claire avec les clubs, circulaires détaillées et rapports annuels.',
      'home.governance.annual.title': 'Plan annuel',
      'home.governance.annual.body': 'Championnats nationaux, recyclages arbitres et stages internationaux.',
      'home.governance.quarterly.title': 'Audits trimestriels',
      'home.governance.quarterly.body': 'Validation des licences, conformité des clubs et revues sécurité.',
      'home.governance.monthly.title': 'Briefings mensuels',
      'home.governance.monthly.body': 'Mises à jour aux coachs, clubs et délégués régionaux.'
    },
    es: {
      'home.programs.badge': 'Qué hacemos',
      'home.programs.title': 'Programas de la federación',
      'home.programs.cta': 'Ver licencias',
      'home.programs.technical.title': 'Estándares técnicos',
      'home.programs.technical.body': 'Graduaciones unificadas, progresión de cinturones y paneles de evaluación para preservar Lohan Tao y Kajukembo.',
      'home.programs.coaching.title': 'Rutas de entrenadores',
      'home.programs.coaching.body': 'Itinerarios certificados con desarrollo profesional continuo y validación anual.',
      'home.programs.governance.title': 'Gobernanza de eventos',
      'home.programs.governance.body': 'Reglamentos transparentes, charlas de árbitros y calendarios nacionales para competiciones seguras y justas.',
      'home.programs.bridges.title': 'Puentes internacionales',
      'home.programs.bridges.body': 'Alianzas con academias globales para intercambiar conocimiento y mostrar talento marroquí.',
      'home.excellence.badge': 'Excelencia',
      'home.excellence.title': 'Proteger el patrimonio disciplinario',
      'home.excellence.body': 'Protegemos las raíces de Shaolin Lohan y Kajukembo apoyando métodos modernos, inclusión y equidad.',
      'home.excellence.ethics.title': 'Ética:',
      'home.excellence.ethics.body': 'Antidopaje, bienestar del atleta y protocolos de integridad.',
      'home.excellence.education.title': 'Formación:',
      'home.excellence.education.body': 'Seminarios de instructores, clínicas de arbitraje y reciclajes de seguridad.',
      'home.excellence.community.title': 'Comunidad:',
      'home.excellence.community.body': 'Programas sociales y puertas abiertas a asociaciones locales.',
      'home.governance.badge': 'Gobernanza',
      'home.governance.title': 'Liderazgo transparente',
      'home.governance.body': 'Comunicación clara con clubes, circulares detalladas y reportes anuales.',
      'home.governance.annual.title': 'Plan anual',
      'home.governance.annual.body': 'Campeonatos nacionales, reciclajes de árbitros y seminarios internacionales.',
      'home.governance.quarterly.title': 'Auditorías trimestrales',
      'home.governance.quarterly.body': 'Validación de licencias, cumplimiento de clubes y revisiones de seguridad.',
      'home.governance.monthly.title': 'Informes mensuales',
      'home.governance.monthly.body': 'Actualizaciones para entrenadores, clubes y delegados regionales.'
    },
    ar: {
      'home.programs.badge': 'ماذا نفعل',
      'home.programs.title': 'برامج تحت إشراف الجامعة',
      'home.programs.cta': 'عرض الرخص',
      'home.programs.technical.title': 'المعايير التقنية',
      'home.programs.technical.body': 'تنقيط موحد، تقدم الأحزمة، ولجان تقييم للحفاظ على سلامة ممارسة لوهن تاو وكاجوكيمبو.',
      'home.programs.coaching.title': 'مسارات التأطير',
      'home.programs.coaching.body': 'مسارات مدربين معتمدين بتكوين مستمر وتجديد سنوي للرخص.',
      'home.programs.governance.title': 'حكامة البطولات',
      'home.programs.governance.body': 'قوانين شفافة، إحاطات للحكام، وتقويم وطني لضمان نزالات آمنة وعادلة.',
      'home.programs.bridges.title': 'جسور دولية',
      'home.programs.bridges.body': 'شراكات مع أكاديميات عالمية لتبادل الخبرات وإبراز المواهب المغربية.',
      'home.excellence.badge': 'التميز',
      'home.excellence.title': 'حماية الإرث التأديبي',
      'home.excellence.body': 'نحمي الجذور الفلسفية للوهن تاو وكاجوكيمبو مع دعم أساليب تدريب حديثة ومشاركة شاملة وفرص متساوية للشباب والنساء.',
      'home.excellence.ethics.title': 'الأخلاقيات:',
      'home.excellence.ethics.body': 'مكافحة المنشطات، رعاية الرياضيين، وبروتوكولات النزاهة.',
      'home.excellence.education.title': 'التكوين:',
      'home.excellence.education.body': 'دورات للمدربين، عيادات للحكام، وتحديثات للسلامة.',
      'home.excellence.community.title': 'المجتمع:',
      'home.excellence.community.body': 'برامج اجتماعية وأبواب مفتوحة للجمعيات المحلية.',
      'home.governance.badge': 'الحكامة',
      'home.governance.title': 'قيادة شفافة',
      'home.governance.body': 'تواصل واضح مع الأندية، مذكرات تفصيلية للرخص، وتقارير سنوية عن المنافسات والمعسكرات.',
      'home.governance.annual.title': 'البرنامج السنوي',
      'home.governance.annual.body': 'بطولات وطنية، دورات تحديث للحكام، وندوات دولية.',
      'home.governance.quarterly.title': 'تدقيقات ربع سنوية',
      'home.governance.quarterly.body': 'تحيين الرخص، التزام الأندية، ومراجعات السلامة.',
      'home.governance.monthly.title': 'إحاطات شهرية',
      'home.governance.monthly.body': 'تحديثات للمدربين والأندية والمندوبين الجهويين.'
    }
  };
  Object.entries(extra).forEach(([lng, dict]) => {
    translations[lng] = { ...(translations[lng] || {}), ...dict };
  });
  const savedLang = localStorage.getItem('rmf-lang') || 'en';
  applyTranslations(savedLang);
  setActiveLang(savedLang);
})();
