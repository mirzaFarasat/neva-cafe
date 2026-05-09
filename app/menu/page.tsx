'use client'
import { useState, useMemo, useEffect } from 'react'
import { useLang } from '@/lib/LangContext'

/* ─────────────────────────────────────────────
   DATA — all 200+ real products
───────────────────────────────────────────── */
type Product = { name: string; price: number }
type Category = { id: string; tr: string; en: string; tag: string; products: Product[] }

const CATEGORIES: Category[] = [
  {
    id: 'hot', tr: 'Sıcak İçecekler', en: 'Hot Drinks', tag: '☕',
    products: [
      { name: 'Turkish Coffee', price: 110 }, { name: 'Tea', price: 30 },
      { name: 'Double Tea', price: 65 }, { name: 'Hot Chocolate', price: 145 },
      { name: 'Americano', price: 125 }, { name: 'Espresso', price: 120 },
      { name: 'Latte', price: 145 }, { name: 'Mocha', price: 155 },
      { name: 'Mastic Turkish Coffee', price: 125 }, { name: 'Dibek Turkish Coffee', price: 110 },
      { name: 'Menengiç Coffee', price: 115 }, { name: 'Ottoman Coffee', price: 120 },
      { name: 'Salep', price: 125 }, { name: 'White Chocolate', price: 120 },
      { name: 'Filter Coffee', price: 145 }, { name: 'Large Pot Teapot', price: 260 },
      { name: 'Small Pot Teapot', price: 230 }, { name: 'Honey Milk', price: 105 },
      { name: 'Double Turkish Coffee', price: 135 }, { name: 'Turkish Coffee with Milk', price: 115 },
      { name: 'Macchiato', price: 110 }, { name: 'Flat White', price: 135 },
      { name: 'Cortado', price: 135 }, { name: 'Cappuccino', price: 135 },
      { name: 'White Mocha', price: 140 }, { name: 'Caramel Macchiato', price: 140 },
      { name: 'Berry White Mocha', price: 140 }, { name: 'Nescafe with Milk', price: 145 },
      { name: 'Plain Nescafe', price: 110 }, { name: 'Double Pistacia', price: 135 },
      { name: 'Turkish Coffee with Double Milk', price: 145 }, { name: 'Double Mastic Coffee', price: 145 },
    ],
  },
  {
    id: 'cold_coffee', tr: 'Soğuk Kahveler', en: 'Cold Coffees', tag: '🧊',
    products: [
      { name: 'Ice Americano', price: 150 }, { name: 'Ice Mocha', price: 145 },
      { name: 'Ice Latte', price: 145 }, { name: 'Affogato', price: 165 },
      { name: 'Ice Caramel Macchiato', price: 135 }, { name: 'Ice Berry White Mocha', price: 135 },
      { name: 'Ice White Mocha', price: 135 }, { name: 'Caramel Frappuccino', price: 160 },
    ],
  },
  {
    id: 'frappe', tr: 'Frappe', en: 'Frappe', tag: '🥤',
    products: [
      { name: 'Frappe - Vanilla', price: 180 }, { name: 'Frappe - Chocolate', price: 180 },
      { name: 'Frappe - Caramel', price: 180 },
    ],
  },
  {
    id: 'frappuccino', tr: 'Frappuccino', en: 'Frappuccino', tag: '☕',
    products: [
      { name: 'Frappuccino - Vanilla', price: 155 }, { name: 'Frappuccino - Chocolate', price: 155 },
      { name: 'Frappuccino - Caramel', price: 155 },
    ],
  },
  {
    id: 'herbal', tr: 'Bitki Çayları', en: 'Herbal Teas', tag: '🌿',
    products: [
      { name: 'Green Tea', price: 120 }, { name: 'Sage', price: 120 },
      { name: 'Fennel Tea', price: 120 }, { name: 'Winter Tea', price: 120 },
      { name: 'Peppermint and Lemon', price: 120 }, { name: 'Apple and Cinnamon Tea', price: 120 },
      { name: 'Linden', price: 120 }, { name: 'Chamomile Tea', price: 120 },
    ],
  },
  {
    id: 'cold', tr: 'Soğuk İçecekler', en: 'Cold Drinks', tag: '🥤',
    products: [
      { name: 'Coca Cola', price: 85 }, { name: 'Coca-Cola Zero', price: 85 },
      { name: 'Redbull', price: 135 }, { name: 'Lipton Ice Tea - Peach', price: 80 },
      { name: 'Lipton Ice Tea - Mango', price: 80 }, { name: 'Lipton Ice Tea - Lemon', price: 80 },
      { name: 'Lipton Ice Tea - Exotic Fruits', price: 85 }, { name: 'Plain Soda', price: 50 },
      { name: 'Fruit Soda', price: 65 }, { name: 'Churchill', price: 90 },
      { name: 'Pepsi', price: 85 }, { name: 'Sprite', price: 85 },
      { name: 'Coca-Cola Light', price: 85 }, { name: 'Cappy - Peach', price: 85 },
      { name: 'Cappy - Apricot', price: 85 }, { name: 'Cappy - Orange', price: 85 },
      { name: 'Cappy - Cherry', price: 85 }, { name: 'Fanta', price: 85 },
      { name: 'Lemonade', price: 110 }, { name: 'Orange Juice', price: 110 },
      { name: 'Frutti Extra', price: 95 }, { name: 'Lemonade - Watermelon', price: 125 },
      { name: 'Adana Banana Milk', price: 135 }, { name: 'Ayran', price: 100 },
      { name: 'Blackberry Lemonade', price: 100 },
    ],
  },
  {
    id: 'milkshake', tr: 'Milkshake', en: 'Milkshakes', tag: '🥛',
    products: [
      { name: 'Milkshake - Chocolate', price: 145 }, { name: 'Milkshake - Vanilla', price: 150 },
      { name: 'Milkshake - Strawberry', price: 160 }, { name: 'Milkshake - Caramel', price: 135 },
      { name: 'Tropical', price: 175 },
    ],
  },
  {
    id: 'frozen', tr: 'Frozen', en: 'Frozen', tag: '❄️',
    products: [
      { name: 'Frozen - Strawberry', price: 170 }, { name: 'Frozen - Apple', price: 170 },
      { name: 'Frozen - Peach', price: 170 }, { name: 'Frozen - Melon', price: 170 },
      { name: 'Frozen - Watermelon', price: 170 }, { name: 'Frozen - Forest Fruit', price: 170 },
    ],
  },
  {
    id: 'smoothie', tr: 'Smoothie', en: 'Smoothies', tag: '🍓',
    products: [
      { name: 'Smoothie - Forest Fruit', price: 180 },
      { name: 'Smoothie - Peach', price: 180 },
      { name: 'Smoothie - Strawberry', price: 180 },
    ],
  },
  {
    id: 'cocktails', tr: 'Soğuk Kokteyller', en: 'Cold Cocktails', tag: '🍹',
    products: [
      { name: 'Mojito - Non', price: 155 }, { name: 'Mojito - Forest Fruit', price: 175 },
      { name: 'Mojito - Mango', price: 175 }, { name: 'Mojito - Strawberry', price: 170 },
      { name: 'Mojito - Apple', price: 160 }, { name: 'Redbull Mojito Non', price: 175 },
      { name: 'Redbull Forest Fruit Mojito', price: 195 }, { name: 'Redbull Mojito Mango', price: 190 },
      { name: 'Red Bull Strawberry Mojito', price: 190 }, { name: 'Red Bull Mojito Apple', price: 190 },
      { name: 'Barbie', price: 175 }, { name: 'Hawaii', price: 175 },
      { name: 'Bubble Tea', price: 200 }, { name: 'Bubble Gum', price: 195 },
      { name: 'Pineapple Cocktail', price: 235 },
    ],
  },
  {
    id: 'desserts', tr: 'Tatlı Çeşitleri', en: 'Dessert Varieties', tag: '🍰',
    products: [
      { name: 'Tiramisu', price: 240 }, { name: 'Soufflé', price: 185 },
      { name: 'San Sebastian', price: 310 }, { name: 'Redvelvet', price: 255 },
      { name: 'Great Magnolia', price: 185 }, { name: 'White Profiteroles', price: 245 },
      { name: 'Pistachio Dream', price: 255 }, { name: 'Lemon Cheesecake', price: 200 },
      { name: 'Raspberry Cheesecake', price: 200 }, { name: 'Mono Latte', price: 225 },
      { name: 'Blueberry', price: 225 }, { name: 'Mosaic Cake', price: 235 },
      { name: 'Black Profiteroles', price: 245 }, { name: 'Forest Fruit', price: 235 },
      { name: 'Waffle', price: 255 }, { name: 'Ice Cream Waffles', price: 260 },
      { name: 'Scoop of Ice Cream', price: 40 }, { name: 'Cup Ice Cream', price: 145 },
    ],
  },
  {
    id: 'breakfast', tr: 'Kahvaltı & Akşam', en: 'Breakfast and Dinner', tag: '🍳',
    products: [
      { name: 'Little Menemen', price: 145 }, { name: 'Gözleme with Cheese', price: 175 },
      { name: 'Buffet Breakfast', price: 395 }, { name: 'Breakfast Plate', price: 255 },
      { name: 'Soup', price: 95 }, { name: 'Minced Meat Gözleme', price: 200 },
      { name: 'Mixed Pancakes', price: 185 }, { name: 'Neva Special Gözleme', price: 210 },
      { name: 'Great Menemen', price: 165 }, { name: "Children's Breakfast Plate", price: 200 },
      { name: 'Sausage and Egg', price: 215 }, { name: 'Fried Eggs', price: 135 },
      { name: 'Kayseri Yağlaması', price: 250 }, { name: 'Stuffed Meatballs', price: 150 },
      { name: 'Velibah', price: 120 }, { name: 'Kayseri Roast Meat', price: 325 },
      { name: 'Kayseri Ravioli', price: 225 }, { name: 'Tray Dumplings', price: 235 },
      { name: 'Stuffed Grape Leaves', price: 115 },
    ],
  },
  {
    id: 'chicken', tr: 'Tavada Tavuk', en: 'Pan-fried Chicken', tag: '🍗',
    products: [
      { name: 'Chicken with Thyme', price: 275 }, { name: 'Chicken with Curry Sauce', price: 270 },
      { name: 'Chicken with Soy Sauce', price: 315 }, { name: 'Creamy Chicken', price: 275 },
      { name: 'Soy Sauce Chicken Pasta — Menu 1', price: 365 },
      { name: 'Curry Sauce Chicken Pasta — Menu 2', price: 355 },
      { name: 'Mushroom Chicken Pasta — Menu 5', price: 365 },
      { name: 'Thyme Chicken Pasta — Menu 3', price: 340 },
      { name: 'Creamy Chicken Pasta — Menu 4', price: 350 },
    ],
  },
  {
    id: 'pasta', tr: 'Pasta', en: 'Pasta', tag: '🍝',
    products: [
      { name: 'Penne Arabiata', price: 225 }, { name: 'Pasta with Curry Sauce', price: 175 },
      { name: 'Creamy Mushroom Pasta', price: 225 }, { name: 'Creamy Pasta', price: 155 },
      { name: 'Pasta with Soy Sauce', price: 185 },
    ],
  },
  {
    id: 'salads', tr: 'Salatalar', en: 'Salads', tag: '🥗',
    products: [
      { name: 'Tuna Salad', price: 225 }, { name: 'Schnitzel Salad', price: 185 },
      { name: 'Chicken Salad', price: 245 }, { name: 'Seasonal Salad', price: 145 },
      { name: "Shepherd's Salad", price: 135 },
    ],
  },
  {
    id: 'fastfood', tr: 'Fast Food', en: 'Fast Food', tag: '🍔',
    products: [
      { name: 'Hamburger', price: 325 }, { name: 'Cheese Toast', price: 150 },
      { name: 'Nuggets', price: 135 }, { name: 'Onion Rings', price: 120 },
      { name: 'Chips', price: 145 }, { name: 'Neva Special Toast', price: 160 },
      { name: 'Mixed Toast', price: 185 }, { name: 'Mixed Pancakes', price: 185 },
      { name: 'Flatbread with Tulum Cheese', price: 165 }, { name: 'Spinach Flatbread', price: 150 },
      { name: 'Potato Flatbread', price: 145 }, { name: 'Meatball Sandwich', price: 155 },
      { name: 'Sausage Sandwich', price: 170 },
    ],
  },
  {
    id: 'snacks', tr: 'Atıştırmalıklar', en: 'Snacks', tag: '🍿',
    products: [
      { name: 'Onion Rings', price: 110 }, { name: 'Katmer Plate', price: 165 },
    ],
  },
  {
    id: 'today', tr: 'Günün Menüsü', en: "Today's Menu", tag: '⭐',
    products: [
      { name: 'Menu of the Day 1', price: 370 }, { name: 'Menu of the Day 2', price: 355 },
    ],
  },
  {
    id: 'neva_spec', tr: 'NEVA Özel', en: 'NEVA Special', tag: '✨',
    products: [
      { name: 'BAYFREEZE', price: 360 }, { name: 'Pineapple Cocktail', price: 240 },
      { name: 'REDKIT', price: 220 },
    ],
  },
  {
    id: 'extras', tr: 'Ekstralar & Parti', en: 'Extras & Party', tag: '➕',
    products: [
      { name: 'Chestnut', price: 210 }, { name: 'Greater Egypt', price: 135 },
      { name: 'Milk Pot', price: 35 }, { name: 'Extra Shot Espresso', price: 40 },
      { name: 'Large Snack Plate', price: 235 }, { name: 'Small Fruit Plate', price: 210 },
      { name: 'Fruit Plate (Large)', price: 300 }, { name: 'Large Core Plate', price: 180 },
      { name: 'Extra Chocolate', price: 50 }, { name: 'Extra Honey', price: 50 },
      { name: 'Dried Roses', price: 150 }, { name: 'Volcano', price: 150 },
      { name: 'Firecracker Wire', price: 40 }, { name: 'Confetti', price: 200 },
      { name: 'Squib', price: 150 }, { name: 'Service Charge', price: 200 },
      { name: 'Torch', price: 150 }, { name: 'Candle', price: 25 },
      { name: 'Balloon', price: 25 },
    ],
  },
]

