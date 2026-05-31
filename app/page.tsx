// app/page.tsx
"use client";

import React, { useState, useEffect } from 'react';

const INITIAL_PRODUCTS = [
  {
    "id": 1,
    "name": "90s Denim Jacket",
    "category": "DENIM",
    "price": "¥14,800",
    "description": "絶妙なハチノスと色落ちがたまらない、USA製のタフな一着。育てる楽しみをもう一度。",
    "image": "/Denim Jacket.jpg",
    "fallbackEmoji": "🧥",
    "color": "bg-[#4B6E9C]",
    "badge": "MUST BUY!",
    "badgeColor": "bg-[#F1FA8C] text-[#111111] font-black"
  },
  {
    "id": 2,
    "name": "Vintage College Sweat",
    "category": "SWEAT",
    "price": "¥8,900",
    "description": "オハイオ州立大学(OHIO STATE)の染み込み3段プリント。肉厚で極上なヴィンテージリバースウィーブ仕様。",
    "image": "/Vintage College Sweat.jpg",
    "fallbackEmoji": "👕",
    "color": "bg-[#C2593F]",
    "badge": "RARE!",
    "badgeColor": "bg-[#E63946] text-white animate-pulse"
  },
  {
    "id": 3,
    "name": "Military Field Jacket",
    "category": "MILITARY",
    "price": "¥18,500",
    "description": "M-65フィールドジャケット。肩の階級章や胸のU.S.ARMYワッペンが渋すぎる王道ヘビーミリタリー。",
    "image": "/Military Field Jacket.jpg",
    "fallbackEmoji": "🪖",
    "color": "bg-[#556B2F]",
    "badge": "HEAVY USE",
    "badgeColor": "bg-[#1D3557] text-white"
  },
  {
    "id": 4,
    "name": "Work Chambray Shirt",
    "category": "WORK",
    "price": "¥7,200",
    "description": "トリプルステッチにカラカン仕様。爽やかなライトブルーのヴィンテージワークディテールが満載の1枚。",
    "image": "/Work Chambray Shirt.jpg",
    "fallbackEmoji": "👔",
    "color": "bg-[#73A1C6]",
    "badge": "VINTAGE",
    "badgeColor": "bg-emerald-500 text-white"
  },
  {
    "id": 5,
    "name": "Used Leather Boots",
    "category": "FOOTWEAR",
    "price": "¥24,000",
    "description": "RED WING製の極上の経年変化。茶芯が浮き出たレザーが愛おしく、これからの長い相棒となる最高の一足。",
    "image": "/Used Leather Boots.jpg",
    "fallbackEmoji": "🥾",
    "color": "bg-[#704214]",
    "badge": "KING OF USED",
    "badgeColor": "bg-amber-600 text-white"
  },
  {
    "id": 6,
    "name": "Retro Baseball Cap",
    "category": "HEADWEAR",
    "price": "¥4,800",
    "description": "雰囲気抜群のフェード感漂うビンテージ・ボストンレッドソックス「B」ロゴスナップバックキャップ。",
    "image": "/Retro Baseball Cap.jpg",
    "fallbackEmoji": "🧢",
    "color": "bg-[#D2691E]",
    "badge": "10% OFF",
    "badgeColor": "bg-[#F1FA8C] text-black font-black"
  }
];

interface SafeComicImageProps {
  src: string;
  alt: string;
  fallbackEmoji: string;
  className?: string;
  containerColor?: string;
}

