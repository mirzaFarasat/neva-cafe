'use client'
import Link from 'next/link'
import { useLang } from '@/lib/LangContext'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="footer-row">
        <div className="footer-brand">
          <Link href="/" className="nav-logo" style={{ display: 'inline-block' }}>
            <span>N</span>EVA
          </Link>
          <p>{t('Evden sıcak, kafeden keyifli. Kayseri\'nin buluşma noktası.', 'Warmer than home, more fun than a cafe. Kayseri\'s gathering place.')}</p>
        </div>

        <div className="footer-col">
          <h4>{t('Sayfalar', 'Pages')}</h4>
          <ul>
            <li><Link href="/">{t('Ana Sayfa', 'Home')}</Link></li>
            <li><Link href="/events">{t('Etkinlikler', 'Events')}</Link></li>
            <li><Link href="/menu">{t('Menü', 'Menu')}</Link></li>
            <li><Link href="/about">{t('Hakkımızda', 'About')}</Link></li>
            <li><Link href="/contact">{t('İletişim', 'Contact')}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{t('İletişim', 'Contact')}</h4>
          <ul>
            <li><a href="tel:+905548811660">+90 554 881 16 60</a></li>
            <li><a href="tel:+905060666206">+90 506 066 62 06</a></li>
            <li>
              <a href="https://www.instagram.com/nevacafekayseri/" target="_blank" rel="noopener noreferrer">
                @nevacafekayseri
              </a>
            </li>
            <li><Link href="/contact">{t('Rezervasyon', 'Reservation')}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{t('Adres', 'Address')}</h4>
          <ul>
            <li style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem', lineHeight: '1.7' }}>
              Barbaros Mah.<br />
              Kaldırım Cad. K.B.B No:2<br />
              38080 Kocasinan / Kayseri
            </li>
            <li style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem' }}>
              {t('Her gün 08:00 – 00:00', 'Every day 08:00 – 00:00')}
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © 2025 Neva Cafe Restaurant. {t('Tüm hakları saklıdır.', 'All rights reserved.')}
        </p>
        <div className="footer-social">
          <a
            href="https://www.instagram.com/nevacafekayseri/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            title="Instagram"
          >
            ig
          </a>
          <a href="tel:+905548811660" className="social-link" title="Call us">☎</a>
        </div>
      </div>
    </footer>
  )
}