type SortMode = 'default' | 'asc' | 'desc' | 'az'

/* ─────────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────────── */
export default function MenuPage() {
  const { t } = useLang()
  const [activeCat, setActiveCat] = useState('hot')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortMode>('default')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const selectCat = (id: string) => {
    setActiveCat(id)
    setSearch('')
    setSort('default')
    setMobileNavOpen(false)
  }

  const category = CATEGORIES.find(c => c.id === activeCat)!

  const products = useMemo(() => {
    let items = [...category.products]
    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(p => p.name.toLowerCase().includes(q))
    }
    if (sort === 'asc')  items.sort((a, b) => a.price - b.price)
    if (sort === 'desc') items.sort((a, b) => b.price - a.price)
    if (sort === 'az')   items.sort((a, b) => a.name.localeCompare(b.name))
    return items
  }, [activeCat, search, sort])

  const totalProducts = CATEGORIES.reduce((s, c) => s + c.products.length, 0)

  useEffect(() => {
    const handler = () => { if (window.innerWidth > 900) setMobileNavOpen(false) }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return (
    <>
      {/* ── HERO ── */}
      <section className="mnu-hero">
        <div className="mnu-hero-bg" />
        <div className="mnu-hero-overlay" />
        <div className="mnu-hero-stripe" />
        <div className="mnu-hero-content">
          <p className="mnu-hero-eyebrow">
            <span className="mnu-hero-rule" />
            Neva Cafe Restaurant
          </p>
          <h1 className="mnu-hero-title"
            dangerouslySetInnerHTML={{ __html: t('Bizim <em>Menümüz</em>', 'Our <em>Menu</em>') }} />
          <p className="mnu-hero-sub">
            {t(
              `${totalProducts}+ ürün · 20 kategori · Her gün taze`,
              `${totalProducts}+ items · 20 categories · Fresh daily`
            )}
          </p>
        </div>
      </section>

      {/* ── MOBILE SEARCH BAR ── */}
      <div className="mnu-mobile-search-bar">
        <div className="mnu-mobile-search-inner">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden>
            <circle cx="6.5" cy="6.5" r="5" stroke="rgba(255,255,255,.45)" strokeWidth="1.5"/>
            <path d="M10.5 10.5 14 14" stroke="rgba(255,255,255,.45)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            className="mnu-mobile-search-input"
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t('Ürün ara…', 'Search items…')}
            aria-label={t('Ürün ara', 'Search items')}
          />
          {search && (
            <button className="mnu-mobile-search-clear" onClick={() => setSearch('')} aria-label="Clear">✕</button>
          )}
        </div>
      </div>

      {/* ── MOBILE CHIP BAR ── */}
      <div className="mnu-chip-bar" role="tablist" aria-label={t('Kategoriler', 'Categories')}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            role="tab"
            aria-selected={cat.id === activeCat}
            className={`mnu-chip${cat.id === activeCat ? ' is-active' : ''}`}
            onClick={() => selectCat(cat.id)}
          >
            <span aria-hidden>{cat.tag}</span>
            <span>{t(cat.tr, cat.en)}</span>
            <span className="mnu-chip-count">{cat.products.length}</span>
          </button>
        ))}
      </div>

      {/* ── MAIN LAYOUT ── */}
      <div className="mnu-layout">

        {/* Mobile toggle */}
        <button
          className="mnu-mobile-btn"
          onClick={() => setMobileNavOpen(o => !o)}
          aria-label="Toggle categories"
        >
          <span className="mnu-mobile-label">
            {category.tag}  {t(category.tr, category.en)}
          </span>
          <span className="mnu-mobile-count">
            {category.products.length} {t('ürün', 'items')}
          </span>
          <span className="mnu-mobile-chevron" aria-hidden>
            {mobileNavOpen ? '▴' : '▾'}
          </span>
        </button>

        {/* Sidebar */}
        <aside className={`mnu-sidebar${mobileNavOpen ? ' is-open' : ''}`}>
          <div className="mnu-sidebar-head">
            <span className="mnu-sidebar-label">{t('Kategoriler', 'Categories')}</span>
            <span className="mnu-sidebar-count">{totalProducts} {t('ürün', 'items')}</span>
          </div>
          <nav>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className={`mnu-cat${cat.id === activeCat ? ' is-active' : ''}`}
                onClick={() => selectCat(cat.id)}
              >
                <span className="mnu-cat-icon" aria-hidden>{cat.tag}</span>
                <span className="mnu-cat-name">{t(cat.tr, cat.en)}</span>
                <span className="mnu-cat-pill">{cat.products.length}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <section className="mnu-content">

          {/* Mobile category header */}
          <div className="mnu-mobile-cat-header">
            <div>
              <p className="mnu-mobile-cat-title">
                {category.tag} {t(category.tr, category.en)}
              </p>
              <p className="mnu-mobile-cat-meta">
                {products.length === category.products.length
                  ? `${category.products.length} ${t('ürün', 'items')}`
                  : `${products.length} / ${category.products.length} ${t('ürün', 'items')}`}
              </p>
            </div>
            <select
              className="mnu-mobile-sort"
              value={sort}
              onChange={e => setSort(e.target.value as SortMode)}
              aria-label={t('Sıralama', 'Sort')}
            >
              <option value="default">{t('Sıralama', 'Sort')}</option>
              <option value="asc">{t('Fiyat ↑', 'Price ↑')}</option>
              <option value="desc">{t('Fiyat ↓', 'Price ↓')}</option>
              <option value="az">A → Z</option>
            </select>
          </div>

          {/* Desktop header row */}
          <div className="mnu-content-head">
            <div className="mnu-content-title-wrap">
              <h2 className="mnu-content-title">
                {category.tag} {t(category.tr, category.en)}
              </h2>
              <p className="mnu-content-meta">
                {products.length === category.products.length
                  ? `${category.products.length} ${t('ürün', 'items')}`
                  : `${products.length} / ${category.products.length} ${t('ürün', 'items')}`}
              </p>
            </div>
            <div className="mnu-controls">
              <div className="mnu-search-wrap">
                <svg className="mnu-search-icon" width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <input
                  className="mnu-search"
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder={t('Ürün ara…', 'Search…')}
                  aria-label={t('Ürün ara', 'Search items')}
                />
                {search && (
                  <button className="mnu-search-x" onClick={() => setSearch('')} aria-label="Clear">✕</button>
                )}
              </div>
              <select
                className="mnu-sort"
                value={sort}
                onChange={e => setSort(e.target.value as SortMode)}
                aria-label={t('Sıralama', 'Sort')}
              >
                <option value="default">{t('Sıralama', 'Sort by')}</option>
                <option value="asc">{t('Fiyat ↑', 'Price ↑')}</option>
                <option value="desc">{t('Fiyat ↓', 'Price ↓')}</option>
                <option value="az">A → Z</option>
              </select>
            </div>
          </div>

          {/* Products */}
          {products.length > 0 ? (
            <>
              {/* DESKTOP GRID */}
              <ul className="mnu-grid" role="list">
                {products.map((p, i) => {
                  const isSpecial = activeCat === 'today' || activeCat === 'neva_spec'
                  return (
                    <li key={`grid-${activeCat}-${i}`} className="mnu-card">
                      {isSpecial && (
                        <span className="mnu-card-badge">
                          {activeCat === 'today' ? t('Bugün', 'Today') : 'Neva'}
                        </span>
                      )}
                      <span className="mnu-card-name">{p.name}</span>
                      <span className="mnu-card-price">
                        <span className="mnu-card-price-num">{p.price.toLocaleString('tr-TR')}</span>
                        <span className="mnu-card-price-tl">TL</span>
                      </span>
                    </li>
                  )
                })}
              </ul>

              {/* MOBILE ROW LIST */}
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }} role="list">
                {products.map((p, i) => {
                  const isSpecial = activeCat === 'today' || activeCat === 'neva_spec'
                  return (
                    <li key={`row-${activeCat}-${i}`} className="mnu-row">
                      <div className="mnu-row-info">
                        {isSpecial && (
                          <span className="mnu-row-badge">
                            {activeCat === 'today' ? t('Bugün', 'Today') : 'Neva'}
                          </span>
                        )}
                        <p className="mnu-row-name">{p.name}</p>
                      </div>
                      <div className="mnu-row-price" aria-label={`${p.price} TL`}>
                        <span className="mnu-row-price-num">{p.price.toLocaleString('tr-TR')}</span>
                        <span className="mnu-row-price-tl">TL</span>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </>
          ) : (
            <div className="mnu-empty" role="status">
              <p className="mnu-empty-msg">
                {t(`"${search}" bulunamadı`, `No results for "${search}"`)}
              </p>
              <button className="mnu-empty-btn" onClick={() => setSearch('')}>
                {t('Aramayı temizle', 'Clear search')}
              </button>
            </div>
          )}
        </section>
      </div>

            {/* ── RESERVATION BANNER ── */}
      <div className="mnu-reserve">
        <div className="mnu-reserve-pattern" />
        <div className="mnu-reserve-body">
          <p className="section-label section-label-center section-label-gold">
            {t('Rezervasyon', 'Reservation')}
          </p>
          <h2 className="mnu-reserve-title"
            dangerouslySetInnerHTML={{ __html: t(
              'Masanızı <em>Ayırtın</em>',
              'Reserve <em>Your Table</em>'
            )}} />
          <p className="mnu-reserve-sub">
            {t(
              'Özel günler ve büyük gruplar için önceden rezervasyon önerilir.',
              'Advance reservation recommended for special occasions and large groups.'
            )}
          </p>
          <div className="mnu-reserve-ctas">
            <a href="tel:+905060666206" className="btn-primary">
              <span>{t('Hemen Ara', 'Call Now')}</span>
            </a>
            <a
              href="https://www.instagram.com/nevacafekayseri/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              {t("Instagram'dan Yaz", 'Message on Instagram')}
            </a>
          </div>
        </div>
      </div>

      {/* ── ALL STYLES (scoped) ── */}
      <style>{`
        /* HERO */
        .mnu-hero {
          height: 52vh; min-height: 360px;
          position: relative; overflow: hidden;
          display: flex; align-items: flex-end;
          padding: 0 5vw 4rem;
        }
        .mnu-hero-bg {
          position: absolute; inset: 0;
          background: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=85')
            center / cover no-repeat;
        }
        .mnu-hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top,
            rgba(26,26,24,.97) 0%,
            rgba(26,26,24,.6) 55%,
            rgba(26,26,24,.18) 100%);
        }
        .mnu-hero-stripe {
          position: absolute; right: 0; top: 0; bottom: 0; width: 5px;
          background: repeating-linear-gradient(
            180deg, var(--rust) 0, var(--rust) 36px,
            transparent 36px, transparent 72px);
          opacity: .7;
        }
        .mnu-hero-content { position: relative; z-index: 2; }
        .mnu-hero-eyebrow {
          font-family: var(--font-dm-sans); font-size: .68rem;
          letter-spacing: .25em; text-transform: uppercase;
          color: var(--gold); margin: 0 0 .9rem;
          display: flex; align-items: center; gap: 12px;
          opacity: 0; animation: fadeUp .7s .3s forwards;
        }
        .mnu-hero-rule {
          width: 28px; height: 1px; background: var(--gold);
          display: inline-block; flex-shrink: 0;
        }
        .mnu-hero-title {
          font-family: var(--font-playfair);
          font-size: clamp(2.4rem, 6vw, 5rem);
          font-weight: 900; color: white; line-height: 1.05;
          margin: 0 0 .8rem;
          opacity: 0; animation: fadeUp .8s .5s forwards;
        }
        .mnu-hero-title em { font-style: italic; color: var(--rust); }
        .mnu-hero-sub {
          font-family: var(--font-cormorant); font-size: 1.05rem;
          font-weight: 300; color: rgba(255,255,255,.5); margin: 0;
          opacity: 0; animation: fadeUp .7s .75s forwards;
        }

        /* LAYOUT */
        .mnu-layout {
          display: grid;
          grid-template-columns: 240px 1fr;
          grid-template-rows: auto 1fr;
          min-height: 72vh;
          background: var(--warm-white);
        }

        /* MOBILE TOGGLE — hidden on desktop */
        .mnu-mobile-btn {
          display: none;
          grid-column: 1 / -1;
          grid-row: 1;
        }

        /* SIDEBAR */
        .mnu-sidebar {
          grid-column: 1; grid-row: 1 / 3;
          background: var(--charcoal);
          border-right: 1px solid rgba(255,255,255,.06);
          position: sticky; top: 80px;
          height: calc(100vh - 80px);
          overflow-y: auto; overflow-x: hidden;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,.1) transparent;
        }
        .mnu-sidebar::-webkit-scrollbar { width: 3px; }
        .mnu-sidebar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,.1); border-radius: 2px;
        }
        .mnu-sidebar-head {
          position: sticky; top: 0; z-index: 1;
          background: var(--charcoal);
          padding: 1.5rem 1.4rem 1rem;
          border-bottom: 1px solid rgba(255,255,255,.05);
          display: flex; align-items: center; justify-content: space-between;
        }
        .mnu-sidebar-label {
          font-family: var(--font-dm-sans); font-size: .58rem;
          font-weight: 500; letter-spacing: .24em; text-transform: uppercase;
          color: rgba(255,255,255,.25);
        }
        .mnu-sidebar-count {
          font-family: var(--font-dm-sans); font-size: .6rem;
          color: rgba(255,255,255,.18);
        }

        /* Category buttons */
        .mnu-cat {
          width: 100%; display: flex; align-items: center; gap: 9px;
          padding: 10px 1.4rem;
          background: none; border: none;
          border-left: 2.5px solid transparent;
          font-family: var(--font-dm-sans); font-size: .8rem;
          color: rgba(255,255,255,.42); cursor: pointer; text-align: left;
          transition: background .18s, color .18s, border-color .18s;
        }
        .mnu-cat:hover {
          background: rgba(255,255,255,.04);
          color: rgba(255,255,255,.78);
        }
        .mnu-cat.is-active {
          background: rgba(192,68,26,.15);
          color: white;
          border-left-color: var(--rust);
        }
        .mnu-cat-icon {
          font-size: 13px; flex-shrink: 0;
          width: 18px; text-align: center;
        }
        .mnu-cat-name { flex: 1; line-height: 1.3; }
        .mnu-cat-pill {
          font-size: .62rem; background: rgba(255,255,255,.08);
          color: rgba(255,255,255,.28); padding: 2px 7px;
          border-radius: 20px; flex-shrink: 0;
        }
        .mnu-cat.is-active .mnu-cat-pill {
          background: rgba(192,68,26,.3);
          color: rgba(255,255,255,.75);
        }

        /* CONTENT */
        .mnu-content {
          grid-column: 2; grid-row: 1 / 3;
          padding: 3.2rem 3.5rem 5rem;
          min-width: 0;
        }
        .mnu-content-head {
          display: flex; align-items: flex-start;
          justify-content: space-between; gap: 1.5rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(0,0,0,.07);
        }
        .mnu-content-title-wrap { min-width: 0; }
        .mnu-content-title {
          font-family: var(--font-playfair);
          font-size: clamp(1.35rem, 2.5vw, 1.9rem);
          font-weight: 700; color: var(--charcoal);
          line-height: 1.2; margin: 0 0 .25rem;
        }
        .mnu-content-meta {
          font-family: var(--font-dm-sans); font-size: .7rem;
          color: var(--stone); margin: 0;
        }

        /* Controls */
        .mnu-controls {
          display: flex; gap: .7rem; align-items: stretch; flex-shrink: 0; flex-wrap: wrap;
        }
        .mnu-search-wrap {
          position: relative; display: flex; align-items: center;
        }
        .mnu-search-icon {
          position: absolute; left: 10px; color: var(--stone);
          pointer-events: none; flex-shrink: 0;
        }
        .mnu-search {
          font-family: var(--font-dm-sans); font-size: .78rem;
          background: white; border: 1px solid rgba(0,0,0,.1);
          color: var(--charcoal);
          padding: 9px 30px 9px 32px;
          outline: none; width: 195px;
          transition: border-color .22s;
        }
        .mnu-search:focus { border-color: rgba(192,68,26,.5); }
        .mnu-search::placeholder { color: var(--stone); }
        .mnu-search-x {
          position: absolute; right: 7px; background: none; border: none;
          color: var(--stone); font-size: .7rem; cursor: pointer;
          padding: 3px 5px; line-height: 1;
          transition: color .2s;
        }
        .mnu-search-x:hover { color: var(--rust); }
        .mnu-sort {
          font-family: var(--font-dm-sans); font-size: .78rem;
          background: white; border: 1px solid rgba(0,0,0,.1);
          color: var(--charcoal); padding: 9px 30px 9px 12px;
          outline: none; cursor: pointer;
          transition: border-color .22s;
          -webkit-appearance: none; appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%238c8070' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 10px center;
        }
        .mnu-sort:focus { border-color: rgba(192,68,26,.5); }

        /* PRODUCT GRID */
        .mnu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
          gap: 1rem;
          list-style: none; margin: 0; padding: 0;
        }
        .mnu-card {
          background: white;
          border: 1px solid rgba(0,0,0,.07);
          padding: 1.2rem 1.25rem 1.1rem;
          display: flex; flex-direction: column; gap: .55rem;
          position: relative; overflow: hidden;
          transition: border-color .22s, transform .22s, box-shadow .22s;
        }
        .mnu-card::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: var(--rust);
          transform: scaleX(0); transform-origin: left;
          transition: transform .32s ease;
        }
        .mnu-card:hover {
          border-color: rgba(192,68,26,.22);
          transform: translateY(-3px);
          box-shadow: 0 8px 28px rgba(0,0,0,.07);
        }
        .mnu-card:hover::before { transform: scaleX(1); }

        .mnu-card-badge {
          font-family: var(--font-dm-sans); font-size: .57rem; font-weight: 500;
          letter-spacing: .14em; text-transform: uppercase;
          color: var(--rust); background: rgba(192,68,26,.08);
          padding: 2px 8px; align-self: flex-start;
        }
        .mnu-card-name {
          font-family: var(--font-cormorant); font-size: 1.05rem;
          color: var(--dark-stone); line-height: 1.4; flex: 1;
        }
        .mnu-card-price {
          display: flex; align-items: baseline; gap: 3px; margin-top: .2rem;
        }
        .mnu-card-price-num {
          font-family: var(--font-playfair); font-size: 1.15rem;
          font-weight: 700; color: var(--rust); line-height: 1;
        }
        .mnu-card-price-tl {
          font-family: var(--font-dm-sans); font-size: .62rem;
          color: var(--stone); font-weight: 500; letter-spacing: .05em;
        }

        /* EMPTY */
        .mnu-empty {
          padding: 5rem 2rem; text-align: center;
        }
        .mnu-empty-msg {
          font-family: var(--font-cormorant); font-size: 1.1rem;
          color: var(--stone); margin-bottom: 1.5rem;
        }
        .mnu-empty-btn {
          font-family: var(--font-dm-sans); font-size: .73rem; font-weight: 500;
          letter-spacing: .12em; text-transform: uppercase;
          color: var(--rust); background: none;
          border: 1px solid var(--rust); padding: 9px 22px;
          cursor: pointer; transition: background .22s, color .22s;
        }
        .mnu-empty-btn:hover { background: var(--rust); color: white; }

        /* RESERVATION BANNER */
        .mnu-reserve {
          background: var(--charcoal); padding: 5rem 5vw;
          text-align: center; position: relative; overflow: hidden;
          border-top: 1px solid rgba(255,255,255,.06);
        }
        .mnu-reserve-pattern {
          position: absolute; inset: 0;
          background: repeating-linear-gradient(
            45deg, rgba(192,68,26,.03) 0, rgba(192,68,26,.03) 2px,
            transparent 2px, transparent 20px);
        }
        .mnu-reserve-body {
          position: relative; z-index: 1;
          max-width: 600px; margin: 0 auto;
        }
        .mnu-reserve-title {
          font-family: var(--font-playfair);
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          font-weight: 900; color: white; margin: .5rem 0 .8rem;
        }
        .mnu-reserve-title em { font-style: italic; color: var(--rust); }
        .mnu-reserve-sub {
          font-family: var(--font-cormorant); font-size: 1.05rem;
          color: rgba(255,255,255,.45); margin-bottom: 2.5rem; line-height: 1.7;
        }
        .mnu-reserve-ctas { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

        /* ── MOBILE CHIP BAR + ROW LIST — hidden on desktop ── */
        .mnu-chip-bar { display: none; }
        .mnu-row { display: none; }
        .mnu-mobile-search-bar { display: none; }
        .mnu-mobile-cat-header { display: none; }

        /* ── RESPONSIVE ── */
        @media (max-width: 768px) {

          /* compact hero banner */
          .mnu-hero {
            height: auto; min-height: 0;
            padding: 5.5rem 1.2rem 1.4rem;
          }
          .mnu-hero-title { font-size: clamp(1.7rem,8vw,2.4rem); margin-bottom: .4rem; }
          .mnu-hero-sub { font-size: .9rem; }
          .mnu-hero-eyebrow { font-size: .6rem; margin-bottom: .6rem; }

          /* single-column dark layout */
          .mnu-layout { display: flex; flex-direction: column; background: #1a1a18; }
          .mnu-sidebar { display: none !important; }
          .mnu-mobile-btn { display: none !important; }

          /* SEARCH BAR */
          .mnu-mobile-search-bar {
            display: block;
            padding: 10px 14px;
            background: #222220;
            border-bottom: 1px solid rgba(255,255,255,.06);
          }
          .mnu-mobile-search-inner {
            display: flex; align-items: center; gap: 8px;
            background: rgba(255,255,255,.07);
            border: 1px solid rgba(255,255,255,.1);
            border-radius: 8px; padding: 9px 12px;
            transition: border-color .2s;
          }
          .mnu-mobile-search-inner:focus-within {
            border-color: rgba(192,68,26,.5);
            background: rgba(255,255,255,.1);
          }
          .mnu-mobile-search-input {
            flex: 1; background: none; border: none; outline: none;
            font-family: var(--font-dm-sans); font-size: .83rem; color: white;
          }
          .mnu-mobile-search-input::placeholder { color: rgba(255,255,255,.3); }
          .mnu-mobile-search-clear {
            background: rgba(255,255,255,.12); border: none;
            border-radius: 50%; width: 18px; height: 18px;
            display: flex; align-items: center; justify-content: center;
            cursor: pointer; font-size: .6rem; color: rgba(255,255,255,.6);
          }

          /* CHIP BAR */
          .mnu-chip-bar {
            display: flex; overflow-x: auto; gap: 8px;
            padding: 10px 14px;
            background: #1e1e1c;
            border-bottom: 1px solid rgba(255,255,255,.06);
            scrollbar-width: none;
          }
          .mnu-chip-bar::-webkit-scrollbar { display: none; }
          .mnu-chip {
            display: flex; align-items: center; gap: 5px;
            padding: 6px 13px; border-radius: 20px;
            border: 1px solid rgba(255,255,255,.1);
            background: rgba(255,255,255,.06);
            white-space: nowrap; flex-shrink: 0; cursor: pointer;
            font-family: var(--font-dm-sans); font-size: .72rem;
            color: rgba(255,255,255,.55);
            transition: background .18s, border-color .18s, color .18s;
          }
          .mnu-chip.is-active {
            background: var(--rust); border-color: var(--rust);
            color: white; font-weight: 600;
          }
          .mnu-chip-count { font-size: .62rem; opacity: .6; }
          .mnu-chip.is-active .mnu-chip-count { opacity: .8; }

          /* CATEGORY HEADER */
          .mnu-mobile-cat-header {
            display: flex; align-items: center; justify-content: space-between;
            padding: 11px 16px 7px;
            background: #1a1a18;
            border-bottom: 1px solid rgba(255,255,255,.04);
          }
          .mnu-mobile-cat-title {
            font-family: var(--font-playfair); font-size: .95rem;
            font-weight: 700; color: white; margin: 0;
          }
          .mnu-mobile-cat-meta {
            font-family: var(--font-dm-sans); font-size: .62rem;
            color: rgba(255,255,255,.3); margin-top: 1px;
          }
          .mnu-mobile-sort {
            font-family: var(--font-dm-sans); font-size: .7rem;
            background: rgba(255,255,255,.07);
            border: 1px solid rgba(255,255,255,.1);
            color: rgba(255,255,255,.6);
            padding: 5px 10px; border-radius: 6px;
            outline: none; cursor: pointer;
            -webkit-appearance: none; appearance: none;
          }

          /* CONTENT AREA */
          .mnu-content { grid-column: 1; grid-row: 1; padding: 0; background: #1a1a18; min-height: 50vh; }
          .mnu-content-head { display: none !important; }
          .mnu-grid { display: none !important; }
          .mnu-empty { padding: 4rem 1.5rem; background: #1a1a18; }
          .mnu-empty-msg { color: rgba(255,255,255,.4); }
          .mnu-empty-btn { color: var(--rust); border-color: rgba(192,68,26,.4); background: rgba(192,68,26,.08); }
          .mnu-empty-btn:hover { background: var(--rust); color: white; }

          /* ROW ITEMS */
          .mnu-row {
            display: flex; align-items: center;
            justify-content: space-between;
            padding: 13px 16px;
            border-bottom: 1px solid rgba(255,255,255,.05);
            background: #1a1a18; gap: 12px;
          }
          .mnu-row-info { flex: 1; min-width: 0; }
          .mnu-row-badge {
            display: inline-block;
            font-family: var(--font-dm-sans); font-size: .56rem;
            font-weight: 600; letter-spacing: .1em; text-transform: uppercase;
            color: var(--gold); background: rgba(201,168,76,.12);
            border-radius: 4px; padding: 2px 6px; margin-bottom: 3px;
          }
          .mnu-row-name {
            font-family: var(--font-playfair); font-size: .93rem;
            font-weight: 500; color: white; line-height: 1.35;
          }
          .mnu-row-price {
            display: flex; align-items: baseline; gap: 2px;
            background: rgba(192,68,26,.14);
            border-radius: 6px; padding: 5px 10px; flex-shrink: 0;
          }
          .mnu-row-price-num {
            font-family: var(--font-playfair); font-size: 1rem;
            font-weight: 700; color: #e07050; line-height: 1;
          }
          .mnu-row-price-tl {
            font-family: var(--font-dm-sans); font-size: .58rem;
            color: rgba(255,255,255,.3); font-weight: 500;
          }

          /* reservation banner mobile */
          .mnu-reserve { padding: 3rem 1.4rem; }
          .mnu-reserve-title { font-size: 1.6rem; }
          .mnu-reserve-ctas { flex-direction: column; }
        }
      `}</style>
    </>
  )
}