function SafeComicImage({ src, alt, fallbackEmoji, className = '', containerColor = 'bg-[#111111]' }: SafeComicImageProps) {
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    setIsError(false);
  }, [src]);

  return (
    <div className={`relative w-full h-full ${containerColor} flex flex-col items-center justify-center overflow-hidden`}>
      <div className="absolute inset-0 comic-dot-bg opacity-15 pointer-events-none z-10" />
      
      {!isError ? (
        <img
          src={src}
          alt={alt}
          className={`${className} relative z-0`}
          onError={() => setIsError(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center select-none">
          <span className="text-7xl md:text-8xl filter drop-shadow-[4px_4px_0px_#111111] transform hover:scale-110 transition-transform duration-200">
            {fallbackEmoji}
          </span>
          <span className="mt-3 bg-black text-[#F1FA8C] text-[10px] font-black px-2 py-0.5 border-2 border-white uppercase tracking-wider transform -rotate-2">
            {alt} (アセット配置前)
          </span>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [products] = useState(INITIAL_PRODUCTS);
  const [activeTab, setActiveTab] = useState('ALL');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = ['ALL', 'DENIM', 'SWEAT', 'MILITARY', 'WORK', 'FOOTWEAR', 'HEADWEAR'];

  const filteredProducts = activeTab === 'ALL' 
    ? products 
    : products.filter(p => p.category === activeTab);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#111111] font-mono selection:bg-[#F1FA8C] selection:text-[#111111] overflow-x-hidden relative">
      <style>{`
        .comic-border { border: 4px solid #111111; }
        .comic-shadow { box-shadow: 8px 8px 0px 0px #111111; }
        .comic-shadow-sm { box-shadow: 4px 4px 0px 0px #111111; }
        .comic-shadow-red { box-shadow: 8px 8px 0px 0px #E63946; }
        .comic-shadow-yellow { box-shadow: 8px 8px 0px 0px #F1FA8C; }
      `}</style>

      <div className="absolute inset-0 vintage-paper pointer-events-none z-0" />

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-[#111111] text-white border-b-8 border-[#111111] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center space-x-1 group">
            <span className="font-black text-2xl md:text-3xl bg-[#E63946] text-white px-3 py-1 border-4 border-black transform -rotate-3 group-hover:rotate-3 transition-transform duration-200 shadow-[3px_3px_0px_0px_#F1FA8C]">
              RUSTY
            </span>
            <span className="font-black text-2xl md:text-3xl bg-[#F1FA8C] text-[#111111] px-3 py-1 border-4 border-black transform rotate-6 group-hover:-rotate-3 transition-transform duration-200 shadow-[3px_3px_0px_0px_#1D3557]">
              POP
            </span>
            <span className="hidden sm:inline-block font-black text-xl md:text-2xl tracking-widest text-[#F1FAEE] pl-2 transform -skew-x-12">
              VINTAGE
            </span>
          </a>

          <nav className="hidden md:flex items-center space-x-2">
            {[
              { label: 'TOP', href: '#' },
              { label: 'CONCEPT', href: '#concept' },
              { label: 'ITEMS', href: '#items' },
              { label: 'ABOUT', href: '#about' },
              { label: 'ACCESS', href: '#access' }
            ].map((link) => (
              <a 
                key={link.label}
                href={link.href}
                className="font-black text-sm px-4 py-2 border-4 border-transparent hover:border-black hover:bg-[#F1FA8C] hover:text-[#111111] rounded-none transition-all duration-200 transform hover:-skew-x-12"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 border-4 border-white bg-[#E63946] active:bg-[#111111] font-black text-white focus:outline-none"
          >
            {isMenuOpen ? 'CLOSE!' : 'MENU!'}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden bg-[#111111] border-t-4 border-black flex flex-col font-black">
            {[
              { label: 'TOP', href: '#' },
              { label: 'CONCEPT', href: '#concept' },
              { label: 'ITEMS', href: '#items' },
              { label: 'ABOUT', href: '#about' },
              { label: 'ACCESS', href: '#access' }
            ].map((link) => (
              <a 
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="py-3 px-6 border-b-2 border-zinc-800 hover:bg-[#E63946] hover:text-white transition-colors"
              >
                ▶ {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* HERO COMPONENT */}
      <section className="relative overflow-hidden border-b-8 border-black bg-[#1D3557] py-8 md:py-24 lg:py-32">
        <div className="absolute inset-0 comic-dot-bg opacity-25 pointer-events-none" />
        <div className="absolute bottom-10 right-10 md:right-32 text-yellow-500/20 font-black text-[12rem] tracking-widest select-none pointer-events-none transform rotate-12">ZAP!</div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 md:space-y-8 text-white order-2 lg:order-1">
              <div className="inline-block bg-[#F1FA8C] text-[#111111] font-black px-4 py-2 border-4 border-black transform -rotate-3 text-lg md:text-xl shadow-[4px_4px_0px_0px_#111111]">
                💥 WE ARE OPEN 11:00-20:00 💥
              </div>

              <div className="relative bg-white text-[#111111] p-6 md:p-8 border-8 border-black comic-shadow-yellow transform -rotate-1">
                <div className="absolute -bottom-8 left-12 w-0 h-0 border-t-[32px] border-t-black border-r-[32px] border-r-transparent" />
                <div className="absolute -bottom-5 left-[52px] w-0 h-0 border-t-[20px] border-t-white border-r-[20px] border-r-transparent" />
                <h1 className="font-black text-4xl md:text-7xl lg:text-8xl leading-none tracking-tighter">
                  OLD CLOTHES,<br />
                  <span className="text-[#E63946] underline decoration-wavy decoration-[#F1FA8C] underline-offset-8">NEW STORY.</span>
                </h1>
                <p className="mt-4 font-black text-lg md:text-2xl text-zinc-700">古着に、もう一度スポットライトを。</p>
              </div>

              <p className="text-xl md:text-2xl font-bold max-w-xl leading-relaxed text-zinc-100 drop-shadow-md">
                ただ古いだけじゃない。何十年もの時を越えて、アメリカの風と歴史をまとう特別な1着が、ここにあります。
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a href="#items" className="bg-[#E63946] text-white font-black text-xl px-8 py-5 border-4 border-black comic-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all rounded-none block text-center">
                  🔥 商品を見る [ITEMS]
                </a>
                <a href="#about" className="bg-[#F1FA8C] text-[#111111] font-black text-xl px-8 py-5 border-4 border-black comic-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all rounded-none block text-center">
                  📖 お店を知る [ABOUT]
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative order-1 lg:order-2 mb-4 lg:mb-0">
              <div className="relative border-8 border-black bg-white p-2 md:p-4 comic-shadow transform rotate-3 z-10 max-w-xs sm:max-w-sm md:max-w-md mx-auto">
                <div className="bg-[#E63946] text-white font-black px-3 py-1 text-sm absolute -top-5 -left-4 border-4 border-black rotate-12 z-20">TODAY'S HERO!</div>
                <div className="aspect-square w-full bg-[#111111] border-4 border-black relative overflow-hidden">
                  <SafeComicImage src="/hero.jpg" alt="Levi's Trucker Jacket" fallbackEmoji="🧥" className="w-full h-full object-cover transition-transform duration-300 transform hover:scale-105" containerColor="bg-[#3B5998]" />
                  <div className="absolute bottom-4 left-4 bg-black text-[#F1FA8C] font-black px-3 py-1 border-2 border-white transform -rotate-3 z-10 shadow-md">Levis Vintage Style</div>
                </div>
                <div className="p-4 bg-yellow-100 border-t-4 border-black mt-2 text-[#111111] font-bold">
                  <p className="text-xl font-black">70s Type III Trucker</p>
                  <p className="text-sm mt-1">「雰囲気抜群のパッチ、タフな色落ちをあなたのワードローブに。」</p>
                  <div className="mt-2 text-right"><span className="bg-black text-white px-2 py-1 font-black text-lg">SPECIAL ASSET</span></div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 z-20 bg-[#F1FA8C] text-black font-black text-4xl px-6 py-3 border-4 border-black transform -rotate-12 animate-bounce shadow-md">WOW!</div>
              <div className="absolute -top-10 -right-4 z-20 bg-[#E63946] text-white font-black text-3xl px-4 py-2 border-4 border-black transform rotate-12 shadow-md">VINTAGE!</div>
            </div>
          </div>
        </div>
      </section>

      {/* CONCEPT SECTION */}
      <section id="concept" className="py-20 bg-[#FDFBF7] border-b-8 border-black relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-16 text-center relative">
            <span className="text-[#E63946] font-black text-2xl tracking-widest block mb-2">WHO WE ARE</span>
            <div className="inline-block relative">
              <h2 className="text-4xl md:text-6xl font-black bg-white text-black border-8 border-black px-8 py-4 comic-shadow transform -rotate-2 relative z-10">
                ただ古いだけじゃない。<br className="hidden md:block"/>“味”を着る。
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white border-8 border-black p-4 comic-shadow flex flex-col justify-between transform hover:scale-102 transition-transform relative">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="w-10 h-10 bg-[#F1FA8C] border-4 border-black flex items-center justify-center text-lg font-black comic-shadow-sm transform -rotate-6">01</div>
                  <span className="text-xs font-black bg-yellow-400 text-black px-2 py-0.5 border-2 border-black transform -rotate-12">SELECT</span>
                </div>
                <h3 className="font-black text-2xl text-[#E63946] mb-2">SELECT</h3>
                <div className="aspect-[4/3] w-full border-4 border-black relative overflow-hidden mb-2 bg-[#704214]">
                  <SafeComicImage src="/SELECT.jpg" alt="Vintage Clothes Rack" fallbackEmoji="🧥" className="w-full h-full object-cover" containerColor="bg-amber-950" />
                </div>
                <p className="font-bold text-xs text-zinc-700 leading-relaxed">アメリカ本土から1点ずつこだわり抜いて買い付けた、ストーリーのあるヴィンテージ古着だけを取り扱います。</p>
              </div>
              <div className="mt-4 bg-[#111111] text-white text-xs font-black p-2 text-center transform rotate-1">DENIM & WORKWEAR!</div>
            </div>

            <div className="bg-white border-8 border-black p-4 comic-shadow flex flex-col justify-between transform hover:scale-102 transition-transform lg:translate-y-4 relative">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="w-10 h-10 bg-[#E63946] text-white border-4 border-black flex items-center justify-center text-lg font-black comic-shadow-sm transform rotate-6">02</div>
                  <span className="text-xs font-black bg-red-500 text-white px-2 py-0.5 border-2 border-black transform rotate-12">QUALITY</span>
                </div>
                <h3 className="font-black text-2xl text-[#1D3557] mb-2">QUALITY</h3>
                <div className="aspect-[4/3] w-full border-4 border-black relative overflow-hidden mb-2 bg-[#5c4033]">
                  <SafeComicImage src="/QUALITY.jpg" alt="Singer Sewing Repair" fallbackEmoji="🧵" className="w-full h-full object-cover" containerColor="bg-amber-900" />
                </div>
                <p className="font-bold text-xs text-zinc-700 leading-relaxed">徹底した検品、クリーニング、必要に応じた愛情のあるリペアを行い、すぐに普段使いできる状態を徹底しています。</p>
              </div>
              <div className="mt-4 bg-[#F1FA8C] text-black text-xs font-black p-2 text-center transform -rotate-1">REPAIRED WITH LOVE!</div>
            </div>

            <div className="bg-white border-8 border-black p-4 comic-shadow flex flex-col justify-between transform hover:scale-102 transition-transform relative">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="w-10 h-10 bg-[#1D3557] text-white border-4 border-black flex items-center justify-center text-lg font-black comic-shadow-sm">03</div>
                  <span className="text-xs font-black bg-red-500 text-white px-2 py-0.5 border-2 border-black transform rotate-12">REAL GEAR</span>
                </div>
                <h3 className="font-black text-2xl text-[#E63946] mb-2">1 OF 1</h3>
                <div className="aspect-[4/3] w-full border-4 border-black relative overflow-hidden mb-2 bg-slate-900">
                  <SafeComicImage src="/1 OF 1.jpg" alt="U.S. Army Field Jacket Details" fallbackEmoji="🪖" className="w-full h-full object-cover" containerColor="bg-slate-900" />
                </div>
                <p className="font-bold text-xs text-zinc-700 leading-relaxed">すべてのアイテムが世界にたった一つだけ。他を寄せ付けない圧倒的な「個性」と「オリジナリティ」がここに。</p>
              </div>
              <div className="mt-4 bg-red-100 text-[#E63946] text-xs font-black p-2 text-center transform rotate-2">ONLY ONE ITEM!</div>
            </div>

            <div className="bg-white border-8 border-black p-4 comic-shadow flex flex-col justify-between transform hover:scale-102 transition-transform lg:translate-y-4 relative">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="w-10 h-10 bg-neutral-800 text-[#F1FA8C] border-4 border-black flex items-center justify-center text-lg font-black comic-shadow-sm">04</div>
                  <span className="text-xs font-black bg-yellow-400 text-black px-2 py-0.5 border-2 border-black transform -rotate-12">RECOMMENDED</span>
                </div>
                <h3 className="font-black text-2xl text-[#1D3557] mb-2">STYLE</h3>
                <div className="aspect-[4/3] w-full border-4 border-black relative overflow-hidden mb-2 bg-[#2c3e50]">
                  <SafeComicImage src="/COORDINATE.jpg" alt="Flat Lay Outfits" fallbackEmoji="👟" className="w-full h-full object-cover" containerColor="bg-zinc-800" />
                </div>
                <p className="font-bold text-xs text-zinc-700 leading-relaxed">アメカジ王道のスタイルから、ストリートシーンに映えるミックススタイルまで、極上の組み合わせをご提案。</p>
              </div>
              <div className="mt-4 bg-[#111111] text-[#F1FA8C] text-xs font-black p-2 text-center transform -rotate-2">SUPPORT YOUR STYLE!</div>
            </div>
          </div>
        </div>
      </section>

      {/* ITEMS SECTION */}
      <section id="items" className="py-20 bg-[#1D3557] text-white border-b-8 border-black relative">
        <div className="absolute inset-0 comic-dot-bg opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-[#F1FA8C] font-black text-2xl tracking-widest block mb-2">NEW ARRIVALS</span>
            <div className="inline-block relative">
              <h2 className="text-4xl md:text-6xl font-black bg-[#E63946] text-white border-8 border-black px-8 py-4 comic-shadow transform rotate-1">PICK UP ITEMS!</h2>
              <div className="absolute -left-12 -top-12 bg-white text-[#111111] font-black text-xl px-4 py-2 border-4 border-black transform -rotate-12 shadow-md">DENIM!</div>
            </div>
          </div>

          <div className="flex overflow-x-auto md:flex-wrap md:justify-center md:overflow-visible gap-3 mb-12 pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 snap-x">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveTab(cat)} className={`flex-shrink-0 font-black text-sm md:text-base px-6 py-3 border-4 border-black transition-all transform rounded-none snap-start ${activeTab === cat ? 'bg-[#F1FA8C] text-[#111111] -translate-y-1 shadow-[4px_4px_0px_0px_#E63946]' : 'bg-white text-black hover:bg-neutral-100 hover:-translate-y-1 shadow-[2px_2px_0px_0px_#111111]'}`}>{cat}</button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white text-[#111111] border-8 border-black p-4 comic-shadow-yellow transform hover:-translate-y-2 hover:rotate-1 transition-all duration-300 relative flex flex-col justify-between">
                <div>
                  <div className={`aspect-[4/3] w-full ${product.color} border-4 border-black flex flex-col items-center justify-center relative overflow-hidden group`}>
                    <SafeComicImage src={product.image} alt={product.name} fallbackEmoji={product.fallbackEmoji} className="w-full h-full object-cover transition-transform duration-300 transform group-hover:scale-110" containerColor={product.color} />
                    <div className={`absolute top-3 left-3 font-black px-3 py-1 text-xs border-2 border-black transform -rotate-12 ${product.badgeColor} z-10 shadow-sm`}>{product.badge}</div>
                    <div className="absolute bottom-3 right-3 bg-black text-white font-black text-xs px-2 py-1 z-10 border border-white">{product.category}</div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <h3 className="font-black text-2xl tracking-tight leading-none text-zinc-900">{product.name}</h3>
                    <p className="font-bold text-sm text-zinc-600 leading-relaxed line-clamp-3">{product.description}</p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t-4 border-dashed border-black flex items-center justify-between">
                  <span className="font-black text-3xl text-[#E63946] tracking-tighter">{product.price}</span>
                  <button className="bg-[#111111] text-white font-black text-sm px-4 py-2 border-2 border-black hover:bg-[#E63946] hover:text-white transition-colors">DETAIL ▶</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-20 bg-[#F1FA8C] text-[#111111] border-b-8 border-black relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="border-8 border-black bg-white p-4 comic-shadow transform -rotate-2">
                <div className="aspect-[4/3] bg-zinc-800 border-4 border-black relative overflow-hidden shadow-inner">
                  <SafeComicImage src="/ABOUT.jpg" alt="RUSTY POP VINTAGE Storefront" fallbackEmoji="🏪" className="w-full h-full object-cover" containerColor="bg-neutral-800" />
                  <div className="absolute bottom-4 right-4 bg-[#E63946] text-white font-black px-3 py-1 border-2 border-white transform rotate-3 z-10 shadow-md">TOKYO SHIBUYA DISTRICT</div>
                </div>
                <div className="mt-4 font-bold">
                  <p className="text-xs text-zinc-500">PHOTO: RUSTY POP STORE FRONT (11:00-20:00 OPEN)</p>
                  <p className="text-xl font-black mt-1 text-zinc-900">路地裏に輝くアメリカンネオンと秘密基地</p>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-6 z-10 bg-black text-white font-black text-3xl px-4 py-2 border-4 border-white transform rotate-12">CRACK!</div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div className="bg-[#E63946] text-white font-black text-2xl px-6 py-2 border-4 border-black inline-block transform -rotate-1">OUR STORY</div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none text-black">「RUSTY POP VINTAGE」へようこそ！</h2>
              <p className="text-lg font-bold leading-relaxed text-zinc-800">
                私たちは、単に古い衣服を売る店ではありません。アメリカ各地を巡り、歴史やカルチャー、作り手の魂を感じるヴィンテージウェアを厳選しています。古着をクローゼットに加えることで、あなたのファッションストーリーがさらに豊かになることを願っています。
              </p>
              <div className="relative bg-white border-8 border-black p-6 md:p-8 comic-shadow">
                <div className="absolute -left-8 top-10 w-0 h-0 border-r-[32px] border-r-black border-b-[32px] border-b-transparent" />
                <div className="absolute -left-5 top-[44px] w-0 h-0 border-r-[20px] border-r-white border-b-[20px] border-b-transparent" />
                <p className="font-bold text-lg md:text-xl text-zinc-900 leading-relaxed italic">
                  「アメカジ古着との出会いは、運命の一期一会。ビギナーの方から、コアなデニムフリークまで、どんな方でも気軽に扉をたたいてみてください。最高の相棒を一緒に探しましょう！」
                </p>
                <div className="text-right mt-4 font-black text-md text-[#E63946]">— 店主 JACK (古着歴 25年)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACCESS & MAP */}
      <section id="access" className="py-20 bg-[#FDFBF7] border-b-8 border-black relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-8">
              <div className="bg-black text-[#F1FA8C] font-black text-2xl px-6 py-2 border-4 border-black inline-block transform -rotate-2 shadow-md">SHOP INFO</div>
              <h2 className="text-4xl md:text-5xl font-black text-black">COME ON OVER!</h2>
              <div className="bg-white border-8 border-black p-6 space-y-6 comic-shadow">
                <div className="border-b-4 border-dashed border-black pb-4">
                  <span className="text-[#E63946] font-black text-md block">ADDRESS</span>
                  <span className="font-black text-xl md:text-2xl mt-1 block">〒150-XXXX 東京都渋谷区神南 9-9-9 コミックビル 1F</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b-4 border-dashed border-black pb-4">
                  <div>
                    <span className="text-[#1D3557] font-black text-md block">OPEN HOURS</span>
                    <span className="font-black text-xl mt-1 block">11:00 AM - 8:00 PM</span>
                  </div>
                  <div>
                    <span className="text-[#1D3557] font-black text-md block">REGULAR HOLIDAY</span>
                    <span className="font-black text-xl mt-1 block text-[#E63946]">水曜日 [WEDNESDAY]</span>
                  </div>
                </div>
                <div>
                  <span className="text-emerald-600 font-black text-md block">NEAREST STATION</span>
                  <p className="font-black text-lg md:text-xl mt-1 leading-snug">JR山手線・埼京線 <span className="underline decoration-double decoration-red-500">渋谷駅 ハチ公口 徒歩5分</span></p>
                  <p className="font-bold text-sm text-zinc-600 mt-2">※ファイヤー通りを越えて少し右に入った、赤いドラム缶が目印の路面店です！</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border-8 border-black bg-white p-4 comic-shadow transform rotate-1 relative">
                <div className="absolute top-8 left-8 z-10 bg-[#E63946] text-white font-black px-4 py-2 border-4 border-black transform -rotate-12 text-lg">YOU ARE HERE!</div>
                <div className="aspect-[4/3] bg-[#E2D2B5] border-4 border-black relative flex flex-col items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 comic-dot-bg opacity-20" />
                  <div className="absolute top-1/2 left-0 right-0 h-8 bg-[#111111] opacity-20 transform -rotate-12" />
                  <div className="absolute top-0 bottom-0 left-1/3 w-8 bg-[#111111] opacity-20 transform rotate-12" />
                  <div className="relative z-20 text-center">
                    <span className="text-6xl filter drop-shadow-[3px_3px_0px_#111111] animate-bounce block select-none">📍</span>
                    <span className="bg-black text-white font-black text-xs px-2 py-1 mt-2 inline-block border border-white">RUSTY POP VINTAGE</span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-zinc-700 text-white font-black text-xs px-2 py-1 border border-black">JR SHIBUYA STA.</div>
                </div>
                <p className="text-center mt-3 font-bold text-xs text-zinc-500">※実在しない架空店舗のため、実際にお越しになられぬようご注意ください。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111111] text-white border-t-8 border-black py-12 relative overflow-hidden">
        <div className="absolute inset-0 comic-dot-bg opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-1">
                <span className="font-black text-2xl bg-[#E63946] text-white px-2 py-1 border-4 border-black transform -rotate-3">RUSTY</span>
                <span className="font-black text-2xl bg-[#F1FA8C] text-[#111111] px-2 py-1 border-4 border-black transform rotate-6">POP</span>
              </div>
              <p className="font-black text-lg text-[#F1FAEE]">OLD CLOTHES, NEW STORY.</p>
              <p className="text-sm text-zinc-400 max-w-sm font-bold">私たちが厳選した一着が、あなたの新しい物語の一部になりますように。</p>
            </div>

            <div className="md:col-span-3 space-y-4">
              <h3 className="font-black text-lg text-[#F1FA8C] tracking-wider">NAVIGATION</h3>
              <ul className="space-y-2 font-bold text-sm">
                <li><a href="#" className="hover:text-[#E63946] transition-colors">▶ TOP</a></li>
                <li><a href="#concept" className="hover:text-[#E63946] transition-colors">▶ CONCEPT</a></li>
                <li><a href="#items" className="hover:text-[#E63946] transition-colors">▶ ITEMS</a></li>
                <li><a href="#about" className="hover:text-[#E63946] transition-colors">▶ ABOUT SHOP</a></li>
                <li><a href="#access" className="hover:text-[#E63946] transition-colors">▶ ACCESS</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h3 className="font-black text-lg text-[#E63946] tracking-wider">FOLLOW OUR GEAR</h3>
              <p className="text-xs text-zinc-400 font-bold">インスタグラムにて、毎日新入荷アイテム情報を発信中！</p>
              <div className="flex space-x-3 pt-2">
                {['INSTAGRAM', 'TWITTER', 'FACEBOOK'].map((sns) => (
                  <button key={sns} className="bg-zinc-800 text-white hover:bg-[#F1FA8C] hover:text-[#111111] font-black text-xs px-3 py-2 border-2 border-black transition-all transform hover:-translate-y-1">{sns}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t-2 border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-500 font-bold">&copy; 2026 RUSTY POP VINTAGE. All Rights Reserved.</p>
            <div className="bg-[#1D3557] border-4 border-black px-4 py-2 text-center transform -rotate-1 comic-shadow-sm">
              <p className="text-xs font-black text-[#F1FA8C]">🎨 HIto-Oshi ホームページ制作実績 サンプル</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}