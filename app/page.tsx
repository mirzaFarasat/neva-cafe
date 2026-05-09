'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useLang } from '@/lib/LangContext'
import { useScrollReveal } from '@/lib/hooks'

const TENT_CARDS = [
  { img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=85', title: 'Çadır Konsept', desc: 'Siyah-beyaz şeritli özel çadır alanı', badge: 'Özel', large: true },
  { img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=85', title: 'Doğum Günü', desc: 'Kişiselleştirilmiş kutlama', badge: null, large: false },
  { img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=85', title: 'Kına Gecesi', desc: 'Geleneksel Türk töreni', badge: null, large: false },
  { img: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&q=85', title: 'İftar Sofrası', desc: 'Ramazan özel menüleri', badge: 'Ramazan', large: false },
  { img: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=600&q=85', title: 'Nişan & Söz', desc: 'Özel kutlama anları', badge: null, large: false },
]

const MENU_ITEMS = {
  kahvalti: [
    { name: 'Serpme Kahvaltı', desc: 'Tulum peyniri, bal-tereyağ, zeytin, yumurta çeşitleri ve çok daha fazlası', tag: 'Popüler' },
    { name: 'Menemen', desc: 'Domates, biber, yumurta — geleneksel tarif', tag: 'Klasik' },
    { name: 'Gözleme', desc: 'Peynirli, patatesli veya kıymalı seçenekler', tag: 'Taze' },
  ],
  yemekler: [
    { name: 'Kasap Köfte', desc: 'Tereyağlı pirinç pilavı ve köz patates ile', tag: 'Özel' },
    { name: 'Sac Tava', desc: 'Sebzeli, özel sos ile demir sacda pişirilir', tag: 'Ev Yapımı' },
    { name: 'Tavuk Dünyası', desc: 'Kekikli, körili veya mantarlı seçenekler', tag: 'Taze' },
  ],
  tatlilar: [
    { name: 'Sütlaç', desc: 'Fırınlanmış geleneksel Türk pirinç pudingi', tag: 'Klasik' },
    { name: 'Saray Sarması', desc: 'Şerbetli, ince yufkadan geleneksel tatlı', tag: 'Özel' },
    { name: 'Günün Tatlısı', desc: 'Her gün değişen mevsim tatlıları', tag: 'Günlük' },
  ],
  icecekler: [
    { name: 'Türk Çayı', desc: 'Demlenmiş, çift çay', tag: 'Sıcak' },
    { name: 'Ramazan Şerbeti', desc: 'Geleneksel Osmanlı şerbeti', tag: 'Özel' },
    { name: 'Türk Kahvesi', desc: 'Geleneksel pişirim, köpüklü', tag: 'Sıcak' },
  ],
}

const GALLERY_IMGS = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=85',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=85',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=85',
  'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&q=85',
  'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&q=85',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=85',
  'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=400&q=85',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=85',
  'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=400&q=85',
]

type MenuTab = 'kahvalti' | 'yemekler' | 'tatlilar' | 'icecekler'

export default function HomePage() {
  const { t } = useLang()
  const [activeTab, setActiveTab] = useState<MenuTab>('kahvalti')
  useScrollReveal()

  return (
    <>
      {/* ── HERO ── */}
      <section id="hero" style={{
        height: '100vh', minHeight: 680, position: 'relative',
        overflow: 'hidden', display: 'flex', alignItems: 'center',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1800&q=85') center/cover no-repeat",
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(105deg,rgba(26,26,24,.88) 0%,rgba(26,26,24,.65) 50%,rgba(192,68,26,.15) 100%)',
        }} />
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 6,
          background: 'repeating-linear-gradient(180deg,#c0441a 0,#c0441a 40px,transparent 40px,transparent 80px)',
          opacity: 0.7,
        }} />

        <div style={{ position: 'relative', zIndex: 2, padding: '80px 5vw 0', maxWidth: 820, width: '100%' }}>
          <p style={{
            fontFamily: 'var(--font-dm-sans)', fontSize: '.72rem', fontWeight: 500,
            letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--gold)',
            marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: 12,
            opacity: 0, animation: 'fadeUp .7s .2s forwards',
          }}>
            <span style={{ width: 28, height: 1, background: 'var(--gold)', display: 'block', flexShrink: 0 }} />
            {t("Kayseri'nin Buluşma Noktası", "Kayseri's Gathering Place")}
          </p>

          <h1 style={{
            fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2.6rem,6.5vw,5.8rem)',
            fontWeight: 900, lineHeight: 1.05, color: 'white',
          }}>
            {(['Evden', 'Sıcak,', 'Kafeden Keyifli.'] as const).map((line, i) => (
              <span key={i} style={{ display: 'block', overflow: 'hidden' }}>
                <span style={{
                  display: 'block', opacity: 0, transform: 'translateY(100%)',
                  animation: `slideUp .8s cubic-bezier(.16,1,.3,1) ${0.4 + i * 0.15}s forwards`,
                  ...(i === 2 ? { fontStyle: 'italic', color: 'var(--rust)' } : {}),
                }}>
                  {i === 0 ? t('Evden', 'More Warm')
                   : i === 1 ? t('Sıcak,', 'Than Home,')
                   : t('Kafeden Keyifli.', 'More Fun Than a Cafe.')}
                </span>
              </span>
            ))}
          </h1>

          <p style={{
            marginTop: '1.8rem', fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(1rem,2vw,1.25rem)',
            fontWeight: 300, color: 'rgba(255,255,255,.72)', lineHeight: 1.7, maxWidth: 480,
            opacity: 0, animation: 'fadeUp .7s 1s forwards',
          }}>
            {t(
              'Günlük ev yemekleri, çadır konsept özel etkinlikler ve gerçek bir Türk mutfağının sıcaklığıyla Kocasinan\'da sizi bekliyoruz.',
              'Daily home-cooked meals, tent concept private events, and the warmth of a real Turkish kitchen — waiting for you in Kocasinan.'
            )}
          </p>

          <div style={{
            marginTop: '2.8rem', display: 'flex', gap: '1rem', flexWrap: 'wrap',
            opacity: 0, animation: 'fadeUp .7s 1.2s forwards',
          }}>
            <Link href="/menu" className="btn-primary">
              <span>{t('Menüyü Gör', 'See the Menu')}</span>
            </Link>
            <Link href="/events" className="btn-outline">
              {t('Etkinlik Planla', 'Plan an Event')}
            </Link>
          </div>
        </div>

        <div style={{
          position: 'absolute', bottom: '2.5rem', left: '5vw',
          display: 'flex', alignItems: 'center', gap: 12,
          opacity: 0, animation: 'fadeUp .7s 1.6s forwards',
        }}>
          <div style={{ width: 1, height: 60, background: 'rgba(255,255,255,.25)', position: 'relative', overflow: 'hidden' }}>
            <span style={{
              position: 'absolute', top: '-100%', left: 0, right: 0, height: '50%',
              background: 'var(--gold)', animation: 'scrollLine 1.8s 2s infinite',
            }} />
          </div>
          <span style={{
            fontFamily: 'var(--font-dm-sans)', fontSize: '.65rem', letterSpacing: '.2em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', writingMode: 'vertical-rl',
          }}>
            {t('Keşfet', 'Scroll')}
          </span>
        </div>
      </section>

      {/* ── IDENTITY STRIP ── */}
      <div className="identity-strip">
        {[
          'Kocasinan / Kayseri',
          t('Her Gün 08:00 — 00:00', 'Every Day 08:00 — 00:00'),
          t('Özel Etkinlik & Çadır Konsept', 'Private Events & Tent Concept'),
          '+90 554 881 16 60',
        ].map((item, i) => (
          <div key={i} style={{ display: 'contents' }}>
            {i > 0 && <div className="identity-strip-divider" />}
            <div className="identity-strip-item">
              <div className="identity-strip-dot" />
              <span className="identity-strip-text">{item}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ── ABOUT ── */}
      <section style={{ padding: '8rem 5vw', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center', background: 'var(--warm-white)' }}
        className="responsive-grid-1 about-section">
        <div className="reveal" style={{ position: 'relative', overflow: 'visible' }}>
          <div style={{
            position: 'absolute', top: '-1.5rem', left: '-1.5rem', width: 80, height: 80,
            background: 'repeating-linear-gradient(45deg,var(--rust) 0,var(--rust) 4px,transparent 4px,transparent 12px)',
            opacity: .3, zIndex: 0,
          }} />
          <div style={{
            width: '100%', aspectRatio: '4/5',
            background: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=85') center/cover",
            position: 'relative', zIndex: 1,
          }} />
          <div style={{
            position: 'absolute', bottom: '-2.5rem', right: 0, width: '55%', aspectRatio: '1/1',
            background: "url('https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&q=85') center/cover",
            border: '6px solid var(--warm-white)', zIndex: 2,
          }} />
          <div style={{
            position: 'absolute', top: '2rem', right: 0, background: 'var(--charcoal)',
            color: 'white', padding: '1.5rem 2rem', zIndex: 3, textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '2.5rem', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>08–00</div>
            <div style={{ fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,.5)', marginTop: 4 }}>
              {t('Her Gün Açık', 'Open Every Day')}
            </div>
          </div>
        </div>

        <div className="reveal about-text-col">
          <p className="section-label">{t('Biz Kimiz?', 'Who We Are')}</p>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('Eğlence ve Lezzetin <em>Ortak Yeri</em>', 'Where Fun and <em>Flavor Meet</em>') }} />
          <div style={{ marginTop: '2rem', fontFamily: 'var(--font-cormorant)', fontSize: '1.2rem', fontWeight: 300, lineHeight: 1.9, color: 'var(--dark-stone)' }}>
            <p>{t(
              'Kayseri\'nin Kocasinan ilçesinde, Barbaros Mahallesi\'nin kalbinde yer alan Neva Cafe; günlük ev yemekleri ve kişiye özel etkinlik organizasyonu ile şehrin buluşma noktası oldu.',
              'Located in the heart of Barbaros neighbourhood in Kocasinan, Kayseri, Neva Cafe has become the city\'s gathering place with daily home-cooked meals and bespoke event organisation.'
            )}</p>
            <p style={{ marginTop: '1.2rem' }}>{t(
              'Sabah kahvaltısından gece yarısı sohbetine her anınızda kapımız açık. Siyah-beyaz çizgili çadırlarımız Kayseri\'de bir ilk — özel günlerinizi unutulmaz kılmak için buradayız.',
              'Our doors are open for every moment, from breakfast to midnight conversations. Our black-and-white striped tents are a first in Kayseri — we\'re here to make your special days unforgettable.'
            )}</p>
          </div>
          <div style={{
            marginTop: '2.5rem', padding: '1.5rem 2rem',
            borderLeft: '3px solid var(--rust)', background: 'var(--cream)',
          }}>
            <p style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.1rem', fontStyle: 'italic', color: 'var(--dark-stone)', lineHeight: 1.6 }}>
              {t('"Burası sadece bir kafe değil — aynı zamanda sizin de eviniz."', '"This is not just a cafe — it is your home too."')}
            </p>
          </div>
          <div style={{ marginTop: '2.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
            {[
              { icon: '🍳', title: t('Ev Yemeği', 'Home Cooking'), desc: t('Günlük taze', 'Freshly daily') },
              { icon: '⛺', title: t('Çadır Konsept', 'Tent Concept'), desc: t('Kayseri\'ye özgün', 'Unique to Kayseri') },
              { icon: '🎉', title: t('8+ Etkinlik', '8+ Events'), desc: t('Kişiye özel', 'Personalised') },
              { icon: '⏰', title: t('08:00–00:00', '08:00–00:00'), desc: t('Her gün açık', 'Open every day') },
            ].map(f => (
              <div key={f.title} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ width: 36, height: 36, flexShrink: 0, background: 'var(--cream)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>{f.icon}</div>
                <div>
                  <strong style={{ display: 'block', fontSize: '.82rem', fontWeight: 500, color: 'var(--charcoal)' }}>{f.title}</strong>
                  <span style={{ fontSize: '.75rem', color: 'var(--stone)' }}>{f.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TENT CONCEPT ── */}
      <section style={{ background: 'var(--charcoal)', padding: '8rem 5vw', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'repeating-linear-gradient(90deg,rgba(255,255,255,.015) 0,rgba(255,255,255,.015) 1px,transparent 1px,transparent 60px)',
        }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'end', marginBottom: '5rem' }}>
          <div className="reveal">
            <p className="section-label section-label-gold">{t('Çadır Konsept', 'Tent Concept')}</p>
            <h2 className="section-title section-title-light" dangerouslySetInnerHTML={{ __html: t('Kayseri\'de <em>Bir İlk</em>', 'A <em>First</em> in Kayseri') }} />
          </div>
          <p className="reveal" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.15rem', fontWeight: 300, lineHeight: 1.8, color: 'rgba(255,255,255,.6)', paddingTop: '1rem' }}>
            {t(
              'Siyah-beyaz çizgili geleneksel çadırlarımız Kayseri\'de başka bir yerde yok. Hem kapalı mekan konforu hem açık hava özgürlüğü — tüm özel günleriniz için.',
              'Our black-and-white striped traditional tents exist nowhere else in Kayseri. Both the comfort of indoors and the freedom of the open air — for all your special occasions.'
            )}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: 'auto auto', gap: '1.5rem' }}
          className="tent-grid">
          {TENT_CARDS.map((card, i) => (
            <div key={i} className="reveal" style={{
              position: 'relative', overflow: 'hidden', background: 'var(--dark-stone)',
              ...(card.large ? { gridRow: 'span 2' } : {}),
              transitionDelay: `${i * 0.08}s`,
            }}>
              <div style={{
                width: '100%', minHeight: card.large ? 580 : 280,
                background: `url('${card.img}') center/cover`,
                transition: 'transform .7s cubic-bezier(.25,.46,.45,.94)',
              }}
                className="tent-img"
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(26,26,24,.85) 0%,transparent 55%)' }} />
              <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.2rem', fontWeight: 700, color: 'white' }}>{t(card.title, card.title)}</h3>
                <p style={{ fontSize: '.75rem', color: 'rgba(255,255,255,.6)', marginTop: 4 }}>{t(card.desc, card.desc)}</p>
              </div>
              {card.badge && (
                <div style={{
                  position: 'absolute', top: '1.2rem', right: '1.2rem',
                  background: 'var(--rust)', color: 'white',
                  fontFamily: 'var(--font-dm-sans)', fontSize: '.65rem', fontWeight: 500,
                  letterSpacing: '.15em', textTransform: 'uppercase', padding: '5px 12px',
                }}>
                  {t(card.badge, card.badge)}
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: '3.5rem', textAlign: 'center' }} className="reveal">
          <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', fontStyle: 'italic', color: 'rgba(255,255,255,.5)', marginBottom: '1.5rem' }}>
            {t('200 kişiye kadar organizasyon kapasitesi · Kişiye özel dekorasyon · Özel menü', '200 guest capacity · Custom decoration · Personalised menu')}
          </p>
          <Link href="/contact" className="btn-primary">
            <span>{t('Etkinlik Planla', 'Plan Your Event')}</span>
          </Link>
        </div>
      </section>

      {/* ── MENU PREVIEW ── */}
      <section style={{ padding: '8rem 5vw', background: 'var(--cream)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '2rem' }}>
          <div className="reveal">
            <p className="section-label">{t('Lezzetlerimiz', 'Our Flavours')}</p>
            <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('Seçili <em>Menü</em>', 'Selected <em>Menu</em>') }} />
          </div>
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid rgba(0,0,0,.1)' }}>
            {(['kahvalti', 'yemekler', 'tatlilar', 'icecekler'] as MenuTab[]).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                fontFamily: 'var(--font-dm-sans)', fontSize: '.78rem', fontWeight: 500,
                letterSpacing: '.12em', textTransform: 'uppercase',
                color: activeTab === tab ? 'var(--rust)' : 'var(--stone)',
                background: 'none', border: 'none', padding: '10px 24px',
                borderBottom: activeTab === tab ? '2px solid var(--rust)' : '2px solid transparent',
                marginBottom: -1, transition: 'color .3s',
              }}>
                {tab === 'kahvalti' ? t('Kahvaltı', 'Breakfast')
                  : tab === 'yemekler' ? t('Yemekler', 'Dishes')
                  : tab === 'tatlilar' ? t('Tatlılar', 'Desserts')
                  : t('İçecekler', 'Drinks')}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }} className="responsive-grid-1">
          {MENU_ITEMS[activeTab].map((item, i) => (
            <div key={i} style={{
              background: 'white', overflow: 'hidden', position: 'relative',
              transition: 'transform .3s, box-shadow .3s',
            }}
              className="menu-card"
            >
              <div style={{ padding: '1.4rem' }}>
                <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--charcoal)' }}>{item.name}</h3>
                <p style={{ fontSize: '.8rem', color: 'var(--stone)', lineHeight: 1.6, marginTop: 6 }}>{t(item.desc, item.desc)}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--cream)' }}>
                  <span style={{ fontSize: '.65rem', letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--rust)', background: 'rgba(192,68,26,.08)', padding: '3px 8px' }}>
                    {t(item.tag, item.tag)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/menu" className="btn-primary">
            <span>{t('Tüm Menüyü Gör', 'See Full Menu')}</span>
          </Link>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <section style={{ padding: '8rem 5vw', background: 'var(--warm-white)' }}>
        <div style={{ marginBottom: '3.5rem' }} className="reveal">
          <p className="section-label">{t('Atmosfer', 'Atmosphere')}</p>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('Gözlerinizle <em>Keşfedin</em>', 'Discover with <em>Your Eyes</em>') }} />
        </div>
        <div style={{ columns: 3, columnGap: '1.2rem' }} className="gallery-masonry">
          {GALLERY_IMGS.map((src, i) => (
            <div key={i} style={{ breakInside: 'avoid', marginBottom: '1.2rem', overflow: 'hidden', position: 'relative' }}>
              <img
                src={src}
                alt={`Neva Cafe ${i + 1}`}
                style={{ width: '100%', display: 'block', transition: 'transform .6s cubic-bezier(.25,.46,.45,.94)' }}
                className="gallery-img"
                loading="lazy"
              />
              <div style={{
                position: 'absolute', inset: 0, background: 'rgba(192,68,26,.6)',
                opacity: 0, transition: 'opacity .4s', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
                className="gallery-overlay"
              >
                <span style={{ fontSize: '2rem', color: 'white' }}>+</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY US ── */}
      <section style={{ background: 'var(--charcoal)', padding: '8rem 5vw', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', right: '2vw', bottom: '-2rem', lineHeight: 1,
          fontFamily: 'var(--font-playfair)', fontSize: '18vw', fontWeight: 900,
          color: 'rgba(255,255,255,.02)', pointerEvents: 'none', letterSpacing: '-.05em',
        }}>NEVA</div>
        <div style={{ marginBottom: '5rem' }} className="reveal">
          <p className="section-label section-label-gold">{t('Neden Neva?', 'Why Neva?')}</p>
          <h2 className="section-title section-title-light" dangerouslySetInnerHTML={{ __html: t('Bizi <em>Seçmeniz</em> İçin', 'Reasons to <em>Choose Us</em>') }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1, background: 'rgba(255,255,255,.05)' }}
          className="responsive-grid-1">
          {[
            { num: '01', icon: '🍳', title: t('Ev Yemeği Kalitesi', 'Home Meal Quality'), desc: t('Her gün sabah taze hazırlanan yemekler. Market değil mutfaktan, fabrika değil sevgiden.', 'Freshly prepared every morning. From the kitchen, not a market. From love, not a factory.') },
            { num: '02', icon: '⛺', title: t("Kayseri'ye Özgün Konsept", 'Unique to Kayseri'), desc: t("Çadır konsept alanlarımız Kayseri'de başka bir yerde yok. Geleneksel dokunuşla modern konfor.", "Our tent concept spaces don't exist anywhere else in Kayseri. Traditional touch, modern comfort.") },
            { num: '03', icon: '🎉', title: t('Kişiye Özel Etkinlik', 'Custom Events'), desc: t('Hayalinizde olan etkinliği biz gerçeğe dönüştürürüz. Organizasyondan menüye her şey sizin için.', 'We turn your dream event into reality. From organisation to menu, everything is tailored for you.') },
          ].map((item, i) => (
            <div key={i} className="reveal why-card" style={{
              background: 'var(--charcoal)', padding: '3rem 2.5rem',
              position: 'relative', overflow: 'hidden', transition: 'background .4s',
              transitionDelay: `${i * 0.1}s`,
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'var(--rust)', transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform .4s ease' }} className="why-line" />
              <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '3.5rem', fontWeight: 900, color: 'rgba(255,255,255,.04)', lineHeight: 1, marginBottom: '1.5rem' }}>{item.num}</div>
              <span style={{ fontSize: '1.8rem', marginBottom: '1.2rem', display: 'block' }}>{item.icon}</span>
              <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.2rem', fontWeight: 700, color: 'white', marginBottom: '.8rem' }}>{item.title}</h3>
              <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.82rem', lineHeight: 1.75, color: 'rgba(255,255,255,.45)' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT PREVIEW ── */}
      <section style={{ padding: '8rem 5vw', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', background: 'var(--warm-white)' }}
        className="responsive-grid-1">
        <div className="reveal">
          <p className="section-label">{t('İletişim', 'Contact')}</p>
          <h2 className="section-title">
            {t('Kapımız Her Zaman', 'Our Door Is Always')} <em>{t('Açık', 'Open')}</em>
          </h2>
          <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {[
              { icon: '📍', label: t('Adres', 'Address'), value: 'Barbaros Mah. Kaldırım Cad. K.B.B No:2,\n38080 Kocasinan / Kayseri' },
              { icon: '📞', label: t('Telefon', 'Phone'), value: '+90 554 881 16 60' },
              { icon: '🕐', label: t('Çalışma Saatleri', 'Working Hours'), value: t('Her gün 08:00 — 00:00', 'Every day 08:00 — 00:00') },
              { icon: '📱', label: 'Instagram', value: '@nevacafekayseri' },
            ].map(d => (
              <div key={d.label} style={{ display: 'flex', alignItems: 'flex-start', gap: '1.2rem' }}>
                <div style={{ width: 44, height: 44, flexShrink: 0, background: 'var(--cream)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>{d.icon}</div>
                <div>
                  <strong style={{ display: 'block', fontSize: '.72rem', fontWeight: 500, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 4 }}>{d.label}</strong>
                  <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', color: 'var(--charcoal)', whiteSpace: 'pre-line' }}>{d.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal" style={{ transitionDelay: '.2s' }}>
          <p className="section-label">{t('Rezervasyon & Mesaj', 'Reservation & Message')}</p>
          <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.8rem', marginBottom: '2rem', color: 'var(--charcoal)' }}>
            {t('Bize Ulaşın', 'Get in Touch')}
          </h3>
          <div style={{ background: 'var(--charcoal)', padding: '2.5rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg,var(--rust),var(--gold))' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div><label className="form-label">{t('Ad Soyad', 'Full Name')}</label><input className="form-input" placeholder={t('Adınız', 'Your Name')} /></div>
              <div><label className="form-label">{t('Telefon', 'Phone')}</label><input className="form-input" type="tel" placeholder="05XX XXX XX XX" /></div>
            </div>
            <div style={{ marginBottom: '1rem' }}><label className="form-label">{t('Etkinlik Türü', 'Event Type')}</label><input className="form-input" placeholder={t('Doğum günü, nişan, toplantı...', 'Birthday, engagement, meeting...')} /></div>
            <div><label className="form-label">{t('Mesajınız', 'Your Message')}</label><textarea className="form-textarea" placeholder={t('Rezervasyon detaylarınızı yazın...', 'Write your reservation details...')} /></div>
            <Link href="/contact" className="btn-primary" style={{ width: '100%', textAlign: 'center', display: 'block', marginTop: '1.5rem' }}>
              <span>{t('Rezervasyon Sayfasına Git →', 'Go to Reservation Page →')}</span>
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .responsive-grid-1 { }
        .about-section { overflow: visible; }
        .about-text-col { padding-left: 1.5rem; padding-top: 2rem; }
        @media(max-width:900px) {
          .responsive-grid-1 { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .about-text-col { padding-left: 0 !important; padding-top: 0 !important; }
          .tent-grid { grid-template-columns: 1fr !important; }
          .gallery-masonry { columns: 2 !important; }
        }
        @media(max-width:600px) {
          .gallery-masonry { columns: 1 !important; }
          .why-grid { grid-template-columns: 1fr !important; }
        }
        @media(max-width:480px) {
          .menu-preview-grid { grid-template-columns: 1fr !important; }
        }
        .tent-card-wrap:hover .tent-img { transform: scale(1.07); }
        .menu-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,.1); }
        .why-card:hover { background: rgba(192,68,26,.08) !important; }
        .why-card:hover .why-line { transform: scaleX(1) !important; }
        .gallery-img { transition: transform .6s; }
        div:hover > .gallery-img { transform: scale(1.04); }
        div:hover > .gallery-overlay { opacity: 1 !important; }
      `}</style>
    </>
  )
}
