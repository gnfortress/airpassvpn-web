import React from 'react'
import { useTranslation } from 'react-i18next'

const Hero = ({ onDownloadClick }) => {
  const { t } = useTranslation()

  const scrollToPricing = () => {
    const element = document.getElementById('pricing')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            {t('hero.title1')}<br />
            <span className="gradient-text">{t('hero.title2')}</span>
          </h1>
          <p className="hero-subtitle-main">
            {t('hero.subtitle')}
          </p>
          <div className="hero-features-list">
            <div className="hero-feature-item">
              <span className="check-mark">✓</span>
              <span>{t('hero.feature1')}</span>
            </div>
            <div className="hero-feature-item">
              <span className="check-mark">✓</span>
              <span>{t('hero.feature2')}</span>
            </div>
            <div className="hero-feature-item">
              <span className="check-mark">✓</span>
              <span>{t('hero.feature3')}</span>
            </div>
          </div>
          <div className="hero-streaming">
            <span className="streaming-label">{t('hero.supportedServices')}</span>
            <div className="streaming-services">
              <span className="service-tag">{t('hero.netflixKorea')}</span>
              <span className="service-tag">{t('hero.wavve')}</span>
              <span className="service-tag">{t('hero.tving')}</span>
              <span className="service-tag">{t('hero.coupang')}</span>
            </div>
          </div>
          <div className="hero-promo">
            <span className="promo-badge">{t('hero.specialOffer')}</span>
            <span className="promo-text">{t('hero.promoText')}</span>
          </div>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={scrollToPricing}>
              {t('hero.startNow')}
            </button>
            <button className="btn btn-secondary" onClick={onDownloadClick}>
              {t('hero.freeTrial')}
            </button>
          </div>
          <p className="hero-guarantee">{t('hero.guarantee')}</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
