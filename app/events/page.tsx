'use client'
import Link from 'next/link'
import { useLang } from '@/lib/LangContext'
import { useScrollReveal } from '@/lib/hooks'
import type { Metadata } from 'next'

const EVENTS = [
  { icon: '🎂', title: 'Doğum Günü Partisi', titleEn: 'Birthday Party', desc: 'Kişiye özel dekorasyon, özel pasta servisi, müzik ve eğlence. Her yaş için unutulmaz kutlamalar.', descEn: 'Personalised decoration, special cake service, music and fun. Unforgettable celebrations for every age.', tag: 'En Popüler', tagEn: 'Most Popular', wide: true },
  { icon: '🎊', title: 'Kına Gecesi', titleEn: 'Henna Night', desc: 'Geleneksel Türk kına gecesi atmosferi. Çadır konsept, müzik ve özel süsleme.', descEn: 'Traditional Turkish henna night atmosphere. Tent concept, music and special decoration.', tag: 'Geleneksel', tagEn: 'Traditional', wide: false },
  { icon: '🌙', title: 'İftar Sofrası', titleEn: 'Iftar Gathering', desc: 'Ramazan\'ın bereketini paylaşın. 3 farklı iftar menüsü, çocuk menüsü ve özel Ramazan dekorasyonu.', descEn: 'Share the blessings of Ramadan. 3 iftar menus, children\'s menu and special Ramadan decoration.', tag: 'Ramazan', tagEn: 'Ramadan', wide: false },
  { icon: '💍', title: 'Nişan & Söz Töreni', titleEn: 'Engagement Ceremony', desc: 'Hayatınızın en özel kararının kutlaması. Romantik dekorasyon ve özel menü.', descEn: 'Celebrating the most special decision of your life. Romantic decoration and special menu.', tag: 'Özel', tagEn: 'Special', wide: false },
  { icon: '🎈', title: 'Sünnet Düğünü', titleEn: 'Circumcision Ceremony', desc: 'Geleneksel sünnet düğünleri için geniş kapasite ve özel organizasyon hizmeti.', descEn: 'Large capacity and special organisation service for traditional circumcision ceremonies.', tag: 'Aile', tagEn: 'Family', wide: false },
  { icon: '📿', title: 'Mevlid & Dini Toplantı', titleEn: 'Mevlid & Religious', desc: 'Huzurlu bir ortamda mevlid, hatim duası ve dini toplantılar için uygun mekan.', descEn: 'Suitable venue for mevlid, khatm prayer and religious gatherings in a peaceful setting.', tag: 'Manevi', tagEn: 'Spiritual', wide: false },
  { icon: '💼', title: 'İş Yemeği & Toplantı', titleEn: 'Business Dinner', desc: 'Kurumsal etkinlikler, iş yemekleri ve toplantılar için profesyonel ortam.', descEn: 'Professional setting for corporate events, business dinners and meetings.', tag: 'Kurumsal', tagEn: 'Corporate', wide: false },
  { icon: '👨‍👩‍👧‍👦', title: 'Aile Buluşması', titleEn: 'Family Gathering', desc: 'Büyük aile yemekleri, bayram kutlamaları ve aile toplantıları için geniş ve sıcak mekan.', descEn: 'Large family dinners, holiday celebrations and family reunions in a spacious, warm setting.', tag: 'Aile', tagEn: 'Family', wide: false },
]

const PACKAGES = [
  {
    icon: '🌱', name: 'Başlangıç', nameEn: 'Starter',
    sub: 'Küçük & orta ölçekli etkinlikler', subEn: 'Small & medium-scale events',
    features: ['Temel dekorasyon & süsleme', 'Seçili menü seçenekleri', '20–50 kişi kapasitesi', 'Teknik destek', 'Fotoğraf köşesi'],
    featuresEn: ['Basic decoration & styling', 'Selected menu options', '20–50 person capacity', 'Technical support', 'Photo corner'],
    featured: false,
  },
  {
    icon: '⭐', name: 'Prestij', nameEn: 'Prestige',
    sub: 'Özel günler için tam paket', subEn: 'Full package for special occasions',
    features: ['Premium dekorasyon & çiçek', 'Özel menü tasarımı', '50–150 kişi kapasitesi', 'Çadır konsept alanı', 'Müzik sistemi', 'Kişiye özel masa düzeni'],
    featuresEn: ['Premium decoration & flowers', 'Custom menu design', '50–150 person capacity', 'Tent concept area', 'Sound system', 'Personalised table layout'],
    featured: true,
  },
  {
    icon: '👑', name: 'Elit', nameEn: 'Elite',
    sub: 'En büyük organizasyonlar', subEn: 'The grandest occasions',
    features: ['Tam özel tasarım & dekor', 'Şef özel menüsü', '150–200+ kişi kapasitesi', 'Tüm çadır alanı', 'Canlı müzik imkânı', 'Koordinatör eşliğinde organizasyon', 'Önce–sonra fotoğraflama'],
    featuresEn: ['Fully custom design & decor', 'Chef\'s special menu', '150–200+ person capacity', 'Full tent area', 'Live music option', 'Coordinator-accompanied event', 'Before–after photography'],
    featured: false,
  },
]

