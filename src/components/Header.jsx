import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Header = () => {
  const { t, i18n } = useTranslation()

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
  }

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🛡️</span>
            <span className="logo-text">AirPass VPN</span>
          </Link>
          <nav className="nav">
            <button onClick={() => scrollToSection('pricing')}>{t('nav.pricing')}</button>
            <button onClick={() => scrollToSection('servers')}>{t('nav.servers')}</button>
            <button onClick={() => scrollToSection('download')}>{t('nav.download')}</button>
            <button onClick={() => scrollToSection('footer')}>{t('nav.contact')}</button>
            <Link to="/faq" className="nav-link-btn">{t('nav.faq')}</Link>
          </nav>
          <div className="language-selector">
            <button onClick={() => changeLanguage('ko')} className={i18n.language === 'ko' ? 'active' : ''}>🇰🇷</button>
            <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'active' : ''}>🇺🇸</button>
            <button onClick={() => changeLanguage('th')} className={i18n.language === 'th' ? 'active' : ''}>🇹🇭</button>
            <button onClick={() => changeLanguage('vi')} className={i18n.language === 'vi' ? 'active' : ''}>🇻🇳</button>
            <button onClick={() => changeLanguage('id')} className={i18n.language === 'id' ? 'active' : ''}>🇮🇩</button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header