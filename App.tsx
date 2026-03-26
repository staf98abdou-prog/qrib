import { useState, createContext, useContext, useRef, useEffect, type ReactNode } from 'react';
import { translations, type Lang, type Translations } from './i18n';

// ==================== CONTEXT ====================
interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LangContext = createContext<LangContextType>({
  lang: 'ar',
  setLang: () => {},
  t: translations.ar,
});

const useLang = () => useContext(LangContext);

// ==================== WHATSAPP HELPER ====================
const WHATSAPP_NUMBER = '212680147804';
const sendWhatsApp = (message: string) => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
};

// ==================== SCROLL ANIMATION HOOK ====================
function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

// ==================== ANIMATED SECTION WRAPPER ====================
function AnimatedSection({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ==================== HEADER ====================
function Header() {
  const { lang, setLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const langOptions: { code: Lang; label: string; flag: string }[] = [
    { code: 'ar', label: 'العربية', flag: '🇲🇦' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-navy/95 shadow-2xl backdrop-blur-md' : 'bg-navy'}`}>
      {/* Live Status Bar */}
      <div className="bg-brand-orange text-white text-sm py-1.5 overflow-hidden">
        <div className={`whitespace-nowrap ${t.dir === 'rtl' ? 'animate-marquee-rtl' : 'animate-marquee'}`}>
          <span className="inline-block px-8 font-medium">{t.liveStatus}</span>
          <span className="inline-block px-8 font-medium">{t.deliveryTime}</span>
          <span className="inline-block px-8 font-medium">{t.liveStatus}</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative">
            <span className="text-3xl animate-scooter inline-block">🛵</span>
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">
              <span className="text-brand-orange">Qrib</span>Mank
            </h1>
            <p className="text-[10px] md:text-xs text-brand-orange-light font-medium -mt-1">{t.brandSub}</p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#services" className="text-white/80 hover:text-brand-orange transition-colors text-sm font-medium">{t.navServices}</a>
          <a href="#souk" className="text-white/80 hover:text-brand-orange transition-colors text-sm font-medium">{t.navSouk}</a>
          <a href="#order" className="text-white/80 hover:text-brand-orange transition-colors text-sm font-medium">{t.navOrder}</a>
          <a href="#contact" className="text-white/80 hover:text-brand-orange transition-colors text-sm font-medium">{t.navContact}</a>
        </nav>

        {/* Language Switcher + Mobile Menu */}
        <div className="flex items-center gap-3">
          {/* Language Buttons */}
          <div className="flex items-center bg-navy-light rounded-full p-1 gap-1">
            {langOptions.map((opt) => (
              <button
                key={opt.code}
                onClick={() => setLang(opt.code)}
                className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                  lang === opt.code
                    ? 'bg-brand-orange text-white shadow-lg'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <span className="hidden sm:inline">{opt.flag} </span>
                <span className="text-[10px] sm:text-xs">{opt.code.toUpperCase()}</span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-2xl p-1"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-navy-light border-t border-white/10 animate-fade-in-up">
          <nav className="flex flex-col p-4 gap-3">
            <a href="#services" onClick={() => setMenuOpen(false)} className="text-white/80 hover:text-brand-orange transition-colors font-medium py-2">{t.navServices}</a>
            <a href="#souk" onClick={() => setMenuOpen(false)} className="text-white/80 hover:text-brand-orange transition-colors font-medium py-2">{t.navSouk}</a>
            <a href="#order" onClick={() => setMenuOpen(false)} className="text-white/80 hover:text-brand-orange transition-colors font-medium py-2">{t.navOrder}</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="text-white/80 hover:text-brand-orange transition-colors font-medium py-2">{t.navContact}</a>
          </nav>
        </div>
      )}
    </header>
  );
}

// ==================== HERO ====================
function HeroSection() {
  const { t } = useLang();

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-navy via-navy-light to-navy overflow-hidden pt-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 text-8xl animate-float" style={{ animationDelay: '0s' }}>🛵</div>
        <div className="absolute top-40 right-20 text-6xl animate-float" style={{ animationDelay: '1s' }}>📦</div>
        <div className="absolute bottom-40 left-1/4 text-7xl animate-float" style={{ animationDelay: '2s' }}>🏪</div>
        <div className="absolute bottom-20 right-1/3 text-5xl animate-float" style={{ animationDelay: '0.5s' }}>🥬</div>
        <div className="absolute top-1/3 left-1/2 text-6xl animate-float" style={{ animationDelay: '1.5s' }}>🍊</div>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center relative z-10">
        {/* Text */}
        <div className={`text-center md:${t.dir === 'rtl' ? 'text-right' : 'text-left'} space-y-6`}>
          <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange px-4 py-2 rounded-full text-sm font-bold animate-pulse-orange">
            <span className="animate-scooter inline-block">🛵</span>
            <span>{t.deliveryTime}</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            {t.heroTitle.split(' ').map((word, i) => (
              <span key={i}>
                {i === 0 ? <span className="text-brand-orange">{word}</span> : <span> {word}</span>}
              </span>
            ))}
          </h2>
          
          <p className="text-2xl md:text-3xl text-brand-orange font-bold">
            {t.heroSubtitle}
          </p>
          
          <p className="text-white/70 text-lg max-w-lg">
            {t.heroDesc}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#order"
              className="inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl shadow-brand-orange/30 animate-pulse-orange"
            >
              {t.orderNow}
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-brand-orange text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:bg-white/5"
            >
              {t.navServices}
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-4">
            {t.whyUsPoints.slice(0, 3).map((point, i) => (
              <span key={i} className="text-white/60 text-xs bg-white/5 px-3 py-1.5 rounded-full">
                {point}
              </span>
            ))}
          </div>
        </div>

        {/* Hero Image / Visual */}
        <div className="relative flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Background glow */}
            <div className="absolute inset-0 bg-brand-orange/20 rounded-full blur-3xl animate-pulse"></div>
            
            {/* Main circle */}
            <div className="relative w-full h-full rounded-full bg-gradient-to-br from-brand-orange to-brand-orange-dark flex items-center justify-center shadow-2xl overflow-hidden">
              <img 
                src="/images/delivery.png" 
                alt="QribMank Delivery"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    const fallback = document.createElement('span');
                    fallback.className = 'text-9xl';
                    fallback.textContent = '🛵';
                    parent.appendChild(fallback);
                  }
                }}
              />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-3 animate-float" style={{ animationDelay: '0.5s' }}>
              <span className="text-2xl">⚡</span>
              <p className="text-xs font-bold text-navy">20-30 min</p>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-3 animate-float" style={{ animationDelay: '1s' }}>
              <span className="text-2xl">🛡️</span>
              <p className="text-xs font-bold text-navy">100%</p>
            </div>
            <div className="absolute top-1/2 -right-8 bg-brand-orange text-white rounded-2xl shadow-xl p-3 animate-float" style={{ animationDelay: '1.5s' }}>
              <span className="text-2xl">🤍</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-brand-orange rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}

// ==================== DIALYSIS SECTION ====================
function DialysisSection() {
  const { t } = useLang();

  const handleDialysisOrder = () => {
    const message = `🤍 *طلب خدمة الدياليز - QribMank*\n\nالسلام عليكم، بغيت نستافد من خدمة التوصيل المجانية لمرضى الدياليز.\n\nشكراً`;
    sendWhatsApp(message);
  };

  return (
    <section className="py-12 px-4">
      <AnimatedSection>
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy via-navy-light to-navy p-1">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-orange via-pink-500 to-brand-orange opacity-30 animate-pulse"></div>
            <div className="relative bg-navy rounded-[22px] p-8 md:p-12 text-center space-y-6">
              {/* Decorative hearts */}
              <div className="absolute top-4 right-8 text-2xl opacity-20 animate-float">🤍</div>
              <div className="absolute bottom-4 left-8 text-2xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>🤍</div>
              <div className="absolute top-1/2 right-4 text-xl opacity-10 animate-float" style={{ animationDelay: '2s' }}>🤍</div>
              
              <div className="inline-flex items-center gap-2 bg-white/10 text-white px-6 py-2 rounded-full">
                <span className="text-2xl">🏥</span>
                <span className="font-bold text-lg">{t.dialysisTitle}</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-black text-white leading-relaxed">
                {t.dialysisText}
              </h3>

              <p className="text-white/70 text-lg md:text-xl">
                {t.dialysisSub}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <button
                  onClick={handleDialysisOrder}
                  className="inline-flex items-center justify-center gap-2 bg-white text-navy px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
                >
                  <span>🤍</span>
                  {t.dialysisBtn}
                </button>
                <div className="inline-flex items-center justify-center gap-2 text-brand-orange font-bold text-lg">
                  <span className="text-2xl">📞</span>
                  <span dir="ltr">0680 14 78 04</span>
                </div>
              </div>

              <p className="text-white/40 text-sm">
                {t.freeDelivery}
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

// ==================== SOUK MODE ====================
function SoukMode() {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState<'veg' | 'fruit' | 'meat'>('veg');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const isThursday = new Date().getDay() === 4;

  const toggleItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const addToOrder = () => {
    if (selectedItems.length === 0) return;
    const itemsList = selectedItems.map((item) => `- ${item}`).join('\n');
    const message = `🏪 *طلب من السوق - QribMank*\n\n📝 المنتجات المطلوبة:\n${itemsList}\n\n📍 العنوان: \n📞 الهاتف: `;
    sendWhatsApp(message);
  };

  const tabs = [
    { key: 'veg' as const, label: t.soukVeg, items: t.soukItems.veg },
    { key: 'fruit' as const, label: t.soukFruit, items: t.soukItems.fruit },
    { key: 'meat' as const, label: t.soukMeat, items: t.soukItems.meat },
  ];

  return (
    <section id="souk" className="py-16 px-4 bg-gradient-to-b from-white to-green-50">
      <AnimatedSection>
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            {isThursday && (
              <div className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-2 rounded-full text-lg font-bold animate-pulse">
                {t.soukActive}
              </div>
            )}
            <h2 className="text-3xl md:text-5xl font-black text-navy">{t.soukTitle}</h2>
            <p className="text-navy/60 text-lg max-w-2xl mx-auto">{t.soukDesc}</p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-2 md:gap-4">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 md:px-8 py-3 rounded-2xl font-bold text-sm md:text-base transition-all duration-300 ${
                  activeTab === tab.key
                    ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/30 scale-105'
                    : 'bg-white text-navy border-2 border-navy/10 hover:border-brand-orange'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {tabs.find((tab) => tab.key === activeTab)?.items.map((item, i) => (
              <button
                key={item}
                onClick={() => toggleItem(item)}
                className={`souk-item p-4 rounded-2xl text-center font-bold text-sm md:text-base border-2 transition-all duration-300 ${
                  selectedItems.includes(item)
                    ? 'bg-brand-orange text-white border-brand-orange shadow-lg shadow-brand-orange/20 scale-105'
                    : 'bg-white text-navy border-navy/10 hover:border-brand-orange'
                }`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <span className="text-2xl block mb-1">
                  {activeTab === 'veg' ? '🥬' : activeTab === 'fruit' ? '🍊' : '🥩'}
                </span>
                {item}
                {selectedItems.includes(item) && <span className="block text-xs mt-1">✓</span>}
              </button>
            ))}
          </div>

          {/* Selected count + Add button */}
          {selectedItems.length > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
              <span className="bg-navy text-white px-6 py-2 rounded-full font-bold">
                {selectedItems.length} {t.itemsSelected}
              </span>
              <button
                onClick={addToOrder}
                className="bg-brand-orange hover:bg-brand-orange-dark text-white px-8 py-3 rounded-2xl font-bold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                {t.addSelected}
              </button>
            </div>
          )}
        </div>
      </AnimatedSection>
    </section>
  );
}

// ==================== BIM DEALS ====================
function BimDeals() {
  const { t } = useLang();
  const isFriday = new Date().getDay() === 5;
  const isThursday = new Date().getDay() === 4;

  const handleBimOrder = () => {
    const message = `🏷️ *طلب تقضية من بيم - QribMank*\n\n📝 لستة المشتريات:\n\n📍 العنوان:\n📞 الهاتف:`;
    sendWhatsApp(message);
  };

  const handleSchedule = () => {
    const message = `📅 *جدولة طلب من بيم ليوم الخميس - QribMank*\n\n📝 لستة المشتريات:\n\n📍 العنوان:\n📞 الهاتف:\n⏰ وقت التوصيل المرغوب:`;
    sendWhatsApp(message);
  };

  const bimEmojis = ['🛒', '🧹', '💄', '🏠', '👕', '📱'];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-green-50 to-white">
      <AnimatedSection>
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            {isFriday && (
              <div className="inline-flex items-center gap-2 bg-red-500 text-white px-6 py-2 rounded-full text-lg font-bold animate-pulse">
                {t.bimFriday}
              </div>
            )}
            <h2 className="text-3xl md:text-5xl font-black text-navy">{t.bimTitle}</h2>
            <p className="text-navy/60 text-lg">{t.bimSubtitle}</p>
          </div>

          {/* BIM Categories */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {t.bimItems.map((item, i) => (
              <div
                key={item}
                className="service-card bg-white rounded-2xl p-6 text-center border-2 border-navy/5 cursor-pointer hover:border-brand-orange"
              >
                <span className="text-4xl block mb-3">{bimEmojis[i]}</span>
                <p className="font-bold text-navy text-sm">{item}</p>
              </div>
            ))}
          </div>

          {/* BIM Thursday Reminder */}
          {(isThursday || true) && (
            <div className="bg-gradient-to-r from-brand-orange to-brand-orange-dark rounded-2xl p-6 md:p-8 text-white text-center space-y-4">
              <p className="text-xl md:text-2xl font-bold">{t.bimReminder}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleBimOrder}
                  className="bg-white text-brand-orange px-8 py-3 rounded-2xl font-bold transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  {t.orderNow}
                </button>
                <button
                  onClick={handleSchedule}
                  className="bg-white/20 text-white border-2 border-white/30 px-8 py-3 rounded-2xl font-bold transition-all duration-300 hover:bg-white/30"
                >
                  {t.bimSchedule}
                </button>
              </div>
            </div>
          )}
        </div>
      </AnimatedSection>
    </section>
  );
}

// ==================== NEGOTIATION SECTION ====================
function NegotiationSection() {
  const { t } = useLang();

  return (
    <section className="py-16 px-4 bg-navy text-white">
      <AnimatedSection>
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black">{t.negoTitle}</h2>
            <p className="text-white/70 text-lg max-w-3xl mx-auto">{t.negoText}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Points */}
            <div className="space-y-4">
              {t.negoPoints.map((point, i) => (
                <AnimatedSection key={i} delay={i * 150}>
                  <div className="flex items-start gap-4 bg-white/5 rounded-2xl p-5 border border-white/10 hover:border-brand-orange/50 transition-all duration-300">
                    <span className="text-2xl flex-shrink-0">
                      {['💰', '🥇', '📋', '🧾'][i]}
                    </span>
                    <p className="text-white/90 font-medium text-lg">{point}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {/* Slogan & Trust */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-brand-orange to-brand-orange-dark rounded-3xl p-8 text-center space-y-4 shadow-2xl">
                <span className="text-6xl block">🏆</span>
                <h3 className="text-2xl md:text-3xl font-black">{t.negoSlogan}</h3>
              </div>
              
              <div className="bg-white/10 rounded-3xl p-8 text-center space-y-4 border border-white/20">
                <span className="text-5xl block">🛡️</span>
                <p className="text-lg font-bold text-brand-orange">{t.trustBadge}</p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

// ==================== NEIGHBORHOOD SERVICES ====================
function NeighborhoodServices() {
  const { t } = useLang();

  const services = [
    { emoji: '🥩', name: t.butcher, key: t.butcherService, color: 'from-red-500 to-red-600' },
    { emoji: '🍞', name: t.bakery, key: t.bakeryService, color: 'from-amber-500 to-amber-600' },
    { emoji: '🐟', name: t.fish, key: t.fishService, color: 'from-blue-500 to-blue-600' },
    { emoji: '👔', name: t.laundry, key: t.laundryService, color: 'from-purple-500 to-purple-600' },
    { emoji: '💊', name: t.pharmacy, key: t.pharmacyService, color: 'from-green-500 to-green-600' },
    { emoji: '🛒', name: t.grocery, key: t.groceryService, color: 'from-teal-500 to-teal-600' },
  ];

  const handleServiceOrder = (serviceName: string) => {
    const message = `📦 *طلب ${serviceName} - QribMank*\n\n📝 الطلب:\n\n📍 العنوان:\n📞 الهاتف:`;
    sendWhatsApp(message);
  };

  return (
    <section id="services" className="py-16 px-4 bg-gradient-to-b from-white to-navy-50">
      <AnimatedSection>
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-navy">{t.servicesTitle}</h2>
            <p className="text-navy/60 text-lg">{t.servicesSubtitle}</p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={service.name} delay={i * 100}>
                <button
                  onClick={() => handleServiceOrder(service.name)}
                  className="service-card w-full bg-white rounded-3xl p-6 md:p-8 text-center space-y-3 border-2 border-navy/5 hover:border-brand-orange group"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${service.color} text-3xl md:text-4xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {service.emoji}
                  </div>
                  <h3 className="font-bold text-navy text-lg md:text-xl">{service.name}</h3>
                </button>
              </AnimatedSection>
            ))}
          </div>

          {/* Gas Bottle Special */}
          <AnimatedSection delay={300}>
            <div className="bg-gradient-to-r from-navy to-navy-light rounded-3xl p-8 md:p-10 text-white">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="text-center md:text-start flex-1 space-y-3">
                  <div className="flex items-center gap-3 justify-center md:justify-start">
                    <span className="text-5xl animate-float">🔥</span>
                    <h3 className="text-2xl md:text-3xl font-black">{t.gasBottle}</h3>
                  </div>
                  <p className="text-white/70 text-lg">{t.gasDesc}</p>
                </div>
                <button
                  onClick={() => {
                    const message = `🔥 *طلب توصيل بوطة - QribMank*\n\n📍 العنوان:\n📞 الهاتف:\n\n⚠️ توصيل وتركيب بسلامة`;
                    sendWhatsApp(message);
                  }}
                  className="bg-brand-orange hover:bg-brand-orange-dark text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl animate-pulse-orange flex-shrink-0"
                >
                  {t.orderNow}
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </AnimatedSection>
    </section>
  );
}

// ==================== ORDER FORM ====================
function OrderForm() {
  const { t } = useLang();
  const [serviceType, setServiceType] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [orderList, setOrderList] = useState('');

  const serviceOptions = [
    { value: 'souk', label: t.soukService },
    { value: 'bim', label: t.bimService },
    { value: 'butcher', label: t.butcherService },
    { value: 'bakery', label: t.bakeryService },
    { value: 'fish', label: t.fishService },
    { value: 'laundry', label: t.laundryService },
    { value: 'gas', label: t.gasService },
    { value: 'pharmacy', label: t.pharmacyService },
    { value: 'grocery', label: t.groceryService },
    { value: 'dialysis', label: t.dialysisService },
    { value: 'other', label: t.otherService },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedService = serviceOptions.find((s) => s.value === serviceType)?.label || serviceType;
    
    const message = [
      `🛵 *QribMank - طلب جديد*`,
      ``,
      `📋 *الخدمة:* ${selectedService}`,
      `📍 *العنوان:* ${address}`,
      `📞 *الهاتف:* ${phone}`,
      ``,
      `📝 *الطلب:*`,
      orderList,
      ``,
      `---`,
      `تم الإرسال من موقع QribMank`
    ].join('\n');

    sendWhatsApp(message);
  };

  return (
    <section id="order" className="py-16 px-4 bg-gradient-to-b from-navy-50 to-white">
      <AnimatedSection>
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-navy">{t.orderTitle}</h2>
            <p className="text-navy/60 text-lg">{t.orderSubtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl shadow-navy/10 p-6 md:p-10 space-y-6 border border-navy/5">
            {/* Service Type */}
            <div className="space-y-2">
              <label className="block font-bold text-navy text-lg">{t.serviceType}</label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                required
                className="w-full px-5 py-4 rounded-2xl border-2 border-navy/10 focus:border-brand-orange focus:outline-none transition-colors text-navy bg-gray-50 font-medium text-lg appearance-none cursor-pointer"
              >
                <option value="">{t.selectService}</option>
                {serviceOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <label className="block font-bold text-navy text-lg">{t.address}</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                placeholder={t.addressPlaceholder}
                className="w-full px-5 py-4 rounded-2xl border-2 border-navy/10 focus:border-brand-orange focus:outline-none transition-colors text-navy bg-gray-50 font-medium text-lg"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="block font-bold text-navy text-lg">{t.phone}</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder={t.phonePlaceholder}
                dir="ltr"
                className="w-full px-5 py-4 rounded-2xl border-2 border-navy/10 focus:border-brand-orange focus:outline-none transition-colors text-navy bg-gray-50 font-medium text-lg"
              />
            </div>

            {/* Order List */}
            <div className="space-y-2">
              <label className="block font-bold text-navy text-lg">{t.orderList}</label>
              <textarea
                value={orderList}
                onChange={(e) => setOrderList(e.target.value)}
                required
                placeholder={t.orderListPlaceholder}
                rows={5}
                className="w-full px-5 py-4 rounded-2xl border-2 border-navy/10 focus:border-brand-orange focus:outline-none transition-colors text-navy bg-gray-50 font-medium text-lg resize-none"
              />
            </div>

            {/* Dialysis note */}
            {serviceType === 'dialysis' && (
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4 text-center">
                <p className="text-green-700 font-bold text-lg">{t.freeDelivery}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white py-5 rounded-2xl font-bold text-xl transition-all duration-300 hover:scale-[1.02] shadow-xl shadow-green-500/30 flex items-center justify-center gap-3"
            >
              <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {t.sendWhatsapp}
            </button>

            {/* Delivery time note */}
            <p className="text-center text-navy/50 font-medium">{t.deliveryTime}</p>
          </form>
        </div>
      </AnimatedSection>
    </section>
  );
}

// ==================== EMERGENCY SECTION ====================
function EmergencySection() {
  const { t } = useLang();

  const handleEmergencyWhatsApp = () => {
    const message = `🚨 *سخرة مستعجلة - QribMank*\n\nالسلام عليكم، عندي طلب مستعجل:\n\n📝 الطلب:\n📍 العنوان:\n📞 الهاتف:`;
    sendWhatsApp(message);
  };

  const handleCall = () => {
    window.open('tel:+212680147804', '_self');
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-red-50">
      <AnimatedSection>
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl p-8 md:p-12 text-white text-center space-y-6 shadow-2xl shadow-red-500/30 relative overflow-hidden">
            {/* Background pulse */}
            <div className="absolute inset-0 bg-red-400 opacity-20 animate-pulse rounded-3xl"></div>
            
            <div className="relative z-10 space-y-6">
              <span className="text-6xl block">🚨</span>
              <h2 className="text-3xl md:text-4xl font-black">{t.emergencyTitle}</h2>
              <p className="text-white/80 text-lg md:text-xl">{t.emergencyDesc}</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <button
                  onClick={handleCall}
                  className="bg-white text-red-600 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl animate-pulse-red flex items-center justify-center gap-2"
                >
                  {t.emergencyBtn}
                </button>
                <button
                  onClick={handleEmergencyWhatsApp}
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl flex items-center justify-center gap-2"
                >
                  {t.emergencyCall}
                </button>
              </div>

              <p className="text-white/60 text-sm" dir="ltr">📞 0680 14 78 04</p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

// ==================== WHY US SECTION ====================
function WhyUsSection() {
  const { t } = useLang();

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-red-50 to-white">
      <AnimatedSection>
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-black text-navy">{t.whyUs}</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.whyUsPoints.map((point, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="bg-white rounded-2xl p-6 text-center border-2 border-navy/5 hover:border-brand-orange transition-all duration-300 service-card h-full">
                  <span className="text-4xl block mb-3">
                    {['⚡', '💰', '🛡️', '🤍', '📞'][i]}
                  </span>
                  <p className="font-bold text-navy text-sm">{point.replace(/^[^\s]+ /, '')}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

// ==================== FOOTER ====================
function Footer() {
  const { t } = useLang();

  return (
    <footer id="contact" className="bg-navy text-white py-12 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4 text-center md:text-start">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <span className="text-3xl animate-scooter inline-block">🛵</span>
              <div>
                <h3 className="text-2xl font-black">
                  <span className="text-brand-orange">Qrib</span>Mank
                </h3>
                <p className="text-brand-orange-light text-sm">{t.brandSub}</p>
              </div>
            </div>
            <p className="text-white/60">{t.footerSub}</p>
          </div>

          {/* Contact */}
          <div className="space-y-4 text-center">
            <h4 className="font-bold text-lg text-brand-orange">{t.navContact}</h4>
            <div className="space-y-2">
              <p className="text-white/80" dir="ltr">📞 0680 14 78 04</p>
              <p className="text-white/80">📍 الزمامرة - Zemamra</p>
              <p className="text-white/80">🕐 7/7 - 8h → 22h</p>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4 text-center md:text-end">
            <h4 className="font-bold text-lg text-brand-orange">{t.navServices}</h4>
            <div className="space-y-2">
              <a href="#services" className="block text-white/80 hover:text-brand-orange transition-colors">{t.servicesTitle}</a>
              <a href="#souk" className="block text-white/80 hover:text-brand-orange transition-colors">{t.soukTitle}</a>
              <a href="#order" className="block text-white/80 hover:text-brand-orange transition-colors">{t.orderTitle}</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center space-y-2">
          <p className="text-white/60 text-sm">{t.footerRights}</p>
          <p className="text-white/40 text-xs">{t.footerText}</p>
        </div>
      </div>
    </footer>
  );
}

// ==================== FLOATING WHATSAPP ====================
function FloatingWhatsApp() {
  const { t } = useLang();

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 transition-all duration-300 hover:scale-110 animate-pulse-orange group"
      title={t.sendWhatsapp}
    >
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      {/* Tooltip */}
      <span className="absolute -top-10 right-0 bg-navy text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
        {t.sendWhatsapp}
      </span>
    </a>
  );
}

// ==================== FLOATING EMERGENCY ====================
function FloatingEmergency() {
  const { t } = useLang();

  return (
    <a
      href="tel:+212680147804"
      className="fixed bottom-6 left-6 z-50 bg-red-500 hover:bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl shadow-red-500/40 transition-all duration-300 hover:scale-110 animate-pulse-red group"
      title={t.emergencyBtn}
    >
      <span className="text-2xl">🚨</span>
      <span className="absolute -top-10 left-0 bg-navy text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
        {t.emergencyTitle}
      </span>
    </a>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      <div dir={t.dir} className={`min-h-screen bg-white ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`} style={{ fontFamily: "'Tajawal', 'Cairo', sans-serif" }}>
        <Header />
        <HeroSection />
        <DialysisSection />
        <SoukMode />
        <BimDeals />
        <NegotiationSection />
        <NeighborhoodServices />
        <OrderForm />
        <EmergencySection />
        <WhyUsSection />
        <Footer />
        <FloatingWhatsApp />
        <FloatingEmergency />
      </div>
    </LangContext.Provider>
  );
}