export default function EventsPage() {
  const { t } = useLang()
  useScrollReveal()

  return (
    <>
      {/* ── HERO ── */}
      <section style={{ height: '100vh', minHeight: 600, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: "url('https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1800&q=85') center/cover no-repeat" }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(110deg,rgba(26,26,24,.92) 0%,rgba(26,26,24,.6) 55%,rgba(192,68,26,.1) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 2, padding: '80px 5vw 0', maxWidth: 860 }}>
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.72rem', fontWeight: 500, letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: 12, opacity: 0, animation: 'fadeUp .7s .2s forwards' }}>
            <span style={{ width: 28, height: 1, background: 'var(--gold)', display: 'inline-block' }} />
            {t('Etkinlik & Organizasyon', 'Events & Organisation')}
          </p>
          <h1 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2.8rem,7vw,6rem)', fontWeight: 900, lineHeight: 1.05, color: 'white' }}>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <span style={{ display: 'block', opacity: 0, transform: 'translateY(100%)', animation: 'slideUp .8s cubic-bezier(.16,1,.3,1) .35s forwards' }}>
                {t('En Güzel', 'Your Most')}
              </span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <span style={{ display: 'block', opacity: 0, transform: 'translateY(100%)', animation: 'slideUp .8s cubic-bezier(.16,1,.3,1) .5s forwards', fontStyle: 'italic', color: 'var(--rust)' }}>
                {t('Anlarınız Burada', 'Moments Happen Here')}
              </span>
            </span>
          </h1>
          <p style={{ marginTop: '1.8rem', fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(1rem,2vw,1.25rem)', fontWeight: 300, color: 'rgba(255,255,255,.72)', lineHeight: 1.7, maxWidth: 500, opacity: 0, animation: 'fadeUp .7s 1s forwards' }}>
            {t('Doğum gününden kına gecesine, iftardan nişana — her özel gününüzü unutulmaz kılmak için buradayız.', 'From birthdays to henna nights, from iftar to engagements — we\'re here to make every special day unforgettable.')}
          </p>
          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', opacity: 0, animation: 'fadeUp .7s 1.2s forwards' }}>
            <Link href="/contact" className="btn-primary"><span>{t('Etkinlik Planla', 'Plan Your Event')}</span></Link>
            <a href="tel:+905060666206" className="btn-outline">{t('Hemen Ara', 'Call Now')}</a>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div style={{ background: 'var(--charcoal)', padding: '2.5rem 5vw', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', borderBottom: '1px solid rgba(255,255,255,.06)' }}
        className="stats-grid">
        {[
          { num: '500+', label: t('Başarılı Etkinlik', 'Successful Events') },
          { num: '8',    label: t('Etkinlik Türü', 'Event Types') },
          { num: '200',  label: t('Kişi Kapasitesi', 'Person Capacity') },
          { num: '7/24', label: t('Destek', 'Support') },
        ].map(s => (
          <div key={s.num} style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '2.8rem', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>{s.num}</div>
            <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', marginTop: 6 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── INTRO ── */}
      <section style={{ padding: '7rem 5vw', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}
        className="responsive-grid-1">
        <div className="reveal-left">
          <p className="section-label">{t('Neden Neva?', 'Why Neva?')}</p>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('Her Etkinlik <em>Bir Anı</em>', 'Every Event <em>A Memory</em>') }} />
          <p style={{ marginTop: '2rem', fontFamily: 'var(--font-cormorant)', fontSize: '1.2rem', fontWeight: 300, lineHeight: 1.9, color: 'var(--dark-stone)' }}>
            {t(
              'Neva Cafe\'de her organizasyon benzersizdir. Hayalinizde olan etkinliği gerçeğe dönüştürmek için deneyimli ekibimiz, geniş mekan seçeneklerimiz ve kişiye özel menü anlayışımızla yanınızdayız.',
              'At Neva Cafe, every event is unique. Our experienced team, versatile venue options and personalised menu approach are with you to turn your dream event into reality.'
            )}
          </p>
          <blockquote className="pull-quote">
            {t('"500\'den fazla başarılı organizasyonla Kayseri\'nin en güvenilir etkinlik mekanı."', '"With over 500 successful events, Kayseri\'s most trusted event venue."')}
          </blockquote>
        </div>
        <div className="reveal-right" style={{ position: 'relative' }}>
          <div style={{ width: '100%', aspectRatio: '3/4', background: "url('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=85') center/cover" }} />
          <div style={{
            position: 'absolute', bottom: '-2rem', left: '-2rem',
            background: 'var(--rust)', color: 'white', padding: '2rem 2.2rem', zIndex: 2,
          }}>
            <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>200</div>
            <div style={{ fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase', opacity: .8, marginTop: 4 }}>
              {t('KİŞİ KAPASİTESİ', 'PERSON CAPACITY')}
            </div>
          </div>
        </div>
      </section>

      {/* ── EVENTS GRID ── */}
      <section style={{ padding: '7rem 5vw', background: 'var(--warm-white)' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="reveal">
          <p className="section-label section-label-center">{t('Etkinlik Türleri', 'Event Types')}</p>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('Her Özel Gün İçin <em>Buradayız</em>', 'Here for <em>Every Special Day</em>') }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }} className="events-grid">
          {EVENTS.map((ev, i) => (
            <div key={i} className="reveal event-card" style={{
              background: 'white', padding: '2.5rem', position: 'relative', overflow: 'hidden',
              transition: 'transform .3s, box-shadow .3s', transitionDelay: `${(i % 3) * 0.08}s`,
              ...(ev.wide ? { gridColumn: 'span 1' } : {}),
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'var(--rust)', transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform .4s' }} className="event-line" />
              <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1.2rem' }}>{ev.icon}</span>
              <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--charcoal)', marginBottom: '.8rem' }}>
                {t(ev.title, ev.titleEn)}
              </h3>
              <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.85rem', color: 'var(--stone)', lineHeight: 1.7 }}>
                {t(ev.desc, ev.descEn)}
              </p>
              <span style={{
                display: 'inline-block', marginTop: '1.5rem',
                fontFamily: 'var(--font-dm-sans)', fontSize: '.62rem', letterSpacing: '.18em',
                textTransform: 'uppercase', color: 'var(--rust)', background: 'rgba(192,68,26,.08)', padding: '4px 10px',
              }}>
                {t(ev.tag, ev.tagEn)}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: '7rem 5vw', background: 'var(--cream)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'start' }}
          className="responsive-grid-1">
          <div>
            <p className="section-label reveal">{t('Nasıl Çalışır?', 'How It Works')}</p>
            <h2 className="section-title reveal" dangerouslySetInnerHTML={{ __html: t('4 Adımda <em>Hayaliniz</em> Gerçek', 'Your Dream <em>Realised</em> in 4 Steps') }} />
            <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                { num: '01', title: t('İletişime Geçin', 'Get in Touch'), text: t('Telefon veya Instagram üzerinden bize ulaşın. Etkinlik tarihinizi ve kişi sayısını paylaşın.', 'Reach us by phone or Instagram. Share your event date and number of guests.') },
                { num: '02', title: t('Planlama Görüşmesi', 'Planning Meeting'), text: t('Ekibimizle yüz yüze veya telefonda görüşerek hayalinizi anlayalım.', 'Let\'s understand your vision in a face-to-face or phone meeting with our team.') },
                { num: '03', title: t('Kişisel Teklif', 'Personal Offer'), text: t('Bütçenize ve isteklerinize özel hazırlanmış teklifinizi alın.', 'Receive a proposal prepared especially for your budget and wishes.') },
                { num: '04', title: t('Unutulmaz Anlar', 'Unforgettable Moments'), text: t('Biz her detayla ilgilenirken siz sadece keyif çıkarın.', 'You just enjoy yourself while we handle every detail.') },
              ].map((step, i) => (
                <div key={i} className="reveal" style={{
                  display: 'flex', gap: '2rem', padding: '2rem 0',
                  borderBottom: i < 3 ? '1px solid rgba(0,0,0,.07)' : 'none',
                  transitionDelay: `${i * 0.1}s`,
                }}>
                  <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '3rem', fontWeight: 900, color: 'rgba(192,68,26,.12)', lineHeight: 1, flexShrink: 0, width: 48 }}>{step.num}</div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--charcoal)', marginBottom: '.5rem' }}>{step.title}</h3>
                    <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.9rem', color: 'var(--stone)', lineHeight: 1.7 }}>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'sticky', top: 120 }} className="reveal-right">
            <div style={{ width: '100%', aspectRatio: '4/5', background: "url('https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&q=85') center/cover" }} />
            <div style={{ marginTop: '2rem', background: 'var(--charcoal)', padding: '2rem', color: 'white' }}>
              <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--gold)', marginBottom: '.8rem' }}>
                {t('Rezervasyon Hattı', 'Reservation Line')}
              </h4>
              <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.85rem', color: 'rgba(255,255,255,.6)', lineHeight: 1.7 }}>
                {t('Organizasyon talepleriniz için:', 'For event requests:')}
              </p>
              <a href="tel:+905060666206" style={{ display: 'block', fontFamily: 'var(--font-playfair)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--gold)', marginTop: '.5rem', textDecoration: 'none' }}>+90 506 066 62 06</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section style={{ padding: '7rem 5vw', background: 'var(--charcoal)' }}>
        <div style={{ marginBottom: '4rem' }} className="reveal">
          <p className="section-label section-label-gold">{t('Paketler', 'Packages')}</p>
          <h2 className="section-title section-title-light" dangerouslySetInnerHTML={{ __html: t('Her Bütçeye <em>Uygun Paket</em>', 'A Package to Suit <em>Every Budget</em>') }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }} className="responsive-grid-1">
          {PACKAGES.map((pkg, i) => (
            <div key={i} className="reveal pkg-card" style={{
              background: pkg.featured ? 'var(--rust)' : 'rgba(255,255,255,.04)',
              border: `1px solid ${pkg.featured ? 'var(--rust)' : 'rgba(255,255,255,.08)'}`,
              padding: '3rem 2.5rem',
              transition: 'background .4s, border-color .4s, transform .4s',
              transitionDelay: `${i * 0.1}s`,
            }}>
              <span style={{ fontSize: '2rem', marginBottom: '1.5rem', display: 'block' }}>{pkg.icon}</span>
              <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.4rem', fontWeight: 700, color: 'white', marginBottom: '.5rem' }}>
                {t(pkg.name, pkg.nameEn)}
              </h3>
              <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.72rem', letterSpacing: '.15em', textTransform: 'uppercase', color: pkg.featured ? 'rgba(255,255,255,.7)' : 'rgba(255,255,255,.45)', marginBottom: '2rem' }}>
                {t(pkg.sub, pkg.subEn)}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.9rem', marginBottom: '2.5rem' }}>
                {(t('tr', 'en') === 'tr' ? pkg.features : pkg.featuresEn).map((f, j) => (
                  <li key={j} style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.88rem', color: pkg.featured ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.65)', display: 'flex', alignItems: 'flex-start', gap: 10, lineHeight: 1.5 }}>
                    <span style={{ color: pkg.featured ? 'white' : 'var(--gold)', fontWeight: 700, flexShrink: 0 }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" style={{
                display: 'inline-block', fontFamily: 'var(--font-dm-sans)', fontSize: '.75rem',
                fontWeight: 500, letterSpacing: '.15em', textTransform: 'uppercase',
                color: pkg.featured ? 'white' : 'var(--gold)',
                textDecoration: 'none',
                border: `1px solid ${pkg.featured ? 'white' : 'rgba(201,168,76,.4)'}`,
                padding: '12px 24px', transition: 'all .3s',
              }}>
                {t('Teklif Al', 'Get a Quote')}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '7rem 5vw', background: 'var(--cream)' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="reveal">
          <p className="section-label section-label-center">{t('Yorumlar', 'Reviews')}</p>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('Misafirlerimiz <em>Ne Diyor?</em>', 'What Our <em>Guests Say?</em>') }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2rem' }} className="responsive-grid-1">
          {[
            { initial: 'A', name: 'Ayşe K.', event: t('Doğum Günü', 'Birthday'), stars: 5, text: t('Kızımın 18. yaş günü için harika bir deneyimdi. Dekorasyon, yemekler, servis — her şey mükemmeldi. Kesinlikle tavsiye ederim!', 'It was a wonderful experience for my daughter\'s 18th birthday. The decoration, food, service — everything was perfect. Highly recommended!') },
            { initial: 'M', name: 'Mehmet D.', event: t('Kına Gecesi', 'Henna Night'), stars: 5, text: t('Çadır konsepti gerçekten çok farklı ve güzeldi. Gelinimizin kına gecesi tam hayallerimize uygundu. Ekip çok ilgili ve profesyoneldi.', 'The tent concept was really unique and beautiful. Our bride\'s henna night was exactly what we dreamed of. The team was very attentive and professional.') },
            { initial: 'F', name: 'Fatma Ş.', event: t('Nişan', 'Engagement'), stars: 5, text: t('Nişanımız için Neva\'yı seçtik ve hiç pişman olmadık. Yemekler lezzetli, mekan çok şık, personel güler yüzlüydü.', 'We chose Neva for our engagement and had no regrets. The food was delicious, the venue elegant, and the staff were all smiles.') },
          ].map((t2, i) => (
            <div key={i} className="reveal" style={{
              background: 'white', padding: '2.5rem', position: 'relative',
              transitionDelay: `${i * 0.1}s`,
            }}>
              <div style={{
                position: 'absolute', top: '1rem', right: '1.5rem',
                fontFamily: 'var(--font-playfair)', fontSize: '5rem',
                color: 'rgba(192,68,26,.08)', lineHeight: 1,
              }}>{'"'}</div>
              <div style={{ color: 'var(--gold)', fontSize: '.8rem', marginBottom: '1rem', letterSpacing: 2 }}>{'★'.repeat(t2.stars)}</div>
              <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', fontWeight: 400, lineHeight: 1.8, color: 'var(--dark-stone)', marginBottom: '1.5rem' }}>{t2.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--rust)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-playfair)', fontWeight: 700, color: 'white', fontSize: '.9rem', flexShrink: 0 }}>{t2.initial}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.85rem', fontWeight: 500, color: 'var(--charcoal)' }}>{t2.name}</div>
                  <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.72rem', color: 'var(--stone)' }}>{t2.event}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BOOKING CTA ── */}
      <section style={{ padding: '8rem 5vw', background: 'var(--charcoal)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg,rgba(192,68,26,.03) 0,rgba(192,68,26,.03) 2px,transparent 2px,transparent 20px)' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 700, margin: '0 auto' }} className="reveal">
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.72rem', letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
            <span style={{ width: 28, height: 1, background: 'var(--gold)', display: 'inline-block' }} />
            {t('Etkinliğinizi Planlayın', 'Plan Your Event')}
            <span style={{ width: 28, height: 1, background: 'var(--gold)', display: 'inline-block' }} />
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: '1.5rem' }}
            dangerouslySetInnerHTML={{ __html: t('Hayalinizi <em>Bize Anlatın</em>', 'Tell Us <em>Your Dream</em>') }} />
          <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.2rem', fontWeight: 300, color: 'rgba(255,255,255,.6)', marginBottom: '3rem', lineHeight: 1.7 }}>
            {t('Ücretsiz danışmanlık için hemen arayın veya form doldurun.', 'Call now or fill in the form for a free consultation.')}
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary"><span>{t('Rezervasyon Formu', 'Reservation Form')}</span></Link>
            <a href="tel:+905060666206" className="btn-outline">{t('Hemen Ara — 0506 066 62 06', 'Call Now — 0506 066 62 06')}</a>
          </div>
        </div>
      </section>

      <style>{`
        .responsive-grid-1 { }
        .events-grid { }
        .stats-grid { }
        @media(max-width:900px) {
          .responsive-grid-1 { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .events-grid { grid-template-columns: 1fr 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media(max-width:600px) {
          .events-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
        .event-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,.08); }
        .event-card:hover .event-line { transform: scaleX(1) !important; }
        .pkg-card:not([style*="var(--rust)"]):hover { background: rgba(255,255,255,.07) !important; border-color: rgba(201,168,76,.3) !important; transform: translateY(-6px); }
        @media(max-width:480px) {
          .events-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </>
  )
}
