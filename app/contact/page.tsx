'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/lib/LangContext'
import { useScrollReveal } from '@/lib/hooks'

type FormData = {
  name: string; phone: string; date: string; guests: string; type: string; notes: string
}
type FormErrors = Partial<Record<keyof FormData, boolean>>

export default function ContactPage() {
  const { t } = useLang()
  useScrollReveal()
  const [form, setForm] = useState<FormData>({ name: '', phone: '', date: '', guests: '', type: '', notes: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const update = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    setErrors(err => ({ ...err, [k]: false }))
  }

  const submit = () => {
    const required: (keyof FormData)[] = ['name', 'phone', 'date', 'guests']
    const newErrors: FormErrors = {}
    required.forEach(k => { if (!form[k]) newErrors[k] = true })
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }
    setSubmitted(true)
  }

  const faqs = [
    { q: t('Rezervasyon zorunlu mu?', 'Is reservation required?'), a: t('Normal ziyaretler için rezervasyon şart değil. Ancak özel günler, büyük gruplar ve organizasyonlar için önceden rezervasyon kesinlikle önerilir.', 'Reservation is not required for regular visits. However, for special occasions, large groups and events, advance booking is strongly recommended.') },
    { q: t('Kaç kişiye kadar organizasyon yapabiliyorsunuz?', 'How many guests can you host?'), a: t('İç mekan ve çadır alanlarımızla birlikte 200 kişiye kadar organizasyon kapasitemiz bulunuyor.', 'With our indoor and tent areas combined, we have a capacity of up to 200 guests.') },
    { q: t('Özel menü seçeneği mümkün mü?', 'Is a custom menu possible?'), a: t('Evet. Organizasyonunuzun türüne ve bütçenize göre özel menü hazırlıyoruz. Allerji ve diyet kısıtlamalarını da mutfağımıza iletebilirsiniz.', 'Yes. We prepare a custom menu based on your event type and budget. You can also inform our kitchen of any allergies or dietary restrictions.') },
    { q: t('Çadır alanı kapalı mı, açık mı?', 'Are the tents indoor or outdoor?'), a: t('Çadırlarımız tamamen kapalı ve korunaklı yapıdadır. Hem açık hava hissini hem de kapalı mekan konforunu bir arada sunuyor.', 'Our tents are fully enclosed and sheltered. They offer both the open-air feel and the comfort of an indoor space.') },
    { q: t('Dekorasyon sağlıyor musunuz?', 'Do you provide decoration?'), a: t('Evet, organizasyon paketlerimize göre temel ya da tam dekorasyon hizmeti sunuyoruz. Kendi dekorasyonunuzu getirmeniz de mümkün.', 'Yes, we offer basic or full decoration services depending on your package. You are also welcome to bring your own decorations.') },
    { q: t('En geç saat kaça kadar açıksınız?', 'What are your closing hours?'), a: t("Her gün 08:00'den 00:00'a kadar hizmetinizdeyiz. Büyük organizasyonlar için bu süre özel olarak genişletilebilir.", "We are at your service every day from 08:00 to 00:00. For large events this can be extended by special arrangement.") },
  ]

  const inputStyle = (k: keyof FormData) => ({
    ...({ background: 'rgba(255,255,255,.05)', border: `1px solid ${errors[k] ? 'rgba(192,68,26,.6)' : 'rgba(255,255,255,.1)'}`, color: 'white', fontFamily: 'var(--font-dm-sans)', fontSize: '.88rem', padding: '12px 16px', outline: 'none', width: '100%' } as React.CSSProperties)
  })

  return (
    <>
      {/* HERO — dark split */}
      <section style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', position: 'relative', overflow: 'hidden' }}
        className="hero-grid">
        <div style={{ position: 'absolute', inset: 0, background: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=85') center/cover no-repeat", opacity: .18 }} />
        {/* grid lines */}
        <div style={{ position: 'absolute', left: '33%', top: 0, bottom: 0, width: 1, background: 'rgba(255,255,255,.03)' }} />
        <div style={{ position: 'absolute', right: '33%', top: 0, bottom: 0, width: 1, background: 'rgba(255,255,255,.03)' }} />
        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(255,255,255,.03)' }} />

        {/* Left — headline */}
        <div style={{ padding: 'clamp(6rem,12vh,160px) 6vw 5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 2, borderRight: '1px solid rgba(255,255,255,.06)' }}>
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.68rem', letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.8rem', display: 'flex', alignItems: 'center', gap: 12, opacity: 0, animation: 'fadeUp .7s .2s forwards' }}>
            <span style={{ width: 28, height: 1, background: 'var(--gold)', display: 'inline-block' }} />
            {t('İletişim & Rezervasyon', 'Contact & Reservation')}
          </p>
          <h1 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(3rem,6vw,5.5rem)', fontWeight: 900, lineHeight: 1, color: 'white', opacity: 0, animation: 'fadeUp .8s .4s forwards' }}>
            {t('Sizinle', 'We\'d Love')}<br />
            <em style={{ fontStyle: 'italic', color: 'var(--rust)' }}>{t('Konuşalım', 'to Hear')}</em>
          </h1>
          <div style={{ width: 60, height: 2, background: 'var(--rust)', margin: '2.5rem 0', opacity: 0, animation: 'fadeUp .6s .7s forwards' }} />
          <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.15rem', fontWeight: 300, color: 'rgba(255,255,255,.55)', lineHeight: 1.8, maxWidth: 420, opacity: 0, animation: 'fadeUp .7s .9s forwards' }}>
            {t('Rezervasyon, organizasyon talebi veya sadece bir soru için bize ulaşın. Her mesaj bize özel, her misafir bize değerli.', 'Reach us for reservations, event requests or just a question. Every message matters to us, every guest is valued.')}
          </p>
        </div>

        {/* Right — quick contact cards */}
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(6rem,12vh,160px) 5vw 5rem 4vw', gap: 1 }}>
          {[
            { icon: '📞', label: t('Ana Hat', 'Main Line'), value: '+90 554 881 16 60', sub: t('Rezervasyon & Bilgi', 'Reservation & Info'), href: 'tel:+905548811660' },
            { icon: '📱', label: t('İkinci Hat', 'Second Line'), value: '+90 506 066 62 06', sub: t('Organizasyon Talebi', 'Event Requests'), href: 'tel:+905060666206' },
            { icon: '📸', label: 'Instagram', value: '@nevacafekayseri', sub: t('DM ile yazın', 'Send a DM'), href: 'https://www.instagram.com/nevacafekayseri/' },
            { icon: '📍', label: t('Adres', 'Address'), value: 'Barbaros Mah. Kaldırım Cad.', sub: 'Kocasinan / Kayseri', href: 'https://maps.google.com/?q=Barbaros+Mah+Kaldırım+Cad+Kocasinan+Kayseri' },
          ].map((card, i) => (
            <a key={i} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
              style={{ padding: '2.2rem 2.5rem', border: '1px solid rgba(255,255,255,.06)', background: 'rgba(255,255,255,.02)', display: 'flex', alignItems: 'center', gap: '2rem', textDecoration: 'none', transition: 'background .35s, border-color .35s, transform .35s', opacity: 0, animation: `slideRight .7s ease ${0.5 + i * 0.15}s forwards` }}
              className="qc-card"
            >
              <div style={{ width: 52, height: 52, background: 'var(--rust)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>{card.icon}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.6rem', letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,.35)', marginBottom: '.3rem' }}>{card.label}</p>
                <p style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.05rem', fontWeight: 700, color: 'white', lineHeight: 1.3 }}>{card.value}</p>
                <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.78rem', color: 'rgba(255,255,255,.4)', marginTop: 2 }}>{card.sub}</p>
              </div>
              <span style={{ color: 'rgba(255,255,255,.15)', fontSize: '1.2rem', transition: 'color .3s, transform .3s', flexShrink: 0 }} className="qc-arrow">→</span>
            </a>
          ))}
        </div>
      </section>

      {/* FORM SECTION */}
      <section style={{ background: 'var(--warm-white)', padding: '7rem 5vw', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '5rem', alignItems: 'start' }}
        className="responsive-grid-1">
        {/* Left — intro + method links */}
        <div className="reveal-left">
          <p className="section-label">{t('Rezervasyon Yap', 'Make a Reservation')}</p>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('Masanızı <em>Ayırtın</em>', 'Reserve <em>Your Table</em>') }} />
          <p style={{ marginTop: '2rem', fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', fontWeight: 300, color: 'var(--stone)', lineHeight: 1.8 }}>
            {t('Formdan rezervasyon talebinizi iletin, ekibimiz en kısa sürede sizi geri arasın. Büyük gruplar ve özel organizasyonlar için doğrudan telefon önerilir.', 'Submit your reservation request via the form and our team will call you back shortly. Direct phone is recommended for large groups and special events.')}
          </p>
          <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {[
              { icon: '📞', label: t('Telefon', 'Phone'), value: '+90 554 881 16 60', href: 'tel:+905548811660' },
              { icon: '📱', label: t('Organizasyon Hattı', 'Event Line'), value: '+90 506 066 62 06', href: 'tel:+905060666206' },
              { icon: '📸', label: 'Instagram DM', value: '@nevacafekayseri', href: 'https://www.instagram.com/nevacafekayseri/' },
            ].map(m => (
              <a key={m.label} href={m.href} target={m.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', padding: '1.4rem 1.8rem', border: '1px solid rgba(0,0,0,.07)', background: 'white', textDecoration: 'none', transition: 'border-color .3s, transform .3s' }}
                className="method-link">
                <span style={{ fontSize: '1.3rem', flexShrink: 0, width: 40, textAlign: 'center' }}>{m.icon}</span>
                <div>
                  <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.6rem', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 2 }}>{m.label}</p>
                  <p style={{ fontFamily: 'var(--font-playfair)', fontSize: '1rem', fontWeight: 700, color: 'var(--charcoal)' }}>{m.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="reveal-right">
          <div style={{ background: 'var(--charcoal)', padding: '3.5rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg,var(--rust),var(--gold))' }} />
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
                <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--gold)', marginBottom: '.8rem' }}>{t('Talebiniz Alındı!', 'Request Received!')}</h3>
                <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.9rem', color: 'rgba(255,255,255,.5)', lineHeight: 1.7 }}>
                  {t('Ekibimiz en kısa sürede, genellikle 24 saat içinde sizi geri arayacaktır. Bizi tercih ettiğiniz için teşekkür ederiz.', 'Our team will call you back shortly, usually within 24 hours. Thank you for choosing us.')}
                </p>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '.5rem' }}>{t('Rezervasyon Formu', 'Reservation Form')}</h3>
                <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.82rem', color: 'rgba(255,255,255,.35)', marginBottom: '2.5rem' }}>{t('Tüm alanları doldurun, sizi arayalım.', 'Fill in all fields, we\'ll call you back.')}</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', marginBottom: '1.2rem' }}>
                  <div><label className="form-label">{t('Ad Soyad', 'Full Name')}</label><input style={inputStyle('name')} value={form.name} onChange={update('name')} placeholder={t('Adınız Soyadınız', 'Your Full Name')} /></div>
                  <div><label className="form-label">{t('Telefon', 'Phone')}</label><input style={inputStyle('phone')} type="tel" value={form.phone} onChange={update('phone')} placeholder="05__ ___ __ __" /></div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', marginBottom: '1.2rem' }}>
                  <div><label className="form-label">{t('Tarih', 'Date')}</label><input style={inputStyle('date')} type="date" value={form.date} onChange={update('date')} /></div>
                  <div>
                    <label className="form-label">{t('Kişi Sayısı', 'No. of Guests')}</label>
                    <select style={inputStyle('guests')} value={form.guests} onChange={update('guests')}>
                      <option value="">{t('Seçin...', 'Select...')}</option>
                      {['1–5','6–15','16–30','31–50','51–100','100+'].map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ marginBottom: '1.2rem' }}>
                  <label className="form-label">{t('Etkinlik Türü', 'Event Type')}</label>
                  <select style={inputStyle('type')} value={form.type} onChange={update('type')}>
                    <option value="">{t('Seçin...', 'Select...')}</option>
                    {[
                      [t('Masa Rezervasyonu', 'Table Reservation')],
                      [t('Doğum Günü Partisi', 'Birthday Party')],
                      [t('Kına Gecesi', 'Henna Night')],
                      [t('Nişan / Söz Töreni', 'Engagement Ceremony')],
                      [t('İftar Sofrası', 'Iftar Gathering')],
                      [t('Sünnet Düğünü', 'Circumcision Ceremony')],
                      [t('Mevlid / Dini Toplantı', 'Mevlid / Religious Gathering')],
                      [t('Kurumsal / İş Yemeği', 'Corporate / Business Dinner')],
                      [t('Aile Buluşması', 'Family Gathering')],
                      [t('Diğer', 'Other')],
                    ].map(([v]) => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: '1.8rem' }}>
                  <label className="form-label">{t('Özel İstekler & Notlar', 'Special Requests & Notes')}</label>
                  <textarea style={{ ...inputStyle('notes'), minHeight: 110, lineHeight: 1.6, resize: 'vertical' }} value={form.notes} onChange={update('notes')}
                    placeholder={t('Menü tercihleri, dekorasyon istekleri, allerji bilgisi...', 'Menu preferences, decoration requests, allergy info...')} />
                </div>
                <button onClick={submit} style={{ width: '100%', background: 'var(--rust)', color: 'white', fontFamily: 'var(--font-dm-sans)', fontSize: '.8rem', fontWeight: 500, letterSpacing: '.15em', textTransform: 'uppercase', padding: '18px 36px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, transition: 'transform .3s, box-shadow .3s' }}
                  className="submit-btn">
                  <span>{t('Rezervasyon Talebi Gönder', 'Send Reservation Request')}</span>
                  <span>→</span>
                </button>
                <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.7rem', color: 'rgba(255,255,255,.2)', marginTop: '1rem', textAlign: 'center', lineHeight: 1.6 }}>
                  {t('Formunuz alındıktan sonra ekibimiz 24 saat içinde sizinle iletişime geçecektir.', 'After we receive your form, our team will contact you within 24 hours.')}
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* MAP */}
      <section style={{ background: 'var(--charcoal)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ width: '100%', height: 480, position: 'relative' }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3062.5!2d35.4677!3d38.7312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDQzJzUyLjMiTiAzNcKwMjgnMDMuNyJF!5e0!3m2!1str!2str!4v1699900000000!5m2!1str!2str"
            width="100%" height="100%" style={{ border: 0, display: 'block', filter: 'grayscale(40%) contrast(1.1)' }}
            allowFullScreen loading="lazy" title="Neva Cafe Location"
          />
          {/* overlay card */}
          <div style={{ position: 'absolute', top: '50%', left: '6vw', transform: 'translateY(-50%)', background: 'var(--charcoal)', padding: '2.5rem 3rem', borderLeft: '3px solid var(--rust)', zIndex: 10, maxWidth: 320, boxShadow: '0 24px 64px rgba(0,0,0,.5)' }}
            className="map-card">
            <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', fontWeight: 700, color: 'white', marginBottom: '1.5rem' }}>Neva Cafe Restaurant</h3>
            {[
              { icon: '📍', label: t('Adres', 'Address'), text: 'Barbaros Mah. Kaldırım Cad. K.B.B No:2\n38080 Kocasinan / Kayseri' },
              { icon: '⏰', label: t('Çalışma Saatleri', 'Hours'), text: t('Her gün — 08:00 – 00:00', 'Every day — 08:00 – 00:00') },
              { icon: '📞', label: t('Telefon', 'Phone'), text: '+90 554 881 16 60\n+90 506 066 62 06', isPhone: true },
            ].map(d => (
              <div key={d.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: '1.2rem' }}>
                <span style={{ color: 'var(--gold)', fontSize: '1rem', flexShrink: 0, marginTop: 2 }}>{d.icon}</span>
                <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.83rem', color: 'rgba(255,255,255,.55)', lineHeight: 1.6 }}>
                  <strong style={{ color: 'white', display: 'block', marginBottom: 2 }}>{d.label}</strong>
                  {d.isPhone
                    ? d.text.split('\n').map((v, i) => <a key={i} href={`tel:${v.replace(/\s/g,'')}`} style={{ display: 'block', color: 'var(--rust)', textDecoration: 'none' }}>{v}</a>)
                    : <span style={{ whiteSpace: 'pre-line' }}>{d.text}</span>
                  }
                </div>
              </div>
            ))}
            <a href="https://maps.google.com/?q=Barbaros+Mah+Kaldırım+Cad+Kocasinan+Kayseri" target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: '2rem', background: 'var(--rust)', color: 'white', fontFamily: 'var(--font-dm-sans)', fontSize: '.75rem', fontWeight: 500, letterSpacing: '.15em', textTransform: 'uppercase', padding: '13px 24px', textDecoration: 'none', transition: 'background .3s' }}>
              {t('Yol Tarifi Al', 'Get Directions')} →
            </a>
          </div>
        </div>
      </section>

      {/* HOURS STRIP */}
      <section style={{ background: 'rgba(255,255,255,.03)', borderTop: '1px solid rgba(255,255,255,.05)', borderBottom: '1px solid rgba(255,255,255,.05)', padding: '4rem 5vw', display: 'grid', gridTemplateColumns: '1fr 1px 1fr 1px 1fr', gap: 0, alignItems: 'center' }}
        className="hours-strip">
        <div style={{ textAlign: 'center', padding: '0 4vw' }} className="reveal">
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.62rem', letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: '.8rem' }}>{t('Çalışma Saatleri', 'Working Hours')}</p>
          <p style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '.3rem' }}>08:00 – 00:00</p>
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.78rem', color: 'var(--gold)' }}>{t('Her gün açık', 'Open every day')}</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,.07)', height: 80, alignSelf: 'center' }} />
        <div style={{ textAlign: 'center', padding: '0 4vw' }} className="reveal">
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.62rem', letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: '.8rem' }}>{t('Telefon', 'Phone')}</p>
          <a href="tel:+905548811660" style={{ display: 'block', fontFamily: 'var(--font-playfair)', fontSize: '1.1rem', fontWeight: 700, color: 'white', textDecoration: 'none', marginBottom: '.5rem' }}>+90 554 881 16 60</a>
          <a href="tel:+905060666206" style={{ display: 'block', fontFamily: 'var(--font-playfair)', fontSize: '1.1rem', fontWeight: 700, color: 'white', textDecoration: 'none' }}>+90 506 066 62 06</a>
        </div>
        <div style={{ background: 'rgba(255,255,255,.07)', height: 80, alignSelf: 'center' }} />
        <div style={{ textAlign: 'center', padding: '0 4vw' }} className="reveal">
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.62rem', letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: '.8rem' }}>Instagram</p>
          <a href="https://www.instagram.com/nevacafekayseri/" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', fontWeight: 700, color: 'white', textDecoration: 'none', display: 'block', marginBottom: '.5rem', transition: 'color .3s' }}>
            @nevacafekayseri
          </a>
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.72rem', color: 'rgba(255,255,255,.3)' }}>{t('2,200+ takipçi', '2,200+ followers')}</p>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '7rem 5vw', background: 'var(--warm-white)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '5rem', alignItems: 'start' }} className="responsive-grid-1">
          <div className="reveal-left">
            <p className="section-label">{t('Sık Sorulan Sorular', 'FAQ')}</p>
            <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('Aklınızdaki <em>Sorular</em>', 'Questions on <em>Your Mind</em>') }} />
            <p style={{ marginTop: '1.5rem', fontFamily: 'var(--font-cormorant)', fontSize: '1.05rem', color: 'var(--stone)', lineHeight: 1.8 }}>
              {t("Cevabını bulamadığınız bir soru varsa doğrudan bizi arayın.", "If you can't find the answer, just give us a call.")}
            </p>
          </div>
          <div className="reveal-right" style={{ marginTop: '1rem' }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ borderBottom: '1px solid rgba(0,0,0,.07)' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', fontFamily: 'var(--font-playfair)', fontSize: '1.05rem', fontWeight: 700, color: openFaq === i ? 'var(--rust)' : 'var(--charcoal)', padding: '1.5rem 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', transition: 'color .3s' }}>
                  <span>{faq.q}</span>
                  <span style={{ width: 28, height: 28, border: `1.5px solid ${openFaq === i ? 'var(--rust)' : 'rgba(0,0,0,.12)'}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.85rem', flexShrink: 0, transform: openFaq === i ? 'rotate(45deg)' : 'none', transition: 'transform .4s, border-color .3s, background .3s', background: openFaq === i ? 'var(--rust)' : 'transparent', color: openFaq === i ? 'white' : 'inherit' }}>+</span>
                </button>
                <div style={{ maxHeight: openFaq === i ? 300 : 0, overflow: 'hidden', transition: 'max-height .45s ease', paddingBottom: openFaq === i ? '1.5rem' : 0 }}>
                  <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.05rem', color: 'var(--stone)', lineHeight: 1.8 }}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes slideRight { from { opacity:0; transform:translateX(30px); } to { opacity:1; transform:translateX(0); } }
        .hero-grid { }
        .responsive-grid-1 { }
        .hours-strip { }
        @media(max-width:1100px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-grid > div:last-child { display: none; }
        }
        @media(max-width:900px) {
          .responsive-grid-1 { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .hours-strip { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .hours-strip > div[style*="height: 80"] { display: none; }
          .map-card { position: static !important; transform: none !important; }
        }
        .qc-card:hover { background: rgba(192,68,26,.08) !important; border-color: rgba(192,68,26,.3) !important; transform: translateX(-6px); }
        .qc-card:hover .qc-arrow { color: var(--gold) !important; transform: translateX(4px); }
        .method-link:hover { border-color: var(--rust); transform: translateX(6px); }
        .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 36px rgba(192,68,26,.4); }
        @media(max-width:600px) {
          .hero-grid { min-height: auto !important; }
          .hero-grid > div:first-child { padding: 7rem 1.4rem 3rem !important; }
          .hours-strip { padding: 2.5rem 1.4rem !important; }
          .responsive-grid-1 { gap: 2rem !important; }
          .form-grid-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  )
}
