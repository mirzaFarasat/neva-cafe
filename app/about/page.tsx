'use client'
import Link from 'next/link'
import { useLang } from '@/lib/LangContext'
import { useScrollReveal } from '@/lib/hooks'

export default function AboutPage() {
  const { t } = useLang()
  useScrollReveal()

  return (
    <>
      {/* HERO */}
      <section style={{ height: '70vh', minHeight: 500, position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=85') center/cover no-repeat" }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(110deg,rgba(26,26,24,.93) 0%,rgba(26,26,24,.6) 55%,rgba(192,68,26,.08) 100%)' }} />
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 5, background: 'repeating-linear-gradient(180deg,var(--rust) 0,var(--rust) 36px,transparent 36px,transparent 72px)', opacity: .6 }} />
        <div style={{ position: 'relative', zIndex: 2, padding: '80px 5vw 0', maxWidth: 800 }}>
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.72rem', letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: 12, opacity: 0, animation: 'fadeUp .7s .3s forwards' }}>
            <span style={{ width: 28, height: 1, background: 'var(--gold)', display: 'inline-block' }} />
            {t('Hikayemiz', 'Our Story')}
          </p>
          <h1 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(3rem,8vw,6rem)', fontWeight: 900, color: 'white', lineHeight: 1, opacity: 0, animation: 'fadeUp .8s .5s forwards' }}
            dangerouslySetInnerHTML={{ __html: t('Sadece Bir Kafe <em style="color:var(--rust)">Değil</em>', 'More Than <em style="color:var(--rust)">Just a Cafe</em>') }} />
          <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(1rem,2vw,1.3rem)', fontWeight: 300, color: 'rgba(255,255,255,.65)', marginTop: '1.2rem', lineHeight: 1.7, maxWidth: 520, opacity: 0, animation: 'fadeUp .7s .8s forwards' }}>
            {t("Kayseri'nin kalbinde, eğlence ve lezzetin ortak yeri. Anıların biriktiği, dostlukların pekiştiği bir liman.", "In the heart of Kayseri, where fun and flavour meet. A harbour where memories are made and friendships grow.")}
          </p>
        </div>
      </section>

      {/* IDENTITY STRIP */}
      <div className="identity-strip">
        {[
          t('Kocasinan / Kayseri', 'Kocasinan / Kayseri'),
          t('Her Gün 08:00 – 00:00', 'Every Day 08:00 – 00:00'),
          t('Günlük Ev Yemekleri', 'Daily Home Cooking'),
          t('Kişiye Özel Etkinlikler', 'Custom Events'),
          t('Çadır Konsept', 'Tent Concept'),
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

      {/* STORY */}
      <section style={{ padding: '8rem 5vw', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}
        className="responsive-grid-1">
        <div className="reveal-left" style={{ position: 'relative', paddingBottom: '3rem', overflow: 'visible' }}>
          <div style={{ position: 'absolute', top: '-1.5rem', left: '-1.5rem', width: 72, height: 72, background: 'repeating-linear-gradient(45deg,var(--rust) 0,var(--rust) 4px,transparent 4px,transparent 12px)', opacity: .25, zIndex: 0 }} />
          <div style={{ width: '100%', aspectRatio: '3/4', background: "url('https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&q=85') center/cover", position: 'relative', zIndex: 1 }} />
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: '58%', aspectRatio: '1', background: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=85') center/cover", border: '7px solid var(--warm-white)', zIndex: 2 }} />
          <div style={{ position: 'absolute', top: '2.5rem', right: 0, background: 'var(--charcoal)', padding: '1.8rem 2.2rem', zIndex: 3, textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '2.5rem', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>2,200<span style={{ fontSize: '1rem', color: 'var(--stone)' }}>+</span></div>
            <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.62rem', letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', marginTop: 5 }}>
              {t('Instagram Takipçisi', 'Instagram Followers')}
            </div>
          </div>
        </div>

        <div className="reveal-right">
          <p className="section-label">{t('Biz Kimiz?', 'Who Are We?')}</p>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('Eğlence ve Lezzetin <em>Ortak Yeri</em>', 'Where Fun and <em>Flavour Meet</em>') }} />
          <p style={{ marginTop: '2rem', fontFamily: 'var(--font-cormorant)', fontSize: '1.15rem', fontWeight: 300, lineHeight: 1.9, color: 'var(--dark-stone)' }}>
            {t("Neva Cafe Restaurant, Kayseri'nin Kocasinan ilçesinde, Barbaros Mahallesi'nde kurulmuş; şehrin gündelik temposuna sıcak ve davetkar bir alternatif sunmak amacıyla kapılarını açmıştır. Adımızda gizli anlam gibi, 'yeni' demek istiyoruz — her güne yeni bir lezzet, her misafire yeni bir deneyim.", "Neva Cafe Restaurant opened its doors in the Barbaros neighbourhood of Kocasinan, Kayseri, offering a warm and welcoming alternative to the city's everyday pace. Just like the meaning hidden in our name — we aim to bring something new: a new flavour every day, a new experience for every guest.")}
          </p>
          <p style={{ marginTop: '1.2rem', fontFamily: 'var(--font-cormorant)', fontSize: '1.15rem', fontWeight: 300, lineHeight: 1.9, color: 'var(--dark-stone)' }}>
            {t("Sabah kahvaltısından gece yarısı sohbetlerine kadar her saatte kapımız açık. Günlük ev yemeklerimizle ailenizi doyururken, özel çadır konseptimizle en özel günlerinizi burada kutluyoruz.", "Our doors stay open from morning breakfast to late-night conversations. While we feed your family with our daily home-cooked meals, we celebrate your most special days with our unique tent concept.")}
          </p>
          <blockquote className="pull-quote">
            {t('"Burası sadece bir kafe değil — aynı zamanda sizin de eviniz."', '"This is not just a cafe — it is your home too."')}
          </blockquote>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ padding: '7rem 5vw', background: 'var(--charcoal)' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }} className="reveal">
          <p className="section-label section-label-center section-label-gold">{t('Değerlerimiz', 'Our Values')}</p>
          <h2 className="section-title section-title-light" dangerouslySetInnerHTML={{ __html: t('Bizi <em>Biz Yapan</em> Şeyler', 'What <em>Makes Us Us</em>') }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1px', background: 'rgba(255,255,255,.05)' }} className="values-grid">
          {[
            { num: '01', icon: '🌿', title: t('Ev Sıcaklığı', 'Home Warmth'), text: t('Her misafiri evinde gibi hissettirmek en büyük önceliğimiz. Güler yüzlü personelimiz ve sıcak atmosferimiz ile gerçek bir ev deneyimi sunuyoruz.', 'Making every guest feel at home is our greatest priority. With our friendly staff and warm atmosphere we offer a genuine home experience.') },
            { num: '02', icon: '🍽️', title: t('Taze & Günlük', 'Fresh & Daily'), text: t('Menümüzdeki her yemek günlük taze malzemelerle hazırlanır. Ev yemeği kalitesini restoranın konforunda sunmak bizim tutkumuz.', 'Every dish on our menu is prepared daily with fresh ingredients. Presenting home-cooking quality in restaurant comfort is our passion.') },
            { num: '03', icon: '✨', title: t('Kişiye Özel', 'Personalised'), text: t('Hiçbir organizasyon aynı değildir. Her etkinliği misafirimizin hayaliyle şekillendiriyor, her ayrıntıyı özenle planlıyoruz.', "No two events are the same. We shape every occasion around our guest's vision, planning every detail with care.") },
            { num: '04', icon: '🎪', title: t('Çadır Konsept', 'Tent Concept'), text: t("Kayseri'de eşsiz olan siyah-beyaz çizgili geleneksel çadırlarımız, özel etkinliklere bambaşka bir ruh katıyor.", 'Our unique black-and-white striped traditional tents — one of a kind in Kayseri — bring a completely different spirit to special events.') },
            { num: '05', icon: '🤝', title: t('Topluluk', 'Community'), text: t("Neva, Kayseri'nin bir parçası. Mahalle kültürüne saygı duyuyor, misafirlerimizle gerçek bir topluluk bağı kuruyoruz.", "Neva is part of Kayseri. We respect the neighbourhood culture and build genuine community bonds with our guests.") },
            { num: '06', icon: '⏰', title: t('Her Saatte Buradayız', 'Here at Every Hour'), text: t('Sabahın sekizinden gece yarısına kadar açığız. Kahvaltıdan iftar sofrasına, sabah çayından gece sohbetine — her anınızda yanınızdayız.', 'Open from eight in the morning until midnight. From breakfast to iftar, from morning tea to late-night conversation — we are with you at every moment.') },
          ].map((v, i) => (
            <div key={i} className="reveal value-card" style={{ background: 'var(--charcoal)', padding: '3.5rem 2.8rem', position: 'relative', overflow: 'hidden', transition: 'background .4s', transitionDelay: `${(i % 3) * 0.1}s` }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'var(--rust)', transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform .5s ease' }} className="value-line" />
              <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '4rem', fontWeight: 900, color: 'rgba(255,255,255,.04)', lineHeight: 1, position: 'absolute', top: '1.5rem', right: '2rem' }}>{v.num}</div>
              <span style={{ fontSize: '1.8rem', marginBottom: '1.5rem', display: 'block' }}>{v.icon}</span>
              <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', fontWeight: 700, color: 'white', marginBottom: '1rem' }}>{v.title}</h3>
              <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.88rem', color: 'rgba(255,255,255,.45)', lineHeight: 1.75 }}>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NUMBERS */}
      <section style={{ padding: '5rem 5vw', background: 'var(--cream)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0, border: '1px solid rgba(0,0,0,.08)', overflowX: 'auto' }} className="numbers-grid">
          {[
            { val: '500+', label: t('Başarılı Organizasyon', 'Successful Events') },
            { val: '2,200+', label: t('Instagram Takipçisi', 'Instagram Followers') },
            { val: '16+', label: t('Çalışma Saati / Gün', 'Operating Hours / Day') },
            { val: '8+', label: t('Etkinlik Türü', 'Event Types') },
          ].map((n, i) => (
            <div key={i} className="reveal" style={{ padding: '3rem 2rem', textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(0,0,0,.08)' : 'none', transitionDelay: `${i * 0.1}s`, minWidth: 140 }}>
              <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '3rem', fontWeight: 900, color: 'var(--charcoal)', lineHeight: 1 }}>
                {n.val.includes('+') ? (
                  <>{n.val.replace('+', '')}<span style={{ color: 'var(--rust)' }}>+</span></>
                ) : n.val}
              </div>
              <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--stone)', marginTop: '.6rem' }}>{n.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONCEPT */}
      <section style={{ padding: '7rem 5vw' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '5rem', alignItems: 'center' }} className="responsive-grid-1">
          <div className="reveal-left">
            <p className="section-label">{t('Çadır Konsept', 'Tent Concept')}</p>
            <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t("Kayseri'de <em>Bir İlk</em>", 'A <em>First</em> in Kayseri') }} />
            <p style={{ marginTop: '2rem', fontFamily: 'var(--font-cormorant)', fontSize: '1.15rem', fontWeight: 300, lineHeight: 1.9, color: 'var(--dark-stone)' }}>
              {t("Neva'yı diğer mekanlardan ayıran en önemli özelliğimiz, siyah-beyaz çizgili geleneksel çadırlarımızdır. Bu özel çadırlar hem kapalı bir mekan rahatlığı hem de açık hava özgürlüğü sunuyor — Kayseri'de başka hiçbir yerde bulamazsınız.", "The most important feature that sets Neva apart from other venues are our black-and-white striped traditional tents. These special tents offer both the comfort of an enclosed space and the freedom of the outdoors — you won't find this anywhere else in Kayseri.")}
            </p>
            <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                { icon: '🎂', title: t('Doğum Günleri & Kutlamalar', 'Birthdays & Celebrations'), desc: t('Sevdiklerinize özel, tamamen kişiselleştirilmiş kutlama ortamı.', 'A completely personalised celebration space for your loved ones.') },
                { icon: '🌙', title: t('İftar & Dini Toplantılar', 'Iftar & Religious Gatherings'), desc: t('Ramazan sofraları, mevlid ve dini etkinlikler için huzurlu bir ortam.', 'A peaceful setting for Ramadan tables, mevlid and religious occasions.') },
                { icon: '💍', title: t('Kına, Nişan & Düğün Öncesi', 'Henna, Engagement & Pre-Wedding'), desc: t('Geleneksel Türk törenlerinin ruhunu taşıyan, sıcak ve özel bir atmosfer.', 'A warm and intimate atmosphere that carries the spirit of traditional Turkish ceremonies.') },
              ].map((f, i) => (
                <div key={i} className="reveal" style={{ display: 'flex', gap: '1.8rem', padding: '1.8rem 0', borderBottom: i < 2 ? '1px solid rgba(0,0,0,.06)' : 'none', transitionDelay: `${i * 0.1}s` }}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0, marginTop: 2 }}>{f.icon}</span>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--charcoal)', marginBottom: '.4rem' }}>{f.title}</h4>
                    <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.88rem', color: 'var(--stone)', lineHeight: 1.7 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal-right" style={{ position: 'relative' }}>
            <div style={{ width: '100%', aspectRatio: '4/5', background: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85') center/cover" }} />
            <div style={{ position: 'absolute', bottom: '2.5rem', left: '-2.5rem', background: 'var(--rust)', color: 'white', padding: '1.5rem 2rem', zIndex: 2, maxWidth: 240 }}>
              <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1rem', fontWeight: 700, marginBottom: '.4rem' }}>{t("Sadece Neva'da", 'Only at Neva')}</h4>
              <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.72rem', letterSpacing: '.1em', textTransform: 'uppercase', opacity: .8 }}>
                {t("Kayseri'nin tek çadır konseptli restoranı", "Kayseri's only tent concept restaurant")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FIND US */}
      <section style={{ padding: '7rem 5vw', background: 'var(--warm-white)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'start' }} className="responsive-grid-1">
          <div className="reveal-left">
            <p className="section-label">{t('Bize Ulaşın', 'Find Us')}</p>
            <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t("Neva'ya <em>Hoş Geldiniz</em>", 'Welcome <em>to Neva</em>') }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', marginTop: '2.5rem' }}>
              {[
                { icon: '📍', label: t('Adres', 'Address'), value: 'Barbaros Mah. Kaldırım Cad.\nK.B.B No:2, 38080\nKocasinan / Kayseri' },
                { icon: '📞', label: t('Telefon & Rezervasyon', 'Phone & Reservation'), value: '+90 554 881 16 60\n+90 506 066 62 06', isPhone: true },
                { icon: '⏰', label: t('Çalışma Saatleri', 'Working Hours'), value: t('Her gün — 08:00 – 00:00', 'Every day — 08:00 – 00:00') },
                { icon: '📸', label: 'Instagram', value: '@nevacafekayseri', isInsta: true },
              ].map(d => (
                <div key={d.label} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ width: 48, height: 48, background: 'var(--charcoal)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{d.icon}</div>
                  <div>
                    <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '.62rem', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: '.3rem' }}>{d.label}</p>
                    {d.isPhone ? (
                      <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', color: 'var(--dark-stone)', lineHeight: 1.5 }}>
                        {d.value.split('\n').map((v, i) => <a key={i} href={`tel:${v.replace(/\s/g, '')}`} style={{ display: 'block', color: 'var(--rust)', textDecoration: 'none' }}>{v}</a>)}
                      </div>
                    ) : d.isInsta ? (
                      <a href="https://www.instagram.com/nevacafekayseri/" target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', color: 'var(--rust)', textDecoration: 'none' }}>{d.value}</a>
                    ) : (
                      <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', color: 'var(--dark-stone)', lineHeight: 1.5, whiteSpace: 'pre-line' }}>{d.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal-right">
            <div style={{ width: '100%', aspectRatio: '16/9', border: '1px solid rgba(0,0,0,.06)', overflow: 'hidden' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3062.5!2d35.4677!3d38.7312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDQzJzUyLjMiTiAzNcKwMjgnMDMuNyJF!5e0!3m2!1str!2str!4v1699900000000!5m2!1str!2str"
                width="100%" height="100%" style={{ border: 0, display: 'block' }}
                allowFullScreen loading="lazy"
                title="Neva Cafe Location"
              />
            </div>
            <a
              href="https://maps.google.com/?q=Barbaros+Mah+Kaldırım+Cad+Kocasinan+Kayseri"
              target="_blank" rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'block', textAlign: 'center', marginTop: '1rem' }}
            >
              <span>{t('Google Maps\'te Aç', 'Open in Google Maps')}</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '7rem 5vw', background: 'var(--charcoal)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, fontFamily: 'var(--font-playfair)', fontSize: '22vw', fontWeight: 900, color: 'rgba(255,255,255,.02)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', whiteSpace: 'nowrap', pointerEvents: 'none', display: 'flex', alignItems: 'center' }}>NEVA</div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto' }} className="reveal">
          <p className="section-label section-label-center section-label-gold">{t('Sizi Bekliyoruz', "We're Waiting for You")}</p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: '1.2rem' }}
            dangerouslySetInnerHTML={{ __html: t('Gelin, <em style="color:var(--rust)">Kendiniz</em> Görün', 'Come and <em style="color:var(--rust)">See for Yourself</em>') }} />
          <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.15rem', color: 'rgba(255,255,255,.5)', marginBottom: '3rem', lineHeight: 1.7 }}>
            {t("Kahvaltı için, bir organizasyon için, ya da sadece bir çay içmek için — kapımız her zaman açık.", "For breakfast, for an event, or just for a cup of tea — our doors are always open.")}
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+905548811660" className="btn-primary"><span>{t('Hemen Ara', 'Call Now')}</span></a>
            <Link href="/contact" className="btn-outline">{t('Rezervasyon Formu', 'Reservation Form')}</Link>
          </div>
        </div>
      </section>

      <style>{`
        .responsive-grid-1 { }
        .values-grid { }
        .numbers-grid { }
        @media(max-width:900px) {
          .responsive-grid-1 { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .values-grid { grid-template-columns: 1fr 1fr !important; }
          .numbers-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media(max-width:600px) {
          .values-grid { grid-template-columns: 1fr !important; }
        }
        .value-card:hover { background: rgba(192,68,26,.03) !important; }
        .value-card:hover .value-line { transform: scaleX(1) !important; }
      `}</style>
      <style>{`
        @media(max-width:480px) {
          .numbers-grid { grid-template-columns: 1fr !important; }
          .value-card { padding: 2rem 1.5rem !important; }
        }
      `}</style>
    </>
  )
}
