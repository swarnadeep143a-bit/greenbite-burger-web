import React, { useMemo, useState } from 'react';
import {
  Search,
  ShoppingBag,
  Heart,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Play,
  Send,
  Utensils,
  Truck,
  PackageCheck,
  Quote,
  Star,
  X,
  Plus,
  Minus,
  Menu,
  Check,
  Sparkles,
  Flame,
} from 'lucide-react';
import heroBurgers from './assets/hero-burgers.png';
import promoCombo from './assets/promo-combo.png';
import InteractiveChefCharacter from './components/InteractiveChefCharacter';
import CafeBackgroundLayer from './components/CafeBackgroundLayer';
import {
  BrandBurgerIcon,
  StarburstBadge,
  HeroDoodleLoop,
  PromoDoodleLoop,
  DoodleTriangles,
  SteamSquiggles,
  NotchedProductCardBg,
  SectionHeading,
} from './components/FigmaDecorations';
import { HOT_ITEMS, HOW_IT_WORKS_STEPS, TESTIMONIALS } from './data/menuData';

function RatingStars({ rating = 4.5, size = 18 }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((idx) => {
        const isFull = rating >= idx;
        const isHalf = !isFull && rating >= idx - 0.5;
        return (
          <span key={idx} className="relative inline-flex">
            <Star
              size={size}
              className={
                isFull
                  ? 'fill-[#FF6B00] text-[#FF6B00]'
                  : 'fill-[#FFE0C2] text-[#FFE0C2]'
              }
            />
            {isHalf && (
              <span className="absolute inset-0 overflow-hidden w-1/2">
                <Star size={size} className="fill-[#FF6B00] text-[#FF6B00]" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

const MARQUEE_ITEMS = [
  '100% Plant-Crafted Patties',
  'Local Organic Harvest',
  'Zero-Plastic Packaging',
  'Smoky Truffle Melt',
  'Char-Grilled To Order',
  'House Fermented Sauces',
];

export default function App() {
  const [favorites, setFavorites] = useState(() => new Set(['smoky-truffle-melt']));
  const [cart, setCart] = useState([{ ...HOT_ITEMS[0], qty: 1 }]);
  const [hotStartIndex, setHotStartIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [email, setEmail] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        showToast('Saved to favorites');
      }
      return next;
    });
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    showToast(`Added ${item.name} to bag`);
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalCartAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const visibleHotItems = useMemo(() => {
    const items = [];
    for (let i = 0; i < 4; i++) {
      items.push(HOT_ITEMS[(hotStartIndex + i) % HOT_ITEMS.length]);
    }
    return items;
  }, [hotStartIndex]);

  const filteredSearchItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return HOT_ITEMS;
    return HOT_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const prevTestimonial =
    TESTIMONIALS[(testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length];
  const currentTestimonial = TESTIMONIALS[testimonialIndex];
  const nextTestimonial = TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length];

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Portfolio link copied to clipboard!');
    } catch {
      showToast('Ready to share GreenBite!');
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast('Please enter your email address');
      return;
    }
    showToast(`Subscribed ${email.trim()} for fresh drops!`);
    setEmail('');
  };

  return (
    <div id="home" className="relative min-h-screen overflow-x-clip">
      {/* Interactive Textured Cafe Background Layer */}
      <CafeBackgroundLayer />

      {/* ============================================================
          HERO BACKGROUND ORGANIC WAVE BLOB (top-right)
         ============================================================ */}
      <div className="hidden lg:block absolute top-0 right-0 w-[55%] h-[890px] pointer-events-none z-0 overflow-hidden">
        <svg
          viewBox="0 0 920 920"
          preserveAspectRatio="none"
          className="w-full h-full"
          aria-hidden="true"
        >
          <path
            d="M110,0 H920 V855 C830,875 745,868 625,840 C515,814 395,862 295,812 C185,758 175,620 115,495 C68,395 45,270 72,155 C88,88 95,40 110,0 Z"
            fill="#FF6B00"
          />
          <path
            d="M190,645 C320,765 540,785 785,705"
            fill="none"
            stroke="rgba(255,249,242,0.28)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* ============================================================
          HEADER / FLOATING CAFE ISLAND NAVBAR
         ============================================================ */}
      <header className="relative z-30 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7 pb-4 flex items-center justify-between gap-4">
        {/* Left Brand Mark — clean organic emblem + playful Fraunces dual-tone wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1408] rounded-full pr-2"
        >
          <BrandBurgerIcon className="w-10 h-10 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-rotate-6 group-hover:scale-105" />
          <span className="font-display text-[27px] sm:text-[30px] font-black tracking-[-0.03em] leading-none text-[#2B1408]">
            Green<span className="italic text-[#E04F00]">Bite</span>
          </span>
        </a>

        {/* Center Floating Cafe Island Pill (Zero split contrast!) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1.5 bg-[#FFF9F2]/95 backdrop-blur-md border border-[#2B1408]/12 shadow-[0_10px_28px_rgba(92,34,6,0.12)] rounded-full px-2.5 py-1.5"
        >
          {[
            ['Home', '#home', true],
            ['Menu', '#hot-items', false],
            ['Outlets', '#who-we-are', false],
            ['Order', '#promo', false],
          ].map(([label, href, isPrimary]) => (
            <a
              key={label}
              href={href}
              className={`px-5 py-2 rounded-full text-[15px] font-bold transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                isPrimary
                  ? 'bg-[#FF6B00] text-[#FFF9F2] shadow-xs hover:bg-[#E85E00]'
                  : 'text-[#2B1408] hover:bg-[#FFEBD6] hover:text-[#C94700]'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Right Tactile Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search menu"
            className="w-11 h-11 rounded-full bg-[#FFF9F2] text-[#2B1408] border border-[#2B1408]/12 shadow-[0_4px_0_rgba(43,20,8,0.14)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1408]"
          >
            <Search size={19} strokeWidth={2.2} />
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping bag"
            className="relative w-11 h-11 rounded-full bg-[#FFF9F2] text-[#2B1408] border border-[#2B1408]/12 shadow-[0_4px_0_rgba(43,20,8,0.14)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1408]"
          >
            <ShoppingBag size={19} strokeWidth={2.2} />
            {totalCartCount > 0 && (
              <span className="tabular-nums absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 rounded-full bg-[#FF6B00] border-2 border-[#FFF9F2] text-white text-[11px] font-extrabold flex items-center justify-center shadow">
                {totalCartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="w-11 h-11 rounded-full bg-[#2B1408] text-[#FFF9F2] shadow-[0_4px_0_#A84308] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
          >
            <Menu size={20} strokeWidth={2.4} />
          </button>
        </div>
      </header>

      {/* ============================================================
          HERO SECTION
         ============================================================ */}
      <section className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-12 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* Left Column: Rating Card, Playful Display Headline, Tactile Buttons */}
          <div className="lg:col-span-6 relative z-20 pt-2 sm:pt-4">
            {/* Double-Bezel Tilted Cafe Rating Card */}
            <div className="relative inline-block mb-8 sm:mb-10">
              <div
                className="absolute inset-0 rounded-[24px] bg-[#FF6B00]/22 translate-x-2.5 translate-y-2 rotate-[4deg]"
                aria-hidden="true"
              />
              <div className="relative bg-[#FFF9F2] border-2 border-[#2B1408]/12 rounded-[24px] px-5 py-3.5 shadow-[0_14px_30px_rgba(110,45,8,0.14)] flex flex-col gap-1 min-w-[250px]">
                <div className="flex items-center gap-3">
                  <RatingStars rating={4.5} size={17} />
                  <span className="h-4 w-[1.5px] bg-[#2B1408]/20" />
                  <span className="tabular-nums font-display text-[20px] font-black text-[#2B1408]">
                    4.8
                  </span>
                </div>
                <p className="text-[13.5px] font-bold text-[#C94700] tracking-tight">
                  6.2k+ Happy Cafe Regulars
                </p>
              </div>
            </div>

            {/* Playful Eyebrow Pill */}
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF9F2]/90 border border-[#2B1408]/12 px-4 py-1.5 text-[13px] sm:text-[14px] font-bold text-[#C94700] shadow-xs">
                <Sparkles size={15} className="text-[#FF6B00]" />
                Crispy, Crunchy, Veggie Deliciousness!
              </span>
            </div>

            {/* Expressive Playful Cafe Display Headline */}
            <h1 className="font-display text-[46px] sm:text-[64px] xl:text-[76px] font-black text-[#2B1408] leading-[1.03] tracking-[-0.03em] mb-5">
              Burgers That
              <br />
              Love the{' '}
              <span className="relative inline-block text-[#E04F00] italic">
                Earth!
                <svg
                  viewBox="0 0 220 20"
                  className="absolute -bottom-2 left-0 w-full h-3.5 text-[#FF6B00]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 13 C48 4, 145 4, 214 12"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-[16px] sm:text-[18px] text-[#63351C] font-medium max-w-[490px] leading-[1.6] mb-8 sm:mb-10">
              Hand-smashed plant patties, warm toasted sesame brioche, and bright garden
              sauces grilled fresh every day.
            </p>

            {/* Tactile Button-in-Button Cafe CTAs */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#hot-items"
                className="group inline-flex items-center gap-4 bg-[#2B1408] text-[#FFF9F2] font-bold text-[16px] sm:text-[17px] pl-7 pr-2.5 py-2.5 rounded-full shadow-[0_6px_0_#C95200] hover:-translate-y-0.5 hover:shadow-[0_8px_0_#C95200] active:translate-y-[3px] active:shadow-[0_2px_0_#C95200] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
              >
                <span>Explore Menu</span>
                <span className="w-10 h-10 rounded-full bg-[#FF6B00] text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <ArrowUpRight size={19} strokeWidth={2.5} />
                </span>
              </a>

              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="group inline-flex items-center gap-3.5 bg-[#FFF9F2] text-[#2B1408] border border-[#2B1408]/12 font-bold text-[16px] sm:text-[17px] pl-2.5 pr-6 py-2.5 rounded-full shadow-[0_5px_0_rgba(43,20,8,0.14)] hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-none transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1408]"
              >
                <span className="w-10 h-10 rounded-full bg-[#FFE4C7] text-[#E55000] flex items-center justify-center group-hover:bg-[#FF6B00] group-hover:text-white transition-colors">
                  <Play size={16} className="fill-current ml-0.5" />
                </span>
                <span>Kitchen Story</span>
              </button>
            </div>
          </div>

          {/* Right Column: Hero Burger Cutout + Starburst + Doodles */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div
              className="lg:hidden absolute inset-x-2 top-8 bottom-0 rounded-[36px] bg-[#FF6B00] -z-0 shadow-[0_24px_48px_rgba(110,45,8,0.24)] border-2 border-[#2B1408]/10"
              aria-hidden="true"
            />
            <HeroDoodleLoop className="hidden sm:block absolute -left-24 top-4 w-[180px] lg:w-[210px] pointer-events-none" />

            <div className="relative w-full max-w-[660px] pt-6 sm:pt-10">
              <StarburstBadge
                label="40%"
                sublabel="OFF"
                className="w-[125px] h-[125px] sm:w-[158px] sm:h-[158px] absolute -top-4 left-2 sm:left-4 z-20 animate-float-gentle"
              />

              <DoodleTriangles className="w-12 sm:w-14 absolute -top-4 left-[22%] z-10" />
              <DoodleTriangles className="w-12 sm:w-14 absolute top-0 right-[8%] z-10 rotate-12" />

              <img
                src={heroBurgers}
                alt="GreenBite signature double plant-based burgers on a walnut serving board"
                className="relative z-10 w-full h-auto object-contain drop-shadow-[0_32px_40px_rgba(80,28,4,0.34)] select-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          PLAYFUL CAFE MARQUEE RIBBON
         ============================================================ */}
      <div className="relative z-10 bg-[#2B1408] text-[#FFE8D1] py-3.5 overflow-hidden border-y-2 border-[#FF6B00]/40 shadow-md">
        <div className="animate-marquee items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="font-display text-[15px] sm:text-[17px] font-bold tracking-wide">
                {text}
              </span>
              <Flame size={16} className="text-[#FF7A00] shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================
          HOT ITEMS SECTION
         ============================================================ */}
      <section
        id="hot-items"
        className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-20 sm:pb-24"
      >
        <SectionHeading title="Hot Menu Picks" eyebrow="Fresh Off The Grill" />
        <p className="text-center text-[15px] sm:text-[17px] font-medium text-[#63351C] mt-3 mb-16 sm:mb-20 max-w-[680px] mx-auto leading-relaxed">
          Locally sourced, organic ingredients layered onto warm brioche buns for a bold,
          feel-good cafe bite.
        </p>

        {/* Carousel Wrapper with Tactile Cream Circle Arrows */}
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={() =>
              setHotStartIndex((prev) => (prev - 1 + HOT_ITEMS.length) % HOT_ITEMS.length)
            }
            aria-label="Previous hot items"
            className="hidden xl:flex absolute -left-7 z-20 w-13 h-13 rounded-full bg-[#FFF9F2] text-[#2B1408] border border-[#2B1408]/12 items-center justify-center shadow-[0_5px_0_rgba(43,20,8,0.16)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
          >
            <ArrowLeft size={21} strokeWidth={2.4} />
          </button>

          {/* 4 Staggered Product Cards */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-16 lg:pb-16">
            {visibleHotItems.map((item, idx) => {
              const isStaggeredDown = idx % 2 === 1;
              const isFav = favorites.has(item.id);

              return (
                <div
                  key={`${item.id}-${idx}`}
                  className={`relative pt-12 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isStaggeredDown ? 'lg:translate-y-14' : 'lg:translate-y-0'
                  }`}
                >
                  <div className="relative w-full max-w-[300px] mx-auto h-[340px] px-6 pt-5 pb-8 flex flex-col justify-between group">
                    <NotchedProductCardBg />

                    {/* Top Row: Tag Badge + Favorite Heart */}
                    <div className="relative z-30 flex items-center justify-between">
                      <span className="rounded-full bg-[#FFF9F2]/90 text-[#2B1408] text-[10px] font-extrabold uppercase tracking-[0.1em] px-2.5 py-1 shadow-xs">
                        {item.tag}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(item.id)}
                        aria-label={`Favorite ${item.name}`}
                        className="p-1.5 rounded-full bg-white/15 hover:bg-white/30 transition-colors cursor-pointer"
                      >
                        <Heart
                          size={19}
                          className={
                            isFav
                              ? 'fill-[#FFF9F2] text-[#FFF9F2] scale-110 transition-transform'
                              : 'text-[#FFF9F2]'
                          }
                        />
                      </button>
                    </div>

                    {/* Floating Burger Cutout */}
                    <div
                      onClick={() => setSelectedItem(item)}
                      className="relative z-10 -mt-20 mb-2 flex items-center justify-center cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-[186px] h-[164px] object-contain drop-shadow-[0_18px_22px_rgba(43,20,8,0.34)] group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      />
                    </div>

                    {/* Product Name & Price + Tactile Bag Button */}
                    <div className="relative z-10 mb-5">
                      <h3
                        onClick={() => setSelectedItem(item)}
                        className="font-display text-[20px] font-extrabold text-[#FFF9F2] tracking-tight cursor-pointer hover:underline leading-snug"
                      >
                        {item.name}
                      </h3>

                      <div className="mt-3 flex items-center justify-between pr-3">
                        <span className="tabular-nums font-display text-[21px] font-black text-[#FFF9F2]">
                          ₹{item.price}.00
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          aria-label={`Add ${item.name} to bag`}
                          className="w-10 h-10 rounded-full bg-[#FFF9F2] text-[#2B1408] shadow-[0_3px_0_rgba(43,20,8,0.2)] hover:scale-105 active:translate-y-[2px] active:shadow-none flex items-center justify-center transition-all cursor-pointer"
                        >
                          <ShoppingBag size={17} strokeWidth={2.3} />
                        </button>
                      </div>
                    </div>

                    {/* Bottom-Right Notched Tab Arrow */}
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      aria-label={`Inspect ${item.name}`}
                      className="absolute right-2.5 bottom-2 z-20 w-10 h-10 flex items-center justify-center text-[#FFF9F2] hover:translate-x-0.5 transition-transform cursor-pointer"
                    >
                      <ArrowRight size={20} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setHotStartIndex((prev) => (prev + 1) % HOT_ITEMS.length)}
            aria-label="Next hot items"
            className="hidden xl:flex absolute -right-7 z-20 w-13 h-13 rounded-full bg-[#FFF9F2] text-[#2B1408] border border-[#2B1408]/12 items-center justify-center shadow-[0_5px_0_rgba(43,20,8,0.16)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
          >
            <ArrowRight size={21} strokeWidth={2.4} />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-10 lg:mt-14 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              setHotStartIndex((prev) => (prev - 1 + HOT_ITEMS.length) % HOT_ITEMS.length)
            }
            aria-label="Previous items"
            className="xl:hidden w-10 h-10 rounded-full bg-[#FFF9F2] text-[#2B1408] flex items-center justify-center shadow-[0_3px_0_rgba(43,20,8,0.16)] cursor-pointer"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="flex items-center gap-2.5 bg-[#FFF9F2]/75 px-4 py-2 rounded-full border border-[#2B1408]/10">
            {[0, 1, 2, 3].map((dot) => {
              const active = hotStartIndex % 4 === dot;
              return (
                <button
                  key={dot}
                  type="button"
                  onClick={() => setHotStartIndex(dot)}
                  aria-label={`Show slide ${dot + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    active ? 'w-7 bg-[#FF6B00]' : 'w-2.5 bg-[#2B1408]/25 hover:bg-[#2B1408]/45'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setHotStartIndex((prev) => (prev + 1) % HOT_ITEMS.length)}
            aria-label="Next items"
            className="xl:hidden w-10 h-10 rounded-full bg-[#FFF9F2] text-[#2B1408] flex items-center justify-center shadow-[0_3px_0_rgba(43,20,8,0.16)] cursor-pointer"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* ============================================================
          50% OFF PROMO BANNER
         ============================================================ */}
      <section id="promo" className="relative z-10 my-10 sm:my-16">
        <div className="w-full bg-[#FF6B00] relative py-12 sm:py-16 lg:py-0 lg:min-h-[410px] flex items-center shadow-[0_24px_60px_rgba(110,45,8,0.22)] border-y-2 border-[#2B1408]/10">
          <div className="max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-5 relative z-20 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2B1408] text-[#FFE8D1] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] mb-3">
                Weekend Combo Special
              </span>
              <p className="text-[20px] sm:text-[24px] font-bold text-[#FFF9F2]">
                Get Up To
              </p>
              <h2 className="font-display text-[52px] sm:text-[68px] font-black text-[#FFF9F2] leading-[1.0] tracking-tight mt-0.5">
                50% Off
              </h2>
              <p className="text-[19px] sm:text-[22px] font-semibold text-[#FFF9F2]/95 mt-1.5 mb-7">
                On Your First 2 Cafe Orders
              </p>

              <button
                type="button"
                onClick={() => {
                  addToCart(HOT_ITEMS[0]);
                  setCartOpen(true);
                }}
                className="group inline-flex items-center gap-4 bg-[#FFF9F2] text-[#2B1408] font-bold text-[17px] pl-7 pr-2.5 py-2.5 rounded-full shadow-[0_6px_0_#2B1408] hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-[0_2px_0_#2B1408] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer"
              >
                <span>Order Combo Now</span>
                <span className="w-10 h-10 rounded-full bg-[#2B1408] text-[#FFF9F2] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={19} strokeWidth={2.5} />
                </span>
              </button>
            </div>

            <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
              <PromoDoodleLoop className="hidden md:block absolute -left-24 top-2 w-[190px] pointer-events-none" />
              <SteamSquiggles className="hidden sm:block absolute left-[52%] -top-12 w-12 pointer-events-none" />

              <img
                src={promoCombo}
                alt="Two GreenBite veggie burgers, crispy fries, and chilled beverage combo"
                className="w-full max-w-[760px] h-auto object-contain lg:-my-12 drop-shadow-[0_24px_34px_rgba(43,20,8,0.34)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          WHO WE ARE SECTION (WITH INTERACTIVE MOUSE-TRACKING CHEF)
         ============================================================ */}
      <section
        id="who-we-are"
        className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-20 sm:pb-28"
      >
        <SectionHeading title="Meet Our Kitchen" eyebrow="Who We Are" />

        <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left Column: High-Contrast Tactile Cafe Story Cards */}
          <div className="lg:col-span-6 space-y-4">
            {[
              [
                '01',
                'Community-focused partnerships with local organic farms and zero-waste growers across every neighborhood.',
              ],
              [
                '02',
                'Vibrant cafe community for sharing flavor notes, grilled burger snaps, and honest tasting reviews.',
              ],
              [
                '03',
                'Full nutritional transparency printed clearly for every handcrafted burger on our menu.',
              ],
              [
                '04',
                'Wide range of plant-forward signatures from smoky truffle melts to fiery crispy crunch stacks.',
              ],
            ].map(([num, text]) => (
              <div
                key={num}
                className="flex items-start gap-4 rounded-[22px] bg-[#FFF9F2]/85 border border-[#2B1408]/10 px-5 py-4 shadow-[0_8px_20px_rgba(110,45,8,0.08)]"
              >
                <span className="font-display italic text-[20px] font-black text-[#FF6B00] leading-none pt-1 shrink-0">
                  {num}
                </span>
                <p className="text-[15.5px] sm:text-[17px] leading-[1.55] text-[#2B1408] font-medium">
                  {text}
                </p>
              </div>
            ))}

            <div className="pt-4">
              <button
                type="button"
                onClick={handleShare}
                className="group inline-flex items-center gap-3.5 bg-[#FFF9F2] text-[#2B1408] border border-[#2B1408]/12 font-bold text-[16px] pl-3 pr-6 py-2.5 rounded-full shadow-[0_5px_0_rgba(43,20,8,0.14)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-[#FF6B00] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <Send size={16} />
                </span>
                <span>Share GreenBite</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Mouse-Tracking 3D-Styled Chef */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <InteractiveChefCharacter />
          </div>
        </div>
      </section>

      {/* ============================================================
          HOW DOES IT WORKS SECTION (DOUBLE-BEZEL CAFE MENU CARDS!)
         ============================================================ */}
      <section
        id="how-it-works"
        className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-20 sm:pb-28"
      >
        <SectionHeading title="How Does It Work" eyebrow="Three Fresh Steps" />

        <div className="mt-20 sm:mt-24 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-20">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const IconComponent =
              step.icon === 'utensils'
                ? Utensils
                : step.icon === 'truck'
                ? Truck
                : PackageCheck;
            const stepNum = `0${index + 1}`;
            const actionLabel =
              index === 0 ? 'Browse Burgers' : index === 1 ? 'See Live Prep' : 'Pickup Guide';

            return (
              /* Double-Bezel Outer Shell */
              <div
                key={step.id}
                className="group relative p-1.5 rounded-[36px] bg-[#FFF9F2]/55 border border-[#2B1408]/12 shadow-[0_24px_48px_-14px_rgba(110,45,8,0.22)] hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                {/* Floating Tilted Stamp Icon Badge */}
                <div className="absolute -top-11 left-1/2 -translate-x-1/2 z-20 w-[90px] h-[90px] rounded-[26px] bg-[#FF6B00] text-[#FFF9F2] border-4 border-[#FFF9F2] flex items-center justify-center shadow-[0_14px_28px_rgba(43,20,8,0.22)] -rotate-3 group-hover:rotate-0 group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                  <IconComponent size={38} strokeWidth={2.2} />
                </div>

                {/* Inner Cream Menu Card */}
                <div className="relative h-full bg-[#FFF9F2] rounded-[30px] px-7 sm:px-8 pt-16 pb-8 text-center flex flex-col items-center justify-between border border-[#FF7A00]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                  {/* Subtle Corner Step Stamp */}
                  <span className="font-display italic text-[24px] font-black text-[#FF6B00]/28 select-none self-end -mt-10 mb-4">
                    {stepNum}
                  </span>

                  <div>
                    <h3 className="font-display text-[24px] sm:text-[26px] font-extrabold text-[#2B1408] tracking-tight mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#63351C] font-medium mb-7">
                      {step.description}
                    </p>
                  </div>

                  {/* Tactile Button-in-Button Action Pill */}
                  <a
                    href="#hot-items"
                    className="inline-flex items-center gap-3 rounded-full bg-[#FFEBD6] group-hover:bg-[#2B1408] text-[#2B1408] group-hover:text-[#FFF9F2] pl-5 pr-2 py-2 text-[14px] font-bold transition-colors duration-300"
                  >
                    <span>{actionLabel}</span>
                    <span className="w-7 h-7 rounded-full bg-[#FF6B00] text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight size={15} strokeWidth={2.5} />
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          WHAT OUR CUSTOMER SAYS SECTION
         ============================================================ */}
      <section
        id="testimonials"
        className="relative z-10 pt-8 sm:pt-12 pb-24 sm:pb-32 overflow-hidden"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading title="What Our Guests Say" eyebrow="Cafe Love" />
        </div>

        {/* 3-Card Peek Carousel */}
        <div className="mt-14 sm:mt-16 max-w-[1600px] mx-auto px-4 flex items-center justify-center gap-6 lg:gap-10">
          {/* Left Peeking Card */}
          <div
            onClick={() =>
              setTestimonialIndex(
                (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
              )
            }
            className="hidden lg:flex flex-col items-center text-center bg-[#FFF9F2]/80 border border-[#2B1408]/10 rounded-[28px] px-10 py-10 w-[430px] shrink-0 opacity-75 scale-90 cursor-pointer hover:opacity-95 transition-all shadow-lg"
          >
            <div className="w-15 h-15 rounded-full bg-[#FF6B00]/85 text-white flex items-center justify-center mb-6">
              <Quote size={24} className="fill-current" />
            </div>
            <p className="text-[16px] leading-[1.6] text-[#63351C] line-clamp-3 mb-7 font-medium">
              {prevTestimonial.quote}
            </p>
            <RatingStars rating={prevTestimonial.rating} size={17} />
            <h4 className="font-display text-[20px] font-bold text-[#2B1408] mt-3">
              {prevTestimonial.name}
            </h4>
            <p className="text-[13px] font-semibold text-[#C94700]">{prevTestimonial.role}</p>
          </div>

          {/* Center Double-Bezel Featured Testimonial Card */}
          <div className="p-1.5 rounded-[36px] bg-[#FFF9F2]/55 border border-[#2B1408]/12 shadow-[0_28px_60px_rgba(110,45,8,0.2)] w-full max-w-[740px] shrink-0">
            <div className="flex flex-col items-center text-center bg-[#FFF9F2] rounded-[30px] px-7 sm:px-14 py-10 sm:py-12">
              <div className="w-[70px] h-[70px] rounded-full bg-[#FF6B00] text-white flex items-center justify-center mb-6 shadow-[0_10px_22px_rgba(255,107,0,0.3)] border-4 border-[#FFEBD6]">
                <Quote size={28} className="fill-current" />
              </div>

              <p className="font-display text-[19px] sm:text-[23px] leading-[1.55] text-[#2B1408] font-semibold max-w-[580px] mb-8">
                “{currentTestimonial.quote}”
              </p>

              <RatingStars rating={currentTestimonial.rating} size={20} />
              <h4 className="font-display text-[22px] sm:text-[25px] font-extrabold text-[#E55000] mt-3.5">
                {currentTestimonial.name}
              </h4>
              <p className="text-[14px] sm:text-[15px] font-semibold text-[#63351C] mt-0.5">
                {currentTestimonial.role}
              </p>
            </div>
          </div>

          {/* Right Peeking Card */}
          <div
            onClick={() =>
              setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
            }
            className="hidden lg:flex flex-col items-center text-center bg-[#FFF9F2]/80 border border-[#2B1408]/10 rounded-[28px] px-10 py-10 w-[430px] shrink-0 opacity-75 scale-90 cursor-pointer hover:opacity-95 transition-all shadow-lg"
          >
            <div className="w-15 h-15 rounded-full bg-[#FF6B00]/85 text-white flex items-center justify-center mb-6">
              <Quote size={24} className="fill-current" />
            </div>
            <p className="text-[16px] leading-[1.6] text-[#63351C] line-clamp-3 mb-7 font-medium">
              {nextTestimonial.quote}
            </p>
            <RatingStars rating={nextTestimonial.rating} size={17} />
            <h4 className="font-display text-[20px] font-bold text-[#2B1408] mt-3">
              {nextTestimonial.name}
            </h4>
            <p className="text-[13px] font-semibold text-[#C94700]">{nextTestimonial.role}</p>
          </div>
        </div>

        {/* Tactile Square Cream Navigation Buttons */}
        <div className="mt-12 flex items-center justify-center gap-10">
          <button
            type="button"
            onClick={() =>
              setTestimonialIndex(
                (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
              )
            }
            aria-label="Previous testimonial"
            className="w-[56px] h-[56px] rounded-[18px] bg-[#FFF9F2] text-[#2B1408] border border-[#2B1408]/12 flex items-center justify-center shadow-[0_5px_0_rgba(43,20,8,0.16)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
          >
            <ArrowLeft size={21} strokeWidth={2.4} />
          </button>
          <button
            type="button"
            onClick={() =>
              setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
            }
            aria-label="Next testimonial"
            className="w-[56px] h-[56px] rounded-[18px] bg-[#FFF9F2] text-[#2B1408] border border-[#2B1408]/12 flex items-center justify-center shadow-[0_5px_0_rgba(43,20,8,0.16)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
          >
            <ArrowRight size={21} strokeWidth={2.4} />
          </button>
        </div>
      </section>

      {/* ============================================================
          FOOTER (CORAL RED #F15B44 MATCHING CHEF CARD)
         ============================================================ */}
      <footer id="contact" className="relative z-10 bg-[#F15B44] text-[#FFF9F2] pt-14 sm:pt-16 pb-10 border-t-2 border-[#2B1408]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand & Contact Info */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-2.5">
                <BrandBurgerIcon variant="plain" className="w-9 h-9" />
                <span className="font-display text-[28px] font-black tracking-[-0.03em] text-[#FFF9F2]">
                  Green<span className="italic text-[#FFE8D1]">Bite</span>
                </span>
              </div>

              <p className="text-[15px] leading-[1.65] text-[#FFF9F2]/92 max-w-[330px]">
                Small-batch plant-forward burgers grilled to order with locally grown
                produce, house sauces, and zero-plastic packaging.
              </p>

              <div className="pt-2 space-y-2 text-[14.5px] font-medium text-[#FFF9F2]/92">
                <p className="tabular-nums">+91 98304 51280</p>
                <p>hello@greenbite.in</p>
                <p>Park Street, Sector 4, Kolkata</p>
              </div>
            </div>

            {/* Service Links */}
            <div className="lg:col-span-2">
              <h4 className="font-display text-[21px] font-bold mb-5">Service</h4>
              <ul className="space-y-3 text-[16px] text-[#FFF9F2]/92">
                <li>
                  <a href="#hot-items" className="hover:underline">
                    Burgers
                  </a>
                </li>
                <li>
                  <a href="#hot-items" className="hover:underline">
                    Menu
                  </a>
                </li>
                <li>
                  <a href="#hot-items" className="hover:underline">
                    Hot Items
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:underline">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#who-we-are" className="hover:underline">
                    About
                  </a>
                </li>
              </ul>
            </div>

            {/* Follow Us Links */}
            <div className="lg:col-span-2">
              <h4 className="font-display text-[21px] font-bold mb-5">Follow Us</h4>
              <ul className="space-y-3 text-[16px] text-[#FFF9F2]/92">
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast('Opening GreenBite Facebook');
                    }}
                    className="hover:underline"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast('Opening GreenBite Instagram');
                    }}
                    className="hover:underline"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast('Opening GreenBite Twitter');
                    }}
                    className="hover:underline"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast('Opening GreenBite LinkedIn');
                    }}
                    className="hover:underline"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            {/* Subscribe For Updates */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <h4 className="font-display text-[22px] font-bold mb-5">
                  Subscribe For Updates
                </h4>
                <form
                  onSubmit={handleSubscribe}
                  className="bg-[#FFF9F2] rounded-full flex items-center pl-5 pr-2 py-2 shadow-[0_6px_0_rgba(43,20,8,0.18)] border border-[#2B1408]/10"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Email..."
                    aria-label="Email for newsletter updates"
                    className="w-full bg-transparent text-[#2B1408] placeholder-[#9E6A4C] text-[15px] font-medium focus:outline-none py-1.5"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="w-10 h-10 rounded-full bg-[#2B1408] text-[#FFF9F2] hover:bg-[#FF6B00] transition-colors flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <ArrowRight size={18} strokeWidth={2.4} />
                  </button>
                </form>
              </div>

              <div className="mt-14 lg:mt-20 flex flex-col items-start lg:items-end text-[#FFF9F2]/95">
                <span className="block w-8 h-[1.5px] bg-[#FFF9F2]/80 mb-3 lg:mr-20" />
                <p className="text-[14px] sm:text-[15px] font-semibold">
                  GreenBite.in © All Rights Reserved
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ============================================================
          MOBILE / QUICK NAVIGATION DRAWER
         ============================================================ */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2B1408]/50 backdrop-blur-xs flex justify-end"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-76 bg-[#FFF9F2] text-[#2B1408] h-full p-7 flex flex-col justify-between shadow-2xl border-l-2 border-[#2B1408]/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-2">
                  <BrandBurgerIcon className="w-8 h-8" />
                  <span className="font-display text-2xl font-black tracking-[-0.03em] text-[#2B1408]">
                    Green<span className="italic text-[#E04F00]">Bite</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full bg-[#FFEBD6] text-[#2B1408] cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex flex-col gap-3 text-lg font-bold">
                {[
                  ['Home', '#home'],
                  ['Hot Menu Picks', '#hot-items'],
                  ['50% Off Deal', '#promo'],
                  ['Meet Our Kitchen', '#who-we-are'],
                  ['How It Works', '#how-it-works'],
                  ['Guest Reviews', '#testimonials'],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2.5 rounded-2xl hover:bg-[#FFEBD6] hover:text-[#E55000] transition-colors font-display"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>
            <p className="text-xs font-semibold text-[#63351C]">
              Portfolio Prototype • Craft Plant Burger Cafe
            </p>
          </div>
        </div>
      )}

      {/* ============================================================
          SEARCH OVERLAY MODAL
         ============================================================ */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2B1408]/50 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="bg-[#FFF9F2] text-[#2B1408] rounded-[28px] border-2 border-[#2B1408]/12 w-full max-w-[540px] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#2B1408]/12 pb-3">
              <Search size={20} className="text-[#FF6B00]" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search smoky truffle, spicy, avocado..."
                className="w-full text-[16px] bg-transparent focus:outline-none font-medium"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#FFEBD6] text-[#2B1408] cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-4 max-h-[340px] overflow-y-auto divide-y divide-[#2B1408]/10">
              {filteredSearchItems.map((item) => (
                <div
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-12 object-contain"
                    />
                    <div>
                      <h5 className="font-display font-bold text-[16px] text-[#2B1408]">
                        {item.name}
                      </h5>
                      <p className="tabular-nums text-xs text-[#C94700] font-bold">
                        ₹{item.price}.00 • {item.calories}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(item);
                      setSearchOpen(false);
                    }}
                    className="px-4 py-1.5 rounded-full bg-[#2B1408] text-[#FFF9F2] text-xs font-bold hover:bg-[#FF6B00] transition-colors cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              ))}
              {filteredSearchItems.length === 0 && (
                <p className="py-6 text-center text-sm text-[#63351C]">
                  No burgers matched "{searchQuery}".
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          PRODUCT DETAIL MODAL
         ============================================================ */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-[#2B1408]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-[#FFF9F2] text-[#2B1408] rounded-[32px] border-2 border-[#2B1408]/12 max-w-[460px] w-full p-7 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-2 rounded-full bg-[#FFEBD6] text-[#2B1408] hover:bg-[#FF6B00] hover:text-white transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
            <div className="bg-gradient-to-b from-[#FFE6CE] to-[#FF9B4A] rounded-[24px] p-6 flex items-center justify-center mb-5 border border-[#2B1408]/10">
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                className="w-48 h-40 object-contain drop-shadow-xl"
              />
            </div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-[#FF6B00] text-white text-xs font-bold uppercase tracking-wider">
                {selectedItem.tag}
              </span>
              <span className="text-xs font-bold text-[#63351C]">
                {selectedItem.calories}
              </span>
            </div>
            <h3 className="font-display text-2xl font-black text-[#2B1408]">
              {selectedItem.name}
            </h3>
            <p className="text-sm text-[#63351C] font-medium leading-relaxed mt-2 mb-6">
              {selectedItem.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="tabular-nums font-display text-2xl font-black text-[#E55000]">
                ₹{selectedItem.price}.00
              </span>
              <button
                type="button"
                onClick={() => {
                  addToCart(selectedItem);
                  setSelectedItem(null);
                }}
                className="px-7 py-3 rounded-full bg-[#2B1408] text-[#FFF9F2] font-bold shadow-[0_4px_0_#FF6B00] hover:bg-[#FF6B00] transition-colors cursor-pointer"
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          PLAY DEMO MODAL
         ============================================================ */}
      {demoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2B1408]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDemoModalOpen(false)}
        >
          <div
            className="bg-[#FFF9F2] text-[#2B1408] rounded-[32px] border-2 border-[#2B1408]/12 max-w-[520px] w-full p-7 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDemoModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#FFEBD6] text-[#2B1408] cursor-pointer"
            >
              <X size={20} />
            </button>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
              Inside GreenBite Kitchen
            </span>
            <h3 className="font-display text-2xl font-black text-[#2B1408] mt-1 mb-3">
              From Local Harvest to Your Hands in 20 Mins
            </h3>
            <p className="text-sm text-[#63351C] font-medium leading-relaxed mb-5">
              Every GreenBite burger is seared to order using farm-direct vegetables,
              house-fermented sauces, and 100% compostable wraps. Scroll down to meet
              our interactive chef — he keeps an eye on wherever your mouse moves!
            </p>
            <div className="flex items-center justify-end gap-3">
              <a
                href="#who-we-are"
                onClick={() => setDemoModalOpen(false)}
                className="px-6 py-2.5 rounded-full bg-[#2B1408] text-[#FFF9F2] font-bold text-sm hover:bg-[#FF6B00] transition-colors"
              >
                Meet Our Chef
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          CART SLIDE-OVER DRAWER
         ============================================================ */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2B1408]/50 backdrop-blur-xs flex justify-end"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="w-full max-w-[400px] bg-[#FFF9F2] text-[#2B1408] h-full p-6 flex flex-col justify-between shadow-2xl border-l-2 border-[#2B1408]/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#2B1408]/12 pb-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="text-[#FF6B00]" size={22} />
                  <h3 className="font-display text-xl font-black">
                    Your Bag ({totalCartCount})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#FFEBD6] text-[#2B1408] cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 bg-[#FFEBD6]/55 border border-[#2B1408]/10 p-3 rounded-2xl"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-12 object-contain"
                      />
                      <div>
                        <h4 className="font-display font-bold text-sm text-[#2B1408]">
                          {item.name}
                        </h4>
                        <p className="tabular-nums text-xs font-extrabold text-[#E55000]">
                          ₹{item.price * item.qty}.00
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, -1)}
                        className="w-7 h-7 rounded-lg bg-white border border-[#2B1408]/15 flex items-center justify-center text-[#2B1408] cursor-pointer"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="tabular-nums text-sm font-bold w-5 text-center">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, 1)}
                        className="w-7 h-7 rounded-lg bg-[#2B1408] text-white flex items-center justify-center cursor-pointer"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ))}
                {cart.length === 0 && (
                  <p className="text-center text-sm text-[#63351C] py-12">
                    Your bag is empty. Add a fresh burger!
                  </p>
                )}
              </div>
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#2B1408]/12 pt-5 space-y-4">
                <div className="flex items-center justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="tabular-nums font-display text-2xl font-black text-[#E55000]">
                    ₹{totalCartAmount}.00
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCart([]);
                    setCartOpen(false);
                    showToast('Order placed! Fresh burgers grilling now.');
                  }}
                  className="w-full py-3.5 rounded-full bg-[#2B1408] text-[#FFF9F2] font-bold shadow-[0_5px_0_#FF6B00] hover:bg-[#FF6B00] transition-colors cursor-pointer"
                >
                  Checkout Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================
          TOAST NOTIFICATION
         ============================================================ */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#2B1408] text-[#FFF9F2] px-5 py-3 rounded-full shadow-[0_14px_34px_rgba(43,20,8,0.28)] border border-[#FF6B00]/40 flex items-center gap-2.5 text-sm font-bold">
          <Check size={17} className="text-[#FF7A00] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
